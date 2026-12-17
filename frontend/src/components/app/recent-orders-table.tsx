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
  ORDERED: { label: "Ordered", bg: "bg-yellow-100 text-yellow-800 hover:bg-yellow-200" },
  IN_TRANSIT: { label: "In Transit", bg: "bg-blue-100 text-blue-800 hover:bg-blue-200" },
  DELIVERED: { label: "Delivered", bg: "bg-green-100 text-green-800 hover:bg-green-200" },
};

export function RecentOrdersTable() {
  const [orders, setOrders] = useState<any[]>([]);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await fetch(`${API_BASE_URL}/api/dashboard/recent-orders`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        if (res.ok) {
          const data = await res.json();
          setOrders(data);
        }
      } catch (error) {
        console.error("Failed to fetch recent orders:", error);
      }
    };
    fetchOrders();
  }, []);

  return (
    <Card className="border-0 shadow-sm transition-shadow hover:shadow-lg h-full">
      <CardHeader>
        <CardTitle>Recent Orders</CardTitle>
        <CardDescription>A log of recent customer orders.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Order ID</TableHead>
                <TableHead>Customer</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Date</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {orders.map((order) => {
                const statusInfo = statusMap[order.status] || { label: order.status, bg: "bg-gray-100 text-gray-800" };
                return (
                  <TableRow key={order.orderId}>
                    <TableCell className="font-medium">#{order.orderId}</TableCell>
                    <TableCell>{order.customerName}</TableCell>
                    <TableCell>₹{order.totalAmount.toFixed(2)}</TableCell>
                    <TableCell>
                      <Badge variant="outline" className={`border-0 shadow-sm whitespace-nowrap ${statusInfo.bg}`}>
                        {statusInfo.label}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right whitespace-nowrap">
                      {new Date(order.orderDate).toLocaleDateString()}
                    </TableCell>
                  </TableRow>
                );
              })}
              {orders.length === 0 && (
                <TableRow>
                  <TableCell colSpan={5} className="text-center text-muted-foreground py-4">
                    No recent orders available.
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
