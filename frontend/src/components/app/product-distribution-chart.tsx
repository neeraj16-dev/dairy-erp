"use client"

import { API_BASE_URL } from "@/lib/api";
import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"
import { Pie, PieChart, Cell } from "recharts"

const COLORS = [
  "hsl(var(--chart-1))",
  "hsl(var(--chart-2))",
  "hsl(var(--chart-3))",
  "hsl(var(--chart-4))",
  "hsl(var(--chart-5))",
  "hsl(var(--chart-6, 220 70% 50%))",
  "hsl(var(--chart-7, 160 60% 45%))",
];

export function ProductDistributionChart() {
  const [chartData, setChartData] = useState<{ productName: string, unitsSold: number, fill: string }[]>([])
  const [chartConfig, setChartConfig] = useState<Record<string, any>>({
    unitsSold: { label: "Units Sold" }
  })

  useEffect(() => {
    const fetchDistribution = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await fetch(`${API_BASE_URL}/api/dashboard/product-distribution`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        if (res.ok) {
          const data = await res.json();
          const formattedData = data.map((item: any, index: number) => ({
            productName: item.productName,
            unitsSold: item.unitsSold,
            fill: COLORS[index % COLORS.length]
          }));
          setChartData(formattedData);

          const newConfig: Record<string, any> = { unitsSold: { label: "Units Sold" } };
          formattedData.forEach((item: any) => {
             newConfig[item.productName] = {
               label: item.productName,
               color: item.fill
             };
          });
          setChartConfig(newConfig);
        }
      } catch (error) {
        console.error("Failed to fetch product distribution:", error);
      }
    };
    fetchDistribution();
  }, []);

  return (
    <Card className="border-0 shadow-sm transition-shadow hover:shadow-lg h-full">
      <CardHeader>
        <CardTitle>Product Distribution</CardTitle>
      </CardHeader>
      <CardContent className="pb-0">
        <ChartContainer config={chartConfig} className="h-[250px] w-full">
          <PieChart>
            <ChartTooltip content={<ChartTooltipContent nameKey="productName" />} />
            <Pie data={chartData} dataKey="unitsSold" nameKey="productName" innerRadius={60} outerRadius={80}>
                {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                ))}
            </Pie>
            <ChartLegend
              content={<ChartLegendContent nameKey="productName" />}
              className="-translate-y-2 flex-wrap gap-2 [&>*]:basis-1/4 [&>*]:justify-center"
            />
          </PieChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
