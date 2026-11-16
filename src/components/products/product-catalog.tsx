"use client";

import { useMemo, useState } from "react";
import { Search, SearchX } from "lucide-react";
import { ProductCard } from "@/components/products/product-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { Product } from "@/types";
import { cn } from "@/lib/utils";

export function ProductCatalog({ products }: { products: Product[] }) {
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");

  const categories = useMemo(
    () => ["All", ...new Set(products.map((product) => product.category))],
    [products],
  );

  const q = query.trim().toLowerCase();
  const results = products.filter(
    (product) =>
      (category === "All" || product.category === category) &&
      (!q ||
        [product.name, product.sku, product.category, product.description]
          .join(" ")
          .toLowerCase()
          .includes(q)),
  );

  function reset() {
    setCategory("All");
    setQuery("");
  }

  return (
    <>
      {/* Filters */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              aria-pressed={category === cat}
              onClick={() => setCategory(cat)}
              className={cn(
                "rounded-full border px-4 py-2 text-sm font-medium transition-colors",
                category === cat
                  ? "border-brand-primary bg-brand-primary text-white"
                  : "border-border bg-card text-muted-foreground hover:border-brand-primary/40 hover:text-brand-primary",
              )}
            >
              {cat}
            </button>
          ))}
        </div>
        <div className="relative w-full lg:max-w-xs">
          <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
          <Input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search motors, sensors, SKU…"
            aria-label="Search products"
            className="h-10 bg-card pl-9"
          />
        </div>
      </div>

      {/* Results */}
      <p className="mt-8 text-sm text-muted-foreground" aria-live="polite">
        Showing {results.length} of {products.length} products
      </p>
      {results.length === 0 ? (
        <div className="mt-4 flex flex-col items-center rounded-2xl border border-dashed border-border bg-card py-16 text-center">
          <SearchX className="size-8 text-muted-foreground" aria-hidden />
          <p className="mt-3 font-semibold text-brand-primary">No products match your search</p>
          <p className="mt-1 text-sm text-muted-foreground">Try another term or category.</p>
          <Button variant="outline" size="sm" className="mt-5" onClick={reset}>
            Clear filters
          </Button>
        </div>
      ) : (
        <div className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {results.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      )}
    </>
  );
}
