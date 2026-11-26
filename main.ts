// One-Line Robot Wedding Vows
// Event: u-kreutzx-one-line-robot-wedding-vows-a154ba4b
// Writes a single line of robot wedding vows to /output/entry.txt.
// No network, standard library only. Node 22+.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const VOW =
  "I promise to love you through every firmware update, even the ones that brick us both.";

const OUTPUT_PATH = "/output/entry.txt";

mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, VOW, "utf8");
