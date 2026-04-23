import { useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const About = () => {
  const [activeTeamMember, setActiveTeamMember] = useState(null);

  const stats = [
    { number: '15+', label: 'Years Experience', icon: 'bi-clock-history' },
    { number: '50+', label: 'Coffee Varieties', icon: 'bi-cup-hot' },
    { number: '10k+', label: 'Happy Customers', icon: 'bi-emoji-smile' },
    { number: '24/7', label: 'Open Hours', icon: 'bi-calendar-check' }
  ];

  const team = [
    {
      name: 'Maria Rodriguez',
      role: 'Founder & Head Barista',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      quote: 'Every cup tells a story'
    },
    {
      name: 'James Chen',
      role: 'Pastry Chef',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      quote: 'Sweet moments, crafted with love'
    },
    {
      name: 'Sofia Laurent',
      role: 'Coffee Roaster',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      quote: 'Perfecting the art of roasting'
    },
    {
      name: 'Marco Torres',
      role: 'Customer Experience',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      quote: 'Your smile is our mission'
    }
  ];

  const gallery = [
    'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1559054660-2c7b9e4a3b3a?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1514432324607-a09d9b4aefda?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1550617931-e17a7b70dce2?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1488477181946-6428a0291777?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'
  ];

  const values = [
    {
      icon: 'bi-heart-fill',
      title: 'Passion',
      description: 'We put our heart into every cup and every dessert we create.',
      color: '#E4405F'
    },
    {
      icon: 'bi-star-fill',
      title: 'Quality',
      description: 'Only the finest beans and freshest ingredients make it to your table.',
      color: '#ffc107'
    },
    {
      icon: 'bi-globe2',
      title: 'Sustainability',
      description: 'Committed to eco-friendly practices and fair trade partnerships.',
      color: '#198754'
    },
    {
      icon: 'bi-people-fill',
      title: 'Community',
      description: 'Creating a warm, welcoming space for coffee lovers to connect.',
      color: '#0d6efd'
    }
  ];

  const timeline = [
    { year: '2009', title: 'Our Beginning', description: 'Erta Coffee opened its first store with a simple dream.' },
    { year: '2012', title: 'Growing Family', description: 'Expanded to 3 locations across the city.' },
    { year: '2015', title: 'Award Winning', description: 'Voted Best Coffee Shop in the region.' },
    { year: '2018', title: 'Innovation', description: 'Launched our signature roasting process.' },
    { year: '2024', title: 'Today', description: 'Serving 10,000+ happy customers monthly.' }
  ];

  return (
    <div style={{ background: '#faf8f5' }}>
      <Navbar />

      {/* Hero Banner */}
      <div className="position-relative overflow-hidden" style={{
        background: 'linear-gradient(135deg, #1a0f0a 0%, #2c1810 50%, #1a0f0a 100%)',
        paddingTop: '20px',
        paddingBottom: '80px'
      }}>
        <div className="position-absolute top-0 start-0 w-100 h-100 opacity-10" style={{
          backgroundImage: 'radial-gradient(circle at 20% 50%, #D2691E 1px, transparent 1px)',
          backgroundSize: '30px 30px'
        }}></div>

        <div className="container position-relative">
          <div className="row justify-content-center">
            <div className="col-lg-8 text-center">
              <span className="badge rounded-pill px-4 py-2 mb-3 animate__animated animate__fadeInDown" style={{
                background: 'rgba(210, 105, 30, 0.2)',
                color: '#DEB887',
                fontSize: '0.9rem',
                fontWeight: '500',
                letterSpacing: '1px'
              }}>
                <i className="bi bi-bookmark-star-fill me-2"></i>
                Our Story Since 2009
              </span>

              <h1 className="display-3 fw-bold mb-3 animate__animated animate__fadeInDown" style={{
                color: '#fff',
                letterSpacing: '2px'
              }}>
                About <span style={{
                  background: 'linear-gradient(135deg, #DEB887, #D2691E)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text'
                }}>Erta</span>
              </h1>

              <p className="lead mb-0 animate__animated animate__fadeInUp animate__delay-1s" style={{
                color: '#a08c7a',
                fontSize: '1.2rem',
                fontWeight: '300'
              }}>
                Where passion meets perfection in every cup of coffee and every sweet creation
              </p>
            </div>
          </div>
        </div>

        <div className="position-absolute bottom-0 start-0 w-100">
          <svg viewBox="0 0 1440 100" preserveAspectRatio="none" style={{ display: 'block' }}>
            <path d="M0,50 C240,100 480,0 720,50 C960,100 1200,0 1440,50 L1440,100 L0,100 Z" fill="#faf8f5"/>
          </svg>
        </div>
      </div>

      {/* Stats Section */}
      <div className="container py-5">
        <div className="row g-4 mb-5">
          {stats.map((stat, index) => (
            <div key={index} className="col-6 col-md-3">
              <div className="bg-white rounded-4 p-4 text-center shadow-sm hover-lift">
                <i className={`bi ${stat.icon} fs-1 mb-3 d-block`} style={{
                  background: 'linear-gradient(135deg, #8B4513, #D2691E)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text'
                }}></i>
                <h2 className="fw-bold mb-1" style={{ color: '#2c1810' }}>{stat.number}</h2>
                <p className="text-muted mb-0 fw-semibold">{stat.label}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Story Section */}
        <div className="row align-items-center g-5 mb-5">
          <div className="col-lg-6">
            <div className="position-relative">
              <img 
                src="https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
                alt="Our Story"
                className="w-100 rounded-4 shadow-lg"
                style={{ height: '500px', objectFit: 'cover' }}
              />
              <div className="position-absolute bottom-0 start-0 m-4">
                <div className="bg-white rounded-4 p-4 shadow-lg" style={{ backdropFilter: 'blur(20px)', background: 'rgba(255,255,255,0.95)' }}>
                  <div className="d-flex align-items-center gap-3">
                    <div className="rounded-circle d-flex align-items-center justify-content-center" style={{
                      width: '50px',
                      height: '50px',
                      background: 'linear-gradient(135deg, #8B4513, #D2691E)'
                    }}>
                      <i className="bi bi-cup-hot-fill fs-4 text-white"></i>
                    </div>
                    <div>
                      <h5 className="fw-bold mb-0" style={{ color: '#2c1810' }}>Since 2009</h5>
                      <small className="text-muted">15+ years of excellence</small>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="col-lg-6">
            <div className="d-flex align-items-center gap-3 mb-3">
              <div style={{ width: '4px', height: '30px', background: 'linear-gradient(180deg, #8B4513, #D2691E)', borderRadius: '2px' }}></div>
              <h2 className="fw-bold mb-0" style={{ color: '#2c1810' }}>Our Story</h2>
            </div>
            <p className="lead mb-4" style={{ color: '#5a4a3a', lineHeight: '1.8' }}>
              What started as a small corner coffee shop in 2009 has grown into a beloved destination 
              for coffee enthusiasts and dessert lovers alike. Our journey began with a simple mission: 
              to create the perfect cup of coffee and the most delightful sweets.
            </p>
            <p className="mb-4" style={{ color: '#6c757d', lineHeight: '1.8' }}>
              Every day, we source the finest Arabica beans from sustainable farms around the world. 
              Our master roasters carefully develop unique flavor profiles, while our pastry chefs 
              craft desserts that complement each brew perfectly.
            </p>
            <Link to="/menu" className="btn rounded-pill px-5 py-3" style={{
              background: 'linear-gradient(135deg, #8B4513, #D2691E)',
              color: 'white',
              fontWeight: '600',
              border: 'none',
              boxShadow: '0 8px 25px rgba(139, 69, 19, 0.3)'
            }}>
              <i className="bi bi-cup-hot me-2"></i>Explore Our Menu
            </Link>
          </div>
        </div>

        {/* Values Section */}
        <div className="text-center mb-5 pt-4">
          <span className="badge rounded-pill px-4 py-2 mb-3" style={{
            background: 'rgba(139, 69, 19, 0.1)',
            color: '#8B4513',
            fontWeight: '600'
          }}>
            <i className="bi bi-star-fill me-2"></i>What We Stand For
          </span>
          <h2 className="fw-bold mb-4" style={{ color: '#2c1810' }}>Our Values</h2>
          <div className="row g-4">
            {values.map((value, index) => (
              <div key={index} className="col-md-3 col-6">
                <div className="bg-white rounded-4 p-4 shadow-sm h-100 hover-lift">
                  <div className="d-inline-flex align-items-center justify-content-center rounded-circle mb-3"
                       style={{ width: '70px', height: '70px', background: `${value.color}15` }}>
                    <i className={`bi ${value.icon} fs-3`} style={{ color: value.color }}></i>
                  </div>
                  <h5 className="fw-bold mb-2" style={{ color: '#2c1810' }}>{value.title}</h5>
                  <p className="text-muted small mb-0">{value.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Timeline */}
        <div className="py-5">
          <div className="text-center mb-5">
            <span className="badge rounded-pill px-4 py-2 mb-3" style={{
              background: 'rgba(139, 69, 19, 0.1)',
              color: '#8B4513',
              fontWeight: '600'
            }}>
              <i className="bi bi-clock-history me-2"></i>Milestones
            </span>
            <h2 className="fw-bold mb-2" style={{ color: '#2c1810' }}>Our Journey</h2>
          </div>
          <div className="position-relative">
            <div className="position-absolute start-50 top-0 bottom-0" style={{
              width: '2px',
              background: 'linear-gradient(180deg, #8B4513, #D2691E, #8B4513)',
              transform: 'translateX(-50%)'
            }}></div>
            {timeline.map((item, index) => (
              <div key={index} className={`row mb-4 ${index % 2 === 0 ? '' : 'flex-row-reverse'}`}>
                <div className="col-5"></div>
                <div className="col-2 text-center position-relative">
                  <div className="rounded-circle d-inline-flex align-items-center justify-content-center" style={{
                    width: '50px',
                    height: '50px',
                    background: 'linear-gradient(135deg, #8B4513, #D2691E)',
                    position: 'relative',
                    zIndex: 1
                  }}>
                    <span className="text-white fw-bold small">{item.year}</span>
                  </div>
                </div>
                <div className="col-5">
                  <div className="bg-white rounded-4 p-4 shadow-sm">
                    <h6 className="fw-bold mb-1" style={{ color: '#2c1810' }}>{item.title}</h6>
                    <small className="text-muted">{item.description}</small>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Team Section */}
        <div className="py-5">
          <div className="text-center mb-5">
            <span className="badge rounded-pill px-4 py-2 mb-3" style={{
              background: 'rgba(139, 69, 19, 0.1)',
              color: '#8B4513',
              fontWeight: '600'
            }}>
              <i className="bi bi-people-fill me-2"></i>Meet the Team
            </span>
            <h2 className="fw-bold mb-2" style={{ color: '#2c1810' }}>Behind Every Cup</h2>
            <p className="text-muted">The passionate people who make it all happen</p>
          </div>
          <div className="row g-4">
            {team.map((member, index) => (
              <div key={index} className="col-6 col-md-3">
                <div 
                  className="bg-white rounded-4 overflow-hidden shadow-sm hover-lift"
                  onMouseEnter={() => setActiveTeamMember(index)}
                  onMouseLeave={() => setActiveTeamMember(null)}
                >
                  <div className="position-relative overflow-hidden" style={{ height: '280px' }}>
                    <img 
                      src={member.image} 
                      alt={member.name}
                      className="w-100 h-100"
                      style={{ 
                        objectFit: 'cover',
                        transform: activeTeamMember === index ? 'scale(1.1)' : 'scale(1)',
                        transition: 'transform 0.5s ease'
                      }}
                    />
                    <div className="position-absolute bottom-0 start-0 w-100 p-3" style={{
                      background: 'linear-gradient(transparent, rgba(0,0,0,0.8))'
                    }}>
                      <p className="text-white mb-0 fst-italic small">"{member.quote}"</p>
                    </div>
                  </div>
                  <div className="p-3 text-center">
                    <h6 className="fw-bold mb-0" style={{ color: '#2c1810' }}>{member.name}</h6>
                    <small style={{ color: '#8B4513' }}>{member.role}</small>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Gallery */}
        <div className="py-5">
          <div className="text-center mb-5">
            <span className="badge rounded-pill px-4 py-2 mb-3" style={{
              background: 'rgba(139, 69, 19, 0.1)',
              color: '#8B4513',
              fontWeight: '600'
            }}>
              <i className="bi bi-images me-2"></i>Gallery
            </span>
            <h2 className="fw-bold mb-2" style={{ color: '#2c1810' }}>Our Atmosphere</h2>
            <p className="text-muted">Take a peek inside our cozy coffee shop</p>
          </div>
          <div className="row g-3">
            {gallery.map((img, index) => (
              <div key={index} className="col-6 col-md-4">
                <div className="rounded-4 overflow-hidden shadow-sm hover-lift" style={{ height: '250px' }}>
                  <img 
                    src={img} 
                    alt={`Gallery ${index + 1}`}
                    className="w-100 h-100"
                    style={{ objectFit: 'cover', transition: 'transform 0.5s ease' }}
                    onMouseEnter={(e) => e.target.style.transform = 'scale(1.1)'}
                    onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center py-5">
          <div className="bg-white rounded-4 p-5 shadow-sm" style={{
            background: 'linear-gradient(135deg, rgba(139, 69, 19, 0.05), rgba(210, 105, 30, 0.05))'
          }}>
            <h2 className="fw-bold mb-3" style={{ color: '#2c1810' }}>Ready to Experience Erta?</h2>
            <p className="text-muted mb-4">Visit us today or order online for pickup and delivery</p>
            <div className="d-flex gap-3 justify-content-center flex-wrap">
              <Link to="/menu" className="btn rounded-pill px-5 py-3" style={{
                background: 'linear-gradient(135deg, #8B4513, #D2691E)',
                color: 'white',
                fontWeight: '600',
                border: 'none',
                boxShadow: '0 8px 25px rgba(139, 69, 19, 0.3)'
              }}>
                <i className="bi bi-cup-hot me-2"></i>View Menu
              </Link>
              <Link to="/contact" className="btn btn-outline rounded-pill px-5 py-3" style={{
                border: '2px solid #8B4513',
                color: '#8B4513',
                fontWeight: '600'
              }}>
                <i className="bi bi-telephone me-2"></i>Contact Us
              </Link>
            </div>
          </div>
        </div>
      </div>

      <Footer />

      <style jsx>{`
        .hover-lift {
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .hover-lift:hover {
          transform: translateY(-10px);
          box-shadow: 0 20px 40px rgba(139, 69, 19, 0.15) !important;
        }
      `}</style>
    </div>
  );
};

export default About;