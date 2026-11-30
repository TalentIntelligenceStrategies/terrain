# TIS Terrain

**Every patent question starts in one place.** TIS Terrain is TIS's family of patent products:
find it, value it, license it, manage it.

| | Product | What it does | Here |
| --- | --- | --- | --- |
| **TS** | Terrain Search | Describe what you're building and see the real patents nearest it. | [`products/search/`](products/search/) |
| **TL** | Terrain Licensing | License one patent, or a curated bundle, for a fixed term. | [`products/licensing/`](products/licensing/) |
| **TG** | Terrain Grading | A patent's grade, S to D, with its 0–100 score. | [`products/grading/`](products/grading/) |
| **TR** | Terrain Reports | IP analysis by TIS analysts, every finding traced to source. | [`products/reports/`](products/reports/) |
| **TP** | Terrain Portfolio | Patents, trade secrets, trademarks and contracts, in one place. | [`products/portfolio/`](products/portfolio/) |

TIS Terrain is the brand, and Innovue is the engine.

## Terrain Search

- **Live:** [terrain.innovue.ltd](https://terrain.innovue.ltd), Innovue's build on their engine.
- **Mock-up:** [talentintelligencestrategies.github.io/terrain/app/](https://talentintelligencestrategies.github.io/terrain/app/),
  the UX Innovue builds the live site from. Its source is
  [`products/search/app/`](products/search/app/).

To run the mock-up locally:

```bash
python3 -m http.server 8765      # from the repository root
# open http://127.0.0.1:8765/products/search/app/
```

The mock-up's data comes from one of two places:
- **The local corpus:** real published patents, used by default when it is present.
- **The demo engine:** synthetic data that shows grey bars where names would be.

The published site carries the corpus. Its relevance scores are stand-ins, because there is no
engine behind it.

## Layout

```
family/      the five products, their names, Innovue, open questions
brand/       the look: identity.md, tokens.css, product tiles, logos, fonts
products/    one folder per product
tools/       the gates CI runs, and the publisher
```

## Checking

```bash
python3 tools/check-app.py
python3 tools/sync-tokens.py --check
bash tools/test-gates.sh
```

## Typefaces

Urbanist and Inconsolata, under the SIL Open Font License. The licences are in
[`brand/fonts/`](brand/fonts/) and travel with the fonts.
