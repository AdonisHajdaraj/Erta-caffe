import { useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
    preference: 'general'
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulim i dërgimit
    setTimeout(() => {
      setIsLoading(false);
      setIsSubmitted(true);
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
        preference: 'general'
      });
      
      // Fshij mesazhin e suksesit pas 5 sekondash
      setTimeout(() => setIsSubmitted(false), 5000);
    }, 1500);
  };

  const contactInfo = [
    { 
      icon: 'bi-geo-alt-fill', 
      title: 'Our Location',
      content: '123 Coffee Street, NY 10001',
      link: 'https://maps.google.com',
      color: '#8B4513'
    },
    { 
      icon: 'bi-telephone-fill', 
      title: 'Phone',
      content: '+1 (555) 123-4567',
      link: 'tel:+15551234567',
      color: '#D2691E'
    },
    { 
      icon: 'bi-envelope-fill', 
      title: 'Email',
      content: 'hello@ertacoffee.com',
      link: 'mailto:hello@ertacoffee.com',
      color: '#A0522D'
    },
    { 
      icon: 'bi-clock-fill', 
      title: 'Working Hours',
      content: 'Mon-Fri: 7AM - 10PM',
      secondary: 'Sat-Sun: 8AM - 11PM',
      color: '#6F4E37'
    }
  ];

  const socialLinks = [
    { icon: 'bi-instagram', name: 'Instagram', color: '#E4405F', link: '#' },
    { icon: 'bi-facebook', name: 'Facebook', color: '#1877F2', link: '#' },
    { icon: 'bi-twitter-x', name: 'Twitter', color: '#000', link: '#' },
    { icon: 'bi-tiktok', name: 'TikTok', color: '#ff0050', link: '#' }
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
        {/* Background Pattern */}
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
                <i className="bi bi-chat-heart-fill me-2"></i>
                We'd Love to Hear from You
              </span>

              <h1 className="display-3 fw-bold mb-3 animate__animated animate__fadeInDown" style={{
                color: '#fff',
                letterSpacing: '2px'
              }}>
                Get in <span style={{
                  background: 'linear-gradient(135deg, #DEB887, #D2691E)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text'
                }}>Touch</span>
              </h1>

              <p className="lead mb-0 animate__animated animate__fadeInUp animate__delay-1s" style={{
                color: '#a08c7a',
                fontSize: '1.2rem',
                fontWeight: '300'
              }}>
                Have a question or want to book an event? We're here to help!
              </p>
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

      <div className="container py-5">
        {/* Contact Info Cards */}
        <div className="row g-4 mb-5">
          {contactInfo.map((info, index) => (
            <div key={index} className="col-6 col-lg-3">
              <div className="bg-white rounded-4 p-4 text-center shadow-sm h-100 hover-lift">
                <div className="d-inline-flex align-items-center justify-content-center rounded-circle mb-3"
                     style={{ 
                       width: '60px', 
                       height: '60px', 
                       background: `${info.color}15`
                     }}>
                  <i className={`bi ${info.icon} fs-4`} style={{ color: info.color }}></i>
                </div>
                <h6 className="fw-bold mb-2" style={{ color: '#2c1810' }}>{info.title}</h6>
                {info.link ? (
                  <a href={info.link} className="text-decoration-none" style={{ color: '#5a4a3a' }}>
                    <small>{info.content}</small>
                  </a>
                ) : (
                  <div>
                    <small style={{ color: '#5a4a3a' }}>{info.content}</small>
                    {info.secondary && (
                      <><br /><small style={{ color: '#5a4a3a' }}>{info.secondary}</small></>
                    )}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="row g-4">
          {/* Contact Form */}
          <div className="col-lg-7">
            <div className="bg-white rounded-4 shadow-sm p-4 p-lg-5">
              <div className="d-flex align-items-center gap-3 mb-4">
                <div style={{
                  width: '4px',
                  height: '30px',
                  background: 'linear-gradient(180deg, #8B4513, #D2691E)',
                  borderRadius: '2px'
                }}></div>
                <h3 className="fw-bold mb-0" style={{ color: '#2c1810' }}>
                  Send Us a Message
                </h3>
              </div>

              {/* Success Message */}
              {isSubmitted && (
                <div className="alert border-0 rounded-4 p-4 mb-4 animate__animated animate__fadeInDown" style={{
                  background: 'rgba(25, 135, 84, 0.1)',
                  border: '2px solid rgba(25, 135, 84, 0.3)'
                }}>
                  <div className="d-flex align-items-center gap-3">
                    <div className="rounded-circle d-flex align-items-center justify-content-center" style={{
                      width: '50px',
                      height: '50px',
                      background: 'rgba(25, 135, 84, 0.2)'
                    }}>
                      <i className="bi bi-check-lg fs-4 text-success"></i>
                    </div>
                    <div>
                      <h6 className="fw-bold mb-1 text-success">Message Sent Successfully!</h6>
                      <p className="mb-0 text-muted small">We'll get back to you within 24 hours.</p>
                    </div>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit}>
                <div className="row g-3">
                  <div className="col-md-6">
                    <label className="form-label fw-semibold" style={{ color: '#2c1810' }}>
                      <i className="bi bi-person me-1" style={{ color: '#8B4513' }}></i>
                      Full Name
                    </label>
                    <input
                      type="text"
                      className="form-control rounded-3 py-3"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      placeholder="John Doe"
                      style={{
                        border: '2px solid rgba(139, 69, 19, 0.2)',
                        background: '#faf8f5',
                        transition: 'all 0.3s ease'
                      }}
                      onFocus={(e) => {
                        e.target.style.borderColor = '#8B4513';
                        e.target.style.boxShadow = '0 0 0 4px rgba(139, 69, 19, 0.1)';
                      }}
                      onBlur={(e) => {
                        e.target.style.borderColor = 'rgba(139, 69, 19, 0.2)';
                        e.target.style.boxShadow = 'none';
                      }}
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label fw-semibold" style={{ color: '#2c1810' }}>
                      <i className="bi bi-envelope me-1" style={{ color: '#8B4513' }}></i>
                      Email Address
                    </label>
                    <input
                      type="email"
                      className="form-control rounded-3 py-3"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      placeholder="john@example.com"
                      style={{
                        border: '2px solid rgba(139, 69, 19, 0.2)',
                        background: '#faf8f5',
                        transition: 'all 0.3s ease'
                      }}
                      onFocus={(e) => {
                        e.target.style.borderColor = '#8B4513';
                        e.target.style.boxShadow = '0 0 0 4px rgba(139, 69, 19, 0.1)';
                      }}
                      onBlur={(e) => {
                        e.target.style.borderColor = 'rgba(139, 69, 19, 0.2)';
                        e.target.style.boxShadow = 'none';
                      }}
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label fw-semibold" style={{ color: '#2c1810' }}>
                      <i className="bi bi-telephone me-1" style={{ color: '#8B4513' }}></i>
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      className="form-control rounded-3 py-3"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+1 (555) 000-0000"
                      style={{
                        border: '2px solid rgba(139, 69, 19, 0.2)',
                        background: '#faf8f5',
                        transition: 'all 0.3s ease'
                      }}
                      onFocus={(e) => {
                        e.target.style.borderColor = '#8B4513';
                        e.target.style.boxShadow = '0 0 0 4px rgba(139, 69, 19, 0.1)';
                      }}
                      onBlur={(e) => {
                        e.target.style.borderColor = 'rgba(139, 69, 19, 0.2)';
                        e.target.style.boxShadow = 'none';
                      }}
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label fw-semibold" style={{ color: '#2c1810' }}>
                      <i className="bi bi-chat-dots me-1" style={{ color: '#8B4513' }}></i>
                      Subject
                    </label>
                    <select
                      className="form-select rounded-3 py-3"
                      name="preference"
                      value={formData.preference}
                      onChange={handleChange}
                      style={{
                        border: '2px solid rgba(139, 69, 19, 0.2)',
                        background: '#faf8f5',
                        transition: 'all 0.3s ease',
                        cursor: 'pointer'
                      }}
                      onFocus={(e) => {
                        e.target.style.borderColor = '#8B4513';
                        e.target.style.boxShadow = '0 0 0 4px rgba(139, 69, 19, 0.1)';
                      }}
                      onBlur={(e) => {
                        e.target.style.borderColor = 'rgba(139, 69, 19, 0.2)';
                        e.target.style.boxShadow = 'none';
                      }}
                    >
                      <option value="general">General Inquiry</option>
                      <option value="catering">Catering Services</option>
                      <option value="event">Event Booking</option>
                      <option value="feedback">Feedback</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                  <div className="col-12">
                    <label className="form-label fw-semibold" style={{ color: '#2c1810' }}>
                      <i className="bi bi-pencil me-1" style={{ color: '#8B4513' }}></i>
                      Your Message
                    </label>
                    <textarea
                      className="form-control rounded-3 py-3"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows="5"
                      placeholder="Tell us how we can help..."
                      style={{
                        border: '2px solid rgba(139, 69, 19, 0.2)',
                        background: '#faf8f5',
                        transition: 'all 0.3s ease',
                        resize: 'vertical'
                      }}
                      onFocus={(e) => {
                        e.target.style.borderColor = '#8B4513';
                        e.target.style.boxShadow = '0 0 0 4px rgba(139, 69, 19, 0.1)';
                      }}
                      onBlur={(e) => {
                        e.target.style.borderColor = 'rgba(139, 69, 19, 0.2)';
                        e.target.style.boxShadow = 'none';
                      }}
                    ></textarea>
                  </div>
                </div>

                <button
                  type="submit"
                  className="btn rounded-pill px-5 py-3 mt-4 w-100 d-flex align-items-center justify-content-center gap-2"
                  disabled={isLoading}
                  style={{
                    background: 'linear-gradient(135deg, #8B4513, #D2691E)',
                    color: 'white',
                    fontWeight: '600',
                    fontSize: '1.1rem',
                    border: 'none',
                    boxShadow: '0 8px 30px rgba(139, 69, 19, 0.4)',
                    transition: 'all 0.3s ease',
                    opacity: isLoading ? 0.8 : 1
                  }}
                  onMouseEnter={(e) => {
                    if (!isLoading) {
                      e.target.style.transform = 'translateY(-2px)';
                      e.target.style.boxShadow = '0 15px 40px rgba(139, 69, 19, 0.6)';
                    }
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.transform = 'translateY(0)';
                    e.target.style.boxShadow = '0 8px 30px rgba(139, 69, 19, 0.4)';
                  }}
                >
                  {isLoading ? (
                    <>
                      <span className="spinner-border spinner-border-sm me-2"></span>
                      Sending...
                    </>
                  ) : (
                    <>
                      <i className="bi bi-send-fill"></i>
                      Send Message
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>

          {/* Sidebar */}
          <div className="col-lg-5">
            {/* Map */}
            <div className="bg-white rounded-4 shadow-sm p-4 mb-4">
              <h5 className="fw-bold mb-3" style={{ color: '#2c1810' }}>
                <i className="bi bi-map me-2" style={{ color: '#8B4513' }}></i>
                Find Us Here
              </h5>
              <div className="rounded-3 overflow-hidden shadow-sm" style={{ height: '250px' }}>
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.9663095919364!2d-73.98510768463426!3d40.74844097932847!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c259a9b3117469%3A0xd134e199a405a163!2sEmpire%20State%20Building!5e0!3m2!1sen!2sus!4v1629307223456!5m2!1sen!2sus"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  title="Our Location"
                ></iframe>
              </div>
            </div>

            {/* Social Media */}
            <div className="bg-white rounded-4 shadow-sm p-4 mb-4">
              <h5 className="fw-bold mb-3" style={{ color: '#2c1810' }}>
                <i className="bi bi-share me-2" style={{ color: '#8B4513' }}></i>
                Follow Us
              </h5>
              <div className="d-flex gap-2">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.link}
                    className="btn rounded-3 flex-grow-1 py-3 d-flex flex-column align-items-center gap-2"
                    style={{
                      background: 'white',
                      border: `2px solid rgba(139, 69, 19, 0.2)`,
                      color: '#2c1810',
                      transition: 'all 0.3s ease',
                      textDecoration: 'none'
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.background = social.color;
                      e.target.style.color = 'white';
                      e.target.style.borderColor = social.color;
                      e.target.style.transform = 'translateY(-5px)';
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.background = 'white';
                      e.target.style.color = '#2c1810';
                      e.target.style.borderColor = 'rgba(139, 69, 19, 0.2)';
                      e.target.style.transform = 'translateY(0)';
                    }}
                  >
                    <i className={`bi ${social.icon} fs-4`}></i>
                    <small className="fw-semibold">{social.name}</small>
                  </a>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div className="bg-white rounded-4 shadow-sm p-4">
              <h5 className="fw-bold mb-3" style={{ color: '#2c1810' }}>
                <i className="bi bi-link-45deg me-2" style={{ color: '#8B4513' }}></i>
                Quick Links
              </h5>
              <div className="d-flex flex-column gap-2">
                {[
                  { to: '/menu', label: 'Browse Our Menu', icon: 'bi-cup-hot' },
                  { to: '/about', label: 'About Our Story', icon: 'bi-book' },
                  { to: '/order', label: 'Order Online', icon: 'bi-cart' }
                ].map((link, index) => (
                  <Link
                    key={index}
                    to={link.to}
                    className="text-decoration-none p-3 rounded-3 d-flex align-items-center gap-3"
                    style={{
                      color: '#2c1810',
                      transition: 'all 0.3s ease',
                      background: 'rgba(139, 69, 19, 0.03)'
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.background = 'rgba(139, 69, 19, 0.1)';
                      e.target.style.transform = 'translateX(5px)';
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.background = 'rgba(139, 69, 19, 0.03)';
                      e.target.style.transform = 'translateX(0)';
                    }}
                  >
                    <div className="rounded-circle d-flex align-items-center justify-content-center"
                         style={{
                           width: '40px',
                           height: '40px',
                           background: 'rgba(139, 69, 19, 0.1)'
                         }}>
                      <i className={`bi ${link.icon}`} style={{ color: '#8B4513' }}></i>
                    </div>
                    <span className="fw-semibold">{link.label}</span>
                    <i className="bi bi-chevron-right ms-auto" style={{ color: '#8B4513' }}></i>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />

      <style jsx>{`
        .hover-lift {
          transition: all 0.3s ease;
        }
        .hover-lift:hover {
          transform: translateY(-5px);
          box-shadow: 0 15px 30px rgba(0,0,0,0.1) !important;
        }
      `}</style>
    </div>
  );
};

export default Contact;