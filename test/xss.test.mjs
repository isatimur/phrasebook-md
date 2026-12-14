// Every piece of user text must reach the page escaped. Two layers:
//   1. known attack strings in every field, theme, format and paper;
//   2. a seeded property test with random hostile text (replay with the seed).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { build, renderPreview } from '../skills/phrasebook-md/scripts/lib/render.mjs';
import { THEME_IDS } from '../skills/phrasebook-md/scripts/themes/index.mjs';
import { PAPER_IDS, FORMATS } from '../skills/phrasebook-md/scripts/lib/papers.mjs';

const ATTACKS = [
  '<script>alert(1)</script>',
  '<img src=x onerror=alert(1)>',
  '"><svg onload=alert(1)>',
  "'><iframe src=javascript:alert(1)>",
  '</title><script>alert(1)</script>',
  '</style><script>alert(1)</script>',
  '<b onmouseover=alert(1)>bold</b>',
  '&lt;script&gt; already escaped &amp; stays text',
];

/** A document with the same hostile text in every field. */
const hostile = (a) => ({
  title: a,
  subtitle: a,
  footer: a,
  from: { lang: 'en', name: a },
  to: { lang: 'pt', name: a },
  sets: [{ name: a, kind: 'food', phrases: [{ say: a, text: a, sound: a, note: a }] }],
});

/** The only <script> in a page is the fit script; no tag carries an on* handler. */
function assertSafe(html, label) {
  assert.equal((html.match(/<script\b/gi) || []).length, 1, `${label}: one script only`);
  for (const [tag] of html.matchAll(/<[a-z][^>]*>/gi)) {
    assert.doesNotMatch(tag.replace(/"[^"]*"/g, '""'), /\son[a-z]+\s*=/i, `${label}: event handler attribute in ${tag.slice(0, 80)}`);
  }
  assert.doesNotMatch(html, /<(img|iframe|b)\b/i, `${label}: injected tag`);
  assert.doesNotMatch(html, /<svg[^>]*onload/i, `${label}: svg onload`);
  assert.doesNotMatch(html, /<[^>]*javascript:/i, `${label}: javascript: URL in a tag`);
}

test('attack strings in every field, theme, format and paper are escaped', () => {
  for (const attack of ATTACKS) {
    for (const theme of THEME_IDS) {
      for (const format of FORMATS) {
        for (const paper of PAPER_IDS) assertSafe(build(hostile(attack), { theme, paper, format }).html, `${theme}/${format}/${paper}: ${attack}`);
      }
    }
  }
});

test('the language tag cannot break out of its quotes', () => {
  const doc = { title: 'T', to: { lang: 'en" onload="alert(1)' }, sets: [{ name: 'S', phrases: [{ say: 'a', text: 'b' }] }] };
  for (const format of FORMATS) {
    const html = build(doc, { format }).html;
    assert.match(html, /lang="en&quot; onload=&quot;alert\(1\)"/);
    assertSafe(html, `lang/${format}`);
  }
});

test('preview escapes too', () => {
  assertSafe(renderPreview(hostile(ATTACKS[0])), 'preview');
  assertSafe(renderPreview(hostile(ATTACKS[2])), 'preview');
});

// mulberry32: small, fast, deterministic.
function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const PIECES = ['<', '>', '"', "'", '&', '/', '=', 'script', 'onerror', ' ', '\n', 'مرحبا', 'שלום', '種', '🌱', 'é', 'x', String.fromCharCode(0x202e), String.fromCharCode(0)];

test('property: random hostile text never injects markup', () => {
  const SEED = 20261214;
  const CASES = 200;
  const r = rng(SEED);
  const text = (max) => Array.from({ length: 1 + Math.floor(r() * max) }, () => PIECES[Math.floor(r() * PIECES.length)]).join('');
  for (let i = 0; i < CASES; i++) {
    const doc = { title: text(8), subtitle: text(5), footer: text(6), to: { lang: 'ar', name: text(4) }, sets: [{ name: text(4), phrases: [{ say: text(10), text: text(10), sound: text(6), note: text(4) }] }] };
    const theme = THEME_IDS[i % THEME_IDS.length];
    const format = FORMATS[i % FORMATS.length];
    try {
      assertSafe(build(doc, { theme, format }).html, `case ${i}`);
    } catch (e) {
      e.message += `\n(seed ${SEED}, case ${i}, doc ${JSON.stringify(doc)})`;
      throw e;
    }
  }
});
