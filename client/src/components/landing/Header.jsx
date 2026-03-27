export default function Header() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <div>
          <h2 className="brand">GlowMart</h2>
          <p className="muted">Smart product landing page</p>
        </div>
        <div className="header-actions">
          <a className="outline-btn" href="/admin">Admin</a>
          <a className="primary-btn" href="#order">Order Now</a>
        </div>
      </div>
    </header>
  );
}
