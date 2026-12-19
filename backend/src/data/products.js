// In-memory product store. Replace with a database later; the routes only use this module.
export const products = [
  { id: 1, name: "Sony WH-1000XM5", category: "Electronics", price: 42999, oldPrice: 49999, stock: 12, rating: 4.9, tag: "Bestseller", image: "https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=700" },
  { id: 2, name: "Minimalist Skincare Set", category: "Beauty", price: 2499, oldPrice: 2999, stock: 25, rating: 4.8, tag: "Popular", image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=700" },
  { id: 3, name: "Classic Everyday Watch", category: "Fashion", price: 5499, oldPrice: 6999, stock: 8, rating: 4.7, tag: "Limited", image: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=700" },
  { id: 4, name: "Premium Coffee Maker", category: "Home", price: 8999, oldPrice: 10999, stock: 0, rating: 4.6, tag: "Sold out", image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=700" },
  { id: 5, name: "Urban Backpack", category: "Fashion", price: 3299, oldPrice: 3999, stock: 18, rating: 4.8, tag: "New", image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=700" },
  { id: 6, name: "Wireless Earbuds", category: "Electronics", price: 3999, oldPrice: 4999, stock: 30, rating: 4.5, tag: "Popular", image: "https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?w=700" },
  { id: 7, name: "Ceramic Coffee Mug", category: "Home", price: 799, oldPrice: 999, stock: 40, rating: 4.7, tag: "New", image: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=700" },
  { id: 8, name: "Daily Skincare Serum", category: "Beauty", price: 1599, oldPrice: 1999, stock: 15, rating: 4.9, tag: "Bestseller", image: "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?w=700" },
];

export const orders = new Map();
