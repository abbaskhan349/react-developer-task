import React from 'react';
import { ShoppingCart, Star } from 'lucide-react';

const ProductCard = ({ product }) => {
  return (
    <div className="glass-panel animate-fade-in" style={{ padding: '1rem', display: 'flex', flexDirection: 'column', gap: '1rem', height: '100%', transition: 'transform 0.3s ease' }}>
      <div style={{ position: 'relative', width: '100%', paddingTop: '75%', borderRadius: '0.75rem', overflow: 'hidden', background: '#0f172a' }}>
        <img 
          src={product.thumbnail} 
          alt={product.title}
          style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', objectFit: 'cover' }}
        />
        <div style={{ position: 'absolute', top: '0.5rem', right: '0.5rem', background: 'rgba(15, 23, 42, 0.8)', padding: '0.25rem 0.5rem', borderRadius: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.8rem', color: 'var(--accent)' }}>
          <Star size={14} fill="var(--accent)" />
          {product.rating}
        </div>
      </div>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', flex: 1 }}>
        <h3 style={{ fontSize: '1.1rem', fontWeight: 600, color: 'var(--text-main)', display: '-webkit-box', WebkitLineClamp: 1, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
          {product.title}
        </h3>
        <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
          {product.description}
        </p>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 'auto' }}>
        <span style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--primary)' }}>
          ${product.price}
        </span>
        <button 
          style={{ 
            background: 'var(--primary)', 
            color: 'white', 
            padding: '0.5rem', 
            borderRadius: '0.5rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}
          onMouseEnter={(e) => e.target.style.filter = 'brightness(1.2)'}
          onMouseLeave={(e) => e.target.style.filter = 'brightness(1)'}
        >
          <ShoppingCart size={18} />
        </button>
      </div>
      
      <style jsx>{`
        .glass-panel:hover {
          transform: translateY(-5px);
          border-color: var(--primary);
        }
      `}</style>
    </div>
  );
};

export default ProductCard;
