import { Link } from 'react-router-dom';
import { useState } from 'react';

const ProductCard = ({ product }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [imgSrc, setImgSrc] = useState(product.image);
  
  const fallbackImage = 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80';

  return (
    <div 
      className="card h-100 border-0 rounded-4 overflow-hidden position-relative group"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
        transform: isHovered ? 'translateY(-12px)' : 'translateY(0)',
        boxShadow: isHovered ? '0 30px 60px rgba(0,0,0,0.15)' : '0 5px 20px rgba(0,0,0,0.08)'
      }}
    >
      {/* Image Container */}
      <div className="position-relative overflow-hidden" style={{ height: '280px' }}>
        {/* Background gradient overlay */}
        <div className="position-absolute top-0 start-0 w-100 h-100" style={{
          background: 'linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0.7) 100%)',
          zIndex: 1,
          opacity: isHovered ? 1 : 0.8,
          transition: 'all 0.3s ease'
        }}></div>
        
        <img 
          src={imgSrc || fallbackImage}
          className="w-100 h-100"
          alt={product.name}
          style={{
            objectFit: 'cover',
            transform: isHovered ? 'scale(1.15)' : 'scale(1)',
            transition: 'transform 0.6s cubic-bezier(0.4, 0, 0.2, 1)'
          }}
          onError={() => setImgSrc(fallbackImage)}
          loading="lazy"
        />

        {/* Category Badge - Modern Glassmorphism */}
        <div className="position-absolute top-0 end-0 m-3" style={{ zIndex: 2 }}>
          <span className="badge rounded-pill px-3 py-2 shadow-sm" style={{
            background: 'rgba(255,255,255,0.25)',
            backdropFilter: 'blur(20px)',
            border: '1px solid rgba(255,255,255,0.3)',
            color: 'white',
            fontSize: '0.8rem',
            fontWeight: '600',
            letterSpacing: '0.5px'
          }}>
            <i className="bi bi-tag-fill me-1"></i>
            {product.category}
          </span>
        </div>

        {/* Rating Badge */}
        <div className="position-absolute bottom-0 start-0 m-3" style={{ zIndex: 2 }}>
          <span className="badge rounded-pill px-3 py-2 shadow-sm" style={{
            background: 'rgba(255,255,255,0.9)',
            color: '#ffc107',
            fontSize: '0.85rem'
          }}>
            <i className="bi bi-star-fill me-1"></i>
            {product.rating || '4.5'}
          </span>
        </div>

        {/* Quick Action Buttons on Hover */}
        <div className="position-absolute top-50 start-50 translate-middle d-flex gap-2" 
             style={{ 
               zIndex: 3,
               opacity: isHovered ? 1 : 0,
               transform: `translate(-50%, -50%) scale(${isHovered ? 1 : 0.8})`,
               transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
             }}>
          <button className="btn btn-light rounded-circle p-2 shadow-lg" style={{ width: '45px', height: '45px' }}>
            <i className="bi bi-heart fs-5"></i>
          </button>
          <button className="btn btn-warning rounded-circle p-2 shadow-lg" style={{ width: '45px', height: '45px' }}>
            <i className="bi bi-cart-plus fs-5 text-white"></i>
          </button>
        </div>
      </div>

      {/* Card Body */}
      <div className="card-body d-flex flex-column p-4" style={{ background: 'white' }}>
        {/* Title */}
        <h5 className="card-title fw-bold mb-2" style={{ 
          fontSize: '1.2rem',
          color: '#2c1810'
        }}>
          {product.name}
        </h5>

        {/* Description */}
        <p className="card-text flex-grow-1 mb-3" style={{
          color: '#6c757d',
          fontSize: '0.9rem',
          lineHeight: '1.6',
          display: '-webkit-box',
          WebkitLineClamp: '2',
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden'
        }}>
          {product.description}
        </p>

        {/* Divider */}
        <div className="border-top pt-3 mt-auto">
          <div className="d-flex justify-content-between align-items-center">
            {/* Price */}
            <div>
              <span className="h4 fw-bold mb-0" style={{
                background: 'linear-gradient(135deg, #8B4513, #D2691E)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text'
              }}>
                ${product.price}
              </span>
              {product.oldPrice && (
                <span className="text-decoration-line-through ms-2" style={{
                  color: '#adb5bd',
                  fontSize: '0.85rem'
                }}>
                  ${product.oldPrice}
                </span>
              )}
            </div>

            {/* View Details Button */}
            <Link 
              to={`/product/${product.id}`} 
              className="btn rounded-pill px-4 py-2 d-flex align-items-center gap-2"
              style={{
                background: 'linear-gradient(135deg, #8B4513, #D2691E)',
                color: 'white',
                border: 'none',
                fontSize: '0.9rem',
                fontWeight: '600',
                transition: 'all 0.3s ease',
                boxShadow: '0 4px 15px rgba(139, 69, 19, 0.3)'
              }}
              onMouseEnter={(e) => {
                e.target.style.transform = 'translateY(-2px)';
                e.target.style.boxShadow = '0 8px 25px rgba(139, 69, 19, 0.5)';
              }}
              onMouseLeave={(e) => {
                e.target.style.transform = 'translateY(0)';
                e.target.style.boxShadow = '0 4px 15px rgba(139, 69, 19, 0.3)';
              }}
            >
              <i className="bi bi-eye"></i>
              View
            </Link>
          </div>
        </div>
      </div>

      {/* Subtle top accent line */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: '3px',
        background: 'linear-gradient(90deg, #8B4513, #D2691E, #DEB887)',
        opacity: isHovered ? 1 : 0,
        transition: 'opacity 0.3s ease'
      }}></div>
    </div>
  );
};

export default ProductCard;