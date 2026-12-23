# UI Snippets Index

Do not read this whole file into context. Search Design with `--kind ui`, open the named snippet's `sources`, then read only that snippet's row here.

Source: picassoDesign `uiSnippets/ui/`. Resolve the library with `node src/cli.mjs resolve`, then search:

```bash
node <design-root>/scripts/design.mjs search "tabs" --kind ui --limit 8
```

Each snippet is a human-made CodePen-style study (`dist/` + `src/` + README/license). Reuse the mechanism 1-1 when it already meets the hard rules. Otherwise keep the structure and interaction, then rebuild with project tokens. Do **not** copy demo chrome, glow, or another brand's skin.

## Hard-rule filter (apply before reusing any snippet)

Reject or strip any snippet that uses:
- Glows / glow-like blur effects (`box-shadow` glow, `drop-shadow` glow, neon blur, glow names). **Glows are banned.**
- Custom page scrollbars (`::-webkit-scrollbar` styling on page/body scrolling). **Never use custom scrollbars on page scrolling.**
- Colored outlines on buttons/labels (outline/border-only colored control with no fill or semi-transparent fill). **Never use these.**
- Heavy rounded-everything defaults. Square edges are fine. Rounded corners only when the theme truly calls for it (e.g. a deliberate iOS/Swift-inspired surface).
- Em dashes in copy. Use commas, periods, colons, or short sentences.
- Overuse of bold. Bold is rare and only when the theme calls for it.
- Decorative motion/noise/texture that hides content or hurts readability.

When adapting a snippet: keep the structure and interaction, replace the visual language with the project's tokens and the picassoTaste rules.

## How to use a snippet

1. Pick the closest pattern (1 snippet, not 10).
2. Read `dist/index.html` + `dist/style.css` (+ JS if needed) for the mechanism.
3. Extract the **pattern** (markup structure, state handling, accessibility hook, layout trick).
4. Rebuild with project tokens, real copy, and production rules.
5. Delete demo cruft (CodePen imports, random fonts, novelty colors, "Untitled", fake labels).

## Category map (all 100)

### A. Forms, inputs, toggles (high value)

| Snippet | Pattern to steal | Verdict | Adaptation notes |
|---|---|---|---|
| `auto-resizing-text-input-with-form-sizing-content-chrome-120` | `form-sizing: content` for auto-growing inputs | ADAPT | Useful modern CSS. Strip demo shadow/scrollbar styling; keep clean focus state (no colored glow outline). |
| `cross-browser-liquid-toggle-drag-tap` | Toggle with drag + tap behavior | STUDY-ONLY | "Liquid/glass" look and shadows conflict with rules. Steal interaction logic only if needed; rebuild visuals plain. |
| `dynamic-toggle-with-type-radio-has` | CSS-only toggle using radio + `:has()` | USE | Strong no-JS pattern. Replace colors/radius/shadow with project tokens; ensure clear focus/checked states without glow. |
| `enable-disable-toggle` | Simple enable/disable toggle state | USE | Good small control pattern. Rebuild visuals to be plain and accessible. |
| `impossible-checkbox-v2` | Playful checkbox interaction | REJECT (prod UI) / STUDY | Novelty demo. Only useful as motion/state reference for a playful campaign, never default product UI. |
| `ios-alarm-barrel-time-input` | Barrel/scroll time input concept | ADAPT (iOS theme only) | Only for a genuinely iOS/Swift-inspired UI. Rounded surfaces allowed there; no glow, no fake chrome. |
| `pure-css-radio-button-tiles` | Selectable tile group using radio inputs | ADAPT | Good structure. Remove colored outline/border-only look, remove heavy uppercase/bold treatment, remove rounded colored tiles; use solid/neutral selected state. |
| `quantity-picker-w-type-number` | Number input with increment/decrement controls | USE | Practical commerce/control pattern. Keep semantics (`input type=number`), clear labels, keyboard support; no decorative styling. |

### B. Navigation, tabs, menus, disclosure (high value)

| Snippet | Pattern to steal | Verdict | Adaptation notes |
|---|---|---|---|
| `folder-tabs-in-plain-css` | Tabs that visually connect to panel with corner geometry | ADAPT | Clever structure. Uses rounded corners; acceptable only when theme fits. Can be squared off for default. Keep focus-visible but not glow-colored. |
| `tab-bar-navigation` | Bottom/tab bar nav pattern | ADAPT | Useful mobile nav reference. Strip shadows/glow; use clear active state (solid indicator), square or theme-appropriate radius. |
| `mobile-menu-icon-animations` | Hamburger/menu icon state transitions | ADAPT | Use only one clear animation. Keep duration short and reduced-motion safe. |
| `mobile-navigation-concept` | Mobile nav layout concept | ADAPT | Steal layout/state pattern, not visual treatment. |
| `svg-menu-toggle-button-with-linear-stroke-box-and-individual-transform-properties` | SVG icon toggle with clean transform primitives | USE | Good modern CSS/SVG technique. Keep it minimal. |
| `anchor-positioning-hover-cards` | Anchor positioning for hover/follow UI | STUDY | Modern CSS; browser support check needed. No glow/flashy hover. |
| `animated-hover-disclosures` | Hover/focus disclosure reveal | ADAPT | Good progressive disclosure pattern. Must work on focus/click too, not hover only. |
| `dynamic-anchor-links-anchor-mix-blend-mode` | Anchor links with active tracking | ADAPT | Useful for docs/long pages. `mix-blend-mode` can create contrast issues; verify readability. |
| `exclusive-morphing-disclosure-w-details` | Exclusive accordion using `<details>` | USE | Excellent semantic pattern. Native accessibility baseline; style plainly. |
| `css-sticky-progressive-blur-on-scroll` | Sticky/blur-on-scroll effect | REJECT (default) | Blur/glow-like visual treatment. If a blur is ever needed, it must not read as glow and must keep text readable. |

### C. Buttons and action controls (use with care)

| Snippet | Pattern to steal | Verdict | Adaptation notes |
|---|---|---|---|
| `buttons` | Basic button set | ADAPT | Inspect and normalize. No colored outline buttons, no glow, no bold-heavy labels. |
| `booking-button-w-mask-image-and-container-queries` | Button with state/shape mask | ADAPT | Interesting technique; remove shadow/glow and keep state clear. |
| `configurable-add-to-cart` | Add-to-cart state flow | ADAPT | Useful commerce interaction pattern. Strip decorative effects. |
| `add-to-cart-rainbow-border` | Add-to-cart with animated border | REJECT | Rainbow/animated border is decorative noise and risks colored-outline look. |
| `rainbow-button-longer-hue-animation-composition` | Animated hue button | REJECT | Decorative effect. Not production-safe by default. |
| `glowy-border-shimmer-button-w-container-queries` | Shimmer/glow border button | REJECT | **Glow banned.** Do not use. |
| `noise-webgl-button-for-web` | WebGL noise button | REJECT | Decorative, heavy, glow/noise effect. |
| `make-it-pop` | Pop animation button | REJECT (default) | Novelty motion. Only study timing if ever needed. |

### D. Cards, layout, marketing sections (medium value)

| Snippet | Pattern to steal | Verdict | Adaptation notes |
|---|---|---|---|
| `product-spotlight-cards` | Product card spotlight layout | ADAPT | Steal layout hierarchy. Remove glow/spotlight/shadow effects. |
| `flip-flap-cards` | Card flip interaction | ADAPT | Use only when flip aids understanding. Provide reduced-motion fallback and clear front/back state. |
| `bricks-iohomepage` | Landing page structure | STUDY | Reference for section rhythm. Rebuild from scratch with project content/tokens. |
| `stripe-landing-page-with-css-grid` | Grid-based landing composition | STUDY | Good layout reference. Do not copy Stripe skin. |
| `stripe-s-testimonial-widget-in-tailwind-css` | Testimonial/widget layout | ADAPT | Useful structure. Real quotes only, no fake avatars/stats, no colored outline controls. |
| `react-dailyui003landing-page` | Landing page composition | STUDY | Structure only; likely generic/demo styling. |
| `travel` | Travel/hero layout | STUDY | Layout/image composition reference only. |
| `resizable-slide-panels` | Resizable panels | ADAPT | Useful app UI pattern. Keep handles accessible and visible without glow. |
| `sticky-window-scroller-w-3d-view` | Sticky scroll 3D scene | REJECT (default) | Heavy effect; likely shadow/3D gimmick. Use only if product truly needs it. |
| `scroll-driven-layouts-w-shape-outside` | `shape-outside` scroll-driven layout | STUDY | Interesting editorial technique. Check readability/performance. |
| `progressive-scroll-tricks` | Scroll-driven effects collection | STUDY | Mine techniques selectively. No scroll-jacking, no custom page scrollbar. |

### E. Loaders and feedback (medium value)

| Snippet | Pattern to steal | Verdict | Adaptation notes |
|---|---|---|---|
| `css-loaders` | Simple CSS loading indicators | ADAPT | Use one plain loader. No glow, no rainbow, no oversized spectacle. Respect reduced motion. |
| `masked-svg-loader-w-css` | SVG mask loader | ADAPT | Useful if brand-appropriate. Keep simple. |
| `pure-svg-loader-animation` | SVG loading animation | ADAPT | Same as above. |

### F. Visual effects / decorative demos (mostly reject)

| Snippet | Pattern to steal | Verdict | Adaptation notes |
|---|---|---|---|
| `css-doodlestarlight` | Decorative starfield | REJECT | Decorative noise. |
| `glitter-mix` | Glitter effect | REJECT | **Glitter/glow-adjacent decorative effect banned.** |
| `glitter-thumb` | Glitter thumbnail effect | REJECT | Same. |
| `masked-glitter-icons-w-canvas` | Canvas glitter icons | REJECT | Same. |
| `sunrise-to-starry-night` | Scene animation | REJECT (prod UI) | Demo art. Also contains custom scrollbar/text-shadow in source. |
| `webkit-animated-text-shadow-pattern` | Animated text shadow | REJECT | Text-shadow effect is glow/decoration. |
| `css-sticky-progressive-blur-on-scroll` | Progressive blur | REJECT (default) | Blur effect; not a default UI pattern. |
| `liquid-glass-scroll-drag-configure-chromium` | Liquid glass UI | REJECT | Glow/glass/blur aesthetic conflicts with rules. |
| `noise-webgl-button-for-web` | WebGL noise | REJECT | Heavy decorative effect. |
| `melancholy` | Mood/visual demo | REJECT (prod UI) | Art demo, not product pattern. |
| `mi-fa-cacare-un-attimo-code-moonymel` | Visual demo | REJECT (prod UI) | Art/demo. |
| `don-t-touch` | Novelty interaction | REJECT (prod UI) | Novelty demo. |
| `pen-export-MWRegye` | Unlabeled export | STUDY | Inspect before use; name is not descriptive. |

### G. Motion / scroll / media techniques (selective)

| Snippet | Pattern to steal | Verdict | Adaptation notes |
|---|---|---|---|
| `css-scroll-driven-knockout-text` | Scroll-driven text reveal | STUDY | Powerful but easy to overdo. Use only when content benefits; keep readable and reduced-motion safe. |
| `css-crossfade-carousel-w-scrollchrome` | CSS scroll carousel/crossfade | ADAPT | Useful if native-feeling. No custom scrollbar, no scroll-jacking. |
| `configurable-scroll-driven-sine-wave` | Scroll-driven motion math | STUDY | Good for understanding motion. Rarely needed in product UI. |
| `section-color-crossfade-with-opacity-sda` | Section color transitions | ADAPT | Subtle only. Ensure contrast remains valid in every state. |
| `you-can-scroll` | Scroll hint/cue | ADAPT | If used, keep it plain and obvious; remove decorative styling. |
| `waapi-looping` | WAAPI looping animation | STUDY | Use only for meaningful motion; respect reduced motion. |
| `swatch-hover-w-css-gsap` | Swatch hover interaction | ADAPT | Good for color/product pickers. Hover must not be only affordance; no glow. |
| `responsive-youtube-video-background` | Background video handling | ADAPT | Ensure performance, pause controls, no text-contrast loss, no autoplay-with-sound mistakes. |
| `infinite-css-logo-marquee` | Logo marquee | ADAPT | Only with real logos, pause on hover/focus, reduced-motion fallback. Do not use as fake trust. |

### H. Small UI utilities/patterns (useful)

| Snippet | Pattern to steal | Verdict | Adaptation notes |
|---|---|---|---|
| `simple-css-waves-mobile-full-width` | SVG/CSS wave divider | ADAPT | Only when theme fits. Often decorative; prefer clean section breaks. |
| `social-media-icons-with-popups-html-pure-css-only` | Icon + tooltip/popup | ADAPT | Strip shadows/glow/custom scrollbar; ensure keyboard/focus accessibility. |
| `border-punch-outs-w-mask-composite` | Mask-composite cutout shapes | STUDY | Niche visual technique; use sparingly and keep edges clean. |
| `css-scoped-custom-property-trail-grid` | Scoped custom properties for grid effects | STUDY | Good CSS technique; avoid noisy visuals. |
| `building-text-with-svg` | SVG text construction | STUDY | Useful for logos/headlines only when needed; prefer real text for content. |
| `masked-svg-loader-w-css` | SVG masking | ADAPT | Utility technique. |
| `untitled` | Unknown demo | STUDY | Inspect before use; unnamed snippets get no trust by default. |
| `interactive-3d-expressive-avatarreact-three-js-shaders` | 3D avatar/WebGL | REJECT (default) | Heavy, gimmicky for most product UI. Only for a deliberate 3D product. |

## Snippets with direct rule violations (do not copy as-is)

- **Custom scrollbar styling:** `auto-resizing-text-input-with-form-sizing-content-chrome-120`, `sunrise-to-starry-night` (and any other `::-webkit-scrollbar` usage). Rule: never custom scrollbars on page scrolling.
- **Glow/shadow/glitter effects:** `glowy-border-shimmer-button-w-container-queries`, `glitter-mix`, `glitter-thumb`, `masked-glitter-icons-w-canvas`, `liquid-glass-scroll-drag-configure-chromium`, `css-sticky-progressive-blur-on-scroll`, `webkit-animated-text-shadow-pattern`, `noise-webgl-button-for-web`, `sunrise-to-starry-night`, `product-spotlight-cards` (spotlight/shadow). Rule: no glows.
- **Colored outline/button treatments:** `pure-css-radio-button-tiles` and similar demo controls. Rule: no colored outlines / outline-only colored controls.
- **Rounded-everything demos:** many snippets; acceptable only when theme-appropriate (iOS-like) and intentional.

## What to reuse from this library (the real value)

- **Semantics:** native `<details>`, radio groups, labels, inputs, buttons.
- **Modern CSS:** `:has()`, `form-sizing`, container queries, anchor positioning, scroll-driven animation, mask-composite, scoped custom properties.
- **Interaction patterns:** toggles, quantity pickers, tabs, disclosures, menu icons.
- **Layout patterns:** cards, panels, landing sections, grid compositions.

## What not to reuse

- Demo aesthetics (glow, glitter, rainbow, noisy shadows, novelty WebGL).
- Copy-pasted CodePen chrome (external normalize/fonts, "Untitled", social links, fake content).
- Effects that make the UI harder to read, slower, or less accessible.
- Any pattern that violates the picassoTaste hard rules.

## I. Newly extracted studies

These folders were extracted from `uiSnippets/archives/` into `uiSnippets/ui/`.

| Snippet | Pattern to steal | Verdict | Adaptation notes |
|---|---|---|---|
| `cards` | Card layout study | STUDY | Rebuild with project tokens. No demo chrome. |
| `share-widget` | Share control | ADAPT | Real share targets only. Solid controls, no glow. |
| `reveal-loader` | Reveal/load sequence | ADAPT | Keep it short. Reduced-motion shows the result immediately. |
| `simple-404-page` | 404 layout | STUDY | Use real copy and one clear next action. |
| `feature-projects` | Project feature layout | STUDY | Structure only. |
| `a-keyboard-key-in-pure-css` | CSS keycap | STUDY | Useful for shortcut docs. Not a default button. |
| `elastic-carousel` | Carousel motion | ADAPT | Native-feeling controls, keyboard, no scroll-jacking. |
| `interactive-image-gallery` | Gallery interaction | ADAPT | Click and keyboard, not hover only. |
| `cardstack-animation` | Stacked cards | STUDY | Use only if stacking explains the content. |
| `image-scrolling` | Image scroll treatment | STUDY | No custom page scrollbar. |
| `images-scroll-effect` | Image scroll effect | STUDY | Same. |
| `infinite-perspective-image-slider` | Perspective slider | REJECT (default) | Heavy 3D. If the brief asks for a curved film strip, steal the arc and hit-test the visible card. Hide hover chrome on scroll. |
| `depth-perception-transition` | Depth transition | STUDY | Rarely needed. |
| `partial-distortion-logo` | Logo distortion | REJECT (prod UI) | Distortion fights legibility. |
| `rotating-links-buttons-with-text-placed-on-a-circular-path` | Circular text path | STUDY | Logo or poster only. |
| `text-intro-animation` | Text intro | STUDY | Easy to overdo. |
| `bubblegum-on-hover` | Novelty hover | REJECT | Hover spectacle. |
| `trail-magnet-effect` | Cursor trail | REJECT (default) | Decorative cursor effect. |
| `ascii-image-loader` | ASCII loader | REJECT (default) | Novelty loader. |
| `matter-js-responsive-navigation-links` | Physics nav | REJECT (default) | Physics navigation is hard to use. |
| `3d-optical-lens-card-carousel-threejs` | Three.js carousel | REJECT (default) | Heavy WebGL. |
| `css-doodle` | Generative doodle | REJECT | Decorative noise. |
| `bricks-darkcss-doodle` | Generative doodle | REJECT | Decorative noise. |
| `falling-flowerscss-doodle` | Generative doodle | REJECT | Decorative noise. |
| `flower-of-heartscss-doodle` | Generative doodle | REJECT | Decorative noise. |
| `gridscss-doodle` | Generative doodle | REJECT | Decorative noise. |
| `inifinite-circlescss-doodle` | Generative doodle | REJECT | Decorative noise. |

### Unsection HTML blocks

| Snippet | Pattern to steal | Verdict | Adaptation notes |
|---|---|---|---|
| `hero-centered-oversized-dark` | Centered dark hero | STUDY | Structure only. Rebuild with project tokens. No glow. |
| `navbar-megamenu-dropdown` | Mega menu nav | ADAPT | Keyboard and click, not hover only. Solid controls. |
| `pricing-table-full-dark` | Pricing comparison table | ADAPT | Real prices only. Dark theme is optional. |
| `faq-two-column-accordion-color-panel` | Two-column FAQ | ADAPT | Prefer native disclosure semantics. One item open at a time. None open by default. Pad the open item so its outline sits off the text. |
| `footer-dark-oversized-brand` | Oversized brand footer | STUDY | Keep footer useful. Show mark plus wordmark. Align icon squares with the copyright row. End the page at the footer. |
| `slicecraft_material_pattern_pie_chart_studio` | Chart studio demo | STUDY | Use D3 only for real data. Do not copy the demo skin. |

SVG-oriented extracts live in `svgSnippets/svg/` and are indexed in `svg-snippets-index.md`.

## "Use all of it" meaning

Every snippet is accounted for: either mine its mechanism, adapt it under the rules, or explicitly reject it. No snippet is treated as a blindly reusable component.
