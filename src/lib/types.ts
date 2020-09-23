export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: Category;
  rating: number;
  reviewCount: number;
  inStock: boolean;
  tags: string[];
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export type Category =
  | "electronics"
  | "clothing"
  | "accessories"
  | "home"
  | "sports";

export interface CategoryInfo {
  slug: Category;
  label: string;
  icon: string;
}

export const CATEGORIES: CategoryInfo[] = [
  { slug: "electronics", label: "Electronics", icon: "💻" },
  { slug: "clothing", label: "Clothing", icon: "👕" },
  { slug: "accessories", label: "Accessories", icon: "⌚" },
  { slug: "home", label: "Home & Living", icon: "🏠" },
  { slug: "sports", label: "Sports", icon: "⚽" },
];
