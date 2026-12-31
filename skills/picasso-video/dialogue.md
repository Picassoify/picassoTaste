# Real footage and timed speech

When the speaker's mouth is visible, use the take that contains the spoken words. Set `video.syncVoice` to `true` when the camera file includes the same recording as the voice track. Run `check` on the plan before rendering. A track duration check in `verify` cannot catch a different take or a shortened pause. Compare the final picture to the source at several words on both sides of each edit. Use reaction shots or non-speaking details for cutaways.

Use the [video and dialogue plan](plans.md#video-and-dialogue) for live action. Choose each shot from the original footage. Record the source, in-point and any known usage terms. Mark a feature on the first selected frame, then inspect the interior and exit for movement outside the crop. The source audio is silent unless placed separately.

Use `audio.voice` to place recorded speech by the first sample. An effect is aligned to its loudest peak, which can cut off the beginning of a sentence. Check sync at both ends of every excerpt. An edited speech can shorten pauses, so a single offset may drift even at the correct frame rate. Listen through breaths, interruptions and the return of the music. Keep quoted speech distinct from new promotional copy.
