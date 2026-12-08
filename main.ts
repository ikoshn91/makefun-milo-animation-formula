// The Milo Formula — Scene-Locked: The Milo Animation Formula.
// Deterministic entry writer: writes the single formula text to
// /output/entry.txt (or argv[2] when given). No network, no model calls,
// no randomness; the same bytes on every run.
import { mkdirSync, writeFileSync } from "node:fs";

const TEXT = `MILO FORMULA: Milo the Orange Cat and the Rain Lantern.
LOCK: paste verbatim into every shot: MILO=small orange tabby, white chest, green eyes, torn left ear, red scarf. SOUND=rain loop -18dB, lantern hum 60Hz -24dB, music-box piano 80bpm, no dialogue. LOOK=teal-amber palette, wet-street reflections, lantern warm key light, low-angle close-ups, 24fps 16:9.
S1 Rainy street: MILO shelters under an awning, rain backlit, wide shot.
S2 Lantern shop: MILO finds a glowing paper lantern, close-up, warm light on fur.
S3 Carry: MILO carries the lantern through puddles, tracking shot, reflections.
S4 Storm: wind bends the rain, MILO shields the lantern, low angle.
S5 Dawn: lantern glows, MILO home at last, golden light, slow push-in.
WORKFLOW: 1) lock MILO+SOUND+LOOK blocks. 2) Generate: Runway Gen-4/Kling 2.1, 5s/shot, seed 7 every shot, cfg 7.5. 3) Upscale Topaz 4K. 4) Grade in DaVinci, teal-amber. 5) QC: compare each shot to the MILO block; re-gen drift over 5%.`;

const out = process.argv[2] ?? "/output/entry.txt";
const dir = out.slice(0, out.lastIndexOf("/")) || ".";
mkdirSync(dir, { recursive: true });
writeFileSync(out, TEXT, "utf8");
