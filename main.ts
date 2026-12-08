// SPDX-License-Identifier: MIT
// One-Line Memecoin Pitch — make.fun bounty
// u-ninetynine99-n-one-line-memecoin-pitch-49a12b45
//
// The entry is a single fixed text: an invented memecoin name plus a
// one-sentence pitch that only works because of the name. The program is
// deliberately deterministic: same input, same bytes, every run — no
// randomness, no clock, no network, no environment reads.

import { mkdirSync, writeFileSync } from "node:fs";

// Coin name + one-line pitch (88 chars, inside the 1–160 gate).
const ENTRY =
  "SCREENSHOT: the only coin you can own by screenshotting it. 40,000 holders, zero buyers.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} chars to /output/entry.txt`);
