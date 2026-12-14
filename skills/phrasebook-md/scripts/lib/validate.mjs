// Validate a phrasebook document. Zero dependencies: this mirrors schema/phrasebook-md.schema.json,
// and test/engine.test.mjs keeps the two in step.

import { THEME_IDS } from '../themes/index.mjs';
import { PAPER_IDS } from './papers.mjs';
import { charCount } from './text.mjs';

export const LIMITS = { title: 80, subtitle: 60, footer: 100 };
export const LANG_LIMIT = 30;
export const SET_LIMITS = { name: 40 };
export const PHRASE_LIMITS = { say: 140, text: 140, sound: 140, note: 80 };
export const MAX_SETS = 8;
export const MAX_PER_SET = 14;
export const MAX_TOTAL = 80;
export const KINDS = ['greetings', 'food', 'directions', 'emergencies', 'shopping', 'custom'];
export const REQUIRED = ['title', 'to', 'sets'];

const FIELDS = ['$schema', 'title', 'subtitle', 'from', 'to', 'sets', 'footer', 'theme', 'paper'];
const LANG = /^[A-Za-z]{2,3}(-[A-Za-z0-9]{2,8})*$/;
const isObj = (v) => v && typeof v === 'object' && !Array.isArray(v);

function checkOnly(obj, allowed, where, errors) {
  for (const key of Object.keys(obj)) {
    if (!allowed.includes(key)) errors.push(`${where}: unknown field "${key}" (allowed: ${allowed.join(', ')})`);
  }
}

function checkLimits(obj, limits, where, errors) {
  for (const [key, max] of Object.entries(limits)) {
    if (obj[key] !== undefined && typeof obj[key] !== 'string') errors.push(`${where}: "${key}" must be text`);
    else if (typeof obj[key] === 'string' && charCount(obj[key]) > max) {
      errors.push(`${where}: "${key}" has ${charCount(obj[key])} characters; the limit is ${max}`);
    }
  }
}

function checkLang(value, key, errors, required) {
  if (value === undefined) {
    if (required) errors.push(`"${key}" is required: give { "lang": "pt", "name": "Portuguese" }`);
    return;
  }
  if (!isObj(value)) return void errors.push(`"${key}" must be an object like { "lang": "pt", "name": "Portuguese" }`);
  checkOnly(value, ['lang', 'name'], `"${key}"`, errors);
  if (typeof value.lang !== 'string' || !LANG.test(value.lang)) {
    errors.push(`"${key}.lang" is required and must be a language tag such as "en", "pt-PT" or "ar"`);
  }
  if (value.name !== undefined && (typeof value.name !== 'string' || charCount(value.name) > LANG_LIMIT)) {
    errors.push(`"${key}.name" must be text of at most ${LANG_LIMIT} characters`);
  }
}

/** Check a document. Returns { errors, warnings }; errors block rendering. */
export function validate(doc) {
  const errors = [];
  const warnings = [];
  if (!isObj(doc)) return { errors: ['the file must hold one JSON object'], warnings };
  checkOnly(doc, FIELDS, 'the file', errors);
  if (typeof doc.title !== 'string' || doc.title.trim() === '') errors.push('"title" is required and must be non-empty text');
  if (doc.$schema !== undefined && typeof doc.$schema !== 'string') errors.push('"$schema" must be text');
  if (doc.theme !== undefined && typeof doc.theme !== 'string') errors.push('"theme" must be text');
  if (doc.paper !== undefined && typeof doc.paper !== 'string') errors.push('"paper" must be text');
  checkLimits(doc, LIMITS, 'the file', errors);
  checkLang(doc.from, 'from', errors, false);
  checkLang(doc.to, 'to', errors, true);
  if (typeof doc.theme === 'string' && !THEME_IDS.includes(doc.theme)) {
    errors.push(`"theme" is "${doc.theme}"; use one of: ${THEME_IDS.join(', ')}`);
  }
  if (typeof doc.paper === 'string' && !PAPER_IDS.includes(doc.paper)) {
    errors.push(`"paper" is "${doc.paper}"; use one of: ${PAPER_IDS.join(', ')}`);
  }

  if (!Array.isArray(doc.sets) || doc.sets.length === 0) {
    errors.push('"sets" is required: give 1 to ' + MAX_SETS + ' phrase sets');
    return { errors, warnings };
  }
  if (doc.sets.length > MAX_SETS) errors.push(`"sets" has ${doc.sets.length} sets; the limit is ${MAX_SETS}`);
  let total = 0;
  let noSound = 0;
  doc.sets.forEach((set, i) => {
    const where = `sets[${i}]`;
    if (!isObj(set)) return void errors.push(`${where} must be an object`);
    checkOnly(set, ['name', 'kind', 'phrases'], where, errors);
    if (typeof set.name !== 'string' || set.name.trim() === '') errors.push(`${where}: "name" is required`);
    checkLimits(set, SET_LIMITS, where, errors);
    if (set.kind !== undefined && !KINDS.includes(set.kind)) errors.push(`${where}: "kind" is "${set.kind}"; use one of: ${KINDS.join(', ')}`);
    if (!Array.isArray(set.phrases) || set.phrases.length === 0) {
      errors.push(`${where}: "phrases" is required: give 1 to ${MAX_PER_SET} phrases`);
      return;
    }
    if (set.phrases.length > MAX_PER_SET) errors.push(`${where}: ${set.phrases.length} phrases; the limit is ${MAX_PER_SET}. Split the set.`);
    set.phrases.forEach((ph, j) => {
      const w = `${where}.phrases[${j}]`;
      if (!isObj(ph)) return void errors.push(`${w} must be an object like { "say": "Hello", "text": "Olá" }`);
      checkOnly(ph, ['say', 'text', 'sound', 'note'], w, errors);
      for (const key of ['say', 'text']) {
        if (typeof ph[key] !== 'string' || ph[key].trim() === '') errors.push(`${w}: "${key}" is required and must be non-empty text`);
      }
      checkLimits(ph, PHRASE_LIMITS, w, errors);
      total++;
      if (!ph.sound) noSound++;
    });
  });
  if (total > MAX_TOTAL) errors.push(`the phrasebook has ${total} phrases; the limit is ${MAX_TOTAL}`);
  if (total > 0 && noSound === total) {
    warnings.push('no phrase has a "sound" line. Add the pronunciation the user gives you; never invent one.');
  }
  return { errors, warnings };
}
