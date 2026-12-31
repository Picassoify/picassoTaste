---
name: picasso-design
description: >-
  Find and retrieve shared Picasso design assets from picassoDesign.
  Use when an agent needs UI references, snippets, fonts, icons, textures,
  design knowledge, or sound effects, or when the user mentions
  picassoDesign, design library, inspiration, or asset lookup.
  UI and SVG search returns sources. Read those files and reuse the mechanism.
---

# Picasso Design

From the workspace, clone [projectPicasso](https://github.com/Picassoify/projectPicasso) once with `git clone https://github.com/Picassoify/projectPicasso.git`, then run `node projectPicasso setup`. This file is the layer guide once `picassoDesign` is on disk. `node projectPicasso search` uses the CDN when it is not.

Use this skill to find resources. Use picassoTaste to decide how a page should look and how to build it.

## Resolve

```bash
node scripts/design.mjs doctor
node scripts/design.mjs root
```

If that fails, set `PICASSO_DESIGN` to the `picassoDesign` folder.

## Search, then open a few files

```bash
node scripts/design.mjs index
node scripts/design.mjs search "saas hero" --kind inspiration --limit 6
node scripts/design.mjs search "toggle" --kind ui --limit 6
node scripts/design.mjs search "whoosh" --kind sfx --limit 6
node scripts/design.mjs search "interface footer hover" --kind knowledge --limit 4
node scripts/design.mjs search "copy AI vocabulary" --kind knowledge --limit 4
node scripts/design.mjs font manrope
node scripts/design.mjs search "arrow" --kind icon --limit 2
node scripts/design.mjs search "grain" --kind texture --limit 2
```

Use `node projectPicasso search "food hero" --receipt` from the workspace to see the next path and its token estimate. For video, read notes before the sheet. Read `look`, `use`, `avoid`, `fits`, and `verdict` first. Skip a result when `avoid` or `verdict` already rules it out for this project. Open a file only when the card still leaves a real question. For UI and SVG, read every path in `sources` after the card says the mechanism can be reused. Run `node scripts/design.mjs reuse <id>` when you need excerpts. You choose the search queries from the brief you wrote. If `count` is 0, say so and search a neighboring kind. Do not invent a reference. Do not read the entire catalog into context.

For interfaces, `node projectPicasso study "food hero" --ui "mobile menu" --limit 1` combines this search with Taste decisions. Use the selected source lines as starting points. Search exposes distinct local source files and real font files. A zero count means the search missed.

## Choose an asset

- For type, open a returned font file and its license. Verify that the browser or compositor uses the selected weight at the smallest target size.
- For icons, search the action and compare the SVG with nearby strokes at actual size. Use a text label when its meaning depends on context.
- For texture, inspect a single tile and compare a crop with and without it. Keep the treatment only when small text remains readable.
- For sound, audition the short list. Use `design:<full asset ID>` in Video effect cues. Keep the shared recording here.

## Retrieve

```bash
node scripts/design.mjs get inspiration/ui/food/farmish/farmish.webp
```

Read local Design assets in place. Keep generated work in the target project's scratch folder. Never mirror library assets into sibling layers.

## Read next

- Library map: `README.md`
- Knowledge notes: `knowledge/README.md`
- Copy rules: `knowledge/copy.md`
- For platform sizes use `node projectPicasso spec play` from Taste.
