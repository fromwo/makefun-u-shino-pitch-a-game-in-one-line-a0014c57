// Inkbound — Maps That Rewrite the World
// One original game pitch in a single line:
// a cartographer whose maps rewrite the world itself.
// Node 22 standard library only. No network, no dependencies.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One original sentence: the hook is a playable verb, not a genre —
// you erase a mountain on the map and the world forgets it was
// ever there. The title names the game, the dash delivers the
// concrete moment of play, and every word earns its place.
// Chosen over six other drafts: the strongest original premise
// (cartography as world-editing) with a clear, testable mechanic.
// Closest rivals: "Ghostwriter" (127 chars, author fights back —
// vivid conflict but the verb "rewrite" is vaguer than "erase"),
// and "Mothkeeper" (96 chars, moths that eat light — punchy and
// short, but a premise without a mechanic). "Secondhand Sun"
// (113 chars, selling bottled daylight at the cost of memory)
// was the most poetic, yet its trade-off is a theme, not play.
const PITCH =
  "Inkbound: you are a cartographer whose maps rewrite the world — erase a mountain, and the mountain forgets it was ever there.";

// The gate is strict: entry.txt must be 1–140 characters of UTF-8 text,
// so fail loudly here rather than shipping an invalid entry.
if (PITCH.length === 0 || PITCH.length > 140) {
  throw new Error(`pitch must be 1–140 characters, got ${PITCH.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), PITCH, "utf8");
