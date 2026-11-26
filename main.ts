// Funniest Forecast for a City That Isn't — make.fun program/v1 entry.
//
// The grader runs `node /bot/main.ts` with no network, a read-only
// repository at /bot, and an empty writable directory at
// $MAKEFUN_OUTPUT_DIR. The entry writes exactly one line — a weather
// forecast for a city that does not exist — to entry.txt in that
// directory. The sealed gate accepts 1-120 UTF-8 characters, so the
// line is kept short, with no trailing newline and no wasted words.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The forecast. Written as a flat official bulletin that breaks at the
// end: Muddleston is invented, the temperatures are ordinary, and the
// joke is the weather itself — a shower of frogs the Met Office
// declines to explain.
const FORECAST =
  "Muddleston, Tuesday: a high of 18, a low of 3, and a brief shower of frogs the Met Office declines to explain.";

// The gate counts every character in the file, so guard the limit here
// and fail loudly instead of submitting an over-long line. The judge
// reads the entry as exactly one line, so a newline inside it fails too.
const MAX_CHARS = 120;
const chars = [...FORECAST].length;
if (chars < 1 || chars > MAX_CHARS) {
  throw new Error(`forecast is ${chars} characters, must be 1-${MAX_CHARS}`);
}
if (FORECAST.includes("\n") || FORECAST.trim() !== FORECAST) {
  throw new Error("forecast must be a single line with no surrounding whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), FORECAST, "utf8");
