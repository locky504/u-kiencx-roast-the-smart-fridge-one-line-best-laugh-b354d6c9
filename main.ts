// Roast the Smart Fridge: One Line, Best Laugh Wins
// make.fun bounty u-kiencx-roast-the-smart-fridge-one-line-best-laugh-b354d6c9
//
// The entry is a single roast line, at most 160 characters, of a smart home
// gadget. This program writes that line to /output/entry.txt (the harness
// output directory; OUTPUT_DIR overrides it for local runs) and prints it.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The roast: the fridge's built-in camera as a snitch. Setup is a real
// behaviour (internal cameras on smart fridges), the turn escalates from
// apps to the one witness nobody wants involved. Verified: one line,
// 128 characters, inside the 160-character cap.
const ENTRY =
  "My fridge's camera caught me eating cake at 2am and sent the footage to my health app, my watch, and \u2014 worst of all \u2014 my mother.";

const MAX_CHARS = 160;

function main(): void {
  const line = ENTRY.trim();

  if (line.length === 0) {
    throw new Error("entry is empty");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (line.length > MAX_CHARS) {
    throw new Error(
      `entry is ${line.length} characters, over the ${MAX_CHARS} limit`,
    );
  }

  const outDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), line, "utf8");

  console.log(line);
  console.error(`entry written (${line.length} chars, limit ${MAX_CHARS})`);
}

main();
