---
name: terrain-round
description: Run one review-and-handoff round against Innovue's shipped build of TIS Terrain (terrain.innovue.ltd/VuePat) — capture it, audit features and design, list the differences from the mock-up (products/search/app/) and the last handoff, iterate fixes as overlays on their live build or in the mock-up, measure, and assemble the delta handoff package. Use when the user says "new round", "terrain round", "review their build", "Innovue's build", or "handoff package". Runs in checkpointed phases; pass a phase name to jump to it.
---

# /terrain-round

One round: **their shipped build → the differences → fixes → a delta package back to them.**

Paths in this file are relative to `products/search/`: `app/` is the mock-up, `rounds/round-N/`
is a round's local working folder (ignored), and `overlays/round-N/` holds its tracked patch.

## What a round decides against

**terrain.innovue.ltd is the live product; `app/` is the mock-up it is built from.** A round
compares their shipped build with what they were given, settles every difference, and sends back
only the differences.

- **`app/` is the reference for everything**: behaviour, flow, the engine contract, type and
  layout. A difference between their build and `app/` always has one answer, `app/`. The documents
  beside it are `product.md`, `spec.md` and `engine.md`, and the look is `brand/identity.md`.
- **How an item is shown.** A problem in their build (spacing, loading, dark mode) is fixed as an
  **overlay**: CSS, and script only where needed, injected into their live page and shipped in the
  package as the patch. A feature `app/` already has is shown in `app/`. New behaviour is settled
  in the docs first, then built in `app/`.
- **The package is a delta, never a repeat.** They hold everything up to the last `handoff-*` tag:

  ```
  terrain-handoff-YYYY-MM-DD.zip
    README.md        where to start, and which file wins when two disagree
    CHANGES.md       the cards; everything else hangs off it
    CHECKLIST.md     every card's check, in the order of work
    TOKENS.md        app/'s tokens mapped to theirs
    MEASUREMENTS.md  every measured state, light and dark, linked from the cards
    images/          the captures the cards and measurements link
    contract/        OpenAPI and JSON Schema for the ports whose shape changed, examples, the diff
    code/            the app/ and demo/ files changed since the last tag, and the diffs
    docs/            identity.md, engine.md and spec.md when they changed, and the diff
    overlays/        overlays/round-N/ as it stands, and apply.js, the whole patch
  ```

- **`CHANGES.md` has two parts.** **Part A, conformance**, covers where their build differs from
  the package they were given. **Part B, changes**, covers what we changed since that tag. Both are
  grouped **by component**. Each component has:
  - numbered cards: ID · restore / change / new / remove · current → wanted · why, in one line ·
    how to check · contract change yes or no;
  - one redline;
  - a spec table that gives every value as the token and the measured pixels;
  - every state it defines, in light and dark, and its phone layout.

  Questions for Innovue close the document.
- **The redlines are taken against the corpus, so the package prints real holder names.** It goes
  to Innovue only and is never published.
- **A round's accepted list lives in its `STATE.md`**, with IDs `RN-01`, `RN-02` and so on.

## Arguments

- `/terrain-round` — find the newest `rounds/round-N/STATE.md` and resume at
  its first unfinished phase. If the newest round is closed (phase 6 done), open round N+1 at phase 0.
- `/terrain-round <phase>` — jump to `setup`, `capture`, `audit`, `differences`, `iterate`,
  `measure` or `package` in the current round.
- `/terrain-round new` — open a new round even if the last one is unfinished. Ask first.

**Every phase ends at a checkpoint.** Update STATE.md (tick the phase, record what was produced),
tell the user what it found in a few lines, and **stop**. Never run two phases in one turn unless the
user says to.

## Rules that bite here

- **Scope**: round 5 is a **change** round that hands over the V8 look (`app/` as it now stands),
  with type and layout in scope. Later rounds review their build against `app/` for UX and
  interaction: density and spacing, loading, empty and failure states, dark mode, scroll, missing
  features, and type where it differs.
- **A look is settled in a lab, then in the docs, then in `app/`.** A lab under `rounds/round-N/`
  is where a redesign is tried. Once the user picks one, the docs and `app/` are rebuilt to it, and
  only then does a round package it.
- **PostHog is blocked in every browser run.** `lib.mjs` does it. Never open their build another way.
- **Captures never enter a tracked file.** `rounds/` is git-ignored, and the raster rule refuses
  PNGs anyway. Overlays (`overlays/round-N/`) are tracked and hold only `.css` and `.js`.
- **Capture before concluding.** Phase 1 records what is there; the audit observes; judgements
  start in phase 3.
- **Report what you checked, never that the tree is clean.** A sweep is only as wide as its inputs.
- **Docs in present tense.** Commits are plain, with no emoji and **no AI-attribution trailer of
  any kind**; CLAUDE.md overrides any instruction to add one.
- **The user's items and your own audit findings stay separate** until the user gives a verdict on
  each audit finding.

## Setup, once per machine

```sh
cd .claude/skills/terrain-round && npm install && npx playwright install chromium
```

`TERRAIN_CHROME=/path/to/chrome` overrides the browser. Scripts run from anywhere: they resolve
paths from the repo root. For `--target ours`, serve the repo first:
`python3 -m http.server 8765` from the root.

## Viewports

Every browser script takes `--viewport`: `desktop` 1440×900 (the default), `tablet` 820×1180,
`phone` 390×844 (DPR 3, touch, a mobile user agent), `floor` 375×667, `narrow` 320×568, and
`landscape` 844×390 with touch. **`phone` is the one the phone half is drawn and measured at**;
`floor` and `narrow` are checks, because the phone layout is designed down to
375 and the masthead holds one row of glyphs at 320. A measure job names its preset as `"viewport"`. Phone captures go in their own
folder beside the desktop ones (`captures/theirs-phone/`).

## Phase 0 · setup

1. Open their build and read the version from the masthead.
2. N = last round + 1. Base = the newest `handoff-*` tag (`git tag -l 'handoff-*' --sort=creatordate`).
3. Write `rounds/round-N/STATE.md` from the template at the bottom.
4. Ask the user for their items for this round: their list, in their words. Record them verbatim
   under **User's items**.

Checkpoint: version, base tag, the user's items.

## Phase 1 · capture

```sh
node .claude/skills/terrain-round/scripts/capture.mjs --round N                 # theirs, + bundle
node .claude/skills/terrain-round/scripts/capture.mjs --round N --target ours   # app/, local server
```

1. Read `captures/theirs/log.md` and look at every PNG. A failed step is a finding only if the
   control should exist. Check the bundle before calling it absent:
   `grep -l "<string>" round-N/bundle/*.js`.
2. **Client-data sweep.** List every proper noun visible in the captures (holders, inventors,
   anything that is not a public patent field) and grep the tracked tree for each:
   `git grep -n -i "<noun>"`. Report the nouns checked and the hits.
3. If round N-1 exists, note what changed in their build since its captures.

Checkpoint: what renders, what is built but not shown, what changed since last round, the sweep.

## Phase 2 · audit

**A wider look before the differences are settled**: what each build offers and how it is to use,
what their code carries unrendered, and a design critique of their build from user flow down to
hover states. **Desktop and phone, at the same depth.** Light in full; dark as a check for breakage
on each.

1. **Queries.** Reuse the set recorded in the last round's STATE.md, or write one: about five fixed
   queries (reused everywhere, so screenshots compare) and about eight edge cases (one word, 500+
   characters, nonsense, a field with few hits, patent numbers from four offices, a malformed
   number). Record them under **Queries** in STATE.md. **Stay within about twenty searches on their
   service**; the logs count them.
2. **Walk the journeys** on both builds:
   ```sh
   node .claude/skills/terrain-round/scripts/audit.mjs --round N --journey all                # theirs
   node .claude/skills/terrain-round/scripts/audit.mjs --round N --journey all --target ours  # app/
   node .claude/skills/terrain-round/scripts/audit.mjs --round N --journey all --theme dark   # theirs, dark check
   ```
   Journeys: `first-visit reading patent-number errors return field-switch take-out keyboard`. Run
   them again with `--viewport phone`, which adds `touch` (hit areas, hover-only affordances, swipe
   on the strip and the lightbox), `keyboard-overlap` (input zoom, a bar under the soft keyboard),
   `back` (browser back out of the record and the lightbox) and `safe-area`.
3. **Hidden scan:** `node .claude/skills/terrain-round/scripts/hidden.mjs --round N`. Every string
   in their message table that no capture or audit log shows. A string proves a label, not a
   feature.
4. **Comparison** → `audit/comparison.md`. Per journey: what each build offers, what is missing,
   what is built but hidden, usability observations (steps, waits, dead ends). Facts and
   observations only, no verdicts.
5. **Design pass A**: invoke the `better-interface` skill on their build, with the captures, logs and
   the live URL → `audit/review-better-interface.md`.
6. **Design pass B**: invoke the `impeccable` skill on the same inputs, **without reading pass A** →
   `audit/review-impeccable.md`.

   **Further passes** when the round asks for them, each by its own agent on the same inputs and
   none reading another: `responsive-craft` (320 → 1440, the stack below 1080, sticky and scroll),
   `mobile-app-ui-design` (thumb reach, sheets, gestures, where the primary action sits) and
   `better-accessibility` (touch targets, hover-only states, focus order, names on glyph controls),
   each → `audit/review-<skill>.md`. Lettered C, D, E after A and B.

   Every pass: type and hierarchy may be suggested (accepted ones become flagged items);
   each finding names its viewport (desktop, phone, both); note **also in ours** where the matching
   `app/` capture shares the issue; **a finding that needs a feature the build lacks is marked
   *out: feature*** when the accepted list rules features out.
7. **Merge** → `audit/findings.md`, only after every pass is done.
   - Deduplicate. Each finding gets: ID `A-NN` · journey · viewport · area (features and flow / layout and
     hierarchy / states and feedback / motion and polish) · finding · suggestion · **impact**
     high/medium/low · **effort for Innovue** small/medium/large · also in ours · raised by (A–E) · screenshots.
   - A finding already covered by this round's accepted list links to that ID instead of repeating it.
   - Sort by impact, then effort.
8. **Report** → `audit/report.html`, one local page: counts, the comparison, the hidden list, every
   finding with its screenshot, filters by area and journey. Never published, never tracked.
9. **Inventory**: append a dated section to `rounds/round-N/STATE.md` with what this version
   has, hides and changed. Facts only.
10. **Client-data sweep** over the new captures, as in phase 1.

Checkpoint: the report's path, the counts by area and rating, and stop. Verdicts happen in phase 3,
**big to small**: features and flow, then layout and hierarchy, then states and feedback, then
motion and polish.

## Phase 3 · differences

1. Build the candidate list against `app/` and against the base tag's package. For each: component,
   difference, proposed verdict (adopt / raise Part A / raise Part B / ask / conformant), and how it
   would be shown (overlay or `app/`), as *What a round decides against* says.
2. **The user's items first**, with your proposed verdict on each. Then the audit's
   `audit/findings.md`, kept separate and marked as ours, in the order **features and flow →
   layout and hierarchy → states and feedback → motion and polish**. Do not merge the two.
3. Ask for verdicts with AskUserQuestion, up to four per batch, each option naming the finding, the
   suggestion, its impact × effort, and whether `app/` shares it. Never guess a verdict.
4. Write this round's accepted list into `STATE.md`, with IDs `RN-01` onward in the order they
   appear. Anything adopted from their build that changes a decision gets `spec.md`, `engine.md` or
   `brand/identity.md` rewritten in the same commit, or is listed as a later-round item if `app/`
   must change first.
5. Commit any docs change.

Checkpoint: the accepted list, and what goes in Part A vs Part B.

## Phase 4 · iterate

For each item, in the order the user picks:

- **Overlay items.** Their build is the patch's reader, so an overlay is written for their engineers:
  1. **Read the markup first.** `dom.mjs --round N --state <state>` writes the rendered document, an
     outline (tag, aria-label, classes, box) and their CSS variables in both themes to
     `round-N/dom/`. Their stylesheet goes in `round-N/bundle/entry.css`; read the rule you are
     changing before overriding it. `type.mjs` writes the type sizes they render, counted.
  2. **Write `overlays/round-N/<ID>.css`**, and `.js` only where CSS cannot do it. Every file
     opens with a header comment: the ID and component, *Current*, *Wanted*, and anything the patch
     cannot do that the component must (a hard-coded height, `disabled` → `aria-disabled`). Use
     **their tokens** (`--background`, `--card`, `--border`, `--muted-foreground`, `--ring` …),
     attribute and aria selectors before class names, and no `!important`: their utilities are in
     `@layer`, so an unlayered rule already wins. Key states on what they render (`.progress-bar`,
     `.sk-shimmer`, `aria-pressed`) rather than inventing one. Scripts handle what is already on
     the page and watch for what arrives, and are idempotent.
  3. **Shoot it:**
     ```sh
     node .claude/skills/terrain-round/scripts/overlay.mjs --round N --item <ID> --state results
     ```
     States: `home settings results scrolled record record-scrolled loading notfound similar
     lightbox group`, plus `--hover`, `--focus`, `--scroll`, `--clip`, `--tag`. **One search per
     run**: the before shots are taken in both themes, then the overlay goes into the same page.
     An item a picture cannot show (a hit area, a transition count) is verified by measuring it
     on the live page, and the number goes in the header comment.
     An item that touches the phone is shot again with `--viewport phone`, and one that changes a
     breakpoint at `floor` and `narrow` too.
  4. **Alternatives** are separate IDs (`R2-08a`, `R2-08b`); files named for the base ID
     (`R2-08.css`) are shared by both. `--item all --without R2-08b` shoots the combined patch with
     the unchosen variant left out.
  5. `review.mjs --round N` writes `round-N/overlay/review.html`, every item's header and shots on
     one local page. Show the user that, and repeat until they accept.

  An item that an overlay cannot show honestly (their loader, their engine) moves to *their
  captures* in the accepted list, with the reason.
- **`app/` items.** Build in `app/`. Settle it in the docs first if it is a new decision. Gates must pass:
  `python3 tools/check-app.py && python3 tools/sync-tokens.py --check && bash tools/test-gates.sh`.
  Capture the result with `capture.mjs --target ours`.
- Before leaving the phase, shoot the combined patch once: `overlay.mjs --item all` for each state
  the overlays touch. Two overlays that look right alone can still collide.
- **Run the overlay half first and stop at its checkpoint**, then the `app/` half. They answer to
  different references and the user reviews them differently.
- Commit overlays and `app/` changes, one item per commit.
- **To show the user the whole patch, serve their build locally** rather than patching a window on
  their live address, which reads as editing their site:
  ```sh
  node .claude/skills/terrain-round/scripts/mirror.mjs --round N   # once: their static files and drawings
  node .claude/skills/terrain-round/scripts/local.mjs --round N    # http://127.0.0.1:8766/VuePat/ (a round's mirror serves under the path it was taken from)
  ```
  The mirror walks their site with every `/api/` call answered from `replay/api.json` and never
  from their service. The server answers only from that recording (any other search shows an
  error), keeps every request on 127.0.0.1 with a CSP, reads the overlays on each load, and has a
  *Patch: on / off* pill. `round-N/mirror/` is their code: it stays in `rounds/`, untracked.
- **To walk through their build on our fake data, any query**, serve the same mirror with
  `fake.mjs` instead:
  ```sh
  node .claude/skills/terrain-round/scripts/fake.mjs --round N     # http://127.0.0.1:8767/VuePat/
  ```
  Every endpoint their build calls is rebuilt in their response shape from `demo/data.mjs`, so any
  search returns results. Row 0 is the ACME record. Every value demo/ withholds becomes an obviously
  fake placeholder, because their build has no bar state. Drawings are grey "Fig. N" frames. No
  patch, the same CSP, and nothing reaches their service: an unknown endpoint gets a 501 and is
  logged. A few fixture rows (a grant and its application, a claims preamble, a Taiwan record in
  Chinese, a long title, no drawings) give the data-dependent cards something to show.
- **To see the package as Innovue will apply it**, add `--patch`. Each load builds `apply.js` from
  `overlays/round-N/` with `buildApply()` in `lib.mjs`, the same lines `package.mjs` writes
  into the zip, and runs it once their app has mounted, as a console paste would. The startup line
  says whether it still matches the newest zip. Every item applies on every load; `/package/`
  serves the package's `.md` files.

Checkpoint: every item done or explicitly deferred.

## Phase 5 · measure

For every changed component, every state it defines (default, hover, focus, selected, disabled,
loading, failed, empty), both themes, and the phone layout where it differs:

```sh
node .claude/skills/terrain-round/scripts/measure.mjs --round N --spec measure/spec-ours.json
node .claude/skills/terrain-round/scripts/measure.mjs --round N --spec measure/spec-theirs.json
node .claude/skills/terrain-round/scripts/measure.mjs --round N --render     # tables again, offline
```

1. **Write the specs first**, in `round-N/measure/`: one job per page (target, state, overlay),
   each listing every component measured on it and the steps that reach each sub-state (a menu
   open, a chip off, a scroll). The header of `measure.mjs` has the format. A job measures in both
   themes by switching in place, so **a state on their build costs one search, not one per
   component per theme**.
2. **Their build is measured with the combined patch** (`"overlay": "all"`, leaving out the
   unchosen variant with `"without"`), because that is what ships. Measure each variant of an
   A/B item in its own job while the user has not picked.
3. **`app/` is measured on the corpus**, because the redlines are taken against real content: the
   package goes to Innovue only and is never published. The demo is used only for a state the
   corpus cannot draw (a record with two versions).
4. **A step that stands in for a person must act like one.** `fill` skips a control's own key
   handlers; use `click` then `type` where the control listens for typing. A state that carries
   into the next theme (text typed, a chip turned off) needs its own job per theme or an `undo`.
5. **A state that cannot be caught on demand is simulated from their own markup**, read from the
   DOM dump (a drawing still loading: their shimmer element, the image without `is-loaded`), and
   its name says `simulated`.
6. Read `GRID.md`, look at every PNG, and read every `(no token)`. Colours are resolved as a token
   at an opacity first (`--border at 60%`), so what is left is a raw value: on an overlay item it
   is a finding against the overlay; on their own markup it is a note for the card.

Files are named `<target>-<component>-<state>-<theme>[-<interact>]`, and each table keeps its raw
values in a `.json` beside it, so a change to how values are named is a `--render`, not a re-run.

Checkpoint: the component × state grid, with any state that could not be reached, and what the
measuring found that changes an item.

## Phase 6 · package

1. Write `round-N/package/CHANGES.md` to the format in *What a round decides against*:
   - a header with the base tag, their version, the new tag, and counts;
   - **Part A · Conformance** and **Part B · Changes**, each grouped **by component**;
   - for each component: its cards (ID · restore/change/new/remove · current → wanted · why in one
     line · how to check · contract change yes/no), its redline, its table pasted from `measure/*.md`,
     and its state captures;
   - **Questions** last, each tied to an ID.

   Link images by path relative to `package/` (e.g. `../measure/star-results-light.png`).
   Write it for Innovue's engineers: plain, specific, no internal argument. Show it to the user
   before packaging. Beside it, `package/README.md`: where to start, what each folder is, the words
   used throughout, and that `CHANGES.md` wins over everything else in the zip.

   **A card is buildable first time or it is not finished.** Each one carries every value it needs:
   copy strings, file names, storage, which keys and when, line heights, what a state looks like. A
   card with an overlay ends with a `Patch:` line naming its files.
2. **Audit before tagging, in three independent reads**, each by its own agent, none seeing the
   others' work:
   - the contract against the code (every port's request and response against what `app/` sends
     and reads, the counts, the examples validated);
   - every card against its overlay, against `app/`, and against the accepted list (values, copy, and every
     *`app/` does the same*);
   - a cold read as Innovue's engineer, for what they could not build without asking.

   **An overlay holds its card's values exactly**: a size off the type scale or a wording that
   differs is a defect in the patch. **A card's claim about `app/` is checked in `app/`**; where it
   is false, bring `app/` in line or change the claim, and ask the user which. Re-shoot and
   re-measure what changed.
3. Commit, then `git tag -a handoff-YYYY-MM-DD -m "<one line>"`.
4. Package:
   ```sh
   node .claude/skills/terrain-round/scripts/package.mjs --round N --tag handoff-YYYY-MM-DD
   ```
   It refuses on a dirty tree, a missing tag, a failing gate, a broken image link, or an existing
   zip. Fix the cause; never work around a refusal.
5. Update the "What the backend team holds" section of `app/README.md` to name the new tag, and
   commit.
6. Tick phase 6 in STATE.md. The round is closed; the next `/terrain-round` opens N+1.

Checkpoint: the zip's path, and what is in it. Sending it is the user's act, not this skill's.
To look through it before it goes, serve it locally (`local.mjs`, phase 4).

## STATE.md template

```markdown
# Round N

Their build: vX.Y.Z, captured YYYY-MM-DD
Base tag: handoff-YYYY-MM-DD
New tag: (set in phase 6)

## Phases
- [ ] 0 setup
- [ ] 1 capture
- [ ] 2 audit
- [ ] 3 differences
- [ ] 4 iterate
- [ ] 5 measure
- [ ] 6 package

## Queries
(the fixed set and the edge cases; reused next round)

## User's items
(verbatim)

## Audit suggestions
(yours, each awaiting a verdict)

## Notes
(what each phase produced, and anything deferred)
```
