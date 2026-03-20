import { Link } from "react-router-dom";

/**
 * Home Page — landing/hero section with CTA to shop.
 * Theme-aware via CSS custom properties (no inline styles).
 */
const Home = () => {
  const features = [
    {
      icon: "⚡",
      title: "Lightning Fast",
      desc: "Blazing performance with React 19 and Vite-optimized builds.",
    },
    {
      icon: "🗂️",
      title: "Smart Filters",
      desc: "Filter by category, price, or search — results update instantly.",
    },
    {
      icon: "🛒",
      title: "Seamless Cart",
      desc: "Add, remove or adjust quantities. Total updates in real-time.",
    },
    {
      icon: "🌙",
      title: "Dark Mode",
      desc: "Full dark / light theme with localStorage persistence.",
    },
  ];

  return (
    <main className="home-page">
      {/* Hero */}
      <section className="hero">
        <span className="hero__tag">🚀 Enterprise-grade React SPA</span>
        <h1 className="hero__title">
          Shop smarter with <span>ShopZone</span>
        </h1>
        <p className="hero__subtitle">
          A modern e-commerce experience powered by Redux Toolkit — featuring
          real-time filtering, a slide-in cart, and full dark/light mode support.
        </p>
        <div className="hero__actions">
          <Link to="/shop" className="btn-primary">
            Browse Products →
          </Link>
          <Link to="/contact" className="btn-secondary">
            Contact Us
          </Link>
        </div>
      </section>

      {/* Feature Cards */}
      <div className="home-features">
        {features.map((f) => (
          <div className="feature-card" key={f.title}>
            <div className="feature-card__icon">{f.icon}</div>
            <h3 className="feature-card__title">{f.title}</h3>
            <p className="feature-card__desc">{f.desc}</p>
          </div>
        ))}
      </div>
    </main>
  );
};

export default Home;