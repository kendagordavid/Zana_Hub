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
    <Card className="card-lift group h-full gap-3 overflow-hidden rounded-2xl pt-0 shadow-[var(--shadow-sm)] ring-border hover:ring-brand-primary/40">
      <div className="relative aspect-square overflow-hidden bg-muted">
        <Image
          src={product.image}
          alt={`Product: ${product.name}`}
          fill
          loading="lazy"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          sizes="(max-width: 768px) 50vw, 25vw"
        />
        <Badge
          className={`absolute top-3 right-3 border-0 font-semibold ${product.inStock ? "bg-success text-success-foreground" : "bg-muted-foreground text-white"}`}
        >
          {product.inStock ? "In Stock" : "Out of Stock"}
        </Badge>
      </div>
      <CardHeader className="pb-2">
        <p className="font-mono text-xs text-muted-foreground">{product.sku}</p>
        <h3 className="line-clamp-2 text-base font-semibold leading-snug text-brand-primary">
          {product.name}
        </h3>
      </CardHeader>
      <CardContent className="pb-2">
        <p className="font-heading text-xl font-extrabold text-brand-primary">
          {formatPrice(product.price)}
        </p>
      </CardContent>
      <CardFooter className="gap-2">
        <Button
          variant="outline"
          className="flex-1 border-brand-primary/20 hover:border-brand-primary hover:bg-accent"
          render={<Link href={`/products/${product.slug}`} />}
        >
          View specs
        </Button>
        <Button
          className="flex-1 btn-primary font-medium"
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
