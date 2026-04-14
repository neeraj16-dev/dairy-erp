"use client";

import React from 'react';
import { Row, Col, Typography, Button } from 'antd';

const { Title, Paragraph } = Typography;

export function AboutHero() {
  return (
    <section className="container mx-auto px-6 py-20 relative overflow-hidden bg-gradient-to-br from-blue-50 to-white rounded-3xl mt-10">
      <Row align="middle" gutter={[48, 48]}>
        <Col xs={24} md={12}>
          <div className="space-y-6">
            <Typography>
              <Title level={1} className="!text-5xl !font-black !leading-tight !mb-0">
                About <span className="text-primary">Modern Dairy</span>
              </Title>
              <Title level={3} className="!text-2xl !text-muted-foreground !mt-2 !font-medium">
                Delivering Freshness from Farm to Your Doorstep
              </Title>
              <Paragraph className="!text-lg text-muted-foreground mt-6">
                We believe in the purity of nature. Since 1995, Modern Dairy has been committed to providing 
                families with the most authentic, organic, and nutritious dairy products. Direct from our grass-fed cows, 
                every drop guarantees health and happiness.
              </Paragraph>
            </Typography>
          </div>
        </Col>
        <Col xs={24} md={12} className="flex justify-center">
             <div className="relative w-full max-w-lg aspect-square rounded-[3rem] overflow-hidden shadow-2xl shadow-black/10 rotate-3 hover:rotate-0 transition-transform duration-700">
               <img 
                 src="https://images.unsplash.com/photo-1542842404-370c968bc560?auto=format&fit=crop&q=80&w=1000" 
                 alt="Farm fresh dairy" 
                 className="w-full h-full object-cover" 
               />
             </div>
        </Col>
      </Row>
    </section>
  );
}
