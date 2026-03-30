import React from 'react';

const Hero = () => {
  return (
    <div className="relative bg-slate-900 overflow-hidden">
      
      {/* Background Gradient & Pattern */}
      <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 z-0"></div>
      
      {/* Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 lg:py-32 flex flex-col md:flex-row items-center justify-between">
        
        {/* Left Side: Copy & CTA */}
        <div className="w-full md:w-1/2 text-center md:text-left mb-12 md:mb-0 pr-0 md:pr-8">
          <span className="inline-block py-1 px-3 rounded-full bg-orange-500/20 text-orange-500 text-sm font-bold tracking-wider uppercase mb-6 border border-orange-500/30">
            Featured Release
          </span>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white tracking-tight mb-6 leading-tight">
            The Future of <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-orange-600">
              Immersive Audio.
            </span>
          </h1>
          <p className="text-lg text-slate-300 mb-8 max-w-xl mx-auto md:mx-0 leading-relaxed">
            Experience studio-quality sound with the all-new Nova Pro Wireless ANC. Adaptive noise cancellation meets 40-hour battery life.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <button className="bg-orange-500 hover:bg-orange-600 text-slate-900 font-bold text-lg py-4 px-8 rounded shadow-lg shadow-orange-500/30 transition-all transform hover:-translate-y-1">
              Shop Now - $349
            </button>
            <button className="bg-transparent border border-slate-500 hover:border-white hover:text-white text-slate-300 font-bold text-lg py-4 px-8 rounded transition-all">
              View Specs
            </button>
          </div>
        </div>

        {/* Right Side: Massive Product Image */}
        <div className="w-full md:w-1/2 relative">
          {/* Glowing effect behind the image */}
          <div className="absolute inset-0 bg-orange-500/20 blur-3xl rounded-full transform scale-75 z-0"></div>
          <img 
            src="https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?auto=format&fit=crop&q=80&w=800" 
            alt="Nova Pro Wireless Headphones" 
            className="relative z-10 w-full max-w-md mx-auto transform hover:scale-105 transition-transform duration-700 drop-shadow-2xl rounded-2xl"
          />
        </div>

      </div>
    </div>
  );
};

export default Hero;