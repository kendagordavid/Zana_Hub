/**
 * Course registration rules: validation, Kenyan phone numbers, payment plans,
 * and the enrollment record kept for each learner and course.
 * Pure functions only, so they can be unit tested and used on both the
 * registration form and the server.
 */

export type PaymentMethod = "mpesa" | "bank";
export type PaymentPlan = "full" | "deposit";
/** "active" once payment is confirmed; the course's lessons unlock then. */
export type EnrollmentStatus = "pending" | "active";

export type LearnerDetails = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
};

export type Enrollment = {
  reference: string;
  courseSlug: string;
  learner: LearnerDetails;
  method: PaymentMethod;
  plan: PaymentPlan;
  /** Amount that unlocks the course (the deposit, or the full fee) */
  amountDue: number;
  amountPaid: number;
  total: number;
  status: EnrollmentStatus;
  createdAt: string;
};

export type FieldErrors<T> = Partial<Record<keyof T, string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * Accepts the ways Kenyans write mobile numbers (0712 345 678, 712345678,
 * +254 712 345 678, 254712345678) and returns +2547XXXXXXXX / +2541XXXXXXXX,
 * or null if it is not a Kenyan mobile number.
 */
export function normalizeKenyanPhone(input: string): string | null {
  const digits = input.replace(/[\s()-]/g, "");
  const match = digits.match(/^(?:\+?254|0)?([17]\d{8})$/);
  return match ? `+254${match[1]}` : null;
}

export function isPaymentMethod(value: unknown): value is PaymentMethod {
  return value === "mpesa" || value === "bank";
}

export function isPaymentPlan(value: unknown): value is PaymentPlan {
  return value === "full" || value === "deposit";
}

export function validateLearner(details: LearnerDetails): FieldErrors<LearnerDetails> {
  const errors: FieldErrors<LearnerDetails> = {};
  if (details.firstName.trim().length < 2) errors.firstName = "Enter your first name.";
  if (details.lastName.trim().length < 2) errors.lastName = "Enter your last name.";
  if (!EMAIL_PATTERN.test(details.email.trim())) errors.email = "Enter a valid email address, e.g. jane@gmail.com.";
  if (!normalizeKenyanPhone(details.phone)) {
    errors.phone = "Enter a Kenyan mobile number, e.g. 0712 345 678.";
  }
  return errors;
}

/** Courses that can be paid in two instalments, with the deposit due upfront. */
export const instalmentDeposits: Record<string, number> = {
  "gate-automation": 25_000,
};

export function getAmountDue(courseSlug: string, price: number, plan: PaymentPlan) {
  const deposit = instalmentDeposits[courseSlug];
  return plan === "deposit" && deposit ? deposit : price;
}

/** Short, readable reference such as ZH-261116-K7Q4 (date + 4 random chars). */
export function createReference(date = new Date(), random = Math.random) {
  const stamp = date.toISOString().slice(2, 10).replaceAll("-", "");
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const suffix = Array.from({ length: 4 }, () => alphabet[Math.floor(random() * alphabet.length)]).join("");
  return `ZH-${stamp}-${suffix}`;
}
