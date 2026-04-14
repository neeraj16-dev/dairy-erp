"use client";

import React, { useEffect, useState } from 'react';
import { Navbar } from '@/components/ecommerce/Navbar';
import { Footer } from '@/components/ecommerce/Footer';
import { ProductGrid } from '@/components/ecommerce/ProductGrid';
import { POPULAR_PRODUCTS, WEEKLY_SPECIALS } from '@/lib/ecommerce/dummy-data';
import { getUser } from '@/lib/auth';

export default function ProductsPage() {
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
      
      <main className="w-full container mx-auto px-6 py-20 space-y-24">
        {/* Page Header */}
        <div className="text-center space-y-4 font-body animate-in fade-in slide-in-from-bottom-4 duration-700">
          <h1 className="text-5xl font-black tracking-tight">Our Products</h1>
          <p className="text-xl text-muted-foreground flex justify-center max-w-2xl mx-auto">
            Discover our wide range of farm-fresh, premium dairy products made right here.
          </p>
        </div>

        {/* POPULAR PRODUCTS */}
        <ProductGrid 
          badge="Hot Deals"
          title="Most Popular Products"
          products={POPULAR_PRODUCTS}
          columns={6}
          showButton={false}
        />

        {/* WEEKLY SPECIALS */}
        <ProductGrid 
          badge="Weekly Selection"
          title="This Week’s Specials"
          products={WEEKLY_SPECIALS}
          columns={5}
          showButton={false}
        />
      </main>

      <Footer />
    </div>
  );
}
