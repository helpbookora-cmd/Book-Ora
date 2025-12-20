import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, Star } from 'lucide-react';
import { Book } from '../types';
import { useStore } from '../context/StoreContext';
import { motion } from 'framer-motion';

interface BookCardProps {
  book: Book;
  priority?: boolean;
}

export const BookCard: React.FC<BookCardProps> = ({ book, priority = false }) => {
  const { toggleWishlist, wishlist } = useStore();
  const isWishlisted = wishlist.includes(book.id);
  const [imgSrc, setImgSrc] = useState(book.image);
  const [isLoaded, setIsLoaded] = useState(false);

  // Calculate discount percentage
  const discount = book.originalPrice 
    ? Math.round(((book.originalPrice - book.price) / book.originalPrice) * 100) 
    : 0;

  return (
    <motion.div
      whileHover={{ y: -5 }}
      className="group relative bg-[#1A202C] rounded-md overflow-hidden border border-transparent hover:border-gray-700 transition-all duration-300 w-full"
    >
      {/* Image Container */}
      <div className="relative aspect-[2/3] w-full bg-gray-800 overflow-hidden">
        {/* Skeleton Loader */}
        {!isLoaded && (
          <div className="absolute inset-0 bg-gray-700 animate-pulse z-10" />
        )}

        <Link to={`/book/${book.id}`}>
            <img
            src={imgSrc}
            alt={book.title}
            onError={() => setImgSrc('https://images.unsplash.com/photo-1543002588-bfa74002ed7e?auto=format&fit=crop&q=80&w=600')}
            onLoad={() => setIsLoaded(true)}
            loading={priority ? "eager" : "lazy"}
            className={`h-full w-full object-cover transition-all duration-500 group-hover:scale-105 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}
            />
        </Link>
        
        {/* Discount Badge */}
        {discount > 0 && (
            <div className="absolute top-0 left-0 z-20">
                <div className="bg-accent-500 text-black text-xs font-bold px-2 py-1 rounded-br-md">
                    -{discount}% Off
                </div>
            </div>
        )}

        {/* Heart Icon */}
        <button
            onClick={(e) => {
              e.preventDefault();
              toggleWishlist(book.id);
            }}
            className="absolute top-2 right-2 z-20 p-1.5 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-sm transition-colors text-white"
        >
            <Heart size={16} fill={isWishlisted ? '#ef4444' : 'none'} className={isWishlisted ? 'text-red-500' : ''} />
        </button>
      </div>

      {/* Content */}
      <div className="p-4 space-y-2">
        <h3 className="text-white font-medium text-base line-clamp-1 group-hover:text-primary-500 transition-colors">
            <Link to={`/book/${book.id}`}>
              {book.title}
            </Link>
        </h3>
        
        <p className="text-gray-400 text-xs">by {book.author}</p>
        
        {/* Description Excerpt - Optional based on design */}
        <p className="text-gray-500 text-xs line-clamp-2 leading-relaxed">
            {book.description}
        </p>

        {/* Rating */}
        <div className="flex items-center gap-1">
            <div className="flex text-accent-500">
                {[...Array(5)].map((_, i) => (
                    <Star key={i} size={12} fill={i < Math.round(book.rating) ? "currentColor" : "none"} className={i < Math.round(book.rating) ? "" : "text-gray-600"} />
                ))}
            </div>
            <span className="text-xs text-gray-500">({book.reviews})</span>
        </div>

        {/* Price */}
        <div className="pt-2 flex items-center gap-2">
          <span className="text-primary-500 font-bold text-lg">Rs. {book.price.toLocaleString()}</span>
          {book.originalPrice && (
            <span className="text-gray-500 text-xs line-through decoration-gray-500">Rs. {book.originalPrice.toLocaleString()}</span>
          )}
        </div>
      </div>
    </motion.div>
  );
};