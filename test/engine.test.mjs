// Engine tests: validation, layout, imposition, rendering, scripts, schema agreement.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { validate, LIMITS, REQUIRED, PHRASE_LIMITS, MAX_SETS, MAX_PER_SET } from '../skills/phrasebook-md/scripts/lib/validate.mjs';
import { build, renderPreview, langName } from '../skills/phrasebook-md/scripts/lib/render.mjs';
import { textDir, langDir, esc } from '../skills/phrasebook-md/scripts/lib/text.mjs';
import { impose, cardSides, bookPanels, paginateSets, units } from '../skills/phrasebook-md/scripts/lib/layout.mjs';
import { scriptsIn, noto } from '../skills/phrasebook-md/scripts/lib/scripts.mjs';
import { PAPER_IDS, FORMATS } from '../skills/phrasebook-md/scripts/lib/papers.mjs';
import { THEMES, THEME_IDS } from '../skills/phrasebook-md/scripts/themes/index.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const examples = fs.readdirSync(path.join(root, 'examples')).filter((f) => f.endsWith('.json'));
const load = (f) => JSON.parse(fs.readFileSync(path.join(root, 'examples', f), 'utf8'));
const mk = (to, text, say = 'Hello') => ({ title: 'T', to: { lang: to }, sets: [{ name: 'Greetings', phrases: [{ say, text }] }] });
const base = mk('pt', 'Olá');

test('there are at least five examples, and every example is valid', () => {
  assert.ok(examples.length >= 5);
  for (const f of examples) assert.deepEqual(validate(load(f)).errors, [], f);
});

test('validate: required fields, unknown fields, limits, enums', () => {
  assert.deepEqual(validate(base), { errors: [], warnings: [validate(base).warnings[0]] });
  assert.match(validate(base).warnings[0], /no phrase has a "sound"/);
  assert.match(validate({ ...base, title: '' }).errors.join(), /"title" is required/);
  assert.match(validate({ title: 'x', sets: base.sets }).errors.join(), /"to" is required/);
  assert.match(validate({ title: 'x', to: { lang: 'pt' } }).errors.join(), /"sets" is required/);
  assert.match(validate({ ...base, colour: 'red' }).errors.join(), /unknown field "colour"/);
  assert.match(validate({ ...base, title: 'x'.repeat(81) }).errors.join(), /81 characters; the limit is 80/);
  assert.match(validate({ ...base, theme: 'neon' }).errors.join(), /"theme" is "neon"/);
  assert.match(validate({ ...base, paper: 'a6' }).errors.join(), /"paper" is "a6"/);
  assert.match(validate({ ...base, to: { lang: 'english!' } }).errors.join(), /"to.lang"/);
  assert.match(validate({ ...base, sets: [{ name: 'X', kind: 'fun', phrases: base.sets[0].phrases }] }).errors.join(), /"kind" is "fun"/);
  assert.match(validate({ ...base, sets: [{ name: 'X', phrases: [{ say: 'a' }] }] }).errors.join(), /"text" is required/);
  assert.match(validate({ ...base, sets: [{ name: 'X', phrases: [{ say: 'a', text: 'b', extra: 1 }] }] }).errors.join(), /unknown field "extra"/);
  assert.match(validate([]).errors.join(), /one JSON object/);
  const many = Array.from({ length: MAX_SETS + 1 }, () => base.sets[0]);
  assert.match(validate({ ...base, sets: many }).errors.join(), /limit is 8/);
  const long = { name: 'X', phrases: Array.from({ length: MAX_PER_SET + 1 }, () => ({ say: 'a', text: 'b' })) };
  assert.match(validate({ ...base, sets: [long] }).errors.join(), /Split the set/);
});

test('limits count characters, not UTF-16 units', () => {
  const ph = (text) => ({ ...base, sets: [{ name: 'X', phrases: [{ say: 'a', text }] }] });
  assert.deepEqual(validate(ph('🌱'.repeat(PHRASE_LIMITS.text))).errors, []);
  assert.equal(validate(ph('🌱'.repeat(PHRASE_LIMITS.text + 1))).errors.length, 1);
});

test('the skill copy of the schema matches schema/, and both match the engine', () => {
  const a = fs.readFileSync(path.join(root, 'schema/phrasebook-md.schema.json'), 'utf8');
  const b = fs.readFileSync(path.join(root, 'skills/phrasebook-md/schema.json'), 'utf8');
  assert.equal(b, a, 'copy schema/phrasebook-md.schema.json to skills/phrasebook-md/schema.json');
  const schema = JSON.parse(a);
  assert.deepEqual(schema.properties.theme.enum, THEME_IDS);
  assert.deepEqual(schema.properties.paper.enum, PAPER_IDS);
  assert.deepEqual(schema.required, REQUIRED);
  for (const [k, max] of Object.entries(LIMITS)) assert.equal(schema.properties[k].maxLength, max, k);
  for (const [k, max] of Object.entries(PHRASE_LIMITS)) assert.equal(schema.definitions.phrase.properties[k].maxLength, max, k);
  assert.equal(schema.properties.sets.maxItems, MAX_SETS);
  assert.equal(schema.definitions.set.properties.phrases.maxItems, MAX_PER_SET);
});

test('imposition: page order for 4, 8 and 12 pages', () => {
  assert.deepEqual(impose(4), [{ front: [[4, 1], null], back: [[2, 3], null] }]);
  assert.deepEqual(impose(8), [{ front: [[8, 1], [6, 3]], back: [[2, 7], [4, 5]] }]);
  const twelve = impose(12);
  assert.equal(twelve.length, 2);
  assert.deepEqual(twelve[0].front, [[12, 1], [10, 3]]);
  assert.deepEqual(twelve[0].back, [[2, 11], [4, 9]]);
  assert.deepEqual(twelve[1].front, [[8, 5], null]);
  assert.deepEqual(twelve[1].back, [[6, 7], null]);
  assert.throws(() => impose(6), /multiple of four/);
});

test('imposition: every page appears once, and a leaf has consecutive numbers on its two sides', () => {
  for (const n of [4, 8, 12, 16, 20, 24]) {
    const seen = [];
    for (const s of impose(n)) for (const side of ['front', 'back']) for (const row of s[side]) if (row) seen.push(...row);
    assert.deepEqual([...seen].sort((a, b) => a - b), Array.from({ length: n }, (_, i) => i + 1), `n=${n}`);
    for (const s of impose(n)) {
      s.front.forEach((row, i) => {
        if (!row) return;
        const back = s.back[i];
        // Long-edge flip: the left page's other side is the right page of the back row.
        assert.equal(row[0] + 0, row[0]);
        assert.equal(back[1], row[0] - 1, `n=${n}: leaf of ${row[0]}`);
        assert.equal(back[0], row[1] + 1, `n=${n}: leaf of ${row[1]}`);
      });
    }
  }
});

test('flash card sides: eight per side, back columns mirror the front', () => {
  const sides = cardSides(10);
  assert.equal(sides.length, 4);
  assert.deepEqual(sides[0], [0, 1, 2, 3, 4, 5, 6, 7]);
  assert.deepEqual(sides[1], [1, 0, 3, 2, 5, 4, 7, 6]);
  assert.deepEqual(sides[2], [8, 9, null, null, null, null, null, null]);
  assert.deepEqual(sides[3], [9, 8, null, null, null, null, null, null]);
});

test('booklet panels: cover first, back cover last, a multiple of four', () => {
  for (const f of examples) {
    const panels = bookPanels(load(f), { w: 105, h: 148.5 });
    assert.equal(panels.length % 4, 0, f);
    assert.equal(panels[0].type, 'cover');
    assert.equal(panels.at(-1).type, 'back');
    assert.equal(panels[1].type, 'contents');
    panels.forEach((p, i) => assert.equal(p.n, i + 1));
  }
});

test('pagination keeps every phrase once and in order', () => {
  const doc = load(examples[0]);
  const long = { ...doc, sets: [{ name: 'Long', phrases: Array.from({ length: 14 }, (_, i) => ({ say: `s${i}`, text: `t${i}`, sound: 'x' })) }] };
  const parts = paginateSets(long, { w: 105, h: 148 });
  assert.ok(parts.length >= 2);
  assert.deepEqual(parts.flatMap((p) => p.phrases.map((x) => x.say)), long.sets[0].phrases.map((x) => x.say));
  assert.equal(units('日本'), 4);
});

test('render: each format, the right page size, theme CSS, fit script', () => {
  for (const theme of THEME_IDS) {
    for (const paper of PAPER_IDS) {
      for (const format of FORMATS) {
        const { html, sheets } = build(load(examples[0]), { theme, paper, format });
        assert.match(html, /data-fit="pending"/);
        assert.match(html, new RegExp(`theme-${theme}`));
        assert.ok(sheets >= 1);
        if (format !== 'pages') assert.match(html, /@page\{size:(210|215\.9)mm /);
        else assert.match(html, /@page\{size:105mm 148mm/);
      }
    }
  }
});

test('render: booklet sheets, cards and the cheat sheet count', () => {
  const doc = load(examples[0]);
  const items = doc.sets.reduce((n, s) => n + s.phrases.length, 0);
  assert.equal(build(doc, { format: 'sheet' }).sheets, 1);
  assert.equal(build(doc, { format: 'cards' }).sheets, Math.ceil(items / 8) * 2);
  const book = build(doc, { format: 'booklet' });
  assert.equal(book.sheets, Math.ceil(book.panels / 8) * 2);
  assert.equal((book.html.match(/<section class="pg /g) || []).length, book.panels);
  assert.equal(build(doc, { format: 'cards' }).panels, items);
});

test('render: options override the document; unknown values throw', () => {
  assert.match(build({ ...base, theme: 'sticker' }).html, /class="pg pg-cover theme-sticker"/);
  assert.match(build({ ...base, theme: 'sticker' }, { theme: 'azulejo' }).html, /theme-azulejo/);
  assert.throws(() => build(base, { theme: 'neon' }), /unknown theme/);
  assert.throws(() => build(base, { paper: 'a3' }), /unknown paper/);
  assert.throws(() => build(base, { format: 'poster' }), /unknown format/);
  assert.doesNotMatch(build(base, { webfonts: false }).html, /fonts\.googleapis/);
  assert.match(build(base).html, /fonts\.googleapis/);
});

test('preview: one figure per theme', () => {
  const html = renderPreview(base);
  assert.equal((html.match(/<figure class="preview">/g) || []).length, THEME_IDS.length);
  for (const id of THEME_IDS) assert.match(html, new RegExp(`${id} <span>· ${esc(THEMES[id].label)}`));
  assert.equal((renderPreview(base, { themes: ['sticker'] }).match(/<figure/g) || []).length, 1);
});

test('the engine copies phrases and never translates', () => {
  const html = build(mk('pt', 'Palavra única xyzzy', 'Say xyzzy'), { format: 'sheet' }).html;
  assert.match(html, /Palavra única xyzzy/);
  assert.match(html, /Say xyzzy/);
});

test('scripts: Latin, Cyrillic, Greek, Arabic, Hebrew, CJK, Thai and Devanagari render and pick Noto fonts', () => {
  const samples = { ru: 'Привет', el: 'Γειά σου', ar: 'مرحبا', he: 'שלום', ja: 'こんにちは', zh: '你好', ko: '안녕하세요', th: 'สวัสดี', hi: 'नमस्ते', pt: 'Olá' };
  for (const [lang, text] of Object.entries(samples)) {
    const doc = mk(lang, text);
    assert.deepEqual(validate(doc).errors, [], lang);
    for (const format of FORMATS) {
      const { html } = build(doc, { format });
      assert.match(html, new RegExp(`lang="${lang}" dir="auto">${text}<`), `${lang} ${format}`);
    }
  }
  assert.deepEqual(scriptsIn('مرحبا'), ['arabic']);
  assert.deepEqual(scriptsIn('שלום'), ['hebrew']);
  assert.deepEqual(scriptsIn('สวัสดี'), ['thai']);
  assert.deepEqual(scriptsIn('नमस्ते'), ['devanagari']);
  assert.ok(noto(mk('ja', 'こんにちは 日本')).join().includes('Noto+Sans+JP'));
  assert.ok(!noto(mk('ja', 'こんにちは 日本')).join().includes('Noto+Sans+SC'));
  assert.ok(noto(mk('zh', '你好')).join().includes('Noto+Sans+SC'));
  assert.deepEqual(noto(mk('pt', 'Olá')), []);
  assert.ok(noto(mk('el', 'Γειά')).join().includes('Noto+Sans:'));
});

test('right-to-left text keeps dir="auto" on every phrase', () => {
  assert.equal(textDir('مرحبا'), 'rtl');
  assert.equal(textDir('שלום'), 'rtl');
  assert.equal(textDir('123 hello'), 'ltr');
  assert.equal(langDir('ar'), 'rtl');
  assert.equal(langDir('pt-BR'), 'ltr');
  const html = build(mk('he', 'שלום'), { format: 'cards' }).html;
  assert.match(html, /<p class="fc-text" lang="he" dir="auto">שלום<\/p>/);
});

test('language names: the user name wins, else the English name of the tag', () => {
  assert.equal(langName({ lang: 'pt', name: 'Português' }), 'Português');
  assert.equal(langName({ lang: 'ja' }), 'Japanese');
  assert.equal(langName(undefined, 'en'), 'English');
});

test('every theme has an id, label, mood, fonts and scoped CSS', () => {
  assert.equal(THEME_IDS.length, 5);
  for (const [id, t] of Object.entries(THEMES)) {
    assert.equal(t.id, id);
    for (const k of ['label', 'mood', 'css']) assert.equal(typeof t[k], 'string', `${id}.${k}`);
    assert.ok(Array.isArray(t.fonts) && t.fonts.length >= 1);
    for (const rule of t.css.split('}').map((r) => r.trim()).filter(Boolean)) {
      assert.match(rule, new RegExp(`^\\.theme-${id}`), `${id}: scope every rule to .theme-${id}: ${rule.slice(0, 60)}`);
    }
  }
});
