# TIS Health · the site

The website for *TIS | Health Technology & Wellbeing*, in English (the default) and 繁體中文.
A proposal: five pages, not yet published.

| Page | Address | From the copy master |
|---|---|---|
| Home | `/tis-health/` | §1 |
| For organisations | `corporate/` | §3 Corporate Solutions and §4 Workplace Group Testing |
| Products | `products/` | §5 Product Overview and §6 Personal Product Information |
| Science | `science/` | §7 |
| Inquire | `inquire/` | §10 |

## Run it

```
python3 -m http.server 8765 --bind 127.0.0.1     # from the repository root
open http://127.0.0.1:8765/tis-health/
```

| Address | Shows |
|---|---|
| `?lang=zh` | 繁體中文 |
| `?public` | the page as it would publish, without the device photographs |
| `?still` | no entrance motion, for screenshots |

## Sizing and composition

**Taken from the TIS MRO site (tisglobalinc.com), measured from its stylesheet on 2026-12-13.**
Each token in `base/tokens.css` names the MRO value it copies.

| | Value |
|---|---|
| Container | 1440px wide with 32px gutters (20px on a phone) |
| Bar | fixed, 64px, the full width of the screen; links 14px |
| Hero | edge to edge, as tall as the screen beneath the bar, never more than 940px; words at the lower left |
| Headline | 34 to 60px, bold. Section headings 26 to 40px. Lede 18 to 22px. Body 16px |
| Sections | 80 to 152px apart; 40 to 72px between a heading and its content |
| Cards | flat grey trays, 16px corners, the full width of the container, words beside a white tile |
| Buttons | 48px tall |

The order follows the MRO page too: the hero, a strip of columns beneath it (the three audiences),
full-width trays (the two devices, the second mirrored), a split section (trust and the licence),
a closing tray, and a flat footer.

## The look

**Health's own: a white ground, ink text, and gold as the one accent, used rarely.** Gold is the
soft light behind each device and a thin edge on the closing tray. Nothing else is coloured.

- **The crosses.** The TIS brand kit's Health background, drawn by the kit's own generator
  (`../tis-brand/base/bg.js`), so faint it is a texture and not a graphic. Hero and closing only.
- **Buttons** are ink or outlined pills, never gold, with the arrow in its own circle.
- **Type** is Urbanist, with Noto Sans TC for Chinese. Icons are Lucide at 1.5 stroke.
- **Motion** is one slow rise as each part arrives, a press on every button, and a phone menu
  that opens as a sheet beneath the bar. All of it is off when the reader asks for reduced motion.

**This departs from the kit.** The LinkedIn kit gives Health a warm stone ground and a copper edge
(`../tis-brand/brand/health.md`). A stone page was tried here on 2026-12-12 and rejected; the
website is white with a little gold. The two are reconciled when this page is approved, and until then the
kit is not changed from here.

## Files

```
index.html, <page>/index.html   the shells: which site, which page, and the page's title
base/tokens.css                 THE token file for this site: every colour, size and curve
content/site.json               what every page shares: the bar, the footer, small strings
content/<page>.json             one page: a list of typed sections, every word as { en, zh }
local/                          ignored by git: the device photographs
../tis-site/base/               the layout and the script, shared with the IP site
```

The layout and the script are shared with `tis-ip/`; see [`../tis-site/README.md`](../tis-site/README.md).
The two sites differ only in their token file and their content.

Components read semantic tokens and never a primitive or a raw colour. A new colour becomes a
token in `base/tokens.css` first.

## What is public and what is not

This repository is public. The device photographs are the manufacturer's and are not approved for
public use, so they live in `local/`, which git ignores, and are read only when the page is served
from 127.0.0.1. Without them each device slot is an empty frame that names the model. **A
published copy has no product photographs until the manufacturer approves them.**

Nothing tracked here names the product brand or the manufacturer. Devices appear by model code.

`tools/publish-pages.py` names this folder path by path and refuses `local/`, any raster, the
names the kit refuses, a price and Innovue's record count (`--check-sites`). Each refusal has a
planted-violation test in `tools/test-gates.sh`. **It has not been published.**

## Before anything here is used in public

- The page is medical-device advertising in Taiwan and is reviewed before it is published.
- The copy is the copy master's (v0.3), with an English dash changed to a comma or a colon. Five
  lines are not the copy master's and need the copy owner's eye: the headings *Every employee
  carries a team, and a family*, *Experience first, then plan*, *Voluntary for every employee.
  Private by design*, *Two devices, shown by model*, and the Products page's closing heading. No price, no purchase button, no claim beyond each device's
  approved indications, and no device whose licence is in progress.
- The device licence numbers are not shown until the manufacturer confirms them.
- The Chinese needs a native reader. The company address shown is the one on tisglobalinc.com.
- The inquiry form has no server. It opens the visitor's own email program with the message
  written; a real form needs a place to send to and the privacy notice it links.
- The Science page lists its four parts and marks each one as pending the manufacturer's material.
