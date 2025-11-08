import React, { useState, useEffect } from 'react';
import './BuildUrPizza.css';

function BuildUrPizza({ updateCartCount }) {
  const [ingredients, setIngredients] = useState([]);
  const [selectedIngredients, setSelectedIngredients] = useState([]);
  const [totalCost, setTotalCost] = useState(0);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetchIngredients();
  }, []);

  const fetchIngredients = () => {
    fetch('http://localhost:5000/api/ingredients')
      .then(res => res.json())
      .then(data => {
        setIngredients(data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
        setMessage('Error loading ingredients. Make sure backend is running!');
      });
  };

  const handleIngredientToggle = (ingredient) => {
    const isSelected = selectedIngredients.find(item => item.id === ingredient.id);

    if (isSelected) {
      const updated = selectedIngredients.filter(item => item.id !== ingredient.id);
      setSelectedIngredients(updated);
      setTotalCost(totalCost - ingredient.price);
    } else {
      setSelectedIngredients([...selectedIngredients, ingredient]);
      setTotalCost(totalCost + ingredient.price);
    }
  };

  const buildPizza = () => {
    if (selectedIngredients.length === 0) {
      setMessage('Please select at least one ingredient!');
      setTimeout(() => setMessage(''), 3000);
      return;
    }

    const cartItem = {
      itemType: 'custom',
      name: 'Custom Pizza',
      price: totalCost,
      quantity: 1,
      customIngredients: selectedIngredients.map(ing => ing.tname),
      image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400'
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
        setMessage('Custom pizza added to cart successfully!');
        updateCartCount();
        setSelectedIngredients([]);
        setTotalCost(0);
        setTimeout(() => setMessage(''), 3000);
      })
      .catch(err => {
        console.error(err);
        setMessage('Error adding to cart!');
        setTimeout(() => setMessage(''), 3000);
      });
  };

  if (loading) {
    return <div className="loading">Loading ingredients...</div>;
  }

  return (
    <div className="build-pizza-container">
      <h1 className="page-title">Build Ur Pizza</h1>
      <p className="subtitle">
        Pizzeria now gives you options to build your own pizza. Customize your pizza by choosing 
        ingredients from the list given below
      </p>

      {message && (
        <div className={message.includes('Error') || message.includes('Please') ? 'error-message' : 'success-message'}>
          {message}
        </div>
      )}

      {/* ✅ Total + Selected Section moved above ingredients */}
      <div className="total-section">
        <div className="selected-info">
          <p className="selected-count">Selected Ingredients: {selectedIngredients.length}</p>
          {selectedIngredients.length > 0 && (
            <p className="selected-list">
              {selectedIngredients.map(ing => ing.tname).join(', ')}
            </p>
          )}
        </div>
        <h2 className="total-cost">Total Cost: ₹{totalCost}.00</h2>
        <button 
          className="build-btn" 
          onClick={buildPizza}
          disabled={selectedIngredients.length === 0}
        >
          Build Ur Pizza
        </button>
      </div>

      {/* ✅ Ingredients in two columns */}
      <div className="ingredients-list">
        {ingredients.map(ingredient => {
          const isSelected = selectedIngredients.find(item => item.id === ingredient.id);
          return (
            <div key={ingredient.id} className="ingredient-item">
              <div className="ingredient-info">
                <img 
                  src={ingredient.image} 
                  alt={ingredient.tname} 
                  className="ingredient-image"
                />
                <div className="ingredient-details">
                  <h3>{ingredient.tname}</h3>
                  <p className="ingredient-price">₹{ingredient.price}.00</p>
                </div>
              </div>
              <div className="ingredient-action">
                {!isSelected ? (
                  <button
                    className="add-btn"
                    onClick={() => handleIngredientToggle(ingredient)}
                  >
                    Add
                  </button>
                ) : (
                  <>
                    <button className="add-btn selected" disabled>
                      ✓ Added
                    </button>
                    <button
                      className="remove-btn"
                      onClick={() => handleIngredientToggle(ingredient)}
                    >
                      Remove
                    </button>
                  </>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default BuildUrPizza;