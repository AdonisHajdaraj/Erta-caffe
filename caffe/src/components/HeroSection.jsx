import { Link } from 'react-router-dom';

const HeroSection = () => {
  return (
    <section className="hero-section position-relative min-vh-100 d-flex align-items-center">
      {/* Background Image me Bootstrap */}
      <div 
        className="position-absolute top-0 start-0 w-100 h-100 bg-dark"
        style={{
          backgroundImage: "linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.7)), url('https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed'
        }}
      ></div>

      {/* Content */}
      <div className="container position-relative text-center text-white py-5">
        <div className="row justify-content-center">
          <div className="col-12 col-md-10 col-lg-8 col-xl-6">
            
            {/* Badge */}
            <div className="mb-4 animate__animated animate__fadeInDown">
              <span className="badge bg-warning bg-opacity-25 text-warning px-4 py-2 rounded-pill fs-6 fw-light">
                <i className="bi bi-star-fill me-2"></i>
                Premium Coffee Experience
              </span>
            </div>

            {/* Title */}
            <h1 className="display-3 fw-bold mb-4 animate__animated animate__fadeInUp">
              <span className="text-gradient bg-gradient bg-warning bg-clip-text text-transparent">
                Erta Coffee
              </span>
              <br />
              <span className="text-white">& Sweets</span>
            </h1>

            {/* Subtitle */}
            <p className="lead mb-5 fs-4 fw-light animate__animated animate__fadeInUp animate__delay-1s">
              Discover the perfect blend of coffee, desserts & sweet moments
            </p>

            {/* Buttons */}
            <div className="d-flex flex-column flex-sm-row gap-3 justify-content-center animate__animated animate__fadeInUp animate__delay-2s">
              <Link 
                to="/menu" 
                className="btn btn-warning btn-lg rounded-pill px-5 py-3 fw-bold shadow-lg text-white hover-transform transition-all"
              >
                <i className="bi bi-cup-hot me-2"></i>View Menu
              </Link>
              <Link 
                to="/about" 
                className="btn btn-outline-light btn-lg rounded-pill px-5 py-3 fw-bold hover-transform transition-all"
              >
                <i className="bi bi-info-circle me-2"></i>About Us
              </Link>
            </div>

            {/* Stats minimalist */}
            <div className="row g-4 mt-5 pt-4 border-top border-light border-opacity-25">
              {[
                { number: '50+', label: 'Coffee Types' },
                { number: '100%', label: 'Arabica Beans' },
                { number: '4.9', label: 'Rating' }
              ].map((stat, index) => (
                <div className="col-4" key={index}>
                  <div className="display-6 fw-bold text-warning">{stat.number}</div>
                  <div className="small text-light text-opacity-75">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="position-absolute bottom-0 start-50 translate-middle-x mb-4">
        <div className="animate__animated animate__bounce animate__infinite">
          <i className="bi bi-chevron-down text-white display-6 opacity-75"></i>
        </div>
      </div>

      {/* Decorative Icons */}
      <div className="position-absolute top-0 start-0 w-100 h-100 overflow-hidden" style={{pointerEvents: 'none'}}>
        <i className="bi bi-cup-hot position-absolute top-0 start-0 mt-5 ms-5 text-warning opacity-25 display-1"></i>
        <i className="bi bi-cake position-absolute top-50 end-0 me-5 text-warning opacity-25 display-1"></i>
        <i className="bi bi-heart position-absolute bottom-0 start-50 mb-5 text-warning opacity-25 display-1"></i>
      </div>

      <style jsx>{`
        .bg-clip-text {
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        .hover-transform:hover {
          transform: translateY(-3px);
          box-shadow: 0 15px 30px rgba(255, 193, 7, 0.3);
        }
        .transition-all {
          transition: all 0.3s ease;
        }
        .hero-section::before {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          height: 100px;
          background: linear-gradient(to top, rgba(0,0,0,0.8), transparent);
          z-index: 1;
        }
      `}</style>
    </section>
  );
};

export default HeroSection;