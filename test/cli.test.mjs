// CLI tests: run the real entry point as a user would and check exit codes and files.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { VERSION } from '../skills/phrasebook-md/scripts/phrasebook-md.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const CLI = path.join(root, 'cli', 'phrasebook-md.mjs');
const ENGINE = path.join(root, 'skills', 'phrasebook-md', 'scripts', 'phrasebook-md.mjs');
const example = path.join(root, 'examples', fs.readdirSync(path.join(root, 'examples')).find((f) => f.endsWith('.json')));
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'phrasebook-md-cli-'));
const run = (args, bin = CLI) => spawnSync(process.execPath, [bin, ...args], { encoding: 'utf8', cwd: tmp });
const write = (name, value) => {
  const p = path.join(tmp, name);
  fs.writeFileSync(p, typeof value === 'string' ? value : JSON.stringify(value));
  return p;
};

test('help and version', () => {
  const r = run(['help']);
  assert.equal(r.status, 0);
  assert.match(r.stdout, /Usage:/);
  assert.equal(run([]).status, 0);
  assert.equal(run(['--version']).stdout.trim(), VERSION);
});

test('the wrapper and the engine inside the skill give the same result', () => {
  assert.equal(run(['themes'], ENGINE).stdout, run(['themes']).stdout);
  const list = JSON.parse(run(['themes', '--json']).stdout);
  assert.ok(list.length === 5 && list.every((t) => t.id && t.label));
});

test('validate: ok exits 0; a bad file exits 1 and lists every problem', () => {
  const ok = run(['validate', example]);
  assert.equal(ok.status, 0, ok.stderr);
  assert.match(ok.stdout, /is valid/);
  const bad = run(['validate', write('bad.json', { title: '', to: { lang: 'pt' }, sets: [{ name: 'S', phrases: [{ say: 'a' }] }], theme: 'neon', extra: 1 })]);
  assert.equal(bad.status, 1);
  assert.match(bad.stderr, /4 problems/);
  const broken = run(['validate', write('broken.json', '{ "title": ')]);
  assert.equal(broken.status, 1);
  assert.match(broken.stderr, /not valid JSON/);
  assert.match(run(['validate', 'missing.json']).stderr, /no such file/);
  const bom = run(['validate', write('bom.json', String.fromCharCode(0xfeff) + '{"title":"T","to":{"lang":"pt"},"sets":[{"name":"S","phrases":[{"say":"a","text":"b"}]}]}')]);
  assert.equal(bom.status, 0, bom.stderr);
});

test('render writes the HTML file; theme and paper flags apply', () => {
  const out = path.join(tmp, 'out', 'card.html');
  const r = run(['render', example, '--theme', 'sticker', '--paper', 'letter', '--format', 'cards', '--out', out]);
  assert.equal(r.status, 0, r.stderr);
  assert.match(r.stdout, /cards, theme sticker, paper US Letter/);
  const html = fs.readFileSync(out, 'utf8');
  assert.match(html, /theme-sticker/);
  assert.match(html, /@page\{size:215.9mm 279.4mm/);
});

test('render defaults to a booklet next to the input file', () => {
  const input = write('trip.json', { title: 'T', to: { lang: 'pt' }, sets: [{ name: 'S', phrases: [{ say: 'a', text: 'b' }] }] });
  const r = run(['render', input]);
  assert.equal(r.status, 0, r.stderr);
  assert.match(r.stdout, /print duplex/);
  assert.ok(fs.existsSync(path.join(tmp, 'trip-booklet.html')));
  assert.ok(fs.existsSync(input), 'keeps the input');
});

test('build writes the booklet, the sheet and the cards', () => {
  const dir = path.join(tmp, 'all');
  const r = run(['build', example, '--out-dir', dir]);
  assert.equal(r.status, 0, r.stderr);
  const names = fs.readdirSync(dir).sort();
  assert.deepEqual(names.map((n) => n.replace(/^.*-(\w+)\.html$/, '$1')), ['booklet', 'cards', 'sheet']);
});

test('preview renders the chosen themes', () => {
  const out = path.join(tmp, 'prev.html');
  const r = run(['preview', example, '--themes', 'airmail,sticker', '--out', out]);
  assert.equal(r.status, 0, r.stderr);
  assert.equal((fs.readFileSync(out, 'utf8').match(/<figure/g) || []).length, 2);
});

test('usage errors exit 2', () => {
  assert.equal(run(['bogus']).status, 2);
  assert.equal(run(['render']).status, 2);
  assert.equal(run(['render', example, '--theme', 'neon']).status, 2);
  assert.equal(run(['render', example, '--paper']).status, 2);
  assert.equal(run(['render', example, '--format', 'poster']).status, 2);
  assert.equal(run(['pdf']).status, 2);
});

test('pdf of a missing file exits 1 with a clear message', () => {
  const r = run(['pdf', 'nope.html']);
  assert.equal(r.status, 1);
  assert.match(r.stderr, /no such file/);
});
