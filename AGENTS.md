# picassoTaste

From the workspace, clone [projectPicasso](https://github.com/Picassoify/projectPicasso) once with `git clone https://github.com/Picassoify/projectPicasso.git`, then run `node projectPicasso setup`.

Taste maintains all four layer guides under `skills/`. Platform JSON and the export presets live in `skills/picasso-taste/specs/`. Update the generated GitHub distribution with `node ../projectPicasso/scripts/skills.mjs --write`. Use `node src/cli.mjs spec og` for a size lookup. For interface work follow the checks below.

1. Run `node src/cli.mjs doctor`.
2. Read `skills/picasso-taste/SKILL.md`.
3. Search Design. Open 2 or 3 files.
4. Apply the hard rules before shipping.
5. Read `skills/picasso-taste/references/interface-production.md` before the browser check.

Do not copy snippet skins. Do not invent proof. Do not hardcode a machine path.
