"use client";

import React, { useEffect, useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { 
  Milk, ShoppingCart, User, LogOut, Settings, 
  ShieldCheck, Truck, Headset, CreditCard, ArrowRight,
  ChevronLeft, ChevronRight, Star, Heart, Store
} from 'lucide-react';

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Carousel, 
  CarouselContent, 
  CarouselItem, 
  CarouselNext, 
  CarouselPrevious,
  type CarouselApi 
} from "@/components/ui/carousel";

import { checkUserExists, getUser } from '../lib/auth';
import { cn, convertUsdToInr } from "@/lib/utils";

const CATEGORIES = [
  { name: 'Milk', image: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&q=80&w=300' },
  { name: 'Paneer', image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc0?auto=format&fit=crop&q=80&w=300' },
  { name: 'Ghee', image: 'https://images.unsplash.com/photo-1589116631885-3bcff84fbc95?auto=format&fit=crop&q=80&w=300' },
  { name: 'Butter', image: 'https://images.unsplash.com/photo-1588195538326-c5b1e9f80a1b?auto=format&fit=crop&q=80&w=300' },
  { name: 'Curd', image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&q=80&w=300' },
];

const POPULAR_PRODUCTS = [
  { id: 1, name: 'Amul Milk', price: 2.99, oldPrice: 3.50, image: 'https://images.unsplash.com/photo-1563636619-e9143da7973b?auto=format&fit=crop&q=80&w=600', isNew: false, isOnSale: true, discount: '15% OFF', stock: 'high' },
  { id: 2, name: 'Fresh Paneer', price: 5.49, image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc0?auto=format&fit=crop&q=80&w=600', isNew: true, isOnSale: false, stock: 'low' },
  { id: 3, name: 'Desi Ghee', price: 12.99, oldPrice: 15.00, image: 'https://images.unsplash.com/photo-1589116631885-3bcff84fbc95?auto=format&fit=crop&q=80&w=600', isNew: false, isOnSale: true, discount: '13% OFF', stock: 'high' },
  { id: 4, name: 'Butter Pack', price: 4.29, image: 'https://images.unsplash.com/photo-1588195538326-c5b1e9f80a1b?auto=format&fit=crop&q=80&w=600', isNew: true, isOnSale: false, stock: 'high' },
  { id: 5, name: 'Sweet Lassi', price: 1.99, image: 'https://images.unsplash.com/photo-1510629954389-c1e0da473e6a?auto=format&fit=crop&q=80&w=600', isNew: false, isOnSale: false, stock: 'low' },
  { id: 10, name: 'Toned Milk', price: 2.49, oldPrice: 3.00, image: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&q=80&w=600', isNew: false, isOnSale: true, discount: '17% OFF', stock: 'high' },
];

const WEEKLY_SPECIALS = [
  { id: 6, name: 'Mango Shrikhand', price: 3.99, image: 'https://images.unsplash.com/photo-1553530666-ba11a91d1ea0?auto=format&fit=crop&q=80&w=600', isNew: false, isOnSale: false, stock: 'high' },
  { id: 7, name: 'Premium Tofu', price: 4.99, oldPrice: 6.99, image: 'https://images.unsplash.com/photo-1582283526569-8086036f0db5?auto=format&fit=crop&q=80&w=600', isNew: false, isOnSale: true, discount: '20% OFF', stock: 'low' },
  { id: 8, name: 'Organic Mawa', price: 8.99, image: 'https://images.unsplash.com/photo-1601314167099-232775b083ab?auto=format&fit=crop&q=80&w=600', isNew: true, isOnSale: false, stock: 'high' },
  { id: 9, name: 'Flavored Lassi', price: 2.49, oldPrice: 3.00, image: 'https://images.unsplash.com/photo-1570535218765-b1a9af73fb4e?auto=format&fit=crop&q=80&w=600', isNew: false, isOnSale: true, discount: '15% OFF', stock: 'high' },
  { id: 11, name: 'Fresh Curd', price: 1.49, image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&q=80&w=600', isNew: true, isOnSale: false, stock: 'low' },
];

const HERO_SLIDES = [
  {
    id: 1,
    title: "Pure Dairy Products Delivered ",
    highlight: "Fresh",
    desc: "Experience the highest quality dairy, straight from our farms to your doorstep. Nutrient-rich, fresh, and 100% organic.",
    image: "https://images.unsplash.com/photo-1563636619-e9143da7973b?auto=format&fit=crop&q=80&w=1000",
    bg: 'from-blue-50 to-white'
  },
  {
    id: 2,
    title: "Sharing Joy In Every ",
    highlight: "Cube",
    desc: "Our premium paneer is made with love and precision, bringing soft textures and rich taste to your kitchen.",
    image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc0?auto=format&fit=crop&q=80&w=1000",
    bg: 'from-indigo-50 to-white'
  },
  {
    id: 3,
    title: "Rich Taste of Desi ",
    highlight: "Ghee",
    desc: "Traditional slow-cooked ghee with an aroma that takes you back home. Pure, granular, and full of health.",
    image: "https://images.unsplash.com/photo-1589116631885-3bcff84fbc95?auto=format&fit=crop&q=80&w=1000",
    bg: 'from-amber-50 to-white'
  }
];

const ProductCard = ({ product, onClick }: { product: any, onClick: () => void }) => (
  <Card className="group overflow-hidden border-none shadow-sm hover:shadow-md transition-all duration-300">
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
          onClick();
        }}
      >
        <ShoppingCart className="mr-2 h-4 w-4" /> Add to Cart
      </Button>
    </CardContent>
  </Card>
);

export default function EcommerceHome() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<any>(null);
  const [carouselApi, setCarouselApi] = useState<CarouselApi>();

  useEffect(() => {
    const currentUser = getUser();
    if (currentUser) {
      setUser(currentUser);
    }
    setLoading(false);
  }, []);

  // Autoplay effect for Carousel
  useEffect(() => {
    if (!carouselApi) return;
    
    const interval = setInterval(() => {
      carouselApi.scrollNext();
    }, 4000);

    return () => clearInterval(interval);
  }, [carouselApi]);

  const handleLogout = () => {
    localStorage.removeItem('user');
    setUser(null);
  };

  const handleProductClick = () => {
    if (!checkUserExists()) {
      router.push('/login');
    }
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
      {/* NAVBAR */}
      <header className="sticky top-0 z-50 w-full bg-background/80 backdrop-blur-xl border-b border-border transition-all duration-300">
        <div className="container mx-auto px-6 h-20 flex justify-between items-center">
          <div className="flex items-center gap-3 group cursor-pointer" onClick={() => router.push('/')}>
            <div className="bg-primary p-2 rounded-xl text-primary-foreground group-hover:rotate-12 transition-transform duration-300">
              <Store className="h-6 w-6" />
            </div>
            <h1 className="text-2xl font-black tracking-tight text-primary">Modern Dairy</h1>
          </div>
          
          <div className="hidden md:flex gap-8 items-center font-medium">
            <a href="#" className="hover:text-primary transition-colors uppercase text-sm tracking-widest">Home</a>
            <a href="#" className="hover:text-primary transition-colors uppercase text-sm tracking-widest">Products</a>
            <a href="#" className="hover:text-primary transition-colors uppercase text-sm tracking-widest">About</a>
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
          </div>
        </div>
      </header>
      
      <main className="w-full">
        {/* HERO CAROUSEL */}
        <section className="relative group">
          <Carousel setApi={setCarouselApi} className="w-full" opts={{ loop: true }}>
            <CarouselContent>
              {HERO_SLIDES.map((slide) => (
                <CarouselItem key={slide.id}>
                  <div className={cn("w-full bg-gradient-to-br py-16 md:py-24 px-6 md:px-12", slide.bg)}>
                    <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 items-center gap-12">
                      <div className="text-center md:text-left space-y-8 animate-in fade-in slide-in-from-left duration-700">
                        <Badge variant="outline" className="px-4 py-1 text-primary border-primary/20 bg-primary/5 font-semibold tracking-wider">PREMIUM QUALITY</Badge>
                        <h2 className="text-5xl md:text-7xl font-extrabold text-foreground leading-[1.1] tracking-tight">
                          {slide.title} 
                          <span className="text-primary block md:inline">{slide.highlight}</span>
                        </h2>
                        <p className="text-xl md:text-2xl text-muted-foreground max-w-xl mx-auto md:mx-0 leading-relaxed">
                          {slide.desc}
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                          <Button size="lg" className="h-16 px-10 rounded-2xl text-lg font-bold shadow-xl shadow-primary/20 group">
                            Shop Now <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-2 transition-transform" />
                          </Button>
                          <Button variant="outline" size="lg" className="h-16 px-10 rounded-2xl text-lg font-bold">
                            View Offers
                          </Button>
                        </div>
                      </div>
                      <div className="flex justify-center animate-in fade-in zoom-in duration-1000 delay-300">
                        <div className="relative w-full max-w-lg aspect-square rounded-[3rem] overflow-hidden shadow-2xl shadow-black/10 rotate-3 hover:rotate-0 transition-transform duration-700 group/img">
                          <img 
                            src={slide.image} 
                            alt={slide.title} 
                            className="w-full h-full object-cover group-hover/img:scale-110 transition-transform duration-1000" 
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent flex items-end p-8 opacity-0 group-hover/img:opacity-100 transition-opacity duration-500">
                            <span className="text-white font-medium text-lg">Fresh from Our Farms</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="hidden md:flex left-8 h-12 w-12 bg-white/80 hover:bg-white text-primary border-none shadow-lg -translate-x-12 group-hover:translate-x-0 transition-all opacity-0 group-hover:opacity-100" />
            <CarouselNext className="hidden md:flex right-8 h-12 w-12 bg-white/80 hover:bg-white text-primary border-none shadow-lg translate-x-12 group-hover:translate-x-0 transition-all opacity-0 group-hover:opacity-100" />
          </Carousel>
        </section>

        <div className="container mx-auto px-6 space-y-24 py-20">
          {/* FEATURE STRIP */}
          <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: 'Free Delivery', icon: <Truck className="h-8 w-8" />, desc: `On orders over ${convertUsdToInr(50)}` },
              { title: 'Quality Guarantee', icon: <ShieldCheck className="h-8 w-8" />, desc: '100% organic & fresh' },
              { title: '24/7 Support', icon: <Headset className="h-8 w-8" />, desc: 'Always here for you' },
              { title: 'Secure Payment', icon: <CreditCard className="h-8 w-8" />, desc: 'Safe & fast checkout' }
            ].map((feature, i) => (
              <Card key={i} className="border-none bg-muted/30 hover:bg-muted/50 transition-colors group p-6 rounded-3xl text-center">
                <div className="mb-4 flex justify-center text-primary group-hover:scale-110 transition-transform duration-300">{feature.icon}</div>
                <h4 className="font-bold text-lg mb-1">{feature.title}</h4>
                <p className="text-sm text-muted-foreground">{feature.desc}</p>
              </Card>
            ))}
          </section>

          {/* CATEGORIES */}
          <section className="space-y-10">
            <div className="flex justify-between items-end">
              <div className="space-y-2">
                <Badge variant="secondary" className="px-3 py-1 font-bold uppercase tracking-widest text-[10px]">Essentials</Badge>
                <h2 className="text-4xl font-black">Popular Categories</h2>
              </div>
              <Button variant="link" className="font-bold text-primary p-0 h-auto">View All Categories <ChevronRight className="ml-1 h-4 w-4" /></Button>
            </div>
            <div className="flex flex-wrap gap-6">
              {CATEGORIES.map((cat, i) => (
                <Card key={i} className="flex-1 min-w-[160px] text-center border-none shadow-sm hover:shadow-md transition-all cursor-pointer rounded-2xl group overflow-hidden">
                  <div className="p-6 space-y-4">
                    <div className="h-24 w-24 bg-primary/10 rounded-full mx-auto flex items-center justify-center overflow-hidden group-hover:scale-110 transition-transform duration-500">
                      {cat.image ? (
                        <img src={cat.image} alt={cat.name} className="h-full w-full object-cover" />
                      ) : (
                        <span className="font-bold text-primary text-xl">{cat.name[0]}</span>
                      )}
                    </div>
                    <h3 className="font-bold group-hover:text-primary transition-colors text-lg">{cat.name}</h3>
                  </div>
                </Card>
              ))}
            </div>
          </section>

          {/* POPULAR PRODUCTS */}
          <section className="space-y-10">
            <div className="flex justify-between items-end">
              <div className="space-y-2">
                <Badge variant="secondary" className="px-3 py-1 font-bold uppercase tracking-widest text-[10px]">Hot Deals</Badge>
                <h2 className="text-4xl font-black">Most Popular Products</h2>
              </div>
              <Button size="lg" variant="outline" className="rounded-xl font-bold">See Collection</Button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-8">
              {POPULAR_PRODUCTS.map((prod) => (
                <ProductCard key={prod.id} product={prod} onClick={handleProductClick} />
              ))}
            </div>
          </section>

          {/* PROMO BANNERS */}
          <section className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="relative rounded-[2.5rem] overflow-hidden group h-[340px]">
              <img src="https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&q=80&w=1200" className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" alt="Fresh Organic Milk" />
              <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/30 to-transparent p-12 flex flex-col justify-center items-start space-y-6">
                <Badge className="bg-primary hover:bg-primary border-none px-4 py-1">Limited Offer</Badge>
                <h3 className="text-4xl font-black text-white leading-tight">Fresh Organic<br/>Farm Milk</h3>
                <p className="text-white/80 font-medium max-w-sm">Directly from our grass-fed cows to your table every single morning.</p>
                <Button size="lg" className="rounded-xl font-bold px-8 h-14 text-md">Shop Milk Now</Button>
              </div>
            </div>
            <div className="relative rounded-[2.5rem] overflow-hidden group h-[340px]">
              <img src="https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&q=80&w=1200" className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" alt="Dairy Products" />
              <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/30 to-transparent p-12 flex flex-col justify-center items-start space-y-6">
                <Badge className="bg-amber-500 hover:bg-amber-600 border-none px-4 py-1">Healthy Choice</Badge>
                <h3 className="text-4xl font-black text-white leading-tight">Low Fat Pure<br/>Dairy Delights</h3>
                <p className="text-white/80 font-medium max-w-sm">Perfectly balanced nutrients for your fit and healthy lifestyle.</p>
                <Button size="lg" className="rounded-xl font-bold px-8 h-14 text-md">Explore Now</Button>
              </div>
            </div>
          </section>

          {/* WEEKLY SPECIALS */}
          <section className="space-y-10">
            <div className="flex justify-between items-end">
              <div className="space-y-2">
                <Badge variant="secondary" className="px-3 py-1 font-bold uppercase tracking-widest text-[10px]">Weekly Selection</Badge>
                <h2 className="text-4xl font-black">This Week’s Specials</h2>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-8">
              {WEEKLY_SPECIALS.map((prod) => (
                <ProductCard key={prod.id} product={prod} onClick={handleProductClick} />
              ))}
            </div>
          </section>
        </div>
      </main>
      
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
    </div>
  );
}
