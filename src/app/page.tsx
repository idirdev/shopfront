"use client";

import Link from "next/link";
import { products, formatPrice } from "@/lib/products";
import { ProductCard } from "@/components/ProductCard";
import { CATEGORIES } from "@/lib/types";

const featuredProducts = products.filter((p) =>
  p.tags.includes("bestseller")
);
const newProducts = products.filter((p) => p.tags.includes("new"));

export default function HomePage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-brand-50 via-white to-green-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center py-20 text-center lg:py-32">
            <span className="mb-4 inline-flex items-center rounded-full bg-brand-100 px-4 py-1.5 text-xs font-semibold text-brand-700">
              Free shipping on orders over $100
            </span>
            <h1 className="max-w-4xl text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl lg:text-6xl">
              Discover Products You&apos;ll{" "}
              <span className="text-brand-600">Love</span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg text-gray-600">
              Curated selection of premium electronics, fashion, and lifestyle
              products. Quality you can trust, prices you will appreciate.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Link href="/products" className="btn-primary text-base px-8 py-3.5">
                Shop Now
              </Link>
              <Link href="/products?category=electronics" className="btn-secondary text-base px-8 py-3.5">
                Browse Electronics
              </Link>
            </div>

            {/* Stats */}
            <div className="mt-16 grid grid-cols-3 gap-8 border-t border-gray-200 pt-8">
              <div>
                <p className="text-2xl font-bold text-gray-900">12+</p>
                <p className="text-sm text-gray-500">Curated Products</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">4.7</p>
                <p className="text-sm text-gray-500">Average Rating</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">Free</p>
                <p className="text-sm text-gray-500">Shipping $100+</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-gray-900">
            Shop by Category
          </h2>
          <p className="mt-2 text-gray-600">
            Find exactly what you need from our curated categories.
          </p>
          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {CATEGORIES.map((cat) => (
              <Link
                key={cat.slug}
                href={`/products?category=${cat.slug}`}
                className="card flex flex-col items-center gap-3 p-6 text-center transition-all hover:border-brand-300 hover:shadow-md"
              >
                <span className="text-4xl">{cat.icon}</span>
                <span className="text-sm font-semibold text-gray-900">
                  {cat.label}
                </span>
                <span className="text-xs text-gray-400">
                  {products.filter((p) => p.category === cat.slug).length}{" "}
                  products
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured / Bestsellers */}
      <section className="bg-gray-50 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-8">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Bestsellers</h2>
              <p className="mt-2 text-gray-600">
                Our most popular products, loved by thousands.
              </p>
            </div>
            <Link
              href="/products"
              className="hidden sm:inline-flex items-center gap-1 text-sm font-semibold text-brand-600 hover:text-brand-700"
            >
              View all
              <svg
                className="h-4 w-4"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M8.25 4.5l7.5 7.5-7.5 7.5"
                />
              </svg>
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* New Arrivals */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-8">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">
                New Arrivals
              </h2>
              <p className="mt-2 text-gray-600">
                Fresh additions to our collection.
              </p>
            </div>
            <Link
              href="/products"
              className="hidden sm:inline-flex items-center gap-1 text-sm font-semibold text-brand-600 hover:text-brand-700"
            >
              View all
              <svg
                className="h-4 w-4"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M8.25 4.5l7.5 7.5-7.5 7.5"
                />
              </svg>
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {newProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="bg-brand-600 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white">
            Ready to start shopping?
          </h2>
          <p className="mt-4 text-lg text-brand-100">
            Browse our full catalog and find something you love.
          </p>
          <Link
            href="/products"
            className="mt-8 inline-flex items-center justify-center rounded-lg bg-white px-8 py-3.5 text-sm font-semibold text-brand-600 shadow-sm transition-all hover:bg-gray-50 active:scale-[0.98]"
          >
            Explore All Products
          </Link>
        </div>
      </section>
    </div>
  );
}
