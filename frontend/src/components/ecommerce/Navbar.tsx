"use client";

import React from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Store, User, LogOut, Settings, ShoppingCart, Menu } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger, SheetHeader, SheetTitle } from "@/components/ui/sheet";

interface NavbarProps {
  user: any;
  handleLogout: () => void;
}

export function Navbar({ user, handleLogout }: NavbarProps) {
  const router = useRouter();

  return (
    <header className="sticky top-0 z-50 w-full bg-background/80 backdrop-blur-xl border-b border-border transition-all duration-300">
      <div className="container mx-auto px-4 sm:px-6 py-4 md:py-0 md:h-20 flex flex-wrap justify-between items-center gap-y-4">
        {/* 1. LOGO */}
        <Link href="/" className="flex items-center gap-2 group cursor-pointer order-1">
          <div className="bg-primary p-1.5 sm:p-2 rounded-xl text-primary-foreground group-hover:rotate-12 transition-transform duration-300">
            <Store className="h-5 w-5 sm:h-6 sm:w-6" />
          </div>
          <h1 className="text-xl sm:text-2xl font-black tracking-tight text-primary">Modern Dairy</h1>
        </Link>
        
        {/* 2. LINKS (Wraps below on mobile) */}
        <div className="flex w-full md:w-auto order-3 md:order-2 gap-6 md:gap-8 items-center justify-center font-medium overflow-x-auto py-2 md:py-0">
          <Link href="/" className="hover:text-primary transition-colors uppercase text-sm tracking-widest">Home</Link>
          <Link href="/products" className="hover:text-primary transition-colors uppercase text-sm tracking-widest">Products</Link>
          <Link href="/about" className="hover:text-primary transition-colors uppercase text-sm tracking-widest">About</Link>
        </div>

        {/* 3. ACTIONS */}
        <div className="flex gap-2 sm:gap-4 items-center order-2 md:order-3">
          {!user ? (
            <Button size="sm" className="md:px-8 font-bold" onClick={() => router.push('/login')}>
              Login
            </Button>
          ) : (
            <div className="flex items-center gap-2 sm:gap-4">
              <div 
                className="hidden md:flex items-center gap-2 bg-muted px-4 py-2 rounded-full border border-border cursor-pointer hover:bg-muted/80 transition-colors"
                onClick={() => router.push('/customer/profile')}
              >
                <User className="h-4 w-4 text-primary" />
                <span className="text-sm font-semibold max-w-[100px] truncate select-none">
                  {user?.username || user?.firstName || 'Customer'}
                </span>
              </div>
              <Button 
                variant="ghost" 
                size="icon"
                className="rounded-full text-destructive hover:bg-destructive/10"
                onClick={handleLogout}
              >
                <LogOut className="h-5 w-5" />
              </Button>
            </div>
          )}
          <Button 
            variant="outline" 
            size="icon"
            className="rounded-full hover:bg-primary hover:text-primary-foreground transition-colors"
            onClick={() => router.push('/dashboard/login')}
          >
            <Settings className="h-5 w-5" />
          </Button>
          <Button 
            variant="outline" 
            size="icon"
            className="rounded-full hover:bg-primary hover:text-primary-foreground transition-colors"
            onClick={() => router.push('/cart')}
          >
            <ShoppingCart className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </header>
  );
}
