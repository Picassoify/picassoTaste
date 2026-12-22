# Interface production

These checks come from shipping a real marketing site. Use them when building or revising a page. They are production rules. Rebuild each new product with its own copy, type, and color.

Read this file before the first browser check, and again after any layout, hover, header, footer, palette, or mobile change.

## Look at the result

- Open the page. Use the main path, a narrow viewport, and the empty or ended state the change can affect.
- If the user says a change is missing, look at the pixels. A code edit that cannot be seen did not land.
- Apply the user's numeric nudges as given: 10px, 5%, 3px. Then look again.
- Keep earlier requests that still stand. A new fix should leave those requests in place.
- When the user sends a screenshot, fix the thing they marked.

## Page length and seams

- The page ends at the footer. Empty scroll under the footer is a bug.
- Measure backdrop and canvas height from the footer bottom, or from `#main` if there is no footer. Measuring `document.documentElement.scrollHeight` while the canvas is in the document feeds the canvas its own height and grows the page.
- Observe the content root for resize. Observing `document.body` while a canvas lives on the body creates the same loop.
- A section with `min-height: 100vh` or `100dvh` plus a footer leaves a dead band. Use that height only when the brief wants a full-screen stage and the footer still sits flush after it.
- Adjacent sections that should meet need an opaque join. Transparent padding on one section reveals the layer behind as a line.
- Subpages center their content in the space under a fixed header. Equal space above and below the block, then the footer. A subpage with content stuck to the top and a long empty run under it is unfinished.

## Header, menu, and footer

- A sticky or fixed header stays on screen while the page scrolls, and while a mobile menu locks scroll.
- Scroll lock that sets `position: fixed` on `body` can pull a sticky header off screen. Keep the header `position: fixed` in the locked state, and pad the page by the header height.
- Mobile navigation is a real menu: a labeled toggle, large readable links, scroll lock, Escape to close, focus kept inside the open menu, and the rest of the page inert.
- Keep the header visible in the open menu. The toggle and the links stay reachable.
- Footer brand is the mark plus the wordmark when both exist. Icon squares in the footer share one size with the other square controls on the page, including play and pause when those exist.
- Align the footer copyright and the icon squares on one row. The squares sit on the side the brief named. Their bottom edge lines up with the copyright line when that was requested.
- Dividers stay off when the page has none.

## Hover, hit testing, and layers

- Hover is an extra affordance. The same action still works with click, tap, and keyboard.
- 3D transforms, overflow, and `pointer-events` can make element hover miss the visible card. Hit-test the pointer against the visible rectangle.
- A hover label sits where the brief placed it, usually beside the hovered item, vertically centered on that item.
- The hover zone includes the path from the item to the label, so the pointer can reach the action.
- Hide the label when the pointer leaves that zone, when the carousel leaves the screen, and when the page scrolls.
- A copy action confirms in place, then returns to the original label.
- Decorative marks that follow the pointer stay under cards, buttons, FAQ items, and other controls. Punch them out of those rectangles, or give the controls a higher stacking order.
- Let those marks travel past a section edge when the brief wants them to. Clip them only when they would cover a control or leave the page in a broken way.

## Controls and outlines

- Primary and secondary actions stay filled. A colored border with no fill is still banned.
- When the brief asks for a hover ring, keep the control filled and reveal a thin ring around it. The ring is a hover state.
- Square corners are the default. Radius appears when the brief asks for it, including a callout that needs a rounded pointer.
- Button order follows the brief. If the brief says text then icon, keep that order on every matching control.
- One FAQ item open at a time. None open by default unless the brief asks. Give the open item enough padding that its outline sits off the text.
- Remove leftover dividers when the brief replaces them with an outline or another state.

## Color that follows media

- If a film, texture, or brand image drives the page color, bind CSS tokens to that cycle.
- Remap leftover source hues in the art as well. A green scrap, a green overlay, or a green fringe that stays green after the palette moves is a miss.
- Match those pixels by hue and chroma, including yellow-green fringe. A single hex check leaves crumbs behind.
- Keep contrast after every palette step. Recheck text, icons, and marks on the new field color.
- When the film ends, desktop and mobile share the same end state unless the brief asks for a split.

## Physical surfaces and type

- If type is meant to sit on lined paper, a ticket, or another physical surface, measure the surface. Line pitch, tilt, and baseline come from the image, then scale with it.
- Static pixel type on a responsive paper drifts off the lines. Scale with the paper, for example with container units tied to the scrap width.
- Center the writing in the usable area of the paper. Nudge by the pixels the brief named, then look.
- A handwritten treatment uses a real script face and sits on the lines. Overlaying a UI font on a photo of paper is a different request.

## Stack traps

- Vuetify `.v-application` and `.v-application__wrap` can lock the page to the viewport, clip overflow, and hide the footer. Set overflow visible and height auto when the page is taller than the screen.
- A fixed header needs page padding equal to the header height, on desktop and on mobile.
- Keep `overflow: visible` on stages whose hover marks or labels must leave the section.

## Quality reference

The projectPicasso landing page is a quality reference for these checks: fixed header, flush footer, reachable hover, palette remapping, mobile menu, and a page that stops at the footer. Take the checks. Give the next product its own subject, layout, and palette.
