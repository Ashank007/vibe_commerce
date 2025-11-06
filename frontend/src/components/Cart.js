import React from 'react';

function Cart({ cart, removeFromCart, onCheckout }) {
  return (
    <div className="bg-white rounded-xl shadow-xl p-6 border border-gray-100">
      <div className="flex items-center mb-6">
        <div className="text-2xl mr-3">🛒</div>
        <h2 className="text-xl font-bold text-gray-900">Shopping Cart</h2>
      </div>
      {cart.items.length === 0 ? (
        <div className="text-center py-8">
          <div className="text-6xl mb-4 opacity-50">🛍️</div>
          <p className="text-gray-500 text-lg">Your cart is empty</p>
          <p className="text-gray-400 text-sm mt-2">Add some products to get started!</p>
        </div>
      ) : (
        <>
          <ul className="space-y-4 mb-6">
            {cart.items.map(item => (
              <li key={item.id} className="flex items-center space-x-4 p-3 bg-gray-50 rounded-lg">
                <div className="flex-1">
                  <h4 className="font-semibold text-gray-900">{item.name}</h4>
                  <p className="text-sm text-gray-600">Qty: {item.quantity}</p>
                  <p className="text-sm font-medium text-blue-600">${item.total.toFixed(2)}</p>
                </div>
                <button
                  onClick={() => removeFromCart(item.id)}
                  className="bg-red-500 hover:bg-red-600 text-white p-2 rounded-full transition-colors duration-200 text-sm"
                >
                  ✕
                </button>
              </li>
            ))}
          </ul>
          <div className="border-t border-gray-200 pt-4 mb-6">
            <div className="flex justify-between items-center">
              <span className="text-lg font-semibold text-gray-900">Total:</span>
              <span className="text-2xl font-bold text-green-600">${cart.total.toFixed(2)}</span>
            </div>
          </div>
          <button
            onClick={onCheckout}
            className="w-full bg-gradient-to-r from-green-500 to-blue-600 text-white py-3 px-4 rounded-lg hover:from-green-600 hover:to-blue-700 transition-all duration-300 font-semibold shadow-md hover:shadow-lg transform hover:scale-105"
          >
            Proceed to Checkout
          </button>
        </>
      )}
    </div>
  );
}

export default Cart;