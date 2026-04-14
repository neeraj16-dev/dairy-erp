"use client";

import React from 'react';
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Heart, Star, ShoppingCart } from 'lucide-react';
import { convertUsdToInr } from "@/lib/utils";
import { addToCart } from "@/lib/ecommerce/cart";
import { message } from 'antd';
import { useRouter } from 'next/navigation';
import { getUser } from '@/lib/auth';

export const ProductCard = ({ product, onClick }: { product: any, onClick: () => void }) => {
  const router = useRouter();

  return (
  <Card 
    className="group overflow-hidden border-none shadow-sm hover:shadow-md transition-all duration-300 cursor-pointer"
    onClick={onClick}
  >
    <CardHeader className="p-0 relative aspect-[4/5] overflow-hidden bg-muted">
      {product.image ? (
        <img 
          src={product.image} 
          alt={product.name} 
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
      ) : (
        <div className="flex items-center justify-center h-full text-muted-foreground">{product.name}</div>
      )}
      
      <div className="absolute top-3 right-3 flex flex-col gap-2">
        {product.isNew && <Badge className="bg-green-600 hover:bg-green-700">NEW</Badge>}
        {product.isOnSale && <Badge variant="destructive">SALE</Badge>}
        {product.discount && <Badge variant="outline" className="bg-amber-500 text-white border-none">{product.discount}</Badge>}
      </div>

      {product.stock === 'low' && (
        <div className="absolute bottom-0 left-0 right-0 bg-orange-500/90 text-white text-center py-1.5 text-xs font-bold">
           Only Few Left!
        </div>
      )}
      <Button 
        size="icon" 
        variant="secondary" 
        className="absolute bottom-4 right-4 rounded-full opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 shadow-lg"
      >
        <Heart className="h-4 w-4" />
      </Button>
    </CardHeader>
    <CardContent className="p-5">
      <div className="flex justify-between items-start mb-2">
        <h3 className="font-bold text-lg leading-tight group-hover:text-primary transition-colors">{product.name}</h3>
        <div className="flex items-center">
          <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
          <span className="text-sm ml-1 font-medium text-muted-foreground">4.8</span>
        </div>
      </div>
      <div className="flex items-center gap-2 mb-4">
        <span className="text-2xl font-extrabold text-blue-700">{convertUsdToInr(product.price)}</span>
        {product.oldPrice && (
          <span className="text-sm text-muted-foreground line-through">{convertUsdToInr(product.oldPrice)}</span>
        )}
      </div>
      <Button 
        className="w-full h-11 font-bold rounded-xl"
        onClick={(e) => {
          e.stopPropagation();
          if (!getUser()) {
            message.warning("Please login to add items to cart");
            router.push('/login');
            return;
          }
          addToCart(product, 1);
          message.success(`${product.name} added to cart`);
        }}
      >
        <ShoppingCart className="mr-2 h-4 w-4" /> Add to Cart
      </Button>
    </CardContent>
  </Card>
  );
};
