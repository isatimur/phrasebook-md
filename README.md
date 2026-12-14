# phrasebook-md

[![CI](https://github.com/isatimur/phrasebook-md/actions/workflows/ci.yml/badge.svg)](https://github.com/isatimur/phrasebook-md/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![Release](https://img.shields.io/github/v/release/isatimur/phrasebook-md)](https://github.com/isatimur/phrasebook-md/releases)
[![Website](https://img.shields.io/badge/site-isatimur.github.io-17181b)](https://isatimur.github.io/phrasebook-md/)

Give your agent a trip and the phrases you need, get a pocket phrasebook.

![The Lisbon weekend phrasebook cover in the airmail theme](site/shots/lisbon-weekend-cover.jpg)

phrasebook-md is an agent skill for Claude Code, Cursor, Codex and other coding agents, with a zero-dependency Node CLI. Website: https://isatimur.github.io/phrasebook-md/

## What it does

- Turns a trip and your phrases into one small JSON file, and the JSON into print-ready HTML.
- Makes three things: a pocket booklet (A6 pages imposed on A4 or US Letter for duplex printing), a one-page cheat sheet and flash cards.
- Never translates. Every phrase comes from you. The examples say "verify with a native speaker".
- Prints Latin, Cyrillic, Greek, Arabic and Hebrew (right to left), CJK, Thai and Devanagari with Noto fonts.
- Ships five themes, each with its own type and cover.
- Runs on Node 20 or newer with no dependencies. Playwright is optional, for PDF export.

## Install

Claude Code:

```text
/plugin marketplace add isatimur/phrasebook-md
/plugin install phrasebook-md@phrasebook-md
```

Cursor, Codex and other agents ([skills.sh](https://skills.sh)):

```bash
npx skills add isatimur/phrasebook-md
```

Command line (Node 20 or newer):

```bash
npx github:isatimur/phrasebook-md build trip.json
```

## Ask your agent

> Make me a pocket phrasebook for a weekend in Lisbon. English to Portuguese. Here are my phrases: ...

The skill will:

1. Ask for the languages, the phrase sets and the paper size.
2. Write a small JSON file next to your notes.
3. Validate it and fix every problem it finds.
4. Show your phrases in every theme, so you can pick one.
5. Build the booklet, the cheat sheet and the cards, and tell you how to print and fold them.

The skill never invents phrases or pronunciations.

## Print and fold

1. Print `trip-booklet.html` duplex, flip on the long edge, at 100% scale with "Background graphics" on.
2. Cut each sheet across the middle.
3. Nest the strips in order, outermost first, and fold. Staple the fold if you like.

The page order for 4, 8, 12 and more pages is covered by tests. Do a test print on plain paper first.

## Themes

| | |
| --- | --- |
| ![Airmail theme cover](site/shots/lisbon-weekend-cover.jpg) **airmail**: cream, navy and a red stamp | ![Departures theme cover](site/shots/athens-in-spring-cover.jpg) **departures**: charcoal and amber, like an airport board |
| ![Field notes theme cover](site/shots/cairo-market-days-cover.jpg) **fieldnotes**: kraft cover and handwriting | ![Azulejo theme cover](site/shots/tokyo-first-trip-cover.jpg) **azulejo**: cobalt blue tile |
| ![Sticker theme cover](site/shots/bangkok-street-food-cover.jpg) **sticker**: sunny yellow, thick outlines | |

More in [skills/phrasebook-md/references/themes.md](skills/phrasebook-md/references/themes.md).

## Use the CLI

From a clone, run `node cli/phrasebook-md.mjs <command>`. Without a clone, use `npx github:isatimur/phrasebook-md <command>`.

```text
phrasebook-md validate <trip.json>
phrasebook-md render   <trip.json> [--format booklet|pages|sheet|cards] [--theme <id>] [--paper a4|letter] [--out file.html]
phrasebook-md build    <trip.json> [--theme <id>] [--paper a4|letter] [--out-dir dir]
phrasebook-md preview  <trip.json> [--themes a,b] [--out previews.html]
phrasebook-md pdf      <file.html> [--out file.pdf]    # only when Playwright is installed
phrasebook-md themes
```

The input format is in [skills/phrasebook-md/references/schema.md](skills/phrasebook-md/references/schema.md) and [schema/phrasebook-md.schema.json](schema/phrasebook-md.schema.json). The five trips in [examples/](examples/) are fictional.

## Develop

Run `npm install` once. It fetches [skill-kit](https://github.com/isatimur/skill-kit), which runs the checks below.

```bash
npm test             # engine, imposition, XSS, CLI and repo tests (node --test)
npm run check        # manifests, versions, layout, site links, npm pack contents
npm run print-check  # every example x theme x format x paper prints to the planned page count (needs Playwright)
npm run site         # rebuild site/examples, site/shots and the sitemap (needs Playwright)
npm run og           # rebuild og.png, the favicons and the plugin icon (needs Playwright)
npm run shots        # screenshot the site at 1440, 768 and 390 px (needs Playwright)
```

Set `PLAYWRIGHT_PATH` if Playwright is installed where Node cannot find it. See [CONTRIBUTING.md](CONTRIBUTING.md).

## More agent skills

[presentation-md](https://github.com/isatimur/presentation-md) (slide decks), [menu-md](https://github.com/isatimur/menu-md) (menus), [invoice-md](https://github.com/isatimur/invoice-md) (invoices) and [certificate-md](https://github.com/isatimur/certificate-md) (certificates).

## License

MIT. See [LICENSE](LICENSE). Report security problems in private, as [SECURITY.md](SECURITY.md) explains.
