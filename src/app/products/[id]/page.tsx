"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import { getProductById, getRelatedProducts, formatPrice } from "@/lib/products";
import { useCartStore } from "@/lib/store";
import { StarRating } from "@/components/ProductCard";
import { ProductCard } from "@/components/ProductCard";
import { useState } from "react";

const categoryIcons: Record<string, string> = {
  electronics: "💻",
  clothing: "👕",
  accessories: "⌚",
  home: "🏠",
  sports: "⚽",
};

export default function ProductDetailPage() {
  const params = useParams();
  const product = getProductById(params.id as string);
  const addItem = useCartStore((s) => s.addItem);
  const getItemQuantity = useCartStore((s) => s.getItemQuantity);
  const [quantity, setQuantity] = useState(1);
  const [addedFeedback, setAddedFeedback] = useState(false);

  if (!product) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-20 text-center sm:px-6 lg:px-8">
        <svg
          className="mx-auto mb-4 h-16 w-16 text-gray-300"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1}
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M9.75 9.75l4.5 4.5m0-4.5l-4.5 4.5M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
        <h1 className="text-2xl font-bold text-gray-900">Product Not Found</h1>
        <p className="mt-2 text-gray-500">
          The product you are looking for does not exist or has been removed.
        </p>
        <Link href="/products" className="btn-primary mt-6 inline-flex">
          Back to Products
        </Link>
      </div>
    );
  }

  const relatedProducts = getRelatedProducts(product);
  const currentCartQty = getItemQuantity(product.id);
  const discount = product.originalPrice
    ? Math.round(
        ((product.originalPrice - product.price) / product.originalPrice) * 100
      )
    : null;

  function handleAddToCart() {
    addItem(product!, quantity);
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 2000);
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Breadcrumb */}
      <nav className="mb-8 flex items-center gap-2 text-sm text-gray-500">
        <Link href="/" className="hover:text-gray-900 transition-colors">
          Home
        </Link>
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
        <Link
          href="/products"
          className="hover:text-gray-900 transition-colors"
        >
          Products
        </Link>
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
        <span className="text-gray-900 font-medium truncate">
          {product.name}
        </span>
      </nav>

      {/* Product detail */}
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
        {/* Image */}
        <div className="aspect-square overflow-hidden rounded-2xl bg-gray-100">
          <div className="flex h-full w-full items-center justify-center text-9xl">
            {categoryIcons[product.category] || "📦"}
          </div>
        </div>

        {/* Info */}
        <div className="flex flex-col">
          {/* Tags */}
          <div className="mb-3 flex items-center gap-2">
            <span className="text-xs font-medium uppercase tracking-wider text-gray-400">
              {product.category}
            </span>
            {product.tags.includes("bestseller") && (
              <span className="badge bg-amber-100 text-amber-700">
                Bestseller
              </span>
            )}
            {product.tags.includes("new") && (
              <span className="badge bg-blue-100 text-blue-700">New</span>
            )}
          </div>

          <h1 className="text-3xl font-bold text-gray-900">{product.name}</h1>

          {/* Rating */}
          <div className="mt-4 flex items-center gap-3">
            <StarRating rating={product.rating} />
            <span className="text-sm text-gray-500">
              {product.rating} ({product.reviewCount.toLocaleString()} reviews)
            </span>
          </div>

          {/* Price */}
          <div className="mt-6 flex items-baseline gap-3">
            <span className="text-3xl font-bold text-gray-900">
              {formatPrice(product.price)}
            </span>
            {product.originalPrice && (
              <>
                <span className="text-xl text-gray-400 line-through">
                  {formatPrice(product.originalPrice)}
                </span>
                <span className="badge bg-red-100 text-red-700">
                  Save {discount}%
                </span>
              </>
            )}
          </div>

          {/* Description */}
          <p className="mt-6 text-base leading-relaxed text-gray-600">
            {product.description}
          </p>

          {/* Stock status */}
          <div className="mt-6 flex items-center gap-2">
            <span
              className={`h-2.5 w-2.5 rounded-full ${
                product.inStock ? "bg-green-500" : "bg-red-500"
              }`}
            />
            <span
              className={`text-sm font-medium ${
                product.inStock ? "text-green-700" : "text-red-700"
              }`}
            >
              {product.inStock ? "In Stock" : "Out of Stock"}
            </span>
          </div>

          {/* Quantity selector + Add to cart */}
          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
            <div className="flex items-center rounded-lg border border-gray-300">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="flex h-12 w-12 items-center justify-center text-gray-600 transition-colors hover:bg-gray-100 rounded-l-lg"
                disabled={quantity <= 1}
              >
                <svg
                  className="h-4 w-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={2.5}
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M19.5 12h-15"
                  />
                </svg>
              </button>
              <span className="flex h-12 w-14 items-center justify-center border-x border-gray-300 text-base font-semibold">
                {quantity}
              </span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="flex h-12 w-12 items-center justify-center text-gray-600 transition-colors hover:bg-gray-100 rounded-r-lg"
              >
                <svg
                  className="h-4 w-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={2.5}
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 4.5v15m7.5-7.5h-15"
                  />
                </svg>
              </button>
            </div>

            <button
              onClick={handleAddToCart}
              disabled={!product.inStock}
              className="btn-primary flex-1 py-3.5"
            >
              {addedFeedback ? (
                <span className="flex items-center justify-center gap-2">
                  <svg
                    className="h-5 w-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={2}
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M4.5 12.75l6 6 9-13.5"
                    />
                  </svg>
                  Added to Cart!
                </span>
              ) : (
                `Add to Cart${currentCartQty > 0 ? ` (${currentCartQty} in cart)` : ""}`
              )}
            </button>
          </div>

          {/* Features */}
          <div className="mt-8 grid grid-cols-2 gap-4">
            {[
              { icon: "🚚", label: "Free shipping over $100" },
              { icon: "🔄", label: "30-day returns" },
              { icon: "🛡️", label: "2-year warranty" },
              { icon: "📦", label: "Secure packaging" },
            ].map((feature) => (
              <div
                key={feature.label}
                className="flex items-center gap-2 text-sm text-gray-600"
              >
                <span>{feature.icon}</span>
                <span>{feature.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Related products */}
      {relatedProducts.length > 0 && (
        <section className="mt-20">
          <h2 className="mb-8 text-2xl font-bold text-gray-900">
            Related Products
          </h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {relatedProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
