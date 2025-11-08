import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import './App.css';
import Home from './components/Home';
import OrderPizza from './components/OrderPizza';
import BuildUrPizza from './components/BuildUrPizza';
import ShoppingCart from './components/ShoppingCart';
import logo from './PizzeriaLogo.png';

function App() {
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    updateCartCount();
  }, []);

  const updateCartCount = () => {
    fetch('http://localhost:5000/api/cart')
      .then(res => res.json())
      .then(data => setCartCount(data.length))
      .catch(err => console.error(err));
  };

  return (
    <Router>
      <div className="App">
        <nav className="navbar">
          <div className="nav-container">
            <Link to="/" className="logo-container">
              <img 
                src={logo} 
                alt="Pizzeria Logo" 
                className="logo"
              />
              <h1 className="brand-name">Pizzeria</h1>
            </Link>
            <div className="nav-links">
              <Link to="/order-pizza" className="nav-link">Order Pizza</Link>
              <Link to="/build-ur-pizza" className="nav-link">Build Ur Pizza</Link>
              <Link to="/cart" className="cart-button">
                🛒 Shopping cart {cartCount > 0 && `(${cartCount})`}
              </Link>
            </div>
          </div>
        </nav>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/order-pizza" element={<OrderPizza updateCartCount={updateCartCount} />} />
          <Route path="/build-ur-pizza" element={<BuildUrPizza updateCartCount={updateCartCount} />} />
          <Route path="/cart" element={<ShoppingCart updateCartCount={updateCartCount} />} />
        </Routes>

        <footer className="footer">
  <p>Copyright © {new Date().getFullYear()} Pizzeria. All rights reserved.</p>
</footer>

      </div>
    </Router>
  );
}

export default App;