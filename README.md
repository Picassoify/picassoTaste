<p align="center">
  <img src="assets/ip-wordmark.svg" alt="Picasso" width="320">
</p>

# picassoTaste

Skill for agents that need to design and build interfaces with real taste.

```bash
git clone https://github.com/Picassoify/projectPicasso.git
node projectPicasso/bin/picasso.mjs setup
git clone https://github.com/Picassoify/picassoTaste.git
```

Start at [projectPicasso](https://github.com/Picassoify/projectPicasso). Read [skills/picasso-taste/SKILL.md](skills/picasso-taste/SKILL.md) after the clone. Search design before you draw.

Taste decides. [picassoDesign](../picassoDesign) supplies references, snippets, fonts, icons, textures, knowledge, and platform specs. Public CDN: https://picasso-design.nic-58f.workers.dev. Local Design files stay the source of truth.

## Install

`node projectPicasso/bin/picasso.mjs setup` copies this skill into `.cursor/skills`. You can also copy `skills/picasso-taste` yourself, or point the agent at this repo.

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

No glows. No custom page scrollbars. No em dashes in UI copy. No colored outline controls. Square corners by default. Bold is rare. Real accessibility. No fake proof. The page ends at the footer. A fixed header stays visible. Hover chrome leaves when the pointer leaves.

Read [skills/picasso-taste/references/interface-production.md](skills/picasso-taste/references/interface-production.md) before shipping a page.

Default stack unless the user asks otherwise: Vite, Vue 3, Vuetify 3, Phosphor Icons, D3 only for real charts.

<p align="right">
  <img src="https://github.com/Picassoify/.github/blob/main/ip.png?raw=true" alt="Picassoify Mark" width="36" />
</p>
