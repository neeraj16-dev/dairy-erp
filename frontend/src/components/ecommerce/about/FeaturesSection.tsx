"use client";

import React from 'react';
import { Row, Col, Card, Typography } from 'antd';
import { ShieldCheck, Truck, Headset, CreditCard } from 'lucide-react';

const { Title, Paragraph } = Typography;

const features = [
  { title: 'Fresh Products', icon: <ShieldCheck className="h-8 w-8" />, desc: '100% organic & farm fresh' },
  { title: 'Quality Guarantee', icon: <ShieldCheck className="h-8 w-8" />, desc: 'Strict purity standards' },
  { title: 'Fast Delivery', icon: <Truck className="h-8 w-8" />, desc: 'Quick & reliable transport' },
  { title: 'Secure Payment', icon: <CreditCard className="h-8 w-8" />, desc: 'Safe & fast checkout' }
];

export function FeaturesSection() {
  return (
    <section className="container mx-auto px-6 py-20">
      <Row gutter={[32, 32]}>
        {features.map((feature, i) => (
          <Col xs={24} sm={12} lg={6} key={i}>
            <Card 
              hoverable
              className="border-none bg-muted/30 hover:bg-muted/50 transition-colors group p-4 rounded-3xl text-center shadow-none h-full"
              styles={{ body: { padding: 0 } }}
            >
              <div className="mb-4 flex justify-center text-primary group-hover:scale-110 transition-transform duration-300">
                {feature.icon}
              </div>
              <Typography>
                <Title level={4} className="!font-bold !text-lg !mb-1">{feature.title}</Title>
                <Paragraph className="!text-sm !text-muted-foreground !mb-0">{feature.desc}</Paragraph>
              </Typography>
            </Card>
          </Col>
        ))}
      </Row>
    </section>
  );
}
