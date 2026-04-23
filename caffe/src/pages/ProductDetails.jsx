import { useParams, Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import menuData from '../data/menuData.json';

const ProductDetails = () => {
  const { id } = useParams();
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState('medium');
  const [activeTab, setActiveTab] = useState('description');
  const [isImageLoaded, setIsImageLoaded] = useState(false);
  
  const product = menuData.find(item => item.id === parseInt(id));

  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!product) {
    return (
      <div>
        <Navbar />
        <div className="container py-5" style={{ minHeight: '60vh' }}>
          <div className="text-center py-5">
            <div className="mb-4">
              <i className="bi bi-emoji-frown display-1" style={{ color: '#8B4513' }}></i>
            </div>
            <h2 className="fw-bold mb-3" style={{ color: '#2c1810' }}>Product Not Found</h2>
            <p className="text-muted mb-4">Sorry, we couldn't find the product you're looking for.</p>
            <Link to="/menu" className="btn rounded-pill px-5 py-3" style={{
              background: 'linear-gradient(135deg, #8B4513, #D2691E)',
              color: 'white',
              fontWeight: '600',
              border: 'none',
              boxShadow: '0 8px 25px rgba(139, 69, 19, 0.3)'
            }}>
              <i className="bi bi-arrow-left me-2"></i>Back to Menu
            </Link>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  const relatedProducts = menuData
    .filter(item => item.category === product.category && item.id !== product.id)
    .slice(0, 4);

  const sizes = [
    { name: 'Small', price: product.price * 0.8, icon: 'bi-cup' },
    { name: 'Medium', price: product.price, icon: 'bi-cup-hot' },
    { name: 'Large', price: product.price * 1.3, icon: 'bi-cup-hot-fill' }
  ];

  const features = [
    { icon: 'bi-cup-hot', text: 'Premium Quality' },
    { icon: 'bi-heart', text: 'Made with Love' },
    { icon: 'bi-truck', text: 'Fast Delivery' },
    { icon: 'bi-shield-check', text: 'Fresh Ingredients' }
  ];

  return (
    <div style={{ background: '#faf8f5' }}>
      <Navbar />

      {/* Breadcrumb */}
      <div className="bg-white border-bottom">
        <div className="container py-3">
          <nav aria-label="breadcrumb">
            <ol className="breadcrumb mb-0">
              <li className="breadcrumb-item">
                <Link to="/" className="text-decoration-none" style={{ color: '#8B4513' }}>
                  <i className="bi bi-house me-1"></i>Home
                </Link>
              </li>
              <li className="breadcrumb-item">
                <Link to="/menu" className="text-decoration-none" style={{ color: '#8B4513' }}>
                  Menu
                </Link>
              </li>
              <li className="breadcrumb-item active" style={{ color: '#2c1810' }}>
                {product.name}
              </li>
            </ol>
          </nav>
        </div>
      </div>

      {/* Product Main Section */}
      <div className="container py-5">
        <div className="row g-5">
          {/* Left - Image Gallery */}
          <div className="col-lg-6">
            <div className="position-relative">
              {/* Main Image */}
              <div className="rounded-4 overflow-hidden shadow-lg bg-white position-relative">
                {!isImageLoaded && (
                  <div className="placeholder-glow position-absolute top-0 start-0 w-100 h-100">
                    <div className="placeholder w-100 h-100 bg-secondary bg-opacity-25"></div>
                  </div>
                )}
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-100"
                  style={{ 
                    height: '500px', 
                    objectFit: 'cover',
                    opacity: isImageLoaded ? 1 : 0,
                    transition: 'opacity 0.5s ease'
                  }}
                  onLoad={() => setIsImageLoaded(true)}
                />
                
                {/* Category Badge */}
                <div className="position-absolute top-0 end-0 m-3">
                  <span className="badge rounded-pill px-3 py-2 shadow-sm" style={{
                    background: 'rgba(255,255,255,0.95)',
                    color: '#8B4513',
                    fontSize: '0.85rem',
                    fontWeight: '600',
                    backdropFilter: 'blur(20px)'
                  }}>
                    <i className="bi bi-tag-fill me-1"></i>
                    {product.category}
                  </span>
                </div>

                {/* Rating Badge */}
                <div className="position-absolute bottom-0 start-0 m-3">
                  <div className="bg-white rounded-pill px-3 py-2 shadow-sm d-flex align-items-center gap-2">
                    <div className="text-warning">
                      {[...Array(5)].map((_, i) => (
                        <i key={i} className={`bi ${i < Math.floor(product.rating || 4.5) ? 'bi-star-fill' : 'bi-star'} small`}></i>
                      ))}
                    </div>
                    <span className="fw-bold" style={{ color: '#2c1810', fontSize: '0.9rem' }}>
                      {product.rating || '4.5'}
                    </span>
                  </div>
                </div>
              </div>

              {/* Thumbnail Gallery */}
              <div className="d-flex gap-2 mt-3">
                {[product.image, product.image, product.image, product.image].map((img, i) => (
                  <div 
                    key={i} 
                    className="rounded-3 overflow-hidden border shadow-sm"
                    style={{ 
                      width: '80px', 
                      height: '80px', 
                      cursor: 'pointer',
                      borderColor: i === 0 ? '#8B4513' : '#dee2e6',
                      borderWidth: i === 0 ? '3px' : '1px'
                    }}
                  >
                    <img 
                      src={img} 
                      alt={`${product.name} ${i + 1}`}
                      className="w-100 h-100"
                      style={{ objectFit: 'cover' }}
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right - Product Info */}
          <div className="col-lg-6">
            {/* Category & Status */}
            <div className="d-flex align-items-center gap-3 mb-3">
              <span className="badge rounded-pill px-3 py-2" style={{
                background: 'rgba(139, 69, 19, 0.1)',
                color: '#8B4513',
                fontWeight: '600'
              }}>
                {product.category}
              </span>
              {product.featured && (
                <span className="badge rounded-pill px-3 py-2" style={{
                  background: 'linear-gradient(135deg, #ffc107, #ff9800)',
                  color: 'white',
                  fontWeight: '600'
                }}>
                  <i className="bi bi-star-fill me-1"></i>Popular
                </span>
              )}
              <span className="badge rounded-pill px-3 py-2 bg-success" style={{ fontWeight: '600' }}>
                <i className="bi bi-check-circle me-1"></i>In Stock
              </span>
            </div>

            {/* Product Name */}
            <h1 className="display-5 fw-bold mb-3" style={{ color: '#2c1810' }}>
              {product.name}
            </h1>

            {/* Price */}
            <div className="d-flex align-items-center gap-3 mb-4">
              <span className="display-6 fw-bold" style={{
                background: 'linear-gradient(135deg, #8B4513, #D2691E)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text'
              }}>
                ${product.price.toFixed(2)}
              </span>
              {product.oldPrice && (
                <>
                  <span className="text-muted text-decoration-line-through fs-5">
                    ${product.oldPrice.toFixed(2)}
                  </span>
                  <span className="badge bg-danger rounded-pill px-3 py-2">
                    Save ${(product.oldPrice - product.price).toFixed(2)}
                  </span>
                </>
              )}
            </div>

            {/* Short Description */}
            <p className="mb-4" style={{ color: '#5a4a3a', fontSize: '1.1rem', lineHeight: '1.8' }}>
              {product.description}
            </p>

            {/* Size Selection */}
            <div className="mb-4">
              <h6 className="fw-bold mb-3" style={{ color: '#2c1810' }}>
                <i className="bi bi-cup me-2" style={{ color: '#8B4513' }}></i>
                Select Size
              </h6>
              <div className="d-flex gap-2">
                {sizes.map((size) => (
                  <button
                    key={size.name}
                    className={`btn rounded-4 px-4 py-3 ${selectedSize === size.name.toLowerCase() ? 'text-white' : ''}`}
                    onClick={() => setSelectedSize(size.name.toLowerCase())}
                    style={{
                      background: selectedSize === size.name.toLowerCase() 
                        ? 'linear-gradient(135deg, #8B4513, #D2691E)'
                        : 'white',
                      color: selectedSize === size.name.toLowerCase() ? 'white' : '#2c1810',
                      border: selectedSize === size.name.toLowerCase() 
                        ? 'none'
                        : '2px solid rgba(139, 69, 19, 0.2)',
                      fontWeight: '600',
                      transition: 'all 0.3s ease',
                      flex: 1
                    }}
                  >
                    <i className={`bi ${size.icon} d-block mb-1 fs-5`}></i>
                    <small>{size.name}</small>
                    <div className="fw-bold mt-1">${size.price.toFixed(2)}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity & Add to Cart */}
            <div className="d-flex gap-3 mb-4">
              {/* Quantity Selector */}
              <div className="d-flex align-items-center bg-white rounded-pill shadow-sm" style={{ border: '2px solid rgba(139, 69, 19, 0.2)' }}>
                <button 
                  className="btn border-0 rounded-pill"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  style={{ color: '#8B4513', fontWeight: 'bold', fontSize: '1.2rem' }}
                >
                  <i className="bi bi-dash"></i>
                </button>
                <span className="px-3 fw-bold" style={{ color: '#2c1810', minWidth: '40px', textAlign: 'center' }}>
                  {quantity}
                </span>
                <button 
                  className="btn border-0 rounded-pill"
                  onClick={() => setQuantity(quantity + 1)}
                  style={{ color: '#8B4513', fontWeight: 'bold', fontSize: '1.2rem' }}
                >
                  <i className="bi bi-plus"></i>
                </button>
              </div>

              {/* Add to Cart Button */}
              <button className="btn rounded-pill px-5 py-3 flex-grow-1 d-flex align-items-center justify-content-center gap-2"
                style={{
                  background: 'linear-gradient(135deg, #8B4513, #D2691E)',
                  color: 'white',
                  fontWeight: '600',
                  fontSize: '1.1rem',
                  border: 'none',
                  boxShadow: '0 8px 30px rgba(139, 69, 19, 0.4)',
                  transition: 'all 0.3s ease'
                }}
                onMouseEnter={(e) => {
                  e.target.style.transform = 'translateY(-2px)';
                  e.target.style.boxShadow = '0 15px 40px rgba(139, 69, 19, 0.6)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.transform = 'translateY(0)';
                  e.target.style.boxShadow = '0 8px 30px rgba(139, 69, 19, 0.4)';
                }}
              >
                <i className="bi bi-cart-plus fs-5"></i>
                Add to Cart - ${(product.price * quantity).toFixed(2)}
              </button>
            </div>

            {/* Features */}
            <div className="row g-3">
              {features.map((feature, index) => (
                <div key={index} className="col-6">
                  <div className="d-flex align-items-center gap-2 p-2 rounded-3">
                    <i className={`bi ${feature.icon} fs-5`} style={{ color: '#8B4513' }}></i>
                    <small className="fw-semibold" style={{ color: '#5a4a3a' }}>{feature.text}</small>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Tabs Section */}
        <div className="mt-5 pt-4">
          <ul className="nav nav-pills gap-2 mb-4">
            {[
              { id: 'description', label: 'Description', icon: 'bi-file-text' },
              { id: 'ingredients', label: 'Ingredients', icon: 'bi-list-check' },
              { id: 'reviews', label: 'Reviews', icon: 'bi-star' }
            ].map(tab => (
              <li className="nav-item" key={tab.id}>
                <button
                  className={`nav-link rounded-pill px-4 py-2 ${activeTab === tab.id ? 'active' : ''}`}
                  onClick={() => setActiveTab(tab.id)}
                  style={{
                    background: activeTab === tab.id 
                      ? 'linear-gradient(135deg, #8B4513, #D2691E)'
                      : 'white',
                    color: activeTab === tab.id ? 'white' : '#2c1810',
                    border: activeTab === tab.id ? 'none' : '2px solid rgba(139, 69, 19, 0.2)',
                    fontWeight: '600',
                    transition: 'all 0.3s ease'
                  }}
                >
                  <i className={`bi ${tab.icon} me-2`}></i>
                  {tab.label}
                </button>
              </li>
            ))}
          </ul>

          <div className="bg-white rounded-4 p-4 shadow-sm">
            {activeTab === 'description' && (
              <div>
                <p style={{ color: '#5a4a3a', lineHeight: '1.8', fontSize: '1.05rem' }}>
                  {product.description}
                </p>
                <p style={{ color: '#5a4a3a', lineHeight: '1.8', fontSize: '1.05rem' }}>
                  Experience the perfect blend of flavors in every sip. Our {product.name.toLowerCase()} is crafted 
                  with the finest ingredients and prepared by expert baristas who are passionate about creating 
                  the perfect coffee experience.
                </p>
              </div>
            )}
            {activeTab === 'ingredients' && (
              <div>
                <h6 className="fw-bold mb-3" style={{ color: '#2c1810' }}>Key Ingredients:</h6>
                <ul className="list-unstyled">
                  {['Premium Arabica Coffee Beans', 'Fresh Milk', 'Natural Sweeteners', 'Secret Recipe Spices'].map((ing, i) => (
                    <li key={i} className="mb-2 d-flex align-items-center gap-2">
                      <i className="bi bi-check-circle-fill" style={{ color: '#8B4513' }}></i>
                      <span style={{ color: '#5a4a3a' }}>{ing}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {activeTab === 'reviews' && (
              <div>
                <div className="text-center py-4">
                  <div className="d-flex justify-content-center align-items-center gap-2 mb-3">
                    {[...Array(5)].map((_, i) => (
                      <i key={i} className="bi bi-star-fill fs-3 text-warning"></i>
                    ))}
                  </div>
                  <h4 className="fw-bold" style={{ color: '#2c1810' }}>4.8 out of 5</h4>
                  <p className="text-muted">Based on 128 reviews</p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mt-5 pt-4">
            <div className="d-flex justify-content-between align-items-center mb-4">
              <div>
                <h3 className="fw-bold mb-2" style={{ color: '#2c1810' }}>
                  You May Also Like
                </h3>
                <p className="text-muted mb-0">Similar products in this category</p>
              </div>
              <Link to="/menu" className="btn rounded-pill px-4" style={{
                border: '2px solid #8B4513',
                color: '#8B4513',
                fontWeight: '600',
                transition: 'all 0.3s ease'
              }}>
                View All <i className="bi bi-arrow-right ms-1"></i>
              </Link>
            </div>
            <div className="row g-4">
              {relatedProducts.map((item, index) => (
                <div key={item.id} className="col-6 col-md-3">
                  <Link to={`/product/${item.id}`} className="text-decoration-none">
                    <div className="card border-0 rounded-4 shadow-sm h-100 overflow-hidden hover-lift">
                      <div className="position-relative" style={{ height: '200px' }}>
                        <img 
                          src={item.image} 
                          className="w-100 h-100" 
                          alt={item.name}
                          style={{ objectFit: 'cover' }}
                        />
                        {item.featured && (
                          <span className="position-absolute top-0 end-0 badge bg-warning text-dark m-2">
                            <i className="bi bi-star-fill me-1"></i>Popular
                          </span>
                        )}
                      </div>
                      <div className="card-body p-3 text-center">
                        <h6 className="fw-bold mb-2" style={{ color: '#2c1810' }}>{item.name}</h6>
                        <div className="d-flex justify-content-center align-items-center gap-2">
                          <span className="fw-bold" style={{ color: '#8B4513' }}>${item.price.toFixed(2)}</span>
                          {item.oldPrice && (
                            <small className="text-muted text-decoration-line-through">${item.oldPrice.toFixed(2)}</small>
                          )}
                        </div>
                      </div>
                    </div>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <Footer />

      <style jsx>{`
        .hover-lift {
          transition: all 0.3s ease;
        }
        .hover-lift:hover {
          transform: translateY(-10px);
          box-shadow: 0 20px 40px rgba(0,0,0,0.15) !important;
        }
      `}</style>
    </div>
  );
};

export default ProductDetails;