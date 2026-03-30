"use client";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface MilkStockCardProps {
  title: string;
  value: string;
  className?: string;
}

export function MilkStockCard({ title, value, className }: MilkStockCardProps) {
  return (
    <Card className={cn("shadow-sm transition-shadow hover:shadow-lg", className)}>
      <CardHeader>
        <CardTitle className="text-base font-medium text-muted-foreground">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="text-3xl font-bold">{value}</div>
      </CardContent>
    </Card>
  );
}
