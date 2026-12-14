# Changelog

All notable changes to this project are listed here.

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and the project uses [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [0.1.0] - 2026-12-02

First release.

### Added

- Agent skill `phrasebook-md` for Claude Code, Cursor, Codex and other agents. The skill asks for the trip and the phrases, writes a JSON file, validates it, shows theme previews and builds the phrasebook.
- Zero-dependency Node CLI (Node 20 or newer) with the commands `validate`, `render`, `build`, `preview`, `pdf` and `themes`.
- Three outputs: a pocket booklet (A6 pages, saddle-stitch imposition on A4 or US Letter for duplex printing), a one-page cheat sheet and flash cards (eight per sheet side, duplex).
- Five themes: `airmail`, `departures`, `fieldnotes`, `azulejo` and `sticker`.
- Latin, Cyrillic, Greek, Arabic and Hebrew (right to left), CJK, Thai and Devanagari text, with Noto fonts. The engine never translates. All user text is escaped.
- Website on GitHub Pages, built from real engine output.

[Unreleased]: https://github.com/isatimur/phrasebook-md/compare/v0.1.0...HEAD
[0.1.0]: https://github.com/isatimur/phrasebook-md/releases/tag/v0.1.0
