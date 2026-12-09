# TIS · identity

The look of TIS, the parent, and of the family beneath it. Its sources:

- **TIS Terrain's identity** ([`brand/identity.md`](../../brand/identity.md) at the root of this repository), the most complete and
  best-received system in the company. This file takes Terrain's *structure* and makes it the
  parent's. Terrain is the model, not the parent.
- **The existing corporate guide** (TIS's corporate visual guide), for the mark, the logo tiers and the
  typefaces. §12 lists what is kept, changed and retired from it.
- **[`tokens.css`](tokens.css)**, the one authored token file for marketing and social surfaces.
  A value that is not a token there is not in the brand.

Scope today: LinkedIn and what is made from the same templates. The corporate website and MRO
are outside this file.

## 1 · The idea

**One structure, four registers**, in this order: Corporate, IP, MRO, Health. Two are dark and two
are light. Corporate is the near-black slate and IP the deep slate; MRO is pale slate and Health
warm stone.

**The swap (2026-12-08).** The look that TIS Terrain proved (the near-black ground and its light)
now belongs to the parent. Terrain's patent pages take the deep slate that was the parent's, and
keep what is theirs alone: the silver edge. This holds in this folder;
Terrain's deck and product still use the near-black ground until that is decided there. Each page is built the same way, so the
family is recognised by construction and each unit by its ground.

- **Ground:** one colour per register, low in chroma. The parent and Terrain stand on dark with
  light text. Health and MRO stand on light with ink text and a dark mark. Hierarchy comes from weight, size and space.
- **Form:** the cube is the mark. Each unit's background is a field of solid tiles drawn from it or
  from the unit's trade (§4).
- **The thread:** a metallic edge on what leads, one metal per unit (§4a).
- **Voice:** say less, and say it exactly.

## 2 · Colour

Three grounds, each one base and one light of the same hue. Chroma stays between 0.01 and 0.03,
so the hue is felt more than seen.

| Register | Base | Mid | Light | Hue | Text |
| --- | --- | --- | --- | --- | --- |
| **Corporate** (parent) | `#16191C` | `#1E2227` | `#2C3238` | near-black slate, 248 | `#F0F0F0` |
| **IP** · TIS Terrain | `#2D3A43` | `#3A4750` | `#59656D` | deep slate, 238 | `#F0F0F0` |
| **MRO** | `#CCD4DA` | `#DAE1E5` | `#EDF1F3` | slate, 238 | ink `#252525` |
| **Health** | `#DBD1C3` | `#E7DED3` | `#F4EFE9` | stone, 75 | ink `#252525` |

Corporate is the darkest. IP sits one visible step above it, in the slate hue MRO shares at the
light end. Health is MRO's lightness turned warm.

**Health is never dark, and it stays warm.** A deep stone ground was tried and read as brown, the
opposite of health. Sea glass, sage, mint and eucalyptus were tried beside the other three and
warm stone was still the best. Health stays light and warm, with the dark mark on it.

Text and panels, with measured contrast (WCAG ratio) against the register's base:

| Role | Corporate | IP | Health | MRO |
| --- | --- | --- | --- | --- |
| Text, primary | `#F0F0F0` · 15.49 | `#F0F0F0` · 10.25 | `#252525` · 10.16 | `#252525` · 10.22 |
| Text, body | `#D0D0D0` · 11.44 | `#CED5DB` · 7.88 | `#4C4741` · 6.09 | `#434F57` · 5.61 |
| Text, label | `#9AA2AA` · 6.83 | `#A2ADB4` · 5.10 | `#5B544C` · 4.94 | `#48555D` · 5.12 |
| Rule | `#3A4148` | `#4A5761` | `#BDB2A4` | `#A0ADB6` |
| Panel | `#1C2025` | `#1F2C34` | `#F9F6F2`, ink text | `#F4F7F9`, ink text |
| Sheet (the one opposite panel) | `#ECEEF0`, ink text | `#EDF1F3`, ink text | `#3C342A`, white text | `#2D3A43`, light text |

The Health and MRO columns were swapped in order only; MRO is the third register, Health the fourth.

- **Ink is `#252525`.** Pure black is never used.
- **On the dark grounds, labels stay out of the light.** Label text measures about 5.1 on a base
  but 2.6 at the centre of the light, so the upper right carries the cube, never small text.
- **No register borrows another's ground.** A unit that needs contrast uses its own panel or sheet.
- **Colour beyond the ground** belongs to a unit's metal (§4a), to Terrain's glow (a partner, an
  audience, a result) and to data. See `ip.md`.

## 3 · One ground, one light

Every board is: the ground, one light, then the content. Nothing else sits behind the content.

- **The light** is a radial at `86% 16%`, the same place in every register:
  `radial-gradient(ellipse at 86% 16%, <light> 0%, <mid> 34%, <base> 70%)`.
- There is one light per board. No second gradient, no texture, no pattern, no photograph used as
  a background.
- The old rule "no gradients" is changed to this: **the ground light and the metallic edge are the
  only gradients.** Terrain adds its glow.

## 4 · The background: one pattern, four forms

Every cover and post carries its unit's background. All four are the same idea: **a field of solid
tiles, some of them lit by the one light.** No linework, no texture, no photograph. The enlarged
cube that stood here before is retired as a background; the cube is the mark again.

| Unit | Background | What it is | Why |
| --- | --- | --- | --- |
| Corporate | **stacked blocks** | a terrace of cubes rising toward the light | "built to be built on", shown literally; many units make the structure |
| IP | **landscape** | a treemap: areas of different sizes, some lit | the way a patent field is actually mapped, area by area |
| MRO | **isometric lattice** | a plane tiled with cubes, a few lit | an engineered grid; every line is a cube edge |
| Health | **crosses** | a floor of interlocking plus tiles, some lit | the plainest medical sign, repeated as a pattern |

- **Lit tiles take the ground's own tints** (`--cube-top`, `--cube-right`, `--cube-left`,
  `--pattern-plane`), never a second colour. Lines between tiles are `--pattern-line`.
- **The pattern thins out toward the text.** It is densest in the upper right, where the light is,
  and fades toward the left and the foot (`--fade-cover`, `--fade-post`). Stacked blocks do not
  fade; they stand to the right.
- **Avatars carry no background.** A social icon is the mark on the plain ground and its light.
- **A unit never uses another unit's background.**
- **Text-heavy boards keep the pattern out of the copy.** On the data card, case study, analysis
  and carousel point pages, Corporate's blocks are the same drawing held to the upper right
  corner (`kind: 'text'` in `base/bg.js`). The other three already fade before the text.
- **On the cover, IP's lit areas come up gradually from mid-width,** so the landscape has no hard
  start edge behind the product tiles.
- The generators are in `base/bg.js`, one function per unit, drawn to each board's real pixel
  size. The studies they were picked from are in `local/_archive/lab/` (not published).
- Measured 2026-12-09 on rendered pixels, worst pixel under the text zone (headline / body
  colour): Corporate 10.3 / 7.6, IP 4.9 / 3.8, MRO 10.2 / 5.6, Health 10.2 / 6.1 on the square
  post. Large text needs 3.0. **IP's case study is the one to watch:** its body copy measures
  2.7 at the single brightest lit area in the upper right of the text zone, and 3.5 for the
  heading.

**Why each unit has the look it has** (the three sentences shown on the kit page, in English and
中文, from `content/<unit>.json` → `why`):

- **Corporate.** Corporate takes the darkest ground in the family, a near-black slate with a
  graphite edge, because the parent carries the most weight. Its background is stacked blocks:
  many small cubes, cut from the TIS mark, built into one standing structure. That is the company
  as the brief describes it: separate businesses holding each other up, so the giant does not
  fall (巨人不倒).
- **IP.** IP sits on deep slate, one step lighter than the parent, with the silver edge TIS
  Terrain already uses on what leads. Its background is a landscape: a field divided into areas of
  different sizes, a few of them lit, the way a patent landscape maps a technology. It fits
  because the unit's work is reading that map early: which ground is held, which is open, and
  what comes next.
- **MRO.** MRO uses pale slate with a steel edge: the light end of the parent's own slate, and the
  tone of a drawing sheet. Its background is an isometric lattice, the projection grid an engineer
  draws a part on, with a few cells lit. It fits because sustainment is exact, repeatable work on
  physical systems, and a grid is how that work is planned.
- **Health.** Health is the one warm ground in the family, a light stone with a copper edge, and
  it is never dark. Its background is a field of crosses, the plainest form of the medical sign,
  repeated evenly with a few lit. It fits because the unit is about steady, routine care for
  people, and the calm ground leaves the devices as the darkest thing on a board.

Tried and set aside (2026-12-08/09): contours and signal rings (the only linework), tiles, sheets,
stairs, terraces, chevrons, bricks, weave, courses, holdings, bloom, cells, pillars, unfolded
faces, horizon, metal sweep, blueprint, halftone and facets.

## 4a · The metallic edge

**The edge is the thread through the family.** Every unit frames what leads (a lead card, a
product shot, the lead bar of a chart) in a 2px metallic edge: an outer box with 2px padding filled
with the gradient, around an inner box with a radius 2px smaller. Each metal is the same five stops
at 135°: dark, light, mid, light-mid, dark.

| Unit | Metal | Stops | Why |
| --- | --- | --- | --- |
| Corporate | **graphite** | `#24292E #8F979E #353B41 #666E76 #24292E` | the quietest: the parent holds, it does not shine |
| IP | **silver** | `#3A4148 #C9D0D6 #4A5158 #9AA2AA #3A4148` | Terrain's own, unchanged |
| MRO | **steel** | `#3F4A54 #DCE4EA #5B6873 #A4B1BC #3F4A54` | tooling and airframe, in the slate hue |
| Health | **copper** | `#7A4A32 #F2CBB0 #A5674A #DBA07F #7A4A32` | the bezel on the devices themselves |

One lead per board. A unit never uses another unit's metal.

**No corner marks.** Per-unit corner marks (paper crop marks for IP, a datum target for MRO, a
plus for Health) were built and then retired on 2026-12-09: no board carries any. The unit is told
by its ground, its metal and its background.

## 5 · The page (LinkedIn boards)

Every post carries, in this order: the ground, the light, the unit's background, the content, and
the lockup. **The cover carries no words at all** (2026-12-09): LinkedIn sets the avatar, the page name and
the tagline beside it, so the banner is the ground and the unit's background only. IP adds its five
product tiles at the right. One cover file serves both languages.

**No eyebrow, on trial** (2026-12-09): the small mono label above a headline is switched off on
every post. Mono stays for figures, the case study's step labels, the "What it means" label and
the source line. To bring the eyebrow back, set `EYEBROW` to `true` in `base/kit.js`; adding
`&eyebrow=1` to the page address shows it without changing anything.

| Asset | Size | Safe area |
| --- | --- | --- |
| Company avatar | 400 × 400 | mark inside the central 56%; survives a circle crop |
| Showcase avatar | 300 × 300 | the same |
| Cover | 1128 × 191 | content starts 232px from the left (the avatar covers the lower left) and keeps 48px from the right |
| Square post | 1200 × 1200 | 88px margin |
| Landscape post | 1200 × 627 | 72px margin |
| Portrait post, carousel page | 1080 × 1350 | 80px margin |

Sizes are working specifications; check LinkedIn's current ones before a final upload.

## 6 · Type

Two typefaces, self-hosted in [`fonts/`](fonts/). Chinese falls to **Noto Sans TC** at the same
weights.

| Face | Job |
| --- | --- |
| **Urbanist** | Every word. 600 for headlines, 500 and 400 for text. 700 for "TIS" in a lockup only. |
| **Inconsolata** | Every number, and labels: uppercase, 2px tracking. |

**The social scale** (px on a 1200 × 1200 board; other formats scale from it):

| Role | Spec |
| --- | --- |
| Campaign line | 132 / 600 / −3 tracking / 1.02 |
| Headline | 96 / 600 / −2.2 / 1.05 |
| Figure (data card) | Inconsolata 300 / 500 / −6 |
| Statement, panel title | 44 / 600 / −0.6 / 1.15 |
| Body | 34 / 500 / 1.35 |
| Label | Inconsolata 26 / 500, uppercase, 2px tracking |
| Footer | 26 / 500 |

**Nothing under 26px on a 1200 board.** In the feed a post is shown at under half size, so 26
reads as about 12.

**Case:** sentence case everywhere, including headlines and the brief's taglines when they are set
as headlines. A tagline quoted as a tagline keeps its own capitals.

## 7 · Marks and lockups

**The mark** is the cube submark, in ink on light grounds and white on dark ones. Minimum 24px.
It is never stretched, recoloured outside `--mark`, rotated or given an effect.

**The lockup** is the cube, then **TIS** at 700, then the unit word at 500:

| Page | Lockup |
| --- | --- |
| Corporate | cube · **TIS** |
| IP | cube · **TIS** Terrain |
| MRO | cube · **TIS** MRO |
| Health | cube · **TIS** Health |

The gap between cube and wordmark is 0.4 × the wordmark's size. The lockup sits top left on a
post and above the headline on a cover.

**Logo tiers** are kept from the corporate guide: Primary (carries "Powered by Innovue", so only
where Innovue is credited), Secondary (cube and wordmark), Submark (the cube). Files are in
[`logos/tis/`](logos/tis/).

**Avatars** are the submark alone on the register's own ground, with its light. The three pages
are told apart by ground only.

## 8 · The units

A unit states only what differs from this file.

| Unit | File | Its own |
| --- | --- | --- |
| IP · TIS Terrain | [`ip.md`](ip.md) | deep slate; silver; the glow; product tiles; grade colours; Innovue |
| MRO | [`mro.md`](mro.md) | pale slate; steel; the datum target; tense discipline; the separation rule. A proposal: the brief does not cover it |
| Health | [`health.md`](health.md) | warm stone; copper; the plus; product photography; medical-device rules |

Everything else (type, the light, the cube, the edge's construction, the page, the lockup, the
templates) is the parent's and is the same on every page.

## 9 · Imagery

- **The unit's background is the image** on most boards (§4).
- **Product shots**, one per board, never behind text: a Terrain screen in its silver-edged
  frame, a Health device directly on the warm stone.
- **Photographs of people** are real and authorised, or not used. AI imagery is limited to abstract
  grounds and never shows a person presented as a client, a physician or a member of staff.
- No stock photography. No illustration. No literal giants.

## 10 · Icons

**Lucide only**, at 1.5 stroke, at the size of the type beside it.

## 11 · Language

**English is the source, and zh-TW is supported.** 巨人不倒 is the corporate slogan and is always
set in Chinese. *True Giants* is the shared theme and is set in English. *Terrain* is never
translated.

## 12 · The old corporate guide: kept, changed, retired

From TIS's corporate visual guide and design tokens. Those are not edited from here; this table
is the record until they are.

| Old rule | Now | Why |
| --- | --- | --- |
| The cube: 30/60/90, open notch, T-I-S in the faces | **Kept** | It is the mark, and now also the device (§4). |
| Three logo tiers; minimum 24px; never stretch, recolour, rotate | **Kept** | |
| Ink `#252525`; never pure black | **Kept** | |
| Urbanist, Inconsolata, Noto Sans TC | **Kept** | Already shared by all three units. |
| Lucide icons, 1.5 stroke | **Kept** | |
| Avatars: submark only, 400 × 400, 20% safe inset | **Kept**, ground changed | The submark stays alone; it now sits on the register's ground, not `#FAFAFA` or `#252525`. |
| Light first; white and neutral greys | **Changed** | The parent's ground is the near-black slate Terrain proved. Pale grey remains as the sheet. |
| "No gradients, no effects" (gradients retired 2026-08-06) | **Changed** | One gradient returns, as the ground light (§3). Nothing else. |
| Tailwind slate ramp (`#334155`, `#E2E8F0` …), used flat | **Retired** here | Replaced by the measured slate ramp at hue 238, built to sit beside Terrain's. |
| TIS speaks in neutral ink; one flat accent per surface | **Changed** | The parent has a ground of its own. Accents belong to units and to data. |
| Signal's `#0EA5E9` accent | **Retired** | Patent products are TIS Terrain, which has no hue of its own. |
| Tagline "Sustain · Protect · License" | **Not used here** | The LinkedIn pages follow the brief. |
| Secondary logo with "MRO" as the English front-door mark | **Not used here** | MRO is out of scope for the LinkedIn pages. |
| Imagery: open TODO | **Set** | §9. |
| Dark mode: deferred | **Not needed** | The registers replace it on these surfaces. |
