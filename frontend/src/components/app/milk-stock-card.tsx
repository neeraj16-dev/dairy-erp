"use client";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

interface MilkStockCardProps {
  title: string;
  value: string;
}

export function MilkStockCard({ title, value }: MilkStockCardProps) {
  return (
    <Card className="shadow-sm transition-shadow hover:shadow-lg">
      <CardHeader>
        <CardTitle className="text-base font-medium text-muted-foreground">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="text-3xl font-bold">{value}</div>
      </CardContent>
    </Card>
  );
}
