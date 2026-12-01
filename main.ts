import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Release Notes From Real Life — one-line changelog, max 160 chars.
// Patch-notes pattern: version + fixed social bug + worse regression, dry voice.
const entry =
  'v2.9.4 \u2014 Fixed apologising to furniture. Now apologises to the fridge, the lift doors, and a traffic cone, by name.';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
