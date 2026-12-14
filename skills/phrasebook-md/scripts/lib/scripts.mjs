// Which writing systems a document uses, and which Noto families cover them.
// The engine never translates. It only reads the scripts the user's phrases already use.

const SCRIPTS = [
  { id: 'arabic', re: /\p{Script=Arabic}/u, family: 'Noto+Sans+Arabic:wght@400;700' },
  { id: 'hebrew', re: /\p{Script=Hebrew}/u, family: 'Noto+Sans+Hebrew:wght@400;700' },
  { id: 'thai', re: /\p{Script=Thai}/u, family: 'Noto+Sans+Thai:wght@400;700' },
  { id: 'devanagari', re: /\p{Script=Devanagari}/u, family: 'Noto+Sans+Devanagari:wght@400;700' },
  { id: 'japanese', re: /[\p{Script=Hiragana}\p{Script=Katakana}]/u, family: 'Noto+Sans+JP:wght@400;700' },
  { id: 'korean', re: /\p{Script=Hangul}/u, family: 'Noto+Sans+KR:wght@400;700' },
  { id: 'han', re: /\p{Script=Han}/u, family: 'Noto+Sans+SC:wght@400;700' },
  { id: 'greek-cyrillic', re: /[\p{Script=Greek}\p{Script=Cyrillic}]/u, family: 'Noto+Sans:wght@400;700' },
];

/** The ids of the writing systems found in a text. */
export function scriptsIn(text) {
  const s = String(text ?? '');
  return SCRIPTS.filter((x) => x.re.test(s)).map((x) => x.id);
}

/** Google Fonts families (Noto) for every script in the document's phrases. */
export function noto(doc) {
  const text = doc.sets.flatMap((s) => s.phrases.map((p) => `${p.say} ${p.text}`)).join(' ');
  const found = new Set(scriptsIn(text));
  const families = SCRIPTS.filter((x) => found.has(x.id)).map((x) => x.family);
  // Han text without kana is Chinese; with kana the JP family already covers it.
  return found.has('japanese') ? families.filter((f) => !f.startsWith('Noto+Sans+SC')) : families;
}

// Every script in one stack, so the browser picks the right face glyph by glyph.
export const NOTO_STACK = '"Noto Sans","Noto Sans JP","Noto Sans SC","Noto Sans KR","Noto Sans Arabic","Noto Sans Hebrew","Noto Sans Thai","Noto Sans Devanagari"';
