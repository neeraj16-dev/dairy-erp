import { SummaryCard } from '@/components/app/summary-card';
import { MilkCollectionChart } from '@/components/app/milk-collection-chart';
import { ProductDistributionChart } from '@/components/app/product-distribution-chart';
import { RecentEntriesTable } from '@/components/app/recent-entries-table';
import { StockSummaryTable } from '@/components/app/stock-summary-table';
import { DollarSign, Droplets, Package, ShoppingCart } from 'lucide-react';

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <SummaryCard
          title="Total Revenue"
          value="$45,231.89"
          change="+20.1% from last month"
          icon={DollarSign}
        />
        <SummaryCard
          title="Milk Collected"
          value="12,500 L"
          change="+15% from last month"
          icon={Droplets}
        />
        <SummaryCard
          title="Products Sold"
          value="8,345"
          change="+5.2% from last month"
          icon={ShoppingCart}
        />
        <SummaryCard
          title="Low Stock Items"
          value="12"
          change="3 items restocked"
          icon={Package}
        />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
        <div className="lg:col-span-3">
          <MilkCollectionChart />
        </div>
        <div className="lg:col-span-2">
          <ProductDistributionChart />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div>
          <RecentEntriesTable />
        </div>
        <div>
          <StockSummaryTable />
        </div>
      </div>
    </div>
  );
}
