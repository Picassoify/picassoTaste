# Inspiration library

picassoDesign holds the visual references. Resolve the library first:

```bash
node src/cli.mjs resolve
```

Then search. Do not browse the whole folder into context.

```bash
node <design-root>/scripts/design.mjs search "saas hero" --kind inspiration --limit 6
```

Study structure and taste. Steal the bones, not the skin.

## Map

| Path | What it is |
|---|---|
| `inspiration/ui/saas/` | Clean SaaS and product marketing |
| `inspiration/ui/modern/` | About, CTA, footer, plans, cards, FAQ, minimal layouts |
| `inspiration/ui/food/` | Farm, restaurant, hospitality. Site captures live in `benusf.com/` and `sepiachicago.com/` |
| `inspiration/ui/corporate/cars.com/` | Marketplace browse, filters, vehicle tiles |
| `inspiration/ui/playful/sega/` | Entertainment hero and sale energy |
| `inspiration/uiBlocks/` | Isolated blocks and assembled examples |
| `inspiration/uiScreenshots/` | Grain backgrounds, tiles, grain UI |
| `inspiration/ip/` | Icon mark craft. Do not copy the marks |
| `inspiration/wordmark/` | Wordmark craft |
| `inspiration/ip+wordmark/` | Lockup spacing |
| `inspiration/og/` | Open Graph layout previews |

Site screenshots are ordered `01.png`, `02.png`, and so on.

## Protocol

1. Search with `--kind inspiration`. Read `look`, `use`, `avoid`, and `fits` first. Open the image only when the card still leaves a real question.
2. Pick 2 or 3 refs from the closest category. Prefer different families, not six frames of one site.
3. Extract structure, not style: layout, type hierarchy, spacing, color roles, image crop, CTA placement, mobile behavior.
4. Write 5 bullets: what to steal, what to reject.
5. Translate to the subject. If it still looks like the reference, you copied the skin.
6. If search returns 0, say so. Do not invent a dashboard, hero, or menu that is not in the library.

## Category playbooks

### Clean SaaS (`ui/saas/`)
Steal: clear hero promise, disciplined type scale, strong CTA contrast, calm spacing, product proof near the claim.
Reject: generic purple gradient, fake dashboards, empty platform copy. Some refs include glow or gradient decoration. Do not carry that into production.

### Modern sections (`ui/modern/`)
Steal: grid discipline, whitespace, restrained palette, obvious hierarchy.
Reject: lifeless gray-on-gray, identical cards.

### Food and hospitality (`ui/food/`)
Steal: appetite, texture, bold photography crops, strong color identity, human copy, prices and offers placed clearly.
Reject: stock restaurant templates, overlays that kill food photos.

### Corporate / marketplace (`ui/corporate/`)
Steal: browse structure, filter chips with a filled selected state, photo then name then action.
Reject: cluttered marketplace chrome copied wholesale.

### Playful (`ui/playful/`)
Steal: personality, motion cues, bold type and color confidence.
Reject: chaos without hierarchy. SEGA uses angled outline CTAs. Rebuild actions as solid controls.

### Blocks (`uiBlocks/`)
Steal spacing, alignment, component rhythm, content density.
Solve one section at a time.

### Grain (`uiScreenshots/`)
Use sparingly for warmth or material. Keep text contrast compliant.

### Identity (`ip/`, `wordmark/`, `ip+wordmark/`)
Steal optical balance, silhouette, icon-to-wordmark spacing, one-color discipline, small-size legibility.
Do not copy marks.

## Record the choice

Write the 2 or 3 paths that informed the decision. That keeps the library usable instead of decorative.
