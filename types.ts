export interface Book {
  id: string;
  title: string;
  author: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviews: number;
  image: string;
  category: string;
  description: string;
  isNew?: boolean;
  isBestSeller?: boolean;
}

export interface CartItem extends Book {
  quantity: number;
}

export interface Notification {
  id: string;
  message: string;
  type: 'success' | 'error' | 'info';
}

export type Category = 'All' | 'Fiction' | 'Non-Fiction' | 'Business' | 'Design' | 'Psychology' | 'Tech';

export type SortOption = 'newest' | 'price-low' | 'price-high' | 'rating';