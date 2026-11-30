# Terrain Search · engine contract

What Innovue's engine must return for Terrain Search. The contract as code is
[`app/js/ports.mjs`](app/js/ports.mjs): six named ports, a typedef per shape, and a `NullEngine` that
answers every port by refusing. [`demo/engine.mjs`](demo/engine.mjs) is the working example: it
answers every port with illustrative data, and its shapes are exact even where its values are not
real. Where this document and the code disagree, the code wins.

Field names are the ones the client reads. A different spelling is a change on both sides, not a
translation.

## 1 · Principles

- **Structured values, not rendered pictures.** Every payload is text and numbers the client lays out.
  The one exception is a drawing, which is the published document itself and arrives as an image
  URL.
- **Nothing arrives interpreted.** No summary, no highlight offsets, no plain-English version, no
  derived legal status. CPC's words for a class are not an interpretation; they are the
  classification's published name.
- **The engine holds the current result set.** `sort` and `similar` reorder the set the most recent
  `search` returned. Neither adds or drops a patent (see question 9).
- **Partial success is normal.** The list, the record and each drawing resolve on their own. A record
  failing while the list stands is ordinary.
- **There is no export port.** Every field a CSV or Markdown file carries is already in the client.

## 2 · The envelope

Every port resolves to one of two shapes:

```js
{ ok: true,  data }
{ ok: false, code, retryable, detail? }
```

- **A failure is not an empty result.** *No patents matched* is `ok: true` with an empty set. *The
  search did not run* is `ok: false`. An empty array is never a failure signal.
- **`code` is machine-readable; the sentence is ours.** Never return prose meant for display. Put
  anything useful for logs in `detail`.
- **`retryable` is part of the answer.** `true` makes the client offer *Try again*; `false` makes it
  offer none.

| `code` | Meaning | `retryable` |
| --- | --- | --- |
| `UNAVAILABLE` | Transient outage | `true` |
| `TIMEOUT` | Took too long | `true` |
| `RATE_LIMITED` | Too many requests | `true` |
| `NO_CORPUS` | Nothing to search for these criteria | `false` |
| `NOT_FOUND` | The patent or number does not exist in the index | `false` |
| `UNSUPPORTED` | The request cannot be served | `false` |

An unknown code is treated as `UNAVAILABLE` and logged. The client branches on `retryable`
everywhere, and on `code` in two places only: a number search answered `NOT_FOUND` (an answer about
the number, with its own sentence), and a record answered `NOT_FOUND` (*This record is not in the
index.*).

## 3 · The ports

### `fields` · the technology fields

```js
→ {}
← { fields: [{ id: string, label: string|null, icon: string, ready: boolean }] }
```

`icon` is a key into the client's own icon set: `globe`, `cpu`, `network`, `monitor`, `battery`,
`stetho`. An unknown key draws `cpu`. The first `ready` field is selected on arrival. `id` is what
`search` receives as `field`.

### `coverage` · what the index holds

```js
→ {}
← { scope: string,
    sources: [{ source: string|null,
                grant: 'YYYY-MM-DD'|null,
                application: 'YYYY-MM-DD'|null }] }
```

One row per source: the latest grant and the latest application taken in. `source` is an office
name or code; the client prints it as a two-letter code. A `null` date means the source is not
covered and prints a dash. `scope` is carried and not currently printed.

### `search` · from the query to the set

```js
→ { query: string,
    field: string,                         // a field id from `fields`
    mode: 'text' | 'number',
    settings: {
      sources: ['US'|'CN'|'TW'|'EP'|'KR'|'JP'],   // at least one
      kinds:   ['granted'|'applications'],       // at least one
      count:   10 | 20 | 50 | 100 | 200,
      rerank:  boolean,
      basis:   'filed' | 'published' | 'priority',
      from:    'YYYY' | 'YYYY-MM-DD' | '',
      to:      'YYYY' | 'YYYY-MM-DD' | ''
    } }
← { patents: [PatentRow], order: [id], matched: number, elapsedMs?: number|null }
```

- **One call returns every row**, up to `count`. There is no paging.
- **`order`** is the engine's relevance order, as ids. It is a field in its own right, not the array
  index of `patents`, and it defines each row's rank.
- **`matched`** may exceed `patents.length` only where `count` cut the set.
- **`elapsedMs`** is the search's own time; the scope row prints it. Absent, the client measures the
  round trip.
- **`rerank`** asks for a second scoring pass over the top results. The set stays the same; the
  order and the scores may change.
- **The date range applies before ranking.** A year as `to` means the end of that year. With
  `basis: 'priority'`, a record with no priority date falls outside a bounded range.
- **`mode: 'number'`** means `query` is a patent number. Return the set with that patent first, or
  `NOT_FOUND` with `retryable: false` when the index does not hold it. Accept the number as a
  registry prints it: any case, spaces, commas, slashes, zero padding, with or without the kind code.
  The demo shows the normalisation.
- **Below a relevance floor the set is empty**: `matched: 0` with `ok: true`, never the nearest
  fifty of an index that holds nothing close.

### `sort` · reorder by date

```js
→ { sort: 'relevance' | 'newest' | 'oldest' }
← { order: [id] }
```

By published date, over the same set. The client handles `relevance` itself from the search's
`order`, so in practice it sends `newest` or `oldest`.

### `similar` · Find similar

```js
→ { anchor: id }
← { order: [id] }
```

The same set, nearest to the anchor first. No patent enters or leaves. Every row keeps its rank and
its relevance score; a per-row similarity value, if the engine has one, is not printed.

### `record` · one patent

```js
→ { id }
← Record
```

An unknown `id` is `NOT_FOUND` with `retryable: false`, never `ok: true` with `null` data.

## 4 · The shapes

### `PatentRow`

```js
{ id: string,
  number: string|null,          // 'US12107086B2'
  skim: string|null,            // the title
  holder: string|null,          // see §5: three states
  inventors: [string]|null,
  where: string|null,           // office name or code
  published: 'YYYY-MM-DD'|null,
  filed: 'YYYY-MM-DD'|null,
  year: number|null,
  kind: string|null,            // 'Invention', 'Utility model'
  version: 'grant'|'application'|null,
  score: number|null,           // the engine's relevance score
  abstract: string|null,        // as published; the client clamps it
  ipcMain: string|null,         // 'H01L 21/02'
  ipcWords: { [subclass]: string }|null,   // 'H01L' → CPC's words for it
  thumbs: [Figure],             // up to eight, the small rendition
  figs: number|null,            // total drawings on the patent
  url: string|null }            // the patent's public page
```

### `Record`

```js
{ title: string|null,
  number: string|null,
  appno: string|null,
  kind: string|null,
  kindCode: string|null,        // 'B2'
  version: 'grant'|'application'|null,
  holder: string|null,
  inventors: [string]|null,
  filed: 'YYYY-MM-DD'|null,
  published: 'YYYY-MM-DD'|null,
  priority: 'YYYY-MM-DD'|null,
  where: string|null,
  status: { word: string, expires: 'YYYY-MM-DD'|null }|null,
  ipcMain: string|null,
  ipc: [string]|null,           // every class symbol
  ipcWords: { [subclass]: string }|null,
  abstract: string|null,
  claims: [string]|null,        // one entry per claim, as published
  figures: [Figure],
  url: string|null,
  sourceUrl?: string|null }     // the record at IPTECH
```

`status.word` is the office's word, cased as data (*Active*, *Expired*, *Pending*). `claims` is an
array, one entry per claim; a claim may carry its own leading number.

### `Figure`

```js
{ n: number, src: string|null, thumb?: string|null, alt: string|null }
```

`n` is the **published** figure number, not the index. A row's `thumbs` and a record's `figures` are
joined on `n`, and need not be in the same order. `thumb` is the small rendition, used for tiles and
the viewer's strip; `src` is the full drawing. `alt` is carried and not yet read.

## 5 · What prints, and how null prints

**`null` on an identity field means *this value exists and we decline to print it*, and the client
draws a skeleton bar.** An absent fact the record simply does not hold prints a dash or is left out.
A real engine returning real values changes nothing but the presence of a value.

| Field | Where it prints | When `null` |
| --- | --- | --- |
| `holder` | Row facts, record identity, export | Bar on the row; omitted on the record; empty cell. `''` means the patent names no assignee and prints *No assignee listed* |
| `number` | Row number line, record eyebrow and identifiers | Bar on the row; dash on the record |
| `skim` / `title` | Row title, record title | Bar. The record falls back to the row's `skim` |
| `score` | Row chip, export | No chip, the rank alone. No *Relevance score* column when no row has one |
| `inventors` | Row facts (first, then `+n`); record rail (all) | Left out on the row; dash on the record |
| `published`, `filed` | Row facts (published), record facts | Left out on the row; dash on the record |
| `priority` | Record identifiers | Dash |
| `where` | Record facts, export | Dash. The export takes the office from the number's prefix first |
| `status` | Record facts: the word, then *· expires* and the date | Dash |
| `appno` | Record identifiers | Dash |
| `kind`, `version` | Row number line, record eyebrow | That word is left out |
| `kindCode` | Record identifiers, beside the kind | Read from the number's suffix |
| `ipcMain` | Row facts (*Class*), record main class, Group by topic | Left out on the row; dash on the record; the row joins no topic |
| `ipcWords` | Group by topic, record classification | The topic or subclass shows its code alone. Send `{}` if there are none |
| `abstract` | Row (three lines), record | Left out on the row; dash on the record |
| `claims` | Record, claim 1 then *Show all* | Dash, count 0 |
| `figures` / `thumbs` | Row strip, record drawings, viewer | `[]` means the patent **has** no drawings and says so. `[{ n, src: null }]` means it has them and we decline to show them: numbered empty frames |
| `url` | Row source link, export *Source* column | No link, empty cell |
| `sourceUrl` | Record's *Open in IPTECH* | Absent: a placeholder sign-in page. `null`: the control is removed |
| `fields[].label` | Field tile | Bar |
| `coverage.sources[].source` | Coverage table | Bar |
| `coverage` dates | Coverage table | Dash |

**Send what the index holds and nothing derived.** A dash is true (*not in this record*); a
plausible guess is not.

## 6 · Open questions for Innovue

1. **Does nearest-neighbour retrieval answer over the returned set?** *Find similar* needs the
   primitive your surface ships as *Source patent* pointed at one patent and answered over the set
   `search` returned, so no patent enters or leaves.
2. **Can every row and record carry CPC's words for its subclasses?** Group by topic names each group
   from `ipcWords`. A group without words prints its code, which helps nobody who is not an examiner.
3. **Who supplies the per-patent source URL, and its label?** The source varies by jurisdiction, so
   the client cannot build it. Return the URL and the label per patent. Today *Open in IPTECH* points
   every record at one sign-in page, and the row's source link is always labelled *Google Patents*.
4. **Drawings: two renditions, and CORS.** We need a thumbnail for the list (eight a row, up to 200
   rows) and the full drawing for the viewer. If a response carries one URL, say which rendition it
   is. Say too whether CORS permits a client-side fetch.
5. **Which offices supply legal status, and how fresh is it?** So a dash reads as *not held* rather
   than *no status*.
6. **Is 200 an engine ceiling or an interface one?** The list shows every row, so the ceiling decides
   whether a user can see everything that matched.
7. **How many documents does each index hold, and which classes does each field cover?** `coverage`
   cannot state its size, and a table that omits its size reads as complete.
8. **What does `ipcembedding` mean for retrieval?** Is each field its own index scoped to its
   subclasses, and is `field` a filter on one index or a choice between several? A patent classed
   outside the field never comes back, and the user needs to know what the field excludes.
9. **What identifies a result set?** No list call carries one. "The most recent search" breaks with
   two tabs, a restarted server or a load balancer. A `setId` returned by `search` and sent with
   `sort`, `similar` and `record` is the likely answer, and a change on both sides.
10. **Which number forms does the lookup accept?** `US9000581B2` and `US20130270686A1` are in the
    index and return *Patent not found*; `EP2214203A2` is found.
11. **Which index and route answer a search?** Which text fields are embedded, whether drawings are,
    and whether more than one route is combined.
12. **What does the score measure?** A cosine, a rerank output, normalised or not; whether it is
    comparable across searches; and what Rerank does to it. Until we know, no surface treats it as
    anything but the order.
13. **Is a query kept, and is it used?** Whether queries are logged, for how long, whether they train
    or tune any model, and where the engine runs. The search box may hold an idea that is not yet
    filed.
14. **What does analytics record?** The live build runs PostHog with session recording. Terrain asks
    for usage events only, with recording off, or at least the search box and the record masked.
15. **Is anything metered?** No surface counts searches. If a plan is ever capped by searches or
    seats, the engine is where that count lives.
