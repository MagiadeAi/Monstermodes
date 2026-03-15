import React from 'react';
import { ProductCard } from '../pages/Products';

const FEATURED_PRODUCTS = [
  {
    id: '1',
    name: 'Carbon Fiber Hood V2',
    price: '₹74,999',
    description: 'Ultra-lightweight real carbon fiber hood for enhanced performance and aggressive styling.',
    image: '/assets/products/carbon-hood.jpg'
  },
  {
    id: '2',
    name: 'Performance Exhaust System',
    price: '₹1,04,999',
    description: 'Transform your vehicle\'s sound and performance with our premium titanium exhaust system.',
    image: '/assets/products/exhaust-system.jpg'
  },
  {
    id: '3',
    name: 'Premium Forged Wheels (Set of 4)',
    price: '₹1,99,999',
    description: 'Lightweight forged wheels engineered for track-level performance and street durability.',
    image: '/assets/products/forged-wheels.jpg'
  }
];

export default function FeaturedProducts() {
  return (
    <section className="featured-products" style={{ padding: 'var(--section-padding) 0' }}>
      <div className="container">
        <h2 className="section-title" style={{ textAlign: 'center', marginBottom: '3rem' }}>
          Featured <span className="text-accent">Products</span>
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2rem' }}>
          {FEATURED_PRODUCTS.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
