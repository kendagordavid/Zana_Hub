import Image from "next/image";
import Link from "next/link";
import { ShoppingCart } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { formatPrice } from "@/lib/format";
import type { Product } from "@/types";

export function ProductCard({ product }: { product: Product }) {
  return (
    <Card className="corner-brackets overflow-hidden transition-shadow hover:shadow-md">
      <div className="relative aspect-square overflow-hidden bg-muted">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover transition-transform hover:scale-105"
          sizes="(max-width: 768px) 50vw, 25vw"
        />
        <Badge
          className={`absolute top-3 right-3 ${product.inStock ? "bg-emerald-600 text-white" : "bg-slate-500 text-white"}`}
        >
          {product.inStock ? "In Stock" : "Out of Stock"}
        </Badge>
      </div>
      <CardHeader className="pb-2">
        <p className="font-mono text-xs text-muted-foreground">{product.sku}</p>
        <h3 className="line-clamp-2 text-base font-semibold leading-snug">
          {product.name}
        </h3>
      </CardHeader>
      <CardContent className="pb-2">
        <p className="text-lg font-bold text-brand-navy">
          {formatPrice(product.price)}
        </p>
      </CardContent>
      <CardFooter className="gap-2">
        <Button
          variant="outline"
          className="flex-1"
          render={<Link href={`/products/${product.slug}`} />}
        >
          View
        </Button>
        <Button
          className="flex-1 bg-brand-navy hover:bg-brand-navy/90"
          disabled={!product.inStock}
          render={<Link href="/products/cart" />}
        >
          <ShoppingCart className="size-4" />
          Add to cart
        </Button>
      </CardFooter>
    </Card>
  );
}
