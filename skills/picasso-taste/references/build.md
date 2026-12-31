# Building a new screen

## Before building

Start from the brief you wrote. Then extract:

1. **What is this?** One sentence.
2. **Who is it for?** Specific person and moment.
3. **What must they know in 5 seconds?**
4. **What should they do?** One primary action.
5. **What is the raw material?** Real text, photos, data, constraints.
6. **What is the one thing to remember?**

State assumptions when the brief is thin.

## Build workflow

### 1. Pick references and snippets
- Search picassoDesign with queries from the brief you wrote. Read `look`, `use`, `avoid`, `fits`, and `verdict` first. Open a reference only when the card still leaves a real question. If search returns nothing, say so. Do not invent a reference.
- Use the selected study or search with `--kind ui`. Read the source before adapting it. The report includes the named verdict from `ui-snippets-index.md`.
- Do not read the catalog or the full snippet index into context.
- Use SVG snippets only when the task needs SVG or motion (see `svg-snippets-index.md`).
- Read `knowledge/` notes when composition, color, space, or interface production is the problem. Search Design for `interface` when a page fails in the browser after it looks styled.
- Do not copy demo styling, logos, or another brand's skin.

### 2. Commit to one strong idea
Pick one dominant direction: structure, type scale, image crop, color system, layout rhythm, or data view. Build around it.

### 3. Set tokens first
Define or confirm:
- type scale and line heights
- spacing scale
- color roles and contrast
- radius rule (square by default)
- motion durations/easing (short, purposeful)
- font files from picassoDesign

### 4. Build
- Compose with Vuetify components.
- Use Phosphor icons.
- Use D3 only where data visualization is needed.
- Keep code readable and componentized.
- No dead code, no unused sections, no placeholder lorem ipsum unless explicitly requested.

## Layout and content rules

- **5-second opening.** The first screen must answer: what is this, who is it for, why it matters, what to do next.
- **One primary action per view.** Secondary actions are quieter.
- **Avoid duplicate sections.** Do not repeat the same message in hero, feature cards, CTA band, and footer. Each section must earn its place.
- **Keep consistency without redundancy.** Reuse tokens/components/patterns, but give each section a distinct job.
- **Full pages/landing pages/portfolios:** include enough distinct sections to make the page useful (often 5 to 8, depending on brief). Do not pad. Count real content sections, not nav/footer/modals.
- **Real content first.** Use the user's real text/data/images. If missing, use honest placeholders labeled as placeholders.
- **No fake proof.** No invented testimonials, logos, stats, reviews, awards, or urgency.
- **Mobile is a real layout.** Not a squashed desktop. Tap targets, type size, header, menu, and footer spacing all get their own pass.
- **The page stops at the footer.** Empty space under the footer, a growing canvas, or a viewport-locked app shell is a production bug.
- **Subpages center their block** in the space under the header, then the footer follows.

## Page-type guidance

- **Software marketing / product page:** show the offer clearly, then prove it with real product UI, workflow, or concrete details. Keep CTA near the value.
- **Portfolio:** show the work first. Make role, outcome, and contact easy to find.
- **Dashboard / app UI:** start inside the task. Put controls near results. Use clear labels, units, empty states, loading states, and errors. Reconcile totals/filters. Use D3 only for real charts.
- **Forms/flows:** keep labels visible, errors specific, and actions clear. Preserve user input on failure.

## Interaction rules

- Make interactions obvious. Hover is not the only affordance.
- Keep native scroll, keyboard, and touch behavior.
- Restore focus after dialogs/menus/actions when appropriate.
- For visual choices, show the actual difference.
- Motion must be short and purposeful. Reduced motion goes straight to the result.
- No scroll-jacking.
- Hit-test the visible rectangle when 3D, overflow, or transforms make element hover miss.
- A hover label stays reachable, then hides on leave and on scroll.
- Pointer-following decoration stays under cards, buttons, and FAQ items.
- A mobile menu locks scroll, keeps the header, traps focus, and closes on Escape.

## Vuetify and code rules

- Centralize theme/defaults in `createVuetify()` (theme roles, defaults, display/breakpoints).
- Prefer Vuetify props/tokens over custom CSS. Avoid `!important`.
- Use `v-defaults-provider` for scoped overrides.
- Buttons: solid primary action, quieter secondary action. No colored outline-only buttons. A filled control may reveal a thin hover ring when the brief asks for one.
- Inputs: one consistent variant/density. Visible labels and clear validation.
- Cards/surfaces: flat or low elevation. Structure comes from spacing and surfaces.
- Radius: square/small by default. Set `rounded: 0` on Vuetify buttons unless the brief needs curves.
- Vuetify application wrappers can lock height and clip overflow. Keep the page taller than the viewport able to show the footer.

## D3 rules

- Use D3 only when the product needs real data visualization.
- Choose the simplest chart that answers the question.
- Label axes/units/legend clearly.
- Keep charts responsive and readable.
- Avoid chartjunk, fake 3D, decorative animation.
