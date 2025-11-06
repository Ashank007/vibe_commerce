import { addToCart, removeFromCart, getCart, checkoutCart } from '../models/Cart.js';

export const addItemToCart = async (req, res) => {
  const { productId, qty } = req.body;
  if (!productId || !qty) {
    return res.status(400).json({ error: 'productId and qty required' });
  }
  try {
    const result = await addToCart(productId, qty);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const removeItemFromCart = async (req, res) => {
  const id = req.params.id;
  try {
    const result = await removeFromCart(id);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getCartItems = async (req, res) => {
  try {
    const cart = await getCart();
    res.json(cart);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const checkout = async (req, res) => {
  const { cartItems } = req.body;
  if (!cartItems || !Array.isArray(cartItems)) {
    return res.status(400).json({ error: 'cartItems required' });
  }
  try {
    const receipt = await checkoutCart();
    res.json(receipt);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};