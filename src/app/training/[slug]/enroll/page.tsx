"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { Stepper } from "@/components/shared/stepper";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { getTrainingProgram } from "@/lib/data";
import { formatPrice } from "@/lib/format";

const steps = [
  { label: "Personal details" },
  { label: "Program summary" },
  { label: "Payment" },
];

export default function EnrollPage() {
  const params = useParams<{ slug: string }>();
  const program = getTrainingProgram(params.slug);

  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState("mpesa");

  if (!program) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20 text-center">
        <p>Program not found.</p>
        <Button className="mt-4" render={<Link href="/training" />}>
          Back to training
        </Button>
      </div>
    );
  }

  const intakeDate = new Date(program.nextIntake).toLocaleDateString("en-KE", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  if (submitted) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-10 sm:px-6 lg:px-8">
        <Card className="corner-brackets">
          <CardContent className="p-8 text-center">
            <CheckCircle2 className="mx-auto size-16 text-brand-neon-deep" />
            <h2 className="mt-4 text-2xl font-bold">Enrollment confirmed!</h2>
            <p className="mt-2 text-muted-foreground">
              You are enrolled in <strong>{program.title}</strong> starting{" "}
              {intakeDate}. This is a mockup — no payment was processed.
            </p>
            <Button
              className="mt-6 bg-brand-navy hover:bg-brand-navy/90"
              render={<Link href="/training" />}
            >
              Back to training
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
          { label: "Training", href: "/training" },
          { label: program.title, href: `/training/${program.slug}` },
          { label: "Enroll" },
        ]}
      />
      <h1 className="text-3xl font-bold">Program enrollment</h1>
      <p className="mt-2 text-muted-foreground">
        Enroll in {program.title} — {intakeDate}
      </p>

      <div className="mt-8">
        <Stepper steps={steps} currentStep={step} />
        <Card className="corner-brackets">
          <CardContent className="p-6 sm:p-8">
            {step === 1 && (
              <div className="space-y-4">
                <h2 className="text-lg font-semibold">Personal details</h2>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <Label htmlFor="firstName">First name</Label>
                    <Input id="firstName" className="mt-1.5" />
                  </div>
                  <div>
                    <Label htmlFor="lastName">Last name</Label>
                    <Input id="lastName" className="mt-1.5" />
                  </div>
                </div>
                <div>
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" type="email" className="mt-1.5" />
                </div>
                <div>
                  <Label htmlFor="phone">Phone</Label>
                  <Input id="phone" className="mt-1.5" />
                </div>
                <div>
                  <Label htmlFor="company">Company (optional)</Label>
                  <Input id="company" className="mt-1.5" />
                </div>
                <Button
                  className="bg-brand-navy hover:bg-brand-navy/90"
                  onClick={() => setStep(2)}
                >
                  Continue
                </Button>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-4">
                <h2 className="text-lg font-semibold">Program summary</h2>
                <div className="rounded-lg border bg-muted/50 p-4">
                  <p className="font-semibold">{program.title}</p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {intakeDate} · {program.location}
                  </p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {program.durationDays} days · {program.certification}
                  </p>
                  <p className="mt-3 text-2xl font-bold text-brand-navy">
                    {formatPrice(program.price)}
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

            {step === 3 && (
              <div className="space-y-4">
                <h2 className="text-lg font-semibold">Payment method</h2>
                <RadioGroup
                  value={paymentMethod}
                  onValueChange={setPaymentMethod}
                  className="space-y-3"
                >
                  <label className="flex cursor-pointer items-center gap-3 rounded-lg border p-4">
                    <RadioGroupItem value="mpesa" />
                    <div>
                      <p className="font-medium">M-Pesa / Mobile money</p>
                      <p className="text-sm text-muted-foreground">
                        STK push payment
                      </p>
                    </div>
                  </label>
                  <label className="flex cursor-pointer items-center gap-3 rounded-lg border p-4">
                    <RadioGroupItem value="card" />
                    <div>
                      <p className="font-medium">Credit / Debit card</p>
                    </div>
                  </label>
                  <label className="flex cursor-pointer items-center gap-3 rounded-lg border p-4">
                    <RadioGroupItem value="bank" />
                    <div>
                      <p className="font-medium">Bank transfer</p>
                    </div>
                  </label>
                </RadioGroup>
                <div className="rounded-lg border bg-brand-navy/5 p-4">
                  <div className="flex justify-between font-bold">
                    <span>Total</span>
                    <span className="text-brand-navy">
                      {formatPrice(program.price)}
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
                    Complete enrollment
                  </Button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
