# tis-site · the engine the unit sites share

One layout and one script for the TIS unit sites: [`tis-ip/`](../tis-ip/) (*TIS | IP Strategy &
Licensing*) and [`tis-health/`](../tis-health/) (*TIS | Health Technology & Wellbeing*). A site is
its own token file and its own content; nothing here knows which site it is drawing.

```
base/site.css    the layout. Reads the site's tokens only: no primitive, no raw colour
base/site.js     draws a page from content/site.json and content/<page>.json
```

## Sizing and composition

Taken from the TIS corporate site (tisglobalinc.com), measured from its stylesheet on 2026-12-13:
a 1440px container with 32px gutters, a fixed 64px bar, a home hero as tall as the screen with its
words at the lower left, an inner-page hero (a 52px breadcrumb rail, the headline beside its lede
on a 7 to 5 split, then a wide band), sections 80 to 152px apart, grey trays with white tiles,
16/12/8 radii, 48px pill buttons, sentence-case labels, and a 16px rise as each part arrives.

Where the corporate site uses photographs, these sites use the unit's background from the brand
kit (`../tis-brand/base/bg.js`), the product tiles, and labelled empty frames, because this
repository carries no rasters.

## A page

A shell says which site and page it is:
`<html data-site="ip" data-page="services" data-root="../">`. The script reads
`content/site.json` and `content/services.json` from that site and draws the page's `sections` in
order. A text field is a string or an `{ en, zh }` pair. Links are written from the site's root.

| Section | What it draws |
|---|---|
| `hero` | the home hero; `band: true` sets it in the site's band |
| `pageHero` | an inner page's rail, headline, lede and band |
| `strip` | columns divided by hairlines |
| `trays` | full-width trays, mirrored in turn; the white tile holds a device, a specification or steps |
| `split`, `notice` | words beside a ruled list |
| `rows` | numbered rows: a process in order |
| `bento` | cells with a hairline between them |
| `products` | the five TIS Terrain products (IP site) |
| `statement` | one line in the band |
| `form` | the inquiry form, which writes an email in the visitor's own mail program |
| `closing` | the closing tray, the one thing with the metal edge |

**The band** is the one token-driven difference in kind: deep slate with light text on the IP
site, the grey tray with ink text on the Health site, which is never dark.

## Address flags

`?lang=zh` 繁體中文 · `?public` without local photographs · `?still` no entrance motion.
