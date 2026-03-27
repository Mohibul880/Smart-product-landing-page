const items = [
  'USB rechargeable portable blender',
  'Fresh juice, protein shake, baby food in seconds',
  'Strong stainless steel blades',
  'Easy to wash and carry',
  'Cash on delivery available',
  'Suitable for home, office and travel',
];

export default function Features() {
  return (
    <section id="features" className="section-block">
      <div className="container">
        <div className="section-title">
          <h2>Why people love it</h2>
          <p>একটি simple but conversion-focused professional layout</p>
        </div>
        <div className="feature-grid">
          {items.map((item) => (
            <div key={item} className="feature-card">
              <h3>{item}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
