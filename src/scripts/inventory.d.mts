export interface InventoryProduct {
  sku: string;
  product: string;
  stock: number;
  reorderPoint: number;
}

export interface InventoryRow extends InventoryProduct {
  reorderQuantity: number;
}

export interface InventorySummary {
  total: number;
  lowStock: number;
  outOfStock: number;
  queue: InventoryRow[];
}

export function createInventory(): InventoryProduct[];
export function summarizeInventory(products: InventoryProduct[]): InventorySummary;
export function toCsv(queue: InventoryRow[]): string;
