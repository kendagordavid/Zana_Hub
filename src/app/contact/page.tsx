"use client";

import Image from "next/image";
import { useState } from "react";
import { CheckCircle2, Mail, MapPin, Phone } from "lucide-react";
import { siteImages } from "@/lib/media-paths";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <div className="mx-auto max-w-lg px-4 py-20">
        <Card className="corner-brackets">
          <CardContent className="p-8 text-center">
            <CheckCircle2 className="mx-auto size-16 text-emerald-500" />
            <h2 className="mt-4 text-2xl font-bold">Message sent!</h2>
            <p className="mt-2 text-muted-foreground">
              We will get back to you soon. This is a mockup — no message was
              sent.
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumbs
        items={[{ label: "Home", href: "/" }, { label: "Contact" }]}
      />

      <h1 className="text-3xl font-bold">Contact us</h1>
      <p className="mt-2 text-muted-foreground">
        Get in touch for courses, training, products, or technical services.
      </p>

      <div className="mt-10 grid gap-8 lg:grid-cols-2">
        <Card className="corner-brackets">
          <CardContent className="space-y-4 p-6 sm:p-8">
            <h2 className="text-lg font-semibold">Send a message</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <Label htmlFor="name">Name</Label>
                <Input id="name" className="mt-1.5" />
              </div>
              <div>
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" className="mt-1.5" />
              </div>
            </div>
            <div>
              <Label htmlFor="subject">Subject</Label>
              <Input id="subject" className="mt-1.5" />
            </div>
            <div>
              <Label htmlFor="message">Message</Label>
              <Textarea id="message" className="mt-1.5 min-h-28" />
            </div>
            <Button
              className="w-full bg-brand-navy hover:bg-brand-navy/90"
              onClick={() => setSubmitted(true)}
            >
              Send message
            </Button>
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card>
            <CardContent className="space-y-4 p-6">
              <h2 className="font-semibold">Contact information</h2>
              <div className="flex items-start gap-3 text-sm">
                <Phone className="mt-0.5 size-4 shrink-0 text-brand-cyan" />
                <div>
                  <p className="font-medium">Phone</p>
                  <p className="text-muted-foreground">+254 700 123 456</p>
                </div>
              </div>
              <div className="flex items-start gap-3 text-sm">
                <Mail className="mt-0.5 size-4 shrink-0 text-brand-cyan" />
                <div>
                  <p className="font-medium">Email</p>
                  <p className="text-muted-foreground">info@zanahub.co.ke</p>
                </div>
              </div>
              <div className="flex items-start gap-3 text-sm">
                <MapPin className="mt-0.5 size-4 shrink-0 text-brand-cyan" />
                <div>
                  <p className="font-medium">Location</p>
                  <p className="text-muted-foreground">
                    Industrial Area, Nairobi, Kenya
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="relative aspect-video overflow-hidden rounded-sm border">
            <Image
              src={siteImages.contactLocation}
              alt="Nairobi city centre, with office blocks, traffic, and low industrial roofs"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
