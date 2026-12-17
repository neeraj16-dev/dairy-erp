"use client"

import { API_BASE_URL } from "@/lib/api";
import { useState, useEffect } from "react"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"

const statusMap: Record<string, { label: string; bg: string }> = {
  IN_STOCK: { label: "In Stock", bg: "bg-green-100 text-green-800 hover:bg-green-200" },
  LOW_STOCK: { label: "Low Stock", bg: "bg-yellow-100 text-yellow-800 hover:bg-yellow-200" },
  OUT_OF_STOCK: { label: "Out of Stock", bg: "bg-red-100 text-red-800 hover:bg-red-200" },
};

export function StockSummaryTable() {
  const [stock, setStock] = useState<any[]>([]);

  useEffect(() => {
    const fetchStock = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await fetch(`${API_BASE_URL}/api/dashboard/stock-summary`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        if (res.ok) {
          const data = await res.json();
          setStock(data);
        }
      } catch (error) {
        console.error("Failed to fetch stock summary:", error);
      }
    };
    fetchStock();
  }, []);

  return (
    <Card className="border-0 shadow-sm transition-shadow hover:shadow-lg h-full">
      <CardHeader>
        <CardTitle>Stock Summary</CardTitle>
        <CardDescription>Overview of current packaged inventory.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Product</TableHead>
                <TableHead>Quantity (Units)</TableHead>
                <TableHead className="text-right">Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {stock.map((item, index) => {
                const statusInfo = statusMap[item.status] || { label: item.status, bg: "bg-gray-100 text-gray-800" };
                return (
                  <TableRow key={item.productName || index}>
                    <TableCell className="font-medium">{item.productName}</TableCell>
                    <TableCell>{item.availableUnits}</TableCell>
                    <TableCell className="text-right">
                      <Badge variant="outline" className={`border-0 shadow-sm whitespace-nowrap ${statusInfo.bg}`}>
                        {statusInfo.label}
                      </Badge>
                    </TableCell>
                  </TableRow>
                );
              })}
              {stock.length === 0 && (
                <TableRow>
                  <TableCell colSpan={3} className="text-center text-muted-foreground py-4">
                    No stock data available.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  )
}
