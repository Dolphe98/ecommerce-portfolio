import React, { useState } from 'react';

const Footer = () => {
  const [email, setEmail] = useState('');

  // 📧 Demo Mode: Simulating a newsletter subscription
  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email) return;
    alert(`Demo Mode: In a live production environment, ${email} would be securely sent to a CRM database like Mailchimp or Klaviyo.`);
    setEmail(''); // Clear the input after "subscribing"
  };

  // ⬆️ Smooth scroll back to top (Classic Amazon UX trick)
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-900 text-white mt-auto">
      
      {/* Back to top button */}
      <button 
        onClick={scrollToTop}
        className="w-full bg-slate-800 hover:bg-slate-700 text-sm font-bold py-4 text-center transition-colors focus:outline-none"
      >
        Back to top
      </button>

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12 border-b border-slate-800 pb-12">
          
          {/* Column 1 */}
          <div>
            <h3 className="text-lg font-bold mb-4 tracking-wider">Get to Know Us</h3>
            <ul className="space-y-2 text-sm text-slate-300">
              <li><a href="#" className="hover:text-orange-500 transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-orange-500 transition-colors">Blog</a></li>
              <li><a href="#" className="hover:text-orange-500 transition-colors">About AuraTech</a></li>
              <li><a href="#" className="hover:text-orange-500 transition-colors">Investor Relations</a></li>
            </ul>
          </div>

          {/* Column 2 */}
          <div>
            <h3 className="text-lg font-bold mb-4 tracking-wider">Customer Care</h3>
            <ul className="space-y-2 text-sm text-slate-300">
              <li><a href="#" className="hover:text-orange-500 transition-colors">Track Your Order</a></li>
              <li><a href="#" className="hover:text-orange-500 transition-colors">Returns & Replacements</a></li>
              <li><a href="#" className="hover:text-orange-500 transition-colors">Shipping Rates</a></li>
              <li><a href="#" className="hover:text-orange-500 transition-colors">Help & FAQs</a></li>
            </ul>
          </div>

          {/* Column 3: Newsletter Form using React State */}
          <div className="lg:col-span-2">
            <h3 className="text-lg font-bold mb-4 tracking-wider">Join the Inner Circle</h3>
            <p className="text-sm text-slate-300 mb-4 leading-relaxed">
              Get exclusive early access to our newest tech drops, private sales, and industry-leading audio tips.
            </p>
            <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-2">
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address" 
                className="flex-grow px-4 py-3 rounded text-slate-900 outline-none focus:ring-2 focus:ring-orange-500"
                required
              />
              <button 
                type="submit"
                className="bg-orange-500 hover:bg-orange-600 text-slate-900 font-bold px-6 py-3 rounded shadow-lg transition-colors"
              >
                Subscribe
              </button>
            </form>
          </div>

        </div>

        {/* Bottom Bar: Logo & Copyright */}
        <div className="flex flex-col md:flex-row justify-between items-center text-sm text-slate-400">
          <div className="mb-4 md:mb-0">
            <span className="text-2xl font-bold tracking-tight text-white">
              Aura<span className="text-orange-500">Tech</span>
            </span>
          </div>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Conditions of Use</a>
            <a href="#" className="hover:text-white transition-colors">Privacy Notice</a>
            <span>© 2026, AuraTech Inc.</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;