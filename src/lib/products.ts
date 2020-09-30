import { Product } from "./types";

export const products: Product[] = [
  {
    id: "prod-001",
    name: "Wireless Noise-Cancelling Headphones",
    description:
      "Premium over-ear headphones with active noise cancellation, 30-hour battery life, and high-resolution audio. Features adaptive sound control and multipoint connection for seamless switching between devices.",
    price: 249.99,
    originalPrice: 349.99,
    image: "/products/headphones.jpg",
    category: "electronics",
    rating: 4.8,
    reviewCount: 1243,
    inStock: true,
    tags: ["bestseller", "sale"],
  },
  {
    id: "prod-002",
    name: "Ultra-Slim Laptop Stand",
    description:
      "Ergonomic aluminum laptop stand with adjustable height and angle. Compatible with all laptops up to 17 inches. Foldable design makes it perfect for travel and on-the-go productivity.",
    price: 59.99,
    image: "/products/laptop-stand.jpg",
    category: "electronics",
    rating: 4.5,
    reviewCount: 876,
    inStock: true,
    tags: ["new"],
  },
  {
    id: "prod-003",
    name: "Mechanical Keyboard RGB",
    description:
      "Compact 75% mechanical keyboard with hot-swappable switches, per-key RGB lighting, and a premium aluminum frame. Includes sound-dampening foam and PBT double-shot keycaps for the ultimate typing experience.",
    price: 129.99,
    originalPrice: 159.99,
    image: "/products/keyboard.jpg",
    category: "electronics",
    rating: 4.7,
    reviewCount: 2150,
    inStock: true,
    tags: ["bestseller", "sale"],
  },
  {
    id: "prod-004",
    name: "Classic Denim Jacket",
    description:
      "Timeless denim jacket crafted from premium 100% cotton with a comfortable relaxed fit. Features button closure, chest pockets, and adjustable waist tabs. Perfect layering piece for any season.",
    price: 89.99,
    image: "/products/denim-jacket.jpg",
    category: "clothing",
    rating: 4.4,
    reviewCount: 534,
    inStock: true,
    tags: [],
  },
  {
    id: "prod-005",
    name: "Performance Running Shoes",
    description:
      "Lightweight running shoes with responsive cushioning and breathable mesh upper. Engineered with a carbon-fiber plate for energy return and a durable rubber outsole for all-terrain traction.",
    price: 159.99,
    originalPrice: 199.99,
    image: "/products/running-shoes.jpg",
    category: "sports",
    rating: 4.6,
    reviewCount: 1890,
    inStock: true,
    tags: ["sale"],
  },
  {
    id: "prod-006",
    name: "Minimalist Leather Watch",
    description:
      "Elegant timepiece featuring a 40mm stainless steel case, sapphire crystal glass, and a genuine Italian leather strap. Japanese quartz movement ensures precise timekeeping. Water-resistant to 50 meters.",
    price: 199.99,
    image: "/products/watch.jpg",
    category: "accessories",
    rating: 4.9,
    reviewCount: 723,
    inStock: true,
    tags: ["bestseller"],
  },
  {
    id: "prod-007",
    name: "Organic Cotton Hoodie",
    description:
      "Cozy pullover hoodie made from 100% organic cotton fleece. Features a kangaroo pocket, adjustable drawstring hood, and ribbed cuffs. Pre-shrunk and garment-dyed for a lived-in feel from day one.",
    price: 69.99,
    image: "/products/hoodie.jpg",
    category: "clothing",
    rating: 4.3,
    reviewCount: 1102,
    inStock: true,
    tags: ["new"],
  },
  {
    id: "prod-008",
    name: "Portable Bluetooth Speaker",
    description:
      "Waterproof (IP67) portable speaker with 360-degree sound and deep bass. 20-hour battery life with USB-C fast charging. Built-in microphone for hands-free calls. Pairs two speakers for stereo sound.",
    price: 79.99,
    originalPrice: 99.99,
    image: "/products/speaker.jpg",
    category: "electronics",
    rating: 4.5,
    reviewCount: 3210,
    inStock: true,
    tags: ["sale", "bestseller"],
  },
  {
    id: "prod-009",
    name: "Ceramic Pour-Over Coffee Set",
    description:
      "Handcrafted ceramic dripper and server set for the perfect pour-over coffee. Includes a reusable stainless steel filter, bamboo holder, and a 500ml heat-resistant glass carafe. Makes 2-4 cups.",
    price: 44.99,
    image: "/products/coffee-set.jpg",
    category: "home",
    rating: 4.7,
    reviewCount: 456,
    inStock: true,
    tags: ["new"],
  },
  {
    id: "prod-010",
    name: "Canvas Crossbody Bag",
    description:
      "Durable waxed canvas crossbody bag with leather accents. Features multiple compartments, padded tablet sleeve, and adjustable shoulder strap. Brass hardware with antique finish. Fits tablets up to 11 inches.",
    price: 54.99,
    image: "/products/crossbody-bag.jpg",
    category: "accessories",
    rating: 4.4,
    reviewCount: 289,
    inStock: true,
    tags: [],
  },
  {
    id: "prod-011",
    name: "Yoga Mat Premium",
    description:
      "Extra-thick 6mm yoga mat with alignment lines and non-slip dual-texture surface. Made from eco-friendly TPE material. Includes carrying strap and mesh bag. Perfect for yoga, pilates, and floor exercises.",
    price: 39.99,
    image: "/products/yoga-mat.jpg",
    category: "sports",
    rating: 4.6,
    reviewCount: 1567,
    inStock: true,
    tags: [],
  },
  {
    id: "prod-012",
    name: "Scented Soy Candle Set",
    description:
      "Set of 3 hand-poured soy wax candles in ceramic vessels. Scents include Cedarwood & Vanilla, Fresh Linen, and Wild Lavender. Each candle burns for 45+ hours. Made with natural essential oils and cotton wicks.",
    price: 34.99,
    originalPrice: 44.99,
    image: "/products/candles.jpg",
    category: "home",
    rating: 4.8,
    reviewCount: 892,
    inStock: true,
    tags: ["sale"],
  },
];

export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}

export function getProductsByCategory(category: string): Product[] {
  return products.filter((p) => p.category === category);
}

export function getRelatedProducts(product: Product, limit = 4): Product[] {
  return products
    .filter((p) => p.id !== product.id && p.category === product.category)
    .slice(0, limit);
}

export function searchProducts(query: string): Product[] {
  const lower = query.toLowerCase();
  return products.filter(
    (p) =>
      p.name.toLowerCase().includes(lower) ||
      p.description.toLowerCase().includes(lower) ||
      p.category.toLowerCase().includes(lower) ||
      p.tags.some((t) => t.toLowerCase().includes(lower))
  );
}

export function formatPrice(price: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(price);
}
