"use client";

import React, { useEffect, useState, use } from "react";
import { useRouter } from "next/navigation";
import { Row, Col, Card, Button, Badge as AntBadge, message } from "antd";
import { Navbar } from "@/components/ecommerce/Navbar";
import { Footer } from "@/components/ecommerce/Footer";
import { getProductById } from "@/lib/ecommerce/dummy-data";
import { addToCart } from "@/lib/ecommerce/cart";
import { convertUsdToInr } from "@/lib/utils";
import { ShoppingCart, ArrowLeft, Star } from "lucide-react";
import { getUser } from "@/lib/auth";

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
    if (unwrappedParams?.id) {
      const p = getProductById(unwrappedParams.id);
      if (p) {
        setProduct(p);
      } else {
        router.push("/products");
      }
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
      addToCart(product, quantity);
      message.success(`${quantity} ${product.name}(s) added to cart!`);
    }
  };

  const handleBuyNow = () => {
    if (!getUser()) {
      message.warning('Please login to checkout');
      router.push('/login');
      return;
    }
    if (product) {
      addToCart(product, quantity);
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
                src={product.image} 
                alt={product.name} 
                className="w-full h-full object-cover"
              />
            </div>
          </Col>

          <Col xs={24} lg={12} className="flex flex-col justify-center space-y-8">
            <div className="space-y-4">
              <div className="flex flex-wrap gap-2 mb-2">
                {product.isNew && <AntBadge color="green" text="NEW ARRIVAL" className="font-bold text-xs" />}
                {product.isOnSale && <AntBadge color="red" text="SALE" className="font-bold text-xs" />}
                {product.discount && <AntBadge color="orange" text={product.discount} className="font-bold text-xs" />}
              </div>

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
                <span className="text-4xl font-extrabold text-blue-700">{convertUsdToInr(product.price)}</span>
                {product.oldPrice && (
                  <span className="text-xl text-muted-foreground line-through pb-1">
                    {convertUsdToInr(product.oldPrice)}
                  </span>
                )}
              </div>
              
              {product.stock === 'low' && (
                <div className="inline-block bg-orange-100 text-orange-600 px-3 py-1.5 rounded-full text-sm font-bold">
                  Hurry! Only Few Left In Stock
                </div>
              )}
            </div>

            <div className="py-6 border-y border-border">
              <p className="text-lg text-muted-foreground leading-relaxed">
                {product.description || "Premium quality dairy product fresh from our farms to your table."}
              </p>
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
