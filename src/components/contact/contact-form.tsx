"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

const topics = [
  "Online courses",
  "Hands-on training",
  "Product order",
  "Installation or quote",
  "Maintenance contract",
  "Something else",
];

type Fields = { name: string; email: string; phone: string; topic: string; message: string };
type Errors = Partial<Record<keyof Fields, string>>;

const empty: Fields = { name: "", email: "", phone: "", topic: topics[0], message: "" };

function validate(fields: Fields): Errors {
  const errors: Errors = {};
  if (!fields.name.trim()) errors.name = "Enter your name.";
  if (!/^\S+@\S+\.\S+$/.test(fields.email.trim())) errors.email = "Enter a valid email address.";
  if (fields.phone.trim() && !/^\+?[\d\s-]{9,15}$/.test(fields.phone.trim())) {
    errors.phone = "Enter a valid phone number, for example 0712 345 678.";
  }
  if (fields.message.trim().length < 10) errors.message = "Tell us a little more (at least 10 characters).";
  return errors;
}

const fieldClass = "mt-2 h-11 bg-background";

export function ContactForm() {
  const [fields, setFields] = useState<Fields>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);

  function update<K extends keyof Fields>(key: K, value: Fields[K]) {
    setFields((current) => ({ ...current, [key]: value }));
    if (errors[key]) setErrors((current) => ({ ...current, [key]: undefined }));
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const found = validate(fields);
    setErrors(found);
    const firstInvalid = Object.keys(found)[0];
    if (firstInvalid) {
      document.getElementById(`contact-${firstInvalid}`)?.focus();
      return;
    }
    // TODO: send to an email service or API route when the backend is ready.
    setSent(true);
  }

  if (sent) {
    return (
      <div className="flex flex-col items-center py-12 text-center" role="status">
        <span className="flex size-16 items-center justify-center rounded-full bg-success/10">
          <CheckCircle2 className="size-8 text-success" aria-hidden />
        </span>
        <h2 className="mt-5 text-2xl text-brand-primary">Thanks, {fields.name.split(" ")[0]}</h2>
        <p className="mt-2 max-w-sm text-muted-foreground">
          Your message about “{fields.topic.toLowerCase()}” is ready for our team. We reply within one
          working day.
        </p>
        <p className="mt-3 text-caption text-muted-foreground">
          Preview mode: the form is not yet connected to email, so nothing was sent.
        </p>
        <Button
          variant="outline"
          className="mt-6"
          onClick={() => {
            setFields(empty);
            setSent(false);
          }}
        >
          Send another message
        </Button>
      </div>
    );
  }

  return (
    <form noValidate onSubmit={onSubmit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="name" label="Full name" error={errors.name}>
          <Input
            id="contact-name"
            autoComplete="name"
            value={fields.name}
            onChange={(e) => update("name", e.target.value)}
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? "contact-name-error" : undefined}
            placeholder="Wanjiru Kamau"
            className={fieldClass}
          />
        </Field>
        <Field id="email" label="Email" error={errors.email}>
          <Input
            id="contact-email"
            type="email"
            autoComplete="email"
            value={fields.email}
            onChange={(e) => update("email", e.target.value)}
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "contact-email-error" : undefined}
            placeholder="name@company.co.ke"
            className={fieldClass}
          />
        </Field>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="phone" label="Phone (optional)" error={errors.phone}>
          <Input
            id="contact-phone"
            type="tel"
            autoComplete="tel"
            value={fields.phone}
            onChange={(e) => update("phone", e.target.value)}
            aria-invalid={!!errors.phone}
            aria-describedby={errors.phone ? "contact-phone-error" : undefined}
            placeholder="0712 345 678"
            className={fieldClass}
          />
        </Field>
        <Field id="topic" label="What is it about?">
          <select
            id="contact-topic"
            value={fields.topic}
            onChange={(e) => update("topic", e.target.value)}
            className={cn(
              fieldClass,
              "w-full rounded-lg border border-input px-3 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50",
            )}
          >
            {topics.map((topic) => (
              <option key={topic}>{topic}</option>
            ))}
          </select>
        </Field>
      </div>
      <Field id="message" label="Message" error={errors.message}>
        <Textarea
          id="contact-message"
          value={fields.message}
          onChange={(e) => update("message", e.target.value)}
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? "contact-message-error" : undefined}
          placeholder="Tell us about your site, the course you are interested in, or the product you need."
          className="mt-2 min-h-36 bg-background"
        />
      </Field>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-caption text-muted-foreground">
          We use your details only to reply to this message.
        </p>
        <Button type="submit" size="lg" className="btn-primary btn-sheen h-11 px-6">
          Send message
          <Send className="size-4" />
        </Button>
      </div>
    </form>
  );
}

function Field({
  id,
  label,
  error,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <Label htmlFor={`contact-${id}`} className="font-medium text-brand-primary">
        {label}
      </Label>
      {children}
      {error && (
        <p id={`contact-${id}-error`} className="mt-1.5 text-sm text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}
