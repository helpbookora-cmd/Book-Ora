import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle, Info, AlertCircle, ShoppingBag, Star, Heart } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { Link } from 'react-router-dom';

// --- PLUGIN: Toast Notifications ---
export const ToastSystem: React.FC = () => {
  const { notifications, removeNotification } = useStore();

  return (
    <div className="fixed bottom-6 right-6 z-[60] flex flex-col gap-3 pointer-events-none">
      <AnimatePresence>
        {notifications.map((notification) => (
          <motion.div
            key={notification.id}
            initial={{ opacity: 0, x: 50, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 50, scale: 0.9 }}
            layout
            className="pointer-events-auto min-w-[320px] bg-white dark:bg-slate-800 border-l-4 border-accent-500 shadow-2xl rounded-r-lg p-4 flex items-center gap-3 backdrop-blur-sm"
          >
            {notification.type === 'success' && <CheckCircle className="text-green-500" size={20} />}
            {notification.type === 'info' && <Info className="text-blue-500" size={20} />}
            {notification.type === 'error' && <AlertCircle className="text-red-500" size={20} />}
            
            <p className="flex-1 text-sm font-medium text-slate-800 dark:text-slate-200">
              {notification.message}
            </p>
            <button 
              onClick={() => removeNotification(notification.id)}
              className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
            >
              <X size={16} />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};

// --- PLUGIN: Quick View Modal ---
export const QuickViewModal: React.FC = () => {
  const { quickViewBook, setQuickViewBook, addToCart, toggleWishlist, wishlist } = useStore();

  if (!quickViewBook) return null;

  const isWishlisted = wishlist.includes(quickViewBook.id);

  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    e.currentTarget.src = 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?auto=format&fit=crop&q=80&w=600';
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[70] flex items-center justify-center px-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setQuickViewBook(null)}
          className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        />
        
        {/* Modal */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-4xl bg-white dark:bg-slate-900 rounded-2xl shadow-2xl overflow-hidden flex flex-col md:flex-row"
        >
          <button
            onClick={() => setQuickViewBook(null)}
            className="absolute top-4 right-4 z-10 p-2 bg-white/50 dark:bg-black/50 rounded-full hover:bg-white dark:hover:bg-black transition-colors"
          >
            <X size={20} />
          </button>

          {/* Image */}
          <div className="md:w-1/2 h-64 md:h-auto relative bg-slate-100 dark:bg-slate-800">
            <img 
              src={quickViewBook.image} 
              alt={quickViewBook.title}
              onError={handleImageError} 
              className="w-full h-full object-cover"
            />
          </div>

          {/* Content */}
          <div className="md:w-1/2 p-8 md:p-10 flex flex-col justify-center">
             <div className="mb-6">
                <span className="text-accent-600 dark:text-accent-400 text-xs font-bold uppercase tracking-wider">
                  {quickViewBook.category}
                </span>
                <h2 className="font-serif text-3xl font-bold text-slate-900 dark:text-white mt-2 mb-2">
                  {quickViewBook.title}
                </h2>
                <p className="text-slate-500 dark:text-slate-400 font-medium">{quickViewBook.author}</p>
             </div>

             <div className="flex items-center gap-4 mb-6">
               <span className="text-2xl font-bold text-slate-900 dark:text-white">
                 Rs. {quickViewBook.price.toLocaleString()}
               </span>
               {quickViewBook.originalPrice && (
                 <span className="text-sm text-slate-400 line-through">
                   Rs. {quickViewBook.originalPrice.toLocaleString()}
                 </span>
               )}
               <div className="flex items-center gap-1 ml-auto">
                 <Star size={16} className="text-yellow-400 fill-yellow-400" />
                 <span className="text-sm font-medium text-slate-600 dark:text-slate-300">{quickViewBook.rating}</span>
               </div>
             </div>

             <p className="text-slate-600 dark:text-slate-300 mb-8 line-clamp-3 leading-relaxed">
               {quickViewBook.description}
             </p>

             <div className="flex gap-3 mt-auto">
               <button
                 onClick={() => {
                   addToCart(quickViewBook);
                   setQuickViewBook(null);
                 }}
                 className="flex-1 bg-slate-900 dark:bg-white text-white dark:text-slate-900 py-3 rounded-lg font-medium hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
               >
                 <ShoppingBag size={18} /> Add to Cart
               </button>
               <button
                 onClick={() => toggleWishlist(quickViewBook.id)}
                 className={`p-3 rounded-lg border-2 transition-colors ${
                    isWishlisted 
                    ? 'border-red-200 bg-red-50 text-red-500 dark:border-red-900 dark:bg-red-900/20' 
                    : 'border-slate-200 dark:border-slate-700 text-slate-400 hover:border-slate-900 dark:hover:border-white hover:text-slate-900 dark:hover:text-white'
                 }`}
               >
                 <Heart size={20} fill={isWishlisted ? 'currentColor' : 'none'} />
               </button>
             </div>
             
             <Link 
                to={`/book/${quickViewBook.id}`}
                onClick={() => setQuickViewBook(null)}
                className="mt-4 text-center text-sm text-accent-600 hover:text-accent-700 dark:text-accent-400 underline"
             >
               View Full Details
             </Link>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export const PluginsRoot: React.FC = () => (
  <>
    <ToastSystem />
    <QuickViewModal />
  </>
);