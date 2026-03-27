const testimonials = [
  { name: 'Nusrat Jahan', text: 'ডিজাইনটা premium লাগছে, battery backup-ও ভালো।' },
  { name: 'Rahim Hasan', text: 'আমি office-এ use করি। খুব fast আর easy to clean.' },
  { name: 'Tanjim', text: 'Product quality এবং finishing অনেক সুন্দর।' },
];

export default function Testimonials() {
  return (
    <section className="section-block gray-bg">
      <div className="container">
        <div className="section-title">
          <h2>Customer Reviews</h2>
        </div>
        <div className="feature-grid">
          {testimonials.map((item) => (
            <div key={item.name} className="feature-card">
              <p>“{item.text}”</p>
              <strong>{item.name}</strong>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
