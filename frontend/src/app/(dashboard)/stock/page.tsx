"use client";

import { MilkStockCard } from '@/components/app/milk-stock-card';
import { ProductStockTable } from '@/components/app/product-stock-table';

export default function StockPage() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-foreground">Stock Overview</h1>
      </div>

      <div>
        <h2 className="text-xl font-semibold text-foreground mb-4">Milk Stock</h2>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          <MilkStockCard title="Cow Milk" value="520 L" />
          <MilkStockCard title="Buffalo Milk" value="340 L" />
          <MilkStockCard title="Mixed Milk" value="150 L" />
          <MilkStockCard title="Other Milk" value="80 L" />
        </div>
      </div>

      <ProductStockTable />
    </div>
  );
}
