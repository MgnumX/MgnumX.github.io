import { test } from "node:test";
import assert from "node:assert/strict";
import { createInventory, summarizeInventory, toCsv } from "../src/scripts/inventory.mjs";

test("synthetic inventory has exactly 1,240 SKUs", () => {
  assert.equal(createInventory().length, 1240);
});

test("summary separates low stock from out of stock", () => {
  const summary = summarizeInventory(createInventory());
  assert.equal(summary.total, 1240);
  assert.equal(summary.lowStock, 23);
  assert.equal(summary.outOfStock, 8);
  assert.equal(summary.queue.length, 31);
});

test("restock queue is ordered by stock then SKU", () => {
  const { queue } = summarizeInventory(createInventory());
  for (let i = 1; i < queue.length; i += 1) {
    const prev = queue[i - 1];
    const cur = queue[i];
    assert.ok(
      prev.stock < cur.stock || (prev.stock === cur.stock && prev.sku < cur.sku),
      `queue not ordered at ${prev.sku} / ${cur.sku}`
    );
  }
  assert.ok(queue.every((p) => p.stock <= p.reorderPoint));
});

test("reorder quantity always positive and covers twice the minimum", () => {
  const { queue } = summarizeInventory(createInventory());
  for (const p of queue) {
    assert.ok(p.reorderQuantity > 0);
    assert.equal(p.reorderQuantity, p.reorderPoint * 2 - p.stock);
  }
});

test("empty dataset returns zeros", () => {
  const summary = summarizeInventory([]);
  assert.deepEqual(summary, { total: 0, lowStock: 0, outOfStock: 0, queue: [] });
});

test("CSV escapes commas, quotes and newlines", () => {
  const csv = toCsv([
    { sku: "A,1", product: 'Bolt "M8"', stock: 0, reorderPoint: 10, reorderQuantity: 20 },
  ]);
  const lines = csv.split("\n");
  assert.equal(lines[0], "sku,product,current_stock,reorder_point,reorder_quantity");
  assert.equal(lines[1], '"A,1","Bolt ""M8""",0,10,20');
});
