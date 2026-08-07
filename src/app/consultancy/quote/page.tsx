"use client";

import Link from "next/link";
import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

const serviceTypes = [
  "Electric gate installation",
  "Automated door system",
  "Access control system",
  "Maintenance contract",
  "System upgrade / repair",
  "Other",
];

export default function QuotePage() {
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <div className="mx-auto max-w-lg px-4 py-20">
        <Card className="corner-brackets">
          <CardContent className="p-8 text-center">
            <CheckCircle2 className="mx-auto size-16 text-emerald-500" />
            <h2 className="mt-4 text-2xl font-bold">Quote request received!</h2>
            <p className="mt-2 text-muted-foreground">
              Thank you for your inquiry. Our team will contact you within 1–2
              business days. This is a mockup — no email was sent.
            </p>
            <Button
              className="mt-6 bg-brand-navy hover:bg-brand-navy/90"
              render={<Link href="/consultancy" />}
            >
              Back to consultancy
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Consultancy", href: "/consultancy" },
          { label: "Request quote" },
        ]}
      />

      <h1 className="text-3xl font-bold">Request a quote</h1>
      <p className="mt-2 text-muted-foreground">
        Describe your project and we will prepare a detailed proposal.
      </p>

      <Card className="mt-8 corner-brackets">
        <CardContent className="space-y-4 p-6 sm:p-8">
          <div>
            <Label>Service type</Label>
            <Select>
              <SelectTrigger className="mt-1.5 w-full">
                <SelectValue placeholder="Select a service" />
              </SelectTrigger>
              <SelectContent>
                {serviceTypes.map((type) => (
                  <SelectItem key={type} value={type}>
                    {type}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="location">Site location</Label>
            <Input
              id="location"
              placeholder="Address, city, or area"
              className="mt-1.5"
            />
          </div>
          <div>
            <Label htmlFor="description">Project description</Label>
            <Textarea
              id="description"
              placeholder="Describe what you need — gate type, dimensions, access requirements..."
              className="mt-1.5 min-h-28"
            />
          </div>
          <div>
            <Label htmlFor="date">Preferred start date</Label>
            <Input id="date" type="date" className="mt-1.5" />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <Label htmlFor="name">Your name</Label>
              <Input id="name" className="mt-1.5" />
            </div>
            <div>
              <Label htmlFor="phone">Phone number</Label>
              <Input id="phone" className="mt-1.5" />
            </div>
          </div>
          <div>
            <Label htmlFor="email">Email address</Label>
            <Input id="email" type="email" className="mt-1.5" />
          </div>
          <Button
            className="w-full bg-brand-amber text-brand-navy hover:bg-brand-amber/90"
            size="lg"
            onClick={() => setSubmitted(true)}
          >
            Submit quote request
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
