// The GPS Has No Idea Where You Are — make.fun entry
// A tiny Node program with no dependencies. It writes exactly one joke —
// a single line of dialogue in the voice of a GPS unit talking to a driver
// who is completely lost — to $MAKEFUN_OUTPUT_DIR/entry.txt (or
// /output/entry.txt). Gate: UTF-8 text of 1 to 200 characters, not only
// whitespace, exactly one line. The joke stays calm and chirpy while
// sending the driver somewhere confident and wrong.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const JOKE =
  "In 400 metres, turn right into the goat field — the goat has lived here longer than the road and frankly knows the area better than I do.";

if (JOKE.trim().length === 0) {
  throw new Error("joke must not be only whitespace");
}
if (JOKE.length < 1 || JOKE.length > 200) {
  throw new Error(`joke must be 1-200 characters, got ${JOKE.length}`);
}
if (JOKE.includes("\n")) {
  throw new Error("joke must be exactly one line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, JOKE, "utf8");

// Read back and confirm the file holds exactly the joke.
const written = readFileSync(outPath, "utf8");
if (written !== JOKE) {
  throw new Error("entry.txt does not match the joke");
}
console.log(`wrote ${outPath} (${JOKE.length} characters)`);
