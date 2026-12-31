---
name: picasso-video
description: >-
  Directs picture edits from visual landmarks and renders archive match cuts,
  transparent cutouts, frame-by-frame animation, site capture, HTML films,
  captions, charts, motion graphics, mixed audio and video delivery. Use for
  video, product demos, shape matching, launch films, explainers, short-form
  edits, cutouts, cycles, contact sheets, trailers or picassoVideo.
---

# Picasso Video

Run commands inside picassoVideo. For a new project run `node src/cli.mjs doctor`. For an existing file use `doctor --job proxy`, `doctor --job verify` or `doctor --job revision` as needed. Shared assets stay in Design. Read a reference card, then its notes, then the contact sheet. Use an individual frame for a cut, type beat or match edge. A proxy bill covers one frame and a review bill covers the first sheet.

You are the editor and the worker. Use the vision capabilities of the model running this skill in Cursor, Codex, Claude, or Gemini. The CLI supplies measurable images, transforms and timing. You choose the sources, the shared shape and the cut. The tools do not write the brief or invent the film. Work from actual pixels. If you cannot inspect images, surface that limitation before rendering.

## Choose the job

| Task | Open next | First evidence |
| --- | --- | --- |
| Revise an approved film | [Editing](editing.md) | Compare the approved file with the new brief and mark what stays fixed |
| Track a shape across cuts | [Match cut](matchcut.md) and [plans](plans.md) | Source marks and actual outgoing and incoming edges |
| Launch a product | [Launch film](launch.md) and [production](production.md) | Real input, action and result |
| Cut existing footage | [Dialogue](dialogue.md) | Source in and out points with dialogue handles |
| Product demo, site, captions, chart, or 3D | `capture` the page, `use` the real UI, then `stage` the HTML film | Desktop and mobile captures, the use sheet, then encoded frames |
| Animate or isolate a subject | [Frames](frames.md) | Contact, silhouette and motion at the loop |

## New film

Read [direction.md](direction.md) first. Keep the exact user brief. Decide whose attention changes, what makes it change and which image pays it off. For a fan edit that could be the move from a familiar food ritual to unexpected confidence. For an ad, show the product resolving a real objection. For a mood piece, direct the shift in light, space or performance. Use [the field guide](field-guide.md) for the closest viewing situation. Check [the evidence](evidence.md) before using a statistic or carrying one format's rule into another.

Run `node src/cli.mjs direct --format portrait` from the current picassoVideo clone with the relevant format before collecting clips. Search Design and inspect source files. Open and log real examples from the niche. In a new style, seek original work, practitioner discussion and current destination guidance. Keep any private material local unless authorized. Use Curation for asset checks and Taste for hierarchy and copy. Write a brief and a paper cut. Keep the question each outgoing shot leaves behind, the incoming action that answers it and the performance or information lost if you remove it.

Bind a new authored film to a sibling direction file. Compare at least one alternative at the weakest handoff. Read the returned decisions. A release needs a human assessment of the encoded result. If the local clone predates direct, use the paper workflow in direction.md and report the missing CLI check. Obtain clips with appropriate permissions. Keep earlier exports and approved masters intact.

## Existing film

Preserve the source and approved export. Run `node src/cli.mjs start --plan scratch/job/edit.json` to recall just this job. See [editing](editing.md) for saved preferences, review, and source lookup.

For quick playback run `node src/cli.mjs proxy --film scratch/job/master.mp4`. This caches a smaller timing reference under scratch/proxies. Use the original for final pixels, loudness and same-size comparisons. For a locked section run `node src/cli.mjs revision --before scratch/job/v1.mp4 --after scratch/job/v2.mp4 --hold 120:240 --same-audio`. Substitute actual frame ranges with exclusive ends. Omit the audio flag when sound may change.

For a match cut run `marks`, `stills` and `check` before a preview. Inspect the outgoing and incoming frames after encoding. See [plans](plans.md) for frame cues, [dialogue](dialogue.md) for live speech and [production](production.md) for release checks.

## Cutouts and frame-by-frame animation

Read [frames.md](frames.md) for the plan format and examples. Use measured assets from the same edit plan for stills, animation and final composition. For a continuous run use `clock:"timeline"` and named `level` and `constantSpan` where appropriate. Inspect planted contact, toe and feather tips, erased lines and the loop seam. Never apply the horse-specific retouch or pose order to other material.

```bash
node src/cli.mjs cutout --plan scratch/edit.json --asset pose1 --out scratch/cutouts/pose1.png
node src/cli.mjs frames --plan scratch/edit.json --sequence stride --out scratch/frames/stride
```

Check the light/dark proof at full size, every pose, and the last-to-first motion. Correct individual masks and pivots before reusing the sequence in a film. Use the image-only command only for a rough draft.

## Launch film

Read the [launch workflow](launch.md) before storyboarding a product ad. Test the action on a phone-size frame and verify every visible claim. Keep the reference masters intact.

## Output

Write titles and end-card lines with Taste `unslop.md`. Say what the film shows. Do not invent claims.

Write to `scratch/`. Leave picassoDesign read-only. Use unique movie names and `--work` for independent proof folders. Do not overwrite V8 or another approved master. Verify after the last mux: `node src/cli.mjs verify scratch/renders/film.mp4 --fps 60 --size 1920x1080 --frames 1440 --require-audio` (substitute actual targets). Inspect the first and last frames, motion overlays and sound in context. Hand off the movie, plan or script, credits and any unresolved rights or review limits. A green technical report does not replace editorial review.
