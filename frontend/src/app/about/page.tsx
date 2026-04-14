"use client";

import React, { useEffect, useState } from 'react';
import { Navbar } from '@/components/ecommerce/Navbar';
import { Footer } from '@/components/ecommerce/Footer';
import { getUser } from '@/lib/auth';
import { Row, Col, Typography, Card, Button, Divider } from 'antd';
import { CheckCircle2, ShieldCheck, Leaf, Users, Award, MapPin, Phone, Mail, User } from 'lucide-react';

const { Title, Paragraph } = Typography;

export default function AboutPage() {
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const currentUser = getUser();
    if (currentUser) {
      setUser(currentUser);
    }
    setLoading(false);
  }, []);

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
        {/* 1. Hero Section */}
        <section className="container mx-auto px-6 py-20 mt-10 text-center bg-gradient-to-br from-blue-50 to-white rounded-3xl">
          <Typography>
            <Title level={1} className="!text-5xl !font-black !leading-tight !mb-0">
              About <span className="text-primary">Modern Dairy</span>
            </Title>
            <Paragraph className="!text-lg text-muted-foreground mt-6 max-w-3xl mx-auto">
              Delivering farm-fresh goodness to your doorstep every single day. We believe in quality, purity, and the simple joy of wholesome dairy products.
            </Paragraph>
          </Typography>
        </section>

        {/* 2. Features Section */}
        <section className="container mx-auto px-6 py-20">
          <Typography>
            <Title level={2} className="!text-3xl !font-bold text-center !mb-12">Our Features</Title>
          </Typography>
          <Row gutter={[24, 24]}>
            <Col xs={24} md={8}>
              <Card hoverable className="h-full text-center rounded-2xl border-none shadow-sm hover:shadow-md transition-all">
                <div className="flex justify-center mb-4">
                  <div className="p-4 bg-blue-50 rounded-full text-primary">
                    <Leaf size={32} />
                  </div>
                </div>
                <Typography>
                  <Title level={4}>100% Organic</Title>
                  <Paragraph className="text-muted-foreground">Sourced ethically from healthy, grass-fed cows ensuring pure organic milk.</Paragraph>
                </Typography>
              </Card>
            </Col>
            <Col xs={24} md={8}>
              <Card hoverable className="h-full text-center rounded-2xl border-none shadow-sm hover:shadow-md transition-all">
                <div className="flex justify-center mb-4">
                  <div className="p-4 bg-blue-50 rounded-full text-primary">
                    <ShieldCheck size={32} />
                  </div>
                </div>
                <Typography>
                  <Title level={4}>Quality Tested</Title>
                  <Paragraph className="text-muted-foreground">Every batch undergoes 24+ quality checks to ensure maximum safety and purity.</Paragraph>
                </Typography>
              </Card>
            </Col>
            <Col xs={24} md={8}>
              <Card hoverable className="h-full text-center rounded-2xl border-none shadow-sm hover:shadow-md transition-all">
                <div className="flex justify-center mb-4">
                  <div className="p-4 bg-blue-50 rounded-full text-primary">
                    <CheckCircle2 size={32} />
                  </div>
                </div>
                <Typography>
                  <Title level={4}>Fresh Delivery</Title>
                  <Paragraph className="text-muted-foreground">Cold chain logistics ensures our products retain freshness until they reach you.</Paragraph>
                </Typography>
              </Card>
            </Col>
          </Row>
        </section>

        {/* 3. Our Story Section */}
        <section className="bg-slate-50 py-20">
          <div className="container mx-auto px-6">
            <Row gutter={[48, 48]} align="middle">
              <Col xs={24} md={12}>
                <Typography>
                  <Title level={2} className="!text-3xl !font-bold">Our Story</Title>
                  <Paragraph className="!text-lg text-muted-foreground mt-4">
                    Founded with a vision to revolutionize the dairy industry, Modern Dairy started as a small initiative to connect local farmers directly with consumers. Over the years, we have grown into a trusted brand known for our unwavering commitment to quality and transparency.
                  </Paragraph>
                  <Paragraph className="!text-lg text-muted-foreground mt-4">
                    Our journey is rooted in sustainability and ethical farming practices. We ensure our cattle are well cared for, which translates into naturally superior milk and dairy products for you and your family.
                  </Paragraph>
                </Typography>
                <Button type="primary" size="large" className="mt-6 bg-primary" shape="round">
                  Discover More
                </Button>
              </Col>
              <Col xs={24} md={12}>
                <div className="relative w-full aspect-[4/3] rounded-3xl overflow-hidden shadow-xl">
                  <img src="https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&q=80&w=1000" alt="Dairy Farm" className="w-full h-full object-cover" />
                </div>
              </Col>
            </Row>
          </div>
        </section>

        {/* 4. Why Choose Us */}
        <section className="container mx-auto px-6 py-20">
          <Typography className="text-center mb-12">
            <Title level={2} className="!text-3xl !font-bold">Why Choose Us</Title>
          </Typography>
          <Row gutter={[32, 32]}>
            <Col xs={24} md={12}>
              <Card className="h-full rounded-2xl">
                <div className="flex items-start gap-4">
                  <Award className="text-primary flex-shrink-0" size={32} />
                  <Typography>
                    <Title level={4}>Award-Winning Taste</Title>
                    <Paragraph className="text-muted-foreground">Recognized repeatedly for our creamy, rich flavors that enhance your daily meals. Taste the difference of truly fresh milk.</Paragraph>
                  </Typography>
                </div>
                <Divider />
                <div className="flex items-start gap-4">
                  <Users className="text-primary flex-shrink-0" size={32} />
                  <Typography>
                    <Title level={4}>Community Focused</Title>
                    <Paragraph className="text-muted-foreground mb-0">We actively support our local farming community, ensuring fair trade and sustainable economic growth for all partners.</Paragraph>
                  </Typography>
                </div>
              </Card>
            </Col>
            <Col xs={24} md={12}>
              <div className="relative w-full h-full min-h-[300px] rounded-3xl overflow-hidden shadow-lg">
                <img src="https://images.unsplash.com/photo-1628085448378-00a454848074?auto=format&fit=crop&q=80&w=1000" alt="Why Choose Us" className="w-full h-full object-cover absolute inset-0" />
              </div>
            </Col>
          </Row>
        </section>

        {/* 5. Our Clients */}
        <section className="bg-blue-50 py-20 rounded-3xl container mx-auto px-6 mb-20">
          <Typography className="text-center mb-12">
            <Title level={2} className="!text-3xl !font-bold">Our Clients</Title>
            <Paragraph className="text-muted-foreground max-w-2xl mx-auto">
              We supply fresh dairy to some of the most renowned cafes, restaurants, and retail partners across the region.
            </Paragraph>
          </Typography>
          <Row gutter={[24, 24]} justify="center">
            {[1, 2, 3, 4, 5].map((item) => (
              <Col xs={12} sm={8} md={4} key={item}>
                <div className="bg-white p-6 rounded-2xl shadow-sm text-center font-bold text-slate-400 hover:text-primary transition-colors cursor-default">
                  PARTNER {item}
                </div>
              </Col>
            ))}
          </Row>
        </section>

        {/* 6. Contact Us */}
        <section className="container mx-auto px-6 pb-20">
          <Typography className="text-center mb-12">
            <Title level={2} className="!text-3xl !font-bold">Contact Us</Title>
          </Typography>
          <Row gutter={[32, 32]}>
            <Col xs={24} lg={8}>
              <Card className="h-full rounded-2xl shadow-md border-none">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-3 bg-blue-50 rounded-full text-primary">
                    <MapPin size={24} />
                  </div>
                  <Typography>
                    <Title level={4} className="!mb-0">Head Office</Title>
                  </Typography>
                </div>
                <Typography>
                  <Paragraph className="text-lg mb-1 font-medium">Modern Dairy Pvt. Ltd.</Paragraph>
                  <Paragraph className="text-muted-foreground mb-0">Kothrud, Pune - 411038</Paragraph>
                  <Paragraph className="text-muted-foreground">Maharashtra, India</Paragraph>
                </Typography>
              </Card>
            </Col>
            
            <Col xs={24} lg={16}>
              <Card className="h-full rounded-2xl shadow-md border-none" style={{ padding: '8px' }}>
                <Typography>
                  <Title level={4} className="!mb-8">Key Personnel</Title>
                </Typography>
                <Row gutter={[24, 32]}>
                  <Col xs={24} md={8}>
                    <div className="flex flex-col gap-2">
                       <Typography.Text className="font-semibold text-lg flex items-center gap-2"><User size={18}/> Ajay Borse</Typography.Text>
                       <Typography.Text className="text-muted-foreground flex items-center gap-2"><Phone size={16}/> 7972944722</Typography.Text>
                       <Typography.Text className="text-muted-foreground flex items-center gap-2 block truncate" title="ajayborse@moderndairy.in"><Mail size={16}/> ajayborse@moderndairy.in</Typography.Text>
                    </div>
                  </Col>
                  <Col xs={24} md={8}>
                    <div className="flex flex-col gap-2">
                       <Typography.Text className="font-semibold text-lg flex items-center gap-2"><User size={18}/> Neeraj Mayekar</Typography.Text>
                       <Typography.Text className="text-muted-foreground flex items-center gap-2"><Phone size={16}/> 7057851756</Typography.Text>
                       <Typography.Text className="text-muted-foreground flex items-center gap-2 block truncate" title="neerajmayekar@moderndairy.in"><Mail size={16}/> neerajmayekar@moderndairy.in</Typography.Text>
                    </div>
                  </Col>
                  <Col xs={24} md={8}>
                    <div className="flex flex-col gap-2">
                       <Typography.Text className="font-semibold text-lg flex items-center gap-2"><User size={18}/> Om Gargote</Typography.Text>
                       <Typography.Text className="text-muted-foreground flex items-center gap-2"><Phone size={16}/> 9730603021</Typography.Text>
                       <Typography.Text className="text-muted-foreground flex items-center gap-2 block truncate" title="omgargote@moderndairy.in"><Mail size={16}/> omgargote@moderndairy.in</Typography.Text>
                    </div>
                  </Col>
                </Row>
              </Card>
            </Col>
          </Row>
        </section>
      </main>

      <Footer />
    </div>
  );
}
