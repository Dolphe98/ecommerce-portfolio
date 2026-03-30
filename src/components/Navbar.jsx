import React from 'react';

const Navbar = ({ cartCount, openCart }) => {
  return (
    <header className="w-full shadow-md z-50 sticky top-0">
      
      {/* Main Top Nav - High Contrast Navy */}
      <div className="bg-slate-900 text-white flex items-center justify-between px-4 py-3 gap-4">
        
        {/* Logo */}
        <div className="flex-shrink-0 cursor-pointer p-1 border border-transparent hover:border-white rounded">
          <span className="text-2xl font-bold tracking-tight">
            Aura<span className="text-orange-500">Tech</span>
          </span>
        </div>

        {/* Delivery Location (Classic Amazon Vibe) */}
        <div className="hidden md:flex flex-col cursor-pointer border border-transparent hover:border-white p-1 rounded">
          <span className="text-xs text-slate-300 ml-5">Deliver to</span>
          <span className="text-sm font-bold flex items-center">
            <svg className="w-4 h-4 mr-1 text-white" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 2a6 6 0 00-6 6c0 4.418 6 10 6 10s6-5.582 6-10a6 6 0 00-6-6zm0 8a2 2 0 110-4 2 2 0 010 4z" clipRule="evenodd" />
            </svg>
            New York 10001
          </span>
        </div>

        {/* Massive Radiant Search Bar */}
        <div className="flex-grow hidden sm:flex h-10 rounded-md overflow-hidden bg-white focus-within:ring-2 focus-within:ring-orange-500">
          <select className="bg-slate-100 text-slate-700 text-sm px-3 border-r border-slate-300 outline-none cursor-pointer hover:bg-slate-200">
            <option>All</option>
            <option>Tech</option>
            <option>Audio</option>
          </select>
          <input 
            type="text" 
            placeholder="Search premium audio and tech..." 
            className="flex-grow px-4 text-black outline-none"
          />
          <button className="bg-orange-500 hover:bg-orange-600 px-5 flex items-center justify-center transition-colors">
            <svg className="w-5 h-5 text-slate-900 font-bold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
            </svg>
          </button>
        </div>

        {/* Right Side Account & Cart Links */}
        <div className="flex items-center gap-2 sm:gap-4">
          
          <div className="hidden lg:flex flex-col cursor-pointer border border-transparent hover:border-white p-1 rounded">
            <span className="text-xs text-slate-300">Hello, sign in</span>
            <span className="text-sm font-bold">Account & Lists</span>
          </div>
          
          <div className="hidden lg:flex flex-col cursor-pointer border border-transparent hover:border-white p-1 rounded">
            <span className="text-xs text-slate-300">Returns</span>
            <span className="text-sm font-bold">& Orders</span>
          </div>

          {/* Cart Button */}
          <button 
            onClick={openCart}
            className="flex items-end cursor-pointer border border-transparent hover:border-white p-1 rounded relative"
          >
            <div className="relative flex items-center">
              <svg className="w-9 h-9" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"></path>
              </svg>
              {/* Vibrant Orange Badge */}
              <span className="absolute top-0 left-3 -mt-1 inline-flex items-center justify-center px-2 py-0.5 text-xs font-bold text-slate-900 bg-orange-500 rounded-full">
                {cartCount}
              </span>
            </div>
            <span className="hidden sm:block text-sm font-bold mt-3 ml-1">Cart</span>
          </button>
        </div>
      </div>

      {/* Secondary Bottom Nav - Slightly lighter slate for contrast */}
      <div className="bg-slate-800 text-white text-sm flex items-center px-4 py-2 gap-4 overflow-x-auto whitespace-nowrap shadow-inner">
        <a href="#" className="font-bold flex items-center gap-1 border border-transparent hover:border-white p-1 rounded">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path>
          </svg>
          All
        </a>
        <a href="#" className="border border-transparent hover:border-white p-1 rounded transition-all">Today's Deals</a>
        <a href="#" className="border border-transparent hover:border-white p-1 rounded transition-all">Customer Service</a>
        <a href="#" className="border border-transparent hover:border-white p-1 rounded transition-all">Registry</a>
        <a href="#" className="border border-transparent hover:border-white p-1 rounded transition-all">Gift Cards</a>
        <a href="#" className="border border-transparent hover:border-white p-1 rounded transition-all">Sell</a>
      </div>
      
    </header>
  );
};

export default Navbar;