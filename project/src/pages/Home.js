import React from 'react';
import '../index.css';

const Home = ({ onLoginClick }) => {
  return (
    <div className="home-page">
      {/* Navigation Bar */}
      <nav className="navbar">
        <div className="nav-brand">My App</div>
        <ul className="nav-links">
          <li><a href="#home">Home</a></li>
          <li><a href="#about">About</a></li>
        </ul>
        <button className="login-btn" onClick={onLoginClick}>
          Sign up
        </button>
      </nav>

      {/* Home Content */}
      <main className="home-content">
        <h1>Welcome to Home!</h1>
        <p>Click Login in the nav bar to open the login page.</p>
      </main>
    </div>
  );
};

export default Home;