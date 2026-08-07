"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Minus, Plus, ShoppingCart, Wrench } from "lucide-react";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { getProduct, products } from "@/lib/data";
import { formatPrice } from "@/lib/format";
import { useParams } from "next/navigation";

export default function ProductDetailPage() {
  const params = useParams<{ slug: string }>();
  const product = getProduct(params.slug);
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState(0);

  if (!product) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20 text-center">
        <p>Product not found.</p>
        <Button className="mt-4" render={<Link href="/products" />}>
          Back to shop
        </Button>
      </div>
    );
  }

  const related = products.filter((p) => p.slug !== product.slug).slice(0, 3);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Products", href: "/products" },
          { label: product.name },
        ]}
      />

      <div className="grid gap-10 lg:grid-cols-2">
        <div>
          <div className="relative aspect-square overflow-hidden rounded-lg border bg-muted">
            <Image
              src={product.images[activeImage] ?? product.image}
              alt={product.name}
              fill
              className="object-cover"
              priority
              sizes="600px"
            />
          </div>
          {product.images.length > 1 && (
            <div className="mt-3 flex gap-2">
              {product.images.map((img, i) => (
                <button
                  key={img}
                  type="button"
                  onClick={() => setActiveImage(i)}
                  className={`relative size-16 overflow-hidden rounded-md border-2 ${activeImage === i ? "border-brand-amber" : "border-transparent"}`}
                >
                  <Image src={img} alt="" fill className="object-cover" sizes="64px" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div>
          <p className="font-mono text-sm text-muted-foreground">
            {product.sku}
          </p>
          <h1 className="mt-1 text-3xl font-bold">{product.name}</h1>
          <Badge
            className={`mt-3 ${product.inStock ? "bg-emerald-600 text-white" : "bg-slate-500 text-white"}`}
          >
            {product.inStock ? "In Stock" : "Out of Stock"}
          </Badge>
          <p className="mt-4 text-3xl font-bold text-brand-navy">
            {formatPrice(product.price)}
          </p>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            {product.description}
          </p>

          <div className="mt-6 flex items-center gap-3">
            <span className="text-sm font-medium">Quantity</span>
            <div className="flex items-center rounded-lg border">
              <Button
                variant="ghost"
                size="icon-sm"
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
              >
                <Minus className="size-4" />
              </Button>
              <span className="w-10 text-center text-sm font-medium">
                {quantity}
              </span>
              <Button
                variant="ghost"
                size="icon-sm"
                onClick={() => setQuantity(quantity + 1)}
              >
                <Plus className="size-4" />
              </Button>
            </div>
          </div>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Button
              className="flex-1 bg-brand-navy hover:bg-brand-navy/90"
              disabled={!product.inStock}
              render={<Link href="/products/cart" />}
            >
              <ShoppingCart className="size-4" />
              Add to cart
            </Button>
            <Button
              variant="outline"
              className="flex-1"
              render={<Link href="/consultancy/quote" />}
            >
              <Wrench className="size-4" />
              Request installation
            </Button>
          </div>

          <Separator className="my-6" />

          <h2 className="font-semibold">Specifications</h2>
          <table className="mt-3 w-full text-sm">
            <tbody>
              {Object.entries(product.specs).map(([key, value]) => (
                <tr key={key} className="border-t">
                  <td className="py-2 pr-4 font-mono text-muted-foreground">
                    {key}
                  </td>
                  <td className="py-2 font-medium">{value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-16">
          <h2 className="text-xl font-bold">Related products</h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-3">
            {related.map((p) => (
              <Card key={p.slug} className="corner-brackets overflow-hidden">
                <div className="relative aspect-video">
                  <Image
                    src={p.image}
                    alt={p.name}
                    fill
                    className="object-cover"
                    sizes="300px"
                  />
                </div>
                <CardContent className="p-4">
                  <p className="font-mono text-xs text-muted-foreground">
                    {p.sku}
                  </p>
                  <p className="font-semibold">{p.name}</p>
                  <p className="mt-1 font-bold text-brand-navy">
                    {formatPrice(p.price)}
                  </p>
                  <Button
                    variant="outline"
                    size="sm"
                    className="mt-3 w-full"
                    render={<Link href={`/products/${p.slug}`} />}
                  >
                    View
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
