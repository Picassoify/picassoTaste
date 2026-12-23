# Anti-Slop

"Slop" is what happens when nobody made a real decision.

It looks finished, but it says nothing. It is generic, over-decorated, emotionally fake, and weirdly familiar.

## Hard bans (production)

- No glows. No neon blur, halo shadows, glow borders, text glow, drop-shadow glow.
- No custom scrollbars on page scrolling.
- No em dashes in UI copy. Use a period or a comma. Do not put parentheses in place of a dash.
- Follow `unslop.md` for AI vocabulary, filler, chatbot phrasing, and metaphor nouns.
- No colored outline/border-only buttons or labels (no fill or semi-transparent fill).
- No rounded-everything default. Square edges are fine.
- No overuse of bold. Bold is rare.
- No fake proof (testimonials, logos, stats, reviews, awards, urgency).
- No empty scroll under the footer. No canvas that grows the page.
- No hover label that stays on screen after the pointer leaves or the page scrolls.
- No leftover source hues in art after the page palette moves.

## Visual slop

| Slop | Why it fails | Do instead |
|---|---|---|
| Purple/indigo gradient hero on white | Default AI palette | Pick colors from the subject, brand, or material. |
| Three identical feature cards | Template thinking | Make each item earn its layout. Or do not use cards. |
| Generic icon grid | Decoration pretending to be meaning | Use real screenshots, diagrams, photos, or no icons. |
| Glassmorphism everywhere | Fake premium | Use clear surfaces and structure. |
| Glow/blur polish | Fake emphasis | Use hierarchy, spacing, contrast, and solid states. |
| Colored outline buttons/chips | Weak, trendy, often unclear | Use solid fills or clear neutral controls with proper contrast. |
| Big rounded corners on everything | Softens all meaning | Default to square/small radius. Use larger radius only for deliberate themes (like iOS-inspired). |
| `rounded-full` pills on everything | Default SaaS garnish | Use pills only for real status/tags; keep shapes calm. |
| Decorative blobs / waves / sparkles | Noise | Let content and composition create energy. |
| Same section rhythm all page | Predictable and dead | Change pace. Dense then quiet. Big then small. |
| Duplicate sections repeating same claim | Redundant and bloated | Give each section one job. Cut repeats. |
| Stock photo of smiling strangers | Says nothing | Use real product, place, person, or artifact. |
| Too many fonts | Visual panic | One family, maybe two. Use scale and weight. |
| Everything centered | Safe but often weak | Use alignment to create structure and tension. |
| Custom page scrollbar | Gratuitous UI chrome | Keep page scrollbars native. |
| Empty band under the footer | Page length bug, often a canvas or `100vh` section | End the page at the footer. Measure backdrops from the footer bottom. |
| Hairline seam between sections | Transparent padding reveals the layer behind | Give meeting sections an opaque join. |
| Hover chrome stuck on screen | Label or outline survives scroll or leave | Hide hover state when the pointer leaves and when the page scrolls. |
| Decoration painted over buttons | Pointer marks ignore stacking | Keep marks under cards, buttons, and FAQ items. |
| Brand art stuck on the old green | Palette cycle updates CSS and skips the image | Remap leftover source hues by hue and chroma. |
| Type floating off lined paper | Static pixel type on a scaling surface | Measure line pitch and scale type with the paper. |
| Mobile film ending on a different field | Desktop and mobile end states drifted | Share the ended background unless the brief splits them. |

## Copy slop

| Slop | Do instead |
|---|---|
| "Unlock your potential" | Say what the thing does. |
| "Seamless / elevate / empower / supercharge" | Use plain verbs. |
| "Built for everyone" | Say who it is for. |
| "AI-powered platform for modern teams" | Name the user and the job. |
| "Your command center for X" | Say what you can do there. |
| "100% Faster" with no baseline | Give real numbers or no numbers. |
| "Trusted by thousands" with no proof | Show real proof or remove it. |
| Fake testimonials / fake stats / fake urgency | Real evidence only. |
| "Learn more" on every button | Name the action. |
| Em dashes everywhere | Use a period or a comma. |
| Additionally / crucial / delve / leverage | Use the plain word. |
| "Not just X, but Y" | State the point. |
| Chatbot closers and praise openers | Answer with the fact or the next action. |
| Loud bold everywhere | Use weight sparingly for real hierarchy. |

## Motion slop

| Slop | Do instead |
|---|---|
| Everything fades in on scroll | Use motion sparingly. |
| Bouncy easing everywhere | Match motion to tone and context. |
| Slow cinematic transitions | Keep UI motion fast and useful. |
| Parallax for no reason | Use depth only when it supports meaning. |
| Hover-only interactions | Make it work on touch and keyboard too. |
| Hover that only works on the untransformed box | 3D and overflow miss the visible card | Hit-test the pointer against the visible rectangle. |
| Label the pointer cannot reach | Hover ends before the action can be clicked | Include the path from the item to the label in the hover zone. |

## The slop test

Ask:

1. Have I seen this exact shape before?
2. Could this copy fit any other product? If yes, rewrite it with `unslop.md`.
3. Did I add this because it helps, or because it looks "designed"?
4. If I remove the decoration, is there still an idea?
5. Would I believe this if I were the user?
6. Did I repeat myself in another section?
7. Does the page end at the footer on desktop and on mobile?
8. Does the header stay visible with the menu open?
9. Do hover labels and outlines leave when the pointer leaves?
10. Did leftover source colors survive a palette change?

If the answer is bad, cut it. Read `interface-production.md` when a page fails one of these checks.
