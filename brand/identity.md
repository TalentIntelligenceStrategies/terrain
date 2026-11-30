# TIS Terrain · identity

The look of the TIS Terrain family. It has two sources, and they agree:

- **The deck**, *TIS Terrain · UC Berkeley* (claude.ai artifact `8rXrQUU8vJaVWdPogQhmg6`), which
  sets the brand: the slate ground, the drawing sheet, the silver-edged tiles, the type.
- **[`tokens.css`](tokens.css)**, which carries the same look into interfaces, in light and dark.
  It is the one authored token file. Every product reads it, and
  [`tools/sync-tokens.py`](../tools/sync-tokens.py) keeps the copies that standalone pages inline
  byte-for-byte equal to it.

Where the two disagree, the deck sets the brand and `tokens.css` sets the interface. A value
that leaves the deck for an interface becomes a token here first.

## 1 · The idea

**Ink on slate, with no hue of its own.** Hierarchy comes from weight, size and space. Colour
appears only where it carries information. The family's one exception is the SABCD grade
colours (§7). Innovue's blue appears only on Innovue's own marks and cards (§8).

## 2 · Colour

### The deck (dark, 1920 × 1080)

| Role | Value |
| --- | --- |
| Ground | `#16191C` |
| Ground light (the one light) | `radial-gradient(ellipse at 86% 16%, #2C3238 0%, #1E2227 34%, #16191C 70%)`, full bleed, behind everything |
| Card / panel | `#1C2025` (alternate `#1F2328`), 1px `#3A4148` hairline, radius 16 |
| Rule | 1px `#3A4148` |
| Text, primary | `#F0F0F0` |
| Text, body | `#D0D0D0` |
| Text, secondary | `#9A9A9A` |
| Text, dim (indices, `01`) | `#6B747D` |
| Crop marks | `#4A5158`, 1.5px, 24px arms, 40px in from each corner |

**Light slides** (appendix and how-it-works) invert the drawing sheet: `#ECEEF0` ground, dark dot
grid, grey crop marks, dark TIS submark.

### Interfaces (`tokens.css`)

29 semantic tokens, swapped as a set between light and dark. The ones that define the look:

| Token | Light | Dark |
| --- | --- | --- |
| `--ground` | `#ECEEF0` | `#16191C` |
| `--surface` | `#FFFFFF` | `#1E2227` |
| `--border` | `#D0D4D8` | `#3A4148` |
| `--text-1` | `#252525` | `#F0F0F0` |
| `--text-2` | `#595959` | `#B4B4B4` |
| `--text-3` | `#5F666D` | `#9AA2AA` |
| `--accent` | `#252525` | `#F0F0F0` |
| `--ground-light` | radial `#FFFFFF → #F2F3F5 → #E4E6E9` | radial `#2C3238 → #1E2227 → #16191C` |
| `--edge-silver` | same in both | same in both |

**Components read semantic tokens only**, never a primitive (`--n-*`) or a raw hex.
`tools/check-app.py` refuses either.

**The accent is ink.** It marks the primary action (one per surface), the focus ring, the
selected control, and the open row. It never marks data.

## 3 · The two gradients

1. **The ground light**: the radial above, on the page ground only.
2. **The silver edge**:
   `linear-gradient(135deg, #3A4148 0%, #C9D0D6 30%, #4A5158 55%, #9AA2AA 80%, #3A4148 100%)`.
   It is drawn as a 2px frame (an outer box with 2px padding filled with the gradient, around an
   inner box with a radius 2px smaller). It goes on what leads:
   - the product tiles;
   - the hero product shot;
   - TIS-led cards in a deck;
   - in interfaces, **Find similar** and the **relevance score chip**.

**The silver glow, decks only.** A TIS-led card keeps the silver edge and fills with
`linear-gradient(180deg, <panel> 0%, <panel> 45%, #353C44 100%)`. Neutral cards stay flat, so
the glow keeps marking what leads.

## 4 · The drawing sheet (decks)

Every dark slide carries, in this order: the ground, the ground light, then one SVG:

- **Dot grid:** a 32 × 32 pattern offset to `x=16 y=12`, with a dot of radius 1.3 in `#FFFFFF`.
  The cover uses 12% opacity and content slides use 6%.
- **Crop marks:** the four corners described in §2.

## 5 · Type

Two typefaces, self-hosted in [`fonts/`](fonts/) as woff2. Decks use the TTFs in
[`fonts/ttf/`](fonts/ttf/) or Google Fonts.

| Face | Job |
| --- | --- |
| **Urbanist** | Every word. 600 for headings, 500 and 400 for text. 700 for the bold half of the wordmark only. |
| **Inconsolata** | Every number, date, count and code: patent numbers, scores, `01`, `180M+`. In a deck it also sets labels: uppercase, 2px tracking. |

**The deck scale** (px at 1920 × 1080): cover title 120 / 600 / −2.5 tracking · slide title
64–72 / 600 / −1 · lede and statement 29 · card title 30 / 600 · body 24 / 500 / 1.4 ·
label 24 Inconsolata uppercase 2px tracking. **Nothing under 24px.**

**The interface scale** (from `products/search/app/styles/02-type.css`):

| Role | Spec | Use |
| --- | --- | --- |
| display-1 | 36 / 600 / 1.15 | the home headline |
| title-l | 24 / 600 / 1.2 | a record's title |
| title | 20 / 600 / 1.3 | panel and section headings |
| title-row | 18 / 600 / 1.3 | a row's title |
| body | 15 / 400 / 1.5 | values |
| body-s | 14 / 400 / 1.55 | a row's abstract, menus |
| control | 14 / 500 | button labels |
| control-s | 13 / 500 | masthead, chips, segments |
| meta | 13 / 400 / 1.4 | counts and help, in `--text-3` |
| label | 11 / 600, .08em, small caps | every field name |
| figure | Inconsolata 15 / 500 | a number that *is* the value |
| figure-s | Inconsolata 13 / 400 | a number that is metadata |

**Case:** sentence case everywhere. Buttons lead with the verb (*Find similar*, *Export*). An
engine value prints the engine's own label, then the figure: *Relevance score 0.8862*.

## 6 · Marks, lockups and product tiles

**The family lockup** is the TIS submark (the cube) followed by **TIS** Terrain, with "TIS" at
700 and "Terrain" at 500. The gap between submark and wordmark is about 13px at deck size (45px
submark, 29px wordmark), because a wider gap reads as two items. A family mark of its own is to
be designed; see [`../family/architecture.md`](../family/architecture.md).

**A product name is always whole:** *Terrain Licensing*, never *Licensing* alone. The first
mention in running text says *TIS Terrain*.

**Product tiles.** Each product is the same tile with its own two letters:
**TS** Search, **TL** Licensing, **TG** Grading, **TR** Reports, **TP** Portfolio.
SVGs are in [`tiles/`](tiles/).

| Part | Spec |
| --- | --- |
| Edge | the silver edge, 2px |
| Face | `radial-gradient(ellipse at 82% 14%, #2C3238 0%, #1E2227 42%, #16191C 100%)` |
| Letters | Urbanist 600, `#F0F0F0`, −0.5 tracking, about 0.38 × the tile size |
| Radius | outer 24% of size, inner 22% (deck: 22 / 20 at 96, 16 / 14 at 68) |
| Off state | edge `#2A3036`, face `#181B1F`, letters `#6B747D`: the other four, when one product is lit |

Below about 24px the letters stop reading, so a browser tab shows the family mark instead. No
product takes a colour of its own: the letters do all the telling apart.

**On a product slide** the head is a strip: the product's tile, then its name at 64 and a mono
line, then the five small tiles with this one lit and the rest off, all over a `#3A4148` rule.

## 7 · Colour that carries data

**SABCD grades** are the family's one data hue. They print as letters, always beside the
letter and never alone:

| | Light | Dark |
| --- | --- | --- |
| S | `#8B6914` | `#D4AF37` |
| A | `#047857` | `#34D399` |
| B to D | `--text-2` | `--text-2` |

Legal status prints as a word, never a coloured chip.

## 8 · Innovue and IPTECH

TIS Terrain is the brand and Innovue is the engine: Innovue is named openly, and IPTECH is named
as the analyst platform.

- **Their marks** are used as supplied. Innovue's is in [`logos/innovue/`](logos/innovue/), in
  blue for light grounds and white for dark ones. IPTECH's is drawn in `#F0F0F0` on dark.
- **Their blue** stays on Innovue's own marks and cards. In a deck, an Innovue card takes a
  blue edge, `linear-gradient(135deg, #296898 0%, #B1DDFF 30%, #2677B2 55%, #6CB2EC 80%, #296898 100%)`,
  and a bottom glow, `linear-gradient(180deg, <panel> 0%, <panel> 55–62%, #142536 100%)`.
  The blue never reaches a TIS element.
- **In a product**, *Powered by Innovue* sits once, at the foot of the home page, as their mark.

## 9 · Icons

**Lucide only**, at 1.5 stroke in decks and at the size of the type beside it in interfaces.
Mixing sets shows at once in stroke weight and corner radius.

## 10 · Motion (interfaces)

| Token | Value | Use |
| --- | --- | --- |
| `--ease` | `cubic-bezier(.2,0,0,1)` | anything a person starts |
| `--ease-in-out` | `cubic-bezier(.77,0,.175,1)` | system-driven movement only |
| `--dur-1` to `--dur-4` | 120, 200, 320, 520 ms | press · popover · panel · an assembly |

Exit is faster than enter. There is no `transition: all`, no `ease-in`, nothing enters from
`scale(0)`, and nothing animates a layout property. A wait shows as a busy state on what it
changes, not as a loader. Everything has a reduced-motion end state.

## 11 · Language

**English is the source, and zh-TW is supported.** *Terrain* is never translated; only the product
word is:

| | |
| --- | --- |
| Search | Terrain 檢索 |
| Licensing | Terrain 授權 |
| Grading | Terrain 評級 |
| Reports | Terrain 報告 |
| Portfolio | Terrain 管理 |

A Chinese surface needs a CJK face (Noto Sans TC, in four subset files). It is added when the
first one ships.
