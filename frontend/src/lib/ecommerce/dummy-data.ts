export const POPULAR_PRODUCTS = [
  { id: 1, name: 'Amul Milk', price: 2.99, oldPrice: 3.50, image: 'https://images.unsplash.com/photo-1563636619-e9143da7973b?auto=format&fit=crop&q=80&w=600', isNew: false, isOnSale: true, discount: '15% OFF', stock: 'high', shelfLife: '3 Days', description: 'Fresh, full-cream Amul Milk sourced daily from our partner farms. Perfect for your morning coffee, tea, or just a healthy glass of nutrition.' },
  { id: 2, name: 'Fresh Paneer', price: 5.49, image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc0?auto=format&fit=crop&q=80&w=600', isNew: true, isOnSale: false, stock: 'low', shelfLife: '7 Days', description: 'Soft and malai-rich fresh paneer, handmade to ensure the perfect texture for all your favorite dishes like Paneer Butter Masala and Palak Paneer.' },
  { id: 3, name: 'Desi Ghee', price: 12.99, oldPrice: 15.00, image: 'https://images.unsplash.com/photo-1589116631885-3bcff84fbc95?auto=format&fit=crop&q=80&w=600', isNew: false, isOnSale: true, discount: '13% OFF', stock: 'high', shelfLife: '6 Months', description: 'Pure authentic Desi Ghee prepared using the traditional Bilona method. It brings authentic aroma and a healthy dose of good fats to your meals.' },
  { id: 4, name: 'Butter Pack', price: 4.29, image: 'https://images.unsplash.com/photo-1588195538326-c5b1e9f80a1b?auto=format&fit=crop&q=80&w=600', isNew: true, isOnSale: false, stock: 'high', shelfLife: '3 Months', description: 'Classic salted butter pack. Spread it on your toast or use it for baking to get that rich, creamy flavor.' },
  { id: 5, name: 'Sweet Lassi', price: 1.99, image: 'https://images.unsplash.com/photo-1510629954389-c1e0da473e6a?auto=format&fit=crop&q=80&w=600', isNew: false, isOnSale: false, stock: 'low', shelfLife: '2 Days', description: 'Refreshing sweet lassi, churned with the finest yogurt and a touch of rose water. A perfect summer cooler.' },
  { id: 10, name: 'Toned Milk', price: 2.49, oldPrice: 3.00, image: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&q=80&w=600', isNew: false, isOnSale: true, discount: '17% OFF', stock: 'high', shelfLife: '3 Days', description: 'Low-fat toned milk designed for fitness enthusiasts without compromising on the taste and essential nutrients.' },
];

export const WEEKLY_SPECIALS = [
  { id: 6, name: 'Mango Shrikhand', price: 3.99, image: 'https://images.unsplash.com/photo-1553530666-ba11a91d1ea0?auto=format&fit=crop&q=80&w=600', isNew: false, isOnSale: false, stock: 'high', shelfLife: '10 Days', description: 'Delicious strained yogurt dessert flavored with authentic Alphonso mango pulp and a hint of cardamom.' },
  { id: 7, name: 'Premium Tofu', price: 4.99, oldPrice: 6.99, image: 'https://images.unsplash.com/photo-1582283526569-8086036f0db5?auto=format&fit=crop&q=80&w=600', isNew: false, isOnSale: true, discount: '20% OFF', stock: 'low', shelfLife: '1 Month', description: 'High-quality organic tofu block. A great vegan alternative rich in protein, perfect for stir-fries and salads.' },
  { id: 8, name: 'Organic Mawa', price: 8.99, image: 'https://images.unsplash.com/photo-1601314167099-232775b083ab?auto=format&fit=crop&q=80&w=600', isNew: true, isOnSale: false, stock: 'high', shelfLife: '5 Days', description: 'Fresh, unsweetened mawa/khoya ready to be transformed into your favorite festive Indian sweets.' },
  { id: 9, name: 'Flavored Lassi', price: 2.49, oldPrice: 3.00, image: 'https://images.unsplash.com/photo-1570535218765-b1a9af73fb4e?auto=format&fit=crop&q=80&w=600', isNew: false, isOnSale: true, discount: '15% OFF', stock: 'high', shelfLife: '2 Days', description: 'Thick, creamy fruit-flavored lassi providing a tangy and sweet blast of flavor to quench your thirst.' },
  { id: 11, name: 'Fresh Curd', price: 1.49, image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&q=80&w=600', isNew: true, isOnSale: false, stock: 'low', shelfLife: '5 Days', description: 'Thick, set curd naturally rich in probiotics. An essential accompaniment to every Indian meal.' },
];

export const ALL_PRODUCTS = [...POPULAR_PRODUCTS, ...WEEKLY_SPECIALS];

export const getProductById = (id: number | string) => {
  return ALL_PRODUCTS.find((p) => p.id.toString() === id.toString());
};
