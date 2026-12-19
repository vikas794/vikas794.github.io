// Asserts Lighthouse category scores for one or more JSON reports.
// Usage: node scripts/check-lighthouse.mjs lh-home.json [more.json ...]
import { readFile } from "node:fs/promises";
import path from "node:path";

const perfMin = Number(process.env.LH_PERF_MIN ?? 0.9);
const a11yMin = Number(process.env.LH_A11Y_MIN ?? 0.95);
const seoMin = Number(process.env.LH_SEO_MIN ?? 1.0);
const bpMin = Number(process.env.LH_BP_MIN ?? 0.9);

const files = process.argv.slice(2);
if (files.length === 0) {
  console.error("Usage: node scripts/check-lighthouse.mjs <report.json> [...]");
  process.exit(1);
}

let failed = false;
for (const file of files) {
  const report = JSON.parse(await readFile(path.resolve(file), "utf8"));
  const score = (key) => Math.round((report.categories?.[key]?.score ?? 0) * 100);
  const perf = score("performance");
  const a11y = score("accessibility");
  const seo = score("seo");
  const bp = score("best-practices");
  const label = path.basename(file);
  console.log(`${label}: performance ${perf} · accessibility ${a11y} · best-practices ${bp} · seo ${seo}`);
  if (perf < perfMin * 100) {
    console.error(`  FAIL performance ${perf} < ${perfMin * 100}`);
    failed = true;
  }
  if (a11y < a11yMin * 100) {
    console.error(`  FAIL accessibility ${a11y} < ${a11yMin * 100}`);
    failed = true;
  }
  if (bp < bpMin * 100) {
    console.error(`  FAIL best-practices ${bp} < ${bpMin * 100}`);
    failed = true;
  }
  if (seo < seoMin * 100) {
    console.error(`  FAIL seo ${seo} < ${seoMin * 100}`);
    failed = true;
  }
}

if (failed) process.exit(1);
console.log("Lighthouse budgets passed.");
