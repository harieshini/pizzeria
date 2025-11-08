import React, { useState, useEffect } from 'react';
import './OrderPizza.css';

function OrderPizza({ updateCartCount }) {
  const [pizzas, setPizzas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetchPizzas();
  }, []);

  const fetchPizzas = () => {
    fetch('http://localhost:5000/api/pizzas')
      .then(res => res.json())
      .then(data => {
        setPizzas(data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
        setMessage('Error loading pizzas. Make sure backend is running!');
      });
  };

  const addToCart = (pizza) => {
    const cartItem = {
      itemType: 'pizza',
      itemId: pizza.id,
      name: pizza.name,
      price: pizza.price,
      quantity: 1,
      image: pizza.image
    };

    fetch('http://localhost:5000/api/cart', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(cartItem)
    })
      .then(res => res.json())
      .then(() => {
        setMessage(`${pizza.name} added to cart!`);
        updateCartCount();
        setTimeout(() => setMessage(''), 3000);
      })
      .catch(err => {
        console.error(err);
        setMessage('Error adding to cart!');
        setTimeout(() => setMessage(''), 3000);
      });
  };

  if (loading) {
    return <div className="loading">Loading pizzas...</div>;
  }

  return (
    <div className="order-pizza-container">
      <h1 className="page-title">Order Pizza</h1>
      
      {message && <div className={message.includes('Error') ? 'error-message' : 'success-message'}>{message}</div>}
      
      <div className="pizzas-grid">
        {pizzas.map(pizza => (
          <div key={pizza.id} className="pizza-card">
            <div className="pizza-image-container">
              <img src={pizza.image} alt={pizza.name} className="pizza-image" />
              <div className={`category-badge ${pizza.type}`}>
                {pizza.type === 'veg' ? '🟢' : '🔴'}
              </div>
            </div>
            
            <div className="pizza-details">
              <h3 className="pizza-name">{pizza.name}</h3>
              <p className="pizza-description">{pizza.description}</p>
              
              <div className="pizza-info">
                <p className="info-label">Ingredients:</p>
                <p className="info-text">{Array.isArray(pizza.ingredients) ? pizza.ingredients.join(', ') : pizza.ingredients}</p>
              </div>
              
              <div className="pizza-info">
                <p className="info-label">Toppings:</p>
                <p className="info-text">{Array.isArray(pizza.topping) ? pizza.topping.join(', ') : pizza.topping}</p>
              </div>
              
              <div className="pizza-footer">
                <p className="pizza-price">₹{pizza.price}.00</p>
                <button 
                  className="add-to-cart-btn"
                  onClick={() => addToCart(pizza)}
                >
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default OrderPizza;
