import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronLeft, ChevronRight, Star, Award, Truck, CreditCard, TrendingUp, User, Brain, Rocket, Percent, Clock } from 'lucide-react';
import { books } from '../data';
import { BookCard } from '../components/BookCard';
import { motion } from 'framer-motion';

const SectionHeader: React.FC<{ title: string; subtitle: string }> = ({ title, subtitle }) => (
    <div className="mb-8">
        <h2 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white mb-2">{title}</h2>
        <p className="text-slate-500 dark:text-gray-400 text-sm">{subtitle}</p>
    </div>
);

const CategoryCard: React.FC<{ name: string; icon: React.ReactNode; color: string }> = ({ name, icon, color }) => (
    <Link to={`/shop?category=${name}`} className="flex flex-col items-center justify-center p-6 bg-white dark:bg-[#1A202C] rounded-lg hover:bg-gray-50 dark:hover:bg-[#252b3b] transition-colors group cursor-pointer border border-slate-200 dark:border-transparent hover:border-slate-300 dark:hover:border-gray-700 h-40 w-full shadow-lg">
        <div className={`p-3 rounded-xl mb-4 text-white transition-transform group-hover:scale-110 ${color}`}>
            {icon}
        </div>
        <span className="text-slate-900 dark:text-white font-medium text-sm text-center">{name}</span>
    </Link>
);

export const Home: React.FC = () => {
  const bestsellers = books.filter((b) => b.isBestSeller);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const scrollAmount = 300;
      scrollContainerRef.current.scrollBy({
        left: direction === 'right' ? scrollAmount : -scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="space-y-24 pb-20">
      {/* Hero Section */}
      <section className="relative bg-gray-50 dark:bg-[#0F131D] overflow-hidden min-h-[600px] flex items-center transition-colors duration-300">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
             <div className="absolute inset-0 bg-gradient-to-r from-gray-50 via-gray-50/90 to-gray-50/40 dark:from-[#0F131D] dark:via-[#0F131D]/90 dark:to-[#0F131D]/40 z-10 transition-colors duration-300"></div>
             <img src="https://images.unsplash.com/photo-1507842217121-9e93a554a6be?ixlib=rb-1.2.1&auto=format&fit=crop&w=2000&q=80" alt="Library" className="w-full h-full object-cover" />
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 w-full pt-12 md:pt-0">
          <div className="max-w-3xl">
            
            {/* SUPER SALE BANNER */}
            <motion.div 
               initial={{ opacity: 0, y: -20 }}
               animate={{ opacity: 1, y: 0 }}
               className="mb-8 relative"
            >
               <div className="relative overflow-hidden rounded-xl bg-gradient-to-r from-blue-900 to-blue-800 border-2 border-blue-400/30 shadow-[0_0_30px_rgba(37,99,235,0.3)] group cursor-pointer">
                  {/* Decorative Background Elements */}
                  <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/20 rounded-full blur-3xl -mr-16 -mt-16"></div>
                  <div className="absolute bottom-0 left-0 w-40 h-40 bg-purple-500/20 rounded-full blur-3xl -ml-10 -mb-10"></div>
                  <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>

                  <div className="relative z-10 flex flex-col md:flex-row items-stretch">
                      
                      {/* Left: Sale Text */}
                      <div className="p-6 flex-1 flex flex-col justify-center relative">
                          <div className="absolute top-2 left-4 text-[10px] md:text-xs font-bold text-blue-200 tracking-[0.2em] uppercase opacity-70">
                              End of Season
                          </div>
                          
                          <div className="transform -rotate-1 origin-bottom-left mt-2">
                              <h3 className="text-3xl md:text-5xl font-black italic text-transparent bg-clip-text bg-gradient-to-br from-white to-gray-300 drop-shadow-md leading-[0.9]">
                                  SUPER SALE
                              </h3>
                              <div className="flex items-center gap-2 mt-1">
                                  <span className="bg-red-600 text-white text-xs md:text-sm font-bold px-2 py-0.5 transform -skew-x-12 inline-block">
                                    <span className="block skew-x-12">BOOK BUNDLE</span>
                                  </span>
                                  <span className="text-yellow-400 font-black italic text-lg md:text-2xl tracking-tighter drop-shadow-sm">
                                    5 IN 1 PACK
                                  </span>
                              </div>
                          </div>
                      </div>

                      {/* Middle: Ribbon */}
                      <div className="relative md:-ml-8 bg-red-600 flex items-center justify-center py-2 md:py-0 md:px-8 transform md:-skew-x-12 border-y-2 md:border-y-0 md:border-x-2 border-white/10 shadow-lg z-20">
                          <div className="flex md:flex-col items-center gap-2 md:gap-0 transform md:skew-x-12">
                              <Clock size={20} className="text-white animate-pulse hidden md:block" />
                              <span className="text-white font-bold text-sm md:text-center leading-tight">
                                  LIMITED<br className="hidden md:block"/>TIME OFFER
                              </span>
                          </div>
                      </div>

                      {/* Right: Discount & CTA */}
                      <div className="p-4 md:p-6 bg-blue-950/50 flex flex-row md:flex-col items-center justify-between md:justify-center gap-2 backdrop-blur-sm">
                          <div className="flex flex-col items-end md:items-center leading-none">
                              <span className="text-yellow-400 font-black text-3xl md:text-4xl drop-shadow-[0_2px_0_rgba(0,0,0,0.5)]">
                                  50%
                              </span>
                              <span className="text-blue-200 font-bold text-xs uppercase tracking-wider">Discount</span>
                          </div>
                          
                          <Link to="/shop" className="group/btn relative overflow-hidden bg-white text-blue-900 text-xs md:text-sm font-black italic py-2 px-4 rounded shadow-lg transition-transform active:scale-95 flex items-center gap-1">
                              ORDER HERE <ArrowRight size={14} className="group-hover/btn:translate-x-1 transition-transform" />
                          </Link>
                      </div>
                  </div>
               </div>
            </motion.div>

            {/* Headline */}
            <motion.h1 
               initial={{ opacity: 0, y: 20 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ delay: 0.1 }}
               className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 dark:text-white leading-tight mb-6"
            >
               Premium Success & Business Books <span className="text-accent-500">For Growth Minded People</span>
            </motion.h1>

            {/* Subhead */}
            <motion.p 
               initial={{ opacity: 0, y: 20 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ delay: 0.2 }}
               className="text-lg text-slate-600 dark:text-gray-300 mb-10 leading-relaxed"
            >
               Discover bestselling titles that transform your mindset, improve your financial IQ, and unlock lifetime success. Curated collection of world-renowned business and personal development books.
            </motion.p>

            {/* CTAs */}
            <motion.div 
               initial={{ opacity: 0, y: 20 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ delay: 0.3 }}
               className="flex flex-wrap gap-4"
            >
               <Link to="/shop" className="px-8 py-3.5 bg-primary-600 hover:bg-primary-700 text-white font-medium rounded-md transition-all hover:translate-x-1 flex items-center gap-2 shadow-lg shadow-primary-900/40">
                  Shop Now <ArrowRight size={18} />
               </Link>
               <Link to="/shop" className="px-8 py-3.5 bg-white/50 hover:bg-white/80 dark:bg-white/5 dark:hover:bg-white/10 text-slate-900 dark:text-white font-medium rounded-md border border-slate-300 dark:border-white/10 transition-colors backdrop-blur-sm">
                  Browse Categories
               </Link>
            </motion.div>
            
            {/* Features Featurettes */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="mt-16 flex flex-wrap gap-8 md:gap-12"
            >
               <div className="flex items-center gap-3">
                  <div className="p-2 bg-yellow-500/10 rounded-lg text-yellow-500 border border-yellow-500/20"><Star size={20} fill="currentColor" /></div>
                  <div>
                    <h4 className="text-slate-900 dark:text-white text-sm font-bold">Excellent Rating</h4>
                    <p className="text-slate-500 dark:text-gray-400 text-xs">Based on reviews</p>
                  </div>
               </div>
               <div className="flex items-center gap-3">
                  <div className="p-2 bg-blue-500/10 rounded-lg text-blue-500 border border-blue-500/20"><Truck size={20} /></div>
                  <div>
                    <h4 className="text-slate-900 dark:text-white text-sm font-bold">Fast Delivery</h4>
                    <p className="text-slate-500 dark:text-gray-400 text-xs">2-4 days nationwide</p>
                  </div>
               </div>
               <div className="flex items-center gap-3">
                  <div className="p-2 bg-green-500/10 rounded-lg text-green-500 border border-green-500/20"><CreditCard size={20} /></div>
                  <div>
                    <h4 className="text-slate-900 dark:text-white text-sm font-bold">Easy Payment</h4>
                    <p className="text-slate-500 dark:text-gray-400 text-xs">COD & EasyPaisa</p>
                  </div>
               </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
           <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-3">Browse by Category</h2>
           <p className="text-slate-500 dark:text-gray-400">Explore our curated collection of books across different genres to find your next great read</p>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
           <CategoryCard name="Business & Finance" icon={<TrendingUp size={24} />} color="bg-blue-600" />
           <CategoryCard name="Personal Development" icon={<User size={24} />} color="bg-purple-600" />
           <CategoryCard name="Mindset & Success" icon={<Brain size={24} />} color="bg-teal-600" />
           <CategoryCard name="Entrepreneurship" icon={<Rocket size={24} />} color="bg-orange-600" />
           <CategoryCard name="Worldwide Bestsellers" icon={<Award size={24} />} color="bg-pink-600" />
        </div>
      </section>

      {/* Bestselling Books (Horizontal Scroll) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
         <div className="flex justify-between items-end mb-8">
             <SectionHeader title="Bestselling Books" subtitle="Handpicked titles loved by readers worldwide" />
             <div className="flex gap-2 mb-8">
                 <button onClick={() => scroll('left')} className="p-2 rounded-full border border-gray-700 text-gray-400 hover:text-white hover:border-gray-500 hover:bg-gray-800 transition-colors"><ChevronLeft size={20} /></button>
                 <button onClick={() => scroll('right')} className="p-2 rounded-full border border-gray-700 text-gray-400 hover:text-white hover:border-gray-500 hover:bg-gray-800 transition-colors"><ChevronRight size={20} /></button>
             </div>
         </div>
         
         <div 
            ref={scrollContainerRef}
            className="flex gap-6 overflow-x-auto pb-6 scrollbar-hide snap-x"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
         >
             {bestsellers.map(book => (
                 <div key={book.id} className="min-w-[280px] w-[280px] snap-start">
                    <BookCard book={book} priority={true} />
                 </div>
             ))}
         </div>
      </section>

      {/* Explore Collection (Grid) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
         <div className="flex justify-between items-end mb-8">
             <SectionHeader title="Explore Our Collection" subtitle="Browse through our complete selection of premium books" />
             <div className="hidden sm:block">
                 <Link to="/shop" className="text-primary-500 hover:text-primary-400 text-sm font-medium flex items-center gap-1">View All <ArrowRight size={16} /></Link>
             </div>
         </div>
         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
             {books.slice(0, 8).map((book, index) => (
                 <BookCard key={book.id + 'exp'} book={book} priority={index < 4} />
             ))}
         </div>
      </section>
      
      {/* Readers Also Bought */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
         <div className="flex justify-between items-end mb-8">
             <SectionHeader title="Readers Also Bought" subtitle="Popular picks based on customer favorites" />
         </div>
         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
             {books.slice(4, 8).length > 0 ? books.slice(4, 8).map(book => (
                 <BookCard key={book.id + 'rec'} book={book} />
             )) : books.slice(0, 4).map(book => (
                 <BookCard key={book.id + 'rec_fallback'} book={book} />
             ))}
         </div>
      </section>
    </div>
  );
};