// What `npm run print-check` prints. The kit (skill-kit) does the rest:
// it opens each case in Chromium, prints it to PDF, and checks the page count and the text scale.
// Every example x theme x format x paper must print to the page count the engine plans.
import { readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { build } from '../skills/phrasebook-md/scripts/lib/render.mjs';
import { validate } from '../skills/phrasebook-md/scripts/lib/validate.mjs';
import { PAPER_IDS } from '../skills/phrasebook-md/scripts/lib/papers.mjs';
import { THEME_IDS } from '../skills/phrasebook-md/scripts/themes/index.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

export function* cases() {
  const examples = readdirSync(path.join(root, 'examples')).filter((f) => f.endsWith('.json')).sort();
  for (const file of examples) {
    const doc = JSON.parse(readFileSync(path.join(root, 'examples', file), 'utf8'));
    const { errors } = validate(doc);
    if (errors.length) throw new Error(`${file}: ${errors.join('; ')}`);
    const base = path.basename(file, '.json');
    for (const theme of THEME_IDS) {
      for (const format of ['booklet', 'sheet', 'cards']) {
        for (const paper of PAPER_IDS) {
          const { html, sheets } = build(doc, { theme, paper, format });
          yield { name: `${base}-${theme}-${format}-${paper}`, html, pages: sheets };
        }
      }
      const { html, sheets } = build(doc, { theme, format: 'pages' });
      yield { name: `${base}-${theme}-pages`, html, pages: sheets };
    }
  }
}

// Below this the fit script has shrunk the text too far to read.
export const minScale = 0.7;
