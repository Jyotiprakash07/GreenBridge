export type EcoAttribute = 'sustainably-sourced' | 'recycled-content' | 'biodegradable';

export type ProductCategory = 'personal-care' | 'home-goods' | 'accessories';

export interface Review {
  id: number;
  author: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  images: string[];
  reviews: Review[];
  ecoAttributes: EcoAttribute[];
  category: ProductCategory;
}

export interface CartItem {
  product: Product;
  quantity: number;
}
