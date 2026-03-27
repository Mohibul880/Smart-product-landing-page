import { motion } from 'framer-motion';

export default function Hero() {
  return (
    <section className="hero-section">
      <div className="container hero-grid">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <span className="badge">Hot Selling Product</span>
          <h1>Smart Mini Blender</h1>
          <p>
            Fresh juice anywhere, anytime. Portable, stylish and perfect for home, office, gym and travel.
          </p>
          <div className="price-row">
            <strong>৳1,490</strong>
            <span>৳1,990</span>
          </div>
          <div className="hero-buttons">
            <a className="primary-btn" href="#order">অর্ডার করুন</a>
            <a className="outline-btn" href="#features">বিস্তারিত</a>
          </div>
        </motion.div>
        <motion.div initial={{ opacity: 0, scale: .97 }} animate={{ opacity: 1, scale: 1 }}>
          <img
            className="hero-image"
            src="https://images.unsplash.com/photo-1570222094114-d054a817e56b?auto=format&fit=crop&w=1200&q=80"
            alt="Smart Mini Blender"
          />
        </motion.div>
      </div>
    </section>
  );
}
