const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect('mongodb://localhost:27017/PIZZARIADB', {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => console.log('MongoDB Connected'))
.catch(err => console.log(err));

// Models
const pizzaSchema = new mongoose.Schema({
  id: String,
  type: String,
  price: Number,
  name: String,
  image: String,
  description: String,
  ingredients: [String],
  topping: [String]
});

const ingredientSchema = new mongoose.Schema({
  id: Number,
  tname: String,
  price: Number,
  image: String
});

const cartSchema = new mongoose.Schema({
  itemType: String,
  itemId: String,
  name: String,
  price: Number,
  quantity: Number,
  customIngredients: [String],
  image: String
});

const Pizza = mongoose.model('pizzas', pizzaSchema);
const Ingredient = mongoose.model('ingredients', ingredientSchema);
const Cart = mongoose.model('shoppingcart', cartSchema);

// API Routes

// 1. Fetch all pizzas
app.get('/api/pizzas', async (req, res) => {
  try {
    const pizzas = await Pizza.find();
    res.json(pizzas);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// 2. Fetch all ingredients
app.get('/api/ingredients', async (req, res) => {
  try {
    const ingredients = await Ingredient.find();
    res.json(ingredients);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// 3. Insert item to shopping cart
app.post('/api/cart', async (req, res) => {
  try {
    const cartItem = new Cart(req.body);
    const newItem = await cartItem.save();
    res.status(201).json(newItem);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// 4. Update quantity in cart
app.put('/api/cart/:id', async (req, res) => {
  try {
    const updatedItem = await Cart.findByIdAndUpdate(
      req.params.id,
      { quantity: req.body.quantity },
      { new: true }
    );
    res.json(updatedItem);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// 5. Delete item from cart
app.delete('/api/cart/:id', async (req, res) => {
  try {
    await Cart.findByIdAndDelete(req.params.id);
    res.json({ message: 'Item deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// 6. Fetch all cart items
app.get('/api/cart', async (req, res) => {
  try {
    const cartItems = await Cart.find();
    res.json(cartItems);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));