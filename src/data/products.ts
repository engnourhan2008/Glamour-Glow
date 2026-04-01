// Product data for the cosmetics store
export interface Product {
  id: number;
  name: string;
  price: number;
  oldPrice?: number;
  category: string;
  image: string;
  description: string;
  rating: number;
  tag?: string;
}

export const categories = [
  { name: "Hair Care", icon: "💇‍♀️", slug: "hair" },
  { name: "Brushes", icon: "🖌️", slug: "brushes" },
  { name: "Perfumes", icon: "🌸", slug: "perfumes" },
  { name: "Skincare", icon: "✨", slug: "skincare" },
  { name: "Lipstick", icon: "💄", slug: "lipstick" },
];

export const products: Product[] = [
  // Hair Care
  { id: 1, name: "Aloe Vera Shampoo", price: 24.99, oldPrice: 32.99, category: "hair", image: "https://images.unsplash.com/photo-1535585209827-a15fcdbc4c2d?w=400&h=400&fit=crop", description: "Nourishing aloe vera shampoo that gently cleanses and hydrates your hair. Enriched with natural aloe extracts for silky smooth results.", rating: 4.5, tag: "Best Seller" },
  { id: 2, name: "Argan Oil Hair Mask", price: 29.99, category: "hair", image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=400&h=400&fit=crop", description: "Deep conditioning hair mask with pure argan oil. Repairs damaged hair and restores natural shine.", rating: 4.3 },
  { id: 3, name: "Keratin Hair Serum", price: 19.99, oldPrice: 25.99, category: "hair", image: "https://images.unsplash.com/photo-1599751449128-eb7249c3d6b1?w=400&h=400&fit=crop", description: "Lightweight keratin serum that tames frizz and adds brilliant shine without weighing hair down.", rating: 4.7, tag: "New" },

  // Brushes
  { id: 4, name: "Foundation Brush Set", price: 34.99, category: "brushes", image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400&h=400&fit=crop", description: "Professional-grade foundation brush set with ultra-soft synthetic bristles for flawless application.", rating: 4.8, tag: "Popular" },
  { id: 5, name: "Eye Shadow Brush Kit", price: 22.99, oldPrice: 29.99, category: "brushes", image: "https://images.unsplash.com/photo-1583241800698-e8ab01d85b24?w=400&h=400&fit=crop", description: "Complete eye shadow brush kit with 8 essential brushes for blending, defining, and highlighting.", rating: 4.6 },
  { id: 6, name: "Blush Contour Brush", price: 15.99, category: "brushes", image: "https://images.unsplash.com/photo-1567721913486-6585f069b332?w=400&h=400&fit=crop", description: "Angled contour brush perfect for precise blush and bronzer application.", rating: 4.4 },

  // Perfumes
  { id: 7, name: "Rose Garden Eau de Parfum", price: 79.99, oldPrice: 99.99, category: "perfumes", image: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=400&h=400&fit=crop", description: "A luxurious floral fragrance with notes of Bulgarian rose, jasmine, and soft musk. Long-lasting elegance.", rating: 4.9, tag: "Best Seller" },
  { id: 8, name: "Vanilla Dreams Perfume", price: 59.99, category: "perfumes", image: "https://images.unsplash.com/photo-1588405748880-12d1d2a59f75?w=400&h=400&fit=crop", description: "Warm and inviting vanilla perfume with hints of caramel and sandalwood.", rating: 4.5 },
  { id: 9, name: "Fresh Citrus Mist", price: 39.99, category: "perfumes", image: "https://images.unsplash.com/photo-1594035910387-fea081de09f6?w=400&h=400&fit=crop", description: "Light and refreshing citrus body mist perfect for everyday wear.", rating: 4.2, tag: "New" },

  // Skincare
  { id: 10, name: "Vitamin C Face Serum", price: 44.99, oldPrice: 54.99, category: "skincare", image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=400&h=400&fit=crop", description: "Brightening Vitamin C serum that reduces dark spots and evens skin tone. With hyaluronic acid for deep hydration.", rating: 4.8, tag: "Best Seller" },
  { id: 11, name: "Aloe Vera Moisturizer", price: 32.99, category: "skincare", image: "https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?w=400&h=400&fit=crop", description: "Soothing aloe vera moisturizer for all skin types. Lightweight, non-greasy formula.", rating: 4.6 },
  { id: 12, name: "Anti-Aging Night Cream", price: 54.99, oldPrice: 69.99, category: "skincare", image: "https://images.unsplash.com/photo-1570194065650-d99fb4b38b17?w=400&h=400&fit=crop", description: "Advanced anti-aging night cream with retinol and peptides. Wake up to younger-looking skin.", rating: 4.7, tag: "Popular" },

  // Lipstick
  { id: 13, name: "Matte Velvet Lipstick", price: 18.99, category: "lipstick", image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=400&h=400&fit=crop", description: "Long-wearing matte lipstick with a velvety finish. Highly pigmented and comfortable to wear all day.", rating: 4.5, tag: "Popular" },
  { id: 14, name: "Glossy Lip Balm Set", price: 14.99, oldPrice: 19.99, category: "lipstick", image: "https://images.unsplash.com/photo-1631214540553-ff044a3ff1d4?w=400&h=400&fit=crop", description: "Set of 4 glossy lip balms in nude, pink, berry, and coral shades. Moisturizing and buildable.", rating: 4.3 },
  { id: 15, name: "Liquid Lip Color", price: 21.99, category: "lipstick", image: "https://images.unsplash.com/photo-1583241801310-27aa8a5c1869?w=400&h=400&fit=crop", description: "Intense liquid lip color that dries to a smooth, transfer-proof finish.", rating: 4.6, tag: "New" },
];
