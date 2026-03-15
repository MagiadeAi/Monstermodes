import React from 'react';
import { Link } from 'react-router-dom';

const MOCK_PRODUCTS = [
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
  },
  {
    id: '4',
    name: 'Aero Front Splitter',
    price: '₹37,499',
    description: 'Aggressive aero dynamics design that improves front-end grip at high speeds.',
    image: '/assets/products/aero-splitter.jpg'
  },
  {
    id: '5',
    name: 'LED Infinity Taillights',
    price: '₹28,999',
    description: 'Modernize the rear of your car with our plug-and-play LED taillight assembly.',
    image: '/assets/products/led-taillights.jpg'
  },
  {
    id: '6',
    name: 'Sport Steering Wheel',
    price: '₹45,999',
    description: 'Alcantara-wrapped racing steering wheel with LED shift indicators.',
    image: '/assets/products/sport-steering.jpg'
  }
];

export function ProductCard({ product }) {
  return (
    <div className="product-card" style={{ background: 'var(--card-bg)', borderRadius: 'var(--border-radius)', overflow: 'hidden', border: '1px solid var(--border-color)', display: 'flex', flexDirection: 'column' }}>
      <div style={{ width: '100%', height: '220px', overflow: 'hidden' }}>
        <img 
          src={product.image} 
          alt={product.name} 
          onError={(e) => { e.target.onerror = null; e.target.src = '/assets/placeholders/car.jpg'; }}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
          loading="lazy"
        />
      </div>
      <div style={{ padding: '1.5rem' }}>
        <h3 style={{ margin: '0 0 0.5rem', fontSize: '1.25rem' }}>{product.name}</h3>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem', fontSize: '0.9rem' }}>{product.description}</p>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ color: 'var(--accent-color)', fontWeight: 'bold', fontSize: '1.2rem' }}>{product.price}</span>
          <Link to={`/products/${product.id}`} className="btn btn-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }}>
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function Products() {
  return (
    <section className="products-page">
      <div className="container">
        <div className="section-header animate-fade-in">
          <span className="section-subtitle">Our Catalog</span>
          <h1>Premium Parts & Accessories</h1>
          <p style={{ color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto' }}>
            Explore our curated selection of high-performance automotive modifications. Browse our products and contact us via WhatsApp to place an order.
          </p>
        </div>
        
        <div className="products-grid animate-fade-in" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '2rem' }}>
          {MOCK_PRODUCTS.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
