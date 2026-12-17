"use client";

import { API_BASE_URL } from "@/lib/api";
import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Tabs, Card, Tag, Spin, message, Select } from "antd";
import { User as UserIcon, Package, Mail, MapPin, Phone, Calendar, CheckCircle } from "lucide-react";
import { Navbar } from "@/components/ecommerce/Navbar";
import { Footer } from "@/components/ecommerce/Footer";
import { getUser } from "@/lib/auth";

const formatInr = (price: number) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 2,
  }).format(price);
};

export default function CustomerProfilePage() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [orders, setOrders] = useState<any[]>([]);
  const [loadingOrders, setLoadingOrders] = useState(true);

  const currentDate = new Date();
  const [filterYear, setFilterYear] = useState<number>(currentDate.getFullYear());
  const [filterMonth, setFilterMonth] = useState<number>(currentDate.getMonth() + 1);
  const [filterStatus, setFilterStatus] = useState<string>("ORDERED");

  const years = Array.from({ length: 5 }, (_, i) => currentDate.getFullYear() - 2 + i);

  useEffect(() => {
    const currentUser = getUser();
    if (!currentUser) {
      router.push("/login");
      return;
    }
    setUser(currentUser);
  }, [router]);

  useEffect(() => {
    if (!user) return;

    const fetchOrders = async () => {
      try {
        setLoadingOrders(true);
        const customerId = user.id || 1;
        let url = `${API_BASE_URL}/api/orders/customer/${customerId}?year=${filterYear}&month=${filterMonth}`;
        // Append status filter natively
        if (filterStatus) {
          url += `&status=${encodeURIComponent(filterStatus)}`;
        }

        const res = await fetch(url);
        if (res.ok) {
          const data = await res.json();
          setOrders(data);
        } else {
          message.error("Failed to fetch order history.");
        }
      } catch (err) {
        console.error("Order fetch error:", err);
      } finally {
        setLoadingOrders(false);
      }
    };

    fetchOrders();
  }, [user, filterYear, filterMonth, filterStatus]);

  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
    router.push("/login");
  };

  const getStatusColor = (status: string) => {
    switch (status?.toUpperCase()) {
      case 'DELIVERED': return 'success';
      case 'PENDING': return 'warning';
      case 'SHIPPED': return 'processing';
      case 'ORDERED': return 'blue';
      default: return 'default';
    }
  };

  if (!user) return null;

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground selection:bg-primary/20">
      <Navbar user={user} handleLogout={handleLogout} />

      <main className="flex-grow w-full container mx-auto px-4 sm:px-6 py-12">
        <div className="mb-10 pl-0">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight flex items-center gap-3">
            <UserIcon className="h-8 w-8 sm:h-10 sm:w-10 text-primary" /> My Account
          </h1>
        </div>

        <Card className="rounded-3xl border-none shadow-sm overflow-hidden" bodyStyle={{ padding: '0px' }}>
          <Tabs
            defaultActiveKey="1"
            className="px-6 py-4 custom-tabs"
            items={[
              {
                key: '1',
                label: (
                  <span className="flex items-center gap-2 text-base font-bold px-4">
                    <Package className="h-4 w-4" /> My Orders
                  </span>
                ),
                children: (
                  <div className="py-6 min-h-[40vh]">
                    {/* Filters Section */}
                    <div className="flex flex-col sm:flex-row gap-4 mb-8 bg-muted p-4 rounded-2xl border border-border">
                      <div className="flex flex-col gap-1 flex-grow sm:flex-grow-0">
                        <span className="text-xs font-bold text-muted-foreground uppercase tracking-wider pl-1">Year</span>
                        <Select
                          value={filterYear}
                          onChange={(val) => setFilterYear(val)}
                          className="w-full sm:w-32"
                          size="large"
                        >
                          {years.map(y => <Select.Option key={y} value={y}>{y}</Select.Option>)}
                        </Select>
                      </div>
                      <div className="flex flex-col gap-1 flex-grow sm:flex-grow-0">
                        <span className="text-xs font-bold text-muted-foreground uppercase tracking-wider pl-1">Month</span>
                        <Select
                          value={filterMonth}
                          onChange={(val) => setFilterMonth(val)}
                          className="w-full sm:w-36"
                          size="large"
                        >
                          {Array.from({ length: 12 }, (_, i) => i + 1).map(m => (
                            <Select.Option key={m} value={m}>
                              {new Date(0, m - 1).toLocaleString('default', { month: 'long' })}
                            </Select.Option>
                          ))}
                        </Select>
                      </div>
                      <div className="flex flex-col gap-1 flex-grow sm:flex-grow-0">
                        <span className="text-xs font-bold text-muted-foreground uppercase tracking-wider pl-1">Status</span>
                        <Select
                          value={filterStatus}
                          onChange={(val) => setFilterStatus(val)}
                          className="w-full sm:w-48"
                          size="large"
                        >
                          <Select.Option value="ORDERED">Ordered</Select.Option>
                          <Select.Option value="IN_TRANSIT">Out For Delivery</Select.Option>
                          <Select.Option value="DELIVERED">Delivered</Select.Option>
                        </Select>
                      </div>
                    </div>

                    {loadingOrders ? (
                      <div className="flex justify-center items-center h-40">
                        <Spin size="large" />
                      </div>
                    ) : orders.length === 0 ? (
                      <div className="text-center py-20 bg-muted rounded-2xl">
                        <Package className="h-16 w-16 mx-auto text-muted-foreground mb-4 opacity-50" />
                        <h2 className="text-2xl font-bold text-muted-foreground">No orders found</h2>
                        <p className="mt-2 text-muted-foreground">Try adjusting your filters or place a new order.</p>
                      </div>
                    ) : (
                      <div className="space-y-6">
                        {orders.map((order, i) => (
                          <Card key={order.orderId || i} className="rounded-2xl border border-border shadow-sm overflow-hidden p-0" bodyStyle={{ padding: '0px' }}>
                            <div className="bg-muted px-6 py-4 flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-border gap-4">
                              <div>
                                <p className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-1">Order #{order.orderId}</p>
                                <p className="font-medium flex items-center gap-2">
                                  <Calendar className="h-4 w-4" /> {new Date(order.orderDate).toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })}
                                </p>
                              </div>
                              <div className="flex flex-col sm:items-end gap-2 text-left sm:text-right">
                                <span className="font-black text-xl text-blue-700">{formatInr(order.totalAmount)}</span>
                                <div className="flex flex-wrap gap-2">
                                  {order.delivered && <Tag color="green" className="m-0 border-0 flex items-center gap-1 font-bold"><CheckCircle className="h-3 w-3" /> Delivered</Tag>}
                                  {!order.delivered && order.status && (
                                    <Tag color={getStatusColor(order.status)} className="m-0 border-0 font-bold uppercase">{order.status}</Tag>
                                  )}
                                </div>
                              </div>
                            </div>
                            <div className="p-6">
                              <h4 className="font-bold mb-4 text-lg">Items in this order</h4>
                              <div className="space-y-4">
                                {order.items?.map((item: any, idx: number) => (
                                  <div key={idx} className="flex justify-between items-center bg-background rounded-xl p-4 border border-border">
                                    <div className="flex items-center gap-4">
                                      <div className="h-12 w-12 bg-primary/10 text-primary rounded-lg flex items-center justify-center font-bold">
                                        {item.quantity}x
                                      </div>
                                      <span className="font-semibold text-lg">{item.productName}</span>
                                    </div>
                                    <span className="font-bold">{formatInr(item.price)}</span>
                                  </div>
                                ))}
                              </div>
                            </div>
                          </Card>
                        ))}
                      </div>
                    )}
                  </div>
                )
              },
              {
                key: '2',
                label: (
                  <span className="flex items-center gap-2 text-base font-bold px-4">
                    <UserIcon className="h-4 w-4" /> Profile Details
                  </span>
                ),
                children: (
                  <div className="py-6 min-h-[40vh] max-w-2xl">
                    <Card className="rounded-2xl border-none shadow-sm bg-muted">
                      <h3 className="text-2xl font-black mb-8 border-b border-border pb-4">Personal Information</h3>

                      <div className="space-y-8">
                        <div className="flex items-start gap-4">
                          <div className="bg-primary p-3 rounded-full text-white">
                            <UserIcon className="h-6 w-6" />
                          </div>
                          <div>
                            <p className="text-sm font-semibold text-muted-foreground">Full Name</p>
                            <p className="text-xl font-bold">{user?.username || user?.firstName || 'Customer'}</p>
                          </div>
                        </div>

                        <div className="flex items-start gap-4">
                          <div className="bg-primary p-3 rounded-full text-white">
                            <Mail className="h-6 w-6" />
                          </div>
                          <div>
                            <p className="text-sm font-semibold text-muted-foreground">Email Address</p>
                            <p className="text-xl font-bold">{user?.email || 'Not provided'}</p>
                          </div>
                        </div>

                        <div className="flex items-start gap-4">
                          <div className="bg-primary p-3 rounded-full text-white">
                            <Phone className="h-6 w-6" />
                          </div>
                          <div>
                            <p className="text-sm font-semibold text-muted-foreground">Phone Number</p>
                            <p className="text-xl font-bold">{user?.phone || 'Not provided'}</p>
                          </div>
                        </div>

                        <div className="flex items-start gap-4">
                          <div className="bg-primary p-3 rounded-full text-white">
                            <MapPin className="h-6 w-6" />
                          </div>
                          <div>
                            <p className="text-sm font-semibold text-muted-foreground">Registered Role</p>
                            <p className="text-xl font-bold border rounded-lg px-2 py-0.5 inline-block uppercase text-xs tracking-wider">{user?.role || 'Customer'}</p>
                          </div>
                        </div>
                      </div>
                    </Card>
                  </div>
                )
              }
            ]}
          />
        </Card>
      </main>

      <Footer />
    </div>
  );
}
