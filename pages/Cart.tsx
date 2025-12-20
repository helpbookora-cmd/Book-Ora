import React from 'react';
import { Link } from 'react-router-dom';
import { Trash2, Plus, Minus, ArrowRight } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const Cart: React.FC = () => {
  const { cart, removeFromCart, updateQuantity, cartTotal } = useStore();

  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    e.currentTarget.src = 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?auto=format&fit=crop&q=80&w=600';
  };

  const SHIPPING_COST = 200;
  const FREE_SHIPPING_THRESHOLD = 2500;

  if (cart.length === 0) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center px-4">
        <h2 className="font-serif text-3xl font-bold text-slate-900 dark:text-white mb-4">Your cart is empty</h2>
        <p className="text-slate-500 mb-8">Looks like you haven't added any books yet.</p>
        <Link
          to="/shop"
          className="px-8 py-3 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-md font-medium hover:opacity-90 transition-opacity"
        >
          Start Shopping
        </Link>
      </div>
    );
  }

  const shipping = cartTotal > FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_COST;
  const tax = cartTotal * 0.05; // 5% tax example
  const finalTotal = cartTotal + shipping + tax;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <h1 className="font-serif text-4xl font-bold text-slate-900 dark:text-white mb-10">Shopping Cart</h1>
      
      <div className="grid lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-6">
          {cart.map((item) => (
            <div key={item.id} className="flex gap-6 p-4 rounded-xl bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 shadow-sm">
              <Link to={`/book/${item.id}`} className="shrink-0 w-24 h-36 bg-slate-200 rounded-md overflow-hidden">
                <img 
                  src={item.image} 
                  alt={item.title} 
                  onError={handleImageError}
                  className="w-full h-full object-cover" 
                />
              </Link>
              
              <div className="flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-start">
                    <h3 className="font-medium text-lg text-slate-900 dark:text-white">
                      <Link to={`/book/${item.id}`}>{item.title}</Link>
                    </h3>
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="text-slate-400 hover:text-red-500 transition-colors"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                  <p className="text-slate-500 text-sm">{item.author}</p>
                </div>
                
                <div className="flex justify-between items-end">
                  <div className="flex items-center gap-3 bg-slate-50 dark:bg-slate-700/50 rounded-lg p-1">
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="p-1 hover:bg-white dark:hover:bg-slate-600 rounded-md transition-colors"
                      disabled={item.quantity <= 1}
                    >
                      <Minus size={16} className={item.quantity <= 1 ? 'text-slate-300' : 'text-slate-600 dark:text-slate-300'} />
                    </button>
                    <span className="text-sm font-medium w-4 text-center dark:text-white">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="p-1 hover:bg-white dark:hover:bg-slate-600 rounded-md transition-colors"
                    >
                      <Plus size={16} className="text-slate-600 dark:text-slate-300" />
                    </button>
                  </div>
                  <p className="font-semibold text-lg text-slate-900 dark:text-white">
                    Rs. {(item.price * item.quantity).toLocaleString()}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="lg:col-span-1">
          <div className="bg-slate-50 dark:bg-slate-800/50 p-6 rounded-xl space-y-6 sticky top-24">
            <h2 className="font-serif text-xl font-bold text-slate-900 dark:text-white">Order Summary</h2>
            
            <div className="space-y-3 text-sm">
              <div className="flex justify-between text-slate-600 dark:text-slate-400">
                <span>Subtotal</span>
                <span>Rs. {cartTotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-slate-600 dark:text-slate-400">
                <span>Shipping</span>
                <span>{shipping === 0 ? 'Free' : `Rs. ${shipping}`}</span>
              </div>
              <div className="flex justify-between text-slate-600 dark:text-slate-400">
                <span>Tax (Est.)</span>
                <span>Rs. {tax.toLocaleString()}</span>
              </div>
            </div>
            
            <div className="pt-4 border-t border-slate-200 dark:border-slate-700">
              <div className="flex justify-between items-center mb-6">
                <span className="font-bold text-lg text-slate-900 dark:text-white">Total</span>
                <span className="font-bold text-2xl text-slate-900 dark:text-white">
                  Rs. {finalTotal.toLocaleString()}
                </span>
              </div>
              
              <Link
                to="/checkout"
                className="w-full py-4 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-md font-medium hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
              >
                Proceed to Checkout <ArrowRight size={18} />
              </Link>
            </div>

            <div className="text-xs text-center text-slate-500">
              <p>Secure Checkout powered by Stripe</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};