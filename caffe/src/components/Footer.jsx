import { Link } from 'react-router-dom';
import { useState } from 'react';

const Footer = () => {
  const [email, setEmail] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    // Handle newsletter subscription
    setEmail('');
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="position-relative overflow-hidden" style={{
      background: 'linear-gradient(180deg, #1a0f0a 0%, #0d0705 100%)',
      color: '#d4c3b3'
    }}>
      {/* Top Wave Effect */}
      <div className="position-absolute top-0 start-0 w-100" style={{ height: '4px' }}>
        <div style={{
          background: 'linear-gradient(90deg, #8B4513, #D2691E, #DEB887, #D2691E, #8B4513)',
          height: '100%',
          width: '100%'
        }}></div>
      </div>

      {/* Background Pattern */}
      <div className="position-absolute top-0 start-0 w-100 h-100 opacity-5" style={{
        backgroundImage: 'url("data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%23ffffff" fill-opacity="1"%3E%3Cpath d="M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")',
        pointerEvents: 'none'
      }}></div>

      {/* Main Footer Content */}
      <div className="container position-relative py-5">
        <div className="row g-4 g-lg-5">
          
          {/* Brand Column */}
          <div className="col-12 col-lg-4 mb-4 mb-lg-0">
            <div className="d-flex align-items-center gap-2 mb-3">
              <div className="rounded-circle d-flex align-items-center justify-content-center" style={{
                width: '45px',
                height: '45px',
                background: 'linear-gradient(135deg, #8B4513, #D2691E)'
              }}>
                <i className="bi bi-cup-hot-fill fs-4 text-white"></i>
              </div>
              <div>
                <h4 className="fw-bold mb-0" style={{ color: '#fff' }}>Erta</h4>
                <small style={{ color: '#d4c3b3', fontSize: '0.75rem' }}>Coffee & Sweets</small>
              </div>
            </div>
            
            <p className="mb-4" style={{ color: '#a08c7a', lineHeight: '1.8' }}>
              Crafting perfect coffee moments and sweet memories since 2009. 
              Every cup tells a story, every dessert creates joy.
            </p>

            {/* Contact Info */}
            <div className="d-flex flex-column gap-3">
              <div className="d-flex align-items-center gap-3">
                <i className="bi bi-geo-alt-fill" style={{ color: '#8B4513', fontSize: '1.2rem' }}></i>
                <span style={{ color: '#a08c7a' }}>123 Coffee Street, NY 10001</span>
              </div>
              <div className="d-flex align-items-center gap-3">
                <i className="bi bi-telephone-fill" style={{ color: '#8B4513', fontSize: '1.2rem' }}></i>
                <span style={{ color: '#a08c7a' }}>+1 (555) 123-4567</span>
              </div>
              <div className="d-flex align-items-center gap-3">
                <i className="bi bi-envelope-fill" style={{ color: '#8B4513', fontSize: '1.2rem' }}></i>
                <span style={{ color: '#a08c7a' }}>hello@ertacoffee.com</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="col-6 col-lg-2">
            <h5 className="fw-bold mb-4" style={{ color: '#fff' }}>Quick Links</h5>
            <ul className="list-unstyled d-flex flex-column gap-2">
              {[
                { to: '/', label: 'Home', icon: 'bi-house' },
                { to: '/menu', label: 'Menu', icon: 'bi-cup-hot' },
                { to: '/about', label: 'About', icon: 'bi-info-circle' },
                { to: '/contact', label: 'Contact', icon: 'bi-telephone' }
              ].map((link, index) => (
                <li key={index}>
                  <Link 
                    to={link.to}
                    className="d-flex align-items-center gap-2 text-decoration-none"
                    style={{
                      color: '#a08c7a',
                      transition: 'all 0.3s ease',
                      padding: '4px 0'
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.color = '#D2691E';
                      e.target.style.transform = 'translateX(5px)';
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.color = '#a08c7a';
                      e.target.style.transform = 'translateX(0)';
                    }}
                  >
                    <i className={`bi ${link.icon} small`} style={{ color: '#8B4513' }}></i>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Our Services */}
          <div className="col-6 col-lg-2">
            <h5 className="fw-bold mb-4" style={{ color: '#fff' }}>Services</h5>
            <ul className="list-unstyled d-flex flex-column gap-2">
              {['Catering', 'Events', 'Delivery', 'Gift Cards', 'Loyalty Program'].map((service, index) => (
                <li key={index}>
                  <Link 
                    to="/services"
                    className="text-decoration-none"
                    style={{
                      color: '#a08c7a',
                      transition: 'all 0.3s ease',
                      padding: '4px 0',
                      display: 'block'
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.color = '#D2691E';
                      e.target.style.transform = 'translateX(5px)';
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.color = '#a08c7a';
                      e.target.style.transform = 'translateX(0)';
                    }}
                  >
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter & Social */}
          <div className="col-12 col-lg-4">
            <h5 className="fw-bold mb-3" style={{ color: '#fff' }}>Stay Connected</h5>
            
            {/* Newsletter Form */}
            <form onSubmit={handleSubscribe} className="mb-4">
              <div className="input-group">
                <input
                  type="email"
                  className="form-control rounded-start-pill border-0"
                  placeholder="Your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  style={{
                    background: 'rgba(255,255,255,0.1)',
                    color: '#fff',
                    padding: '12px 20px',
                    fontSize: '0.9rem'
                  }}
                />
                <button 
                  className="btn rounded-end-pill px-4"
                  type="submit"
                  style={{
                    background: 'linear-gradient(135deg, #8B4513, #D2691E)',
                    color: 'white',
                    border: 'none',
                    fontWeight: '600',
                    transition: 'all 0.3s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.transform = 'scale(1.05)';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.transform = 'scale(1)';
                  }}
                >
                  <i className="bi bi-send-fill"></i>
                </button>
              </div>
            </form>

            {/* Social Media */}
            <div>
              <h6 className="mb-3" style={{ color: '#a08c7a' }}>Follow Us</h6>
              <div className="d-flex gap-2">
                {[
                  { icon: 'bi-instagram', color: '#E4405F', link: '#' },
                  { icon: 'bi-facebook', color: '#1877F2', link: '#' },
                  { icon: 'bi-twitter-x', color: '#000', link: '#' },
                  { icon: 'bi-tiktok', color: '#ff0050', link: '#' },
                  { icon: 'bi-pinterest', color: '#E60023', link: '#' }
                ].map((social, index) => (
                  <a
                    key={index}
                    href={social.link}
                    className="d-flex align-items-center justify-content-center rounded-circle"
                    style={{
                      width: '40px',
                      height: '40px',
                      background: 'rgba(255,255,255,0.1)',
                      color: '#a08c7a',
                      textDecoration: 'none',
                      transition: 'all 0.3s ease'
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.background = social.color;
                      e.target.style.color = 'white';
                      e.target.style.transform = 'translateY(-5px)';
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.background = 'rgba(255,255,255,0.1)';
                      e.target.style.color = '#a08c7a';
                      e.target.style.transform = 'translateY(0)';
                    }}
                  >
                    <i className={`bi ${social.icon}`}></i>
                  </a>
                ))}
              </div>
            </div>

            {/* Payment Methods */}
            <div className="mt-4">
              <h6 className="mb-3" style={{ color: '#a08c7a' }}>We Accept</h6>
              <div className="d-flex gap-2">
                {['bi-credit-card', 'bi-paypal', 'bi-wallet2', 'bi-cash'].map((icon, index) => (
                  <div 
                    key={index}
                    className="rounded-3 d-flex align-items-center justify-content-center"
                    style={{
                      width: '45px',
                      height: '30px',
                      background: 'rgba(255,255,255,0.05)',
                      border: '1px solid rgba(255,255,255,0.1)'
                    }}
                  >
                    <i className={`bi ${icon}`} style={{ color: '#a08c7a', fontSize: '1.2rem' }}></i>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)' }}>
        <div className="container py-4">
          <div className="row align-items-center">
            <div className="col-md-6 text-center text-md-start mb-3 mb-md-0">
              <p className="mb-0" style={{ color: '#a08c7a', fontSize: '0.9rem' }}>
                &copy; {currentYear} Erta Coffee & Sweets. All rights reserved.
                <span className="mx-2" style={{ color: 'rgba(255,255,255,0.2)' }}>|</span>
                <Link to="/privacy" style={{ color: '#a08c7a', textDecoration: 'none' }}>Privacy Policy</Link>
                <span className="mx-2" style={{ color: 'rgba(255,255,255,0.2)' }}>|</span>
                <Link to="/terms" style={{ color: '#a08c7a', textDecoration: 'none' }}>Terms</Link>
              </p>
            </div>
            <div className="col-md-6 text-center text-md-end">
              <span style={{ color: '#a08c7a', fontSize: '0.9rem' }}>
                Made with 
                <i className="bi bi-heart-fill mx-1" style={{ color: '#E4405F' }}></i> 
                by Erta Team
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Back to Top Button */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="btn position-fixed bottom-0 end-0 m-4 rounded-circle shadow-lg d-flex align-items-center justify-content-center"
        style={{
          width: '50px',
          height: '50px',
          background: 'linear-gradient(135deg, #8B4513, #D2691E)',
          color: 'white',
          border: 'none',
          zIndex: 1000,
          transition: 'all 0.3s ease',
          opacity: 0.9
        }}
        onMouseEnter={(e) => {
          e.target.style.transform = 'translateY(-5px)';
          e.target.style.opacity = '1';
        }}
        onMouseLeave={(e) => {
          e.target.style.transform = 'translateY(0)';
          e.target.style.opacity = '0.9';
        }}
      >
        <i className="bi bi-arrow-up fs-5"></i>
      </button>
    </footer>
  );
};

export default Footer;