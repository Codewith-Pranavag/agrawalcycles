export interface FilterState {
  categories: string[];
  brands: string[];
  colors: string[];
  sizes: string[];
  minPrice: number;
  maxPrice: number;
  rating: number;
  inStock: boolean;
  onSale: boolean;
}

export interface Facets {
  categories: { slug: string; name: string }[];
  brands: string[];
  colors: { name: string; hex: string }[];
  sizes: string[];
  priceBounds: [number, number];
}

export const SORT_OPTIONS = [
  { value: "relevance", label: "Relevance" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "rating", label: "Top Rated" },
  { value: "newest", label: "Newest First" },
] as const;

export type SortValue = (typeof SORT_OPTIONS)[number]["value"];
