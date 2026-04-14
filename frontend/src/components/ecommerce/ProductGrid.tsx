"use client";

import React from 'react';
import { useRouter } from 'next/navigation';
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ProductCard } from './ProductCard';
import { checkUserExists } from '@/lib/auth';

interface ProductGridProps {
  title: string;
  badge: string;
  products: any[];
  columns?: 5 | 6;
  showButton?: boolean;
}

export function ProductGrid({ 
  title, 
  badge, 
  products, 
  columns = 6, 
  showButton = false 
}: ProductGridProps) {
  const router = useRouter();

  const handleProductClick = (id: number) => {
    router.push(`/product/${id}`);
  };

  const gridClass = columns === 5 
    ? "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-8"
    : "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-8";

  return (
    <section className="space-y-10">
      <div className="flex justify-between items-end">
        <div className="space-y-2">
          <Badge variant="secondary" className="px-3 py-1 font-bold uppercase tracking-widest text-[10px]">{badge}</Badge>
          <h2 className="text-4xl font-black">{title}</h2>
        </div>
        {showButton && <Button size="lg" variant="outline" className="rounded-xl font-bold">See Collection</Button>}
      </div>
      <div className={gridClass}>
        {products.map((prod) => (
          <ProductCard key={prod.id} product={prod} onClick={() => handleProductClick(prod.id)} />
        ))}
      </div>
    </section>
  );
}
