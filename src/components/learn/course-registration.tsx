"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Banknote,
  CheckCircle2,
  Info,
  Loader2,
  Smartphone,
} from "lucide-react";
import {
  checkCoursePayment,
  startCoursePayment,
  type PaymentState,
} from "@/app/learn/register/actions";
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
import { bankTransferDetails } from "@/lib/site";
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
  { value: "bank", title: "Bank transfer", text: "Lessons unlock once we confirm the transfer", icon: Banknote },
];

const learnerFields: { key: keyof LearnerDetails; label: string; type: string; autoComplete: string; placeholder: string }[] = [
  { key: "firstName", label: "First name", type: "text", autoComplete: "given-name", placeholder: "e.g. Wanjiru" },
  { key: "lastName", label: "Last name", type: "text", autoComplete: "family-name", placeholder: "e.g. Kamau" },
  { key: "email", label: "Email address", type: "email", autoComplete: "email", placeholder: "e.g. wanjiru@gmail.com" },
  { key: "phone", label: "Mobile number", type: "tel", autoComplete: "tel", placeholder: "e.g. 0712 345 678" },
];

const fieldClass = "mt-2 h-11 bg-background";

/* How often to ask whether the M-Pesa payment went through, and when to stop */
const POLL_INTERVAL_MS = 3_000;
const POLL_TIMEOUT_MS = 2 * 60_000;

function PreviewNotice({ className }: { className?: string }) {
  return (
    <p className={cn("flex items-start gap-2 rounded-xl bg-secondary p-3 text-left text-xs text-muted-foreground", className)}>
      <Info className="mt-0.5 size-4 shrink-0" aria-hidden />
      Preview mode: M-Pesa isn&apos;t connected yet, so no prompt is sent and nothing is charged. Payment confirms by
      itself after a few seconds; a number ending in 000 simulates a cancelled prompt.
    </p>
  );
}

/**
 * Three-step course registration: details → course → payment.
 * M-Pesa sends an STK prompt and waits for the server to confirm payment;
 * bank transfer registers the learner and shows where to pay.
 */
export function CourseRegistration({
  courses,
  initialSlug,
  prefill,
  enrollments,
  paymentsSimulated,
}: {
  courses: RegistrationCourse[];
  initialSlug: string;
  prefill: Partial<LearnerDetails>;
  /** The learner's existing enrollments */
  enrollments: Enrollment[];
  paymentsSimulated: boolean;
}) {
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
  const [paymentError, setPaymentError] = useState<string>();
  /** Reference of the registration whose M-Pesa prompt we are waiting on */
  const [waitingFor, setWaitingFor] = useState<string | null>(null);
  const [timedOut, setTimedOut] = useState(false);
  const [pollRound, setPollRound] = useState(0);
  const [confirmed, setConfirmed] = useState<Enrollment | null>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const isFirstRender = useRef(true);

  const course = courses.find((item) => item.slug === courseSlug) ?? courses[0];
  const deposit = instalmentDeposits[course.slug];
  const amountDue = getAmountDue(course.slug, course.price, plan);
  const existing = enrollments.find((item) => item.courseSlug === course.slug);

  // Bring the new step's heading into view and focus it for screen readers
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    headingRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    headingRef.current?.focus({ preventScroll: true });
  }, [step, confirmed, waitingFor]);

  // While the learner enters their PIN, keep asking the server until M-Pesa answers
  useEffect(() => {
    if (!waitingFor) return;
    let cancelled = false;
    let timer: ReturnType<typeof setTimeout>;
    const startedAt = Date.now();

    async function poll(reference: string) {
      const result = await checkCoursePayment(reference).catch(() => null); // offline: try again next time
      if (cancelled) return;
      if (result?.status === "active") {
        setWaitingFor(null);
        setConfirmed(result.enrollment);
      } else if (result?.status === "failed" || result?.status === "error") {
        setWaitingFor(null);
        setPaymentError(result.message);
      } else if (Date.now() - startedAt > POLL_TIMEOUT_MS) {
        setTimedOut(true);
      } else {
        timer = setTimeout(() => poll(reference), POLL_INTERVAL_MS);
      }
    }

    timer = setTimeout(() => poll(waitingFor), POLL_INTERVAL_MS);
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [waitingFor, pollRound]);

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
    setPaymentError(undefined);
    const result = await startCoursePayment({
      courseSlug: course.slug,
      learner: details,
      method,
      plan,
      mpesaPhone: mpesaNumber,
    }).catch(
      (): PaymentState => ({ status: "error", message: "Something went wrong. Check your connection and try again." }),
    );
    setProcessing(false);

    if (result.status === "active" || result.status === "bank-pending") {
      setConfirmed(result.enrollment);
    } else if (result.status === "awaiting-pin") {
      setTimedOut(false);
      setWaitingFor(result.reference);
    } else {
      setPaymentError(result.message);
    }
  }

  function checkAgain() {
    setTimedOut(false);
    setPollRound((round) => round + 1);
  }

  if (confirmed) {
    const confirmedCourse = courses.find((item) => item.slug === confirmed.courseSlug) ?? course;
    const isActive = confirmed.status === "active";
    const balance = confirmed.total - confirmed.amountPaid;
    const rows: [string, string][] = isActive
      ? [
          ["Reference", confirmed.reference],
          ["Paid", formatPrice(confirmed.amountPaid)],
          ...(balance > 0 ? [["Balance before practical Saturday", formatPrice(balance)] as [string, string]] : []),
          ["Payment method", paymentMethods.find((item) => item.value === confirmed.method)?.title ?? ""],
        ]
      : [
          ["Amount to pay", formatPrice(confirmed.amountDue)],
          ["Bank", bankTransferDetails.bank],
          ["Account name", bankTransferDetails.accountName],
          ["Account number", bankTransferDetails.accountNumber],
          ["Branch", bankTransferDetails.branch],
          ["Payment reference", confirmed.reference],
        ];

    return (
      <div className="rounded-3xl border border-border bg-card p-6 text-center shadow-md sm:p-10" role="status">
        {isActive ? (
          <span className="neon-ring mx-auto flex size-16 items-center justify-center rounded-full bg-brand-neon text-brand-navy">
            <CheckCircle2 className="size-8" aria-hidden />
          </span>
        ) : (
          <span className="mx-auto flex size-16 items-center justify-center rounded-full bg-accent text-brand-primary">
            <Banknote className="size-8" aria-hidden />
          </span>
        )}
        <h2 ref={headingRef} tabIndex={-1} className="mt-6 text-2xl text-brand-primary outline-none">
          {isActive ? `You're in, ${confirmed.learner.firstName}!` : `Almost there, ${confirmed.learner.firstName}`}
        </h2>
        <p className="mt-2 text-muted-foreground">
          {isActive
            ? `${confirmedCourse.title} is unlocked and on your dashboard.`
            : `Pay by bank transfer to unlock ${confirmedCourse.title}.`}
        </p>

        <dl className="mx-auto mt-8 max-w-sm divide-y divide-border rounded-2xl border border-border text-left text-sm">
          {rows.map(([label, value]) => (
            <div key={label} className="flex justify-between gap-4 px-4 py-3">
              <dt className="text-muted-foreground">{label}</dt>
              <dd className={cn("text-right font-semibold", label.endsWith("eference") && "font-mono")}>{value}</dd>
            </div>
          ))}
        </dl>

        {!isActive && (
          <p className="mx-auto mt-6 flex max-w-sm items-start gap-2 rounded-xl bg-secondary p-3 text-left text-xs text-muted-foreground">
            <Info className="mt-0.5 size-4 shrink-0" aria-hidden />
            Use your payment reference as the transfer description. Your lessons unlock once we confirm the money
            has arrived, usually within one working day.
          </p>
        )}

        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          {isActive && (
            <Button className="btn-primary h-11 px-5 font-semibold" render={<Link href={confirmedCourse.startHref} />}>
              Start learning
              <ArrowRight className="size-4" />
            </Button>
          )}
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

      <div className="rounded-3xl border border-border bg-card p-6 shadow-md sm:p-8">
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

            {existing?.status === "active" && (
              <p className="flex items-start gap-2 rounded-xl border border-brand-neon-deep/30 bg-brand-neon-tint p-3 text-sm">
                <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-brand-neon-deep" aria-hidden />
                <span>
                  You already have access to this course (ref {existing.reference}).{" "}
                  <Link href={course.startHref} className="font-semibold text-brand-primary underline">
                    Start learning
                  </Link>{" "}
                  or choose another course.
                </span>
              </p>
            )}
            {existing?.status === "pending" && (
              <p className="flex items-start gap-2 rounded-xl border border-border bg-secondary/60 p-3 text-sm">
                <Info className="mt-0.5 size-4 shrink-0 text-brand-primary" aria-hidden />
                <span>
                  You started registering for this course (ref {existing.reference}). Continue to finish your payment.
                </span>
              </p>
            )}

            <div className="flex gap-3">
              <Button variant="outline" className="h-11 px-5" onClick={() => setStep(1)}>
                <ArrowLeft className="size-4" />
                Back
              </Button>
              <Button
                className="btn-primary h-11 px-5 font-semibold"
                disabled={existing?.status === "active"}
                onClick={() => setStep(3)}
              >
                Continue to payment
                <ArrowRight className="size-4" />
              </Button>
            </div>
          </div>
        )}

        {step === 3 && waitingFor && (
          <div className="space-y-5 text-center" aria-live="polite">
            <span className="mx-auto flex size-16 items-center justify-center rounded-full bg-accent text-brand-primary">
              <Smartphone className="size-8" aria-hidden />
            </span>
            <h2 ref={headingRef} tabIndex={-1} className="text-xl text-brand-primary outline-none">
              Check your phone
            </h2>
            <p className="mx-auto max-w-sm text-muted-foreground">
              We sent an M-Pesa prompt to <strong className="text-foreground">{mpesaNumber}</strong> for{" "}
              <strong className="text-foreground">{formatPrice(amountDue)}</strong>. Enter your M-Pesa PIN to finish.
            </p>
            {timedOut ? (
              <div className="mx-auto max-w-sm space-y-3">
                <p className="text-sm text-muted-foreground">
                  We haven&apos;t heard back from M-Pesa yet. If you entered your PIN, check again in a moment.
                </p>
                <Button className="btn-primary h-11 px-5 font-semibold" onClick={checkAgain}>
                  Check again
                </Button>
              </div>
            ) : (
              <p className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
                <Loader2 className="size-4 animate-spin" aria-hidden />
                Waiting for M-Pesa to confirm…
              </p>
            )}
            {paymentsSimulated && <PreviewNotice className="mx-auto max-w-sm" />}
            <Button variant="outline" className="h-11 px-5" onClick={() => setWaitingFor(null)}>
              <ArrowLeft className="size-4" />
              Change number or try again
            </Button>
          </div>
        )}

        {step === 3 && !waitingFor && (
          <form noValidate onSubmit={submitPayment} className="space-y-6">
            <h2 ref={headingRef} tabIndex={-1} className="text-xl text-brand-primary outline-none">
              Payment
            </h2>

            {paymentError && (
              <p role="alert" className="flex items-start gap-2 rounded-xl border border-destructive/30 bg-destructive/5 p-3 text-sm">
                <AlertCircle className="mt-0.5 size-4 shrink-0 text-destructive" aria-hidden />
                <span>{paymentError} You can try again below.</span>
              </p>
            )}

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

            {paymentsSimulated && method === "mpesa" && <PreviewNotice />}

            <div className="flex gap-3">
              <Button type="button" variant="outline" className="h-11 px-5" onClick={() => setStep(2)} disabled={processing}>
                <ArrowLeft className="size-4" />
                Back
              </Button>
              <Button type="submit" className="btn-accent h-11 px-5 font-semibold" disabled={processing}>
                {processing ? (
                  <>
                    <Loader2 className="size-4 animate-spin" aria-hidden />
                    {method === "mpesa" ? "Sending prompt…" : "Registering…"}
                  </>
                ) : method === "mpesa" ? (
                  <>Pay {formatPrice(amountDue)} with M-Pesa</>
                ) : (
                  <>Register and pay by bank</>
                )}
              </Button>
            </div>
          </form>
        )}
      </div>
    </>
  );
}
