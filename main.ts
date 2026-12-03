// Seven-Day Desk-Break Plan — make.fun entry.
// Writes the plan text to entry.txt in the output directory.
// Deterministic, no network. Gate: 1-1000 UTF-8 characters.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = `7-Day Desk-Break Plan. No equipment; stop if anything hurts. Daily opener: look 20 feet away 20s, then 4 slow breaths (in 4, out 6).
Day 1, 10:30 Neck: chin tucks x6; ear-to-shoulder 15s/side; shoulder rolls x8. For neck/shoulder tension.
Day 2, 14:00 Eyes/wrists: palm closed eyes 30s; wrist circles x8 each way; finger spreads x10. For eye strain, typing wrists.
Day 3, 10:30 Back: seated cat-cow x6; gentle seated twist 15s/side; stand, walk 1 min. For lower-back stiffness.
Day 4, 15:00 Posture: sit tall, feet flat, shoulders down 20s; clasp hands behind back, open chest 20s; chin tucks x5. Anti-slouch.
Day 5, 11:00 Shoulders: cross-body arm stretch 20s/side; blade squeezes x10; slow neck half-circles x4. For shoulder knots.
Day 6, 14:30 Hips/legs: hip-flexor stretch 20s/side, holding desk; calf raises x12; march in place 30s. For hip tightness.
Day 7, 10:00 Reset: reach overhead 15s; side bends x4/side; box breathing x4 (in 4, hold 4, out 4, hold 4). Whole-body reset.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log([...ENTRY].length);
