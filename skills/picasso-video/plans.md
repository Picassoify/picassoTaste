# A portable edit

Create a project under `scratch/` with `edit.json` and a `media/` directory. These names and measurements illustrate a vertical cut from a dial to a lens. Replace them with actual measurements. `root` is relative to the plan. Image files, mattes and audio are relative to that root. Omit `audio` entirely for an intentional silent track.

```json
{
  "root": "media",
  "fps": 30,
  "canvas": [1080, 1920],
  "assets": {
    "dial": {"file":"dial.jpg","width":1000,"mark":[480,360,525],"mask":"circle"},
    "lens": {"file":"lens.png","width":1000,"mark":[530,455,712],"mask":"circle"}
  },
  "shots": [
    {"frames":45,"background":[10,12,14],"layers":[
      {"asset":"dial","lock":"rim","to":[0.5,0.5,0.24],"end":[0.5,0.5,0.46]}
    ]},
    {"frames":45,"background":[10,12,14],"layers":[
      {"asset":"lens","lock":"rim","to":[0.5,0.5,0.46],"end":[0.5,0.5,0.32]}
    ]}
  ],
  "audio": {
    "music":{"file":"bed.wav","start":2,"gain":0.65,"fadeIn":0.12,"fadeOut":0.5},
    "focus":[[5,45]],
    "effects":[{"file":"shutter.wav","frame":45,"gain":0.14,"duckDb":1.5}]
  }
}
```

```bash
node src/cli.mjs board --images scratch/project/media --out scratch/project/board
node src/cli.mjs marks --plan scratch/project/edit.json --out scratch/project/marks
node src/cli.mjs stills --plan scratch/project/edit.json --out scratch/project/stills
node src/cli.mjs check --plan scratch/project/edit.json --out scratch/project/check
node src/cli.mjs matchcut --plan scratch/project/edit.json --preview --out scratch/project/cut.mp4 --work scratch/project/proofs
node src/cli.mjs matchcut --plan scratch/project/edit.json --out scratch/project/cut.mp4 --work scratch/project/export
node src/cli.mjs check --plan scratch/project/edit.json --film scratch/project/cut.mp4 --out scratch/project/delivery --strict
node src/cli.mjs verify scratch/project/cut.mp4 --size 1080x1920 --fps 30 --frames 90 --require-audio
```

## Picture

- `canvas` is the full output `[width,height]`, both even, 16 to 8192. Choose by delivery spec and available memory. Preview uses the same scene coordinates at up to 720 px on the longer side. Thumbnails are fitted, never stretched. Review the actual encoded file at delivery size.
- Without `canvas`, the legacy layout is a square of `size` (default 1080) with a 16:9 picture band and title, subtitle and credit. Never combine mount fields with `canvas`. A sequence's own `canvas` is only for its PNG/WebP export.
- Use 1 to 120 integer fps. Count frames from zero. A shot with 45 frames displays 0 to 44. The next starts at 45. A one-frame insert uses `to`, not `end`. For a moving subject, use [the motion controls](frames.md) rather than freezing the center across a traveling cut. A film of identical `to` holds is a still-screenshot chain; give shots an `end` pose or a sequence.
- Each shot starts over `background` (three RGB bytes, default black). Paint `layers` in order. Inspect first and last frames, rotation and negative space. Full-frame photography may need new crops for portrait. A radius is **half** the authored span. At 1080x1920 a centered disk occupies the full width at `span=0.5625`. A locked circular rim that leaves the canvas stops the render.
- `"loop": true` checks the last shot against the first. Use it for endless playback. Keep the opening and closing poses identical.
- Open `marks` proofs before preview. The green circle is the authored mark, the blue rectangle is the crop, the yellow circle is an independent mask.

## Continuous motion

For a push that continues through a cut, replace the example's `shots` and add `moves` at the top level. Keep the measured assets.

```json
{
  "moves": {
    "push": {"to":[0.5,0.5,0.24,12], "end":[0.5,0.5,0.46,-36]}
  },
  "shots": [
    {"frames":45,"layers":[{"asset":"dial","lock":"rim","move":"push"}]},
    {"frames":45,"layers":[{"asset":"lens","lock":"rim","move":"push"}]}
  ]
}
```

The 90 displayed frames cover 89 intervals. The dial ends on frame 44 and the lens begins on frame 45. Position and angle advance linearly, and the span grows by the same ratio each frame. Moving a cut preserves the full trajectory when the total frame count stays fixed.

- Give a move exactly one layer per consecutive shot and at least two displayed frames in total. A single-frame insert can be part of the move. The name supplies `to`, `end` and `ease` on those layers. Omit all three from the layer itself.
- A named `lock` still checks center, span and rim clearance. For fast travel choose `level` and `constantSpan` where appropriate. A sequence can also use `clock:"timeline"` so its exposures continue independently of the camera.
- Use ordinary layer targets for an intentional settle, reversal or change of speed. Inspect the physical edge in the outgoing, overlay and incoming views.

## Video and dialogue

This four-second plan plays an interview at its recorded speed. The first picture and the start of the speech come from the same point in the source. Supply the two local files under the plan's directory and adapt the measurements to the actual framing.

```json
{
  "fps": 30,
  "canvas": [1080, 1920],
  "assets": {
    "talk": {
        "file": "interview.mp4", "video": {"start":12.5, "syncVoice":true},
      "width": 1920, "mark": [942,540,1080]
    }
  },
  "shots": [
    {"frames":120, "layers":[{"asset":"talk","to":[0.5,0.5,1.02],"end":[0.51,0.5,1.1]}]}
  ],
  "audio": {
    "voice":[{"file":"interview.mp4","start":12.5,"frame":0,"frames":120,"gain":1,"duckDb":6}],
    "music":{"file":"bed.wav","gain":0.32,"fadeIn":0.1,"fadeOut":0.3}
  }
}
```

### Picture timing

- Use a local constant-frame-rate movie with `video` on an asset. An empty object starts at zero. The asset plays from its in-point on each shot, with no embedded sound. Use another name for another in-point. For variable-rate phone footage, first export a constant-rate copy and measure that file.
- The renderer samples the frame containing `start + localFrame / fps` in seconds. It uses the same source clock for the first-frame mark, random stills, preview and delivery. The last requested source frame must decode. Short clips fail instead of holding on a frozen last frame.
- Apply the usual camera, crop and mask controls. Marks stay anchored to source coordinates. Inspect moving faces and hands across the shot using `stills --at` and the motion proofs. For `frames` and `cutout`, supply individual images.

### Speech timing

- Enable `video.syncVoice` for shots where a person visibly speaks the recorded line. Run `check` before rendering. It compares the planned voice mix with the video's original sound in half-second windows and writes `speakerChecks` to the report. The source audio stays muted in the render.
- A failed match can mean a different take, a missing scratch track, an edited pause or an offset. The check searches up to 400 ms either way and flags offsets above one output frame or 40 ms, whichever is larger. Split the shot at each audio edit and measure the new in-point. Leave the option off for audience shots, dubbed dialogue and silent cutaways.
- This test requires the same recording in both sources. It skips quiet windows, needs at least 100 ms of measurable audio, and cannot tell whether the original recording itself is synchronized. Inspect the encoded cut at normal speed, especially around breaths, hard consonants and camera changes.

- Each `audio.voice` entry takes `file`, a zero-based destination `frame` and a positive duration in `frames`. Optional `start` is the source time in seconds and defaults to zero. Linear `gain` defaults to 1 and ranges from 0 to 4. The excerpt must fit both the recording and the edit.
- Placement follows the excerpt's first sample. Short edge fades suppress clicks. Leave space around consonants and breaths. `check` decodes the selected interval, including on speech-only edits, and flags silent or short selections.
- `duckDb` sets the maximum music reduction, from 0 to 24 dB with a default of 6. Set it to 0 for a bed that already has level automation. The envelope follows speech energy with lookahead and release. Only the strongest overlapping dip applies to the music. Voice and effects retain their own levels.
- Listen at full speed and compare with the original. Check that the picture and speech stay aligned through pauses. Use separate entries where the source has already been cut.

## Sound

- `music.start`, `fadeIn` and `fadeOut` are seconds. The supplied bed must cover the whole edit after `start`. `gain` is linear. Avoid relying on peak protection to set the balance. Use either `audio.music` or the old 28-second `score:"archive"`. Do not use that demo score for arbitrary durations.
- For a loop, set `"loop": true` on the music and omit fades. `loopFade` defaults to 0.12 seconds and needs that extra source after the edit. A hard cut from the last sample back to the first will click.
- `focus` entries are `[firstFrame,releaseFrame]`. A narrower, filtered parallel signal enters over at most 450 ms and restores the dry music over 340 ms after release. This fits a perspective change, not a default treatment for every shot. It requires `audio.music`.
- Shared SFX stay in Design. Search `node src/cli.mjs library click --kind sfx --limit 2`, audition the selected file, then set an effect's `file` to `design:` followed by its full ID. For example use `"file":"design:video-asset:videoessentials-videosfx-effects-click-mp3"`. Set PICASSO_DESIGN when the library is outside the workspace. Supplied recordings can use their original relative paths.
- `effects` are short local sounds. Trim each to its intended accent before use. The mixer reads up to the shorter of 30 seconds and film length plus one second. It aligns the strongest sample to `frame`, with `gain` as the desired peak (default 0.15). `duckDb` lowers the bed briefly by 0 to 24 dB; overlapping dips use the strongest, not their sum. Effects outside the edit are trimmed. The bed fades do not fade separate effects.
- A noninitial shot can request the Design click with `click:0.1`. Omitting `click` is silent. Avoid doubling an authored effect. The full mix is in memory, so segment long programs and master them separately. Use `concat` only for streams already matching in codec, dimensions, rate, channel layout and time base.

## Inspect the encode

`check --film` compares distinct first, middle and last frames of every shot to delivery stills. For a square archive card the comparison covers only its picture band. The `delivery.comparisons` entries give zero-based frame numbers, mean absolute RGB error and the largest mean error in an 8 × 8 grid. The checker works at up to 480 pixels on the long side. A mean above 12 or a tile above 48 on the 0–255 scale raises a warning. Inspect any warning at full resolution. An intentional grade can change these values.

Review `encoded-cuts-*.jpg` in the check output. Each row shows the outgoing frame, a half blend and the incoming frame. The final row checks replay. Use `--strict` to fail on warnings. Run this check on the render described by the plan, then run `verify` on the final mux after any additional compositing. Check `true_peak_dbtp` for intersample clipping and listen to the encoded track.

## Handoff

Keep the source measurements, editable JSON, media provenance and delivery report. The export stages a movie, fully decodes it, and only publishes it on success. A preview is a picture proof, not an audio render. `verify` checks the encoded streams and drift; `--require-audio` checks for a stream, not audible content. Null peak and loudness indicate silence. Confirm rights and listen before distributing.
