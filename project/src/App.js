import React, { useState } from 'react';
import Home from './pages/Home';
import Login from './pages/Login';

const App = () => {
  const [showLogin, setShowLogin] = useState(false);

  return (
    <>
      {showLogin ? (
        <Login onBackClick={() => setShowLogin(false)} />
      ) : (
        <Home onLoginClick={() => setShowLogin(true)} />
      )}
    </>
  );
};

export default App;
