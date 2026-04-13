import React from 'react';
import { Typography, Button } from 'antd';

const { Title, Text } = Typography;

const EcommerceHero = () => {
  return (
    <section style={{ 
      display: 'flex', 
      minHeight: '600px', 
      backgroundColor: '#ffffff', 
      overflow: 'hidden', 
      flexWrap: 'wrap' 
    }}>
      {/* Left Side */}
      <div style={{ 
        flex: '1 1 50%', 
        padding: '5rem 8%', 
        display: 'flex', 
        flexDirection: 'column', 
        justifyContent: 'center',
        backgroundColor: '#ffffff',
        minWidth: '300px'
      }}>
        <Title level={1} style={{ fontSize: '3.5rem', fontWeight: 800, lineHeight: 1.2, margin: 0, color: '#1f2937' }}>
          Relish Into Pure <br />
          <span style={{ color: '#fa541c' }}>Creaminess!</span>
        </Title>
        
        <div style={{ height: '6px', width: '80px', backgroundColor: '#1677ff', borderRadius: '4px', margin: '24px 0' }} />
        
        <Text style={{ fontSize: '1.2rem', color: '#6b7280', marginBottom: '40px', maxWidth: '80%', display: 'block' }}>
          Modern Special Curd is prepared from purest, freshest pasteurized toned milk.
        </Text>
        
        <div>
          <Button 
            type="primary" 
            size="large" 
            shape="round" 
            style={{ 
              height: '48px', 
              padding: '0 32px', 
              fontSize: '1.1rem', 
              backgroundColor: '#1677ff', 
              boxShadow: '0 6px 16px rgba(22, 119, 255, 0.25)' 
            }}
          >
            Shop Now
          </Button>
        </div>
      </div>

      {/* Right Side */}
      <div style={{ 
        flex: '1 1 50%', 
        padding: '4rem', 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center',
        background: 'linear-gradient(135deg, #e6f4ff 0%, #bae0ff 100%)',
        minWidth: '300px'
      }}>
        <div style={{
          width: '100%',
          maxWidth: '400px',
          height: 'auto',
          aspectRatio: '4/5',
          backgroundColor: '#ffffff',
          borderRadius: '24px',
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          overflow: 'hidden'
        }}>
          <img 
            src="https://placehold.co/400x500/ffffff/1677ff?text=Dairy+Product" 
            alt="Product Image Placeholder" 
            style={{ width: '100%', height: '100%', objectFit: 'contain' }} 
          />
        </div>
      </div>
    </section>
  );
};

export default EcommerceHero;
