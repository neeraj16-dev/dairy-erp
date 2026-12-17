"use client";

import { API_BASE_URL } from "@/lib/api";
import React, { useEffect, useState, use } from "react";
import { useRouter } from "next/navigation";
import { Row, Col, Card, Button, Badge as AntBadge, message } from "antd";
import { Navbar } from "@/components/ecommerce/Navbar";
import { Footer } from "@/components/ecommerce/Footer";
import { addToCart, getCart, updateQuantity } from "@/lib/ecommerce/cart";
import { ShoppingCart, ArrowLeft, Star } from "lucide-react";
import { getUser } from "@/lib/auth";

const formatInr = (price: number) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 2,
  }).format(price);
};

export default function ProductDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [product, setProduct] = useState<any>(null);
  const [quantity, setQuantity] = useState(1);
  const unwrappedParams = use(params);

  useEffect(() => {
    const currentUser = getUser();
    if (currentUser) {
      setUser(currentUser);
    }
  }, []);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/api/ecommerce/products`);
        if (res.ok) {
          const data = await res.json();
          const p = data.find((item: any) => item.id.toString() === unwrappedParams.id);
          if (p) {
            setProduct(p);
            const cart = getCart();
            const existingItem = cart.find((item: any) => item.id === p.id);
            if (existingItem) {
              setQuantity(existingItem.quantity);
            }
          } else {
            router.push("/products");
          }
        }
      } catch (err) {
        console.error("Failed to fetch product:", err);
      }
    };

    if (unwrappedParams?.id) {
      fetchProduct();
    }
  }, [unwrappedParams, router]);

  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
  };

  const handleAddToCart = () => {
    if (!getUser()) {
      message.warning('Please login to add items to cart');
      router.push('/login');
      return;
    }
    if (product) {
      const cart = getCart();
      const existing = cart.find(item => item.id === product.id);
      if (existing) {
        updateQuantity(product.id, quantity);
      } else {
        addToCart({ ...product, image: product.imageUrl }, quantity);
      }
      message.success(`Cart updated to ${quantity} ${product.name}(s)!`);
    }
  };

  const handleBuyNow = () => {
    if (!getUser()) {
      message.warning('Please login to checkout');
      router.push('/login');
      return;
    }
    if (product) {
      const cart = getCart();
      const existing = cart.find(item => item.id === product.id);
      if (existing) {
        updateQuantity(product.id, quantity);
      } else {
        addToCart({ ...product, image: product.imageUrl }, quantity);
      }
      router.push("/checkout");
    }
  };

  if (!product) {
    return (
      <div className="flex justify-center items-center h-screen bg-background">
        <div className="h-12 w-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground selection:bg-primary/20">
      <Navbar user={user} handleLogout={handleLogout} />

      <main className="flex-grow w-full container mx-auto px-6 py-12">
        <div className="mb-8">
          <Button 
            type="text" 
            icon={<ArrowLeft className="h-4 w-4" />} 
            onClick={() => router.push("/products")}
            className="flex items-center gap-2 text-muted-foreground hover:text-foreground font-semibold"
          >
            Back to Products
          </Button>
        </div>

        <Row gutter={[48, 48]} className="mb-20">
          <Col xs={24} lg={12}>
            <div className="sticky top-28 bg-muted rounded-3xl overflow-hidden aspect-[4/4] shadow-sm">
              <img 
                src={product.imageUrl} 
                alt={product.name} 
                className="w-full h-full object-cover"
                onError={(e) => { e.currentTarget.src = '/placeholder.png'; }}
              />
            </div>
          </Col>

          <Col xs={24} lg={12} className="flex flex-col justify-center space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl md:text-5xl font-black tracking-tight">{product.name}</h1>
              
              <div className="flex items-center space-x-4">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className={`h-5 w-5 ${i < 4 ? 'fill-amber-400 text-amber-400' : i === 4 ? 'fill-amber-400/50 text-amber-400' : 'text-muted'}`} />
                  ))}
                </div>
                <span className="text-sm font-medium text-muted-foreground underline cursor-pointer">4.8 (124 reviews)</span>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-end gap-4">
                <span className="text-4xl font-extrabold text-blue-700">{formatInr(product.price)}</span>
              </div>
              
              {product.available <= 5 && (
                <div className="inline-block bg-orange-100 text-orange-600 px-3 py-1.5 rounded-full text-sm font-bold">
                  Low stock alert! ({product.available} left)
                </div>
              )}
            </div>

            <div className="py-6 border-y border-border">
              <p className="text-lg text-muted-foreground leading-relaxed">
                Fresh and high-quality {product.name.toLowerCase()} sourced directly from our farm. Guaranteed purity and freshness for your daily needs.
              </p>
              <div className="mt-4 flex items-center bg-secondary/50 px-4 py-2 rounded-xl w-fit">
                <span className="font-semibold text-muted-foreground mr-2">Shelf Life:</span>
                <span className="font-bold text-lg">{product.shelfLifeDays ? `${product.shelfLifeDays} Days` : 'Check packaging'}</span>
              </div>
            </div>

            <div className="flex flex-col gap-8 pt-2">
              <div className="flex items-center gap-6">
                <span className="font-bold text-lg">Quantity:</span>
                <div className="flex items-center bg-muted rounded-xl border border-border p-1 w-fit">
                  <Button 
                    type="text" 
                    className="flex text-2xl items-center justify-center font-black h-10 w-10 shrink-0 select-none pb-1"
                    onClick={() => setQuantity(q => Math.max(1, q - 1))}
                    disabled={quantity <= 1}
                  >
                    -
                  </Button>
                  <span className="w-12 text-center font-bold text-xl select-none">{quantity}</span>
                  <Button 
                    type="text" 
                    className="flex text-2xl items-center justify-center font-black h-10 w-10 shrink-0 select-none pb-1"
                    onClick={() => setQuantity(q => q + 1)}
                  >
                    +
                  </Button>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button 
                  size="large" 
                  className="h-14 px-8 font-bold text-lg rounded-xl flex-grow md:flex-grow-0 min-w-[200px]"
                  onClick={handleAddToCart}
                  icon={<ShoppingCart className="h-5 w-5" />}
                >
                  Add to Cart
                </Button>
                <Button 
                  type="primary" 
                  size="large" 
                  className="h-14 px-8 font-bold text-lg rounded-xl flex-grow md:flex-grow-0 min-w-[200px] bg-primary"
                  onClick={handleBuyNow}
                >
                  Buy Now
                </Button>
              </div>
            </div>
          </Col>
        </Row>
      </main>

      <Footer />
    </div>
  );
}
