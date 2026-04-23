import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import CategoryFilter from '../components/CategoryFilter';
import SearchBar from '../components/SearchBar';
import ProductCard from '../components/ProductCard';
import menuData from '../data/menuData.json';

const Menu = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('featured');
  const [viewMode, setViewMode] = useState('grid');
  const [isLoading, setIsLoading] = useState(true);
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Simulim loading
  useEffect(() => {
    setTimeout(() => setIsLoading(false), 800);
  }, []);

  // Scroll to top button visibility
  useEffect(() => {
    const handleScroll = () => setShowScrollTop(window.scrollY > 300);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Filter & Search Logic
  const filteredItems = menuData
    .filter(item => {
      const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
      const matchesSearch = item.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           item.description?.toLowerCase().includes(searchTerm.toLowerCase());
      return matchesCategory && matchesSearch;
    })
    .sort((a, b) => {
      if (sortBy === 'price-low') return a.price - b.price;
      if (sortBy === 'price-high') return b.price - a.price;
      if (sortBy === 'rating') return (b.rating || 0) - (a.rating || 0);
      if (sortBy === 'name') return a.name.localeCompare(b.name);
      return 0; // featured - default order
    });

  const hasActiveFilters = selectedCategory !== 'All' || searchTerm !== '';

  return (
    <div style={{ background: '#faf8f5', minHeight: '100vh' }}>
      <Navbar />

      {/* Hero Banner */}
      <div className="position-relative overflow-hidden" style={{
        background: 'linear-gradient(135deg, #1a0f0a 0%, #2c1810 50%, #1a0f0a 100%)',
        paddingTop: '100px',
        paddingBottom: '80px'
      }}>
        {/* Background Pattern */}
        <div className="position-absolute top-0 start-0 w-100 h-100 opacity-10" style={{
          backgroundImage: 'radial-gradient(circle at 20% 50%, #D2691E 1px, transparent 1px)',
          backgroundSize: '30px 30px'
        }}></div>

        <div className="container position-relative">
          <div className="row justify-content-center">
            <div className="col-lg-8 text-center">
              {/* Badge */}
              <span className="badge rounded-pill px-4 py-2 mb-3 animate__animated animate__fadeInDown" style={{
                background: 'rgba(210, 105, 30, 0.2)',
                color: '#DEB887',
                fontSize: '0.9rem',
                fontWeight: '500',
                letterSpacing: '1px'
              }}>
                <i className="bi bi-star-fill me-2"></i>
                Handcrafted with Love
              </span>

              <h1 className="display-3 fw-bold mb-3 animate__animated animate__fadeInDown" style={{
                color: '#fff',
                letterSpacing: '2px'
              }}>
                Our <span style={{
                  background: 'linear-gradient(135deg, #DEB887, #D2691E)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text'
                }}>Menu</span>
              </h1>

              <p className="lead mb-4 animate__animated animate__fadeInUp animate__delay-1s" style={{
                color: '#a08c7a',
                fontSize: '1.2rem',
                fontWeight: '300'
              }}>
                Discover our carefully curated selection of premium coffee, 
                delightful desserts, and refreshing drinks
              </p>

              {/* Quick Stats */}
              <div className="d-flex justify-content-center gap-4 mt-4 animate__animated animate__fadeInUp animate__delay-2s">
                {[
                  { icon: 'bi-cup-hot', label: '50+ Coffees', color: '#DEB887' },
                  { icon: 'bi-cake2', label: '30+ Desserts', color: '#D2691E' },
                  { icon: 'bi-star-fill', label: 'Top Rated', color: '#ffc107' }
                ].map((stat, index) => (
                  <div key={index} className="text-center">
                    <i className={`bi ${stat.icon} fs-4 mb-2 d-block`} style={{ color: stat.color }}></i>
                    <small style={{ color: '#a08c7a', fontWeight: '500' }}>{stat.label}</small>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Wave Divider */}
        <div className="position-absolute bottom-0 start-0 w-100">
          <svg viewBox="0 0 1440 100" preserveAspectRatio="none" style={{ display: 'block' }}>
            <path d="M0,50 C240,100 480,0 720,50 C960,100 1200,0 1440,50 L1440,100 L0,100 Z" 
                  fill="#faf8f5"/>
          </svg>
        </div>
      </div>

      {/* Main Content */}
      <div className="container py-5">
        {/* Search & Filters Section */}
        <div className="row mb-4">
          <div className="col-12">
            <div className="bg-white rounded-4 shadow-sm p-4">
              <div className="row g-3 align-items-center">
                {/* Search Bar */}
                <div className="col-lg-5">
                  <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
                </div>

                {/* Category Filter */}
                <div className="col-lg-4">
                  <CategoryFilter 
                    selectedCategory={selectedCategory} 
                    setSelectedCategory={setSelectedCategory} 
                  />
                </div>

                {/* Sort & View Controls */}
                <div className="col-lg-3">
                  <div className="d-flex gap-2 justify-content-lg-end">
                    {/* Sort Dropdown */}
                    <select
                      className="form-select form-select-sm rounded-pill"
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value)}
                      style={{
                        border: '2px solid rgba(139, 69, 19, 0.2)',
                        fontWeight: '500',
                        color: '#2c1810',
                        fontSize: '0.9rem',
                        cursor: 'pointer'
                      }}
                    >
                      <option value="featured">⭐ Featured</option>
                      <option value="rating">⭐ Rating</option>
                      <option value="price-low">💰 Price: Low to High</option>
                      <option value="price-high">💰 Price: High to Low</option>
                      <option value="name">📝 Name</option>
                    </select>

                    {/* View Toggle */}
                    <div className="btn-group" role="group">
                      <button
                        className={`btn btn-sm ${viewMode === 'grid' ? 'btn-dark' : 'btn-outline-dark'}`}
                        onClick={() => setViewMode('grid')}
                      >
                        <i className="bi bi-grid-3x3-gap-fill"></i>
                      </button>
                      <button
                        className={`btn btn-sm ${viewMode === 'list' ? 'btn-dark' : 'btn-outline-dark'}`}
                        onClick={() => setViewMode('list')}
                      >
                        <i className="bi bi-list"></i>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Results Info Bar */}
        <div className="d-flex justify-content-between align-items-center mb-4">
          <div>
            {hasActiveFilters && (
              <div className="d-flex align-items-center gap-2 animate__animated animate__fadeIn">
                <span style={{ color: '#6c757d', fontSize: '0.9rem' }}>
                  Found <strong style={{ color: '#8B4513' }}>{filteredItems.length}</strong> items
                </span>
                {(selectedCategory !== 'All' || searchTerm) && (
                  <button
                    className="btn btn-sm rounded-pill px-3"
                    onClick={() => {
                      setSelectedCategory('All');
                      setSearchTerm('');
                    }}
                    style={{
                      background: 'rgba(139, 69, 19, 0.1)',
                      color: '#8B4513',
                      border: 'none',
                      fontSize: '0.8rem',
                      fontWeight: '600'
                    }}
                  >
                    <i className="bi bi-x-circle me-1"></i>
                    Clear All
                  </button>
                )}
              </div>
            )}
          </div>
          <small className="text-muted">
            Showing {filteredItems.length} of {menuData.length} products
          </small>
        </div>

        {/* Products Grid/List */}
        {isLoading ? (
          // Loading Skeleton
          <div className="row g-4">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="col-md-4">
                <div className="card border-0 rounded-4 overflow-hidden">
                  <div className="bg-secondary bg-opacity-10" style={{ height: '280px' }}>
                    <div className="placeholder-glow h-100">
                      <div className="placeholder h-100 w-100 bg-secondary bg-opacity-25"></div>
                    </div>
                  </div>
                  <div className="card-body p-4">
                    <div className="placeholder-glow">
                      <span className="placeholder col-4 mb-2 bg-secondary bg-opacity-25"></span>
                      <span className="placeholder col-8 mb-3 bg-secondary bg-opacity-25"></span>
                      <span className="placeholder col-6 bg-secondary bg-opacity-25"></span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : filteredItems.length > 0 ? (
          <div className={`row g-4 ${viewMode === 'list' ? 'flex-column' : ''}`}>
            {filteredItems.map((item, index) => (
              <div 
                key={item.id} 
                className={`${viewMode === 'list' ? 'col-12' : 'col-md-6 col-lg-4'} animate__animated animate__fadeInUp`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <ProductCard product={item} />
              </div>
            ))}
          </div>
        ) : (
          // No Results
          <div className="text-center py-5 animate__animated animate__fadeIn">
            <div className="mb-4">
              <div className="d-inline-flex align-items-center justify-content-center rounded-circle mb-3" style={{
                width: '100px',
                height: '100px',
                background: 'rgba(139, 69, 19, 0.1)'
              }}>
                <i className="bi bi-cup-hot fs-1" style={{ color: '#8B4513' }}></i>
              </div>
            </div>
            <h3 className="fw-bold mb-3" style={{ color: '#2c1810' }}>No items found</h3>
            <p className="text-muted mb-4" style={{ maxWidth: '400px', margin: '0 auto' }}>
              We couldn't find any items matching your criteria. 
              Try adjusting your search or filter settings.
            </p>
            <button
              className="btn rounded-pill px-5 py-3"
              onClick={() => {
                setSelectedCategory('All');
                setSearchTerm('');
              }}
              style={{
                background: 'linear-gradient(135deg, #8B4513, #D2691E)',
                color: 'white',
                fontWeight: '600',
                border: 'none',
                boxShadow: '0 8px 25px rgba(139, 69, 19, 0.3)'
              }}
            >
              <i className="bi bi-arrow-counterclockwise me-2"></i>
              Reset Filters
            </button>
          </div>
        )}
      </div>

      {/* Scroll to Top Button */}
      {showScrollTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="btn position-fixed rounded-circle shadow-lg d-flex align-items-center justify-content-center animate__animated animate__fadeIn"
          style={{
            bottom: '30px',
            right: '30px',
            width: '50px',
            height: '50px',
            background: 'linear-gradient(135deg, #8B4513, #D2691E)',
            color: 'white',
            border: 'none',
            zIndex: 1000,
            transition: 'all 0.3s ease'
          }}
          onMouseEnter={(e) => {
            e.target.style.transform = 'translateY(-5px)';
            e.target.style.boxShadow = '0 10px 25px rgba(139, 69, 19, 0.5)';
          }}
          onMouseLeave={(e) => {
            e.target.style.transform = 'translateY(0)';
            e.target.style.boxShadow = '0 4px 15px rgba(0,0,0,0.2)';
          }}
        >
          <i className="bi bi-arrow-up fs-5"></i>
        </button>
      )}

      <Footer />
    </div>
  );
};

export default Menu;