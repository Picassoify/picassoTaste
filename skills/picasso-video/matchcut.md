# Match cut

Use the approved `../picassoDesign/videoDemo/renders/demo-matchcut.mp4` as a quality reference when present. Inspect `../picassoDesign/videoDemo/renders/match-pairs.jpg` or step through frames 68/69, 174/175, 364/365 and 667/668: pupil to eclipse, painted rider to photographic rider, painted sun to solar disk, moon to pearl. Carry that precision into a new sequence with its own subjects and pacing. When the local film is absent, use the same review criteria below. The public CDN can serve those files under 25 MiB. Write new work to `scratch/`.

1. Describe the edit as handoffs. For each cut name the outgoing contour and the incoming contour, where they meet, and which way they move. Example: a clock rim becomes a wheel; zoom toward a rider on its rim; the rider's torso becomes the pivot for a gallop. Two pictures of horses can be a bad match. A pupil and an eclipse can be a good one. Do not deliver a chain of frozen screenshots. Every shot needs motion in the scene: a push, drift, rotation, or a sequence. A locked rim can stay registered while the camera or subject moves. A still hold is only a one-frame insert or a short settle after a move.
2. Search by the next detail you need. Open the candidates side by side. Keep the source and license sidecars. Favor sufficient resolution, clear silhouettes, matching perspective and enough room around the mark.

```bash
node src/cli.mjs archive search "rose window"
node src/cli.mjs archive fetch "full moon"
node src/cli.mjs board --images scratch/archive --out scratch/board
```

3. Read `board-*.jpg`, then the shortlisted `NNN.jpg` and `NNN-grid.jpg` at full scale. Read coordinates **on the 1000px-wide proxy**. Measure both edges of the shared feature. Use its midpoint and span. Use the whole implied lunar limb for a crescent, the dark pupil under a glint, or the stable torso through a stride. For non-circles, match two landmarks: use their midpoint, distance and orientation. Pick a different source if the profile still disagrees after rotation. Use the same source with several marks to change the focus within it. After the marks are in the plan, run `marks` and open every proof. Do not invent a one-off measuring script for this step.

```bash
node src/cli.mjs marks --plan scratch/edit.json --out scratch/marks
```

4. Write `scratch/edit.json`. Copy selected entries from `scratch/board/sources.json` into `assets`, give them meaningful keys and replace each null `mark`. Use absolute files or paths relative to the plan's `root` (itself relative to the plan). This example uses the local demo archive:

```json
{
  "fps": 25, "root": "curated-archive",
  "assets": {
    "iris": {"file":"Eye-iris.jpg","width":1000,"mark":[411,332,165]},
    "eclipse": {"file":"April-8-2024-Solar-Eclipse-Totality.jpg","width":1000,"mark":[502,481,574]}
  },
  "shots": [
    {"frames":12,"layers":[{"asset":"iris","lock":"rim","to":[0.5,0.5,0.48],"end":[0.5,0.5,0.76]}]},
    {"frames":6,"layers":[{"asset":"eclipse","lock":"rim","to":[0.5,0.5,0.76]}]}
  ]
}
```

- `mark`: `[x,y,span]` in proxy pixels. Omit `width` only for original source pixels. Origin is top left.
- To carry a push, pan or rotation across cuts, define one named [continuous move](plans.md#continuous-motion) over consecutive layers. Use `"move":"push"` in place of per-layer `to`, `end` and `ease`. Pair it with `clock:"timeline"` for uninterrupted sequence timing.
- `to` and optional `end`: `[x,y,span,rotationDegrees?]`. Position is a fraction of the active picture width and height. Span is a fraction of picture **height**. Positive rotation is counterclockwise. Use identical exit and entry targets for a fixed match. `ease:false` disables easing; match velocity across moving cuts by advancing one frame at the new entry.
- Put the same `lock` name on the outgoing and incoming layers of each intended fixed handoff. This checks the actual exit against the next entry, including inserts on different layers. A center shift over 1% of picture height or span difference over 2% stops the render. Change names only for an intentional pivot change. The check validates the coordinates; verify the **visible** contour yourself.
- Layers paint back to front. Use transparent PNGs for silhouettes. For disks use `mask:"circle"` on the asset or `mask:[x,y,diameter]` for a rim independent of the zoom pivot. Preserve the surroundings of full-bleed shots. Inspect the edges. A circle mask on a flat `background` stamps the subject and reads as a collage. Use that only when the source cannot cover the canvas at the locked pose.
- Optional asset controls in proxy coordinates: `crop:[left,top,right,bottom]`, `polygon:[[x,y],...]` for a hand-traced matte, `tile:true` for repeating strips, `ink:[opaqueLuma,transparentLuma]` with RGB `color` for dark engravings on paper. The CLI never chooses what to cut out. A crop that also carries a circular mask must contain the whole mask circle.
- Use integer frames. `click` is opt-in at the start of a noninitial shot. Carry motion across cuts. Give moving shots an `end` pose, or a sequence. Do not author a film of identical `to` holds. Set `"loop": true` when the last frame must match the first. The engine then checks the closing exit against the opening entry. A loop can still move: return to the opening pose on the last frame. For the square archive card set `title`, `subtitle`, `credit` in the plan. Use `""` for any omitted line.
- For a plain canvas instead, add top-level `canvas:[1080,1920]`, `[1920,1080]` or another even pair. Omit the card fields and `size`. Recompose for that frame. Span is a fraction of picture **height**, so at 1080x1920 a centered locked disk is cropped by the sides once span exceeds `0.5625`. Each shot may set `background:[R,G,B]` under its layers. See [plans.md](plans.md) for a portable example with sound, ducking and a perspective change.

5. Proof before encoding:

```bash
node src/cli.mjs stills --plan scratch/edit.json --out scratch/stills
node src/cli.mjs check --plan scratch/edit.json --out scratch/check
node src/cli.mjs matchcut --plan scratch/edit.json --preview --out scratch/renders/film.mp4 --work scratch/proofs
```

On Windows run those same `node` commands. Do not paste Bash heredocs into PowerShell.

6. Open `scratch/stills/seam-*.jpg`, `loop.jpg` and `phone.jpg`, then the first, mid and last shot frames. Each seam is the last outgoing frame, a 50% overlay, and the first incoming frame. Compare first, mid and last: if they are the same picture, the shot is a frozen screenshot. `check` validates the plan, probes the bed, and writes those stills without encoding. Gate on `ok`, not on a missing report. Inspect `motion-*.jpg` for the intermediate frames in moving shots. Reject doubled rims, jumping centers, missing limbs, paper corners, bars, stamped disks on empty fields, still-screenshot chains, and accidental reversals. Fix the marks, matte or source and repeat. Keep the proofs separate from the film.
7. Run the same command without `--preview`. Then run `check --film` against the plan. Open `encoded-cuts-*.jpg` and inspect the frame numbers listed in `delivery.comparisons`. Check the true peak after final encoding. Inspect encoded frames around difficult cuts and inside pushes. Compare to the reference at the same timestamps. Deliver the MP4, editable plan, and `.credits.json`. Check attributions before publication. Keep new projects independent of `demo`, which replays one specific authored edit.
