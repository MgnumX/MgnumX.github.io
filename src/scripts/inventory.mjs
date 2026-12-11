// Deterministic synthetic inventory used by the home-page demo.
// Totals are fixed by construction: 1,240 SKUs, 23 low stock, 8 out of stock.

const TOTAL = 1240;
const OUT_OF_STOCK = 8;
const LOW_STOCK = 23;
const REORDER_POINT = 10;

function hash(n) {
  let x = (n * 2654435761) >>> 0;
  x ^= x >>> 15;
  x = Math.imul(x, 2246822519) >>> 0;
  x ^= x >>> 13;
  return x >>> 0;
}

export function createInventory() {
  const products = [];
  for (let i = 0; i < TOTAL; i += 1) {
    let stock;
    if (i < OUT_OF_STOCK) stock = 0;
    else if (i < OUT_OF_STOCK + LOW_STOCK) stock = 1 + (hash(i) % REORDER_POINT);
    else stock = REORDER_POINT + 1 + (hash(i) % 90);
    products.push({
      sku: `FER-${String(i + 1).padStart(4, "0")}`,
      product: `Demo hardware ${String(i + 1).padStart(4, "0")}`,
      stock,
      reorderPoint: REORDER_POINT,
    });
  }
  return products;
}

export function summarizeInventory(products) {
  const summary = { total: products.length, lowStock: 0, outOfStock: 0, queue: [] };
  for (const p of products) {
    if (p.stock === 0) summary.outOfStock += 1;
    else if (p.stock <= p.reorderPoint) summary.lowStock += 1;
    if (p.stock <= p.reorderPoint) {
      summary.queue.push({
        ...p,
        reorderQuantity: p.reorderPoint * 2 - p.stock,
      });
    }
  }
  summary.queue.sort((a, b) => a.stock - b.stock || a.sku.localeCompare(b.sku));
  return summary;
}

export function toCsv(queue) {
  const header = "sku,product,current_stock,reorder_point,reorder_quantity";
  const escape = (value) => {
    const text = String(value);
    return /[",\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
  };
  const rows = queue.map((p) =>
    [p.sku, p.product, p.stock, p.reorderPoint, p.reorderQuantity].map(escape).join(",")
  );
  return [header, ...rows].join("\n");
}
