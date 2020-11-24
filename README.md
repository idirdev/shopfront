# ShopFront

[![Next.js](https://img.shields.io/badge/Next.js-15-black?style=flat-square&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-blue?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)
[![Zustand](https://img.shields.io/badge/Zustand-5-brown?style=flat-square)](https://zustand-demo.pmnd.rs/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-38bdf8?style=flat-square&logo=tailwindcss)](https://tailwindcss.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=flat-square)](LICENSE)

A modern, responsive e-commerce storefront built with Next.js, TypeScript, Zustand, and Tailwind CSS. Features a complete shopping experience with product browsing, search, filtering, and cart management.

## Features

- **Product Catalog** — Browse 12 curated products across 5 categories (Electronics, Clothing, Accessories, Home & Living, Sports)
- **Product Detail Pages** — Detailed product views with descriptions, ratings, pricing, and related products
- **Search** — Real-time search with dropdown results across product names, descriptions, and tags
- **Category Filtering** — Filter products by category with pill-style toggle buttons
- **Sorting** — Sort by featured, price (low/high), rating, or name
- **Shopping Cart** — Full cart management with add, remove, quantity controls, and running totals
- **Cart Drawer** — Slide-out cart panel accessible from any page with item count badge
- **Cart Page** — Dedicated cart page with order summary, shipping calculation, and tax estimates
- **Responsive Design** — Mobile-first layout with hamburger menu, optimized grids, and touch-friendly controls
- **Loading Skeletons** — Smooth loading states with animated skeleton placeholders
- **Free Shipping Progress** — Visual progress bar showing how much more to add for free shipping ($100+ threshold)

## Tech Stack

| Technology | Purpose |
|------------|---------|
| [Next.js 15](https://nextjs.org/) | React framework with App Router |
| [TypeScript](https://www.typescriptlang.org/) | Type safety |
| [Zustand](https://zustand-demo.pmnd.rs/) | Lightweight state management for cart |
| [Tailwind CSS](https://tailwindcss.com/) | Utility-first CSS framework |

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

```bash
# Clone the repository
git clone https://github.com/idirdev/shopfront.git
cd shopfront

# Install dependencies
npm install

# Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
shopfront/
├── src/
│   ├── app/
│   │   ├── cart/
│   │   │   └── page.tsx          # Cart page with order summary
│   │   ├── products/
│   │   │   ├── [id]/
│   │   │   │   └── page.tsx      # Product detail page
│   │   │   └── page.tsx          # Product listing with filters
│   │   ├── globals.css           # Tailwind directives + custom classes
│   │   ├── layout.tsx            # Root layout with header/footer
│   │   └── page.tsx              # Home page with hero + featured
│   ├── components/
│   │   ├── CartDrawer.tsx        # Slide-out cart panel
│   │   ├── CartItem.tsx          # Cart item row with controls
│   │   ├── CategoryFilter.tsx    # Category pill buttons
│   │   ├── Footer.tsx            # Site footer with link columns
│   │   ├── Header.tsx            # Navigation with cart badge
│   │   ├── ProductCard.tsx       # Product card with rating stars
│   │   ├── ProductGrid.tsx       # Responsive grid + skeletons
│   │   └── SearchBar.tsx         # Search with live dropdown
│   ├── hooks/
│   │   └── useCart.ts            # Cart hook wrapping Zustand store
│   └── lib/
│       ├── products.ts           # Mock product data (12 items)
│       ├── store.ts              # Zustand cart store
│       └── types.ts              # TypeScript type definitions
├── package.json
├── tailwind.config.ts
├── tsconfig.json
└── next.config.ts
```

## License

This project is licensed under the MIT License.

---

## 🇫🇷 Français

Vitrine e-commerce moderne et responsive construite avec Next.js, TypeScript, Zustand et Tailwind CSS. Offre une expérience d'achat complète avec navigation produits, recherche, filtrage et gestion du panier.

### Fonctionnalités

- **Catalogue produits** — 12 produits dans 5 catégories (Électronique, Vêtements, Accessoires, Maison, Sport)
- **Pages produit détaillées** — Description, évaluations, prix et produits similaires
- **Recherche** — Recherche en temps réel avec résultats en dropdown
- **Filtrage par catégorie** — Boutons de filtrage en style pilule
- **Panier complet** — Ajout, suppression, contrôles de quantité et totaux
- **Tiroir panier** — Panneau coulissant accessible depuis n'importe quelle page
- **Livraison gratuite** — Barre de progression vers la livraison gratuite (seuil 100$)

### Démarrage rapide

```bash
npm install
npm run dev
```
