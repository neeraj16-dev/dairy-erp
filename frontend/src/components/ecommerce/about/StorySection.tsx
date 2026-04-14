"use client";

import React from 'react';
import { Row, Col, Typography } from 'antd';

const { Title, Paragraph } = Typography;

export function StorySection() {
  return (
    <section className="container mx-auto px-6 py-20">
      <Row align="middle" gutter={[48, 48]}>
        <Col xs={24} lg={12}>
          <Typography>
            <Title level={2} className="!text-4xl !font-black !mb-6">Our Legacy</Title>
            <Paragraph className="!text-lg !text-muted-foreground !mb-4 leading-relaxed">
              It all started in 1995 with a single cow and a dream to provide unadulterated, wholesome milk to our local community. Over the decades, Modern Dairy has grown from a humble family farm to a regional leader in premium dairy products.
            </Paragraph>
            <Paragraph className="!text-lg !text-muted-foreground leading-relaxed">
              What hasn't changed is our core philosophy: respect for nature, care for our cattle, and a relentless pursuit of quality. Our dairy is a testament to the belief that the best things in life are simple, pure, and crafted with passion.
            </Paragraph>
          </Typography>
        </Col>
        <Col xs={24} lg={12}>
             <div className="relative w-full rounded-[2.5rem] overflow-hidden shadow-xl shadow-black/5 aspect-video group">
               <img 
                 src="https://images.unsplash.com/photo-1590494165264-1ebe3602eb80?auto=format&fit=crop&q=80&w=1200" 
                 alt="Our farm" 
                 className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
               />
             </div>
        </Col>
      </Row>
    </section>
  );
}
