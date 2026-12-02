"use server";

import { requireAuth } from "@/lib/auth-guards";
import { getCourse } from "@/lib/data";
import { getEnrollmentStore } from "@/lib/enrollment-store";
import {
  getAmountDue,
  isPaymentMethod,
  isPaymentPlan,
  normalizeKenyanPhone,
  validateLearner,
  type Enrollment,
  type LearnerDetails,
  type PaymentMethod,
  type PaymentPlan,
} from "@/lib/enrollments";
import { describeStkResult } from "@/lib/mpesa";
import { queryStkPush, requestStkPush } from "@/lib/mpesa-client";

export type PaymentState =
  /** Prompt sent; the learner is entering their M-Pesa PIN */
  | { status: "awaiting-pin"; reference: string }
  /** Paid (or already paid before): the course is unlocked */
  | { status: "active"; enrollment: Enrollment }
  /** Registered to pay by bank transfer; unlocks once staff confirm it */
  | { status: "bank-pending"; enrollment: Enrollment }
  | { status: "failed"; reference: string; message: string }
  | { status: "error"; message: string };

export type StartPaymentInput = {
  courseSlug: string;
  learner: LearnerDetails;
  method: PaymentMethod;
  plan: PaymentPlan;
  mpesaPhone: string;
};

/** Leave Safaricom's callback time to arrive before asking Daraja directly. */
const QUERY_AFTER_MS = 8_000;
/** An open prompt this recent is reused rather than sending a second one. */
const REUSE_PROMPT_MS = 20_000;

/** Saves the registration and, for M-Pesa, sends the payment prompt to the learner's phone. */
export async function startCoursePayment(input: StartPaymentInput): Promise<PaymentState> {
  const { user } = await requireAuth();

  // Price and course come from our data, never from the browser
  const course = getCourse(String(input.courseSlug));
  if (!course) return { status: "error", message: "That course is no longer available." };
  if (!isPaymentMethod(input.method) || !isPaymentPlan(input.plan)) {
    return { status: "error", message: "Choose how you'd like to pay." };
  }
  const learner = {
    firstName: String(input.learner?.firstName ?? "").trim(),
    lastName: String(input.learner?.lastName ?? "").trim(),
    email: String(input.learner?.email ?? "").trim(),
    phone: String(input.learner?.phone ?? ""),
  };
  if (Object.keys(validateLearner(learner)).length > 0) {
    return { status: "error", message: "Some of your details need fixing. Go back and check them." };
  }
  const mpesaPhone = normalizeKenyanPhone(String(input.mpesaPhone ?? ""));
  if (input.method === "mpesa" && !mpesaPhone) {
    return { status: "error", message: "Enter the M-Pesa number to send the payment prompt to." };
  }

  const store = await getEnrollmentStore();
  const enrollment = await store.savePendingEnrollment(user.id, {
    courseSlug: course.slug,
    learner: { ...learner, phone: normalizeKenyanPhone(learner.phone)! },
    method: input.method,
    plan: input.plan,
    total: course.price,
    amountDue: getAmountDue(course.slug, course.price, input.plan),
  });
  if (enrollment.status === "active") return { status: "active", enrollment };
  if (enrollment.method === "bank") return { status: "bank-pending", enrollment };

  const latest = await store.getLatestMpesaPayment(enrollment.reference);
  if (
    latest?.status === "pending" &&
    latest.amount === enrollment.amountDue &&
    latest.phone === mpesaPhone &&
    Date.now() - Date.parse(latest.createdAt) < REUSE_PROMPT_MS
  ) {
    return { status: "awaiting-pin", reference: enrollment.reference };
  }

  try {
    const prompt = await requestStkPush({
      phone: mpesaPhone!,
      amount: enrollment.amountDue,
      reference: enrollment.reference,
      description: "Course fee",
    });
    await store.addMpesaPayment({
      checkoutRequestId: prompt.checkoutRequestId,
      merchantRequestId: prompt.merchantRequestId,
      enrollmentReference: enrollment.reference,
      phone: mpesaPhone!,
      amount: enrollment.amountDue,
    });
  } catch (error) {
    console.error("M-Pesa STK push failed", error);
    return { status: "error", message: "We couldn't reach M-Pesa just now. Please try again in a minute." };
  }
  return { status: "awaiting-pin", reference: enrollment.reference };
}

/** Polled by the registration form until the M-Pesa payment succeeds or fails. */
export async function checkCoursePayment(reference: string): Promise<PaymentState> {
  const { user } = await requireAuth();
  const store = await getEnrollmentStore();
  const enrollment = await store.getEnrollment(user.id, String(reference));
  if (!enrollment) return { status: "error", message: "We couldn't find that registration." };
  if (enrollment.status === "active") return { status: "active", enrollment };

  let payment = await store.getLatestMpesaPayment(enrollment.reference);
  if (!payment) return { status: "error", message: "No M-Pesa payment was started for this registration." };

  // No callback yet (it can't reach localhost, or is just slow): ask Daraja
  if (payment.status === "pending" && Date.now() - Date.parse(payment.createdAt) > QUERY_AFTER_MS) {
    try {
      const outcome = await queryStkPush(payment.checkoutRequestId);
      if (outcome.state === "done") {
        payment =
          (await store.settleMpesaPayment(payment.checkoutRequestId, {
            paid: outcome.resultCode === 0,
            resultCode: outcome.resultCode,
            resultDesc: outcome.resultDesc,
          })) ?? payment;
      }
    } catch (error) {
      console.error("M-Pesa STK query failed", error);
    }
  }

  if (payment.status === "paid") {
    return { status: "active", enrollment: (await store.getEnrollment(user.id, enrollment.reference)) ?? enrollment };
  }
  if (payment.status === "failed") {
    return { status: "failed", reference: enrollment.reference, message: describeStkResult(payment.resultCode ?? -1) };
  }
  return { status: "awaiting-pin", reference: enrollment.reference };
}
