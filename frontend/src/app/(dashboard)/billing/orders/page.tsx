"use client";

import { API_BASE_URL } from "@/lib/api";
import React, { useState, useEffect } from "react";
import { Check, Truck, CheckCircle2, ChevronDown, PackageOpen, Download, Eye, Calendar, CalendarDays, BarChart, X } from "lucide-react";
import { cn } from "@/lib/utils";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface OrderSummary {
  totalRevenue: number;
  totalOrders: number;
  orderedCount: number;
  inTransitCount: number;
  deliveredCount: number;
  totalProductsSold: number;
}

interface OrderItem {
  id: number;
  productName: string;
  quantity: number;
  price: number;
}

interface Order {
  id: number;
  orderDate: string;
  customerName: string;
  phone: string;
  address: string;
  totalAmount: number;
  status: "ORDERED" | "IN_TRANSIT" | "DELIVERED";
  deliveredDate: string | null;
  deliveryBoyName: string | null;
  items: OrderItem[];
}

interface Employee {
  id: number;
  name: string;
  employeeId: string;
  role: string;
}

export default function OnlineOrdersPage() {
  const { toast } = useToast();

  const [summary, setSummary] = useState<OrderSummary>({
    totalRevenue: 0,
    totalOrders: 0,
    orderedCount: 0,
    inTransitCount: 0,
    deliveredCount: 0,
    totalProductsSold: 0,
  });
  const [orders, setOrders] = useState<Order[]>([]);
  const [deliveryBoys, setDeliveryBoys] = useState<Employee[]>([]);

  // Filter state
  const currentDate = new Date();
  const [yearFilter, setYearFilter] = useState<string>(currentDate.getFullYear().toString());
  const [monthFilter, setMonthFilter] = useState<string>((currentDate.getMonth() + 1).toString());
  const [statusFilter, setStatusFilter] = useState<string>("ALL");
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  // Pagination State
  const [page, setPage] = useState(0);
  const [size, setSize] = useState(10);
  const [totalPages, setTotalPages] = useState(1);
  // Modal State
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  const [isAssignOpen, setIsAssignOpen] = useState(false);
  const [orderToAssign, setOrderToAssign] = useState<Order | null>(null);
  const [selectedDeliveryBoyId, setSelectedDeliveryBoyId] = useState<string>("");
  const [isAssigning, setIsAssigning] = useState(false);

  // Fetch Summary (Depends only on year and month)
  useEffect(() => {
    const fetchSummary = async () => {
      try {
        const token = localStorage.getItem("token");
        const url = `${API_BASE_URL}/api/orders/admin/summary?year=${yearFilter}&month=${monthFilter}`;
        const res = await fetch(url, {
          headers: { Authorization: `Bearer ${token}` }
        });
        if (res.ok) {
          const data = await res.json();
          setSummary(data);
        }
      } catch (err) {
        console.error("Failed to fetch order summary", err);
      }
    };
    fetchSummary();
  }, [yearFilter, monthFilter, refreshTrigger]);

  // Fetch Orders (Depends on year, month, status, page, size)
  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const token = localStorage.getItem("token");
        const url = new URL(`${API_BASE_URL}/api/orders/admin`);
        url.searchParams.append("page", page.toString());
        url.searchParams.append("size", size.toString());
        url.searchParams.append("year", yearFilter);
        url.searchParams.append("month", monthFilter);
        if (statusFilter !== "ALL") {
          url.searchParams.append("status", statusFilter);
        }

        const res = await fetch(url.toString(), {
          headers: { Authorization: `Bearer ${token}` }
        });
        if (res.ok) {
          const data = await res.json();
          const fetchedOrders = Array.isArray(data) ? data : data.content || data.data || [];
          setOrders(fetchedOrders);
          if (!Array.isArray(data) && data.totalPages !== undefined) {
             setTotalPages(data.totalPages);
          } else {
             setTotalPages(1);
          }
        } else {
          setOrders([]);
          setTotalPages(1);
        }
      } catch (err) {
        console.error("Failed to fetch orders", err);
        setOrders([]);
        setTotalPages(1);
      }
    };
    fetchOrders();
  }, [yearFilter, monthFilter, statusFilter, refreshTrigger, page, size]);

  // Reset page when filters change
  useEffect(() => {
    setPage(0);
  }, [yearFilter, monthFilter, statusFilter]);

  const handleOpenDetails = (order: Order) => {
    setSelectedOrder(order);
    setIsDetailsOpen(true);
  };

  const handleOpenAssign = async (order: Order) => {
    setOrderToAssign(order);
    setSelectedDeliveryBoyId("");
    // Fetch Delivery Boys
    try {
      const token = localStorage.getItem("token");
      const res = await fetch(`${API_BASE_URL}/api/employees/role/delivery`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (res.ok) {
        const data = await res.json();
        const boys = Array.isArray(data) ? data : data.content || data.data || [];
        setDeliveryBoys(boys);
      }
    } catch (err) {
      console.error("Failed to fetch delivery boys", err);
      toast({ title: "Error", description: "Failed to fetch delivery employees", variant: "destructive" });
    }
    setIsAssignOpen(true);
  };

  const handleAssignSubmit = async () => {
    if (!orderToAssign || !selectedDeliveryBoyId) return;
    setIsAssigning(true);
    try {
      const token = localStorage.getItem("token");
      const res = await fetch(`${API_BASE_URL}/api/orders/admin/${orderToAssign.id}/status`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
          status: "IN_TRANSIT",
          deliveryBoyId: parseInt(selectedDeliveryBoyId, 10)
        })
      });

      if (res.ok) {
        toast({ title: "Order Dispatched", description: "Delivery boy assigned and order dispatched." });
        setRefreshTrigger(prev => prev + 1);
        setIsAssignOpen(false);
      } else {
        toast({ title: "Action Failed", description: "Could not assign delivery boy.", variant: "destructive" });
      }
    } catch (error) {
      console.error(error);
      toast({ title: "Error", description: "An error occurred.", variant: "destructive" });
    } finally {
      setIsAssigning(false);
    }
  };

  const handleMarkDelivered = async (order: Order) => {
    try {
      const token = localStorage.getItem("token");
      const res = await fetch(`${API_BASE_URL}/api/orders/admin/${order.id}/status?status=DELIVERED`, {
        method: "PATCH",
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      if (res.ok) {
        toast({ title: "Order Delivered", description: "Order marked as delivered." });
        setRefreshTrigger(prev => prev + 1);
      } else {
        toast({ title: "Action Failed", description: "Could not mark order as delivered.", variant: "destructive" });
      }
    } catch (error) {
      console.error(error);
      toast({ title: "Error", description: "An error occurred.", variant: "destructive" });
    }
  };

  const statusMap: Record<string, { label: string; badge: string }> = {
    ORDERED: { label: "Ordered", badge: "bg-yellow-100 text-yellow-800 hover:bg-yellow-200" },
    IN_TRANSIT: { label: "Out for Delivery", badge: "bg-blue-100 text-blue-800 hover:bg-blue-200" },
    DELIVERED: { label: "Delivered", badge: "bg-green-100 text-green-800 hover:bg-green-200" },
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Online Orders</h1>
          <p className="text-muted-foreground mt-1 text-sm">Manage incoming orders, dispatch, and track deliveries</p>
        </div>

        {/* FILTERS SECTION */}
        <div className="flex flex-wrap items-center gap-3">
          <Select value={yearFilter} onValueChange={setYearFilter}>
            <SelectTrigger className="w-[110px] bg-white rounded-full shadow-sm border-0 h-11 focus:ring-0">
              <SelectValue placeholder="Year" />
            </SelectTrigger>
            <SelectContent>
              {["2024", "2025", "2026", "2027"].map(year => (
                <SelectItem key={year} value={year}>{year}</SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={monthFilter} onValueChange={setMonthFilter}>
            <SelectTrigger className="w-[140px] bg-white rounded-full shadow-sm border-0 h-11 focus:ring-0">
              <SelectValue placeholder="Month" />
            </SelectTrigger>
            <SelectContent className="max-h-[300px]">
              <SelectItem value="1">January</SelectItem>
              <SelectItem value="2">February</SelectItem>
              <SelectItem value="3">March</SelectItem>
              <SelectItem value="4">April</SelectItem>
              <SelectItem value="5">May</SelectItem>
              <SelectItem value="6">June</SelectItem>
              <SelectItem value="7">July</SelectItem>
              <SelectItem value="8">August</SelectItem>
              <SelectItem value="9">September</SelectItem>
              <SelectItem value="10">October</SelectItem>
              <SelectItem value="11">November</SelectItem>
              <SelectItem value="12">December</SelectItem>
            </SelectContent>
          </Select>

          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-[160px] bg-white rounded-full shadow-sm border-0 h-11 focus:ring-0">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="ALL">All Status</SelectItem>
              <SelectItem value="ORDERED">Ordered</SelectItem>
              <SelectItem value="IN_TRANSIT">Out for Delivery</SelectItem>
              <SelectItem value="DELIVERED">Delivered</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* SUMMARY CARDS SECTION */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        <Card className="shadow-sm border-0 bg-white">
          <CardContent className="p-4 flex flex-col justify-center items-center h-full">
            <span className="text-sm font-medium text-muted-foreground mb-1 text-center">Total Revenue</span>
            <span className="text-2xl font-bold tracking-tight text-primary">₹{summary.totalRevenue.toFixed(2)}</span>
          </CardContent>
        </Card>
        <Card className="shadow-sm border-0 bg-white">
          <CardContent className="p-4 flex flex-col justify-center items-center h-full relative overflow-hidden">
            <div className="absolute -right-4 -bottom-4 opacity-5">
              <PackageOpen className="w-20 h-20" />
            </div>
            <span className="text-sm font-medium text-muted-foreground mb-1 text-center">Total Orders</span>
            <span className="text-2xl font-bold tracking-tight text-slate-800">{summary.totalOrders}</span>
          </CardContent>
        </Card>
        <Card className="shadow-sm border-0 bg-yellow-50/50">
          <CardContent className="p-4 flex flex-col justify-center items-center h-full">
            <span className="text-sm font-medium text-yellow-800 mb-1 text-center">Ordered Status</span>
            <span className="text-2xl font-bold tracking-tight text-yellow-600">{summary.orderedCount}</span>
          </CardContent>
        </Card>
        <Card className="shadow-sm border-0 bg-blue-50/50">
          <CardContent className="p-4 flex flex-col justify-center items-center h-full">
            <span className="text-sm font-medium text-blue-800 mb-1 text-center">Out for Delivery</span>
            <span className="text-2xl font-bold tracking-tight text-blue-600">{summary.inTransitCount}</span>
          </CardContent>
        </Card>
        <Card className="shadow-sm border-0 bg-green-50/50">
          <CardContent className="p-4 flex flex-col justify-center items-center h-full">
            <span className="text-sm font-medium text-green-800 mb-1 text-center">Delivered Status</span>
            <span className="text-2xl font-bold tracking-tight text-green-600">{summary.deliveredCount}</span>
          </CardContent>
        </Card>
        <Card className="shadow-sm border-0 bg-white">
          <CardContent className="p-4 flex flex-col justify-center items-center h-full">
            <span className="text-sm font-medium text-muted-foreground mb-1 text-center">Products Sold</span>
            <span className="text-2xl font-bold tracking-tight text-slate-800">{summary.totalProductsSold}</span>
          </CardContent>
        </Card>
      </div>

      {/* ORDERS TABLE SECTION */}
      <Card className="shadow-sm overflow-hidden border-0">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader className="bg-slate-50/80">
              <TableRow>
                <TableHead>Order ID</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Customer</TableHead>
                <TableHead>Phone</TableHead>
                <TableHead className="min-w-[150px]">Address</TableHead>
                <TableHead>Total Amount</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Delivery Info</TableHead>
                <TableHead className="text-center w-[160px]">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {orders.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={9} className="text-center py-10 text-muted-foreground">
                    <PackageOpen className="mx-auto h-8 w-8 text-muted-foreground/50 mb-3" />
                    No orders found for the selected criteria.
                  </TableCell>
                </TableRow>
              ) : (
                orders.map(order => {
                  const statusInfo = statusMap[order.status] || { label: order.status, badge: "" };
                  
                  return (
                    <TableRow key={order.id} className="group">
                      <TableCell className="font-mono font-medium text-primary">#{order.id}</TableCell>
                      <TableCell>{new Date(order.orderDate).toLocaleDateString()}</TableCell>
                      <TableCell className="font-medium">{order.customerName}</TableCell>
                      <TableCell>{order.phone}</TableCell>
                      <TableCell className="text-muted-foreground text-sm max-w-[200px] truncate" title={order.address}>
                        {order.address}
                      </TableCell>
                      <TableCell className="font-bold whitespace-nowrap">₹ {order.totalAmount.toFixed(2)}</TableCell>
                      <TableCell>
                        <Badge className={cn("border-0 whitespace-nowrap shadow-sm", statusInfo.badge)} variant="outline">
                          {statusInfo.label}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex flex-col text-xs text-muted-foreground">
                            {order.deliveryBoyName ? (
                              <span className="font-medium text-slate-700">🚚 {order.deliveryBoyName}</span>
                            ) : (
                              <span className="text-slate-400 italic">Unassigned</span>
                            )}
                            {order.status === "DELIVERED" && order.deliveredDate && (
                               <span className="mt-1 text-green-600">✓ {new Date(order.deliveredDate).toLocaleDateString()}</span>
                            )}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center justify-end gap-2">
                           <Button 
                              variant="outline" 
                              size="sm" 
                              className="h-8 rounded-full shadow-sm text-xs"
                              onClick={() => handleOpenDetails(order)}
                            >
                              <Eye className="h-3.5 w-3.5 mr-1" />
                              Details
                            </Button>
                            
                            {order.status === "ORDERED" && (
                                <Button 
                                  variant="default" 
                                  size="sm" 
                                  className="h-8 rounded-full shadow-sm text-xs bg-yellow-500 hover:bg-yellow-600"
                                  onClick={() => handleOpenAssign(order)}
                                >
                                  Dispatch
                                </Button>
                            )}

                            {order.status === "IN_TRANSIT" && (
                                <Button 
                                  variant="default" 
                                  size="sm" 
                                  className="h-8 rounded-full shadow-sm text-xs bg-blue-600 hover:bg-blue-700"
                                  onClick={() => handleMarkDelivered(order)}
                                >
                                  Mark Delivered
                                </Button>
                            )}
                        </div>
                      </TableCell>
                    </TableRow>
                  );
                })
              )}
            </TableBody>
          </Table>
        </div>
        
        {/* Pagination Controls */}
        <div className="flex items-center justify-between px-6 py-4 border-t bg-slate-50/50">
          <div className="text-sm text-muted-foreground">
            Showing page <span className="font-medium text-foreground">{page + 1}</span> of <span className="font-medium text-foreground">{Math.max(totalPages, 1)}</span>
          </div>
          <div className="flex flex-wrap items-center gap-2">
             <Button
                variant="outline"
                size="sm"
                onClick={() => setPage((p) => Math.max(0, p - 1))}
                disabled={page === 0}
                className="h-8 shadow-sm"
              >
                Previous
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))}
                disabled={page >= totalPages - 1}
                className="h-8 shadow-sm"
              >
                Next
              </Button>
          </div>
        </div>
      </Card>

      {/* ORDER DETAILS DIALOG */}
      <Dialog open={isDetailsOpen} onOpenChange={setIsDetailsOpen}>
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-xl">
              <PackageOpen className="h-5 w-5 text-primary" /> 
              Order Details <span className="text-muted-foreground">#{selectedOrder?.id}</span>
            </DialogTitle>
          </DialogHeader>
          <div className="py-4">
              {selectedOrder && (
                  <div className="space-y-6">
                      <div className="grid grid-cols-2 gap-4 text-sm bg-slate-50 p-4 rounded-xl border">
                          <div>
                              <p className="text-muted-foreground mb-1">Customer</p>
                              <p className="font-medium text-base">{selectedOrder.customerName}</p>
                              <p className="text-muted-foreground">{selectedOrder.phone}</p>
                          </div>
                          <div>
                              <p className="text-muted-foreground mb-1">Status</p>
                              <Badge className={cn("border-0 shadow-sm", statusMap[selectedOrder.status]?.badge)} variant="outline">
                                {statusMap[selectedOrder.status]?.label}
                              </Badge>
                          </div>
                          <div className="col-span-2">
                              <p className="text-muted-foreground mb-1">Delivery Address</p>
                              <p className="font-medium">{selectedOrder.address}</p>
                          </div>
                      </div>

                      <div>
                          <h4 className="font-semibold text-lg mb-3">Order Items</h4>
                          <div className="border rounded-xl overflow-hidden shadow-sm">
                              <Table>
                                  <TableHeader className="bg-slate-50">
                                      <TableRow>
                                          <TableHead>Product</TableHead>
                                          <TableHead className="text-right">Price</TableHead>
                                          <TableHead className="text-center">Quantity</TableHead>
                                          <TableHead className="text-right">Total</TableHead>
                                      </TableRow>
                                  </TableHeader>
                                  <TableBody>
                                      {selectedOrder.items && selectedOrder.items.length > 0 ? (
                                        selectedOrder.items.map((item, idx) => (
                                          <TableRow key={item.id || idx}>
                                              <TableCell className="font-medium">{item.productName}</TableCell>
                                              <TableCell className="text-right">₹{item.price.toFixed(2)}</TableCell>
                                              <TableCell className="text-center">{item.quantity}</TableCell>
                                              <TableCell className="text-right font-bold">₹{(item.price * item.quantity).toFixed(2)}</TableCell>
                                          </TableRow>
                                      ))
                                      ) : (
                                          <TableRow>
                                              <TableCell colSpan={4} className="text-center py-4 text-muted-foreground">No items data available.</TableCell>
                                          </TableRow>
                                      )}
                                      
                                      <TableRow className="bg-slate-50/50">
                                          <TableCell colSpan={3} className="text-right font-bold">Grand Total</TableCell>
                                          <TableCell className="text-right font-bold text-primary text-lg">₹{selectedOrder.totalAmount.toFixed(2)}</TableCell>
                                      </TableRow>
                                  </TableBody>
                              </Table>
                          </div>
                      </div>
                  </div>
              )}
          </div>
        </DialogContent>
      </Dialog>

      {/* ASSIGN DELIVERY BOY DIALOG */}
      <Dialog open={isAssignOpen} onOpenChange={setIsAssignOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
               <Truck className="h-5 w-5 text-primary" /> Assign Delivery & Dispatch
            </DialogTitle>
          </DialogHeader>
          <div className="py-6 space-y-4">
              <div className="space-y-2">
                  <label className="text-sm font-medium">Select Delivery Employee</label>
                  <Select value={selectedDeliveryBoyId} onValueChange={setSelectedDeliveryBoyId}>
                      <SelectTrigger className="w-full">
                          <SelectValue placeholder="Choose a delivery boy..." />
                      </SelectTrigger>
                      <SelectContent>
                          {deliveryBoys.length > 0 ? (
                             deliveryBoys.map(boy => (
                                <SelectItem key={boy.id} value={String(boy.id)}>
                                    {boy.name} ({boy.employeeId})
                                </SelectItem>
                             ))
                          ) : (
                              <SelectItem value="none" disabled>No delivery employees found.</SelectItem>
                          )}
                          
                      </SelectContent>
                  </Select>
              </div>

              <div className="bg-blue-50 text-blue-800 text-sm p-3 rounded-lg flex items-start gap-2">
                  <PackageOpen className="h-4 w-4 mt-0.5 shrink-0" />
                  <p>Assigning a delivery boy will change this order's status from <strong>ORDERED</strong> to <strong>Out for Delivery</strong>.</p>
              </div>
          </div>
          <div className="flex justify-end gap-3 pb-2">
              <Button variant="outline" onClick={() => setIsAssignOpen(false)}>Cancel</Button>
              <Button onClick={handleAssignSubmit} disabled={!selectedDeliveryBoyId || isAssigning}>
                  {isAssigning ? "Dispatching..." : "Assign & Dispatch"}
              </Button>
          </div>
        </DialogContent>
      </Dialog>

    </div>
  );
}
