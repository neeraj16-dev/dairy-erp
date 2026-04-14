"use client";

import React from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Store, User, LogOut, Settings, ShoppingCart } from 'lucide-react';
import { Button } from "@/components/ui/button";

interface NavbarProps {
  user: any;
  handleLogout: () => void;
}

export function Navbar({ user, handleLogout }: NavbarProps) {
  const router = useRouter();

  return (
    <header className="sticky top-0 z-50 w-full bg-background/80 backdrop-blur-xl border-b border-border transition-all duration-300">
      <div className="container mx-auto px-6 h-20 flex justify-between items-center">
        <Link href="/" className="flex items-center gap-3 group cursor-pointer">
          <div className="bg-primary p-2 rounded-xl text-primary-foreground group-hover:rotate-12 transition-transform duration-300">
            <Store className="h-6 w-6" />
          </div>
          <h1 className="text-2xl font-black tracking-tight text-primary">Modern Dairy</h1>
        </Link>
        
        <div className="hidden md:flex gap-8 items-center font-medium">
          <Link href="/" className="hover:text-primary transition-colors uppercase text-sm tracking-widest">Home</Link>
          <Link href="/products" className="hover:text-primary transition-colors uppercase text-sm tracking-widest">Products</Link>
          <Link href="/about" className="hover:text-primary transition-colors uppercase text-sm tracking-widest">About</Link>
        </div>

        <div className="flex gap-4 items-center">
          {!user ? (
            <Button size="lg" className="rounded-full px-8 font-bold" onClick={() => router.push('/login')}>
              Login
            </Button>
          ) : (
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 bg-muted px-4 py-2 rounded-full border border-border">
                <User className="h-4 w-4 text-primary" />
                <span className="text-sm font-semibold max-w-[100px] truncate">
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
