# TIS Terrain

## What this folder is

The home of **TIS Terrain**, TIS's family of patent products: **Search (TS), Licensing (TL),
Grading (TG), Reports (TR) and Portfolio (TP)**. [`family/architecture.md`](family/architecture.md)
says what each one is, and [`brand/identity.md`](brand/identity.md) says how the family looks.

Search is the most mature product and has the most material here. The other four have a folder
each, holding a one-page README that says where their source lives today. Their material comes in
once this repository has a private home (see *Public, for now*).

## Three things are true, and everything else follows them

1. **terrain.innovue.ltd is the live product.** It is Innovue's build of Terrain Search, on their
   engine and database, and it is the official one being released. When this folder and the live
   site disagree about what Search *does*, the live site is right.
2. **[`products/search/app/`](products/search/app/) is the mock-up**, published at
   `talentintelligencestrategies.github.io/terrain/app/`. It is the UX we want. Innovue updates the
   live site from handoff packages built from it, one round at a time (`/terrain-round`). When this
   folder and the mock-up disagree about what Search *should* do, the mock-up is right.
3. **The UC Berkeley deck is the brand** (claude.ai artifact `8rXrQUU8vJaVWdPogQhmg6`). Its slate
   ground, silver edge, glow, tiles and type are the family look, and `brand/identity.md`
   is that look written down.

## Run the mock-up

```
python3 -m http.server 8765        # from the repository root
open http://127.0.0.1:8765/products/search/app/
```

`file://` does not work, because ES modules need an http origin. Use `127.0.0.1`, not `localhost`.
`products/search/corpus/` (local) is the real data it loads by default, and `?data=demo` forces the
fake engine.

## Structure

```
CLAUDE.md  README.md
family/        architecture.md (the five products, names, Innovue, open questions)
               upstream.md (what TIS's other files still say that is now wrong)
brand/         identity.md · tokens.css (THE token file) · tiles/ · logos/ · fonts/ · favicon.svg
products/
  search/      product.md · spec.md · engine.md · app/ · demo/ · overlays/ · loading-lab.html
               corpus/ and rounds/ are local only
  licensing/  grading/  reports/  portfolio/      README.md each
tools/         gates (check-app, sync-tokens, test-gates) and publish-pages
tis-ip/        the site for TIS | IP Strategy & Licensing (a proposal, not published)
tis-health/    the site for TIS | Health Technology & Wellbeing (a proposal, not published); local/ is ignored
tis-site/      the layout and script those two sites share; a site is its own tokens and content
tis-brand/     the TIS parent brand's LinkedIn kit (Corporate, IP, MRO, Health; EN and 中文), published
               at /terrain/tis-brand/. Self-contained, with its own token file. local/ is ignored
.claude/skills terrain-round · tis-copy · presentation-outline / -content / -notes
reference/     local only: Innovue's research on their engine
sales/         local only: the answer bank
```

**A new product's material goes in its own `products/<name>/` folder.** Family-wide decisions go
in `family/` and the shared look goes in `brand/`.

## Rules

**The brand.** Read `brand/identity.md` before touching anything visual: a slide, a page, a
component.
- **Built to be built on.** TIS Terrain is ink, slate and silver, with no hue of its own. Colour is
  used rarely and only where it counts (a partner, the audience, a result), through the glow
  (`identity.md` §3), one per page, and never on a TIS element.
- Two typefaces: Urbanist for words, Inconsolata for numbers.
- Icons are Lucide only, because mixing sets shows in stroke and radius.

**One token file.** `brand/tokens.css` is the only authored copy.
- Components read semantic tokens, never a primitive (`--n-*`) or a raw hex, and
  `tools/check-app.py` refuses either.
- A standalone page that must work on its own carries a generated copy between the
  `tokens · generated` sentinels, written by `tools/sync-tokens.py --write`.

**Innovue is named openly.** TIS Terrain is the brand, Innovue is the engine, and IPTECH is the
analyst platform.
- Their marks are used as supplied.
- Their blue stays on their own marks and cards.
- In a product, *Powered by Innovue* sits once, at the foot of the home page.

**Innovue's figures need their confirmation before they go public.** Record counts, client counts
and evaluation results are Innovue's claims. **Whenever you prepare anything public that uses one
(a deck, the website, a published page, a push to this repository), remind the user to confirm it
with Innovue first.** The user asked for that reminder, so do not skip it.

**Language.** English is the source, and zh-TW is supported. *Terrain* is never translated; only
the product word is (Terrain 檢索, 授權, 評級, 報告, 管理).

**Public, for now.** This repository is public until its home is decided, and a push publishes.
- **Nothing tracked may carry** pricing, contracts, client data, or a real patent holder's name used
  as data.
- Real data stays in the ignored folders (`products/search/corpus/`, `products/search/rounds/`,
  `reference/`, `sales/`).
- Rasters are refused by `.gitignore`.
- The published site is built only by `tools/publish-pages.py`, which names every path it ships.
  Publish only when the user asks.

**Copy.** Write *startups* rather than *founders* in anything a buyer reads. Use `/tis-copy` for
copy and `/presentation-*` for decks.

**The brand kit is public too.** `tis-brand/` is the TIS parent brand's kit, not Terrain's; read
`tis-brand/README.md` before touching it. What is not public (internal notes, an unconfirmed
figure, device photographs, exports) lives in `tis-brand/local/`, which is ignored, and
`tools/publish-pages.py` refuses a kit that names a partner or carries a photograph.

**Never edit the TIS monorepo** (`~/Desktop/TIS`) from here. When a decision here changes something
there, add it to `family/upstream.md`.

**Commits.** Plain messages, no emoji. Never add an AI-attribution trailer.

## Checking

```
python3 tools/check-app.py            # the Search mock-up's source: tokens, theme, type scale, demo seam
python3 tools/sync-tokens.py --check  # generated token copies, byte for byte
bash   tools/test-gates.sh            # proves every gate still refuses a planted violation
python3 tools/publish-pages.py --dry-run
```

CI runs the first three on every push to `main`. When you add a gate, add its test in
`test-gates.sh`.
