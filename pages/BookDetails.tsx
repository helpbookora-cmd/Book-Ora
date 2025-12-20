import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Star, ShoppingBag, Heart, Check, ArrowLeft, Share2 } from 'lucide-react';
import { books } from '../data';
import { useStore } from '../context/StoreContext';
import { Book } from '../types';

export const BookDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [book, setBook] = useState<Book | null>(null);
  const { addToCart, toggleWishlist, wishlist } = useStore();
  const [imgSrc, setImgSrc] = useState<string>('');
  const [imageLoaded, setImageLoaded] = useState(false);

  useEffect(() => {
    const found = books.find((b) => b.id === id);
    if (found) {
      setBook(found);
      setImgSrc(found.image);
      window.scrollTo(0, 0);
    }
  }, [id]);

  if (!book) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  }

  const isWishlisted = wishlist.includes(book.id);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <Link to="/shop" className="inline-flex items-center text-sm text-slate-500 hover:text-slate-900 dark:hover:text-white mb-8 transition-colors">
        <ArrowLeft size={16} className="mr-2" /> Back to Shop
      </Link>

      <div className="grid md:grid-cols-2 gap-12 lg:gap-20">
        {/* Image Column */}
        <div className="relative">
          <div className="aspect-[2/3] w-full max-w-md mx-auto overflow-hidden rounded-lg shadow-2xl bg-slate-100 dark:bg-slate-800 relative">
             {!imageLoaded && <div className="absolute inset-0 bg-slate-200 dark:bg-slate-700 animate-pulse z-10" />}
             <img 
               src={imgSrc} 
               alt={book.title} 
               onLoad={() => setImageLoaded(true)}
               onError={() => setImgSrc('https://images.unsplash.com/photo-1543002588-bfa74002ed7e?auto=format&fit=crop&q=80&w=600')}
               className={`w-full h-full object-cover transition-opacity duration-300 ${imageLoaded ? 'opacity-100' : 'opacity-0'}`}
             />
          </div>
          <div className="absolute top-4 right-4 md:right-10 lg:right-20 z-20">
             <button className="p-3 bg-white/80 dark:bg-black/50 backdrop-blur-md rounded-full text-slate-900 dark:text-white hover:scale-110 transition-transform shadow-lg">
                <Share2 size={20} />
             </button>
          </div>
        </div>

        {/* Details Column */}
        <div className="flex flex-col justify-center space-y-8">
          <div>
            <span className="inline-block px-3 py-1 bg-accent-100 dark:bg-accent-900/30 text-accent-700 dark:text-accent-400 text-xs font-bold uppercase tracking-wider rounded-full mb-4">
              {book.category}
            </span>
            <h1 className="font-serif text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-2 leading-tight">
              {book.title}
            </h1>
            <p className="text-xl text-slate-500 dark:text-slate-400 font-medium">by {book.author}</p>
          </div>

          <div className="flex items-center gap-6">
            <div className="flex items-center gap-1">
               {[1, 2, 3, 4, 5].map((s) => (
                 <Star key={s} size={18} className={`${s <= Math.round(book.rating) ? 'text-yellow-400 fill-yellow-400' : 'text-slate-300'}`} />
               ))}
               <span className="ml-2 text-sm text-slate-500">({book.reviews} reviews)</span>
            </div>
            <div className="h-6 w-px bg-slate-200 dark:bg-slate-700"></div>
            <div className="flex items-center gap-2 text-green-600 dark:text-green-400 text-sm font-medium">
               <Check size={16} /> In Stock
            </div>
          </div>

          <div className="flex items-end gap-4">
            <p className="text-4xl font-bold text-slate-900 dark:text-white">Rs. {book.price.toLocaleString()}</p>
            {book.originalPrice && (
              <p className="text-xl text-slate-400 line-through mb-1">Rs. {book.originalPrice.toLocaleString()}</p>
            )}
          </div>

          <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
            {book.description} This stunning edition features a high-quality cover finish and acid-free paper, ensuring it stands the test of time on your shelf.
          </p>

          <div className="flex flex-wrap gap-4 pt-4 border-t border-slate-200 dark:border-slate-800">
            <button
              onClick={() => addToCart(book)}
              className="flex-1 bg-slate-900 dark:bg-white text-white dark:text-slate-900 px-8 py-4 rounded-md font-medium text-lg hover:opacity-90 transition-all flex items-center justify-center gap-2 min-w-[200px]"
            >
              <ShoppingBag size={20} /> Add to Cart
            </button>
            <button
              onClick={() => toggleWishlist(book.id)}
              className={`px-6 py-4 rounded-md border-2 font-medium flex items-center justify-center gap-2 transition-all ${
                isWishlisted
                  ? 'border-red-200 bg-red-50 text-red-500 dark:bg-red-900/20 dark:border-red-800'
                  : 'border-slate-200 dark:border-slate-700 hover:border-slate-900 dark:hover:border-white text-slate-900 dark:text-white'
              }`}
            >
              <Heart size={20} fill={isWishlisted ? 'currentColor' : 'none'} />
            </button>
          </div>
          
          {/* Mock Reviews Preview */}
          <div className="pt-8">
            <h3 className="font-serif text-xl font-bold mb-4 text-slate-900 dark:text-white">Customer Reviews</h3>
            <div className="space-y-4">
               <div className="bg-white dark:bg-slate-800 p-4 rounded-lg border border-slate-100 dark:border-slate-700">
                 <div className="flex items-center justify-between mb-2">
                   <span className="font-medium text-slate-900 dark:text-white">Sarah Jenkins</span>
                   <span className="text-xs text-slate-500">2 days ago</span>
                 </div>
                 <div className="flex mb-2"><Star size={14} className="text-yellow-400 fill-yellow-400" /> <Star size={14} className="text-yellow-400 fill-yellow-400" /> <Star size={14} className="text-yellow-400 fill-yellow-400" /> <Star size={14} className="text-yellow-400 fill-yellow-400" /> <Star size={14} className="text-yellow-400 fill-yellow-400" /></div>
                 <p className="text-sm text-slate-600 dark:text-slate-300">"Absolutely loved this book. The quality of the physical copy is amazing as well."</p>
               </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};