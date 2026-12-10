import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "At 1% I close every app, dim the screen, and beg — my phone resigns effective immediately, right on the send button.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
