// Post-build gates (notebook 02/03 audit): asset size budget + mailto integrity.
// Runs after `astro build` in the npm build script and in CI.
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

const BUDGET_BYTES = 80_000;
let fail = 0;

const astroDir = join(process.cwd(), "dist", "_astro");
let total = 0;
for (const f of readdirSync(astroDir)) {
  if (f.endsWith(".js") || f.endsWith(".css")) total += readFileSync(join(astroDir, f)).length;
}
console.log(`size-budget: dist/_astro js+css = ${total} bytes (budget ${BUDGET_BYTES})`);
if (total > BUDGET_BYTES) {
  console.error("SIZE BUDGET EXCEEDED");
  fail = 1;
}

function checkMailto(page, localeTag) {
  const html = readFileSync(join(process.cwd(), "dist", page), "utf8");
  const hrefs = html.match(/href="mailto:[^"]*"/g) || [];
  if (!hrefs.length) {
    console.error(`mailto: no mailto links in ${page}`);
    fail = 1;
    return;
  }
  let checked = 0;
  const before = fail;
  for (const href of hrefs) {
    const raw = href.slice('href="mailto:'.length, -1).replace(/&amp;/g, "&");
    // Bare mailto links (plain address, no brief) are legitimate; only drafts carry subject+body.
    if (!raw.includes("body=")) continue;
    checked += 1;
    const url = new URL(`mailto:${raw}`);
    const subject = url.searchParams.get("subject") ?? "";
    const body = url.searchParams.get("body") ?? "";
    const rawBody = (raw.match(/body=([^&]*)/) || [])[1] ?? "";
    if (!subject.includes(localeTag)) {
      console.error(`mailto: subject missing ${localeTag} in ${page}`);
      fail = 1;
    }
    const lines = body.split("\r\n").filter(Boolean);
    if (lines.length !== 5) {
      console.error(`mailto: body has ${lines.length} lines (expected 5) in ${page}`);
      fail = 1;
    }
    if (/\s/.test(rawBody)) {
      console.error(`mailto: body unencoded (raw whitespace) in ${page}`);
      fail = 1;
    }
  }
  if (checked === 0) {
    console.error(`mailto: no draft mailto with body= in ${page}`);
    fail = 1;
  } else if (fail === before) {
    console.log(`mailto: ${page} OK (${checked}/${hrefs.length} drafts, ${localeTag})`);
  }
}

checkMailto("contact/index.html", "[EN]");
checkMailto("es/contact/index.html", "[ES]");

process.exit(fail);
