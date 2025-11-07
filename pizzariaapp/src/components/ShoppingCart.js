import React, { useState, useEffect } from 'react';
import './ShoppingCart.css';

function ShoppingCart({ updateCartCount }) {
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetchCartItems();
  }, []);

  const fetchCartItems = () => {
    fetch('http://localhost:5000/api/cart')
      .then(res => res.json())
      .then(data => {
        setCartItems(data);
        setLoading(false);
        updateCartCount();
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
        setMessage('Error loading cart. Make sure backend is running!');
      });
  };

  const updateQuantity = (id, newQuantity) => {
    if (newQuantity < 1) return;

    fetch(`http://localhost:5000/api/cart/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ quantity: newQuantity })
    })
      .then(res => res.json())
      .then(() => {
        fetchCartItems();
      })
      .catch(err => {
        console.error(err);
        setMessage('Error updating quantity!');
        setTimeout(() => setMessage(''), 3000);
      });
  };

  const removeItem = (id, itemName) => {
    if (window.confirm(`Remove ${itemName} from cart?`)) {
      fetch(`http://localhost:5000/api/cart/${id}`, {
        method: 'DELETE'
      })
        .then(() => {
          setMessage(`${itemName} removed from cart`);
          fetchCartItems();
          setTimeout(() => setMessage(''), 3000);
        })
        .catch(err => {
          console.error(err);
          setMessage('Error removing item!');
          setTimeout(() => setMessage(''), 3000);
        });
    }
  };

  const calculateTotal = () => {
    return cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  if (loading) {
    return <div className="loading">Loading cart...</div>;
  }

  return (
    <div className="cart-container">
      <h1 className="page-title">Shopping Cart</h1>

      {message && <div className={message.includes('Error') ? 'error-message' : 'success-message'}>{message}</div>}

      {cartItems.length === 0 ? (
        <div className="empty-cart">
          <div className="empty-cart-icon">🛒</div>
          <h2>Your cart is empty</h2>
          <p>Add some delicious pizzas to get started!</p>
        </div>
      ) : (
        <>
          <div className="cart-items">
            {cartItems.map(item => (
              <div key={item._id} className="cart-item">
                <img src={item.image} alt={item.name} className="cart-item-image" />
                
                <div className="cart-item-details">
                  <h3>{item.name}</h3>
                  {item.customIngredients && item.customIngredients.length > 0 && (
                    <p className="custom-ingredients">
                      <strong>Ingredients:</strong> {item.customIngredients.join(', ')}
                    </p>
                  )}
                  <p className="item-price">₹{item.price}.00 each</p>
                </div>

                <div className="cart-item-actions">
                  <div className="quantity-control">
                    <button 
                      onClick={() => updateQuantity(item._id, item.quantity - 1)}
                      className="qty-btn"
                      disabled={item.quantity <= 1}
                    >
                      -
                    </button>
                    <span className="quantity">{item.quantity}</span>
                    <button 
                      onClick={() => updateQuantity(item._id, item.quantity + 1)}
                      className="qty-btn"
                    >
                      +
                    </button>
                  </div>
                  
                  <p className="item-total">₹{item.price * item.quantity}.00</p>
                  
                  <button 
                    onClick={() => removeItem(item._id, item.name)}
                    className="remove-btn"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="cart-summary">
            <div className="summary-details">
              <div className="summary-row">
                <span>Subtotal ({cartItems.length} items):</span>
                <span>₹{calculateTotal()}.00</span>
              </div>
              <div className="summary-row">
                <span>Delivery Fee:</span>
                <span className="free">FREE</span>
              </div>
              <div className="summary-row total">
                <span>Total:</span>
                <span>₹{calculateTotal()}.00</span>
              </div>
            </div>
            <button className="checkout-btn">Proceed to Checkout</button>
          </div>
        </>
      )}
    </div>
  );
}

export default ShoppingCart;