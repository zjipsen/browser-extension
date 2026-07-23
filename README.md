# Cat Counter

A tiny cross-browser (Chrome + Firefox) extension that reads the current page and
shows how many times the word **"cat"** appears. Built as a prototype / learning
project.

"cat" is matched as a **whole word, case-insensitively** — so `Cat` and `CAT`
count, but `category`, `cats`, and `concatenate` do not.

## How it works

- **manifest.json** — Manifest V3, shared by both browsers. Requests only
  `activeTab` + `scripting`, so it can read a page only when you click the icon.
- **popup.html / popup.js** — clicking the toolbar icon opens a popup that grabs
  the active tab's visible text (`document.body.innerText`) via
  `chrome.scripting.executeScript` and shows the count.
- **count.js** — the pure `countWord(text, word)` function (the actual counting
  logic), kept separate so it can be unit-tested without a browser.

```
cat-counter/
  manifest.json
  popup.html
  popup.js        orchestrates: read the page → count → render
  count.js        pure counting logic
  count.test.js   tests for count.js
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
