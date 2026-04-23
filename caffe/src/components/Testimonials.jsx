const Testimonials = () => {
  const testimonials = [
    { id: 1, name: 'John Doe', text: 'Amazing coffee and desserts! The atmosphere is perfect for a relaxing afternoon.', rating: 5 },
    { id: 2, name: 'Jane Smith', text: 'The best sweets I\'ve ever had. Highly recommend the chocolate cake!', rating: 5 },
    { id: 3, name: 'Mike Johnson', text: 'Cozy place with great service. Will definitely come back.', rating: 4 }
  ];

  return (
    <section className="py-5 bg-light section-padding">
      <div className="container">
        <h2 className="text-center mb-5 animate__animated animate__fadeInUp" style={{
          color: 'var(--coffee-brown)',
          fontWeight: '700',
          textTransform: 'uppercase',
          letterSpacing: '2px'
        }}>
          What Our Customers Say
        </h2>
        <div className="row g-4">
          {testimonials.map((testimonial, index) => (
            <div key={testimonial.id} className={`col-md-4 mb-4 animate__animated animate__fadeInUp animate__delay-${index + 1}s`}>
              <div className="card h-100 text-center p-4">
                <div className="card-body">
                  <div className="mb-3">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <i key={i} className="bi bi-star-fill text-warning me-1" style={{ fontSize: '1.2rem' }}></i>
                    ))}
                  </div>
                  <p className="card-text mb-4" style={{ fontStyle: 'italic', fontSize: '1.1rem' }}>
                    "{testimonial.text}"
                  </p>
                  <div className="mt-auto">
                    <strong style={{ color: 'var(--coffee-brown)', fontSize: '1.1rem' }}>
                      {testimonial.name}
                    </strong>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;