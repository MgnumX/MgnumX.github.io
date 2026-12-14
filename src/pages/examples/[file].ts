import type { APIRoute } from "astro";
import { createInventory, summarizeInventory, toCsv } from "../../scripts/inventory.mjs";

export function getStaticPaths() {
  const rows = createInventory();
  const input = [
    "sku,product,current_stock,reorder_point",
    ...rows.map(({ sku, product, stock, reorderPoint }) => [sku, product, stock, reorderPoint].join(",")),
  ].join("\n");
  return [
    { params: { file: "inventory.csv" }, props: { data: input } },
    { params: { file: "restock.csv" }, props: { data: toCsv(summarizeInventory(rows).queue) } },
  ];
}

export const GET: APIRoute<{ data: string }> = ({ props }) =>
  new Response(props.data, { headers: { "Content-Type": "text/csv; charset=utf-8" } });
