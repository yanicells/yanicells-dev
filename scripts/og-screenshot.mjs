// Regenerates the social preview images from the live homepage (1200x630).
// Usage: node scripts/og-screenshot.mjs [url]   (default: https://yanicells.dev)
// Uses the locally installed Chrome, so it adds no dependencies. Set CHROME to override.
import { copyFileSync } from "node:fs";
import { execFileSync } from "node:child_process";

const url = process.argv[2] ?? "https://yanicells.dev";
const chrome =
  process.env.CHROME ??
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const out = new URL("../app/opengraph-image.png", import.meta.url).pathname;

// The virtual time budget lets fonts and the opening animation settle first.
execFileSync(chrome, [
  "--headless=new",
  "--disable-gpu",
  "--hide-scrollbars",
  "--force-device-scale-factor=1",
  "--window-size=1200,630",
  "--virtual-time-budget=10000",
  `--screenshot=${out}`,
  url,
], { stdio: "ignore" });

copyFileSync(out, new URL("../app/twitter-image.png", import.meta.url).pathname);
console.log(`Saved ${out} and twitter-image.png from ${url}`);
