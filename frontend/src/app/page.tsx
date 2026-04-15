"use client";

import React, { useEffect, useState } from 'react';
import { 
  ShieldCheck, Truck, Headset, CreditCard, ArrowRight,
  ChevronRight
} from 'lucide-react';

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Carousel, 
  CarouselContent, 
  CarouselItem, 
  CarouselNext, 
  CarouselPrevious,
  type CarouselApi 
} from "@/components/ui/carousel";

import { getUser } from '@/lib/auth';
import { cn, convertUsdToInr } from "@/lib/utils";
import { Navbar } from '@/components/ecommerce/Navbar';
import { Footer } from '@/components/ecommerce/Footer';

const CATEGORIES = [
  { name: 'Milk', image: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&q=80&w=300' },
  { name: 'Paneer', image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc0?auto=format&fit=crop&q=80&w=300' },
  { name: 'Ghee', image: 'https://images.unsplash.com/photo-1589116631885-3bcff84fbc95?auto=format&fit=crop&q=80&w=300' },
  { name: 'Butter', image: 'https://images.unsplash.com/photo-1588195538326-c5b1e9f80a1b?auto=format&fit=crop&q=80&w=300' },
  { name: 'Curd', image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&q=80&w=300' },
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

export default function EcommerceHome() {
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
      
      <main className="w-full">
        {/* HERO CAROUSEL */}
        <section className="relative group">
          <Carousel setApi={setCarouselApi} className="w-full" opts={{ loop: true }}>
            <CarouselContent>
              {HERO_SLIDES.map((slide) => (
                <CarouselItem key={slide.id}>
                  <div className={cn("w-full bg-gradient-to-br py-16 md:py-24 px-6 md:px-12", slide.bg)}>
                    <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 items-center gap-12">
                      <div className="text-center md:text-left space-y-6 sm:space-y-8 animate-in fade-in slide-in-from-left duration-700">
                        <Badge variant="outline" className="px-4 py-1 text-primary border-primary/20 bg-primary/5 font-semibold tracking-wider">PREMIUM QUALITY</Badge>
                        <h2 className="text-4xl sm:text-5xl md:text-7xl font-extrabold text-foreground leading-[1.1] tracking-tight">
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
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-end gap-4">
              <div className="space-y-2">
                <Badge variant="secondary" className="px-3 py-1 font-bold uppercase tracking-widest text-[10px]">Essentials</Badge>
                <h2 className="text-3xl sm:text-4xl font-black">Popular Categories</h2>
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
        </div>
      </main>
      
      <Footer />
    </div>
  );
}
