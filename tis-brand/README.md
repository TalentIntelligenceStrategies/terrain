# TIS brand kit

The TIS parent brand and the LinkedIn kit for its pages: Corporate, IP (TIS Terrain), MRO and
Health, in English and 繁體中文. Built from the *TIS LinkedIn Brand & Content Strategy and Visual
Design Brief*, v2.6 (both language versions).

Published at `https://talentintelligencestrategies.github.io/terrain/tis-brand/`.

**This folder is public.** It is tracked in a public repository and served from a public page.
What is not public stays in `local/`, which git ignores and the publisher never ships.

## Run it

```
python3 -m http.server 8765 --bind 127.0.0.1      # from the repository root
open http://127.0.0.1:8765/tis-brand/
```

One page. The switches at the top choose the unit (Corporate, IP, MRO, Health) and the language
(EN, 中文); the choice is kept in the address, so `?unit=ip&lang=zh` can be linked.

For each unit the page shows: the page as LinkedIn shows it, three sentences on why it looks the
way it does (colour, background, fit), the page identity, the campaign visuals, the post
templates, and the brief's list of deliverables with the board that fulfils each. MRO is not in
the brief; it is built to the same system.

## Public and local

| | Where | Published |
| --- | --- | --- |
| The page, the templates, the rules | `index.html`, `base/`, `brand/`, `family/`, `studies/` | yes |
| The words on every board | `content/<unit>.json` | yes |
| Internal notes, an unconfirmed figure, a device photograph | `local/<unit>.json`, `local/imagery/` | no |
| Exported PNG and PDF files | `local/exports/` | no |
| The archived studies | `local/_archive/` | no |

On `127.0.0.1` the page lays `local/<unit>.json` over the public content, board by board, so this
machine sees the full kit. Add `&public` to the address to see exactly what the published page
shows. A clone without `local/` runs as the public copy.

## Change a post

1. Edit the words in `content/<unit>.json`. Each board is one entry; copy an entry to add a post.
   A text field is a plain string (the same in both languages) or `{ "en": "…", "zh": "…" }`.
   `\n` in a headline forces a line break, which Chinese headlines usually need.
2. Reload the page to see it.
3. `node tis-brand/tools/export.mjs` writes every board to `local/exports/<unit>/<en|zh>/` as a
   PNG at LinkedIn's size, and each carousel as a PDF. Avatars and covers carry no words and are
   written once, to `local/exports/<unit>/`. `node tis-brand/tools/export.mjs ip zh ip-insight`
   exports one board.
4. `bash tis-brand/tools/check.sh` before committing.
5. `python3 tools/publish-pages.py` publishes, and refuses if anything local is in the way.

Templates: `avatar`, `cover`, `campaign`, `insight`, `data`, `case`, `carousel`, `analysis` (IP),
`product` (IP, Health). Formats: `square` 1200, `landscape` 1200 × 627, `portrait` 1080 × 1350.

## Structure

```
index.html  the one page
base/       kit.js (renderer, switches) · bg.js (the four backgrounds) · kit.css (boards) · site.css (page)
brand/      identity.md (the parent) · ip.md · mro.md · health.md · tokens.css · tiles/
content/    corporate.json · ip.json · mro.json · health.json
family/     architecture.md (the pages, what is shared, the campaign)
studies/    ip-tiles.html (the IP product tiles in near-black and in IP slate; C was chosen)
tools/      export.mjs · check.sh
local/      ignored: see above
```

Fonts come from the repository's `brand/fonts/`. The kit has its own token file,
`brand/tokens.css`, because it carries four registers; the repository's `brand/tokens.css` stays
Terrain's.

## Rules

- **Terrain is the model, not the parent.** On 2026-12-08 its near-black look was given to the
  parent and the IP page moved to deep slate, in this folder only. Silver and the glow stay
  Terrain's. Terrain's own identity is the repository's `brand/identity.md`, and its deck,
  mock-up and product are unchanged.
- **Templates read tokens only.** A new colour is a token in `brand/tokens.css` first.
- **Two languages, one layout.** Page names and the lockup stay in English in both languages, as
  the Chinese brief has them. The Chinese page taglines and About text are the Chinese brief's,
  word for word. *Terrain* is never translated; only the product word is (Terrain 檢索).
- **Chinese sample copy needs a native reader** before it is used. It is marked on the page.
- **Innovue's figures** are confirmed with Innovue before any post that uses one is published.
  Until then a card that would carry one shows the sample layout here, and the real card stays
  in `local/`.
- **Health posts** are medical-device advertising: reviewed before publishing. The product
  brand's name and the device photographs stay out of this folder until their owner approves
  their use.
- **Sample copy** (marked on the page) shows a layout. It is not approved copy. MRO's page name
  and lines are proposals.
- **The kit's product tiles** have an IP slate face (`#3A4750 → #27333B → #1F2C34`); Terrain's
  own, in the repository's `brand/tiles/`, keep their near-black faces.
