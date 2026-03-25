"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"
import { Pie, PieChart, Cell } from "recharts"

const chartData = [
  { product: "Milk", value: 275, fill: "var(--color-milk)" },
  { product: "Cheese", value: 200, fill: "var(--color-cheese)" },
  { product: "Yogurt", value: 150, fill: "var(--color-yogurt)" },
  { product: "Butter", value: 100, fill: "var(--color-butter)" },
  { product: "Ghee", value: 75, fill: "var(--color-ghee)" },
]

const chartConfig = {
  value: {
    label: "Units Sold",
  },
  milk: {
    label: "Milk",
    color: "hsl(var(--chart-1))",
  },
  cheese: {
    label: "Cheese",
    color: "hsl(var(--chart-2))",
  },
  yogurt: {
    label: "Yogurt",
    color: "hsl(var(--chart-3))",
  },
  butter: {
    label: "Butter",
    color: "hsl(var(--chart-4))",
  },
  ghee: {
    label: "Ghee",
    color: "hsl(var(--chart-5))",
  },
}

export function ProductDistributionChart() {
  return (
    <Card className="border-0 shadow-sm transition-shadow hover:shadow-lg h-full">
      <CardHeader>
        <CardTitle>Product Distribution</CardTitle>
      </CardHeader>
      <CardContent className="pb-0">
        <ChartContainer config={chartConfig} className="h-[250px] w-full">
          <PieChart>
            <ChartTooltip content={<ChartTooltipContent nameKey="product" />} />
            <Pie data={chartData} dataKey="value" nameKey="product" innerRadius={60} outerRadius={80}>
                {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                ))}
            </Pie>
            <ChartLegend
              content={<ChartLegendContent nameKey="product" />}
              className="-translate-y-2 flex-wrap gap-2 [&>*]:basis-1/4 [&>*]:justify-center"
            />
          </PieChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
