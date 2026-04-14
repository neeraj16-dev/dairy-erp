"use client";

import React from 'react';
import { Store } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-muted py-20 border-t border-border">
      <div className="container mx-auto px-6 flex flex-col items-center space-y-6">
        <div className="flex items-center gap-2">
            <Store className="h-6 w-6 text-primary" />
            <span className="text-xl font-black text-primary">Modern Dairy</span>
        </div>
        <p className="text-muted-foreground text-center max-w-md">Providing nutrition and freshness to your family since 1995. Sustainable, pure, and always fresh.</p>
        <div className="flex gap-8 text-sm font-bold uppercase tracking-widest">
          <a href="#" className="hover:text-primary transition-colors">Privacy</a>
          <a href="#" className="hover:text-primary transition-colors">Terms</a>
          <a href="#" className="hover:text-primary transition-colors">Contact</a>
        </div>
        <div className="text-muted-foreground pt-10 text-xs">
          Modern Dairy © {new Date().getFullYear()} • Professional Ecommerce UI
        </div>
      </div>
    </footer>
  );
}
