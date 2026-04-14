"use client";

import React from 'react';
import { Row, Col, Typography, Card } from 'antd';
import { MapPin, Phone, Mail, User } from 'lucide-react';

const { Title, Paragraph } = Typography;

export function ContactSection() {
  return (
    <section className="bg-[#EAE4D9]/40 py-20">
      <div className="container mx-auto px-6">
        <Typography className="text-center mb-16">
          <Title level={2} className="!text-4xl !font-black !mb-2">Contact Us</Title>
          <div className="h-1.5 w-16 mx-auto bg-primary rounded-full"></div>
        </Typography>

        <Row gutter={[48, 48]}>
          <Col xs={24} lg={10}>
            <Card className="border-none shadow-lg rounded-3xl bg-white h-full" styles={{ body: { padding: '2.5rem' } }}>
              <Title level={3} className="!font-black !mb-8 text-primary">Our Address</Title>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="bg-primary/10 p-3 rounded-full text-primary mt-1">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <Title level={5} className="!font-bold !m-0">Head Office</Title>
                    <Paragraph className="!text-muted-foreground !mb-0 text-lg">
                      Kothrud, Pune - 411038<br/>
                      Maharashtra, India
                    </Paragraph>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-primary/10 p-3 rounded-full text-primary mt-1">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <Title level={5} className="!font-bold !m-0">Phone</Title>
                    <Paragraph className="!text-muted-foreground !mb-0 text-lg">
                      +91 7972944722
                    </Paragraph>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-primary/10 p-3 rounded-full text-primary mt-1">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <Title level={5} className="!font-bold !m-0">Email</Title>
                    <Paragraph className="!text-muted-foreground !mb-0 text-lg">
                      ajayborse@moderndairy.in
                    </Paragraph>
                  </div>
                </div>
              </div>
            </Card>
          </Col>

          <Col xs={24} lg={14}>
            <Card className="border-none shadow-lg rounded-3xl bg-white h-full" styles={{ body: { padding: '2.5rem' } }}>
              <Title level={3} className="!font-black !mb-8 text-primary">For Business and Co-operation Enquiries</Title>

              <Row gutter={[24, 24]}>
                {[
                  { name: "Ajay Borse", phone: "+91 7972944722", email: "ajayborse@moderndairy.in" },
                  { name: "Neeraj Mayekar", phone: "+91 7057851756", email: "neerajmayekar@moderndairy.in" },
                  { name: "Om Gargote", phone: "+91 9730603021", email: "omgargote@moderndairy.in" },
                ].map((person, i) => (
                  <Col xs={24} sm={12} key={i}>
                    <div className="bg-muted/30 p-5 rounded-2xl border border-border/50 h-full">
                      <div className="flex items-center gap-3 mb-3">
                        <User className="w-5 h-5 text-primary" />
                        <Title level={5} className="!m-0 !font-bold">{person.name}</Title>
                      </div>
                      <div className="space-y-1 pl-8">
                        <Paragraph className="!text-muted-foreground !mb-0 text-sm flex items-center gap-2">
                          <Phone className="w-4 h-4" /> {person.phone}
                        </Paragraph>
                        <Paragraph className="!text-muted-foreground !mb-0 text-sm flex items-center gap-2">
                          <Mail className="w-4 h-4" /> {person.email}
                        </Paragraph>
                      </div>
                    </div>
                  </Col>
                ))}
              </Row>
            </Card>
          </Col>
        </Row>
      </div>
    </section>
  );
}
