import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductGrid from './components/ProductGrid'; 
import CartModal from './components/CartModal'; 
import Footer from './components/Footer'; // 🔌 1. Imported the Footer!

function App() {
  // 🛒 GLOBAL STATE: The master memory for our store
  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // ⚙️ THE ENGINE: How we add items to the cart securely
  const addToCart = (product) => {
    setCartItems((prevItems) => {
      // 1. Check if the item is already in the cart
      const existingItem = prevItems.find(item => item.id === product.id);
      
      if (existingItem) {
        // 2. If it exists, map through and increase the quantity by 1
        return prevItems.map(item => 
          item.id === product.id 
            ? { ...item, quantity: item.quantity + 1 } 
            : item
        );
      }
      // 3. If it's a new item, add it to the array with a quantity of 1
      return [...prevItems, { ...product, quantity: 1 }];
    });
    
    // High-converting UI trick: Automatically pop the cart open so they see it worked!
    setIsCartOpen(true);
  };

  // ⚙️ THE ENGINE: How we remove items
  const removeFromCart = (productId) => {
    // Filter out the item that matches the ID we passed in
    setCartItems(prevItems => prevItems.filter(item => item.id !== productId));
  };

  // 🧮 CALCULATE TOTAL ITEMS:
  // We use .reduce() to add up all the quantities for the Navbar badge. 
  const totalCartItems = cartItems.reduce((total, item) => total + item.quantity, 0);

  return (
    // 🏗️ Added 'flex flex-col' here to control the page layout!
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 selection:bg-orange-500 selection:text-white relative flex flex-col">
      
      {/* We pass the calculated total down to the Navbar badge */}
      <Navbar cartCount={totalCartItems} openCart={() => setIsCartOpen(true)} />
      
      {/* 🏗️ Added 'flex-grow' so the main content pushes the footer down! */}
      <main className="flex-grow">
        <Hero />
        
        {/* The grid triggers the addToCart function */}
        <ProductGrid addToCart={addToCart} /> 
      </main>

      {/* 🔌 2. Dropped the Footer right here! */}
      <Footer />

      {/* The Cart Modal sits at the bottom since it uses 'fixed' positioning anyway */}
      <CartModal 
          isOpen={isCartOpen} 
          closeCart={() => setIsCartOpen(false)} 
          cartItems={cartItems} 
          removeFromCart={removeFromCart}
      />
    </div>
  );
}

export default App;