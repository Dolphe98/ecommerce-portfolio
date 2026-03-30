import React from 'react';

const CartModal = ({ isOpen, closeCart, cartItems, removeFromCart }) => {
  // If the cart is closed, don't render anything at all
  if (!isOpen) return null;

  // 🧮 Calculate the total price of everything in the cart
  const cartTotal = cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);

  // 💳 Our Demo Checkout Function
  const handleCheckout = () => {
    alert("Demo Mode: In a live site, this would connect to a secure payment gateway like Stripe or PayPal.");
  };

  return (
    // The dark, blurred background overlay
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-900/60 backdrop-blur-sm transition-opacity">
      
      {/* The actual sliding cart panel */}
      <div className="w-full max-w-md bg-white h-full shadow-2xl flex flex-col animate-slide-in-right">
        
        {/* Cart Header */}
        <div className="px-6 py-4 border-b border-slate-200 flex justify-between items-center bg-slate-50">
          <h2 className="text-2xl font-extrabold text-slate-900">Your Cart</h2>
          <button 
            onClick={closeCart}
            className="text-slate-400 hover:text-orange-500 transition-colors p-2"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
            </svg>
          </button>
        </div>

        {/* Cart Items Area */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {cartItems.length === 0 ? (
            <div className="text-center text-slate-500 mt-20">
              <svg className="w-16 h-16 mx-auto mb-4 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path>
              </svg>
              <p className="text-lg font-medium">Your cart is empty.</p>
              <p className="text-sm mt-1">Looks like you haven't added any gear yet.</p>
              <button 
                onClick={closeCart}
                className="mt-6 text-orange-500 font-bold hover:text-orange-600 transition-colors"
              >
                Continue Shopping &rarr;
              </button>
            </div>
          ) : (
            cartItems.map((item) => (
              <div key={item.id} className="flex gap-4 border-b border-slate-100 pb-6">
                {/* Tiny Product Image */}
                <div className="w-20 h-20 bg-slate-50 rounded-md flex-shrink-0 flex items-center justify-center p-2 border border-slate-200">
                  <img src={item.image} alt={item.name} className="max-h-full object-contain mix-blend-multiply" />
                </div>
                
                {/* Item Details */}
                <div className="flex-1 flex flex-col">
                  <div className="flex justify-between mb-1">
                    <h3 className="text-sm font-bold text-slate-900 line-clamp-1">{item.name}</h3>
                    <p className="text-sm font-bold text-slate-900 ml-4">${(item.price * item.quantity).toFixed(2)}</p>
                  </div>
                  <p className="text-xs text-slate-500 mb-2">Qty: {item.quantity}</p>
                  
                  {/* Remove Button */}
                  <button 
                    onClick={() => removeFromCart(item.id)}
                    className="text-xs text-red-500 font-bold hover:text-red-700 transition-colors mt-auto self-start"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Cart Footer / Checkout Area */}
        {cartItems.length > 0 && (
          <div className="border-t border-slate-200 p-6 bg-slate-50">
            <div className="flex justify-between text-base font-bold text-slate-900 mb-4">
              <p>Subtotal</p>
              <p>${cartTotal.toFixed(2)}</p>
            </div>
            <p className="text-xs text-slate-500 mb-6">Shipping and taxes calculated at checkout.</p>
            <button 
              onClick={handleCheckout}
              className="w-full bg-orange-500 hover:bg-orange-600 text-slate-900 font-extrabold text-lg py-4 rounded-lg shadow-lg shadow-orange-500/30 transition-all transform hover:-translate-y-1"
            >
              Checkout Now
            </button>
          </div>
        )}

      </div>
    </div>
  );
};

export default CartModal;