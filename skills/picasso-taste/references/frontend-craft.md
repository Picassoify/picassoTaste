# Frontend Craft

Concrete rules for making the work feel real. Use judgment. These are defaults, not a prison.

## Hard rules (production)

- No glows. No neon/blur halo effects.
- No custom scrollbars on page scrolling.
- No em dashes in copy. Follow `unslop.md`.
- No colored outline/border-only buttons or labels (no fill or semi-transparent fill).
- Default to square or very small radius. Larger radius only for a deliberate theme (for example Swift/iOS-inspired).
- Bold is rare. Most UI text should be regular or medium.
- Copy is straightforward, professional, and easy to grasp.

## Stack defaults (unless user asks otherwise)

- Vite + Vue 3 (`<script setup>`).
- Vuetify 3 for UI components and theme system.
- Phosphor Icons (`@phosphor-icons/vue`) for icons, tree-shaken imports.
- D3 only when the product needs real data visualization.

## Page and layout

- Make the first screen answer: what is this, who is it for, why should I care, what do I do next.
- One primary action per screen/section. Make it obvious.
- Avoid duplicate sections. Each section needs one job (promise, proof, detail, action).
- Use a consistent spacing scale. If spacing feels random, it is.
- Give text room. Do not cram copy to the edges.
- Prefer a simple grid. Break it once on purpose when it helps.
- Mobile layout is its own layout.
- The page ends at the footer. No empty scroll under it.
- A fixed header stays visible, including while a mobile menu locks scroll. Pad the page by the header height.
- Adjacent sections that should meet need an opaque join.
- Subpages center their block under the header, then the footer follows.
- Read `interface-production.md` when layout, hover, palette, or mobile checks fail.

## Vuetify / component practice

- Use Vuetify components for common UI (buttons, fields, dialogs, menus, tabs, lists, cards, tables).
- Set global defaults in `createVuetify()` (`defaults`, `theme`, `display`) so components stay consistent.
- Prefer theme tokens and component props over custom CSS.
- Avoid one-off CSS fights and `!important`.
- Use `v-defaults-provider` for local scoped defaults.
- Keep elevation low or off by default. Structure comes from layout, spacing, and surfaces.

## Controls

- Primary action: solid/high-emphasis button.
- Secondary action: quieter solid/tonal/neutral button.
- Do not use colored outline-only CTAs. A filled control may show a thin hover ring when the brief asks for one.
- Keep button order as the brief named it, including text then icon.
- Disabled states must look disabled and be inaccessible to action.
- Form fields need visible labels, clear help/error text, and enough hit area.

## Typography

- Pick a type scale and stick to it.
- Use size, spacing, and contrast before weight.
- Body text should be easy to read (roughly 16-18px on web, line-height around 1.5).
- Keep line length comfortable (roughly 45-75 characters for reading).
- Headings should be short and concrete.
- Bold is rare. Do not bold whole blocks.

## Color and contrast

- Start with neutrals and one accent.
- Every extra color needs a job (status, brand, data category).
- Check contrast (WCAG): normal text >= 4.5:1, large text/UI >= 3:1.
- Do not rely on color alone for meaning.
- Start palettes from the subject, brand, or picassoDesign knowledge notes.
- If media drives the palette, remap leftover source hues in the art, including fringe pixels.
- Recheck contrast after every palette step.

## Copy

- Say the real thing.
- Prefer specific labels over generic ones (`Book a workshop`, `Download report`, `View pricing`).
- No hype, no filler, no fake urgency.
- No em dashes. Use a period or a comma. Read `unslop.md` before shipping copy.
- Keep it short. If a sentence can lose words and keep meaning, cut them.

## Motion

- Motion must teach, confirm, or guide. Otherwise remove it.
- Use short durations (roughly 100-300ms for most UI).
- Respect `prefers-reduced-motion`.
- Do not animate layout in ways that cause jitter.
- No bounce/glow spectacle as default.
- Hide hover labels on leave and on scroll. Keep the path to the label inside the hover zone.
- Hit-test the visible rectangle when transforms make element hover miss.

## Icons

- Use Phosphor Icons (`@phosphor-icons/vue`) unless the project/user asks otherwise.
- Import only used icons.
- Keep size/weight consistent.
- Pair important icons with text labels.

## Data visualization (D3)

- Use D3 only for real data needs.
- Choose the simplest chart that answers the question.
- Label clearly (axes, units, legend where needed).
- Keep colors accessible and limited.
- Avoid chartjunk, fake 3D, decorative animation.

## Images and media

- Real images beat stock. Real product shots beat mockup theater.
- Crop with intent.
- Do not use images that fight text contrast.
- Give media explicit dimensions to avoid layout shift.

## Accessibility

- Semantic HTML first.
- Visible keyboard focus.
- Labels for inputs.
- No nested interactive controls.
- Touch targets at least ~44x44px.
- Test with long text, empty states, and mobile widths.
- Mobile menus lock scroll, keep the header, trap focus, and close on Escape.

## Performance

- Keep assets light.
- Avoid heavy animation libraries unless needed.
- Lazy-load non-critical media.
- Do not ship unused icon/component imports.
