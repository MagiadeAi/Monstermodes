import React, { useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';

// Mock data (in production, fetch based on ID)
const MOCK_PRODUCTS = {
  '1': {
    id: '1',
    name: 'Carbon Fiber Hood V2',
    price: '₹74,999',
    description: 'Ultra-lightweight real carbon fiber hood for enhanced performance and aggressive styling.',
    features: [
      '100% Real Carbon Fiber',
      'UV Resistant Clear Coat',
      'Predrilled holes for easy installation',
      'Reduces weight by up to 25lbs'
    ],
    image: '/assets/products/carbon-hood.jpg'
  },
  '2': {
   id: '2',
    name: 'Performance Exhaust System',
    price: '₹1,04,999',
    description: 'Transform your vehicle\'s sound and performance with our premium titanium exhaust system.',
    features: ['Titanium construction', 'Weight reduction', 'Increased HP and Torque'],
    image: '/assets/products/exhaust-system.jpg'
  },
  '3': {
    id: '3',
    name: 'Premium Forged Wheels (Set of 4)',
    price: '₹1,99,999',
    description: 'Lightweight forged wheels engineered for track-level performance and street durability.',
    features: ['Forged Aluminum', 'Custom Offsets', 'Track Tested'],
    image: '/assets/products/forged-wheels.jpg'
  },
  '4': {
    id: '4',
    name: 'Aero Front Splitter',
    price: '₹37,499',
    description: 'Aggressive aero dynamics design that improves front-end grip at high speeds.',
    features: ['Polyurethane Construction', 'Includes Installation Hardware', 'Improved Downforce'],
    image: '/assets/products/aero-splitter.jpg'
  },
  '5': {
    id: '5',
    name: 'LED Infinity Taillights',
    price: '₹28,999',
    description: 'Modernize the rear of your car with our plug-and-play LED taillight assembly.',
    features: ['Plug and Play', 'Sequential Turn Signals', 'DOT Approved'],
    image: '/assets/products/led-taillights.jpg'
  },
  '6': {
    id: '6',
    name: 'Sport Steering Wheel',
    price: '₹45,999',
    description: 'Alcantara-wrapped racing steering wheel with LED shift indicators.',
    features: ['Alcantara Grip', 'LED Shift Lights', 'Carbon Fiber Accents'],
    image: '/assets/products/sport-steering.jpg'
  }
};

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = MOCK_PRODUCTS[id];

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!product) {
    return (
      <div className="container" style={{ textAlign: 'center', padding: '10rem 0' }}>
        <h2>Product Not Found</h2>
        <button onClick={() => navigate('/products')} className="btn btn-primary" style={{ marginTop: '2rem' }}>Back to Products</button>
      </div>
    );
  }

  const handleWhatsAppOrder = () => {
    // Replace with actual WhatsApp Number
    const WA_NUMBER = "917307733115";
    const message = `Hello Monster Mods,\n\nI am interested in this product:\n\nProduct: ${product.name}\nPrice: ${product.price}\n\nPlease provide more details.`;
    const encodedMessage = encodeURIComponent(message);
    const waUrl = `https://wa.me/${WA_NUMBER}?text=${encodedMessage}`;
    window.open(waUrl, '_blank');
  };

  return (
    <section className="product-details animate-fade-in" style={{ padding: '4rem 0' }}>
      <div className="container" style={{ maxWidth: '1200px' }}>
        <Link to="/products" className="nav-link-item" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', marginBottom: '3rem', color: 'var(--text-secondary)', textTransform: 'none' }}>
          <ArrowLeft size={20} /> Back to Catalog
        </Link>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '4rem', alignItems: 'start' }}>
          {/* Image Side */}
          <div style={{ borderRadius: 'var(--border-radius)', overflow: 'hidden', border: '1px solid var(--border-color)', boxShadow: '0 10px 30px rgba(0,0,0,0.5)' }}>
            <img 
              src={product.image} 
              alt={product.name} 
              onError={(e) => { e.target.onerror = null; e.target.src = '/assets/placeholders/wheel.jpg'; }}
              style={{ width: '100%', aspectRatio: '4/3', objectFit: 'cover' }} 
            />
          </div>
          
          {/* Details Side */}
          <div>
            <h1 style={{ fontSize: '3rem', margin: '0 0 1rem' }}>{product.name}</h1>
            <div style={{ fontSize: '2rem', color: 'var(--accent-color)', fontWeight: 'bold', marginBottom: '2rem' }}>
              {product.price}
            </div>
            
            <p style={{ fontSize: '1.1rem', color: 'var(--text-secondary)', marginBottom: '2rem', lineHeight: '1.8' }}>
              {product.description}
            </p>
            
            <div style={{ marginBottom: '3rem' }}>
              <h3 style={{ fontSize: '1.25rem', marginBottom: '1rem' }}>Key Features</h3>
              <ul style={{ listStyle: 'none', padding: 0 }}>
                {product.features.map((feature, idx) => (
                  <li key={idx} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem', color: 'var(--text-secondary)' }}>
                    <CheckCircle2 size={18} className="text-accent" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
            
            <div style={{ padding: '2rem', background: 'var(--card-bg)', borderRadius: 'var(--border-radius)', border: '1px solid var(--border-color)' }}>
              <h4 style={{ margin: '0 0 1rem', fontSize: '1.2rem' }}>Interested in this product?</h4>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem', fontSize: '0.95rem' }}>
                We handle our premium accessory sales directly to ensure your exact vehicle specifications met. Contact us via WhatsApp to arrange purchase and installation details.
              </p>
              <button onClick={handleWhatsAppOrder} className="btn btn-primary" style={{ width: '100%', fontSize: '1.1rem', padding: '1.25rem' }}>
                Order via WhatsApp
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
