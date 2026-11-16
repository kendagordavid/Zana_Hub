"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Banknote,
  CheckCircle2,
  CreditCard,
  Info,
  Loader2,
  Smartphone,
} from "lucide-react";
import { Stepper } from "@/components/shared/stepper";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  createReference,
  getAmountDue,
  instalmentDeposits,
  normalizeKenyanPhone,
  validateLearner,
  type Enrollment,
  type FieldErrors,
  type LearnerDetails,
  type PaymentMethod,
  type PaymentPlan,
} from "@/lib/enrollments";
import { formatPrice } from "@/lib/format";
import { useEnrollments } from "@/lib/use-enrollments";
import { cn } from "@/lib/utils";

export type RegistrationCourse = {
  slug: string;
  title: string;
  price: number;
  duration: string;
  modules: number;
  instructor: string;
  image: string;
  /** Where "Start learning" goes after registering */
  startHref: string;
};

const steps = [{ label: "Your details" }, { label: "Course" }, { label: "Payment" }];

const paymentMethods: { value: PaymentMethod; title: string; text: string; icon: typeof Smartphone }[] = [
  { value: "mpesa", title: "M-Pesa", text: "Get a payment prompt on your phone", icon: Smartphone },
  { value: "card", title: "Debit or credit card", text: "Visa and Mastercard", icon: CreditCard },
  { value: "bank", title: "Bank transfer", text: "We email you our bank details and your reference", icon: Banknote },
];

const learnerFields: { key: keyof LearnerDetails; label: string; type: string; autoComplete: string; placeholder: string }[] = [
  { key: "firstName", label: "First name", type: "text", autoComplete: "given-name", placeholder: "e.g. Wanjiru" },
  { key: "lastName", label: "Last name", type: "text", autoComplete: "family-name", placeholder: "e.g. Kamau" },
  { key: "email", label: "Email address", type: "email", autoComplete: "email", placeholder: "e.g. wanjiru@gmail.com" },
  { key: "phone", label: "Mobile number", type: "tel", autoComplete: "tel", placeholder: "e.g. 0712 345 678" },
];

const fieldClass = "mt-2 h-11 bg-background";

/**
 * Three-step course registration: details → course → payment.
 * Validates each step, saves the enrollment so it appears on the dashboard,
 * and shows a reference number when done.
 */
export function CourseRegistration({
  courses,
  initialSlug,
  prefill,
}: {
  courses: RegistrationCourse[];
  initialSlug: string;
  prefill: Partial<LearnerDetails>;
}) {
  const { enrollments, enroll } = useEnrollments();
  const [step, setStep] = useState(1);
  const [details, setDetails] = useState<LearnerDetails>({
    firstName: prefill.firstName ?? "",
    lastName: prefill.lastName ?? "",
    email: prefill.email ?? "",
    phone: "",
  });
  const [errors, setErrors] = useState<FieldErrors<LearnerDetails>>({});
  const [courseSlug, setCourseSlug] = useState(initialSlug);
  const [method, setMethod] = useState<PaymentMethod>("mpesa");
  const [plan, setPlan] = useState<PaymentPlan>("full");
  const [mpesaNumber, setMpesaNumber] = useState("");
  const [mpesaError, setMpesaError] = useState<string>();
  const [processing, setProcessing] = useState(false);
  const [confirmed, setConfirmed] = useState<Enrollment | null>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const isFirstRender = useRef(true);

  const course = courses.find((item) => item.slug === courseSlug) ?? courses[0];
  const deposit = instalmentDeposits[course.slug];
  const amountDue = getAmountDue(course.slug, course.price, plan);
  const alreadyEnrolled = enrollments.find((item) => item.courseSlug === course.slug);

  // Bring the new step's heading into view and focus it for screen readers
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    headingRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    headingRef.current?.focus({ preventScroll: true });
  }, [step, confirmed]);

  function updateDetail(key: keyof LearnerDetails, value: string) {
    setDetails((current) => ({ ...current, [key]: value }));
    if (errors[key]) setErrors((current) => ({ ...current, [key]: undefined }));
  }

  function submitDetails(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const found = validateLearner(details);
    setErrors(found);
    const firstInvalid = learnerFields.find((field) => found[field.key]);
    if (firstInvalid) {
      document.getElementById(`reg-${firstInvalid.key}`)?.focus();
      return;
    }
    if (!mpesaNumber) setMpesaNumber(details.phone);
    setStep(2);
  }

  function selectCourse(slug: string) {
    setCourseSlug(slug);
    if (!instalmentDeposits[slug]) setPlan("full");
    // Keep the address in sync so a refresh or shared link keeps the course
    const url = new URL(window.location.href);
    url.searchParams.set("course", slug);
    window.history.replaceState(null, "", url);
  }

  async function submitPayment(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (method === "mpesa" && !normalizeKenyanPhone(mpesaNumber)) {
      setMpesaError("Enter the M-Pesa number to send the payment prompt to, e.g. 0712 345 678.");
      document.getElementById("reg-mpesa")?.focus();
      return;
    }
    setProcessing(true);
    // TODO: call the payment provider (e.g. M-Pesa Daraja STK push) and wait for confirmation.
    await new Promise((resolve) => setTimeout(resolve, 1200));
    const enrollment: Enrollment = {
      reference: createReference(),
      courseSlug: course.slug,
      courseTitle: course.title,
      learner: { ...details, phone: normalizeKenyanPhone(details.phone) ?? details.phone },
      method,
      plan,
      amountDue,
      total: course.price,
      createdAt: new Date().toISOString(),
    };
    enroll(enrollment);
    setConfirmed(enrollment);
    setProcessing(false);
  }

  if (confirmed) {
    const balance = confirmed.total - confirmed.amountDue;
    return (
      <div className="rounded-3xl border border-border bg-card p-6 text-center shadow-[var(--shadow-md)] sm:p-10" role="status">
        <span className="neon-ring mx-auto flex size-16 items-center justify-center rounded-full bg-brand-neon text-brand-navy">
          <CheckCircle2 className="size-8" aria-hidden />
        </span>
        <h2 ref={headingRef} tabIndex={-1} className="mt-6 text-2xl text-brand-primary outline-none">
          You&apos;re registered, {confirmed.learner.firstName}!
        </h2>
        <p className="mt-2 text-muted-foreground">
          {confirmed.courseTitle} has been added to your dashboard.
        </p>

        <dl className="mx-auto mt-8 max-w-sm divide-y divide-border rounded-2xl border border-border text-left text-sm">
          {[
            ["Reference", confirmed.reference],
            ["Paid now", formatPrice(confirmed.amountDue)],
            ...(balance > 0 ? [["Balance before practical Saturday", formatPrice(balance)]] : []),
            ["Payment method", paymentMethods.find((item) => item.value === confirmed.method)?.title ?? ""],
            ["Confirmation sent to", confirmed.learner.email],
          ].map(([label, value]) => (
            <div key={label} className="flex justify-between gap-4 px-4 py-3">
              <dt className="text-muted-foreground">{label}</dt>
              <dd className={cn("text-right font-semibold", label === "Reference" && "font-mono")}>{value}</dd>
            </div>
          ))}
        </dl>

        <p className="mx-auto mt-6 flex max-w-sm items-start gap-2 rounded-xl bg-secondary p-3 text-left text-xs text-muted-foreground">
          <Info className="mt-0.5 size-4 shrink-0" aria-hidden />
          Preview mode: no money was charged and no email was sent. Live M-Pesa and card payments are connected before launch.
        </p>

        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Button className="btn-primary h-11 px-5 font-semibold" render={<Link href={course.startHref} />}>
            Start learning
            <ArrowRight className="size-4" />
          </Button>
          <Button variant="outline" className="h-11 px-5" render={<Link href="/learn/dashboard" />}>
            Go to my dashboard
          </Button>
        </div>
      </div>
    );
  }

  return (
    <>
      <Stepper steps={steps} currentStep={step} />

      <div className="rounded-3xl border border-border bg-card p-6 shadow-[var(--shadow-md)] sm:p-8">
        {step === 1 && (
          <form noValidate onSubmit={submitDetails} className="space-y-5">
            <h2 ref={headingRef} tabIndex={-1} className="text-xl text-brand-primary outline-none">
              Your details
            </h2>
            <div className="grid gap-5 sm:grid-cols-2">
              {learnerFields.map((field) => (
                <div key={field.key} className={cn(field.key === "email" && "sm:col-span-2")}>
                  <Label htmlFor={`reg-${field.key}`}>{field.label}</Label>
                  <Input
                    id={`reg-${field.key}`}
                    type={field.type}
                    autoComplete={field.autoComplete}
                    placeholder={field.placeholder}
                    value={details[field.key]}
                    onChange={(event) => updateDetail(field.key, event.target.value)}
                    aria-invalid={Boolean(errors[field.key])}
                    aria-describedby={errors[field.key] ? `reg-${field.key}-error` : undefined}
                    className={fieldClass}
                  />
                  {errors[field.key] && (
                    <p id={`reg-${field.key}-error`} className="mt-1.5 text-sm text-destructive">
                      {errors[field.key]}
                    </p>
                  )}
                </div>
              ))}
            </div>
            <Button type="submit" className="btn-primary h-11 px-5 font-semibold">
              Continue
              <ArrowRight className="size-4" />
            </Button>
          </form>
        )}

        {step === 2 && (
          <div className="space-y-5">
            <h2 ref={headingRef} tabIndex={-1} className="text-xl text-brand-primary outline-none">
              Choose your course
            </h2>
            <div>
              <Label htmlFor="reg-course">Course</Label>
              <Select
                value={course.slug}
                onValueChange={(value) => value && selectCourse(String(value))}
                items={Object.fromEntries(courses.map((item) => [item.slug, `${item.title} — ${formatPrice(item.price)}`]))}
              >
                <SelectTrigger id="reg-course" className="mt-2 h-11 w-full bg-background">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {courses.map((item) => (
                    <SelectItem key={item.slug} value={item.slug}>
                      {item.title} — {formatPrice(item.price)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="flex gap-4 rounded-2xl border border-border bg-secondary/60 p-4">
              <div className="relative size-20 shrink-0 overflow-hidden rounded-xl">
                <Image src={course.image} alt="" fill className="object-cover" sizes="80px" />
              </div>
              <div className="min-w-0">
                <p className="font-semibold text-brand-primary">{course.title}</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  {course.duration} · {course.modules} modules · {course.instructor}
                </p>
                <p className="mt-2 font-heading text-2xl font-bold">{formatPrice(course.price)}</p>
              </div>
            </div>

            {alreadyEnrolled && (
              <p className="flex items-start gap-2 rounded-xl border border-brand-neon-deep/30 bg-brand-neon-tint p-3 text-sm">
                <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-brand-neon-deep" aria-hidden />
                <span>
                  You already registered for this course (ref {alreadyEnrolled.reference}).{" "}
                  <Link href="/learn/dashboard" className="font-semibold text-brand-primary underline">
                    Open your dashboard
                  </Link>{" "}
                  or choose another course.
                </span>
              </p>
            )}

            <div className="flex gap-3">
              <Button variant="outline" className="h-11 px-5" onClick={() => setStep(1)}>
                <ArrowLeft className="size-4" />
                Back
              </Button>
              <Button className="btn-primary h-11 px-5 font-semibold" disabled={Boolean(alreadyEnrolled)} onClick={() => setStep(3)}>
                Continue to payment
                <ArrowRight className="size-4" />
              </Button>
            </div>
          </div>
        )}

        {step === 3 && (
          <form noValidate onSubmit={submitPayment} className="space-y-6">
            <h2 ref={headingRef} tabIndex={-1} className="text-xl text-brand-primary outline-none">
              Payment
            </h2>

            {deposit && (
              <fieldset>
                <legend className="text-sm font-medium">How would you like to pay?</legend>
                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  {([
                    ["full", "Pay in full", formatPrice(course.price)],
                    ["deposit", "Pay a deposit", `${formatPrice(deposit)} now, ${formatPrice(course.price - deposit)} later`],
                  ] as const).map(([value, title, text]) => (
                    <label
                      key={value}
                      className={cn(
                        "cursor-pointer rounded-xl border p-4 transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring",
                        plan === value ? "border-brand-primary bg-accent" : "border-border hover:border-brand-primary/40",
                      )}
                    >
                      <input type="radio" name="plan" value={value} checked={plan === value} onChange={() => setPlan(value)} className="sr-only" />
                      <span className="block font-semibold">{title}</span>
                      <span className="mt-0.5 block text-sm text-muted-foreground">{text}</span>
                    </label>
                  ))}
                </div>
              </fieldset>
            )}

            <fieldset>
              <legend className="text-sm font-medium">Payment method</legend>
              <div className="mt-3 space-y-3">
                {paymentMethods.map((option) => (
                  <label
                    key={option.value}
                    className={cn(
                      "flex cursor-pointer items-center gap-4 rounded-xl border p-4 transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring",
                      method === option.value ? "border-brand-primary bg-accent" : "border-border hover:border-brand-primary/40",
                    )}
                  >
                    <input
                      type="radio"
                      name="method"
                      value={option.value}
                      checked={method === option.value}
                      onChange={() => setMethod(option.value)}
                      className="sr-only"
                    />
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-background text-brand-primary">
                      <option.icon className="size-5" aria-hidden />
                    </span>
                    <span>
                      <span className="block font-semibold">{option.title}</span>
                      <span className="block text-sm text-muted-foreground">{option.text}</span>
                    </span>
                    <span
                      aria-hidden
                      className={cn(
                        "ml-auto size-5 shrink-0 rounded-full border-2",
                        method === option.value ? "border-brand-primary bg-brand-primary shadow-[inset_0_0_0_3px_white]" : "border-border",
                      )}
                    />
                  </label>
                ))}
              </div>
            </fieldset>

            {method === "mpesa" && (
              <div>
                <Label htmlFor="reg-mpesa">M-Pesa number</Label>
                <Input
                  id="reg-mpesa"
                  type="tel"
                  autoComplete="tel"
                  value={mpesaNumber}
                  onChange={(event) => {
                    setMpesaNumber(event.target.value);
                    setMpesaError(undefined);
                  }}
                  aria-invalid={Boolean(mpesaError)}
                  aria-describedby={mpesaError ? "reg-mpesa-error" : undefined}
                  className={fieldClass}
                />
                {mpesaError && (
                  <p id="reg-mpesa-error" className="mt-1.5 text-sm text-destructive">
                    {mpesaError}
                  </p>
                )}
              </div>
            )}

            <dl className="rounded-2xl bg-secondary/60 p-4 text-sm">
              <div className="flex justify-between">
                <dt className="text-muted-foreground">{course.title}</dt>
                <dd>{formatPrice(course.price)}</dd>
              </div>
              {amountDue < course.price && (
                <div className="mt-2 flex justify-between">
                  <dt className="text-muted-foreground">Balance due later</dt>
                  <dd>{formatPrice(course.price - amountDue)}</dd>
                </div>
              )}
              <div className="mt-3 flex justify-between border-t border-border pt-3 text-base font-bold">
                <dt>Pay now</dt>
                <dd className="text-brand-primary">{formatPrice(amountDue)}</dd>
              </div>
            </dl>

            <div className="flex gap-3">
              <Button type="button" variant="outline" className="h-11 px-5" onClick={() => setStep(2)} disabled={processing}>
                <ArrowLeft className="size-4" />
                Back
              </Button>
              <Button type="submit" className="btn-accent h-11 px-5 font-semibold" disabled={processing}>
                {processing ? (
                  <>
                    <Loader2 className="size-4 animate-spin" aria-hidden />
                    Confirming…
                  </>
                ) : (
                  <>Pay {formatPrice(amountDue)} and register</>
                )}
              </Button>
            </div>
          </form>
        )}
      </div>
    </>
  );
}
