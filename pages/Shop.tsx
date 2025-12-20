import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Filter, SlidersHorizontal, X } from 'lucide-react';
import { books } from '../data';
import { BookCard } from '../components/BookCard';
import { Category, Book } from '../types';

const categories: Category[] = ['All', 'Fiction', 'Non-Fiction', 'Business', 'Design', 'Psychology', 'Tech'];

export const Shop: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [selectedCategory, setSelectedCategory] = useState<Category>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [priceRange, setPriceRange] = useState(10000); // Higher max price for Rupee
  const [filteredBooks, setFilteredBooks] = useState<Book[]>(books);
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    // Sync state with URL params on load/change
    const categoryParam = searchParams.get('category');
    if (categoryParam && categories.includes(categoryParam as Category)) {
      setSelectedCategory(categoryParam as Category);
    } else {
        setSelectedCategory('All');
    }

    const searchParam = searchParams.get('search');
    if (searchParam) {
        setSearchQuery(searchParam);
    } else {
        setSearchQuery('');
    }
  }, [searchParams]);

  useEffect(() => {
    let result = books;

    // Filter by Category
    if (selectedCategory !== 'All') {
      result = result.filter((book) => book.category === selectedCategory);
    }

    // Filter by Search
    if (searchQuery) {
      result = result.filter(
        (book) =>
          book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          book.author.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Filter by Price
    result = result.filter((book) => book.price <= priceRange);

    setFilteredBooks(result);
  }, [selectedCategory, searchQuery, priceRange]);

  const handleCategoryChange = (cat: Category) => {
    setSelectedCategory(cat);
    const newParams = new URLSearchParams(searchParams);
    if (cat === 'All') {
      newParams.delete('category');
    } else {
      newParams.set('category', cat);
    }
    setSearchParams(newParams);
  };

  const clearFilters = () => {
      setSearchParams({});
      setPriceRange(10000);
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex flex-col md:flex-row justify-between items-end mb-8 gap-4">
        <div>
           <h1 className="font-serif text-4xl font-bold text-slate-900 dark:text-white mb-2">Shop All Books</h1>
           <p className="text-slate-500">Showing {filteredBooks.length} results</p>
           {searchQuery && (
               <div className="flex items-center gap-2 mt-2">
                   <span className="text-sm text-gray-400">Search results for: "{searchQuery}"</span>
                   <button onClick={() => { setSearchParams({}); }} className="text-red-500 hover:text-red-400"><X size={14} /></button>
               </div>
           )}
        </div>
        
        <div className="flex items-center gap-4 w-full md:w-auto">
          <button 
            onClick={() => setShowFilters(!showFilters)}
            className="md:hidden w-full flex items-center justify-center gap-2 p-3 border border-slate-200 dark:border-slate-700 rounded-md bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
          >
            <SlidersHorizontal size={20} /> Filters
          </button>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-10">
        {/* Sidebar Filters */}
        <aside className={`md:w-64 space-y-8 ${showFilters ? 'block' : 'hidden md:block'}`}>
          <div>
            <h3 className="font-serif font-semibold text-lg text-slate-900 dark:text-white mb-4 flex items-center gap-2">
              <Filter size={18} /> Categories
            </h3>
            <ul className="space-y-2">
              {categories.map((cat) => (
                <li key={cat}>
                  <button
                    onClick={() => handleCategoryChange(cat)}
                    className={`text-sm w-full text-left py-2 px-3 rounded-md transition-colors ${
                      selectedCategory === cat
                        ? 'bg-primary-600 text-white shadow-md'
                        : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    {cat}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="flex justify-between mb-2">
               <h3 className="font-serif font-semibold text-lg text-slate-900 dark:text-white">Max Price</h3>
               <span className="text-sm text-primary-500 font-bold">Rs. {priceRange}</span>
            </div>
            <input
              type="range"
              min="0"
              max="5000"
              step="100"
              value={priceRange}
              onChange={(e) => setPriceRange(Number(e.target.value))}
              className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-primary-600"
            />
            <div className="flex justify-between text-xs text-slate-500 mt-2">
              <span>Rs. 0</span>
              <span>Rs. 5000+</span>
            </div>
          </div>
        </aside>

        {/* Product Grid */}
        <div className="flex-1">
          {filteredBooks.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredBooks.map((book, index) => (
                <BookCard key={book.id} book={book} priority={index < 6} />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-20 text-center bg-[#1A202C] rounded-lg border border-dashed border-gray-700">
              <p className="text-xl text-slate-400 mb-4">No books found matching your criteria.</p>
              <button 
                onClick={clearFilters} 
                className="text-primary-500 hover:text-primary-400 font-medium hover:underline"
              >
                Clear all filters
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};