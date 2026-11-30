# Terrain Search · the product

**Terrain Search (TS) is patent search that returns the real patents nearest an idea, and hands that
set over as a file.** You describe what you are building in a sentence, or paste a patent number.
Terrain returns the patents nearest it, ranked by the engine's relevance score. You open the ones
that matter, reorder the set around any one of them, and take the results or a single record away as
a CSV or a Markdown file. It is self-serve software on Innovue's engine and patent database, and the
first product in the TIS Terrain family ([`family/architecture.md`](../../family/architecture.md)).

- **The live product** is Innovue's build at [terrain.innovue.ltd](https://terrain.innovue.ltd). It is
  what is true and released.
- **The mock-up** is [`app/`](app/), published at
  [talentintelligencestrategies.github.io/terrain/app/](https://talentintelligencestrategies.github.io/terrain/app/).
  It is the UX we hand Innovue to build next, in rounds.
- [`spec.md`](spec.md) describes the mock-up's behaviour. [`engine.md`](engine.md) is the API
  contract the engine must meet.

## Who it is for

Startups, and the people who back them: investors, incubators and accelerators. Practitioners who
search for a startup or alongside one, such as a searcher with a claim and a filing date or an
adviser screening a portfolio company's idea, use the same search and give nothing up.

The interface is designed for the least-trained reader. It never requires patent vocabulary: a
practitioner can bring a claim and a cutoff date, a startup can bring a sentence, and the same search
serves both.

## The flow

**Search → find similar → export.** Every surface serves a step of it.

1. **Search.** One sentence or one patent number, one call. A *Text / Patent number* switch says which
   it is. Nothing is asked or confirmed before the search runs.
2. **Find similar.** Open a patent and reorder the set by nearness to it. No patent enters or leaves
   the set; only the order changes, and *Restore* puts it back.
3. **Export.** One record leaves from the record, and the results leave from the results surface, in
   the order on screen. Each leaves as a CSV or a Markdown file carrying only the fields the page
   shows.

There is no saved set, no shortlist, no report and no account. History is the searches run in this
browser. A user who wants to keep a set keeps the file.

## What the search shows

**Real patents, as published.** Every result is a patent document from the index, printed as the
database holds it: identifiers, holder, inventors, dates, legal status, classes, abstract, claims and
drawings. Nothing is summarised, paraphrased or generated.

- **The relevance score.** Every row prints the engine's relevance score beside its rank, to four
  decimals: *#1 · Relevance score 0.8862*. It is the engine's number, never one Terrain computes, and
  never presented as a confidence or a probability. The rank is the row's place in the engine's order
  and stays with the row when the list is re-sorted.
- **Legal status** prints as the office's word (*Active*, *Expired*, *Pending*), with the expiry date
  where the record has one. It is a word, never a coloured chip.
- **Classes** print as codes, with CPC's own words for each subclass where the record has them.
- **A field the record does not have prints as a dash.** Terrain never fills a gap with a value it
  derived.
- **Group by topic** groups the results by their main CPC subclass, named in CPC's words, with a count
  per group. Every count can be checked against the list.

## What it does not do

**Terrain shows what came back and says nothing about what it means.** A view of the set, such as
counts or groups that can be checked against the rows, is fine. A reading of the set (a summary, a
claim chart, a plain-English version, *where an idea may differ*) appears nowhere. Neither does legal
advice stated as fact: *infringes*, *is clear*, *is free to use*, *is novel*, *is invalid*.

An empty result is a fact about the search, not about the world. Copy says what was searched and that
nothing close came back. It never says *open ground*, *whitespace* or *nobody is here*. A file states
nothing its page did not.

## Coverage and language

- **Six offices in one index:** USPTO, EPO, CNIPA, JPO, KIPO and TIPO, grants and applications. The
  home page shows the latest grant and application taken in from each.
- **Matched on meaning.** An English sentence reaches Japanese and Korean documents in their own
  language, with no translation step. The query's language leans the results toward the offices that
  publish in it.
- **One technology field at a time.** A search runs inside the chosen field, and a patent classified
  outside it is not searched. Semiconductor devices and ICT are ready. Computing, energy and medical
  are coming soon, and medical is next.
- **Language.** English is the source. The live build also ships zh-TW. *Terrain* stays Latin in
  Chinese, and Search is *Terrain 檢索*.

## Live vs. mock-up

The current handoff delta. The live column is v1.0.48, captured 2026-11-27 for round 5
(its local `rounds/round-5/STATE.md`). Rows marked *carried* are what round 4 found
on v1.0.42 and are still to be rechecked in round 5's audit.

| Area | Live (v1.0.48) | Mock-up |
| --- | --- | --- |
| Overall look | The look from the round 4 package | The round 4 detail-lab (V8) look, value for value: slate ground, silver edge on *Find similar* and the score chip, 36px controls, small-capital field names |
| Field tiles | All, Semiconductor and ICT ready; Computing, Energy and Medical *Coming soon* | The same six, from the `fields` port |
| Masthead | New, History, three-segment appearance, a **Text size** control (Small / Default / Large), *View release notes (v1.0.48)* with a *New version* badge | New, History, appearance, the version with an unread dot. No Text size control (no verdict yet) |
| Keyboard-shortcuts control | Present (carried) | Removed. The keys are documented in the spec |
| Star, starred set, report, account, billing and help pages | Present (carried) | Removed |
| Search scope on results | (carried) | Stated as chips (field, offices, documents, dates, results), the search time, *Search settings* and *Export* at the row's end |
| Date range | A year only (*Earliest year* / *Latest year*); an upper year becomes its 31 December | Each bound a year or a full date, typed as digits, with hyphens placed automatically |
| Result row | Rank chip (carried) | The number line, kind and version as words, a source link, rank and relevance score as two chips, title, a facts grid, a three-line abstract, up to eight drawings |
| Waiting | (carried) | No loader: Search keeps its label at reduced ink, and the old rows stay dimmed until the new ones land |
| Similar patents | Nearest-neighbour search from one patent (*Source patent*) | *Find similar* reorders the same set around the open record, with a *Similar to …* tag and Restore |
| Grouping | *Group the results* panel (carried; hidden on a phone at round 4) | *Group by topic*: main CPC subclass in CPC's words, picked as a filter tag |
| Record | (carried) | Facts row (legal status, filed, published, where), lead drawing and *Show all*, abstract, claim 1 and *Show all*, a side panel of parties, identifiers and classes by subclass |
| Export | Record export as CSV or Markdown (carried) | The record, and the results in the order on screen, each as CSV or Markdown |
| Phone | (carried) | Search docked at the foot of the results; the record full screen over the list, with Back, previous and next in its head and the actions in a foot bar |
| Number lookup | Some indexed numbers return *Patent not found* (carried) | Case, spaces, punctuation and zero padding ignored; kind code optional |
| Analytics | PostHog with session recording | Usage events only, no session recording |
| Locales | en-US and zh-TW | English only |
| Engine contract | Built from `handoff-2026-11-17` | Adds the `similar` port; the record's `status`, `priority`, `ipcWords`, `kindCode`, `url` and `version`; the settings' `rerank` and `basis` ([`engine.md`](engine.md)) |

## Name

The product still reads **TIS Terrain**, in the live build and in the mock-up. It becomes
**Terrain Search** when the family mark arrives, and both builds rename at once. Until then, documents
may use either. The first mention in running text says *TIS Terrain*, and the name is always whole:
*Terrain Search*, never *Search* on its own.
