"use client";

import Link from "next/link";
import { useCartStore } from "@/lib/store";
import { formatPrice } from "@/lib/products";
import { CartItemRow } from "@/components/CartItem";

export default function CartPage() {
  const items = useCartStore((s) => s.items);
  const cartTotal = useCartStore((s) => s.cartTotal());
  const cartCount = useCartStore((s) => s.cartCount());
  const clearCart = useCartStore((s) => s.clearCart);

  const shippingCost = cartTotal >= 100 ? 0 : 9.99;
  const estimatedTax = cartTotal * 0.08;
  const orderTotal = cartTotal + shippingCost + estimatedTax;

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-center text-center">
          <svg
            className="mb-6 h-24 w-24 text-gray-300"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={0.75}
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 00-16.536-1.84M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm12.75 0a.75.75 0 11-1.5 0 .75.75 0 011.5 0z"
            />
          </svg>
          <h1 className="text-3xl font-bold text-gray-900">
            Your cart is empty
          </h1>
          <p className="mt-3 text-lg text-gray-500">
            Looks like you have not added anything to your cart yet.
          </p>
          <Link href="/products" className="btn-primary mt-8 text-base px-8 py-3.5">
            Start Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Shopping Cart</h1>
          <p className="mt-1 text-gray-500">
            {cartCount} {cartCount === 1 ? "item" : "items"} in your cart
          </p>
        </div>
        <button
          onClick={clearCart}
          className="text-sm font-medium text-red-600 hover:text-red-700 transition-colors"
        >
          Clear Cart
        </button>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        {/* Cart items */}
        <div className="lg:col-span-2">
          <div className="card overflow-hidden">
            {/* Table header */}
            <div className="hidden sm:grid grid-cols-[1fr_auto_auto] gap-4 border-b border-gray-100 px-6 py-3 text-xs font-medium uppercase tracking-wider text-gray-400">
              <span>Product</span>
              <span className="w-32 text-center">Quantity</span>
              <span className="w-24 text-right">Total</span>
            </div>

            {/* Items */}
            <div className="divide-y divide-gray-100 px-6">
              {items.map((item) => (
                <CartItemRow key={item.product.id} item={item} />
              ))}
            </div>
          </div>

          {/* Continue shopping */}
          <div className="mt-6">
            <Link
              href="/products"
              className="inline-flex items-center gap-2 text-sm font-medium text-brand-600 hover:text-brand-700 transition-colors"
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
                  d="M15.75 19.5L8.25 12l7.5-7.5"
                />
              </svg>
              Continue Shopping
            </Link>
          </div>
        </div>

        {/* Order summary */}
        <div className="lg:col-span-1">
          <div className="card sticky top-24 p-6">
            <h2 className="text-lg font-semibold text-gray-900">
              Order Summary
            </h2>

            <div className="mt-6 space-y-3">
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-500">
                  Subtotal ({cartCount} items)
                </span>
                <span className="font-medium text-gray-900">
                  {formatPrice(cartTotal)}
                </span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-500">Shipping</span>
                <span className="font-medium text-gray-900">
                  {shippingCost === 0 ? (
                    <span className="text-green-600">Free</span>
                  ) : (
                    formatPrice(shippingCost)
                  )}
                </span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-500">Estimated Tax</span>
                <span className="font-medium text-gray-900">
                  {formatPrice(estimatedTax)}
                </span>
              </div>

              {cartTotal < 100 && (
                <div className="rounded-lg bg-brand-50 p-3">
                  <p className="text-xs text-brand-700">
                    Add {formatPrice(100 - cartTotal)} more for{" "}
                    <span className="font-semibold">free shipping</span>
                  </p>
                  <div className="mt-2 h-1.5 w-full rounded-full bg-brand-200">
                    <div
                      className="h-full rounded-full bg-brand-600 transition-all"
                      style={{ width: `${Math.min(100, (cartTotal / 100) * 100)}%` }}
                    />
                  </div>
                </div>
              )}
            </div>

            <div className="mt-6 border-t border-gray-200 pt-4">
              <div className="flex items-center justify-between">
                <span className="text-base font-semibold text-gray-900">
                  Order Total
                </span>
                <span className="text-xl font-bold text-gray-900">
                  {formatPrice(orderTotal)}
                </span>
              </div>
            </div>

            <button className="btn-primary mt-6 w-full py-3.5 text-base">
              Proceed to Checkout
            </button>

            {/* Trust badges */}
            <div className="mt-6 flex items-center justify-center gap-4 text-xs text-gray-400">
              <span className="flex items-center gap-1">
                <svg
                  className="h-4 w-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z"
                  />
                </svg>
                Secure Checkout
              </span>
              <span className="flex items-center gap-1">
                <svg
                  className="h-4 w-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z"
                  />
                </svg>
                Money-back Guarantee
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
