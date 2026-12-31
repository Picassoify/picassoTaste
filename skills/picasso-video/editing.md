# Editing an existing project

## New project or revision

For a new job, use the format decision above and [production.md](production.md). The format trials come from completed edits. Project-specific notes stay local. Ordinary commands do not reopen the library of old jobs.

For an existing edit, run `node src/cli.mjs start --plan scratch/job/edit.json`. This refreshes only the containing project and reports its timing, locked motion changes, reading risks and saved preferences. Record the decision that applies to this request. Bare `start` explicitly refreshes all registered projects. `survey --root scratch` summarizes top-level timelines and repeated tooling without executing any project script.

Use `warm --project scratch/job --plan edit.json --film cut.mp4` to bind an export. Paths are relative to that directory. Use `--preference` only for explicit user feedback, `--keep` or `--avoid` for observations and `--feedback` for private notes. Set PICASSO_VIDEO_HOME for an isolated workspace.

Use `review --project scratch/job` to see the cut sheets, picture changes and low-frequency audio. Listen at normal speed and watch again muted. Use `play --project scratch/job` for desktop playback. If review used frames and audio separately, say so.

If the user locks a section, compare the actual exports. Change the example range to the requested frames. Each end is exclusive.

```bash
node src/cli.mjs revision --before scratch/job/v1.mp4 --after scratch/job/v2.mp4 --hold 120:240 --same-audio
```

Repeat `--hold` for multiple ranges. The check compares small decoded frames, reports the worst mean absolute channel error per range, and estimates shifts within two frames. A null offset means insufficient motion. Inspect the worst frame yourself. Use `--tolerance` for the pixel error limit, default 5 out of 255. The optional audio check compares the encoded audio payload and stream start. Continue to verify the whole film.

## Finding footage and design assets

Read [production.md](production.md) for the V8 standard, workflow selection and release checks. V8 is the approved execution benchmark across niches, not a default aesthetic. No hidden detectors, automatic storytelling or model calls. Never include `videoInspiration/discouragement` in the inspiration set. Use its README to find a specific failure clip only for diagnosis.

```bash
node src/cli.mjs doctor
node src/cli.mjs root
node src/cli.mjs help
```

Run from the picassoVideo root. Use Node, Python 3.10+ with Pillow, NumPy and OpenCV, and FFmpeg/ffprobe. Resolve Design via the sibling folder or `PICASSO_DESIGN`. Read existing `videoInspiration/refs/<id>/notes.md` and `sheet.jpg`. For a new reference, extract stills into `scratch/`:

```bash
node src/cli.mjs sheet path/to/reference.mp4 --out scratch/ref.jpg
ffmpeg -ss 00:00:03 -i path/to/reference.mp4 -frames:v 12 scratch/ref-%03d.png
```

Use `benkaluza-matchcut` for the finished picture, `match-cut-workflow-search`, `match-cut-workflow-eyes` and `match-cut-workflow-pearl` for editorial decisions. The screen recordings show the process, not the output format.

Before building a product interaction or vector effect, query Design by behavior, then inspect the relevant local `sources` and `open` file. Try `node src/cli.mjs library "elastic carousel" --kind ui`, `node src/cli.mjs library "walk cycle" --kind svg` or `node src/cli.mjs library "click" --kind sfx`. Read `look`, `use`, `avoid`, and `verdict` first. Open the study only when the card still leaves a real question. These snippets are human-made. Reuse the mechanism when it fits the shot. Apply the principle, not the sample branding or linked media. Do not force UI beats into other genres. If library returns no matches, say so. With no Design installed, supplied-media full-bleed plans, boards, cutouts and delivery checks still work.
