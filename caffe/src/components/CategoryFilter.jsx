import { useState } from 'react';

const CategoryFilter = ({ selectedCategory, setSelectedCategory }) => {
  const [hoveredCategory, setHoveredCategory] = useState(null);

  const categories = [
    { 
      name: 'All', 
      icon: 'bi-grid-fill',
      color: '#8B4513',
      count: 24
    },
    { 
      name: 'Coffee', 
      icon: 'bi-cup-hot-fill',
      color: '#6F4E37',
      count: 12
    },
    { 
      name: 'Desserts', 
      icon: 'bi-cake2-fill',
      color: '#D2691E',
      count: 8
    },
    { 
      name: 'Drinks', 
      icon: 'bi-cup-straw',
      color: '#A0522D',
      count: 6
    }
  ];

  return (
    <div className="mb-5">
      {/* Header */}
      <div className="d-flex align-items-center justify-content-between mb-3">
        <div className="d-flex align-items-center gap-2">
          <div style={{
            width: '4px',
            height: '24px',
            background: 'linear-gradient(180deg, #8B4513, #D2691E)',
            borderRadius: '2px'
          }}></div>
          <h5 className="fw-bold mb-0" style={{ color: '#2c1810', fontSize: '1.1rem' }}>
            Filter by Category
          </h5>
        </div>
        
        {/* Clear Filter Button */}
        {selectedCategory !== 'All' && (
          <button
            onClick={() => setSelectedCategory('All')}
            className="btn btn-sm rounded-pill px-3"
            style={{
              background: 'rgba(139, 69, 19, 0.1)',
              color: '#8B4513',
              border: 'none',
              fontSize: '0.85rem',
              fontWeight: '600',
              transition: 'all 0.3s ease'
            }}
            onMouseEnter={(e) => {
              e.target.style.background = 'rgba(139, 69, 19, 0.2)';
            }}
            onMouseLeave={(e) => {
              e.target.style.background = 'rgba(139, 69, 19, 0.1)';
            }}
          >
            <i className="bi bi-x-circle me-1"></i>
            Clear Filter
          </button>
        )}
      </div>

      {/* Filter Buttons */}
      <div className="d-flex flex-wrap gap-2">
        {categories.map((category, index) => {
          const isSelected = selectedCategory === category.name;
          const isHovered = hoveredCategory === category.name;

          return (
            <button
              key={category.name}
              type="button"
              className="btn rounded-pill d-flex align-items-center gap-2 position-relative overflow-hidden"
              onClick={() => setSelectedCategory(category.name)}
              onMouseEnter={() => setHoveredCategory(category.name)}
              onMouseLeave={() => setHoveredCategory(null)}
              style={{
                background: isSelected 
                  ? `linear-gradient(135deg, ${category.color}, ${category.color}dd)`
                  : 'white',
                color: isSelected ? 'white' : '#2c1810',
                border: `2px solid ${isSelected ? 'transparent' : 'rgba(139, 69, 19, 0.2)'}`,
                padding: '10px 24px',
                fontWeight: '600',
                fontSize: '0.95rem',
                transform: isHovered ? 'translateY(-3px)' : 'translateY(0)',
                boxShadow: isSelected 
                  ? `0 8px 25px ${category.color}40`
                  : isHovered 
                    ? '0 10px 25px rgba(139, 69, 19, 0.15)'
                    : '0 2px 8px rgba(0,0,0,0.06)',
                transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                zIndex: isSelected || isHovered ? 2 : 1
              }}
            >
              {/* Icon */}
              <i 
                className={`bi ${category.icon}`}
                style={{
                  fontSize: '1.1rem',
                  transition: 'all 0.3s ease',
                  transform: isSelected || isHovered ? 'scale(1.2) rotate(-10deg)' : 'scale(1) rotate(0)'
                }}
              ></i>

              {/* Category Name */}
              <span>{category.name}</span>

              {/* Item Count Badge */}
              <span 
                className="badge rounded-pill ms-1"
                style={{
                  background: isSelected 
                    ? 'rgba(255,255,255,0.3)'
                    : 'rgba(139, 69, 19, 0.1)',
                  color: isSelected ? 'white' : '#8B4513',
                  fontSize: '0.75rem',
                  fontWeight: '700',
                  padding: '4px 8px',
                  transition: 'all 0.3s ease'
                }}
              >
                {category.count}
              </span>

              {/* Selected Indicator */}
              {isSelected && (
                <span 
                  className="position-absolute top-0 end-0 mt-2 me-2"
                  style={{ animation: 'fadeInScale 0.3s ease' }}
                >
                  <i className="bi bi-check-circle-fill" style={{ fontSize: '0.85rem' }}></i>
                </span>
              )}

              {/* Hover Ripple Effect */}
              <div 
                className="position-absolute top-0 start-0 w-100 h-100"
                style={{
                  background: isHovered && !isSelected 
                    ? `radial-gradient(circle at center, ${category.color}10 0%, transparent 70%)`
                    : 'transparent',
                  transition: 'all 0.3s ease'
                }}
              ></div>
            </button>
          );
        })}
      </div>

      {/* Active Filter Display */}
      {selectedCategory !== 'All' && (
        <div className="mt-3">
          <div 
            className="d-inline-flex align-items-center gap-2 rounded-pill px-4 py-2 animate__animated animate__fadeInUp"
            style={{
              background: 'rgba(139, 69, 19, 0.05)',
              border: '1px solid rgba(139, 69, 19, 0.15)'
            }}
          >
            <i className="bi bi-funnel-fill" style={{ color: '#8B4513', fontSize: '0.9rem' }}></i>
            <span style={{ color: '#5a4a3a', fontSize: '0.9rem', fontWeight: '500' }}>
              Showing: <strong style={{ color: '#8B4513' }}>{selectedCategory}</strong>
            </span>
            <span className="badge rounded-pill" style={{
              background: 'linear-gradient(135deg, #8B4513, #D2691E)',
              color: 'white',
              fontSize: '0.8rem'
            }}>
              {categories.find(c => c.name === selectedCategory)?.count || 0} items
            </span>
          </div>
        </div>
      )}

      {/* Quick Stats */}
      <div className="row g-2 mt-3">
        {categories.filter(c => c.name !== 'All').map((category, index) => (
          <div key={index} className="col-auto">
            <div 
              className="rounded-pill px-3 py-1 d-flex align-items-center gap-2"
              style={{
                background: selectedCategory === category.name 
                  ? 'rgba(139, 69, 19, 0.1)'
                  : 'transparent',
                border: '1px solid transparent',
                transition: 'all 0.3s ease',
                cursor: 'pointer'
              }}
              onClick={() => setSelectedCategory(category.name)}
            >
              <div style={{
                width: '8px',
                height: '8px',
                borderRadius: '50%',
                background: category.color
              }}></div>
              <small style={{ 
                color: selectedCategory === category.name ? '#8B4513' : '#6c757d',
                fontWeight: selectedCategory === category.name ? '600' : '400'
              }}>
                {category.name}: {category.count}
              </small>
            </div>
          </div>
        ))}
      </div>

      {/* Animations */}
      <style jsx>{`
        @keyframes fadeInScale {
          from {
            opacity: 0;
            transform: scale(0.5);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        
        @keyframes ripple {
          to {
            transform: scale(4);
            opacity: 0;
          }
        }
      `}</style>
    </div>
  );
};

export default CategoryFilter;