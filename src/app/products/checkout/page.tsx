"use client";

import Link from "next/link";
import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Separator } from "@/components/ui/separator";
import { formatPrice } from "@/lib/format";

const mockTotal = 50300;

export default function CheckoutPage() {
  const [submitted, setSubmitted] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState("mpesa");

  if (submitted) {
    return (
      <div className="mx-auto max-w-lg px-4 py-20">
        <Card className="corner-brackets">
          <CardContent className="p-8 text-center">
            <CheckCircle2 className="mx-auto size-16 text-brand-neon-deep" />
            <h2 className="mt-4 text-2xl font-bold">Order placed!</h2>
            <p className="mt-2 text-muted-foreground">
              Thank you for your order. This is a mockup — no payment was
              processed. Order reference: ZH-MOCK-001
            </p>
            <Button
              className="mt-6 bg-brand-navy hover:bg-brand-navy/90"
              render={<Link href="/products" />}
            >
              Continue shopping
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Products", href: "/products" },
          { label: "Cart", href: "/products/cart" },
          { label: "Checkout" },
        ]}
      />

      <h1 className="text-3xl font-bold">Checkout</h1>
      <p className="mt-2 text-muted-foreground">
        Enter shipping and payment details. Visual mockup only.
      </p>

      <div className="mt-8 space-y-6">
        <Card>
          <CardContent className="space-y-4 p-6">
            <h2 className="font-semibold">Shipping address</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <Label htmlFor="name">Full name</Label>
                <Input id="name" className="mt-1.5" />
              </div>
              <div>
                <Label htmlFor="phone">Phone</Label>
                <Input id="phone" className="mt-1.5" />
              </div>
            </div>
            <div>
              <Label htmlFor="address">Street address</Label>
              <Input id="address" className="mt-1.5" />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <Label htmlFor="city">City</Label>
                <Input id="city" defaultValue="Nairobi" className="mt-1.5" />
              </div>
              <div>
                <Label htmlFor="county">County</Label>
                <Input id="county" className="mt-1.5" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="space-y-4 p-6">
            <h2 className="font-semibold">Payment method</h2>
            <RadioGroup
              value={paymentMethod}
              onValueChange={setPaymentMethod}
              className="space-y-3"
            >
              <label className="flex cursor-pointer items-center gap-3 rounded-lg border p-4">
                <RadioGroupItem value="mpesa" />
                <div>
                  <p className="font-medium">M-Pesa</p>
                  <p className="text-sm text-muted-foreground">
                    Pay via STK push
                  </p>
                </div>
              </label>
              <label className="flex cursor-pointer items-center gap-3 rounded-lg border p-4">
                <RadioGroupItem value="card" />
                <div>
                  <p className="font-medium">Card payment</p>
                </div>
              </label>
              <label className="flex cursor-pointer items-center gap-3 rounded-lg border p-4">
                <RadioGroupItem value="cod" />
                <div>
                  <p className="font-medium">Cash on delivery</p>
                </div>
              </label>
            </RadioGroup>
          </CardContent>
        </Card>

        <Card className="corner-brackets">
          <CardContent className="p-6">
            <div className="flex justify-between font-bold text-lg">
              <span>Order total</span>
              <span className="text-brand-navy">{formatPrice(mockTotal)}</span>
            </div>
            <Separator className="my-4" />
            <Button
              className="w-full bg-brand-amber text-brand-navy hover:bg-brand-amber/90"
              size="lg"
              onClick={() => setSubmitted(true)}
            >
              Place order
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
