export type Badge =
  | { type: "new" }
  | { type: "oos" }
  | { type: "pack" }
  | { type: "discount"; value: number };

export interface ColorOption {
  name: string;
  hex: string;
}

export interface Spec {
  label: string;
  value: string;
}

export interface Product {
  id: number;
  slug: string;
  name: string;
  brand: string;
  categorySlug: string;
  category: string;
  price: number;
  oldPrice?: number;
  rating: number; // 0..5 (halves allowed)
  reviewCount: number;
  image: string;
  images: string[];
  badge?: Badge;
  dealDays?: number;
  description: string;
  features: string[];
  specs: Spec[];
  sizes?: string[];
  colors?: ColorOption[];
  wheelSize?: string;
  stock: number;
  sku: string;
  tags: string[];
  isNew?: boolean;
  isFeatured?: boolean;
  isBestSeller?: boolean;
  onSale?: boolean;
}

export interface Category {
  slug: string;
  name: string;
  description: string;
  image: string;
  count: number;
  featured?: boolean;
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  content: string[];
  image: string;
  category: string;
  author: string;
  authorAvatar: string;
  date: string;
  readTime: string;
  tags: string[];
}

export interface Review {
  id: number;
  name: string;
  avatar: string;
  rating: number;
  date: string;
  title: string;
  body: string;
  verified: boolean;
}

export interface FaqItem {
  question: string;
  answer: string;
  category: string;
}
