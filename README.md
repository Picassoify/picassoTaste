# picassoTaste

Skill for agents that need to design and build interfaces with real taste.

Taste decides. [picassoDesign](../picassoDesign) supplies references, snippets, fonts, icons, textures, knowledge, and platform specs. Public CDN: https://picasso-design.nic-58f.workers.dev. Local Design files stay the source of truth.

## Install

Copy `skills/picasso-taste` into the agent skills folder, or point the agent at this repo.

Keep `picassoDesign` available as a sibling folder, or set:

```bash
PICASSO_DESIGN=/path/to/picassoDesign
```

## Use

1. Read `skills/picasso-taste/SKILL.md`
2. Check the library: `node src/cli.mjs doctor`
3. Search Design, open 2 or 3 references, then build

```bash
node src/cli.mjs search "food hero" --kind inspiration --limit 6
node src/cli.mjs search "toggle" --kind ui --limit 6
node src/cli.mjs search "saas hero" --kind inspiration --limit 6
```

## Hard rules

No glows. No custom page scrollbars. No em dashes in UI copy. No colored outline controls. Square corners by default. Bold is rare. Real accessibility. No fake proof.

Default stack unless the user asks otherwise: Vite, Vue 3, Vuetify 3, Phosphor Icons, D3 only for real charts.
