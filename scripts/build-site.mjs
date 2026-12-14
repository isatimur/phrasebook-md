// Build the website assets from the real engine. Never hand-draw a sample.
//   site/examples/<example>-<format>.html   every example in its own theme: booklet, sheet, cards, pages
//   site/shots/<example>-<part>.jpg         cover, first page and first flash card of every example
//   site/shots/booklet.jpg, sheet.jpg       the imposed sheet and the cheat sheet of the first example
//   site/sitemap.xml                        the home page plus every example page
// Run: npm run site            (shots need Playwright and skill-kit; skip them with --no-shots)
import { readdirSync, readFileSync, writeFileSync, mkdirSync, rmSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { build } from '../skills/phrasebook-md/scripts/lib/render.mjs';
import { validate } from '../skills/phrasebook-md/scripts/lib/validate.mjs';

const SITE_URL = 'https://isatimur.github.io/phrasebook-md/';
const FORMATS = ['booklet', 'sheet', 'cards', 'pages'];
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const site = path.join(root, 'site');
const exDir = path.join(site, 'examples');
const shotDir = path.join(site, 'shots');
rmSync(exDir, { recursive: true, force: true });
rmSync(shotDir, { recursive: true, force: true });
for (const d of [exDir, shotDir]) mkdirSync(d, { recursive: true });

const files = readdirSync(path.join(root, 'examples')).filter((f) => f.endsWith('.json')).sort();
const pages = [];
for (const file of files) {
  const name = path.basename(file, '.json');
  const doc = JSON.parse(readFileSync(path.join(root, 'examples', file), 'utf8'));
  const { errors } = validate(doc);
  if (errors.length) throw new Error(`${file}: ${errors.join('; ')}`);
  for (const format of FORMATS) {
    const out = path.join(exDir, `${name}-${format}.html`);
    writeFileSync(out, build(doc, { format }).html);
    pages.push({ out, name, format });
  }
}
console.log(`rendered ${pages.length} pages into site/examples/`);

const today = new Date().toISOString().slice(0, 10);
const urls = [`  <url><loc>${SITE_URL}</loc><lastmod>${today}</lastmod></url>`].concat(
  pages.map((p) => `  <url><loc>${SITE_URL}examples/${path.basename(p.out)}</loc></url>`),
);
writeFileSync(
  path.join(site, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`,
);
console.log(`wrote site/sitemap.xml: ${urls.length} URLs`);

if (!process.argv.includes('--no-shots')) {
  const { withBrowser } = await import('skill-kit');
  const first = path.basename(files[0], '.json');
  await withBrowser(async ({ page, open }) => {
    const shoot = async (selector, target) => {
      await (await page.$(selector)).screenshot({ path: path.join(shotDir, target), type: 'jpeg', quality: 88 });
      console.log(`shot site/shots/${target}`);
    };
    for (const p of pages) {
      if (p.format === 'pages') {
        await open(p.out);
        await shoot('.pg-cover', `${p.name}-cover.jpg`);
        await shoot('.pg-set', `${p.name}-page.jpg`);
        const fit = await page.evaluate(() => document.documentElement.dataset.fit);
        if (fit !== 'ok') throw new Error(`${p.out}: the text does not fit the page`);
      } else if (p.format === 'cards') {
        await open(p.out);
        await shoot('.fc-front', `${p.name}-card-front.jpg`);
        await shoot('.fc-back', `${p.name}-card-back.jpg`);
      } else if (p.name === first && p.format === 'booklet') {
        await open(p.out);
        await shoot('.sheet', 'booklet.jpg');
      } else if (p.name === first && p.format === 'sheet') {
        await open(p.out);
        await shoot('.sheet', 'sheet.jpg');
      }
    }
  }, { viewport: { width: 1000, height: 1200 }, deviceScaleFactor: 2 });
}
