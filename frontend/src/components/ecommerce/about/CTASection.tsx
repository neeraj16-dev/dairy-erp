"use client";

import React from 'react';
import { Typography, Button } from 'antd';
import { useRouter } from 'next/navigation';

export function CTASection() {
  const router = useRouter();

  return (
    <section className="py-24 bg-primary text-primary-foreground text-center px-6">
      <div className="container mx-auto space-y-8">
        <Typography.Title level={2} className="!text-4xl !font-black !text-white !mb-4 !m-0">
          Ready to Taste the Difference?
        </Typography.Title>
        <Typography.Paragraph className="!text-xl !text-white/80 !max-w-2xl !mx-auto !mb-8">
          Join thousands of happy families who trust Modern Dairy for their daily nutritional needs.
        </Typography.Paragraph>
        <Button 
          type="default" 
          size="large" 
          className="h-16 px-12 rounded-2xl text-lg font-bold shadow-xl shadow-black/10 hover:!text-primary hover:!scale-105 transition-all text-primary border-none"
          onClick={() => router.push('/products')}
        >
          Shop Now
        </Button>
      </div>
    </section>
  );
}
