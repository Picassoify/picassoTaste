# Stack Knowledge (default)

Use this when the user does not specify a stack. If the project already has a stack, follow it.

## Default

- Vite + Vue 3 + TypeScript (when practical)
- Vuetify 3
- Phosphor Icons (`@phosphor-icons/vue`)
- D3 (only when data visualization is needed)

## Vue 3 / Vite

- Use Composition API with `<script setup>`.
- Keep components small and named by job.
- Props down, events up. Avoid prop drilling pain by using composables where appropriate.
- Use Vue reactivity for state; do not let D3 own app state.
- Keep styles scoped. Use theme tokens/CSS vars for shared values.

## Vuetify 3

Official direction: configure Vuetify through `createVuetify()` and centralize theme/defaults.

- **Plugin setup:** register Vuetify in `src/plugins/vuetify.*` and install in app.
- **Treeshaking:** use `vite-plugin-vuetify` / auto-import.
- **Theme:** define semantic roles (`primary`, `secondary`, `background`, `surface`, etc.). Keep palette small.
- **Defaults:** set component defaults once (buttons, cards, inputs, lists) so UI is consistent.
- **Scoped defaults:** use `v-defaults-provider` for local areas.
- **Blueprints:** consider built-in blueprints when appropriate (e.g. MD3) but override to match project taste and hard rules.
- **SASS/variables:** use Vuetify settings/SASS variables only when needed for system-level changes.

Practical defaults:
- `VBtn`: solid primary action; no colored outline-only buttons. Set consistent height/density. Default `rounded: 0` and `elevation: 0`.
- `.v-application` and `.v-application__wrap` can lock the page to the viewport and hide the footer. Use overflow visible and height auto when the page is taller than the screen.
- A fixed header needs page padding equal to the header height. Keep the header fixed while a mobile menu locks scroll.
- `VTextField`/`VTextarea`/`VSelect`: one variant across the app, clear labels, comfortable density.
- `VCard`: low elevation or flat; use spacing and surface contrast.
- `VDialog`/menus: clear focus management and escape/close behavior (Vuetify handles most).

Avoid:
- Fighting Vuetify with `!important`.
- Mixing multiple UI frameworks unless required.
- Per-screen random component variants.

## Phosphor Icons

- Package: `@phosphor-icons/vue`
- Import per icon (tree-shake): `import { PhHouse, PhMagnifyingGlass } from "@phosphor-icons/vue"`
- Do not global-install the full set unless there is a strong reason.
- Use Vue `provide` for shared defaults (`size`, `weight`, `color`, `mirrored`) where helpful.
- Keep weight consistent (`regular` default). Use other weights intentionally.
- Icons support text; important actions still need labels.

## D3

- Use D3 only for real data visualization.
- Vue owns the DOM container/lifecycle; D3 computes scales/layouts and renders/updates.
- Prefer simple charts (bar/line/area) over exotic visuals.
- Make responsive (SVG viewBox or resize observer).
- Make readable: labels, units, ticks, legend only when needed.
- Keep motion subtle and reduced-motion aware.

## Production rules that override trends

- No glows.
- No custom page scrollbars.
- No em dashes in copy. Follow `unslop.md`.
- No colored outline-only controls. A filled control may reveal a thin hover ring when the brief asks.
- Page ends at the footer. Full-page canvases measure the footer bottom.
- Square/default corners unless theme truly calls for radius.
- Bold is rare.
- No duplicate sections.

## Useful doc entry points

- Vue: https://vuejs.org/guide/
- Vite: https://vite.dev/guide/
- Vuetify: https://vuetifyjs.com/
- Vuetify theme: https://vuetifyjs.com/en/features/theme/
- Vuetify defaults/blueprints: https://vuetifyjs.com/en/features/global-configuration/
- Phosphor Vue: https://github.com/phosphor-icons/vue
- D3: https://d3js.org/getting-started
