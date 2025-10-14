import React from 'react';
import '../index.css';

const Home = ({ onLoginClick }) => {
  return (
    <div className="home-page">
      <nav className="navbar">
        <div className="nav-brand">Succession AI</div>
        <ul className="nav-links">
          <li><a href="#features">Features</a></li>
          <li><a href="#about">About</a></li>
        </ul>
        <button className="login-btn" onClick={onLoginClick}>
          Login / Sign Up
        </button>
      </nav>

      <section className="hero-section">
        <div className="hero-content">
          <h1>Plan & Develop Future Leaders</h1>
          <p>
            AI-powered Succession Planning & Personalized IDPs for Employees.
          </p>
          <button className="cta-btn" onClick={onLoginClick}>
            Get Started
          </button>
        </div>
      </section>

      <section id="features" className="features-section">
        <h2>Key Features</h2>
        <div className="feature-cards">
          <div className="card">
            <h3>Gap Analysis</h3>
            <p>Identify competency gaps automatically for each employee.</p>
          </div>
          <div className="card">
            <h3>Personalized IDP</h3>
            <p>Receive a tailored development roadmap with AI recommendations.</p>
          </div>
          <div className="card">
            <h3>Progress Dashboard</h3>
            <p>Track readiness scores and leadership growth in real-time.</p>
          </div>
        </div>
      </section>

      <section id="about" className="about-section">
        <h2>About Project</h2>
        <p>
          This platform is designed for PSUs like POWERGRID to ensure leadership continuity and skill development.
        </p>
      </section>
    </div>
  );
};

export default Home;
