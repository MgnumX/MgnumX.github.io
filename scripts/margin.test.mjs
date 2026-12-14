import { test } from "node:test";
import assert from "node:assert/strict";
import { calculate, formatters } from "../src/scripts/margin.ts";

const base = { price: "800", vendor: "250", extra: "25", hours: "3", hourly: "25", target: "40" };
const run = (overrides = {}) => calculate({ ...base, ...overrides });

test("the agency keeps $450 after all direct costs, with distinct denominators", () => {
  const r = run();
  assert.equal(r.cost, 35000);
  assert.equal(r.contribution, 45000);
  assert.equal(r.margin, 450 / 800);
  assert.equal(r.markup, 450 / 350);
  assert.equal(r.minimum, 58334);
  assert.equal(r.gap, 21666);
  assert.equal(formatters("es").money(r.minimum), "US$583,34");
  assert.equal(formatters("en").percent(r.markup), "128.57%");
});

test("loss and break-even keep their signs", () => {
  const loss = run({ price: "300" });
  assert.equal(loss.contribution, -5000);
  assert.equal(formatters("es").money(loss.contribution), "−US$50");
  assert.equal(formatters("en").percent(loss.margin), "−16.67%");
  assert.equal(run({ price: "350" }).contribution, 0);
  assert.equal(run({ price: "350", target: "0" }).gap, 0);
});

test("reject empty, grouped, negative, out of range and undefined scenarios", () => {
  for (const key of Object.keys(base)) {
    for (const input of ["", "  ", "NaN", "12x", "1e2", "-3", "1,000", "1.200,05", "0.009", "1000000"]) {
      assert.deepEqual(run({ [key]: input }), { ok: false, invalid: [key] });
    }
  }
  assert.deepEqual(run({ price: "0", target: "100" }).invalid, ["price", "target"]);
  assert.equal(run({ vendor: "0", extra: "0", hourly: "0" }).ok, false);
  assert.equal(run({ vendor: "0", extra: "0", hours: "0" }).ok, false);
  assert.equal(run({ hours: "10000" }).ok, false);
});

test("accept decimal commas, round the time cost once and allow a revised quote", () => {
  assert.equal(run({ vendor: "450" }).cost, 55000);
  assert.equal(run({ vendor: "529,50" }).cost, 62950);
  assert.equal(run({ hours: ",5", hourly: "25.01" }).timeCost, 1251);
  assert.equal(run({ hours: "3,75", hourly: "0" }).timeCost, 0);
});

test("the proposed cent always meets the target and one cent less misses it", () => {
  for (const target of ["0", "0.01", "29", "30", "33.33", "40", "50", "75", "99.99"]) {
    for (const vendor of ["0.01", "0.07", "99", "250", "999999.99"]) {
      const r = run({ target, vendor, extra: "0", hours: "0" });
      // Independent exact comparison even when re-multiplication exceeds 2^53.
      const [minimum, cost, rate] = [r.minimum, r.cost, r.target].map(BigInt);
      const meets = price => (price - cost) * 10000n >= price * rate;
      assert.ok(meets(minimum));
      assert.ok(!meets(minimum - 1n));
    }
  }
});
