// Atomic fitness function (notebook 02 audit): locale-key drift canary.
// Node ESM cannot import extensionless .ts without a loader, so this gate
// reads the data sources as text and asserts en/es key counts stay balanced.
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

const DATA_DIR = join(process.cwd(), "src", "data");

test("i18n parity: en and es key counts match in every data file", () => {
  const files = readdirSync(DATA_DIR).filter((f) => f.endsWith(".ts"));
  assert.ok(files.length > 0, "no data files found");
  const mismatches = [];
  for (const f of files) {
    const src = readFileSync(join(DATA_DIR, f), "utf8");
    // Key position only (line start): mid-line "es:" in Spanish prose is not a key.
    const en = (src.match(/^\s*en:/gm) || []).length;
    const es = (src.match(/^\s*es:/gm) || []).length;
    if (en !== es) mismatches.push(`${f}: en=${en} es=${es}`);
  }
  assert.deepEqual(mismatches, [], `locale key drift -> ${mismatches.join("; ")}`);
});

test("i18n parity: contact.ts keeps 4 briefs x 2 locales", () => {
  const src = readFileSync(join(DATA_DIR, "contact.ts"), "utf8");
  // Each brief declares one en: [ and one es: [ array; `subjects` uses strings, not arrays.
  const enArrays = (src.match(/^\s*en: \[/gm) || []).length;
  const esArrays = (src.match(/^\s*es: \[/gm) || []).length;
  assert.equal(enArrays, 4, `expected 4 en question arrays in QUESTIONS, found ${enArrays}`);
  assert.equal(esArrays, 4, `expected 4 es question arrays in QUESTIONS, found ${esArrays}`);
});
