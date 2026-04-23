import { Link } from 'react-router-dom';
import ProductCard from './ProductCard';
import menuData from '../data/menuData.json';

const FeaturedProducts = () => {
  const featuredItems = menuData.slice(0, 6);

  return (
    <section className="py-5 position-relative overflow-hidden" style={{ background: '#faf8f5' }}>
      {/* Background Pattern */}
      <div className="position-absolute top-0 start-0 w-100 h-100 opacity-10" style={{
        backgroundImage: 'radial-gradient(circle at 20% 50%, #8B4513 1px, transparent 1px)',
        backgroundSize: '50px 50px'
      }}></div>

      <div className="container position-relative">
        {/* Header Modern */}
        <div className="text-center mb-5">
          <span className="badge rounded-pill px-4 py-2 mb-3" style={{
            background: 'rgba(139, 69, 19, 0.1)',
            color: '#8B4513',
            fontSize: '0.9rem',
            fontWeight: '500'
          }}>
            <i className="bi bi-star-fill me-2"></i>
            Premium Selection
          </span>
          
          <h2 className="display-5 fw-bold mb-2" style={{ color: '#2c1810' }}>
            Featured Products
          </h2>
          
          <div className="d-flex align-items-center justify-content-center gap-3 mt-3">
            <div style={{ width: '40px', height: '2px', background: '#8B4513' }}></div>
            <i className="bi bi-cup-hot fs-5" style={{ color: '#8B4513' }}></i>
            <div style={{ width: '40px', height: '2px', background: '#8B4513' }}></div>
          </div>
          
          <p className="text-muted mt-3" style={{ fontSize: '1.1rem', maxWidth: '500px', margin: '0 auto' }}>
            Handpicked with love for your perfect coffee moment
          </p>
        </div>

        {/* Products Grid */}
        <div className="row g-4">
          {featuredItems.map((item, index) => (
            <div key={item.id} className="col-6 col-md-4 col-lg-4">
              <ProductCard product={item} />
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-5">
          <Link 
            to="/menu" 
            className="btn rounded-pill px-5 py-3 d-inline-flex align-items-center gap-2"
            style={{
              background: 'linear-gradient(135deg, #8B4513, #D2691E)',
              color: 'white',
              fontSize: '1.1rem',
              fontWeight: '600',
              border: 'none',
              boxShadow: '0 8px 30px rgba(139, 69, 19, 0.3)',
              transition: 'all 0.3s ease'
            }}
            onMouseEnter={(e) => {
              e.target.style.transform = 'translateY(-3px)';
              e.target.style.boxShadow = '0 15px 40px rgba(139, 69, 19, 0.5)';
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = 'translateY(0)';
              e.target.style.boxShadow = '0 8px 30px rgba(139, 69, 19, 0.3)';
            }}
          >
            <i className="bi bi-grid-fill"></i>
            Explore Full Menu
            <i className="bi bi-arrow-right"></i>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;