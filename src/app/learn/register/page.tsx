"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { Stepper } from "@/components/shared/stepper";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { courses, getCourse } from "@/lib/data";
import { formatPrice } from "@/lib/format";

const steps = [
  { label: "Personal details" },
  { label: "Course summary" },
  { label: "Payment" },
];

function RegisterForm() {
  const searchParams = useSearchParams();
  const courseSlug = searchParams.get("course") ?? courses[0]?.slug;
  const course = getCourse(courseSlug) ?? courses[0];

  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState("mpesa");

  if (submitted) {
    return (
      <Card className="mx-auto max-w-lg corner-brackets">
        <CardContent className="p-8 text-center">
          <CheckCircle2 className="mx-auto size-16 text-emerald-500" />
          <h2 className="mt-4 text-2xl font-bold">Registration successful!</h2>
          <p className="mt-2 text-muted-foreground">
            Your enrollment in <strong>{course?.title}</strong> is confirmed.
            This is a mockup — no payment was processed.
          </p>
          <Button
            className="mt-6 bg-brand-navy hover:bg-brand-navy/90"
            render={<Link href="/learn/dashboard" />}
          >
            Go to dashboard
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <>
      <Stepper steps={steps} currentStep={step} />

      <Card className="corner-brackets">
        <CardContent className="p-6 sm:p-8">
          {step === 1 && (
            <div className="space-y-4">
              <h2 className="text-lg font-semibold">Personal details</h2>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <Label htmlFor="firstName">First name</Label>
                  <Input id="firstName" placeholder="John" className="mt-1.5" />
                </div>
                <div>
                  <Label htmlFor="lastName">Last name</Label>
                  <Input id="lastName" placeholder="Doe" className="mt-1.5" />
                </div>
              </div>
              <div>
                <Label htmlFor="email">Email address</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="john@example.com"
                  className="mt-1.5"
                />
              </div>
              <div>
                <Label htmlFor="phone">Phone number</Label>
                <Input
                  id="phone"
                  placeholder="+254 7XX XXX XXX"
                  className="mt-1.5"
                />
              </div>
              <Button
                className="mt-2 bg-brand-navy hover:bg-brand-navy/90"
                onClick={() => setStep(2)}
              >
                Continue
              </Button>
            </div>
          )}

          {step === 2 && course && (
            <div className="space-y-4">
              <h2 className="text-lg font-semibold">Course selection</h2>
              <div>
                <Label>Select course</Label>
                <Select defaultValue={course.slug}>
                  <SelectTrigger className="mt-1.5 w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {courses.map((c) => (
                      <SelectItem key={c.slug} value={c.slug}>
                        {c.title} — {formatPrice(c.price)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="rounded-lg border bg-muted/50 p-4">
                <p className="font-semibold">{course.title}</p>
                <p className="text-sm text-muted-foreground">
                  {course.duration} · {course.modules} modules ·{" "}
                  {course.instructor}
                </p>
                <p className="mt-3 text-2xl font-bold text-brand-navy">
                  {formatPrice(course.price)}
                </p>
              </div>
              <div className="flex gap-3">
                <Button variant="outline" onClick={() => setStep(1)}>
                  Back
                </Button>
                <Button
                  className="bg-brand-navy hover:bg-brand-navy/90"
                  onClick={() => setStep(3)}
                >
                  Continue to payment
                </Button>
              </div>
            </div>
          )}

          {step === 3 && course && (
            <div className="space-y-4">
              <h2 className="text-lg font-semibold">Payment method</h2>
              <p className="text-sm text-muted-foreground">
                Select how you would like to pay. This is a visual mockup only.
              </p>
              <RadioGroup
                value={paymentMethod}
                onValueChange={setPaymentMethod}
                className="space-y-3"
              >
                <label className="flex cursor-pointer items-center gap-3 rounded-lg border p-4 has-[[data-checked]]:border-brand-amber has-[[data-checked]]:bg-brand-amber/5">
                  <RadioGroupItem value="mpesa" />
                  <div>
                    <p className="font-medium">M-Pesa / Mobile money</p>
                    <p className="text-sm text-muted-foreground">
                      Pay via STK push to your phone
                    </p>
                  </div>
                </label>
                <label className="flex cursor-pointer items-center gap-3 rounded-lg border p-4 has-[[data-checked]]:border-brand-amber has-[[data-checked]]:bg-brand-amber/5">
                  <RadioGroupItem value="card" />
                  <div>
                    <p className="font-medium">Credit / Debit card</p>
                    <p className="text-sm text-muted-foreground">
                      Visa, Mastercard accepted
                    </p>
                  </div>
                </label>
                <label className="flex cursor-pointer items-center gap-3 rounded-lg border p-4 has-[[data-checked]]:border-brand-amber has-[[data-checked]]:bg-brand-amber/5">
                  <RadioGroupItem value="bank" />
                  <div>
                    <p className="font-medium">Bank transfer</p>
                    <p className="text-sm text-muted-foreground">
                      Pay via bank deposit or EFT
                    </p>
                  </div>
                </label>
              </RadioGroup>
              <div className="rounded-lg border bg-brand-navy/5 p-4">
                <div className="flex justify-between text-sm">
                  <span>Course fee</span>
                  <span>{formatPrice(course.price)}</span>
                </div>
                <div className="mt-2 flex justify-between border-t pt-2 font-bold">
                  <span>Total</span>
                  <span className="text-brand-navy">
                    {formatPrice(course.price)}
                  </span>
                </div>
              </div>
              <div className="flex gap-3">
                <Button variant="outline" onClick={() => setStep(2)}>
                  Back
                </Button>
                <Button
                  className="bg-brand-amber text-brand-navy hover:bg-brand-amber/90"
                  onClick={() => setSubmitted(true)}
                >
                  Complete registration
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </>
  );
}

export default function RegisterPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Learn", href: "/learn" },
          { label: "Register & Pay" },
        ]}
      />
      <h1 className="text-3xl font-bold">Course registration</h1>
      <p className="mt-2 text-muted-foreground">
        Complete the steps below to register and pay for your course.
      </p>
      <div className="mt-8">
        <Suspense fallback={<div className="h-96 animate-pulse rounded-lg bg-muted" />}>
          <RegisterForm />
        </Suspense>
      </div>
    </div>
  );
}
