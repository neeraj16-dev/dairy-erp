"use client";

import { API_BASE_URL } from "@/lib/api";
import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Row, Col, Card, Button, Form, Input, message, Divider, Typography } from "antd";
import { CheckCircle2, ShieldCheck, CreditCard } from "lucide-react";
import { Navbar } from "@/components/ecommerce/Navbar";
import { Footer } from "@/components/ecommerce/Footer";
import { getCart, clearCart, CartItem } from "@/lib/ecommerce/cart";
import { getUser } from "@/lib/auth";

const { Title, Text } = Typography;

const formatInr = (price: number) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 2,
  }).format(price);
};

export default function CheckoutPage() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [form] = Form.useForm();
  const [isSuccess, setIsSuccess] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const currentUser = getUser();
    if (currentUser) {
      setUser(currentUser);
      form.setFieldsValue({
        name: currentUser.firstName ? `${currentUser.firstName} ${currentUser.lastName || ''}` : currentUser.username,
      });
    }
    
    const items = getCart();
    if (items.length === 0 && !isSuccess) {
      router.push("/cart");
    }
    setCartItems(items);
  }, [form, router, isSuccess]);

  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
  };

  const calculateTotal = () => {
    return cartItems.reduce((total, item) => total + item.price * item.quantity, 0);
  };

  const onFinish = async (values: any) => {
    setIsSubmitting(true);
    try {
      const payload = {
        customerId: user?.id || 1, // Defaulting to 1 if user structure doesn't expose ID
        phone: values.phone,
        address: values.address,
        items: cartItems.map(item => ({
          packagedProductTypeId: item.id,
          quantity: item.quantity
        }))
      };

      const res = await fetch(`${API_BASE_URL}/api/orders`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(payload)
      });

      if (!res.ok) {
        throw new Error("Failed to place order.");
      }

      message.success("Order placed successfully!");
      clearCart();
      setIsSuccess(true);
    } catch (err) {
      console.error("Order submission failed:", err);
      message.error("Failed to place order. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <div className="min-h-screen flex flex-col bg-background">
        <Navbar user={user} handleLogout={handleLogout} />
        <main className="flex-grow flex items-center justify-center p-6">
          <div className="text-center space-y-6 animate-in zoom-in duration-500 max-w-md w-full">
            <div className="flex justify-center">
              <CheckCircle2 className="h-32 w-32 text-green-500" />
            </div>
            <h1 className="text-4xl font-black">Order Successful!</h1>
            <p className="text-xl text-muted-foreground">
              Thank you for your purchase. We have received your order and will begin processing it shortly.
            </p>
            <div className="pt-8">
              <Button 
                type="primary" 
                size="large" 
                className="h-14 px-12 rounded-xl text-lg font-bold"
                onClick={() => router.push("/products")}
              >
                Continue Shopping
              </Button>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground selection:bg-primary/20">
      <Navbar user={user} handleLogout={handleLogout} />

      <main className="flex-grow w-full container mx-auto px-6 py-12">
        <div className="mb-8 pl-0">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight flex items-center gap-2 sm:gap-4">
            <ShieldCheck className="h-8 w-8 sm:h-10 sm:w-10 text-primary" /> Secure Checkout
          </h1>
        </div>

        <Row gutter={[48, 32]}>
          <Col xs={24} lg={14}>
            <Card className="rounded-3xl border-none shadow-sm p-2 sm:p-6" title={<span className="text-2xl font-bold">Shipping Details</span>}>
              <Form
                form={form}
                layout="vertical"
                onFinish={onFinish}
                requiredMark={false}
                className="mt-6"
              >
                <Form.Item 
                  name="name" 
                  label={<span className="text-base font-semibold">Full Name</span>}
                  rules={[{ required: true, message: 'Please input your name!' }]}
                >
                  <Input size="large" className="rounded-xl h-12" placeholder="John Doe" />
                </Form.Item>

                <Form.Item 
                  name="phone" 
                  label={<span className="text-base font-semibold">Phone Number</span>}
                  rules={[{ required: true, message: 'Please input your phone number!' }]}
                >
                  <Input size="large" className="rounded-xl h-12" placeholder="+91 9876543210" />
                </Form.Item>

                <Form.Item 
                  name="address" 
                  label={<span className="text-base font-semibold">Delivery Address</span>}
                  rules={[{ required: true, message: 'Please input your precise address!' }]}
                >
                  <Input.TextArea size="large" className="rounded-xl" rows={4} placeholder="123 Dairy Lane, Apt 4B, City, State, Zip Code" />
                </Form.Item>

                <Button 
                  type="primary" 
                  htmlType="submit" 
                  size="large" 
                  loading={isSubmitting}
                  className="w-full h-14 mt-6 rounded-xl font-bold text-lg text-white bg-primary hover:bg-primary/90 flex gap-3 items-center justify-center shadow-lg"
                >
                  <CreditCard className="w-6 h-6" /> Place Order ({formatInr(calculateTotal())})
                </Button>
              </Form>
            </Card>
          </Col>

          <Col xs={24} lg={10}>
            <Card className="rounded-3xl border-none shadow-sm bg-muted sticky top-28" title={<span className="text-2xl font-bold">Your Order</span>}>
              <div className="space-y-6 max-h-[50vh] overflow-y-auto pr-2 custom-scrollbar">
                {cartItems.map((item) => (
                  <div key={item.id} className="flex items-center gap-4">
                    <div className="h-16 w-16 rounded-xl overflow-hidden bg-white shrink-0">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-grow">
                      <h4 className="font-bold">{item.name}</h4>
                      <p className="text-muted-foreground text-sm">Qty: {item.quantity}</p>
                    </div>
                    <div className="font-bold text-blue-700">
                      {formatInr(item.price * item.quantity)}
                    </div>
                  </div>
                ))}
              </div>

              <Divider className="my-6 border-border" />
              
              <div className="space-y-3 text-lg">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span className="font-bold">{formatInr(calculateTotal())}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Shipping</span>
                  <span className="font-bold text-green-600">Free</span>
                </div>
                <Divider className="my-4 border-border" />
                <div className="flex justify-between text-2xl items-center">
                  <span className="font-black">Total to pay</span>
                  <span className="font-black text-blue-700">{formatInr(calculateTotal())}</span>
                </div>
              </div>
            </Card>
          </Col>
        </Row>
      </main>

      <Footer />
    </div>
  );
}
