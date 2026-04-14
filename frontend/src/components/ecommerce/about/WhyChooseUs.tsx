"use client";

import React from 'react';
import { Row, Col, Card, Typography } from 'antd';
import { Heart, Droplet, Sun, Wind } from 'lucide-react';

const { Title, Paragraph } = Typography;

const reasons = [
  { title: "Pure Ingredients", icon: <Droplet className="w-8 h-8" />, desc: "No artificial additives, just pure farm-fresh goodness." },
  { title: "Animal Welfare", icon: <Heart className="w-8 h-8" />, desc: "Happy cows produce better milk. Our cattle roam freely." },
  { title: "Sustainable Farming", icon: <Sun className="w-8 h-8" />, desc: "We use renewable energy and eco-friendly practices." },
  { title: "Hygienic Process", icon: <Wind className="w-8 h-8" />, desc: "State-of-the-art facilities ensure untouched processing." },
];

export function WhyChooseUs() {
  return (
    <section className="bg-muted py-20">
      <div className="container mx-auto px-6">
        <Typography className="text-center mb-16">
          <Title level={2} className="!text-4xl !font-black !mb-4">Why Choose Us</Title>
          <Paragraph className="!text-lg !text-muted-foreground !max-w-2xl !mx-auto">
            Discover the difference that passion, care, and tradition can make in your daily dairy consumed.
          </Paragraph>
        </Typography>

        <Row gutter={[32, 32]}>
          {reasons.map((reason, i) => (
            <Col xs={24} sm={12} lg={6} key={i}>
              <Card 
                hoverable
                className="h-full rounded-3xl border-none shadow-sm hover:shadow-md transition-all group"
              >
                <div className="bg-primary/10 w-16 h-16 rounded-2xl flex items-center justify-center text-primary mb-6 group-hover:-translate-y-2 transition-transform duration-300">
                  {reason.icon}
                </div>
                <Typography>
                  <Title level={4} className="!font-bold !mb-3">{reason.title}</Title>
                  <Paragraph className="!text-muted-foreground !mb-0 leading-relaxed">{reason.desc}</Paragraph>
                </Typography>
              </Card>
            </Col>
          ))}
        </Row>
      </div>
    </section>
  );
}
