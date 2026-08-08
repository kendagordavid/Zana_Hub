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
    <Card className="card-glow corner-brackets group overflow-hidden border-brand-emerald/10 transition-all duration-300 hover:-translate-y-1 hover:border-brand-emerald/30">
      <div className="relative aspect-square overflow-hidden bg-muted">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-110"
          sizes="(max-width: 768px) 50vw, 25vw"
        />
        <Badge
          className={`absolute top-3 right-3 border-0 font-semibold shadow-lg ${product.inStock ? "bg-brand-emerald text-white" : "bg-slate-500 text-white"}`}
        >
          {product.inStock ? "In Stock" : "Out of Stock"}
        </Badge>
      </div>
      <CardHeader className="pb-2">
        <p className="font-mono text-xs text-brand-violet">{product.sku}</p>
        <h3 className="line-clamp-2 text-base font-semibold leading-snug text-brand-indigo group-hover:text-brand-emerald">
          {product.name}
        </h3>
      </CardHeader>
      <CardContent className="pb-2">
        <p className="text-xl font-bold gradient-text-cyan">
          {formatPrice(product.price)}
        </p>
      </CardContent>
      <CardFooter className="gap-2">
        <Button
          variant="outline"
          className="flex-1 border-brand-emerald/20 hover:border-brand-emerald hover:bg-brand-emerald/5"
          render={<Link href={`/products/${product.slug}`} />}
        >
          View
        </Button>
        <Button
          className="flex-1 border-0 bg-linear-to-r from-brand-emerald to-brand-teal font-medium text-white hover:opacity-90"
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
