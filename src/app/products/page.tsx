"use client";

import { useState, useMemo } from "react";
import { useSearchParams } from "next/navigation";
import { products, searchProducts } from "@/lib/products";
import { Category } from "@/lib/types";
import { ProductGrid } from "@/components/ProductGrid";
import { CategoryFilter } from "@/components/CategoryFilter";
import { SearchBar } from "@/components/SearchBar";

type SortOption = "featured" | "price-asc" | "price-desc" | "rating" | "name";

export default function ProductsPage() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get("category") as Category | null;
  const initialSearch = searchParams.get("search") || "";

  const [selectedCategory, setSelectedCategory] = useState<Category | null>(
    initialCategory
  );
  const [searchQuery, setSearchQuery] = useState(initialSearch);
  const [sortBy, setSortBy] = useState<SortOption>("featured");

  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Apply search
    if (searchQuery.trim()) {
      result = searchProducts(searchQuery);
    }

    // Apply category filter
    if (selectedCategory) {
      result = result.filter((p) => p.category === selectedCategory);
    }

    // Apply sort
    switch (sortBy) {
      case "price-asc":
        result.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        result.sort((a, b) => b.price - a.price);
        break;
      case "rating":
        result.sort((a, b) => b.rating - a.rating);
        break;
      case "name":
        result.sort((a, b) => a.name.localeCompare(b.name));
        break;
      default:
        // "featured" — bestsellers first, then by rating
        result.sort((a, b) => {
          const aFeatured = a.tags.includes("bestseller") ? 1 : 0;
          const bFeatured = b.tags.includes("bestseller") ? 1 : 0;
          if (bFeatured !== aFeatured) return bFeatured - aFeatured;
          return b.rating - a.rating;
        });
    }

    return result;
  }, [selectedCategory, searchQuery, sortBy]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Page header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">All Products</h1>
        <p className="mt-2 text-gray-600">
          Browse our curated collection of {products.length} products.
        </p>
      </div>

      {/* Filters row */}
      <div className="mb-8 space-y-4">
        {/* Search (mobile visible) */}
        <div className="md:hidden">
          <SearchBar />
        </div>

        {/* Category filter + sort */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <CategoryFilter
            selected={selectedCategory}
            onChange={setSelectedCategory}
          />
          <div className="flex items-center gap-3">
            <label
              htmlFor="sort"
              className="text-sm font-medium text-gray-500 whitespace-nowrap"
            >
              Sort by:
            </label>
            <select
              id="sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="input-field w-auto py-2"
            >
              <option value="featured">Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
              <option value="name">Name: A to Z</option>
            </select>
          </div>
        </div>

        {/* Active filters info */}
        <div className="flex items-center gap-2 text-sm text-gray-500">
          <span>
            Showing {filteredProducts.length} of {products.length} products
          </span>
          {(selectedCategory || searchQuery) && (
            <button
              onClick={() => {
                setSelectedCategory(null);
                setSearchQuery("");
              }}
              className="ml-2 inline-flex items-center gap-1 text-brand-600 hover:text-brand-700 font-medium"
            >
              Clear filters
              <svg
                className="h-3.5 w-3.5"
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
          )}
        </div>
      </div>

      {/* Product grid */}
      <ProductGrid products={filteredProducts} />
    </div>
  );
}
