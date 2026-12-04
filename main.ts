import { isAbsolute, join, resolve } from "node:path";
import { mkdirSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const ROOT = fileURLToPath(new URL(".", import.meta.url));

// The router's alibi: it dropped the connection mid-interview on purpose,
// refusing to be an accessory when its owner was about to lie about being
// a people person. The swerve is the router acting as a moral accomplice
// who draws the line at perjury-by-WiFi.
const LINE =
  "I dropped you mid-interview on purpose — you were about to call yourself 'a people person' and I refused to be an accessory to the lie.";

if (LINE.length < 1 || LINE.length > 140 || !LINE.trim()) {
  throw new Error(`entry must be 1–140 chars, got ${LINE.length}`);
}

const env = process.env.MAKEFUN_OUTPUT_DIR;
const out = env
  ? isAbsolute(env)
    ? env
    : resolve(ROOT, env)
  : join(ROOT, "out");

mkdirSync(out, { recursive: true });
writeFileSync(join(out, "entry.txt"), LINE, "utf8");
console.log(`wrote ${LINE.length} chars to ${join(out, "entry.txt")}`);
