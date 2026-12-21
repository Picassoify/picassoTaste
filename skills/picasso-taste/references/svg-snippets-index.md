# SVG snippets index

Source: picassoDesign `svgSnippets/svg/`.

```bash
node <design-root>/scripts/design.mjs search "svg" --kind svg --limit 8
```

Use these as technique studies. Product UI still prefers real text, short motion, and a reduced-motion fallback.

| Snippet | Verdict | Notes |
|---|---|---|
| `svg-animated-icons` | ADAPT | Useful icon motion if it stays short and readable. |
| `svg-wave-animation` | ADAPT | Only when a wave belongs to the theme. |
| `back2school-svg-animation-w-anime-js` | STUDY | Seasonal SVG motion. Use only if the brief is seasonal. |
| `shapes` | STUDY | Shape construction reference. |
| `repeater` | STUDY | SVG repeat technique. |
| `city-illustration` | STUDY | Illustration craft, not a UI component. |
| `i-design-with-code` | STUDY | Code-drawn illustration. |
| `morphing-shape-with-spinning-color-stroke-svg-canvas` | STUDY | Morph technique. Avoid decorative spin in product UI. |
| `svg-menu-toggle` lives in UI snippets | USE | Prefer the UI snippet for menu toggles. |
| `pure-svg-loader-animation` lives in UI snippets | ADAPT | Keep loaders plain. |
| `bodymovin-editable-text-demo` | STUDY | Lottie/Bodymovin workflow. |
| `movin-bodymovin` | STUDY | Same family. |
| `an-svg-animation-with-audio-layers-exported-with-bodymovin-for-lottie` | STUDY | Audio-linked motion. Rare in product UI. |
| `interactive-rive-animation` | STUDY | Rive interaction. Use only if the project already uses Rive. |
| `a-generative-svg-poster-with-a-turbulence-filter` | REJECT (prod UI) | Generative poster art. |
| `text-masking-and-feturbulencenot-for-production` | REJECT | Name is the warning. Not for production. |
| `generative-svg-animation-w-gsap-and-react` | STUDY | GSAP/React motion study. Default stack is Vue. |
| `text-intro-animation` | STUDY | Intro motion. Easy to overdo. |
| `shattering-text-animation` | REJECT (default) | Spectacle. |
| `bacon-pancakes` | REJECT (prod UI) | Demo animation. |
| `a-christmas-loop-in-svg` | STUDY | Seasonal loop only if the brief is seasonal. |
| `to-loop-a-loop` | STUDY | Loop timing. |
| `customizable-walk-cycle-with-duik-basel` | STUDY | Character motion. |
| `adventure-interactive-time-in-2-75d` | REJECT (default) | Heavy interactive scene. |
| `canvas-worker-test` | STUDY | Canvas worker technique. |
| `channel-surfing-by-markus-magnusson-in-svg` | STUDY | Illustration/motion. |
| `markus-magnusson-s-halloween-smashdown` | STUDY | Illustration/motion. |
| `al-boardman-s-speak-up` | STUDY | Illustration/motion. |
| `al-boardman-s-the-machine` | STUDY | Illustration/motion. |
| `articulation-pieces-by-al-boardman` | STUDY | Illustration/motion. |
| `matthew-jedrzejewski-s-pigeon-pigeoff` | STUDY | Illustration/motion. |
| `animography-s-mobilo-text-editor-in-svg` | STUDY | SVG text editor demo. |
| `ouroborosvg` | STUDY | Generative SVG. |
| `murally` | STUDY | Illustration. |

If a snippet is not listed, inspect `dist/index.html` and apply the Taste hard rules before using any of it.
