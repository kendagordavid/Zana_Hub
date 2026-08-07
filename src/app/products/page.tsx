"use client";

import { useState } from "react";
import { ShoppingBag } from "lucide-react";
import { ProductCard } from "@/components/products/product-card";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { products } from "@/lib/data";
import { cn } from "@/lib/utils";

const categories = [
  "All",
  "Gate motors",
  "Access control",
  "Sensors",
  "Tools",
  "Spare parts",
];

export default function ProductsPage() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered =
    activeCategory === "All"
      ? products
      : products.filter((p) => p.category === activeCategory);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumbs
        items={[{ label: "Home", href: "/" }, { label: "Products" }]}
      />

      <Badge className="mb-3 bg-emerald-500/10 text-emerald-600">
        <ShoppingBag className="mr-1 size-3" />
        Engineering equipment shop
      </Badge>
      <h1 className="text-3xl font-bold">Products</h1>
      <p className="mt-2 max-w-xl text-muted-foreground">
        Gate motors, sensors, control boards, remotes, and professional
        installer tools — shipped across Kenya.
      </p>

      <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={cn(
                "rounded-full border px-3 py-1.5 text-sm font-medium transition-colors",
                activeCategory === cat
                  ? "border-brand-navy bg-brand-navy text-white"
                  : "border-border bg-background text-muted-foreground hover:border-brand-navy/50",
              )}
            >
              {cat}
            </button>
          ))}
        </div>
        <Input placeholder="Search products..." className="max-w-xs" />
      </div>

      <p className="mt-6 text-sm text-muted-foreground">
        {filtered.length} products
      </p>
      <div className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {filtered.map((product) => (
          <ProductCard key={product.slug} product={product} />
        ))}
      </div>
    </div>
  );
}
