// Theme registry. To add a theme: copy a theme file, give it a new id,
// import it here, and add the id to the "theme" enum in both schema files.

import airmail from './airmail.mjs';
import departures from './departures.mjs';
import fieldnotes from './fieldnotes.mjs';
import azulejo from './azulejo.mjs';
import sticker from './sticker.mjs';

export const THEMES = Object.fromEntries([airmail, departures, fieldnotes, azulejo, sticker].map((t) => [t.id, t]));
export const THEME_IDS = Object.keys(THEMES);
export const DEFAULT_THEME = 'airmail';
