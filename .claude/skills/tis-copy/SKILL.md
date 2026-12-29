---
name: tis-copy
description: Write or review TIS Terrain copy — deck slides and speaker notes, website and sales lines, interface strings, emails to buyers — for any of the five products (Search, Licensing, Grading, Reports, Portfolio). Applies what each product may claim, the Innovue figure rule, the banned phrases, and English that reads as first-language. Use for "write copy", "review this copy", "headline", "deck line", "tagline", "CTA", "is this sayable", or any line a buyer, startup or practitioner will read.
---

# /tis-copy

How to write and review a line of TIS Terrain copy. **This skill is procedure.** The facts it
writes from belong to these files:

| Source | Owns |
| --- | --- |
| `family/architecture.md` | What each product is and does, the names and codes, how Innovue and IPTECH are named, the family's pitch |
| `products/search/product.md` | What Search shows and what it does not claim about a set |
| `brand/identity.md` | Case, labels, how numbers and grades print, the language rule |
| The UC Berkeley deck (artifact `8rXrQUU8vJaVWdPogQhmg6`) | The voice: short, concrete, spoken. Reuse its lines where they fit |
| `sales/answers.md` (local) | Buyer questions, figures with their status, the never-say list |

Where these disagree with this skill, they win.

## Route by size

| Task | Lane | Steps |
| --- | --- | --- |
| Headline, deck line, button, chip, error, alt text | **String** | 1 → 2 → 4 → 5 |
| Slide, section, card set, email | **Block** | 1 → 5 |
| Deck, page, long-form | **Long** | 1 → 5, and show the skeleton before prose |

Do not turn a single string into a pipeline.

## 1 · Locate before writing

- **Is it already said?** Grep the deck, `family/architecture.md` and `sales/answers.md`. A line
  that exists is reused word for word, because a second phrasing of one claim is drift.
- **Which product, and which kind of claim?**
  - **What a product does:** state it plainly, as `architecture.md` does.
  - **Search's set:** an aim, so it reads *built to return the real patents nearest your idea*.
    The record itself is real, *as published*.
  - **Grading's score:** the engine's grade against a stated pool. It is reproducible and
    explainable; it is not a valuation or a promise.
  - **Reports:** written by TIS analysts, with a defined scope, and every finding traced to its
    source patents.
  - **A figure** (records, countries, clients, test results): Innovue's. Cite it as theirs, with
    its scope, and **remind the user to confirm it with Innovue before it goes public.**
- **Who reads it?** A startup or the people who back it, a university licensing office, an
  in-house IP team, or an investor. The reader changes the vocabulary; it never changes the claim.

## 2 · Draft (string lane)

Write three candidates. Name the claim each one carries and its basis. Keep one and say why.

**The swap test does most of the work.** Swap in a competitor's name: a generative AI tool, Google
Patents, a consultancy. If the line still reads true, it is generic; rewrite it with what only
Terrain can say:
- one place for search, grade, licence, report and portfolio;
- real patents as published, from six offices, matched across languages;
- a grade that is the same every time;
- analysis traced to its sources.

## 3 · Draft (block and long lanes)

**Open on the reader's situation**, then bring Terrain in as the answer. Make one claim per
paragraph. The deck's grammar is a short title, one supporting line, and a statement at the foot.

## 4 · Check

Run [`references/detection.md`](references/detection.md) in full, then
[`references/en-native.md`](references/en-native.md) on all English. Both are mechanical, and a
failure means rewriting the line, not arguing for it. For zh-TW copy, have a native reader check it
and keep *Terrain* in Latin.

## Interface strings, as they stand (Search)

Reuse these word for word. They live in `products/search/app/`.

| Where | String |
| --- | --- |
| Home | *What are you building?* |
| List head | *Search results*; the ⓘ says the list is ordered by the engine's relevance score |
| Row | *Relevance score 0.8862*, *#1*, *Invention · Grant* |
| Empty record | *Select a patent* / *Its full record opens here: the drawings, the claims and every field, as published.* |
| Record actions | *Find similar*, *Export this record*, *Open in IPTECH* |
| List controls | *Group by topic*, *Relevance*, *Newest first*, *Oldest first*, *Export*, *Restore order* |
| Masthead | *New*, *History* |
| Settings | *Search settings*, *Results to show*, *Where to search*, *Rerank*, *What to include*, *Reset*, *Done* |

## 5 · Report

- Where the copy lands, and every file it has to be added to.
- Each claim, with its basis (a section of `architecture.md`, a deck slide, an `answers` entry).
- Any rule it breaks on purpose, and on whose authority.
- **For anything public that uses an Innovue figure, the reminder to confirm it with Innovue.**
  It is never optional.

## Red lines

Scan every output against these.

1. **No banned phrase.** Check the never-say list in `sales/answers.md` and §4 of
   `~/Desktop/TIS/_archive/2026-12-brand-v1/brand-voice.md` (read only that section; read it rather than recall it).
2. **No hedge.** Cut *may*, *could potentially* and *helps you*. Commit to the claim or drop it.
3. **No unbacked claim.** Every claim needs a basis: a figure with its scope, something the
   product does, or a named public source.
4. **No legal advice stated as fact.** Never *infringes*, *is clear* or *is novel*. A report states
   its findings within its scope. Search prints what came back and offers no reading of it.
5. **No figure without its scope.** Innovue's figures are cited as Innovue's and confirmed before
   anything goes public.
6. **Names are whole.** Write *Terrain Licensing*, never *Licensing* alone. The first mention in
   running text says *TIS Terrain*. *Terrain* is never translated.
7. **No urgency theatre:** no scarcity, no countdown. The evidence does the selling.
8. **No emoji in copy.**
9. Write *startups*, not *founders*.

---

*`detection.md` adapts [great-writer](https://github.com/d-wwei/great-writer) (MIT). Both
references were adapted from the TIS monorepo's `tis-copy` skill.*
