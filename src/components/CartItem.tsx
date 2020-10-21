"use client";

import Link from "next/link";
import { CartItem as CartItemType } from "@/lib/types";
import { formatPrice } from "@/lib/products";
import { useCartStore } from "@/lib/store";

interface CartItemProps {
  item: CartItemType;
  compact?: boolean;
}

const categoryIcons: Record<string, string> = {
  electronics: "💻",
  clothing: "👕",
  accessories: "⌚",
  home: "🏠",
  sports: "⚽",
};

export function CartItemRow({ item, compact = false }: CartItemProps) {
  const updateQuantity = useCartStore((s) => s.updateQuantity);
  const removeItem = useCartStore((s) => s.removeItem);

  const { product, quantity } = item;
  const lineTotal = product.price * quantity;

  return (
    <div className={`flex gap-4 ${compact ? "py-3" : "py-4"}`}>
      {/* Product image placeholder */}
      <Link
        href={`/products/${product.id}`}
        className={`flex items-center justify-center rounded-lg bg-gray-100 text-2xl flex-shrink-0 ${
          compact ? "h-16 w-16" : "h-20 w-20"
        }`}
      >
        {categoryIcons[product.category] || "📦"}
      </Link>

      {/* Details */}
      <div className="flex flex-1 flex-col min-w-0">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <Link
              href={`/products/${product.id}`}
              className={`font-medium text-gray-900 hover:text-brand-600 transition-colors line-clamp-1 ${
                compact ? "text-sm" : "text-base"
              }`}
            >
              {product.name}
            </Link>
            <p className="text-xs text-gray-400 capitalize mt-0.5">
              {product.category}
            </p>
          </div>
          <button
            onClick={() => removeItem(product.id)}
            className="flex-shrink-0 p-1 text-gray-400 transition-colors hover:text-red-500"
            aria-label={`Remove ${product.name} from cart`}
          >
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
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        <div className="mt-auto flex items-center justify-between pt-2">
          {/* Quantity controls */}
          <div className="flex items-center rounded-lg border border-gray-200">
            <button
              onClick={() => updateQuantity(product.id, quantity - 1)}
              className="flex h-8 w-8 items-center justify-center text-gray-600 transition-colors hover:bg-gray-100 rounded-l-lg"
              aria-label="Decrease quantity"
            >
              <svg
                className="h-3.5 w-3.5"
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
            <span className="flex h-8 w-10 items-center justify-center text-sm font-medium text-gray-900 border-x border-gray-200">
              {quantity}
            </span>
            <button
              onClick={() => updateQuantity(product.id, quantity + 1)}
              className="flex h-8 w-8 items-center justify-center text-gray-600 transition-colors hover:bg-gray-100 rounded-r-lg"
              aria-label="Increase quantity"
            >
              <svg
                className="h-3.5 w-3.5"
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

          {/* Line total */}
          <span className="text-sm font-semibold text-gray-900">
            {formatPrice(lineTotal)}
          </span>
        </div>
      </div>
    </div>
  );
}
