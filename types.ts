
export type Theme = 'green' | 'red';
export type ColorScheme = 'light' | 'dark';

export interface Product {
  id: number;
  name: string;
  type: Theme;
  price: number;
  imageUrl: string;
  storeUrl: string;
  description: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export type Page = 'home' | 'shop' | 'about' | 'faq' | 'contact' | 'chatbot' | 'crop-guides' | 'livestock-guides' | 'advanced-methods';