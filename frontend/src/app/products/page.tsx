"use client";

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Navbar } from '@/components/ecommerce/Navbar';
import { Footer } from '@/components/ecommerce/Footer';
import { ALL_PRODUCTS } from '@/lib/ecommerce/dummy-data';
import { getUser } from '@/lib/auth';
import { addToCart } from '@/lib/ecommerce/cart';
import { Button } from '@/components/ui/button';
import { Badge as AntBadge, message } from 'antd';
import { convertUsdToInr } from '@/lib/utils';
import { ShoppingCart } from 'lucide-react';

export default function ProductsPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const currentUser = getUser();
    if (currentUser) {
      setUser(currentUser);
    }
    setLoading(false);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('user');
    setUser(null);
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen bg-background">
        <div className="h-12 w-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary/20">
      <Navbar user={user} handleLogout={handleLogout} />
      
      <main className="w-full container mx-auto px-4 sm:px-6 py-12 md:py-20 space-y-16 md:space-y-20">
        {/* Page Header */}
        <div className="text-center space-y-4 font-body animate-in fade-in slide-in-from-bottom-4 duration-700">
          <h1 className="text-4xl md:text-5xl font-black tracking-tight">Our Products</h1>
          <p className="text-xl text-muted-foreground flex justify-center max-w-2xl mx-auto">
            Discover our wide range of farm-fresh, premium dairy products made right here.
          </p>
        </div>

        {/* Vertical Product List */}
        <div className="flex flex-col gap-8 max-w-5xl mx-auto animate-in fade-in slide-in-from-bottom-8 duration-700 delay-150">
          {ALL_PRODUCTS.map((product) => (
            <div 
              key={product.id} 
              className="flex flex-col md:flex-row bg-card rounded-3xl shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer overflow-hidden border border-border group"
              onClick={() => router.push(`/product/${product.id}`)}
            >
              {/* Left Image Section */}
              <div className="w-full md:w-[320px] h-64 md:h-auto flex-shrink-0 bg-muted relative overflow-hidden">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                />
                <div className="absolute top-4 left-4 flex flex-col gap-2">
                  {product.isNew && <AntBadge color="green" text="NEW" className="font-bold text-xs px-2 py-0.5 rounded shadow-sm" />}
                  {product.isOnSale && <AntBadge color="red" text="SALE" className="font-bold text-xs px-2 py-0.5 rounded shadow-sm" />}
                </div>
                {product.discount && (
                  <div className="absolute bottom-4 right-4 bg-amber-500 text-white font-black text-xs px-3 py-1 rounded-full shadow-lg">
                    {product.discount}
                  </div>
                )}
              </div>
              
              {/* Right Content Section */}
              <div className="flex flex-col flex-grow p-6 sm:p-8">
                <div className="flex flex-col sm:flex-row justify-between items-start mb-4 gap-4">
                   <div>
                     <h3 className="text-3xl font-black group-hover:text-primary transition-colors">{product.name}</h3>
                     {product.stock === 'low' && <span className="text-orange-500 font-bold text-sm">Low in stock!</span>}
                   </div>
                   <div className="flex flex-col sm:items-end">
                     <span className="text-3xl font-extrabold text-blue-700 whitespace-nowrap">{convertUsdToInr(product.price)}</span>
                     {product.oldPrice && (
                        <span className="text-md text-muted-foreground line-through font-medium">
                          {convertUsdToInr(product.oldPrice)}
                        </span>
                     )}
                   </div>
                </div>
                
                <p className="text-muted-foreground text-lg leading-relaxed mb-8 flex-grow">
                  {product.description}
                </p>

                <div className="mt-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 pt-6 border-t border-border">
                  <div className="flex items-center bg-secondary/50 px-4 py-2 rounded-xl">
                    <span className="font-semibold text-muted-foreground mr-2">Shelf Life:</span>
                    <span className="font-bold text-lg">{product.shelfLife || 'Check packaging'}</span>
                  </div>
                  
                  <div className="flex gap-3 w-full sm:w-auto">
                    <Button 
                      variant="outline"
                      className="flex-grow sm:flex-grow-0 rounded-xl font-bold h-12 px-6 border-2 hover:bg-primary/5"
                      onClick={(e) => {
                        e.stopPropagation();
                        if (!getUser()) {
                          message.warning("Please login to add to cart");
                          router.push('/login');
                          return;
                        }
                        addToCart(product, 1);
                        message.success(`${product.name} added to cart`);
                      }}
                    >
                      <ShoppingCart className="h-5 w-5 mr-2"/>
                      Add to Cart
                    </Button>
                    <Button 
                      className="flex-grow sm:flex-grow-0 rounded-xl font-bold h-12 px-8 text-md shadow-lg shadow-primary/20"
                      onClick={(e) => {
                        e.stopPropagation();
                        if (!getUser()) {
                          message.warning("Please login to buy");
                          router.push('/login');
                          return;
                        }
                        addToCart(product, 1);
                        router.push('/checkout');
                      }}
                    >
                      Buy Now
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
}
