/**
 * Mock product data — 30 products spanning 6 categories.
 * Used for client-side filtering. ProductDetails still fetches from real API.
 * Images use the correct dummyjson.com API endpoint format.
 */
export const CATEGORIES = ["All", "Electronics", "Clothing", "Groceries", "Beauty", "Sports", "Furniture"];

export const mockProducts = [
  // Electronics
  { id: 1,  title: "iPhone 15 Pro",          price: 999,  category: "Electronics", thumbnail: "https://cdn.dummyjson.com/product-images/1/thumbnail.jpg",  rating: 4.9, description: "Apple's flagship smartphone with titanium design and A17 Pro chip." },
  { id: 2,  title: "Samsung Galaxy S23",      price: 799,  category: "Electronics", thumbnail: "https://cdn.dummyjson.com/product-images/2/thumbnail.jpg",  rating: 4.7, description: "Next-gen Android experience with 200MP camera." },
  { id: 3,  title: "MacBook Pro 14",          price: 1999, category: "Electronics", thumbnail: "https://cdn.dummyjson.com/product-images/6/thumbnail.png",  rating: 4.8, description: "M3 Pro chip. Up to 22 hours of battery life." },
  { id: 4,  title: "Sony WH-1000XM5",         price: 349,  category: "Electronics", thumbnail: "https://cdn.dummyjson.com/product-images/13/thumbnail.jpg", rating: 4.8, description: "Industry-leading noise canceling headphones." },
  { id: 5,  title: "Dell XPS 15",             price: 1799, category: "Electronics", thumbnail: "https://cdn.dummyjson.com/product-images/7/thumbnail.jpg",  rating: 4.6, description: "Premium laptop with OLED display and Intel Core i9." },
  { id: 6,  title: "Apple Watch Ultra 2",     price: 799,  category: "Electronics", thumbnail: "https://cdn.dummyjson.com/product-images/45/thumbnail.webp",rating: 4.7, description: "Most rugged and capable Apple Watch ever." },

  // Clothing
  { id: 7,  title: "Casual Linen Shirt",      price: 45,   category: "Clothing",    thumbnail: "https://cdn.dummyjson.com/product-images/53/thumbnail.jpg", rating: 4.2, description: "Breathable linen fabric, perfect for summer." },
  { id: 8,  title: "Classic Leather Jacket",  price: 220,  category: "Clothing",    thumbnail: "https://cdn.dummyjson.com/product-images/57/thumbnail.jpg", rating: 4.5, description: "Genuine leather biker jacket — timeless style." },
  { id: 9,  title: "Slim Fit Jeans",          price: 89,   category: "Clothing",    thumbnail: "https://cdn.dummyjson.com/product-images/61/thumbnail.jpg", rating: 4.4, description: "Modern slim fit with stretch fabric for comfort." },
  { id: 10, title: "Running Sneakers",         price: 125,  category: "Clothing",    thumbnail: "https://cdn.dummyjson.com/product-images/66/thumbnail.jpg", rating: 4.3, description: "Lightweight performance running shoes." },
  { id: 11, title: "Woolen Winter Coat",       price: 199,  category: "Clothing",    thumbnail: "https://cdn.dummyjson.com/product-images/57/thumbnail.jpg", rating: 4.6, description: "Premium wool blend coat for cold winters." },

  // Groceries
  { id: 12, title: "Organic Honey 500g",       price: 12,   category: "Groceries",   thumbnail: "https://cdn.dummyjson.com/product-images/21/thumbnail.jpg", rating: 4.8, description: "100% pure raw organic wildflower honey." },
  { id: 13, title: "Green Tea Pack",           price: 8,    category: "Groceries",   thumbnail: "https://cdn.dummyjson.com/product-images/22/thumbnail.jpg", rating: 4.5, description: "Premium Japanese green tea, 50 bags." },
  { id: 14, title: "Extra Virgin Olive Oil",   price: 18,   category: "Groceries",   thumbnail: "https://cdn.dummyjson.com/product-images/24/thumbnail.jpg", rating: 4.7, description: "Cold-pressed extra virgin olive oil from Italy." },
  { id: 15, title: "Mixed Nuts 1kg",           price: 25,   category: "Groceries",   thumbnail: "https://cdn.dummyjson.com/product-images/25/thumbnail.jpg", rating: 4.6, description: "Premium assorted cashews, almonds, walnuts." },
  { id: 16, title: "Protein Granola Bars",     price: 15,   category: "Groceries",   thumbnail: "https://cdn.dummyjson.com/product-images/26/thumbnail.jpg", rating: 4.4, description: "High protein oat-based granola bars, 12-pack." },

  // Beauty
  { id: 17, title: "Vitamin C Serum",          price: 39,   category: "Beauty",      thumbnail: "https://cdn.dummyjson.com/product-images/37/thumbnail.jpg", rating: 4.7, description: "Brightening 20% Vitamin C face serum." },
  { id: 18, title: "Moisturizing Cream",       price: 29,   category: "Beauty",      thumbnail: "https://cdn.dummyjson.com/product-images/38/thumbnail.jpg", rating: 4.5, description: "Deep hydration cream with hyaluronic acid." },
  { id: 19, title: "Perfume — Midnight",       price: 129,  category: "Beauty",      thumbnail: "https://cdn.dummyjson.com/product-images/11/thumbnail.jpg", rating: 4.8, description: "Luxurious midnight floral woody fragrance." },
  { id: 20, title: "Matte Lipstick Set",       price: 35,   category: "Beauty",      thumbnail: "https://cdn.dummyjson.com/product-images/39/thumbnail.jpg", rating: 4.3, description: "Long-lasting matte finish lipstick collection." },
  { id: 21, title: "Hair Repair Mask",         price: 22,   category: "Beauty",      thumbnail: "https://cdn.dummyjson.com/product-images/40/thumbnail.jpg", rating: 4.6, description: "Intensive repair mask for damaged hair." },

  // Sports
  { id: 22, title: "Yoga Mat Premium",         price: 55,   category: "Sports",      thumbnail: "https://cdn.dummyjson.com/product-images/25/thumbnail.jpg", rating: 4.7, description: "Non-slip eco-friendly 6mm yoga mat." },
  { id: 23, title: "Adjustable Dumbbells",     price: 299,  category: "Sports",      thumbnail: "https://cdn.dummyjson.com/product-images/25/thumbnail.jpg", rating: 4.8, description: "Space-saving adjustable dumbbells 5–52.5 lbs." },
  { id: 24, title: "Resistance Band Set",      price: 28,   category: "Sports",      thumbnail: "https://cdn.dummyjson.com/product-images/26/thumbnail.jpg", rating: 4.5, description: "5-level resistance bands for all fitness levels." },
  { id: 25, title: "Smart Water Bottle",       price: 49,   category: "Sports",      thumbnail: "https://cdn.dummyjson.com/product-images/27/thumbnail.jpg", rating: 4.4, description: "Temperature tracking hydration reminder bottle." },

  // Furniture
  { id: 26, title: "Ergonomic Office Chair",   price: 449,  category: "Furniture",   thumbnail: "https://cdn.dummyjson.com/product-images/31/thumbnail.jpg", rating: 4.8, description: "Lumbar support, adjustable armrests, breathable mesh." },
  { id: 27, title: "Standing Desk 160cm",      price: 599,  category: "Furniture",   thumbnail: "https://cdn.dummyjson.com/product-images/32/thumbnail.jpg", rating: 4.7, description: "Electric height-adjustable sit-stand desk." },
  { id: 28, title: "Bookshelf 5-Tier",         price: 179,  category: "Furniture",   thumbnail: "https://cdn.dummyjson.com/product-images/33/thumbnail.jpg", rating: 4.5, description: "Modern industrial style 5-tier wooden bookshelf." },
  { id: 29, title: "L-Shape Sofa",             price: 1299, category: "Furniture",   thumbnail: "https://cdn.dummyjson.com/product-images/34/thumbnail.jpg", rating: 4.6, description: "Premium sectional L-shape sofa with chaise." },
  { id: 30, title: "Coffee Table Glass",       price: 289,  category: "Furniture",   thumbnail: "https://cdn.dummyjson.com/product-images/35/thumbnail.jpg", rating: 4.4, description: "Tempered glass top minimalist coffee table." },
];
