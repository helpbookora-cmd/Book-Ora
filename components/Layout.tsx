import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ShoppingCart, Heart, Sun, Moon, Search, BookOpen, Menu, X, Facebook, Instagram, Twitter, Mail, Phone, MapPin } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { motion, AnimatePresence } from 'framer-motion';

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { cart, isDarkMode, toggleDarkMode, addNotification } = useStore();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const location = useLocation();
  const navigate = useNavigate();

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  const secondaryNav = [
    { name: 'Business & Finance', path: '/shop?category=Business & Finance' },
    { name: 'Personal Development', path: '/shop?category=Personal Development' },
    { name: 'Mindset & Success', path: '/shop?category=Mindset & Success' },
    { name: 'Entrepreneurship', path: '/shop?category=Entrepreneurship' },
    { name: 'Worldwide Bestsellers', path: '/shop?filter=bestsellers' },
  ];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/shop?search=${encodeURIComponent(searchQuery)}`);
      setIsMobileMenuOpen(false);
    }
  };

  const handleSignIn = () => {
    addNotification('Sign In feature coming soon!', 'info');
  };

  return (
    <div className="flex flex-col min-h-screen font-sans">
      {/* Header */}
      <header className="fixed top-0 w-full z-50 bg-[#0F131D] border-b border-gray-800 transition-colors duration-300 shadow-xl">
        {/* Top Row: Logo, Search, Actions */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16 gap-8">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3 group shrink-0">
              <img 
                src="https://raw.githubusercontent.com/stackblitz-labs/user-assets/main/twitter/80c2f216-928d-4f16-bd0a-a5585b9b8b39.png" 
                alt="Bookora Logo" 
                className="h-12 w-auto object-contain"
              />
              <span className="font-bold text-xl tracking-tight text-white group-hover:text-primary-400 transition-colors">
                Bookora
              </span>
            </Link>

            {/* Search Bar (Desktop) */}
            <form onSubmit={handleSearch} className="hidden md:flex flex-1 max-w-xl relative group">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search size={16} className="text-gray-400 group-focus-within:text-primary-500 transition-colors" />
              </div>
              <input 
                type="text" 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search books, authors..." 
                className="w-full bg-[#1A202C] text-gray-200 text-sm rounded-md py-2.5 pl-10 pr-4 focus:outline-none focus:ring-1 focus:ring-primary-500 border border-transparent focus:border-primary-500 placeholder-gray-500 transition-all"
              />
            </form>

            {/* Right Actions */}
            <div className="flex items-center gap-4 shrink-0">
              <button onClick={toggleDarkMode} className="text-gray-400 hover:text-white transition-colors">
                {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
              </button>
              
              <Link to="/cart" className="relative text-gray-400 hover:text-white transition-colors">
                <ShoppingCart size={20} />
                {cartCount > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 bg-primary-500 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </Link>

              <button onClick={handleSignIn} className="hidden sm:block px-6 py-2 bg-primary-600 hover:bg-primary-700 text-white text-sm font-medium rounded-md transition-colors shadow-lg shadow-primary-900/20">
                Sign In
              </button>

              {/* Mobile Menu Toggle */}
              <button 
                className="md:hidden text-gray-400 hover:text-white"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              >
                {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Row: Secondary Nav (Desktop) */}
        <div className="hidden md:block border-t border-gray-800 bg-[#0B0F17]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
             <div className="flex items-center gap-8 h-10 overflow-x-auto no-scrollbar">
               {secondaryNav.map((link) => (
                 <Link 
                   key={link.name} 
                   to={link.path}
                   className={`text-xs font-medium whitespace-nowrap transition-colors border-b-2 border-transparent hover:border-primary-500 ${location.pathname + location.search === link.path ? 'text-primary-500 border-primary-500' : 'text-gray-400 hover:text-primary-500'}`}
                 >
                   {link.name}
                 </Link>
               ))}
             </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden fixed top-16 left-0 w-full bg-[#0F131D] z-40 border-b border-gray-800 overflow-hidden"
          >
            <div className="p-4 space-y-4">
               {/* Mobile Search */}
               <form onSubmit={handleSearch} className="relative">
                 <input 
                   type="text" 
                   value={searchQuery}
                   onChange={(e) => setSearchQuery(e.target.value)}
                   placeholder="Search books..." 
                   className="w-full bg-[#1A202C] text-gray-200 text-sm rounded-md py-2.5 px-4 focus:outline-none focus:ring-1 focus:ring-primary-500"
                 />
                 <button type="submit" className="absolute right-3 top-2.5 text-gray-400">
                   <Search size={16} />
                 </button>
               </form>
               <nav className="flex flex-col gap-3">
                 {secondaryNav.map(link => (
                   <Link 
                     key={link.name} 
                     to={link.path}
                     onClick={() => setIsMobileMenuOpen(false)}
                     className="text-sm font-medium text-gray-300 hover:text-white"
                   >
                     {link.name}
                   </Link>
                 ))}
               </nav>
               <div className="pt-4 border-t border-gray-800">
                  <button onClick={() => { handleSignIn(); setIsMobileMenuOpen(false); }} className="w-full py-2.5 bg-primary-600 text-white text-sm font-medium rounded-md">
                    Sign In
                  </button>
               </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="flex-grow pt-28 md:pt-28 pb-16 min-h-screen">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-[#0B0F17] border-t border-gray-800 pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            
            {/* Brand */}
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                 <img 
                    src="https://raw.githubusercontent.com/stackblitz-labs/user-assets/main/twitter/80c2f216-928d-4f16-bd0a-a5585b9b8b39.png" 
                    alt="Bookora Logo" 
                    className="h-12 w-auto object-contain"
                 />
                <span className="font-bold text-xl text-white">Bookora</span>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed">
                Your premium destination for success and business books. Upgrade your knowledge with world-renowned bestsellers.
              </p>
              <div className="flex gap-4">
                 <a href="#" className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center text-white hover:bg-primary-600 transition-colors"><Facebook size={14} /></a>
                 <a href="#" className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center text-white hover:bg-primary-600 transition-colors"><Instagram size={14} /></a>
                 <a href="#" className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center text-white hover:bg-primary-600 transition-colors"><Twitter size={14} /></a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-white font-semibold mb-6">Quick Links</h3>
              <ul className="space-y-3 text-sm text-gray-400">
                <li><Link to="/shop" className="hover:text-primary-500 transition-colors">Shop All Books</Link></li>
                <li><Link to="/shop" className="hover:text-primary-500 transition-colors">Bestsellers</Link></li>
                <li><Link to="/shop" className="hover:text-primary-500 transition-colors">Business & Finance</Link></li>
                <li><Link to="/shop" className="hover:text-primary-500 transition-colors">Personal Development</Link></li>
              </ul>
            </div>

            {/* Customer Service */}
            <div>
              <h3 className="text-white font-semibold mb-6">Customer Service</h3>
              <ul className="space-y-3 text-sm text-gray-400">
                <li><Link to="/contact" className="hover:text-primary-500 transition-colors">Track Your Order</Link></li>
                <li><Link to="/contact" className="hover:text-primary-500 transition-colors">Shipping Policy</Link></li>
                <li><Link to="/contact" className="hover:text-primary-500 transition-colors">Returns & Refunds</Link></li>
                <li><Link to="/contact" className="hover:text-primary-500 transition-colors">FAQs</Link></li>
              </ul>
            </div>

            {/* Contact & Newsletter */}
            <div>
              <h3 className="text-white font-semibold mb-6">Contact Us</h3>
              <ul className="space-y-3 text-sm text-gray-400 mb-8">
                 <li className="flex items-center gap-3"><Mail size={16} /> help.bookora@gmail.com</li>
              </ul>
              
              <h4 className="text-white text-sm font-semibold mb-3">Newsletter</h4>
              <form className="flex gap-2" onSubmit={(e) => { e.preventDefault(); }}>
                <input
                  type="email"
                  placeholder="Your email"
                  className="flex-1 px-3 py-2 text-sm bg-[#1A202C] border border-gray-700 rounded-md text-white focus:outline-none focus:border-primary-500 transition-colors"
                />
                <button type="submit" className="px-4 py-2 bg-primary-600 text-white text-sm font-medium rounded-md hover:bg-primary-700 transition-colors">
                  Join
                </button>
              </form>
            </div>
          </div>

          <div className="pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-500">
            <p>&copy; {new Date().getFullYear()} Bookora. All rights reserved.</p>
            <div className="flex gap-6">
              <span className="cursor-pointer hover:text-white transition-colors">Privacy Policy</span>
              <span className="cursor-pointer hover:text-white transition-colors">Terms of Service</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};