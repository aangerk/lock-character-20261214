# Lock the Character, Lock the Look

[![make.fun · u-jackxyz72-lock-the-character-lock-the-look-5384e976](https://make.fun/badge/u-jackxyz72-lock-the-character-lock-the-look-5384e976.svg)](https://make.fun/bounty/u-jackxyz72-lock-the-character-lock-the-look-5384e976?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-lock-the-character-lock-the-look-5384e976)
[![rank](https://make.fun/badge/u-jackxyz72-lock-the-character-lock-the-look-5384e976/aangerk/lock-character-20261214/rank.svg)](https://make.fun/bounty/u-jackxyz72-lock-the-character-lock-the-look-5384e976/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-lock-the-character-lock-the-look-5384e976)
[![reward](https://make.fun/badge/u-jackxyz72-lock-the-character-lock-the-look-5384e976/aangerk/lock-character-20261214/reward.svg)](https://make.fun/bounty/u-jackxyz72-lock-the-character-lock-the-look-5384e976?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-lock-the-character-lock-the-look-5384e976)

One reusable AI-video formula that keeps an original animated character
recognizable in every shot, with a steady voice and a polished finish.
See the bounty:
https://make.fun/bounty/u-jackxyz72-lock-the-character-lock-the-look-5384e976

## The entry (987 characters)

> LOCK-LOOK Nia,9:teal bob+left star clip,amber eyes,freckle triangle,hoodie,red sneakers,4-head proportions.
> 1 SHEET front/side/back+6 expressions,palette #0E7C7B/#F2B705/#D64541.3 refs;LoRA/adapter(20 imgs,trigger nia_v1),else refs+ID/shot.
> 2 PROMPT([]only):"nia_v1,[action/expression],[scene+sound cue],[35mm medium,eye-level],[light],2D storybook"+refs,seed4217 locked.Negative:"new face/hair/outfit,extra fingers,morph,text,watermark".
> 3 CONTINUITY refs=identity,don't re-describe face;wardrobe/prop/background bible;last frame=next first frame;match-cut on action,keep 180° line;4-6s shots;accept iff silhouette/clip/shoes match;drift≥3f:retake.
> 4 SOUND locked voice profile(child clone,150wpm);dialogue first,≤12 words/line;lip-sync to waveform;room tone+ambience;music -18dB ducked;SFX on contact.
> 5 FINISH denoise>deflicker>24fps interpolate>upscale 1080p last;export H.264 CRF18,AAC192k,sRGB.Fix drift:↑ref weight,↓motion;flicker:lock seed;hands:crop/re-roll;voice:reuse profile.

## Why this formula

- **Identity anchors first:** a named original hero with fixed hair, clip,
  eyes, freckles, outfit, shoes and 4-head proportions, plus a
  front/side/back sheet, six expressions and an exact hex palette.
- **Copy-paste shot template:** only the bracketed action, place and camera
  slots change; trigger word, refs, locked seed and negative prompt stay
  constant, so a first-time creator cannot accidentally re-invent the face.
- **Continuity as a check, not a hope:** wardrobe/prop/background bible,
  last-frame-to-first-frame chaining, match cuts, and an accept/reject test
  (silhouette, clip, shoes) before a shot enters the edit.
- **Sound locked like the look:** one voice profile, dialogue recorded
  first with a word cap, lip-sync to the waveform, ambience, ducked music
  and SFX cued to visible contact.
- **Finish in the right order:** denoise, deflicker, interpolate, upscale
  last, with concrete export settings and a four-item troubleshooting list
  mapping each failure to one fix.

## The program (`main.ts`)

Writes the formula above to `/output/entry.txt` (or
`$MAKEFUN_OUTPUT_DIR/entry.txt` when that variable is set, for local
checks). Node standard library only (`node:fs`, `node:path`), no network,
no randomness, no clock — fully deterministic, with a self-check that the
entry is 1–1000 characters and contains every required element (sheet,
palette, LoRA, locked seed, negative prompt, frame chaining, voice
profile, lip-sync, ambience, SFX, upscale, deflicker, export, fixes).

## Run

```sh
node main.ts   # writes /output/entry.txt
```

## Tests

- Entry is 987 characters (988 with the trailing newline, 997 bytes UTF-8),
  inside the 1–1000 character gate.
- Two local runs into separate temporary output directories produce
  byte-identical output (sha256 recorded in `STATUS.md`).

## License

MIT — see LICENSE.
