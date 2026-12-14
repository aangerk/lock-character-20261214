// Lock the Character, Lock the Look — one reusable AI-video formula.
// Writes the entry to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// Deterministic: no network, no randomness, no clock. Node stdlib only.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = `LOCK-LOOK Nia,9:teal bob+left star clip,amber eyes,freckle triangle,hoodie,red sneakers,4-head proportions.
1 SHEET front/side/back+6 expressions,palette #0E7C7B/#F2B705/#D64541.3 refs;LoRA/adapter(20 imgs,trigger nia_v1),else refs+ID/shot.
2 PROMPT([]only):"nia_v1,[action/expression],[scene+sound cue],[35mm medium,eye-level],[light],2D storybook"+refs,seed4217 locked.Negative:"new face/hair/outfit,extra fingers,morph,text,watermark".
3 CONTINUITY refs=identity,don't re-describe face;wardrobe/prop/background bible;last frame=next first frame;match-cut on action,keep 180° line;4-6s shots;accept iff silhouette/clip/shoes match;drift≥3f:retake.
4 SOUND locked voice profile(child clone,150wpm);dialogue first,≤12 words/line;lip-sync to waveform;room tone+ambience;music -18dB ducked;SFX on contact.
5 FINISH denoise>deflicker>24fps interpolate>upscale 1080p last;export H.264 CRF18,AAC192k,sRGB.Fix drift:↑ref weight,↓motion;flicker:lock seed;hands:crop/re-roll;voice:reuse profile.`;

function selfCheck(text: string): void {
  const chars = [...text].length;
  // +1 for the trailing newline written to entry.txt, still inside the gate.
  if (chars < 1 || chars + 1 > 1000) throw new Error(`gate: ${chars} chars, need 1-999`);
  if (!text.trim()) throw new Error("gate: whitespace only");
  const required = [
    "front/side/back", "palette", "LoRA", "seed4217", "Negative",
    "last frame=next first frame", "voice profile", "lip-sync",
    "ambience", "SFX", "upscale 1080p", "deflicker", "export H.264",
    "Fix drift:", "proportions", "wardrobe/prop/background",
  ];
  for (const term of required) {
    if (!text.includes(term)) throw new Error(`missing required element: ${term}`);
  }
}

selfCheck(ENTRY);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
console.log(`wrote ${[...ENTRY].length} chars to ${join(outDir, "entry.txt")}`);
