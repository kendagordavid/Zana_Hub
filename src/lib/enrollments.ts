/**
 * Course registration rules: validation, Kenyan phone numbers, payment plans,
 * and the enrollment record saved when a learner completes registration.
 * Pure functions only, so they can be unit tested and reused server-side
 * once enrollments are stored in the database.
 */

export type PaymentMethod = "mpesa" | "card" | "bank";
export type PaymentPlan = "full" | "deposit";

export type LearnerDetails = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
};

export type Enrollment = {
  reference: string;
  courseSlug: string;
  courseTitle: string;
  learner: LearnerDetails;
  method: PaymentMethod;
  plan: PaymentPlan;
  /** Amount due now (the deposit, or the full fee) */
  amountDue: number;
  total: number;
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

export function parseEnrollments(raw: string | null): Enrollment[] {
  if (!raw) return [];
  try {
    const value = JSON.parse(raw);
    return Array.isArray(value)
      ? value.filter((item): item is Enrollment => typeof item?.courseSlug === "string" && typeof item?.reference === "string")
      : [];
  } catch {
    return [];
  }
}

/** Adds an enrollment, replacing any earlier one for the same course. */
export function addEnrollment(list: Enrollment[], enrollment: Enrollment) {
  return [enrollment, ...list.filter((item) => item.courseSlug !== enrollment.courseSlug)];
}
