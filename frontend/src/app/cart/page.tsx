"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Row, Col, Card, Button, List, Typography, Divider } from "antd";
import { Trash2, Plus, Minus, ArrowRight, ShoppingBag } from "lucide-react";
import { Navbar } from "@/components/ecommerce/Navbar";
import { Footer } from "@/components/ecommerce/Footer";
import { getCart, removeFromCart, updateQuantity, CartItem } from "@/lib/ecommerce/cart";
import { getUser } from "@/lib/auth";

const { Title, Text } = Typography;

const formatInr = (price: number) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 2,
  }).format(price);
};

export default function CartPage() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  useEffect(() => {
    const currentUser = getUser();
    if (currentUser) {
      setUser(currentUser);
    }
    setCartItems(getCart());

    const handleCartUpdate = () => {
      setCartItems(getCart());
    };

    window.addEventListener("cartUpdated", handleCartUpdate);
    return () => window.removeEventListener("cartUpdated", handleCartUpdate);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
  };

  const handleUpdateQuantity = (id: number, newQty: number) => {
    if (newQty < 1) return;
    updateQuantity(id, newQty);
  };

  const handleRemove = (id: number) => {
    removeFromCart(id);
  };

  const calculateTotal = () => {
    return cartItems.reduce((total, item) => total + item.price * item.quantity, 0);
  };

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground selection:bg-primary/20">
      <Navbar user={user} handleLogout={handleLogout} />

      <main className="flex-grow w-full container mx-auto px-6 py-12">
        <div className="mb-10 text-center space-y-4">
          <h1 className="text-4xl md:text-5xl font-black tracking-tight flex justify-center items-center gap-4">
            <ShoppingBag className="h-10 w-10 text-primary" /> Your Cart
          </h1>
        </div>

        {cartItems.length === 0 ? (
          <div className="text-center py-20 bg-muted rounded-3xl">
            <h2 className="text-2xl font-bold text-muted-foreground mb-6">Your cart is empty</h2>
            <Button type="primary" size="large" className="rounded-xl px-8 h-12 font-bold" onClick={() => router.push("/products")}>
              Continue Shopping
            </Button>
          </div>
        ) : (
          <Row gutter={[32, 32]}>
            <Col xs={24} lg={16}>
              <Card className="rounded-3xl border-none shadow-sm overflow-hidden" bodyStyle={{ padding: 0 }}>
                <List
                  itemLayout="horizontal"
                  dataSource={cartItems}
                  renderItem={(item) => (
                    <List.Item className="p-6 border-b border-border hover:bg-muted/50 transition-colors">
                      <div className="flex flex-col sm:flex-row w-full gap-4 sm:gap-6 items-start sm:items-center">
                        <div className="h-24 w-24 rounded-xl overflow-hidden bg-muted shrink-0 cursor-pointer" onClick={() => router.push(`/product/${item.id}`)}>
                          <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                        </div>
                        
                        <div className="flex-grow flex flex-col space-y-2">
                          <h3 className="text-xl font-bold hover:text-primary cursor-pointer transition-colors" onClick={() => router.push(`/product/${item.id}`)}>
                            {item.name}
                          </h3>
                          <span className="text-lg font-bold text-blue-700">{formatInr(item.price)}</span>
                        </div>

                        <div className="flex items-center gap-4">
                          <div className="flex items-center bg-muted rounded-xl border border-border p-1">
                            <Button 
                              type="text" 
                              icon={<Minus className="h-4 w-4" />} 
                              onClick={() => handleUpdateQuantity(item.id, item.quantity - 1)}
                              disabled={item.quantity <= 1}
                              className="rounded-lg"
                            />
                            <span className="w-10 text-center font-bold text-lg">{item.quantity}</span>
                            <Button 
                              type="text" 
                              icon={<Plus className="h-4 w-4" />} 
                              onClick={() => handleUpdateQuantity(item.id, item.quantity + 1)}
                              className="rounded-lg"
                            />
                          </div>
                          <Button 
                            danger 
                            type="text"
                            icon={<Trash2 className="h-5 w-5" />}
                            onClick={() => handleRemove(item.id)}
                            className="rounded-xl hover:bg-red-50"
                          />
                        </div>
                      </div>
                    </List.Item>
                  )}
                />
              </Card>
            </Col>

            <Col xs={24} lg={8}>
              <Card className="rounded-3xl border-none shadow-sm bg-muted sticky top-28">
                <h3 className="text-2xl font-black mb-6">Order Summary</h3>
                
                <div className="space-y-4 text-lg">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Subtotal ({cartItems.length} items)</span>
                    <span className="font-bold">{formatInr(calculateTotal())}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Shipping</span>
                    <span className="font-bold text-green-600">Free</span>
                  </div>
                  <Divider className="my-4" />
                  <div className="flex justify-between text-2xl">
                    <span className="font-black">Total</span>
                    <span className="font-black text-blue-700">{formatInr(calculateTotal())}</span>
                  </div>
                </div>

                <Button 
                  type="primary" 
                  size="large" 
                  className="w-full mt-8 h-14 rounded-xl font-bold text-lg flex items-center justify-center gap-2"
                  onClick={() => router.push("/checkout")}
                >
                  Proceed to Checkout <ArrowRight className="h-5 w-5" />
                </Button>
              </Card>
            </Col>
          </Row>
        )}
      </main>

      <Footer />
    </div>
  );
}
