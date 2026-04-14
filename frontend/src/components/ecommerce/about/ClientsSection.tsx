"use client";

import React from 'react';
import { Row, Col, Card, Typography } from 'antd';

const { Title } = Typography;

const clients = [
  "Courtyard Marriott",
  "JW Marriott",
  "Metro Cash & Carry",
  "Nature's Basket",
  "Reliance Fresh",
  "Sheraton Grand"
];

export function ClientsSection() {
  return (
    <section className="container mx-auto px-6 py-20 text-center">
      <div className="mb-16 inline-block">
        <Title level={2} className="!text-4xl !font-black !mb-2">Our Clients</Title>
        <div className="h-1.5 w-1/2 mx-auto bg-amber-500 rounded-full"></div>
      </div>

      <Row gutter={[24, 24]} justify="center">
        {clients.map((client, i) => (
          <Col xs={12} sm={8} md={6} lg={4} key={i}>
            <Card 
              hoverable
              className="bg-[#FDFBF7] border-none shadow-sm hover:shadow-md transition-all rounded-2xl flex items-center justify-center h-24 group"
              styles={{ body: { padding: '1rem', width: '100%', textAlign: 'center' } }}
            >
              <Title level={5} className="!m-0 !text-gray-600 group-hover:!text-primary transition-colors !font-bold">
                {client}
              </Title>
            </Card>
          </Col>
        ))}
      </Row>
    </section>
  );
}
