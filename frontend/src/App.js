import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Products from './components/Products';
import Cart from './components/Cart';
import Checkout from './components/Checkout';
import Loading from './components/Loading';

// Mock product data
const mockProducts = [
  { id: 1, name: 'Wireless Bluetooth Headphones', price: 79.99 },
  { id: 2, name: 'Smart Fitness Watch', price: 199.99 },
  { id: 3, name: 'Portable Power Bank', price: 29.99 },
  { id: 4, name: 'Gaming Mechanical Keyboard', price: 149.99 },
  { id: 5, name: '4K Webcam for Streaming', price: 89.99 }
];

function App() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState({ items: [], total: 0 });
  const [showCheckout, setShowCheckout] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProducts();
    fetchCart();
  }, []);

  const fetchProducts = async () => {
    setLoading(true);
    // Use mock data directly for consistent 5 products
    setProducts(mockProducts);
    setLoading(false);
  };

  const fetchCart = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/cart');
      setCart(res.data);
    } catch (error) {
      console.error('Error fetching cart:', error);
    }
  };

  const addToCart = async (productId, qty) => {
    try {
      await axios.post('http://localhost:5000/api/cart', { productId, qty });
      fetchCart();
    } catch (error) {
      console.error('Error adding to cart:', error);
    }
  };

  const removeFromCart = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/cart/${id}`);
      fetchCart();
    } catch (error) {
      console.error('Error removing from cart:', error);
    }
  };

  const handleCheckout = () => {
    setShowCheckout(true);
  };

  const closeCheckout = () => {
    setShowCheckout(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      <header className="bg-white shadow-lg border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center">
              <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Vibe Commerce
              </h1>
            </div>
            <nav className="hidden md:flex space-x-8">
              <a href="#" className="text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200">Home</a>
              <a href="#" className="text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200">Products</a>
              <a href="#" className="text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200">About</a>
              <a href="#" className="text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200">Contact</a>
            </nav>
            <div className="flex items-center space-x-4">
              <div className="relative">
                <span className="bg-blue-600 text-white text-xs font-bold px-2 py-1 rounded-full">
                  {cart.items.length}
                </span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          <div className="flex-1">
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Featured Products</h2>
            </div>
            {loading ? <Loading /> : <Products products={products} addToCart={addToCart} />}
          </div>
          <div className="lg:w-96">
            <div className="sticky top-8">
              <Cart cart={cart} removeFromCart={removeFromCart} onCheckout={handleCheckout} />
            </div>
          </div>
        </div>
      </main>

      <footer className="bg-gray-900 text-white py-12 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-lg font-semibold mb-4">Vibe Commerce</h3>
              <p className="text-gray-400">Your modern shopping destination for quality products.</p>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2">
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors duration-200">Home</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors duration-200">Products</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors duration-200">About</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors duration-200">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Support</h4>
              <ul className="space-y-2">
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors duration-200">Help Center</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors duration-200">Shipping Info</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors duration-200">Returns</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors duration-200">FAQ</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Connect</h4>
              <ul className="space-y-2">
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors duration-200">Facebook</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors duration-200">Twitter</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors duration-200">Instagram</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors duration-200">LinkedIn</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center">
            <p className="text-gray-400">&copy; 2025 Vibe Commerce. All rights reserved.</p>
          </div>
        </div>
      </footer>

      {showCheckout && <Checkout cart={cart} onClose={closeCheckout} fetchCart={fetchCart} />}
    </div>
  );
}

export default App;