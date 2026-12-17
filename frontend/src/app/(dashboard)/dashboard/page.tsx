"use client";

import { API_BASE_URL } from "@/lib/api";
import { useState, useEffect } from 'react';
import { SummaryCard } from '@/components/app/summary-card';
import { MilkCollectionChart } from '@/components/app/milk-collection-chart';
import { ProductDistributionChart } from '@/components/app/product-distribution-chart';
import { RecentOrdersTable } from '@/components/app/recent-orders-table';
import { StockSummaryTable } from '@/components/app/stock-summary-table';
import { IndianRupee, Droplets, Package, ShoppingCart } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

export default function DashboardPage() {
  const currentDate = new Date();
  const [year, setYear] = useState<string>(currentDate.getFullYear().toString());
  const [month, setMonth] = useState<string>((currentDate.getMonth() + 1).toString());

  const [summary, setSummary] = useState({
    totalRevenue: 0,
    milkCollected: 0,
    productsSold: 0,
    lowStockItems: 0
  });

  useEffect(() => {
    const fetchSummary = async () => {
      try {
        const token = localStorage.getItem('token');
        const res = await fetch(`${API_BASE_URL}/api/dashboard/summary?year=${year}&month=${month}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        if (res.ok) {
          const data = await res.json();
          setSummary({
            totalRevenue: data.totalRevenue || 0,
            milkCollected: data.milkCollected || 0,
            productsSold: data.productsSold || 0,
            lowStockItems: data.lowStockItems || 0
          });
        }
      } catch (error) {
        console.error('Failed to fetch summary:', error);
      }
    };
    fetchSummary();
  }, [year, month]);

  return (
    <div className="space-y-6">
      <Card className="border shadow-sm bg-slate-50/10">
        <CardHeader className="pb-4">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <CardTitle className="text-xl">Dashboard Summary</CardTitle>
            <div className="flex items-center gap-3">
              <Select value={year} onValueChange={setYear}>
                <SelectTrigger className="w-[110px] bg-white">
                  <SelectValue placeholder="Year" />
                </SelectTrigger>
                <SelectContent>
                  {["2024", "2025", "2026", "2027"].map((y) => (
                    <SelectItem key={y} value={y}>{y}</SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={month} onValueChange={setMonth}>
                <SelectTrigger className="w-[140px] bg-white">
                  <SelectValue placeholder="Month" />
                </SelectTrigger>
                <SelectContent className="max-h-[300px]">
                  {Array.from({ length: 12 }, (_, i) => i + 1).map((m) => (
                    <SelectItem key={m} value={m.toString()}>
                      {new Date(0, m - 1).toLocaleString('default', { month: 'long' })}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <SummaryCard
              title="Total Revenue"
              value={`₹${summary.totalRevenue.toFixed(2)}`}
              change="This Month"
              icon={IndianRupee}
            />
            <SummaryCard
              title="Milk Collected"
              value={`${summary.milkCollected} L`}
              change="This Month"
              icon={Droplets}
            />
            <SummaryCard
              title="Products Sold"
              value={summary.productsSold.toString()}
              change="This Month"
              icon={ShoppingCart}
            />
            <SummaryCard
              title="Low Stock Items"
              value={summary.lowStockItems.toString()}
              change="Needs Attention"
              icon={Package}
            />
          </div>
        </CardContent>
      </Card>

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
          <RecentOrdersTable />
        </div>
        <div>
          <StockSummaryTable />
        </div>
      </div>
    </div>
  );
}
