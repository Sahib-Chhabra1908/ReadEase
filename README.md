<div align="center">

<img src="icons/icon128.png" alt="ReadEase icon" width="96" height="96">

# ReadEase

### Read the web, your way.

A free, open source browser extension that makes any web page easier to read, built with dyslexic readers in mind.

[![License: MIT](https://img.shields.io/badge/license-MIT-1F7A74.svg)](LICENSE)
[![Manifest V3](https://img.shields.io/badge/manifest-v3-FFD84D.svg)](manifest.json)
[![No tracking](https://img.shields.io/badge/tracking-none-1B2B3A.svg)](#privacy)
[![PRs welcome](https://img.shields.io/badge/PRs-welcome-1F7A74.svg)](CONTRIBUTING.md)

[Website](https://sahib-chhabra1908.github.io/readease/) · [Install](#install) · [Features](#features) · [Roadmap](#roadmap) · [Contribute](#contributing)

<img src="docs/before-after.gif" alt="The same article before and after ReadEase, with a slider moving between the two" width="760">
<br><sub>The same article, before and after ReadEase.</sub>

</div>

---

## Why ReadEase?

Most of the web is designed for fast scanning, not comfortable reading. Tight letters, long lines, glaring white backgrounds and tiny line gaps make text swim for many people, especially readers with dyslexia.

ReadEase gives you the controls to fix that on **any** site, in one click. No account, no sign-up, nothing to pay for.

## Before and after

Same page, same words. Only the way it is shown changes: roomier letters and lines, a readable font, and a calm background.

<img src="docs/before-after-side-by-side.png" alt="Side by side: an article before ReadEase with tight Arial text on white, and after ReadEase with Lexend text, wider spacing and a cream background" width="100%">

Want to try the slider yourself? Drag it on the [website](https://sahib-chhabra1908.github.io/readease/).

## Features

| | |
|---|---|
| **Readable fonts** | Lexend, Atkinson Hyperlegible and OpenDyslexic, bundled with the extension so they work offline |
| **Spacing controls** | Adjust letter spacing, word spacing, line height and text width |
| **Calm colors** | Cream, Pale blue, Mint, Rose and Night, or keep the site's original look |
| **Reading ruler** | Dims everything except the line under your cursor. Toggle with `Alt` + `Shift` + `R` |
| **Live preview** | See your choices in the popup before you leave it |
| **Per-site switch** | Turn ReadEase off on sites that already look fine |
| **Remembers you** | Settings are saved and applied on every page |

## Screenshots

<table>
<tr>
<td align="center"><a href="https://sahib-chhabra1908.github.io/readease/"><img src="docs/website.png" alt="The ReadEase website with a before and after slider" width="600"></a><br><sub>The website</sub></td>
<td align="center"><img src="docs/extension-popup.png" alt="The ReadEase extension menu with fonts, spacing, colors and a reading ruler" width="220"><br><sub>The extension menu</sub></td>
</tr>
</table>

## Install

Want a quick look first? Try the live before and after slider on the [website](https://sahib-chhabra1908.github.io/readease/).

ReadEase is not on the stores yet, so for now load it manually (takes 30 seconds).

**Chrome, Edge, Brave**
1. [Download or clone](../../archive/refs/heads/main.zip) this repo and unzip it.
2. Open `chrome://extensions` and switch on **Developer mode**.
3. Click **Load unpacked** and choose the `readease` folder.

**Firefox**
1. Open `about:debugging#/runtime/this-firefox`.
2. Click **Load Temporary Add-on** and choose `manifest.json`.

Then pin the ReadEase icon and click it on any page.

## How it works

- A **content script** adds one `<style>` tag to the page and sets your fonts, spacing and colors using CSS. It skips code blocks, icons and SVGs so nothing breaks.
- The **reading ruler** is two translucent bars that follow your cursor.
- Your settings live in the browser's own `storage.sync`, so they follow you across devices.

No frameworks, no build step, no dependencies. Just plain JavaScript and CSS, so anyone can read and change it.

## Project structure

```
readease/
├── manifest.json        Extension config (Manifest V3)
├── shared/defaults.js   Default settings, fonts and color themes
├── content/content.js   Restyles pages and draws the reading ruler
├── popup/               Settings popup (HTML, CSS, JS)
├── fonts/               Bundled fonts (SIL OFL 1.1)
├── docs/                Website (index.html) and screenshots
└── icons/               Extension icons
```

## Website

The one-page site lives in `docs/index.html` and is live at [https://sahib-chhabra1908.github.io/readease/](https://sahib-chhabra1908.github.io/readease/). To host your own copy for free, open **Settings, then Pages**, choose the `main` branch and the `/docs` folder.

## Privacy

ReadEase makes **no network requests**, has **no analytics**, and never sends your data anywhere. The only thing it stores is your settings.

## Roadmap

- [x] Fonts, spacing, colors, reading ruler
- [ ] Read aloud with word highlighting
- [ ] Hindi and other Indian language fonts
- [ ] "Simplify page" mode that hides ads and sidebars
- [ ] Syllable splitting for long words
- [ ] Chrome Web Store and Firefox Add-ons release
- [ ] Translated popup

Have an idea? [Open an issue](../../issues/new).

## A note on evidence

Research on "dyslexia fonts" is mixed. Some readers benefit a lot, others barely notice a difference. That is why ReadEase lets you choose and tune everything instead of forcing one look. If you have dyslexia, or support someone who does, your feedback is the most valuable contribution you can make.

## Contributing

Everyone is welcome, whether you write code, test on real websites, or share what helps you read. There is no build step: edit, reload the extension, test.

1. Read [CONTRIBUTING.md](CONTRIBUTING.md)
2. Pick an issue labeled [`good first issue`](../../labels/good%20first%20issue)
3. Open a pull request

Found a page that looks broken? [Report it](../../issues/new) with the URL and a screenshot.

## Credits

Fonts: [Lexend](https://www.lexend.com), [Atkinson Hyperlegible](https://brailleinstitute.org/freefont) and [OpenDyslexic](https://opendyslexic.org), all under the SIL Open Font License 1.1.

## License

[MIT](LICENSE). Free to use, change and share.

<div align="center">

**If ReadEase helps you, give it a star. It helps more people find it.**

</div>
