"use client";

import { API_BASE_URL } from "@/lib/api";
import React, { useEffect, useState } from 'react';
import { MilkStockCard } from '@/components/app/milk-stock-card';
import { MilkAdjustmentTable } from '@/components/app/milk-adjustment-table';

export default function StockPage() {
  const [summary, setSummary] = useState({
    cowMilk: 0,
    buffaloMilk: 0,
    totalMilk: 0,
  });
  const [loading, setLoading] = useState(true);

  const fetchSummary = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await fetch(`${API_BASE_URL}/api/stock/summary`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      if (res.ok) {
        const data = await res.json();
        setSummary({
          cowMilk: data.cowMilk || 0,
          buffaloMilk: data.buffaloMilk || 0,
          totalMilk: data.totalMilk || 0,
        });
      }
    } catch (error) {
      console.error("Failed to fetch stock summary", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSummary();
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-foreground">Stock Overview</h1>
      </div>

      <div>
        <h2 className="text-xl font-semibold text-foreground mb-4">Milk Stock</h2>
        <div className="grid gap-6 md:grid-cols-3 lg:grid-cols-3">
          <MilkStockCard title="Cow Milk" value={loading ? '...' : `${summary.cowMilk} L`} />
          <MilkStockCard title="Buffalo Milk" value={loading ? '...' : `${summary.buffaloMilk} L`} />
          <MilkStockCard 
            title="Milk Chilling" 
            value={loading ? '...' : `${summary.totalMilk} L`} 
            className="bg-blue-200 border-blue-300 dark:bg-blue-800 dark:border-blue-700" 
          />
        </div>
      </div>

      <MilkAdjustmentTable onAdjustmentChange={fetchSummary} />
    </div>
  );
}
