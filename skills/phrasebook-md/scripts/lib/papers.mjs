// Sheet sizes in millimetres, portrait. A6 pages are cut from an A4 or Letter sheet.

export const PAPERS = {
  a4: { w: 210, h: 297, label: 'A4' },
  letter: { w: 215.9, h: 279.4, label: 'US Letter' },
};
export const PAPER_IDS = Object.keys(PAPERS);
export const DEFAULT_PAPER = 'a4';

// One booklet page is a quarter of the sheet; "pages" format shows true A6.
export const A6 = { w: 105, h: 148 };

export const FORMATS = ['booklet', 'pages', 'sheet', 'cards'];
export const DEFAULT_FORMAT = 'booklet';
