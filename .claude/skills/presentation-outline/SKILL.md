---
name: presentation-outline
description: Outline a TIS Terrain deck (the family, or one product) — sections, slide types and the narrative arc, before any slide copy is written. Use when starting a deck or asking "outline a presentation about…", "structure a deck for…", "what slides should this have". Outputs a markdown outline ready for presentation-content.
---

# /presentation-outline

The structure of a deck, settled before a word of slide copy. **What a slide may claim is not this
skill's call**: `family/architecture.md` decides it, `sales/answers.md` holds the deck line for each
claim, and `/tis-copy` checks it. The look is `brand/identity.md`, and the UC Berkeley deck
(artifact `8rXrQUU8vJaVWdPogQhmg6`) is the model.

## Principles

- **Slides start a conversation, they are not a script.** Each slide prompts what the speaker says.
- **One point per slide.** A slide carrying two is two slides or a cut.
- **Fewer slides, more weight.** The section that matters gets the room.
- **The audience always knows where they are**, from the section label and the dividers — never from
  colour. **Terrain has no hue**; a section never gets one. Products are told apart by their tiles
  (TS, TL, TG, TR, TP), never by colour.

## The arc

Adapt it; don't pad it. The family deck, as the UC Berkeley deck runs it:

```
1. Opening      Every patent question starts in one place. The five tiles.
2. The gaps     search · value · use: three gaps, so a family of five products
3. The family   five products, one backbone (Innovue's data, IPTECH)
4. Search       trusted or easy, rarely both · what it does · what it does today ·
                tested against the examiner's citations · worked cases
5. The other four   Licensing · Grading · Reports (and IPTECH) · Portfolio,
                one slide each, the product's tile lit in the head
6. Foundation   Innovue: the brand is TIS Terrain, the engine is Innovue
7. The ask      three concrete ways to work together, one outcome each
8. Close        thank you · try Search live · contact
```

Sections expand or contract. **A Search-only deck** expands 4 and cuts 5; for a practitioner
room, 4 is a live run from `sales/answers.md` Part 6 (claim 1, a cutoff, the ranked list). **A
single-product deck** for one of the other four opens on its gap, then its product slide, then
the family slide as context.

## Slide types

| Type | When | Example |
| --- | --- | --- |
| **Statement** | Land one point | "Generative AI writes. We retrieve, and show our sources." |
| **Big statement** | One idea, maximum weight | "Five products, one backbone." |
| **Question** | Create tension | "What's already filed near your idea?" |
| **Section divider** | Signal a shift | "How it works" |
| **Product** | Show the thing | The product head strip and its tile; a capture of the live site |
| **Data** | A figure, with its scope on the slide | Only figures marked ✅ in `sales/answers.md` |
| **Framework** | A comparison or a flow | Your idea → Search → Find similar → Export |
| **Quote** | Borrowed authority, attributed | A named public source, never an invented testimonial |
| **Next step** | Drive the ask | "Run it on one idea" |

**No recap slide that concludes.** A data slide prints its figure with its scope and source on the
slide.

## Output

```markdown
# [Deck title]
[One line: audience, setting, length]

## 1. [Section]
### Slide 1 · [purpose]
- **Type:** Statement
- **Headline:** [the line]
- **Supporting:** [one line, or none]
- **Basis:** [architecture § / answers entry] · [✅ 🔒 ⛔]
```

**Every slide carries its basis and mark.** A 🔒 slide is built as a visibly marked placeholder. A ✅
slide citing Innovue's roadshow figures says they are Innovue's and carries their scope. Either way,
the user is reminded to confirm with Innovue before the deck leaves.

## Workflow

1. **Ask** the audience, the setting (live, sent, recorded) and the length.
2. **Name the three things that must land.**
3. **Map the arc** against the one above.
4. **Draft the outline** in the format above.
5. **Cut** every slide that doesn't earn its place.
