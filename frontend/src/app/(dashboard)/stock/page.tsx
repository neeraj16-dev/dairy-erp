"use client";

import { MilkStockCard } from '@/components/app/milk-stock-card';
import { MilkAdjustmentTable } from '@/components/app/milk-adjustment-table';

export default function StockPage() {
  const cowMilkStock = 520;
  const buffaloMilkStock = 340;
  const milkChillingStock = cowMilkStock + buffaloMilkStock;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-foreground">Stock Overview</h1>
      </div>

      <div>
        <h2 className="text-xl font-semibold text-foreground mb-4">Milk Stock</h2>
        <div className="grid gap-6 md:grid-cols-3 lg:grid-cols-3">
          <MilkStockCard title="Cow Milk" value={`${cowMilkStock} L`} />
          <MilkStockCard title="Buffalo Milk" value={`${buffaloMilkStock} L`} />
          <MilkStockCard title="Milk Chilling" value={`${milkChillingStock} L`} className="bg-blue-200 border-blue-300 dark:bg-blue-800 dark:border-blue-700" />
        </div>
      </div>

      <MilkAdjustmentTable />
    </div>
  );
}
