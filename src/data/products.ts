export type Product = {
  id: number;
  title: string;
  category: string;
  price: number;
  oldPrice?: number;
  rating: number;
  reviews: number;
  image: string;
  badge?: string;
};

export const products: Product[] = [
  {
    id: 1,
    title: "Wireless Headphones",
    category: "Electronics",
    price: 2450000,
    oldPrice: 3200000,
    rating: 4.8,
    reviews: 124,
    image: "🎧",
    badge: "Sale"
  },
  {
    id: 2,
    title: "Smart Watch",
    category: "Accessories",
    price: 3850000,
    rating: 4.9,
    reviews: 86,
    image: "⌚"
  },
  {
    id: 3,
    title: "Modern Backpack",
    category: "Fashion",
    price: 1750000,
    oldPrice: 2100000,
    rating: 4.6,
    reviews: 58,
    image: "🎒",
    badge: "New"
  },
  {
    id: 4,
    title: "Minimal Desk Lamp",
    category: "Home",
    price: 980000,
    rating: 4.7,
    reviews: 42,
    image: "💡"
  }
];