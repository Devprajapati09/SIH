import React, { useState } from 'react';
import './App.css';
import Home from './pages/Home';
import Login from './pages/Login';

function App() {
  const [currentPage, setCurrentPage] = useState('home');

  const handleLoginClick = () => {
    setCurrentPage('login');
  };

  const handleBackToHome = () => {
    setCurrentPage('home');
  };

  return (
    <div className="App">
      {currentPage === 'home' ? (
        <Home onLoginClick={handleLoginClick} />
      ) : (
        <Login onBack={handleBackToHome} />
      )}
    </div>
  );
}

export default App;