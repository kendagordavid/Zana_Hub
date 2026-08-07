import Link from "next/link";
import Image from "next/image";
import { Minus, Plus, Trash2 } from "lucide-react";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { products } from "@/lib/data";
import { formatPrice } from "@/lib/format";

export const metadata = { title: "Shopping Cart" };

const cartItems = [
  { product: products[0], quantity: 1 },
  { product: products[1], quantity: 2 },
  { product: products[2], quantity: 1 },
];

export default function CartPage() {
  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0,
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Products", href: "/products" },
          { label: "Cart" },
        ]}
      />

      <h1 className="text-3xl font-bold">Shopping cart</h1>
      <p className="mt-2 text-muted-foreground">
        Review your items before checkout. This is a mock cart with sample data.
      </p>

      <div className="mt-8 grid gap-8 lg:grid-cols-3">
        <div className="space-y-4 lg:col-span-2">
          {cartItems.map(({ product, quantity }) => (
            <Card key={product.slug}>
              <CardContent className="flex gap-4 p-4">
                <div className="relative size-20 shrink-0 overflow-hidden rounded-md bg-muted">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover"
                    sizes="80px"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between sm:flex-row">
                  <div>
                    <p className="font-mono text-xs text-muted-foreground">
                      {product.sku}
                    </p>
                    <Link
                      href={`/products/${product.slug}`}
                      className="font-semibold hover:text-brand-cyan"
                    >
                      {product.name}
                    </Link>
                    <p className="mt-1 font-bold text-brand-navy">
                      {formatPrice(product.price)}
                    </p>
                  </div>
                  <div className="mt-3 flex items-center gap-3 sm:mt-0">
                    <div className="flex items-center rounded-lg border">
                      <Button variant="ghost" size="icon-sm" disabled>
                        <Minus className="size-3" />
                      </Button>
                      <span className="w-8 text-center text-sm">{quantity}</span>
                      <Button variant="ghost" size="icon-sm" disabled>
                        <Plus className="size-3" />
                      </Button>
                    </div>
                    <Button variant="ghost" size="icon-sm" disabled>
                      <Trash2 className="size-4 text-destructive" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card className="corner-brackets h-fit">
          <CardContent className="p-6">
            <h2 className="font-semibold">Order summary</h2>
            <div className="mt-4 space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Subtotal</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Shipping</span>
                <span>Calculated at checkout</span>
              </div>
            </div>
            <Separator className="my-4" />
            <div className="flex justify-between font-bold">
              <span>Total</span>
              <span className="text-brand-navy">{formatPrice(subtotal)}</span>
            </div>
            <Button
              className="mt-6 w-full bg-brand-amber text-brand-navy hover:bg-brand-amber/90"
              size="lg"
              render={<Link href="/products/checkout" />}
            >
              Proceed to checkout
            </Button>
            <Button
              variant="outline"
              className="mt-2 w-full"
              render={<Link href="/products" />}
            >
              Continue shopping
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
