export type Subcategory = {
  slug: string;
  name: string;
  emoji: string;
};

export type Category = {
  slug: string;
  name: string;
  emoji: string;
  tagline: string;
  gradient: [string, string];
  subcategories: Subcategory[];
};

export type Product = {
  id: string;
  name: string;
  slug: string;
  brand: string;
  category: string; // category slug
  subcategory: string; // subcategory slug
  price: number;
  oldPrice?: number;
  rating: number; // 0 - 5
  reviews: number;
  emoji: string;
  gradient: [string, string];
  image: string;
  images: string[];
  description: string;
  features: string[];
  colors?: string[];
  sizes: string[];
  stock: number;
  badge?: "Bestseller" | "New" | "Deal" | "Limited" | "Trending";
  prime?: boolean;
};
