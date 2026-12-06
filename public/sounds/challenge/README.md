# Challenge sound effects

The three OGG clips in this directory are Kenney sound effects from the CC0 asset collection mirrored at [iwenzhou/kenney](https://github.com/iwenzhou/kenney). The source repository's [LICENSE.md](https://github.com/iwenzhou/kenney/blob/master/LICENSE.md) identifies the assets as CC0 1.0. Attribution is not required by CC0; these source paths are recorded here for provenance and review.

| App file | Source asset path | Use |
| --- | --- | --- |
| `quiz-start.ogg` | `Audio (295 files)/RPG sounds (50 sounds)/bookOpen.ogg` | Challenge begins |
| `question-turn.ogg` | `Audio (295 files)/RPG sounds (50 sounds)/bookFlip1.ogg` | Quiz advances to the next question; flashcard flips |
| `challenge-complete.ogg` | `Audio (295 files)/Jingle sounds (85 sounds)/jingles_HIT/jingles_HIT06.ogg` | Quiz or challenge is completed, ended early, or timed out |

Quiz audio can be muted or re-enabled from the quiz header. Practice answers also use short synthesized correct/incorrect cues. Flashcard flips reuse `question-turn.ogg` and have their own mute control. Browsers that block the initial autoplay cue can retry playback when the sound control is enabled by the user.
