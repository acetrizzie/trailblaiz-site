#!/usr/bin/env node
/**
 * Lightweight performance budget gate for CI.
 * Checks public assets and package weight signals without a full Next build.
 */
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const limits = {
  logoWebpBytes: 12_000,
  logoPng144Bytes: 40_000,
};

let failed = false;
function check(label, actual, max) {
  const ok = actual <= max;
  console.log(`${ok ? "OK" : "FAIL"} ${label}: ${actual} (max ${max})`);
  if (!ok) failed = true;
}

const webp = path.join(root, "public/trailblaiz-logo.webp");
const png = path.join(root, "public/trailblaiz-logo-144.png");
if (!fs.existsSync(webp) || !fs.existsSync(png)) {
  console.error("Missing optimized logo assets");
  process.exit(1);
}
check("trailblaiz-logo.webp", fs.statSync(webp).size, limits.logoWebpBytes);
check("trailblaiz-logo-144.png", fs.statSync(png).size, limits.logoPng144Bytes);

const pkg = JSON.parse(fs.readFileSync(path.join(root, "package.json"), "utf8"));
const heavy = ["moment", "lodash", "jquery", "axios"].filter((d) => pkg.dependencies?.[d] || pkg.devDependencies?.[d]);
if (heavy.length) {
  console.error("FAIL unexpected heavy deps:", heavy.join(", "));
  failed = true;
} else {
  console.log("OK no banned heavy dependencies");
}

process.exit(failed ? 1 : 0);
