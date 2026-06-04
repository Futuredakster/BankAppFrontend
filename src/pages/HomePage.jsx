import React from 'react';
import { Link } from 'react-router-dom';

const FEATURES = [
  {
    icon: '👤',
    title: 'Customer Management',
    text: 'Onboard, search, and manage every account holder from a single, secure dashboard.',
  },
  {
    icon: '💳',
    title: 'Accounts & Balances',
    text: 'Open checking and savings accounts, track balances, and keep records audit-ready.',
  },
  {
    icon: '⭐',
    title: 'Premium Tiers',
    text: 'Identify and reward your premium clients with one click of dedicated tooling.',
  },
  {
    icon: '🔒',
    title: 'Bank-Grade Security',
    text: 'Built on a hardened API with role-aware access so client data stays protected.',
  },
];

const STATS = [
  { value: '256-bit', label: 'Encryption' },
  { value: '99.9%', label: 'Uptime' },
  { value: '24/7', label: 'Monitoring' },
];

const HomePage = () => {
  return (
    <div className="landing">
      {/* Hero */}
      <section className="hero">
        <div className="hero-content">
          <span className="hero-eyebrow">🏦 BankApp Console</span>
          <h1 className="hero-title">
            Modern banking operations,<br />
            <span className="hero-gradient">beautifully simple.</span>
          </h1>
          <p className="hero-subtitle">
            The all-in-one console to manage your customers, open accounts, and
            oversee balances — secure, fast, and built for the teams that run a bank.
          </p>
          <div className="hero-actions">
            <Link to="/customers" className="btn btn-primary btn-lg">Manage Customers</Link>
            <Link to="/accounts" className="btn btn-lg">View Accounts</Link>
          </div>
          <div className="hero-stats">
            {STATS.map((s) => (
              <div className="hero-stat" key={s.label}>
                <span className="hero-stat-value">{s.value}</span>
                <span className="hero-stat-label">{s.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Decorative bank card */}
        <div className="hero-card-wrap" aria-hidden="true">
          <div className="bank-card">
            <div className="bank-card-top">
              <span className="bank-card-brand">BankApp</span>
              <span className="bank-card-chip" />
            </div>
            <div className="bank-card-number">4829&nbsp; 1043&nbsp; 7765&nbsp; 0192</div>
            <div className="bank-card-bottom">
              <div>
                <span className="bank-card-meta">Card Holder</span>
                <span className="bank-card-value">A. CUSTOMER</span>
              </div>
              <div>
                <span className="bank-card-meta">Expires</span>
                <span className="bank-card-value">12 / 29</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="features">
        {FEATURES.map((f) => (
          <div className="feature-card" key={f.title}>
            <span className="feature-icon">{f.icon}</span>
            <h3 className="feature-title">{f.title}</h3>
            <p className="feature-text">{f.text}</p>
          </div>
        ))}
      </section>

      {/* CTA banner */}
      <section className="cta-banner">
        <div>
          <h2 className="cta-title">Ready to open your first account?</h2>
          <p className="cta-text">Add a customer, then attach checking or savings in seconds.</p>
        </div>
        <Link to="/customers" className="btn btn-gold btn-lg">Get Started →</Link>
      </section>
    </div>
  );
};

export default HomePage;
