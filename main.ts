// SPDX-License-Identifier: MIT
import { mkdirSync, writeFileSync } from "node:fs";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(
  (process.env.MAKEFUN_OUTPUT_DIR || "/output") + "/entry.txt",
  "Sorry I'm late — I got stuck behind a funeral procession and felt too guilty to overtake the deceased.\n",
);
