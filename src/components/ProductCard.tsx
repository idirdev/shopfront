"use client";

import Link from "next/link";
import { Product } from "@/lib/types";
import { formatPrice } from "@/lib/products";
import { useCartStore } from "@/lib/store";

interface ProductCardProps {
  product: Product;
}

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((star) => {
        const filled = rating >= star;
        const halfFilled = !filled && rating >= star - 0.5;

        return (
          <svg
            key={star}
            className={`h-4 w-4 ${
              filled
                ? "text-amber-400"
                : halfFilled
                  ? "text-amber-400"
                  : "text-gray-200"
            }`}
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            {halfFilled ? (
              <>
                <defs>
                  <linearGradient id={`half-${star}`}>
                    <stop offset="50%" stopColor="currentColor" />
                    <stop offset="50%" stopColor="#e5e7eb" />
                  </linearGradient>
                </defs>
                <path
                  fill={`url(#half-${star})`}
                  d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"
                />
              </>
            ) : (
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            )}
          </svg>
        );
      })}
    </div>
  );
}

const categoryIcons: Record<string, string> = {
  electronics: "💻",
  clothing: "👕",
  accessories: "⌚",
  home: "🏠",
  sports: "⚽",
};

export function ProductCard({ product }: ProductCardProps) {
  const addItem = useCartStore((s) => s.addItem);

  const discount = product.originalPrice
    ? Math.round(
        ((product.originalPrice - product.price) / product.originalPrice) * 100
      )
    : null;

  return (
    <div className="card group flex flex-col overflow-hidden">
      {/* Image placeholder */}
      <Link
        href={`/products/${product.id}`}
        className="relative aspect-square overflow-hidden bg-gray-100"
      >
        <div className="flex h-full w-full items-center justify-center text-6xl transition-transform duration-300 group-hover:scale-110">
          {categoryIcons[product.category] || "📦"}
        </div>

        {/* Badges */}
        <div className="absolute left-3 top-3 flex flex-col gap-1">
          {discount && (
            <span className="badge bg-red-100 text-red-700">
              -{discount}%
            </span>
          )}
          {product.tags.includes("new") && (
            <span className="badge bg-blue-100 text-blue-700">New</span>
          )}
          {product.tags.includes("bestseller") && (
            <span className="badge bg-amber-100 text-amber-700">
              Bestseller
            </span>
          )}
        </div>
      </Link>

      {/* Content */}
      <div className="flex flex-1 flex-col p-4">
        <Link
          href={`/products/${product.id}`}
          className="mb-1 text-xs font-medium uppercase tracking-wider text-gray-400"
        >
          {product.category}
        </Link>
        <Link
          href={`/products/${product.id}`}
          className="mb-2 text-sm font-semibold text-gray-900 line-clamp-2 transition-colors hover:text-brand-600"
        >
          {product.name}
        </Link>

        {/* Rating */}
        <div className="mb-3 flex items-center gap-2">
          <StarRating rating={product.rating} />
          <span className="text-xs text-gray-400">
            ({product.reviewCount.toLocaleString()})
          </span>
        </div>

        {/* Price + Add to Cart */}
        <div className="mt-auto flex items-end justify-between gap-2">
          <div>
            <span className="text-lg font-bold text-gray-900">
              {formatPrice(product.price)}
            </span>
            {product.originalPrice && (
              <span className="ml-2 text-sm text-gray-400 line-through">
                {formatPrice(product.originalPrice)}
              </span>
            )}
          </div>
          <button
            onClick={(e) => {
              e.preventDefault();
              addItem(product);
            }}
            className="rounded-lg bg-brand-600 p-2 text-white shadow-sm transition-all hover:bg-brand-700 active:scale-95"
            aria-label={`Add ${product.name} to cart`}
          >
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
                d="M12 4.5v15m7.5-7.5h-15"
              />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}

export { StarRating };
