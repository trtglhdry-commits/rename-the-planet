import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Rename the Planet — one funny new name for Neptune, plus the why.
// The why leans on Neptune's own traits: the fastest winds in the solar
// system (2,100 km/h), a year that lasts 165 Earth years, discovered 1846.
const LINE =
  "Neptune is now 'Customer Service' because its 2,100 km/h winds have blown every caller away since 1846, and the hold music lasts 165 years.";

// Gate: entry.txt must be UTF-8 text of 1 to 200 characters, not only
// whitespace, a single line, with no trailing newline.
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`line must be 1-200 characters, got ${LINE.length}`);
}
if (LINE.trim().length === 0) {
  throw new Error("line must not be only whitespace");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("line must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
