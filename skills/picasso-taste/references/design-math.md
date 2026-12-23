# Design Math (the floor, not the ceiling)

Math gives you consistency and legibility. Taste decides when to break it. Learn the numbers so your breaks are deliberate.

## 1. Typography scale

Pick a base size and a ratio. Build the scale with:

```text
size(step) = base * ratio^step
```

Common ratios:

| Ratio | Name | Feel | Good for |
|---:|---|---|---|
| 1.067 | Minor second | very subtle | dense UI, data apps |
| 1.125 | Major second | subtle | product UI, dashboards |
| 1.200 | Minor third | balanced | general web/UI |
| 1.250 | Major third | clear hierarchy | marketing + product |
| 1.333 | Perfect fourth | strong | editorial/landing |
| 1.414 | Augmented fourth | dramatic | posters/hero moments |
| 1.500 | Perfect fifth | very dramatic | big display type |
| 1.618 | Golden ratio | high contrast | sparing display use |

Example (base 16px, ratio 1.25, rounded):
- -2: 10px (caption, use sparingly)
- -1: 13px (small/label)
-  0: 16px (body)
-  1: 20px (lead/h6)
-  2: 25px (h4)
-  3: 31px (h3)
-  4: 39px (h2)
-  5: 49px (h1/display)

Practical rules:
- Body: 16-18px web default. Do not go below 14px for reading text.
- Line height: about 1.5 for body (1.4-1.7 depending on font/measure), about 1.1-1.25 for headings.
- Line length: 45-75 characters (`ch`) for comfortable reading.
- Limit to 3-4 text levels per screen.
- Type on a physical surface follows that surface. Measure line pitch and tilt, then scale with the surface. Static pixels drift when the paper resizes.

## 2. Spacing scale

Use a consistent base unit (4px or 8px). Prefer a small set of tokens.

4px base:
```text
4  8  12  16  24  32  48  64  96  128
```

Usage heuristic:
- 4px: icon gaps, tight internal padding
- 8px: related items, small controls
- 16px: default component padding
- 24px: card/section internal spacing
- 32-48px: between groups
- 64-96px: between major sections

Rule: spacing should communicate relationship. Tight = related. Loose = separate. Random values = visual noise.

## 3. Layout grid

Common web grid:
- Desktop: 12 columns, 24-32px gutter, 64-96px margins, max content width 1040-1280px.
- Tablet: 6-8 columns, 24px gutter.
- Mobile: 4 columns, 16-20px gutter, 16-24px margins.

The grid is a tool, not a prison. Break it intentionally for emphasis, then return.

## 4. Contrast and accessibility (WCAG)

Relative luminance (sRGB): linearize channels, then
```text
L = 0.2126*R + 0.7152*G + 0.0722*B
```
Contrast ratio:
```text
ratio = (L1 + 0.05) / (L2 + 0.05)   where L1 is lighter
```

Targets:
- Normal text: >= 4.5:1 (AA)
- Large text (>= 24px normal or >= 18.7px bold): >= 3:1
- UI components/graphics: >= 3:1
- AAA normal text: >= 7:1 (nice when possible)

Do not eyeball contrast. Check it.

## 5. Color

Use HSL for quick tuning, but prefer perceptual spaces (CIELAB / LCh) for decisions when precision matters.

Practical palette structure:
- 1 background/surface family
- 1 primary text/ink
- 1 accent/action color
- 1-2 support colors max
- semantic states (success/warn/error) only when needed

60/30/10 is a rough heuristic (dominant/secondary/accent), not a law.

## 6. Motion

Durations:
- 100-150ms: micro feedback (hover, press, toggle)
- 180-300ms: UI state changes (menus, tabs, accordions)
- 300-500ms: content transitions / reveals
- 500-800ms: large spatial moves (rare)

Easing:
- ease-out: entering/responding
- ease-in: exiting
- ease-in-out: on-screen repositioning
- linear: opacity/color only, or continuous loops (rare)

Distance matters: a 4px nudge can be 120ms; a 400px slide should not be 120ms.

Always respect `prefers-reduced-motion`: reduce to instant/opacity or no motion.

## 7. Touch and interaction

- Minimum tap target: 44x44px.
- Spacing between targets: enough to prevent mis-taps (8px+ helps).
- Hover is not the only affordance. Focus must be visible.

## 8. Quick build checks (no scoring theater)

Before finishing, confirm:
- 5-second clarity: what it is, who it is for, what to do next.
- Hierarchy: one clear focal point and obvious primary action.
- Type/spacing: uses a scale, not random values.
- Contrast: text/UI passes WCAG targets.
- Content: real, specific, no fake proof, no em dashes. Copy follows `unslop.md`.
- Controls: solid clear states, no colored outline-only controls, no glow.
- Layout: no duplicate sections; each section has one job.
- Motion: purposeful, short, reduced-motion safe.
- Mobile: usable and readable.
- Rules: no custom page scrollbar, square/default radius unless theme earns it, bold rare.
