import React from 'react';
// We import our fake database!
import { products } from '../data/products';

const ProductGrid = ({ addToCart }) => {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      
      {/* Section Header */}
      <div className="flex justify-between items-end mb-10 border-b border-slate-200 pb-4">
        <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">
          Trending <span className="text-orange-500">Gear</span>
        </h2>
        <a href="#" className="text-orange-500 font-bold hover:text-orange-600 transition-colors hidden sm:block">
          View All Products &rarr;
        </a>
      </div>
      
      {/* The Dynamic Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
        {products.map((product) => (
          <div 
            key={product.id} 
            className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden hover:shadow-2xl hover:border-orange-500/30 transition-all duration-300 flex flex-col group"
          >
            
            {/* Image Container with Hover Zoom */}
            <div className="relative h-72 overflow-hidden bg-slate-50 flex items-center justify-center p-8 cursor-pointer">
              {/* Conditional Rendering for Badges */}
              {product.badge && (
                <span className="absolute top-4 left-4 bg-orange-500 text-white text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full z-10 shadow-md">
                  {product.badge}
                </span>
              )}
              {/* mix-blend-multiply removes the white background from standard product photos! */}
              <img 
                src={product.image} 
                alt={product.name} 
                className="max-h-full object-contain mix-blend-multiply transform group-hover:scale-110 transition-transform duration-500"
              />
            </div>

            {/* Product Info */}
            <div className="p-6 flex flex-col flex-grow">
              <div className="text-xs text-slate-400 uppercase tracking-widest font-bold mb-2">
                {product.category}
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3 cursor-pointer hover:text-orange-500 transition-colors">
                {product.name}
              </h3>
              <p className="text-slate-600 text-sm mb-6 flex-grow leading-relaxed">
                {product.description}
              </p>
              
              {/* Price and Cart Button */}
              <div className="flex items-center justify-between mt-auto pt-4 border-t border-slate-100">
                <span className="text-2xl font-extrabold text-slate-900">
                  ${product.price.toFixed(2)}
                </span>
                
                {/* Here is where the magic happens! We fire the addToCart function */}
                <button 
                  onClick={() => addToCart(product)}
                  className="bg-slate-900 hover:bg-orange-500 text-white p-3 rounded-xl transition-colors duration-300 flex items-center justify-center shadow-lg hover:shadow-orange-500/50"
                  aria-label="Add to cart"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"></path>
                  </svg>
                </button>
              </div>
            </div>

          </div>
        ))}
      </div>
    </section>
  );
};

export default ProductGrid;