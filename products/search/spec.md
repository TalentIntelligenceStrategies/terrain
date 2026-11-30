# Terrain Search · spec

What the mock-up does, written for the engineers building it. The mock-up is
[`app/`](app/): run `python3 -m http.server 8765` from the repository root and open
`http://127.0.0.1:8765/products/search/app/`. It will not run from `file://`. Where this document and
the code disagree, the code is what was decided.

The engine contract is [`engine.md`](engine.md). The look (tokens, type, motion) is
[`brand/identity.md`](../../brand/identity.md) and [`brand/tokens.css`](../../brand/tokens.css).

## 1 · Shape

**Two surfaces under one masthead.**

| Surface | Address | What it holds |
| --- | --- | --- |
| Home | `#home` | The heading, the field tiles, the composer, the coverage table, *Powered by Innovue* |
| Results | `#set?q=…` | The search panel across the top; the list on the left and the record on the right |

Any other hash lands on home. Nothing opens a new tab except a row's source link and *Open in
IPTECH*. There are no account, billing, help or saved-set pages, and no modal dialogs other than the
drawing viewer.

The markup is three partials in [`app/partials/`](app/partials/) (`masthead`, `home`, `surface`),
loaded by [`app/js/main.mjs`](app/js/main.mjs) before any surface module runs. Behaviour lives in five
surface modules in [`app/js/surfaces/`](app/js/surfaces/) (`search`, `masthead`, `home`, `list`,
`record`) and the helpers in [`app/js/core/`](app/js/core/). The list and the record talk by events
(`terrain:open`, `terrain:results`), never by importing each other.

## 2 · Masthead

[`partials/masthead.html`](app/partials/masthead.html), [`surfaces/masthead.mjs`](app/js/surfaces/masthead.mjs).
56px, full width, on the page ground with a hairline at its foot. Every control uses one recipe:
28px tall, 13px label, 14px glyph. Left to right:

1. **The lockup**: the TIS submark and **TIS** Terrain. It goes home.
2. **New**: returns home with an empty composer, focused.
3. **History**: a menu of the searches run in this browser (§6).
4. **Appearance**: three segments, Light, Dark, System. The choice is stored in `localStorage`
   (`terrain-theme`); System removes it. A theme change turns transitions off for one frame so
   nothing cross-fades.
5. **The version** (`v1.1.0` in the mock-up), in Inconsolata. It opens the release notes and carries
   an unread dot until they have been opened once in this browser (`terrain-notes-seen`).

**Below 640px** the bar shows glyphs only, each a 44px button whose dropped word remains its
accessible name. Appearance becomes one button that cycles light → dark → system, showing the current
state's glyph. The version is not on the phone bar.

## 3 · Home

[`partials/home.html`](app/partials/home.html), [`surfaces/home.mjs`](app/js/surfaces/home.mjs).
Top to bottom: **What are you building?**, one line of lede, the field tiles, the composer, the
coverage table, and the attribution.

### 3.1 · Field tiles

The list comes from the `fields` port. Each tile has a Lucide glyph chosen by the field's `icon` key
and the field's name. A tile is **selected** (`aria-pressed="true"`), **ready**, or **not ready**. A
tile that is not ready carries *Coming soon* under its name and is `aria-disabled`, not `disabled`,
so it keeps its tab stop and a keyboard user learns the field exists. The first ready field is
selected on arrival, unless the address already named one. The chosen field is one value
([`core/field.mjs`](app/js/core/field.mjs)) shared by both surfaces.

### 3.2 · Composer

The search box at least two lines tall (`maxlength` 5000), a count under it (*0 / 5000*), then a row:
the **Text / Patent number** switch, the settings glyph, and **Search** at the far end. Search is the
page's one filled button. It is `aria-disabled` while the box is empty, but stays focusable and, if
pressed, answers *Describe what you are building first.* (or *Type a patent number first.*).

The switch changes the placeholder: *Describe the technology, e.g. hinge structure for foldable
displays* or *Enter a patent number, e.g. US 12107086 B2*. Enter searches. Shift+Enter breaks the
line. Enter during an IME composition does nothing, so a user composing characters never searches
half a word.

### 3.3 · Search settings

[`surfaces/search.mjs`](app/js/surfaces/search.mjs). An anchored popover (`role="dialog"`), the same
one on both surfaces, editing one shared state. Fields, in order:

| Setting | Options | Default |
| --- | --- | --- |
| Technology field | Read-only: the field chosen on home | First ready field |
| Results to show | 10 · 20 · 50 · 100 · 200 | 50 |
| Where to search | United States, China, Taiwan, Europe, Korea, Japan (`US CN TW EP KR JP`) | All six |
| Rerank results | Off · On, with *On: the engine re-orders what it returns in a second pass.* | Off |
| What to include | Granted patents · Applications | Both |
| Date range | Basis: Filed · Published · Priority; From and To, each a year or a full date | Published, no bounds |

- **Draft and apply.** The popover edits a draft. **Done** applies it to the scope row. **Reset**
  returns the draft to the defaults. Closing without Done discards the draft. The foot says *Applies
  when you press Search*: applying does not rerun the search.
- **At least one office and one document kind stay on.** Turning off the last one is refused with a
  line in the panel: *Keep at least one office on, or the search has nothing to run over.*
- **Date bounds** accept digits only, and the hyphens are placed automatically: four digits are a
  year, eight are a date (`2013-02-20`). The inputs use `inputmode="numeric"`, so a phone keeps its
  number pad. A year as the upper bound means the end of that year. The date filter applies before
  ranking.
- **Selection** is a tick beside the label, never a filled chip, so a chip keeps its width either
  way.

**Below 640px** the popover is fixed under the masthead, one column, with 44px chips and 16px date
inputs (so iOS does not zoom).

### 3.4 · Coverage

A **Data coverage** panel, captioned *Latest publication · Grant / Application*, over a table with
one row per source (as its two-letter code) and two dates: the latest grant and the latest
application taken in. A source the index does not cover prints a dash.

### 3.5 · Attribution

*Powered by* and Innovue's mark, at the foot of home only. The mark is Innovue's blue file in light
and its white file in dark. It appears nowhere else in the product.

### 3.6 · Phone

Below 640px the composer comes before the field tiles, and the tiles become one row of 44px chips
that scrolls sideways, with the last one cut by the screen edge to show there are more.

## 4 · Results

[`partials/surface.html`](app/partials/surface.html). Three panels on the ground: the search across
the top, then the list and the record side by side, each scrolling inside its own body so both heads
stay on screen.

### 4.1 · Search panel

Two rows in one panel.

- **The query row:** the *Text / Patent number* switch, the sentence (one line, growing to two, not
  resizable), and **Search**, 36px.
- **The scope row** (`<dl aria-label="Searched within">`), stating what the search ran over as
  labelled values: **Field** (by name), **Offices** (`US · CN · TW · EP · KR · JP`), **Documents**
  (*Grants and applications*, *Grants only* or *Applications only*), **Dates** (basis and range, or
  *any date*), **Results** (the count). Then the time the search took (`0.24 s`), **Search settings**
  and **Export**. The time clears while a new search runs.

The scope is stated here and edited only in the settings. The field is changed on home: a new field
is a new search, and New is one press away.

### 4.2 · Running a search

`run()` in [`surfaces/search.mjs`](app/js/surfaces/search.mjs):

1. An empty query does not run; the note under the composer asks for one.
2. The query, field and mode are written to the address and added to History.
3. **No loader.** Search keeps its label at reduced ink with `aria-busy` (not `disabled`, which would
   drop focus). The rows on screen stay, dimmed, at their height, until the new ones replace them.
   Any open record closes.
4. One `search` call carries the query, the field, the whole settings object and the mode. Only the
   latest search's answer is drawn; an earlier one that lands late is dropped.
5. The answer lands in the list (§4.3), or as a failure or an empty state (§8).

### 4.3 · List

[`surfaces/list.mjs`](app/js/surfaces/list.mjs). **Every row the search returned, at once.** There is
no paging and no *Show more*; a user who wants fewer asks for fewer.

**The head**, pinned: **Search results**, an ⓘ whose tooltip says how the list is ordered and how
many are shown (*Ordered by the engine's relevance score, nearest to your description first. 50
matched, all 50 shown.*), then:

- **Details / Drawings only**: a two-glyph switch. *Drawings only* strips every row to its drawings.
- **Group by topic** (§4.5).
- **Sort**: *Relevance*, *Newest first*, *Oldest first*, the last two by published date.
- Below 640px, **Export** as a glyph (the scope row is hidden there).

**The filter bar**, under the head, appears when something narrows or reorders the list: *Topic
H01L ×* with *n of N*, and *Similar to US 12107086 ×*. Each × undoes its own change.

**Row anatomy**, top to bottom:

1. **Number line:** the number without its kind code in Inconsolata (`US 12107086`), the kind and
   version as words without repeating (*Invention · Grant*), and a source-link glyph to `url` when
   the row has one. At the trailing end, two chips: the **rank** (`#1`) and the **relevance score**
   (*Relevance score 0.8862*, four decimals, with the silver edge). No score, no chip; the rank stands
   alone.
2. **Title**, 18px, up to two lines.
3. **Facts**, under a hairline, each under a small-capital label: **Holder** on its own full row,
   never cut; then **Inventors** (the first, then `+n`), **Published**, **Class** (the main class,
   as `H01L 21/02`). A fact the row lacks is left out.
4. **Abstract**, clamped to three lines.
5. **Drawings:** up to eight 92px tiles in a strip that scrolls sideways and never wraps. The last
   visible tile is cut by the card's edge. Each tile shows its published figure number.

**The rank is the engine's**, the row's place in the search's own order, and it stays with the row
through every sort, topic and *Find similar*.

**Opening a row.** The whole card opens its record, by pointer, Enter or Space. A drawing tile opens
the record and the viewer at that drawing, joined on the published figure number. The source link is
its own control. The open row takes the accent border (`aria-current="true"`).

### 4.4 · Sort and Find similar

- **Relevance** is the search's own order and needs no call.
- **Newest first / Oldest first** call `sort` and redraw in the returned order. If the call fails, the
  order on screen stays and a toast says *The list could not be re-ordered. Try again.*
- **Find similar** (in the record) calls `similar` with the open record as the anchor. The list
  redraws in the returned order, any topic clears, the sort label stays *Relevance*, and the filter
  bar shows *Similar to …*. Its ×, or choosing *Relevance*, restores the search's order. No toast:
  the tag says it. On a phone the record closes so the reordered list shows.

Sorting, grouping and *Find similar* change what the user is looking at, never what was searched.

### 4.5 · Group by topic

A menu from the list head, built in the client from the rows (no engine call). Each topic is a main
CPC subclass (the first four characters of `ipcMain`), with CPC's words in sentence case from
`ipcWords` and a count, most populous first. *All results* is first. Picking a topic filters the list
to it and adds the topic tag. A set whose rows carry no class says *These results carry no classes to
group by.* A topic with no rows says *No results in this topic.*

It has no caption and states no finding: the counts are already on screen.

### 4.6 · Record

[`surfaces/record.mjs`](app/js/surfaces/record.mjs). The right panel. Until a row is picked it says
**Select a patent**: *Its full record opens here: the drawings, the claims and every field, as
published.* Nothing opens on its own after a search.

Opening calls `record`; the pane dims at its height while it waits. Top to bottom:

1. **Identity:** an eyebrow of the number with its kind code and the kind (*US 12107086 B2 ·
   Invention · Grant*), the title at 24px, the holder.
2. **Actions:** **Find similar** (silver edge), **Export this record** (a menu: *Spreadsheet .csv*,
   *Markdown .md*), and **Open in IPTECH**, a quiet link. They sit beside the identity on a wide panel
   and under it on a narrow one, 44px tall.
3. **Facts row**, four cells: **Legal status** (the word, then *· expires 2036-12-04*), **Filed**,
   **Published**, **Where**.
4. **Drawings** with the count: drawing 1 large as the lead sheet, then eight more, then *Show all N
   drawings*. A record without drawings says *This record has no drawings.*
5. **Abstract**, whole.
6. **Claims** with the count: claim 1, then *Show all N claims*. A claim's leading number (*1. A
   method…*) is moved into the gutter.
7. **The rail**, beside the reading column on a wide panel and after it on a narrow one:
   - **Parties:** the inventors, every one.
   - **Identifiers:** Number, Application, Kind (with its kind code), Priority.
   - **Classification:** the main class, then every class grouped by subclass, each a disclosure with
     the code, CPC's words and the count; the main class's group is open. A note closes it: *As
     published. Class words are CPC's own, where the record carries them.*

**Every field the record defines is printed, and a missing one prints an em dash.** Legal status,
priority and class words are the ones most often missing. The record lays itself out with container
queries on the pane (`styles/35-record.css`), not the window.

**Close and step.** A × in the top corner, or Escape, closes the record and returns focus to its row.
← and → step to the previous and next row in the order shown.

**Open in IPTECH** goes to `sourceUrl` when the engine sends one. Absent, it points at the IPTECH
sign-in page (a placeholder). `null` removes it.

### 4.7 · Drawing viewer

[`core/viewer.mjs`](app/js/core/viewer.mjs), [`styles/40-viewer.css`](app/styles/40-viewer.css). A
panel over a scrim, sized to the drawing, built on `<body>` with everything else made `inert`.

- **Head:** the patent number and title, *Drawing N of M*, and close.
- **Stage:** the drawing on its paper ground, previous and next on its edges, and a floating toolbar:
  rotate left, rotate right, reset rotation, zoom out, the zoom level, zoom in, fill the screen. Zoom
  steps by 1.25×, from half the fitted size to 4×. Drag pans when zoomed.
- **Strip:** every drawing along the foot; the current one is ringed.
- **Keys:** Escape closes, ← → page, + and − zoom, Tab stays inside.
- Escape or a press on the scrim closes it and leaves the record open, with focus back on the tile.
- A drawing withheld (`src: null`) or one that fails to load says so on the stage rather than showing
  a blank sheet.

Below 640px the viewer is full bleed and every control is 44px.

### 4.8 · Export

[`core/export.mjs`](app/js/core/export.mjs). Built entirely in the client; there is no export port.

- **Export** (scope row, or the list head on a phone): the rows **shown**, in the order shown, after
  any sort, topic or *Find similar*. The menu reads *These results, in this order*.
- **Export this record**: the open record, as one row.

Both formats read one column list, so they cannot carry different things: **Rank, Number, Title,
Holder, Inventors, Where, Published, Class, Relevance score, Source**. Rank and Relevance score are
left out when no row has them. A missing value is an empty cell.

- **CSV:** quoted cells, CRLF line ends, UTF-8.
- **Markdown:** a heading that is the user's query, then one bullet per patent (*- **US12107086B2**
  Title*) with the other columns as sub-bullets, empty ones skipped.
- **File name:** `terrain-results-YYYY-MM-DD.csv`, or `terrain-<number>-YYYY-MM-DD.md` for a record.
  A toast confirms *Downloaded terrain-…*.

## 5 · Keys

| Key | Does | Where |
| --- | --- | --- |
| Enter | Runs the search | In the sentence |
| Shift+Enter | New line | In the sentence |
| / | Puts the caret in the results sentence | Results, outside a text field |
| ← → | Previous or next record | Results, with a record open, wider than 640px |
| Esc | Closes the innermost thing: viewer, popover, record | Anywhere |

Keys never fire in a text field (except Enter and Shift+Enter there), with a modifier, or over an
open menu or popover. There is no shortcuts control.

## 6 · History

[`core/history.mjs`](app/js/core/history.mjs). The searches run in this browser, newest first, in the
masthead's History menu. Each entry shows the query, and *Number* for a number search. Picking one
runs it again with the settings currently applied. Running the same query, field and mode again moves
it to the top. The list keeps 30, and *Clear history* empties it. Empty, it says *The searches you
run here are listed here.*

It is stored in `localStorage` under `terrain:history` as a versioned payload, and every access is
wrapped so a private window does not break it. It asks the engine for nothing.

## 7 · URL state

[`core/url.mjs`](app/js/core/url.mjs). **The search is in the address**: `#set?q=…&field=…&mode=number&rec=…`
(`mode` only when it is `number`, `rec` only while a record is open).

- Each new search is a new history entry, so Back and Forward move between searches and rerun them.
- A reload or a shared link reruns the search and reopens the named record once the list lands. A
  record the list does not hold opens nothing.
- On a wide window, opening a record rewrites the current entry: reading five records is not five
  Back steps.
- On a phone, the full-screen record is its own history entry, so Back closes it and returns to the
  list at the same scroll position.
- `#set` with no query lands on home.

**Development flags** (query string, mock-up only): `?data=demo` forces the demo engine;
`?fail=search,record` or `?fail=all` makes named ports refuse; `?empty` makes every search match
nothing; `?slow=3` multiplies latency; `?theme=light|dark` pins the theme without storing it.

## 8 · Failure and empty states

**A failure is a response, and it is not an empty result.** Each region fails on its own, at the
height it reserved, and keeps what the user typed. Failures are drawn in weight, not colour. *Try
again* appears only when the port says `retryable: true`; with no way forward, the block has no
button. The failure is announced in the one assertive live region.

| What was waiting | What shows | What survives |
| --- | --- | --- |
| Field tiles | *The technology fields did not load.* | The composer |
| Coverage | *The coverage table did not load.* | The rest of home |
| The search | *The search did not run.* in the list | The sentence and the settings |
| The record | *The record did not load.*, or *This record is not in the index.* for `NOT_FOUND` | The list, with the row still marked |
| Sort or Find similar | A toast: *The list could not be re-ordered. Try again.* | The order on screen |
| A drawing | A line on the stage naming it | The record and the other drawings |

**Nothing matched** is an answer, not a failure: *No patents matched this search. Try describing it
another way, or widen the search settings.* The scope row above it shows what was searched. Copy never
suggests the space is empty.

**A number the index does not hold** is an answer too. The note under the composer says *No patent
numbered US99999999B2 is in this index. Check the number, or search by text.* and the list is empty.

**No engine at all.** With `demo/` removed, the app runs on `NullEngine`, where every port refuses
as retryable, and every surface must show its failure state rather than throw.

## 9 · Phone (below 640px)

Every phone rule is a media query, so the layout follows a resize.

- **Masthead:** glyphs only; one appearance button (§2).
- **Home:** composer first, field tiles as a sideways-scrolling row of chips (§3.6).
- **Results:** the search docks at the foot of the window above the safe area: the sentence on one
  line (fading at its end) and a 44px Search glyph. The switch and the scope row are hidden; Export
  moves into the list head.
- **List:** full width; the head pinned under the masthead; facts in two columns; 104px drawing
  tiles.
- **Record:** slides in over the list, full screen. Its head is pinned with Back, the number, and
  previous and next; the title appears in the head once it scrolls away. *Open in IPTECH* sits under
  the holder. A bar on the safe area carries **Find similar** and **CSV | Markdown** as two buttons.
  Back, the browser's Back and Escape all close it.
- **Viewer:** full bleed.

## 10 · Accessibility essentials

- **Landmarks and names.** The composers are `role="search"` forms. The list is `role="list"` of
  `<article role="listitem">` rows, each named by its title. Every glyph-only button has an
  accessible name.
- **Focus.** One visible focus ring, in the accent. Opening a record by keyboard moves focus to its
  title; closing it returns focus to the row. The viewer traps Tab and returns focus to the tile.
  A popover opened by keyboard moves focus in, skips its motion, and takes arrow keys inside a menu.
  Only one popover is open at a time; an outside press or Escape closes it.
- **Busy, not disabled.** A waiting control or region uses `aria-busy` and keeps its label and focus.
  A refused control (a field tile not ready, an empty Search, a previous record at the top) is
  `aria-disabled` and stays reachable.
- **Announcements.** Four polite live regions for routine news (*50 patents matched.*, *Sorted:
  Newest first.*, *Ordered by similarity to …*) and one assertive region for failures only. A
  repeated identical message still announces.
- **Targets.** Every control is at least 44px on a touch screen below 640px. A small glyph, such as
  the row's source link, reaches 44px through a transparent hit area.
- **Motion.** Every animation has a reduced-motion end state
  ([`styles/99-reduced-motion.css`](app/styles/99-reduced-motion.css), loaded last). Nothing
  animates a layout property.
- **Contrast.** Under `prefers-contrast: more` the silver edges become solid ink.
- **Language.** The page declares `lang="en"`.
