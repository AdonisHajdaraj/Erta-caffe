import { Link, useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const isHomePage = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  // Përcakto ngjyrën e linkëve
  const getLinkColor = (isActive) => {
    if (isHomePage && !isScrolled) {
      return isActive ? '#ffc107' : '#ffc107'; // Yellow/Warning në Home
    }
    return isActive ? '#8B4513' : '#2c1810'; // Kafe e errët në faqet e tjera
  };

  return (
    <>
      <nav className={`navbar navbar-expand-lg fixed-top py-3 ${isScrolled || !isHomePage ? 'bg-white shadow-sm' : ''}`}
           style={{
             background: isHomePage && !isScrolled 
               ? 'rgba(0, 0, 0, 0.3)'
               : 'rgba(255, 255, 255, 0.98)',
             backdropFilter: 'blur(30px)',
             WebkitBackdropFilter: 'blur(30px)',
             transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
             zIndex: 1030,
             borderBottom: isHomePage && !isScrolled 
               ? '1px solid rgba(255, 255, 255, 0.1)' 
               : '1px solid rgba(0, 0, 0, 0.05)'
           }}>
        <div className="container">
          {/* Logo & Brand */}
          <Link to="/" className="navbar-brand d-flex align-items-center gap-3 text-decoration-none">
            <div className="position-relative">
              <div className="rounded-circle d-flex align-items-center justify-content-center"
                   style={{
                     width: '48px',
                     height: '48px',
                     background: 'linear-gradient(135deg, #8B4513, #D2691E, #DEB887)',
                     boxShadow: '0 4px 15px rgba(139, 69, 19, 0.3)'
                   }}>
                <i className="bi bi-cup-hot-fill fs-4 text-white"></i>
              </div>
              {/* Steam animation */}
              <div className="position-absolute top-0 start-50 translate-middle-x" style={{ marginTop: '-10px' }}>
                <span style={{ 
                  fontSize: '0.8rem', 
                  opacity: 0.6,
                  animation: 'steam 2s ease-in-out infinite',
                  color: '#ffc107'
                }}>~</span>
              </div>
            </div>
            <div>
              <h4 className="fw-bold mb-0" style={{
                color: '#ffc107',  // Brand në ngjyrë yellow
                fontSize: '1.5rem',
                letterSpacing: '-0.5px',
                transition: 'color 0.3s ease',
                textShadow: isHomePage && !isScrolled ? '0 2px 4px rgba(0,0,0,0.3)' : 'none'
              }}>
                Erta
                <span style={{ color: '#fff' }}>.</span>
              </h4>
              <small style={{
                color: 'rgba(255, 193, 7, 0.8)',  // Subtitle gjithashtu yellow
                fontSize: '0.7rem',
                letterSpacing: '2px',
                fontWeight: '500',
                textTransform: 'uppercase',
                transition: 'color 0.3s ease',
                textShadow: isHomePage && !isScrolled ? '0 1px 2px rgba(0,0,0,0.3)' : 'none'
              }}>
                Coffee & Sweets
              </small>
            </div>
          </Link>

          {/* Mobile Toggler */}
          <button 
            className="navbar-toggler border-0"
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            style={{ 
              boxShadow: '0 2px 10px rgba(0,0,0,0.2)',
              borderRadius: '12px',
              padding: '10px',
              background: isHomePage && !isScrolled ? '#ffc107' : 'rgba(255, 255, 255, 0.95)',
              transition: 'all 0.3s ease'
            }}
          >
            <div className="d-flex flex-column gap-1" style={{ width: '24px' }}>
              <span style={{
                display: 'block',
                width: '24px',
                height: '2px',
                background: isHomePage && !isScrolled ? '#1a0f0a' : '#2c1810',
                transition: 'all 0.3s ease',
                transform: isOpen ? 'rotate(45deg) translate(5px, 5px)' : 'none'
              }}></span>
              <span style={{
                display: 'block',
                width: '18px',
                height: '2px',
                background: isHomePage && !isScrolled ? '#1a0f0a' : '#2c1810',
                transition: 'all 0.3s ease',
                opacity: isOpen ? 0 : 1,
                marginLeft: 'auto'
              }}></span>
              <span style={{
                display: 'block',
                width: '24px',
                height: '2px',
                background: isHomePage && !isScrolled ? '#1a0f0a' : '#2c1810',
                transition: 'all 0.3s ease',
                transform: isOpen ? 'rotate(-45deg) translate(5px, -5px)' : 'none'
              }}></span>
            </div>
          </button>

          {/* Navigation Menu */}
          <div className={`collapse navbar-collapse ${isOpen ? 'show' : ''}`} id="navbarNav">
            <ul className="navbar-nav mx-auto align-items-lg-center gap-1">
              {[
                { name: 'Home', path: '/', icon: 'bi-house' },
                { name: 'Menu', path: '/menu', icon: 'bi-cup-hot' },
                { name: 'About', path: '/about', icon: 'bi-info-circle' },
                { name: 'Contact', path: '/contact', icon: 'bi-envelope' }
              ].map((item) => {
                const isActive = location.pathname === item.path;
                const linkColor = getLinkColor(isActive);
                
                return (
                  <li className="nav-item" key={item.name}>
                    <Link 
                      to={item.path}
                      className="nav-link d-flex align-items-center gap-2 px-3 py-2 mx-1 rounded-pill position-relative fw-semibold"
                      style={{
                        color: linkColor,
                        fontSize: '0.9rem',
                        transition: 'all 0.3s ease',
                        background: isActive 
                          ? (isHomePage && !isScrolled ? 'rgba(255, 193, 7, 0.2)' : 'rgba(139, 69, 19, 0.1)') 
                          : 'transparent',
                        textShadow: isHomePage && !isScrolled ? '0 1px 2px rgba(0,0,0,0.3)' : 'none',
                        fontWeight: isActive ? '700' : '600'
                      }}
                      onMouseEnter={(e) => {
                        e.target.style.background = isHomePage && !isScrolled 
                          ? 'rgba(255, 193, 7, 0.25)' 
                          : 'rgba(139, 69, 19, 0.1)';
                        e.target.style.transform = 'translateY(-2px)';
                        e.target.style.color = isHomePage && !isScrolled ? '#ffc107' : '#8B4513';
                      }}
                      onMouseLeave={(e) => {
                        if (!isActive) {
                          e.target.style.background = 'transparent';
                        } else {
                          e.target.style.background = isHomePage && !isScrolled 
                            ? 'rgba(255, 193, 7, 0.2)' 
                            : 'rgba(139, 69, 19, 0.1)';
                        }
                        e.target.style.transform = 'translateY(0)';
                        e.target.style.color = linkColor;
                      }}
                    >
                      <i className={`bi ${item.icon} small`} style={{
                        transition: 'all 0.3s ease',
                        color: linkColor
                      }}></i>
                      <span>{item.name}</span>
                      
                      {/* Active indicator */}
                      {isActive && (
                        <span className="position-absolute bottom-0 start-50 translate-middle-x rounded-pill"
                              style={{
                                width: '30px',
                                height: '3px',
                                background: isHomePage && !isScrolled 
                                  ? 'linear-gradient(90deg, #ffc107, #ff9800)' 
                                  : 'linear-gradient(90deg, #8B4513, #D2691E)',
                                marginBottom: '-2px'
                              }}></span>
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>

            {/* CTA Buttons */}
            <div className="d-flex align-items-center gap-2">
              <Link to="/order"
                 className="btn rounded-pill px-4 py-2 d-flex align-items-center gap-2 fw-bold position-relative overflow-hidden"
                 style={{
                   background: 'linear-gradient(135deg, #ffc107, #ff9800)',
                   color: '#1a0f0a',
                   border: 'none',
                   fontSize: '0.9rem',
                   boxShadow: '0 4px 20px rgba(255, 193, 7, 0.5)',
                   transition: 'all 0.3s ease'
                 }}
                 onMouseEnter={(e) => {
                   e.target.style.transform = 'translateY(-2px)';
                   e.target.style.boxShadow = '0 8px 30px rgba(255, 193, 7, 0.7)';
                 }}
                 onMouseLeave={(e) => {
                   e.target.style.transform = 'translateY(0)';
                   e.target.style.boxShadow = '0 4px 20px rgba(255, 193, 7, 0.5)';
                 }}>
                <i className="bi bi-cart3"></i>
                Order Now
                <span className="position-absolute top-0 start-0 w-100 h-100" style={{
                  background: 'linear-gradient(45deg, transparent, rgba(255,255,255,0.3), transparent)',
                  transform: 'translateX(-100%)',
                  transition: 'transform 0.6s ease'
                }}
                onMouseEnter={(e) => e.target.style.transform = 'translateX(100%)'}
                onMouseLeave={(e) => e.target.style.transform = 'translateX(-100%)'}
                ></span>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Spacer */}
      <div style={{ height: '80px' }}></div>

      <style jsx>{`
        @keyframes steam {
          0%, 100% { opacity: 0; transform: translateY(0); }
          50% { opacity: 0.6; transform: translateY(-8px); }
        }
        
        @media (max-width: 991.98px) {
          .navbar-collapse {
            background: white !important;
            border-radius: 20px;
            margin-top: 1rem;
            padding: 1.5rem;
            box-shadow: 0 20px 50px rgba(0, 0, 0, 0.3);
          }
          
          .navbar-collapse .nav-link {
            color: #2c1810 !important;
            padding: 12px 20px !important;
            margin-bottom: 5px;
            border-radius: 12px !important;
            text-shadow: none !important;
          }
          
          .navbar-collapse .nav-link:hover {
            background: rgba(139, 69, 19, 0.08) !important;
            color: #8B4513 !important;
          }
        }
      `}</style>
    </>
  );
};

export default Navbar;