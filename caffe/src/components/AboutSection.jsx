import { Link } from 'react-router-dom';
import { useState } from 'react';

const AboutSection = () => {
  const [isHovered, setIsHovered] = useState(false);

  const stats = [
    { number: '15+', label: 'Years Experience', icon: 'bi-clock-history' },
    { number: '50+', label: 'Coffee Varieties', icon: 'bi-cup-hot' },
    { number: '10k+', label: 'Happy Customers', icon: 'bi-emoji-smile' },
    { number: '24/7', label: 'Open Hours', icon: 'bi-calendar-check' }
  ];

  return (
    <section className="position-relative py-5 overflow-hidden" style={{ background: '#faf8f5' }}>
      {/* Decorative Elements */}
      <div className="position-absolute top-0 start-0 w-100 h-100" style={{ pointerEvents: 'none' }}>
        <div className="position-absolute top-0 start-0 mt-5 ms-5 opacity-10">
          <i className="bi bi-cup-hot display-1" style={{ color: '#8B4513' }}></i>
        </div>
        <div className="position-absolute bottom-0 end-0 mb-5 me-5 opacity-10">
          <i className="bi bi-cake2 display-1" style={{ color: '#8B4513' }}></i>
        </div>
        {/* Background Pattern */}
        <div className="position-absolute top-50 start-50 translate-middle opacity-5" style={{ width: '600px', height: '600px' }}>
          <div className="w-100 h-100 rounded-circle" style={{
            background: 'radial-gradient(circle, #8B4513 0%, transparent 70%)'
          }}></div>
        </div>
      </div>

      <div className="container position-relative">
        <div className="row align-items-center g-5">
          {/* Left Content */}
          <div className="col-lg-6">
            {/* Small Badge */}
            <div className="mb-4 animate__animated animate__fadeInDown">
              <span className="badge rounded-pill px-4 py-2" style={{
                background: 'rgba(139, 69, 19, 0.1)',
                color: '#8B4513',
                fontSize: '0.9rem',
                fontWeight: '600',
                letterSpacing: '1px'
              }}>
                <i className="bi bi-heart-fill me-2"></i>
                Our Story
              </span>
            </div>

            {/* Title */}
            <h2 className="display-4 fw-bold mb-3 animate__animated animate__fadeInLeft" style={{
              color: '#2c1810',
              lineHeight: '1.2'
            }}>
              Crafting Perfect
              <br />
              <span style={{
                background: 'linear-gradient(135deg, #8B4513, #D2691E)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text'
              }}>
                Coffee Moments
              </span>
            </h2>

            {/* Divider */}
            <div className="d-flex align-items-center gap-3 my-4">
              <div style={{ width: '60px', height: '3px', background: 'linear-gradient(90deg, #8B4513, #D2691E)', borderRadius: '2px' }}></div>
              <i className="bi bi-cup-hot fs-5" style={{ color: '#8B4513' }}></i>
            </div>

            {/* Description */}
            <p className="lead mb-4 animate__animated animate__fadeInLeft animate__delay-1s" style={{
              color: '#5a4a3a',
              fontSize: '1.15rem',
              lineHeight: '1.8',
              fontWeight: '400'
            }}>
              Welcome to <strong style={{ color: '#8B4513' }}>Erta Coffee & Sweets</strong>, where passion meets perfection. 
              Every cup tells a story, every dessert creates a memory. Our master baristas carefully select 
              the finest Arabica beans from sustainable farms worldwide.
            </p>

            <p className="mb-5 animate__animated animate__fadeInLeft animate__delay-2s" style={{
              color: '#6c757d',
              fontSize: '1rem',
              lineHeight: '1.8'
            }}>
              From our cozy atmosphere to our handcrafted beverages, we create an experience 
              that warms your heart and delights your senses. Join us in celebrating the art of coffee.
            </p>

            {/* Buttons */}
            <div className="d-flex flex-wrap gap-3 animate__animated animate__fadeInUp animate__delay-3s">
              <Link 
                to="/about" 
                className="btn rounded-pill px-5 py-3 d-flex align-items-center gap-2"
                style={{
                  background: 'linear-gradient(135deg, #8B4513, #D2691E)',
                  color: 'white',
                  fontSize: '1rem',
                  fontWeight: '600',
                  border: 'none',
                  boxShadow: '0 8px 25px rgba(139, 69, 19, 0.3)',
                  transition: 'all 0.3s ease'
                }}
                onMouseEnter={(e) => {
                  e.target.style.transform = 'translateY(-3px)';
                  e.target.style.boxShadow = '0 15px 35px rgba(139, 69, 19, 0.5)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.transform = 'translateY(0)';
                  e.target.style.boxShadow = '0 8px 25px rgba(139, 69, 19, 0.3)';
                }}
              >
                <i className="bi bi-info-circle"></i>
                Learn More
                <i className="bi bi-arrow-right"></i>
              </Link>

              <Link 
                to="/contact" 
                className="btn btn-outline-secondary rounded-pill px-5 py-3 d-flex align-items-center gap-2"
                style={{
                  fontSize: '1rem',
                  fontWeight: '600',
                  borderWidth: '2px',
                  borderColor: '#8B4513',
                  color: '#8B4513',
                  transition: 'all 0.3s ease'
                }}
                onMouseEnter={(e) => {
                  e.target.style.background = '#8B4513';
                  e.target.style.color = 'white';
                  e.target.style.transform = 'translateY(-3px)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.background = 'transparent';
                  e.target.style.color = '#8B4513';
                  e.target.style.transform = 'translateY(0)';
                }}
              >
                <i className="bi bi-telephone"></i>
                Contact Us
              </Link>
            </div>
          </div>

          {/* Right Content - Image & Stats */}
          <div className="col-lg-6">
            {/* Main Image */}
            <div 
              className="position-relative mb-4 animate__animated animate__fadeInRight"
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
            >
              <div className="position-relative rounded-4 overflow-hidden shadow-lg">
                <img
                  src="https://images.unsplash.com/photo-1559054660-2c7b9e4a3b3a?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
                  alt="About Erta Coffee"
                  className="w-100"
                  style={{
                    height: '450px',
                    objectFit: 'cover',
                    transform: isHovered ? 'scale(1.05)' : 'scale(1)',
                    transition: 'transform 0.6s cubic-bezier(0.4, 0, 0.2, 1)'
                  }}
                />
                
                {/* Overlay */}
                <div className="position-absolute top-0 start-0 w-100 h-100" style={{
                  background: 'linear-gradient(135deg, rgba(139,69,19,0.3) 0%, rgba(0,0,0,0.1) 100%)',
                  opacity: isHovered ? 1 : 0.5,
                  transition: 'opacity 0.3s ease'
                }}></div>

                {/* Floating Badge */}
                <div className="position-absolute bottom-0 start-0 m-4">
                  <div className="bg-white rounded-4 p-4 shadow-lg" style={{
                    backdropFilter: 'blur(20px)',
                    background: 'rgba(255,255,255,0.95)'
                  }}>
                    <div className="d-flex align-items-center gap-3">
                      <div className="rounded-circle d-flex align-items-center justify-content-center" style={{
                        width: '50px',
                        height: '50px',
                        background: 'linear-gradient(135deg, #8B4513, #D2691E)'
                      }}>
                        <i className="bi bi-cup-hot-fill fs-4 text-white"></i>
                      </div>
                      <div>
                        <h5 className="fw-bold mb-0" style={{ color: '#2c1810' }}>Premium Quality</h5>
                        <small className="text-muted">100% Arabica Beans</small>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Stats Grid */}
            <div className="row g-3 mt-3">
              {stats.map((stat, index) => (
                <div key={index} className="col-6 col-md-3">
                  <div className="text-center p-3 rounded-4 shadow-sm h-100 animate__animated animate__fadeInUp"
                       style={{ 
                         background: 'white',
                         animationDelay: `${0.5 + index * 0.1}s`,
                         transition: 'all 0.3s ease'
                       }}
                       onMouseEnter={(e) => {
                         e.target.style.transform = 'translateY(-5px)';
                         e.target.style.boxShadow = '0 15px 30px rgba(139, 69, 19, 0.15)';
                       }}
                       onMouseLeave={(e) => {
                         e.target.style.transform = 'translateY(0)';
                         e.target.style.boxShadow = '0 2px 10px rgba(0,0,0,0.08)';
                       }}
                  >
                    <i className={`bi ${stat.icon} fs-3 mb-2`} style={{ color: '#8B4513' }}></i>
                    <h4 className="fw-bold mb-1" style={{ 
                      background: 'linear-gradient(135deg, #8B4513, #D2691E)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      backgroundClip: 'text'
                    }}>
                      {stat.number}
                    </h4>
                    <small className="text-muted fw-semibold">{stat.label}</small>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Features */}
        <div className="row g-4 mt-5 pt-5 border-top" style={{ borderColor: 'rgba(139, 69, 19, 0.1)' }}>
          {[
            { icon: 'bi-geo-alt', title: 'Prime Location', desc: 'Heart of the city' },
            { icon: 'bi-wifi', title: 'Free Wi-Fi', desc: 'Stay connected' },
            { icon: 'bi-people', title: 'Cozy Space', desc: 'Comfortable seating' },
            { icon: 'bi-truck', title: 'Fast Delivery', desc: 'To your doorstep' }
          ].map((feature, index) => (
            <div key={index} className="col-6 col-md-3">
              <div className="d-flex align-items-center gap-3 p-3 rounded-4 animate__animated animate__fadeInUp"
                   style={{ 
                     animationDelay: `${index * 0.2}s`,
                     transition: 'all 0.3s ease'
                   }}
                   onMouseEnter={(e) => {
                     e.target.style.background = 'rgba(139, 69, 19, 0.05)';
                     e.target.style.transform = 'translateX(10px)';
                   }}
                   onMouseLeave={(e) => {
                     e.target.style.background = 'transparent';
                     e.target.style.transform = 'translateX(0)';
                   }}
              >
                <i className={`bi ${feature.icon} fs-4`} style={{ color: '#8B4513' }}></i>
                <div>
                  <h6 className="fw-bold mb-0" style={{ color: '#2c1810' }}>{feature.title}</h6>
                  <small className="text-muted">{feature.desc}</small>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;