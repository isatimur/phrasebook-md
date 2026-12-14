// Render a phrasebook to one self-contained HTML file.
// Four formats: booklet (A6 pages imposed on A4 or Letter, duplex), pages (A6 in reading order),
// sheet (one-page cheat sheet) and cards (flash cards, eight per sheet side).
// A small inline script shrinks text until each page fits (data-fit="ok" on <html>).

import { esc } from './text.mjs';
import { PAPERS, DEFAULT_PAPER, A6, FORMATS, DEFAULT_FORMAT } from './papers.mjs';
import { THEMES, THEME_IDS, DEFAULT_THEME } from '../themes/index.mjs';
import { NOTO_STACK, noto } from './scripts.mjs';
import { bookPanels, impose, cardSides, cellGeom, CARDS_PER_SIDE } from './layout.mjs';

const ICONS = {
  greetings: 'M4 5h16v10H9l-5 4z',
  food: 'M7 3v7M4.5 3v4.5a2.5 2.5 0 0 0 5 0V3M7 10v11M17 21V3c-2.5 1.2-3.5 4-3.5 7.5H17',
  directions: 'M12 3l6 17-6-4-6 4z',
  emergencies: 'M10 4h4v6h6v4h-6v6h-4v-6H4v-4h6z',
  shopping: 'M5 8h14l-1 12H6zM9 8V6.5a3 3 0 0 1 6 0V8',
  custom: 'M12 3l2.7 5.8 6.3.8-4.6 4.3 1.2 6.3L12 17l-5.6 3.2 1.2-6.3L3 9.6l6.3-.8z',
};
const PLANE = 'M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z';

const icon = (kind) => `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="${ICONS[kind] || ICONS.custom}" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/></svg>`;
const stamp = (cls) => `<svg class="${cls}" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="46" fill="none" stroke="currentColor" stroke-width="3"/><circle cx="50" cy="50" r="39" fill="none" stroke="currentColor" stroke-width="1" stroke-dasharray="2 3"/><g transform="translate(50 50) rotate(-18) scale(2.5) translate(-12 -12)"><path d="${PLANE}" transform="rotate(45 12 12)" fill="currentColor"/></g></svg>`;

const BASE_CSS = `
*{box-sizing:border-box;margin:0;padding:0}
html{-webkit-print-color-adjust:exact;print-color-adjust:exact;-webkit-text-size-adjust:100%}
body{background:#d9d6cf;min-height:100vh;display:flex;flex-wrap:wrap;gap:36px;justify-content:center;align-items:flex-start;padding:36px 16px}
.pg,.fc{position:relative;flex:none;width:var(--w);height:var(--h);overflow:hidden;background:var(--paper);color:var(--ink);font-family:var(--body);overflow-wrap:anywhere;line-height:1.3;font-size:calc(var(--k) * var(--scale, 1) * 8.6pt)}
.pg{display:flex;flex-direction:column;padding:calc(var(--k)*9mm) calc(var(--k)*8mm) calc(var(--k)*6mm)}
.pg-pages{box-shadow:0 1px 2px rgba(0,0,0,.1),0 14px 34px rgba(0,0,0,.2)}
.ico{width:1.25em;height:1.25em;flex:none}
.pg-head{flex:none;display:flex;align-items:center;gap:.8em;margin-bottom:.9em}
.pg-head .ico{width:2.3em;height:2.3em;padding:.45em;border:.25mm solid currentColor;border-radius:50%;color:var(--accent)}
.pg-kicker{display:block;font-size:.72em;letter-spacing:.16em;text-transform:uppercase;color:var(--accent);font-weight:700}
.pg-title{font-family:var(--display);font-size:1.95em;line-height:1.02;color:var(--ink)}
.pg-body{flex:1 1 auto;min-height:0;overflow:hidden}
.pg-foot{flex:none;display:flex;justify-content:space-between;gap:1em;padding-top:.8em;font-size:.78em;color:var(--muted)}
.folio{font-family:var(--display);font-weight:700;color:var(--ink)}
.ph{padding:.55em 0;border-bottom:.2mm solid var(--rule)}
.ph:last-child{border-bottom:0}
.ph-say{font-size:.86em;color:var(--muted)}
.ph-text{font-family:var(--tx),${NOTO_STACK},sans-serif;font-size:1.55em;line-height:1.2;font-weight:600;margin-top:.08em;color:var(--ink)}
.ph-sound{font-size:.86em;font-style:italic;color:var(--accent)}
.ph-note{font-size:.78em;color:var(--muted)}
.toc{list-style:none}
.toc li{display:flex;align-items:baseline;gap:.5em;padding:.5em 0;font-size:1.12em}
.toc-dots{flex:1;border-bottom:.3mm dotted var(--muted);transform:translateY(-.25em)}
.toc-n{font-family:var(--display);font-weight:700}
.howto{margin-top:1.2em;padding:.8em 1em;border-left:.8mm solid var(--accent);background:var(--tint);font-size:.95em}
.lines{height:100%;display:flex;flex-direction:column;justify-content:space-between;padding-bottom:1em}
.lines i{display:block;border-bottom:.25mm solid var(--rule);height:1px;flex:1;max-height:9mm}
.pg-cover,.pg-back{justify-content:space-between}
.cv-top{flex:1 1 auto;min-height:0;overflow:hidden;position:relative;z-index:2;display:flex;flex-direction:column}
.cv-langs{position:relative;z-index:3;display:flex;align-items:center;gap:.6em;font-size:1em}
.cv-band{flex:none;position:relative;z-index:3}
.bk-text{position:relative;z-index:3}
.pg-back{text-align:center;align-items:center}
.pg-back p{max-width:22em}
.sheetbox{display:flex;flex-direction:column;gap:10px;align-items:center}
.sheetbox figcaption,.preview figcaption{font:500 13px/1.3 system-ui,-apple-system,"Segoe UI",sans-serif;color:#26282c}
.sheetbox figcaption span,.preview figcaption span{color:#5f6368;font-weight:400}
.sheet{position:relative;width:var(--sw);height:calc(var(--sh) - .4mm);background:#fff;overflow:hidden;box-shadow:0 1px 2px rgba(0,0,0,.1),0 14px 34px rgba(0,0,0,.2)}
.sheet-book{display:grid;grid-template-columns:1fr 1fr;grid-template-rows:1fr 1fr}
.sheet-book::before{content:"";position:absolute;z-index:5;left:50%;top:0;bottom:0;border-left:.25mm dashed rgba(60,60,60,.55)}
.sheet-book::after{content:"";position:absolute;z-index:5;top:50%;left:0;right:0;border-top:.25mm dashed rgba(60,60,60,.7)}
.sheet-book .pg{width:100%;height:100%}
.sheet-cards{display:grid;grid-template-columns:1fr 1fr;grid-template-rows:repeat(4,1fr)}
.sheet-cards .fc{width:100%;height:100%}
.fc::after{content:"";position:absolute;inset:0;border:.25mm dashed rgba(60,60,60,.5);pointer-events:none;z-index:5}
.blank{background:#fff}
.fc{display:flex;flex-direction:column;padding:calc(var(--k)*5mm) calc(var(--k)*7mm);font-size:calc(var(--k) * var(--scale, 1) * 10pt)}
.fc-top{flex:none;display:flex;align-items:center;gap:.5em;font-size:.68em;letter-spacing:.16em;text-transform:uppercase;color:var(--accent);font-weight:700}
.fc-body{flex:1 1 auto;min-height:0;overflow:hidden;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;gap:.35em}
.fc-say{font-family:var(--display);font-size:1.7em;line-height:1.15;font-weight:600}
.fc-text{font-family:var(--tx),${NOTO_STACK},sans-serif;font-size:2.3em;line-height:1.15;font-weight:600}
.fc-sound{font-size:1em;font-style:italic;color:var(--accent)}
.fc-note{font-size:.78em;color:var(--muted)}
.fc-side{flex:none;font-size:.62em;letter-spacing:.16em;text-transform:uppercase;color:var(--muted);text-align:center}
.pg-sheet{--k:1;width:100%;height:100%;padding:calc(var(--k)*11mm) calc(var(--k)*11mm) calc(var(--k)*9mm);font-size:calc(var(--scale, 1) * 8.6pt)}
.sh-head{flex:none;display:flex;justify-content:space-between;align-items:flex-end;gap:1em;padding-bottom:.9em;margin-bottom:1em;border-bottom:.5mm solid var(--ink)}
.sh-eyebrow{font-size:.78em;letter-spacing:.18em;text-transform:uppercase;color:var(--accent);font-weight:700}
.sh-title{font-family:var(--display);font-size:2.6em;line-height:1}
.sh-langs{font-size:1em;color:var(--muted);text-align:end}
.sh-body{flex:1 1 auto;min-height:0;overflow:hidden;display:grid;grid-template-columns:1fr 1fr;gap:1.2em 2.2em;align-content:start;align-items:start}
.sh-set-name{display:flex;align-items:center;gap:.5em;font-family:var(--display);font-size:1.3em;color:var(--accent);padding-bottom:.25em;border-bottom:.3mm solid var(--accent);margin-bottom:.1em}
.pg-sheet .ph{display:grid;grid-template-columns:42% 1fr;column-gap:.8em;align-items:baseline;padding:.4em 0}
.pg-sheet .ph-say{grid-column:1;grid-row:1 / span 2}
.pg-sheet .ph-text{grid-column:2;font-size:1.3em;margin:0}
.pg-sheet .ph-sound,.pg-sheet .ph-note{grid-column:2}
.sh-foot{flex:none;display:flex;justify-content:space-between;gap:1em;padding-top:.8em;margin-top:.8em;border-top:.3mm solid var(--rule);font-size:.8em;color:var(--muted)}
.preview{display:flex;flex-direction:column;align-items:center;gap:12px}
.preview-row{display:flex;gap:14px}
.sheetbox-print{display:contents}
@media print{
  html,body{width:auto;height:auto}
  body{background:none;padding:0;display:block;min-height:0}
  .sheetbox{display:block;break-after:page}
  .sheetbox:last-child{break-after:auto}
  .sheetbox figcaption{display:none}
  .sheet,.pg-pages{box-shadow:none}
  body.is-pages{display:block}
  .pg-pages{break-after:page}
  .pg-pages:last-child{break-after:auto}
}`;

const FIT_SCRIPT = `(function(){function fit(){var bad=0,min=1;document.querySelectorAll('[data-fitbox]').forEach(function(b){var c=b.closest('.pg,.fc');var s=1;c.style.setProperty('--scale','1');while((b.scrollHeight>b.clientHeight+1||b.scrollWidth>b.clientWidth+1)&&s>0.56){s=Math.round((s-0.03)*100)/100;c.style.setProperty('--scale',String(s));}c.setAttribute('data-scale',String(s));if(s<min)min=s;if(b.scrollHeight>b.clientHeight+1||b.scrollWidth>b.clientWidth+1)bad++;});document.documentElement.setAttribute('data-min-scale',String(min));document.documentElement.setAttribute('data-fit',bad?'overflow':'ok');}
fit();if(document.fonts&&document.fonts.ready)document.fonts.ready.then(fit);addEventListener('load',fit);addEventListener('beforeprint',fit);})();`;

function pickTheme(id) {
  const theme = THEMES[id];
  if (!theme) throw new Error(`unknown theme "${id}"; use one of: ${THEME_IDS.join(', ')}`);
  return theme;
}

function pickPaper(id) {
  const paper = PAPERS[id];
  if (!paper) throw new Error(`unknown paper "${id}"; use one of: ${Object.keys(PAPERS).join(', ')}`);
  return paper;
}

function pickFormat(id) {
  if (!FORMATS.includes(id)) throw new Error(`unknown format "${id}"; use one of: ${FORMATS.join(', ')}`);
  return id;
}

/** A readable language name: the user's own, or the tag's English name. */
export function langName(l, fallback) {
  if (l?.name) return l.name;
  const tag = l?.lang || fallback;
  try {
    return new Intl.DisplayNames(['en'], { type: 'language' }).of(tag) || tag;
  } catch {
    return tag;
  }
}

function fontLink(themes, doc) {
  const families = [...new Set([...themes.flatMap((t) => t.fonts || []), ...noto(doc)])];
  if (!families.length) return '';
  return `<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?${families.map((f) => `family=${f}`).join('&amp;')}&amp;display=swap">`;
}

const style = (geom, themeId, extra = '') => `class="${extra} theme-${themeId}" style="--w:${geom.w}mm;--h:${geom.h}mm;--k:${geom.k.toFixed(4)}"`;

function phrase(ph, ctx) {
  return `<div class="ph"><p class="ph-say" lang="${esc(ctx.fromLang)}" dir="auto">${esc(ph.say)}</p><p class="ph-text" lang="${esc(ctx.toLang)}" dir="auto">${esc(ph.text)}</p>${ph.sound ? `<p class="ph-sound" dir="auto">${esc(ph.sound)}</p>` : ''}${ph.note ? `<p class="ph-note" dir="auto">${esc(ph.note)}</p>` : ''}</div>`;
}

const VERIFY = 'Phrases come from the traveller’s own list. Verify with a native speaker.';

function panel(p, ctx, geom, theme, cls = '') {
  const { doc } = ctx;
  const attrs = style(geom, theme.id, `pg pg-${p.type} ${cls}`.trim());
  const foot = (n) => `<footer class="pg-foot"><span class="folio">${n}</span><span class="pg-run" dir="auto">${esc(doc.title)}</span></footer>`;
  switch (p.type) {
    case 'cover':
      return `<section ${attrs}>
<div class="cv-art" aria-hidden="true">${stamp('cv-stamp')}</div>
<div class="cv-top" data-fitbox><p class="cv-eyebrow">Pocket phrasebook</p><h1 class="cv-title" dir="auto">${esc(doc.title)}</h1>${doc.subtitle ? `<p class="cv-sub" dir="auto">${esc(doc.subtitle)}</p>` : ''}</div>
<p class="cv-langs"><span>${esc(ctx.fromName)}</span><i aria-hidden="true">→</i><span>${esc(ctx.toName)}</span></p>
<div class="cv-band" aria-hidden="true"></div>
</section>`;
    case 'contents': {
      const rows = ctx.toc.map((t) => `<li><span class="toc-name" dir="auto">${esc(t.name)}</span><span class="toc-dots"></span><span class="toc-n">${t.n}</span></li>`).join('');
      return `<section ${attrs}>
<div class="pg-head"><div><span class="pg-kicker">${esc(ctx.fromName)} → ${esc(ctx.toName)}</span><h2 class="pg-title">Inside</h2></div></div>
<div class="pg-body" data-fitbox><ol class="toc">${rows}</ol><p class="howto">Point to the big line to show it.${ctx.hasSound ? ' Read the italic line to say it.' : ''}</p></div>
${foot(p.n)}
</section>`;
    }
    case 'set':
      return `<section ${attrs}>
<div class="pg-head">${icon(p.kind)}<div><span class="pg-kicker">Set ${p.setNo}${p.parts > 1 ? ` · part ${p.part}` : ''}</span><h2 class="pg-title" dir="auto">${esc(p.name)}</h2></div></div>
<div class="pg-body" data-fitbox>${p.phrases.map((ph) => phrase(ph, ctx)).join('')}</div>
${foot(p.n)}
</section>`;
    case 'notes':
      return `<section ${attrs}>
<div class="pg-head"><div><span class="pg-kicker">Blank page</span><h2 class="pg-title">My phrases</h2></div></div>
<div class="pg-body"><div class="lines" aria-hidden="true">${'<i></i>'.repeat(12)}</div></div>
${foot(p.n)}
</section>`;
    default:
      return `<section ${attrs}>
<div class="cv-art" aria-hidden="true">${stamp('cv-stamp')}</div>
<div class="bk-text"><p class="bk-title">Safe travels.</p><p class="bk-note">${esc(VERIFY)}</p>${doc.footer ? `<p class="bk-foot" dir="auto">${esc(doc.footer)}</p>` : ''}</div>
<p class="bk-made">Made with phrasebook-md</p>
</section>`;
  }
}

function sheetPage(ctx, geom, theme) {
  const { doc } = ctx;
  const sets = doc.sets
    .map((s) => `<section class="sh-set"><h2 class="sh-set-name" dir="auto">${icon(s.kind || 'custom')}${esc(s.name)}</h2>${s.phrases.map((ph) => phrase(ph, ctx)).join('')}</section>`)
    .join('');
  return `<section ${style(geom, theme.id, 'pg pg-sheet')}>
<header class="sh-head"><div><p class="sh-eyebrow">Cheat sheet</p><h1 class="sh-title" dir="auto">${esc(doc.title)}</h1></div><p class="sh-langs">${esc(ctx.fromName)} → ${esc(ctx.toName)}</p></header>
<div class="sh-body" data-fitbox>${sets}</div>
<footer class="sh-foot"><span>${esc(VERIFY)}</span>${doc.footer ? `<span dir="auto">${esc(doc.footer)}</span>` : ''}</footer>
</section>`;
}

function flashCard(item, side, ctx, geom, theme) {
  if (!item) return `<div class="blank"></div>`;
  const { ph, set } = item;
  const top = `<div class="fc-top">${icon(set.kind || 'custom')}<span dir="auto">${esc(set.name)}</span></div>`;
  const inner =
    side === 'front'
      ? `<p class="fc-say" lang="${esc(ctx.fromLang)}" dir="auto">${esc(ph.say)}</p>`
      : `<p class="fc-text" lang="${esc(ctx.toLang)}" dir="auto">${esc(ph.text)}</p>${ph.sound ? `<p class="fc-sound" dir="auto">${esc(ph.sound)}</p>` : ''}${ph.note ? `<p class="fc-note" dir="auto">${esc(ph.note)}</p>` : ''}`;
  return `<div ${style(geom, theme.id, `fc fc-${side}`)}>${top}<div class="fc-body" data-fitbox>${inner}</div><div class="fc-side">${side === 'front' ? esc(ctx.fromName) : esc(ctx.toName)}</div></div>`;
}

function context(doc) {
  return {
    doc,
    fromLang: doc.from?.lang || 'en',
    toLang: doc.to.lang,
    fromName: langName(doc.from, 'en'),
    toName: langName(doc.to),
    hasSound: doc.sets.some((s) => s.phrases.some((p) => p.sound)),
  };
}

function wrapPage({ doc, themes, css, body, webfonts, bodyClass = '' }) {
  return `<!doctype html>
<html lang="en" dir="ltr" data-fit="pending">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(doc.title)}</title>
${webfonts ? fontLink(themes, doc) : ''}
<style>
${css}
${BASE_CSS}
${themes.map((t) => t.css).join('\n')}
</style>
</head>
<body${bodyClass ? ` class="${bodyClass}"` : ''}>
${body}
<script>${FIT_SCRIPT}</script>
</body>
</html>
`;
}

/** Number the set panels and build the contents list. */
function prepare(panels) {
  let setNo = 0;
  let last = null;
  const toc = [];
  for (const p of panels) {
    if (p.type !== 'set') continue;
    if (p.name !== last || p.part === 1) {
      setNo++;
      toc.push({ name: p.name, n: p.n });
      last = p.name;
    }
    p.setNo = setNo;
  }
  return toc;
}

/**
 * Build a phrasebook. Returns { html, sheets, panels }.
 * "sheets" is the number of printed pages the HTML makes (the print check reads it).
 */
export function build(doc, { format, theme, paper, webfonts = true } = {}) {
  const fmt = pickFormat(format || DEFAULT_FORMAT);
  const t = pickTheme(theme || doc.theme || DEFAULT_THEME);
  const p = pickPaper(paper || doc.paper || DEFAULT_PAPER);
  const ctx = context(doc);
  const sheetCss = `@page{size:${p.w}mm ${p.h}mm;margin:0}\n:root{--sw:${p.w}mm;--sh:${p.h}mm}`;

  if (fmt === 'pages') {
    const geom = { ...A6, k: 1 };
    const panels = bookPanels(doc, geom);
    ctx.toc = prepare(panels);
    const body = panels.map((x) => panel(x, ctx, geom, t, 'pg-pages')).join('\n');
    const css = `@page{size:${A6.w}mm ${A6.h}mm;margin:0}`;
    return { html: wrapPage({ doc, themes: [t], css, body, webfonts, bodyClass: 'is-pages' }), sheets: panels.length, panels: panels.length };
  }

  if (fmt === 'sheet') {
    const geom = { w: p.w, h: p.h - 0.4, k: 1 };
    const body = `<figure class="sheetbox"><div class="sheet" style="background:none">${sheetPage(ctx, { ...geom, w: p.w, h: p.h - 0.4 }, t)}</div><figcaption>Cheat sheet <span>· ${esc(p.label)}, one page</span></figcaption></figure>`;
    return { html: wrapPage({ doc, themes: [t], css: sheetCss, body, webfonts }), sheets: 1, panels: 1 };
  }

  if (fmt === 'cards') {
    const cg = { w: p.w / 2, h: p.h / 4, k: Math.min(p.w / 2 / 105, p.h / 4 / 74.25) };
    const items = doc.sets.flatMap((s) => s.phrases.map((ph) => ({ ph, set: s })));
    const sides = cardSides(items.length);
    const body = sides
      .map((idx, i) => {
        const side = i % 2 === 0 ? 'front' : 'back';
        const cells = idx.map((n) => flashCard(n === null ? null : items[n], side, ctx, cg, t)).join('');
        return `<figure class="sheetbox"><div class="sheet sheet-cards">${cells}</div><figcaption>Cards, sheet ${Math.floor(i / 2) + 1} <span>· ${side}</span></figcaption></figure>`;
      })
      .join('\n');
    return { html: wrapPage({ doc, themes: [t], css: sheetCss, body, webfonts }), sheets: sides.length, panels: items.length };
  }

  const geom = cellGeom(p);
  const panels = bookPanels(doc, geom);
  ctx.toc = prepare(panels);
  const byN = new Map(panels.map((x) => [x.n, x]));
  const cell = (n) => (n ? panel(byN.get(n), ctx, geom, t) : '<div class="blank"></div>');
  const sheets = impose(panels.length);
  const figs = [];
  sheets.forEach((s, i) => {
    for (const side of ['front', 'back']) {
      const rows = s[side].map((r) => (r ? cell(r[0]) + cell(r[1]) : '<div class="blank"></div><div class="blank"></div>')).join('');
      figs.push(`<figure class="sheetbox"><div class="sheet sheet-book">${rows}</div><figcaption>Sheet ${i + 1} <span>· ${side}. Print duplex, flip on the long edge.</span></figcaption></figure>`);
    }
  });
  return { html: wrapPage({ doc, themes: [t], css: sheetCss, body: figs.join('\n'), webfonts }), sheets: figs.length, panels: panels.length };
}

/** The HTML string for one format. */
export function renderBook(doc, opts = {}) {
  return build(doc, opts).html;
}

/** Cover and first set page in several themes side by side, for the user to pick one. */
export function renderPreview(doc, { themes = THEME_IDS, webfonts = true } = {}) {
  const list = themes.map(pickTheme);
  const ctx = context(doc);
  const geom = { ...A6, k: 1 };
  const panels = bookPanels(doc, geom);
  ctx.toc = prepare(panels);
  const pick = [panels[0], panels[2]];
  const body = list
    .map((t) => `<figure class="preview"><div class="preview-row">${pick.map((x) => panel(x, ctx, geom, t, 'pg-pages')).join('')}</div><figcaption>${esc(t.id)} <span>· ${esc(t.label)}</span></figcaption></figure>`)
    .join('\n');
  return wrapPage({ doc, themes: list, css: '', body, webfonts, bodyClass: 'is-preview' });
}
