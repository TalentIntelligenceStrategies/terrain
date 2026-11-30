# TG · Terrain Grading

A patent's grade, S to D, with its 0–100 score against a stated comparison pool.
The family view is in [`family/architecture.md`](../../family/architecture.md).

**Status:** live as a product page with intake. The app itself is specified and mocked up, not
yet built.

## What it is

- **A reproducible 0–100 strength rating**, graded S to D, backed by U.S. NACVA-credentialed
  valuers. It prints as *Grade A · 82/100*.
- **8 pillars, 50 indicators:**

  | Pillar | What it measures |
  | --- | --- |
  | Bibliometrics | citation volume, velocity, quality |
  | Legal strength | scope, survival, examination quality |
  | Technical value | IPC breadth, fusion, NLP novelty |
  | Market coverage | geography, GDP-weighted, triadic |
  | Text quality | claim and specification quality |
  | Network centrality | PageRank, betweenness, hub/authority |
  | Licensing potential | detectability, design-around difficulty |
  | Forward value | maturity, citation trend, future use |

- **The grades:** S, a top strategic patent · A, a high-value core patent · B, a practical
  technology patent · C, a general defensive patent · D, a basic positioning patent.
- **Reproducible:** same patent, same pool, same score. **Explainable:** every score breaks down
  to its indicators.
- The SABCD colours are the family's one data hue; see
  [`brand/identity.md`](../../brand/identity.md) §7.

## Where it lives today

| What | Where |
| --- | --- |
| PRD, architecture, API and engine specs, mockups (Chinese) | `~/Desktop/TIS/vc-signal/`, private |
| Website page and its PRD | `~/Desktop/TIS/website/product/signal/`, `website/documents/signal-prd.md` |

## What comes here

The brief, the mockup moved to the family look (the azure retires and the accent becomes ink),
and the engine contract, once this repository has a private home.
