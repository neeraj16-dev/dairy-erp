"use client";

import React, { useState } from 'react';
import { Layout, Menu, Button, Typography, Row, Col, Space, Card, Drawer } from 'antd';
import { SearchOutlined, ShoppingCartOutlined, LeftOutlined, RightOutlined, MenuOutlined } from '@ant-design/icons';

const { Header, Content } = Layout;
const { Title, Paragraph } = Typography;

export default function ModernDairyHomepage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <Layout style={{ minHeight: '100vh', backgroundColor: '#e6f4ff', overflow: 'hidden' }}>
      <style>{`
        @keyframes float {
          0% { transform: translateY(0px); }
          50% { transform: translateY(-15px); }
          100% { transform: translateY(0px); }
        }
        .bg-curve {
          position: absolute;
          top: 0;
          left: 0;
          width: 55%;
          height: 100%;
          background-color: #ffffff;
          border-bottom-right-radius: 250px;
          z-index: 1;
          box-shadow: 20px 0 50px rgba(22, 119, 255, 0.05);
        }
        @media (max-width: 768px) {
          .bg-curve {
            width: 100%;
            height: 60%;
            border-bottom-right-radius: 0;
            border-bottom-left-radius: 40px;
            border-bottom-right-radius: 40px;
          }
          .desktop-menu {
            display: none !important;
          }
          .mobile-menu-btn {
            display: block !important;
          }
        }
        .mobile-menu-btn {
          display: none;
        }
      `}</style>

      {/* --- Navbar Section --- */}
      <Header style={{ 
        backgroundColor: '#fff', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'space-between',
        padding: '0 5%',
        height: '80px',
        position: 'relative',
        zIndex: 10,
        boxShadow: '0 4px 12px rgba(0,0,0,0.05)'
      }}>
        {/* Logo */}
        <div style={{ fontSize: '24px', fontWeight: 800, color: '#1677ff', letterSpacing: '-0.5px' }}>
          Modern Dairy
        </div>
        
        {/* Desktop Navigation */}
        <Menu 
          className="desktop-menu"
          mode="horizontal" 
          defaultSelectedKeys={['home']}
          items={[
            { key: 'home', label: 'Home' },
            { key: 'products', label: 'Products' },
            { key: 'about', label: 'About Us' },
            { key: 'contact', label: 'Contact Us' }
          ]} 
          style={{ 
            flex: 1, 
            justifyContent: 'flex-end', 
            borderBottom: 'none', 
            fontSize: '16px',
            fontWeight: 500,
            marginRight: '32px',
            backgroundColor: 'transparent'
          }}
        />
        
        {/* Desktop Actions */}
        <Space size="middle" className="desktop-menu">
           <Button type="text" icon={<SearchOutlined style={{ fontSize: '20px' }} />} />
           <Button type="primary" shape="round" icon={<ShoppingCartOutlined style={{ fontSize: '20px' }} />} style={{ height: '40px' }}>
             Cart (0)
           </Button>
        </Space>

        {/* Mobile Menu Toggle */}
        <Button 
          className="mobile-menu-btn" 
          type="text" 
          icon={<MenuOutlined style={{ fontSize: '24px' }} />} 
          onClick={() => setMobileMenuOpen(true)}
        />
      </Header>

      {/* Mobile Drawer */}
      <Drawer
        title="Modern Dairy"
        placement="right"
        onClose={() => setMobileMenuOpen(false)}
        open={mobileMenuOpen}
      >
        <Menu 
          mode="inline" 
          defaultSelectedKeys={['home']}
          items={[
            { key: 'home', label: 'Home' },
            { key: 'products', label: 'Products' },
            { key: 'about', label: 'About Us' },
            { key: 'contact', label: 'Contact Us' }
          ]} 
          style={{ borderRight: 'none', marginBottom: '24px' }}
        />
        <Button type="primary" block size="large" icon={<ShoppingCartOutlined />}>
          View Cart
        </Button>
      </Drawer>

      {/* --- Hero Section --- */}
      <Content style={{ position: 'relative' }}>
        {/* Split Screen Background */}
        <div className="bg-curve" />

        <Row style={{ minHeight: 'calc(100vh - 80px)', position: 'relative', zIndex: 2 }}>
          {/* Left Side: Content */}
          <Col xs={24} md={13} style={{ 
            padding: '80px 8%', 
            display: 'flex', 
            flexDirection: 'column', 
            justifyContent: 'center' 
          }}>
            <Space direction="vertical" size="large" style={{ maxWidth: '600px', width: '100%' }}>
              <div style={{ position: 'relative' }}>
                <Title level={1} style={{ 
                  fontSize: 'clamp(2.5rem, 5vw, 4.5rem)', 
                  fontWeight: 800, 
                  lineHeight: 1.1,
                  margin: 0,
                  color: '#1f1f1f'
                }}>
                  Relish Into Pure <span style={{ color: '#fa8c16' }}>Creaminess!</span>
                </Title>
                <div style={{ 
                  width: '80px', 
                  height: '6px', 
                  backgroundColor: '#fa8c16', 
                  borderRadius: '3px', 
                  marginTop: '16px' 
                }} />
              </div>
              
              <Paragraph style={{ 
                fontSize: '1.25rem', 
                color: '#595959', 
                lineHeight: 1.6,
                marginTop: '8px'
              }}>
                Modern Special Curd is prepared from purest, freshest pasteurized toned milk. 
                Experience the authentic taste of tradition with every spoonful.
              </Paragraph>
              
              <Button type="primary" size="large" shape="round" style={{ 
                height: '56px', 
                padding: '0 48px', 
                fontSize: '1.1rem', 
                fontWeight: 600,
                backgroundColor: '#1677ff', 
                boxShadow: '0 8px 20px rgba(22, 119, 255, 0.3)',
                marginTop: '8px'
              }}>
                Shop Now
              </Button>
              
              {/* Carousel Controls */}
              <div style={{ marginTop: '32px', display: 'flex', alignItems: 'center', gap: '16px' }}>
                <Button shape="circle" icon={<LeftOutlined />} size="large" style={{ 
                  border: 'none', 
                  boxShadow: '0 4px 12px rgba(0,0,0,0.08)' 
                }} />
                <Button shape="circle" icon={<RightOutlined />} size="large" style={{ 
                  backgroundColor: '#1677ff', 
                  color: '#fff', 
                  border: 'none', 
                  boxShadow: '0 4px 12px rgba(22, 119, 255, 0.4)' 
                }} />
              </div>
            </Space>
          </Col>

          {/* Right Side: Product Display */}
          <Col xs={24} md={11} style={{ 
            display: 'flex', 
            justifyContent: 'center', 
            alignItems: 'center', 
            padding: '40px' 
          }}>
             <div style={{ 
               position: 'relative',
               animation: 'float 4s ease-in-out infinite' 
             }}>
               {/* Decorative background glow */}
               <div style={{
                 position: 'absolute',
                 top: '50%',
                 left: '50%',
                 transform: 'translate(-50%, -50%)',
                 width: '120%',
                 height: '120%',
                 borderRadius: '50%',
                 backgroundColor: 'rgba(255, 255, 255, 0.4)',
                 filter: 'blur(40px)',
                 zIndex: 0
               }} />

               <Card 
                 style={{ 
                   width: '360px', 
                   maxWidth: '100%',
                   background: 'linear-gradient(145deg, #ffffff, #f0f5ff)',
                   borderRadius: '30px',
                   boxShadow: '0 30px 60px rgba(0, 80, 200, 0.15)',
                   border: '1px solid rgba(255,255,255,0.8)',
                   position: 'relative',
                   zIndex: 1,
                   overflow: 'hidden'
                 }}
                 bodyStyle={{ padding: '40px 24px', textAlign: 'center' }}
               >
                  <div style={{ 
                    width: '240px', 
                    height: '240px', 
                    margin: '0 auto 32px',
                    borderRadius: '50%',
                    background: '#fff',
                    boxShadow: '0 15px 35px rgba(0,0,0,0.08)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    overflow: 'hidden'
                  }}>
                    {/* Placeholder image */}
                    <img 
                      src="https://images.unsplash.com/photo-1563636619-e9143da7973b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" 
                      alt="Modern Special Curd" 
                      style={{ 
                        width: '100%', 
                        height: '100%', 
                        objectFit: 'cover' 
                      }} 
                    />
                  </div>
                  
                  <div style={{ 
                    display: 'inline-block',
                    padding: '4px 16px',
                    backgroundColor: '#e6f4ff',
                    color: '#1677ff',
                    borderRadius: '20px',
                    fontWeight: 600,
                    fontSize: '0.85rem',
                    marginBottom: '16px',
                    border: '1px solid #bae0ff'
                  }}>
                    100% Natural Fresh
                  </div>
                  
                  <Title level={3} style={{ margin: '0 0 8px 0', fontWeight: 700, color: '#1f1f1f' }}>
                    Special Curd
                  </Title>
                  
                  <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'baseline', gap: '8px' }}>
                    <span style={{ fontSize: '1.75rem', fontWeight: 800, color: '#fa8c16' }}>$4.99</span>
                    <span style={{ color: '#8c8c8c', textDecoration: 'line-through', fontSize: '1.1rem' }}>$6.99</span>
                  </div>
               </Card>
             </div>
          </Col>
        </Row>
      </Content>
    </Layout>
  );
}
