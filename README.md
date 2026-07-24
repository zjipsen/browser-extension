# Cat Counter

A tiny cross-browser (Chrome + Firefox) extension that reads the current page and
counts how many times a word appears. Type any word in the popup (it starts on
**"cat"**) and the count updates live as you type. Built as a prototype /
learning project.

Words are matched as **whole words, case-insensitively** — so searching `cat`
matches `Cat` and `CAT`, but not `category`, `cats`, or `concatenate`.

## How it works

- **manifest.json** — Manifest V3, shared by both browsers. Requests only
  `activeTab` + `scripting`, so it can read a page only when you click the icon.
- **popup.html / popup.js** — clicking the toolbar icon opens a popup with a
  text input. It reads the active tab's visible text (`document.body.innerText`)
  **once** via `chrome.scripting.executeScript`, then re-counts locally on every
  keystroke — so typing stays instant.
- **count.js** — the pure `countWord(text, word)` function (the actual counting
  logic), kept separate so it can be unit-tested without a browser.

```
cat-counter/
  manifest.json
  popup.html
  popup.js        orchestrates: read the page once → count on input → render
  count.js        pure counting logic
  count.test.js   tests for count.js
  icons/          cat.svg + rasterized PNGs (16/32/48/128)
```

## Install (development)

No build step — load the folder directly.

**Chrome**
1. Go to `chrome://extensions`.
2. Turn on **Developer mode** (top right).
3. Click **Load unpacked** and select this folder.

**Firefox**
1. Go to `about:debugging#/runtime/this-firefox`.
2. Click **Load Temporary Add-on…**.
3. Select this folder's `manifest.json`.
   (Temporary add-ons are removed when Firefox restarts — reload it the same way.)

Then click the Cat Counter toolbar icon on any normal web page. On browser-internal
pages (`chrome://`, `about:`, the add-on stores) script injection is blocked, so
the popup shows "Can't read this page."

## Tests

```bash
npm test        # runs count.test.js with Node's built-in test runner
```

No dependencies to install — it uses `node --test`.

## Further reading

- [Your first WebExtension (MDN)](https://developer.mozilla.org/en-US/docs/Mozilla/Add-ons/WebExtensions/Your_first_WebExtension)
- [chrome.scripting API](https://developer.chrome.com/docs/extensions/reference/api/scripting)
