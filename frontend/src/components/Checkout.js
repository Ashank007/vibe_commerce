import React, { useState } from 'react';
import axios from 'axios';

function Checkout({ cart, onClose, fetchCart }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [receipt, setReceipt] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:5000/api/cart/checkout', { cartItems: cart.items, name, email });
      setReceipt(res.data);
      fetchCart(); // Refresh cart after checkout
    } catch (error) {
      console.error('Error during checkout:', error);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-lg transform transition-all duration-300 scale-100 animate-in fade-in-0 zoom-in-95">
        {!receipt ? (
          <>
            <div className="text-center mb-8">
              <div className="text-4xl mb-4">💳</div>
              <h2 className="text-3xl font-bold text-gray-900">Complete Your Purchase</h2>
              <p className="text-gray-600 mt-2">Enter your details to finish checkout</p>
            </div>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Full Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                  placeholder="Enter your full name"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Email Address</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                  placeholder="Enter your email"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-4 px-4 rounded-xl hover:from-blue-700 hover:to-purple-700 transition-all duration-300 font-semibold shadow-lg hover:shadow-xl transform hover:scale-105"
              >
                Complete Purchase
              </button>
            </form>
            <button
              onClick={onClose}
              className="w-full mt-4 bg-gray-100 text-gray-700 py-3 px-4 rounded-xl hover:bg-gray-200 transition-colors duration-300 font-medium"
            >
              Cancel
            </button>
          </>
        ) : (
          <>
            <div className="text-center mb-8">
              <div className="text-6xl mb-4">✅</div>
              <h2 className="text-3xl font-bold text-gray-900">Purchase Successful!</h2>
              <p className="text-gray-600 mt-2">Thank you for your order</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-6 mb-6">
              <div className="text-center mb-4">
                <p className="text-2xl font-bold text-green-600">Total: ${receipt.total.toFixed(2)}</p>
                <p className="text-sm text-gray-500 mt-1">Order Date: {new Date(receipt.timestamp).toLocaleString()}</p>
              </div>
              <div className="border-t border-gray-200 pt-4">
                <h3 className="font-semibold text-gray-900 mb-3">Order Summary</h3>
                <ul className="space-y-3">
                  {receipt.items.map((item, index) => (
                    <li key={index} className="flex justify-between items-center py-2">
                      <div>
                        <span className="font-medium text-gray-900">{item.name}</span>
                        <span className="text-sm text-gray-500 ml-2">x{item.quantity}</span>
                      </div>
                      <span className="font-semibold text-gray-900">${item.total.toFixed(2)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <button
              onClick={onClose}
              className="w-full bg-gradient-to-r from-green-500 to-blue-500 text-white py-3 px-4 rounded-xl hover:from-green-600 hover:to-blue-600 transition-all duration-300 font-semibold shadow-lg hover:shadow-xl"
            >
              Continue Shopping
            </button>
          </>
        )}
      </div>
    </div>
  );
}

export default Checkout;