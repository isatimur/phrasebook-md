// Layout: split phrases over pages, and impose the pages on sheets.
// Pure functions with no HTML, so the page order is easy to test.

const wide = (ch) => /[ᄀ-ᇿ⺀-鿿가-힯豈-﫿＀-｠]/.test(ch);
/** Width of a text in "letter units": CJK counts double. */
export function units(text) {
  let n = 0;
  for (const ch of String(text ?? '')) n += wide(ch) ? 2 : 1;
  return n;
}

/** Height in millimetres of one phrase block on a page of the given width (mm). */
export function phraseHeight(ph, width = 105) {
  const k = width / 105;
  const say = Math.max(1, Math.ceil(units(ph.say) / (46 * k)));
  const text = Math.max(1, Math.ceil(units(ph.text) / (24 * k)));
  const sound = ph.sound ? Math.max(1, Math.ceil(units(ph.sound) / (46 * k))) : 0;
  const note = ph.note ? 1 : 0;
  return (say * 3.3 + text * 6.2 + sound * 3.4 + note * 3.2 + 3.6) * 1;
}

/**
 * Split the sets into page panels. Each panel holds one set (or part of one).
 * Returns [{ set, kind, name, part, parts, phrases }].
 */
export function paginateSets(doc, geom) {
  const cap = 106 * (geom.h / 148);
  const out = [];
  for (const set of doc.sets) {
    const chunks = [];
    let cur = [];
    let used = 0;
    for (const ph of set.phrases) {
      const h = phraseHeight(ph, geom.w);
      if (cur.length && used + h > cap) {
        chunks.push(cur);
        cur = [];
        used = 0;
      }
      cur.push(ph);
      used += h;
    }
    if (cur.length) chunks.push(cur);
    chunks.forEach((phrases, i) => out.push({ type: 'set', name: set.name, kind: set.kind || 'custom', part: i + 1, parts: chunks.length, phrases }));
  }
  return out;
}

/**
 * The reading-order panels of a booklet: cover, contents, sets, notes, back cover.
 * The count is a multiple of four, so the sheets fold cleanly.
 */
export function bookPanels(doc, geom) {
  const sets = paginateSets(doc, geom);
  const panels = [{ type: 'cover' }, { type: 'contents' }, ...sets];
  while ((panels.length + 1) % 4 !== 0) panels.push({ type: 'notes' });
  panels.push({ type: 'back' });
  panels.forEach((p, i) => (p.n = i + 1));
  return panels;
}

/**
 * Saddle-stitch imposition. N panels (a multiple of four) make N/4 folded strips.
 * Strip i, outermost first: front spread (N-2i, 2i+1), back spread (2i+2, N-2i-1).
 * Two strips share one sheet side, one above the other. The sheet prints duplex,
 * flipped on the long edge, so a strip's back sits in the same row as its front.
 * Returns sheets as { front: [row, row], back: [row, row] } where a row is [left, right]
 * of 1-based page numbers, or null for an empty row.
 */
export function impose(n) {
  if (n % 4 !== 0 || n < 4) throw new Error(`cannot impose ${n} pages: the count must be a multiple of four`);
  const strips = n / 4;
  const sheets = [];
  for (let s = 0; s < strips; s += 2) {
    const front = [];
    const back = [];
    for (const i of [s, s + 1]) {
      if (i < strips) {
        front.push([n - 2 * i, 2 * i + 1]);
        back.push([2 * i + 2, n - 2 * i - 1]);
      } else {
        front.push(null);
        back.push(null);
      }
    }
    sheets.push({ front, back });
  }
  return sheets;
}

/** Flash cards: eight per sheet side (2 across, 4 down). Back sides mirror the columns for duplex. */
export const CARDS_PER_SIDE = 8;
export function cardSides(count) {
  const sheets = Math.ceil(count / CARDS_PER_SIDE);
  const sides = [];
  for (let s = 0; s < sheets; s++) {
    const front = [];
    const back = [];
    for (let r = 0; r < 4; r++) {
      const a = s * CARDS_PER_SIDE + r * 2;
      front.push(a < count ? a : null, a + 1 < count ? a + 1 : null);
      back.push(a + 1 < count ? a + 1 : null, a < count ? a : null);
    }
    sides.push(front, back);
  }
  return sides;
}

/** Geometry of one booklet page on a sheet: a quarter of the sheet. */
export function cellGeom(paper) {
  const w = paper.w / 2;
  const h = paper.h / 2;
  return { w, h, k: Math.min(w / 105, h / 148) };
}
