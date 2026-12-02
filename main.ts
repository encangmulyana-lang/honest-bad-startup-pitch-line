// The Most Honest 1-Sentence Pitch for a Bad Startup — one-line entry.
//
// Writes one honest startup pitch line to /output/entry.txt for make.fun's
// The Most Honest 1-Sentence Pitch for a Bad Startup bounty.
//
// Deterministic: no wall clock, no randomness, no network, and no
// files outside this repository. Every run writes the same bytes.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The entry is exactly 136 characters: inside the gate's 1-160 range.
// It is written with no trailing newline, so entry.txt holds the
// line alone and nothing else.
// Verified locally: two runs write byte-identical output.
const LINE = "Our AI-powered smart water bottle tracks every sip, syncs to the cloud, and costs $199 to solve a problem your $2 bottle already solved.";

const OUTPUT_PATH = "/output/entry.txt";

mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, LINE, { encoding: "utf-8" });
