# cat-counter — Agent Guide

A small, self-contained **browser extension** prototype. Personal prototyping
playground — not connected to any company product, codebase, or internal
tooling. Ignore conventions from other repos; there is no compliance, GRC, or
enterprise context here.

## What this is

A cross-browser (Chrome + Firefox) **Manifest V3** extension. Click the toolbar
icon → a popup reads the current page's visible text and counts how many times a
word (typed in the popup, default "cat") appears. Matching is whole-word and
case-insensitive.

## Structure

```
manifest.json     MV3 config, shared by both browsers
popup.html         popup UI (word input + result)
popup.js           reads the active tab's text once, counts on each keystroke
count.js           pure countWord(text, word) — the counting logic
count.test.js      node --test unit tests for count.js
icons/             cat.svg + rasterized PNGs (16/32/48/128)
```

## Commands

```bash
npm test          # or: node --test  — runs the unit tests (no deps to install)
```

**Load the extension (no build step):**
- Chrome: `chrome://extensions` → Developer mode → Load unpacked → this folder.
- Firefox: `about:debugging#/runtime/this-firefox` → Load Temporary Add-on →
  select `manifest.json`.

**Regenerating icons:** edit `icons/cat.svg`, then rasterize to PNG at 16/32/48/128
(any SVG→PNG tool). Chrome requires raster icons; SVG alone won't work there.

## Conventions

- **Plain JavaScript, zero build.** Keep it loadable as an unpacked extension
  with no bundler or transpile step.
- **Keep the counting logic pure and in `count.js`** so it stays unit-testable
  without a browser. The popup should orchestrate (read page → count → render),
  not embed counting logic.
- **Cross-browser:** use the `chrome.*` API namespace (Firefox supports it too).
  Request the minimum permissions (`activeTab` + `scripting`).
- Avoid `any`/non-null assertions; prefer guard clauses and early returns.

## Skills & tooling

Uses the **public** [superpowers](https://github.com/anthropics/claude-plugins-official)
plugin for process skills (brainstorming, TDD, code review, git, debugging).
Install per repo with `/plugin marketplace add anthropics/claude-plugins-official`
then `/plugin install superpowers@claude-plugins-official`. Do **not** add any
company-internal / GRC plugins here — only public, official ones.

## Git

Personal repo — branch freely; `main` is the default branch. Commit messages:
present tense, concise summary line.
