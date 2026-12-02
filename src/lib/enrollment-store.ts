import "server-only";

import { randomInt } from "node:crypto";
import { connection } from "next/server";
import { getDb, isDatabaseConfigured } from "@/lib/db";
import { createReference, type Enrollment } from "@/lib/enrollments";

/**
 * Course enrollments and their M-Pesa payments, keyed by WorkOS user id.
 * Stored in Neon Postgres (tables in sql/002_enrollments_payments.sql). Local
 * development without DATABASE_URL falls back to memory, which resets when
 * the dev server restarts.
 */

export type NewEnrollment = Omit<Enrollment, "reference" | "amountPaid" | "status" | "createdAt">;

export type MpesaPaymentStatus = "pending" | "paid" | "failed";

export type MpesaPayment = {
  checkoutRequestId: string;
  merchantRequestId: string;
  enrollmentReference: string;
  phone: string;
  amount: number;
  status: MpesaPaymentStatus;
  resultCode: number | null;
  resultDesc: string | null;
  receiptNumber: string | null;
  createdAt: string;
};

export type NewMpesaPayment = Pick<
  MpesaPayment,
  "checkoutRequestId" | "merchantRequestId" | "enrollmentReference" | "phone" | "amount"
>;

export type PaymentOutcome = {
  paid: boolean;
  resultCode: number;
  resultDesc: string;
  receiptNumber?: string;
};

type EnrollmentStore = {
  listEnrollments(userId: string): Promise<Enrollment[]>;
  getEnrollment(userId: string, reference: string): Promise<Enrollment | null>;
  getEnrollmentForCourse(userId: string, courseSlug: string): Promise<Enrollment | null>;
  /** Creates the learner's enrollment for a course, or updates it while still unpaid. */
  savePendingEnrollment(userId: string, enrollment: NewEnrollment): Promise<Enrollment>;
  addMpesaPayment(payment: NewMpesaPayment): Promise<void>;
  getMpesaPayment(checkoutRequestId: string): Promise<MpesaPayment | null>;
  getLatestMpesaPayment(enrollmentReference: string): Promise<MpesaPayment | null>;
  /**
   * Records how a prompt ended and, when paid, unlocks the course. Only the
   * first result counts, so the callback and status checks can both report it.
   */
  settleMpesaPayment(checkoutRequestId: string, outcome: PaymentOutcome): Promise<MpesaPayment | null>;
};

const secureRandom = () => randomInt(0, 1_000_000) / 1_000_000;

/* ---------------------------------------------------------------- Postgres */

type Row = Record<string, unknown>;

function toEnrollment(row: Row): Enrollment {
  return {
    reference: String(row.reference),
    courseSlug: String(row.course_slug),
    learner: {
      firstName: String(row.first_name),
      lastName: String(row.last_name),
      email: String(row.email),
      phone: String(row.phone),
    },
    method: row.method as Enrollment["method"],
    plan: row.plan as Enrollment["plan"],
    amountDue: Number(row.amount_due),
    amountPaid: Number(row.amount_paid),
    total: Number(row.total),
    status: row.status as Enrollment["status"],
    createdAt: new Date(String(row.created_at)).toISOString(),
  };
}

function toPayment(row: Row): MpesaPayment {
  return {
    checkoutRequestId: String(row.checkout_request_id),
    merchantRequestId: String(row.merchant_request_id),
    enrollmentReference: String(row.enrollment_reference),
    phone: String(row.phone),
    amount: Number(row.amount),
    status: row.status as MpesaPaymentStatus,
    resultCode: row.result_code === null ? null : Number(row.result_code),
    resultDesc: row.result_desc === null ? null : String(row.result_desc),
    receiptNumber: row.receipt_number === null ? null : String(row.receipt_number),
    createdAt: new Date(String(row.created_at)).toISOString(),
  };
}

const postgresStore: EnrollmentStore = {
  async listEnrollments(userId) {
    const rows = await getDb()`
      SELECT * FROM enrollments WHERE workos_user_id = ${userId} ORDER BY created_at DESC`;
    return rows.map(toEnrollment);
  },

  async getEnrollment(userId, reference) {
    const rows = await getDb()`
      SELECT * FROM enrollments WHERE workos_user_id = ${userId} AND reference = ${reference}`;
    return rows[0] ? toEnrollment(rows[0]) : null;
  },

  async getEnrollmentForCourse(userId, courseSlug) {
    const rows = await getDb()`
      SELECT * FROM enrollments WHERE workos_user_id = ${userId} AND course_slug = ${courseSlug}`;
    return rows[0] ? toEnrollment(rows[0]) : null;
  },

  async savePendingEnrollment(userId, input) {
    const sql = getDb();
    const { learner } = input;
    // Retry in the unlikely case the random reference is already taken
    for (let attempt = 0; ; attempt++) {
      try {
        const rows = await sql`
          INSERT INTO enrollments (
            reference, workos_user_id, course_slug, first_name, last_name, email, phone,
            method, plan, total, amount_due
          ) VALUES (
            ${createReference(new Date(), secureRandom)}, ${userId}, ${input.courseSlug},
            ${learner.firstName}, ${learner.lastName}, ${learner.email}, ${learner.phone},
            ${input.method}, ${input.plan}, ${input.total}, ${input.amountDue}
          )
          ON CONFLICT (workos_user_id, course_slug) DO UPDATE SET
            first_name = EXCLUDED.first_name,
            last_name = EXCLUDED.last_name,
            email = EXCLUDED.email,
            phone = EXCLUDED.phone,
            method = EXCLUDED.method,
            plan = EXCLUDED.plan,
            total = EXCLUDED.total,
            amount_due = EXCLUDED.amount_due,
            updated_at = NOW()
          WHERE enrollments.status = 'pending'
          RETURNING *`;
        if (rows[0]) return toEnrollment(rows[0]);
        // Already active: paid enrollments are never changed here
        return (await this.getEnrollmentForCourse(userId, input.courseSlug))!;
      } catch (error) {
        if (attempt < 2 && String(error).includes("enrollments_pkey")) continue;
        throw error;
      }
    }
  },

  async addMpesaPayment(payment) {
    await getDb()`
      INSERT INTO mpesa_payments (checkout_request_id, merchant_request_id, enrollment_reference, phone, amount)
      VALUES (${payment.checkoutRequestId}, ${payment.merchantRequestId}, ${payment.enrollmentReference},
              ${payment.phone}, ${payment.amount})`;
  },

  async getMpesaPayment(checkoutRequestId) {
    const rows = await getDb()`
      SELECT * FROM mpesa_payments WHERE checkout_request_id = ${checkoutRequestId}`;
    return rows[0] ? toPayment(rows[0]) : null;
  },

  async getLatestMpesaPayment(enrollmentReference) {
    const rows = await getDb()`
      SELECT * FROM mpesa_payments WHERE enrollment_reference = ${enrollmentReference}
      ORDER BY created_at DESC LIMIT 1`;
    return rows[0] ? toPayment(rows[0]) : null;
  },

  async settleMpesaPayment(checkoutRequestId, outcome) {
    // One statement, so the payment and the enrollment change together
    const rows = await getDb()`
      WITH settled AS (
        UPDATE mpesa_payments SET
          status = ${outcome.paid ? "paid" : "failed"},
          result_code = ${outcome.resultCode},
          result_desc = ${outcome.resultDesc},
          receipt_number = ${outcome.receiptNumber ?? null},
          updated_at = NOW()
        WHERE checkout_request_id = ${checkoutRequestId} AND status = 'pending'
        RETURNING *
      ), activated AS (
        UPDATE enrollments SET
          status = 'active',
          amount_paid = enrollments.amount_paid + settled.amount,
          updated_at = NOW()
        FROM settled
        WHERE settled.status = 'paid' AND enrollments.reference = settled.enrollment_reference
        RETURNING enrollments.reference
      )
      SELECT * FROM settled`;
    return rows[0] ? toPayment(rows[0]) : this.getMpesaPayment(checkoutRequestId);
  },
};

/* ------------------------------------------------------ Memory (dev only) */

type MemoryDb = {
  enrollments: Map<string, { userId: string; enrollment: Enrollment }>;
  payments: Map<string, MpesaPayment>;
};

// Kept on globalThis so it survives hot reloads
const memory = ((globalThis as { __zanaEnrollments?: MemoryDb }).__zanaEnrollments ??= {
  enrollments: new Map(),
  payments: new Map(),
});

function findEnrollments(userId: string) {
  return [...memory.enrollments.values()].filter((item) => item.userId === userId).map((item) => item.enrollment);
}

const memoryStore: EnrollmentStore = {
  async listEnrollments(userId) {
    return structuredClone(findEnrollments(userId).sort((a, b) => b.createdAt.localeCompare(a.createdAt)));
  },

  async getEnrollment(userId, reference) {
    const item = memory.enrollments.get(reference);
    return item?.userId === userId ? structuredClone(item.enrollment) : null;
  },

  async getEnrollmentForCourse(userId, courseSlug) {
    return structuredClone(findEnrollments(userId).find((e) => e.courseSlug === courseSlug) ?? null);
  },

  async savePendingEnrollment(userId, input) {
    const existing = findEnrollments(userId).find((e) => e.courseSlug === input.courseSlug);
    if (existing?.status === "active") return structuredClone(existing);
    const enrollment: Enrollment = {
      ...input,
      reference: existing?.reference ?? createReference(new Date(), secureRandom),
      amountPaid: 0,
      status: "pending",
      createdAt: existing?.createdAt ?? new Date().toISOString(),
    };
    memory.enrollments.set(enrollment.reference, { userId, enrollment });
    return structuredClone(enrollment);
  },

  async addMpesaPayment(payment) {
    memory.payments.set(payment.checkoutRequestId, {
      ...payment,
      status: "pending",
      resultCode: null,
      resultDesc: null,
      receiptNumber: null,
      createdAt: new Date().toISOString(),
    });
  },

  async getMpesaPayment(checkoutRequestId) {
    return structuredClone(memory.payments.get(checkoutRequestId) ?? null);
  },

  async getLatestMpesaPayment(enrollmentReference) {
    const latest = [...memory.payments.values()]
      .filter((p) => p.enrollmentReference === enrollmentReference)
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt))[0];
    return structuredClone(latest ?? null);
  },

  async settleMpesaPayment(checkoutRequestId, outcome) {
    const payment = memory.payments.get(checkoutRequestId);
    if (!payment) return null;
    if (payment.status === "pending") {
      Object.assign(payment, {
        status: outcome.paid ? "paid" : "failed",
        resultCode: outcome.resultCode,
        resultDesc: outcome.resultDesc,
        receiptNumber: outcome.receiptNumber ?? null,
      });
      const enrollment = memory.enrollments.get(payment.enrollmentReference)?.enrollment;
      if (outcome.paid && enrollment) {
        enrollment.status = "active";
        enrollment.amountPaid += payment.amount;
      }
    }
    return structuredClone(payment);
  },
};

/* ------------------------------------------------------------------ Access */

export async function getEnrollmentStore() {
  // Enrollments differ per learner, so pages that read them render per request
  await connection();
  if (isDatabaseConfigured()) return postgresStore;
  if (process.env.NODE_ENV === "production") {
    throw new Error("DATABASE_URL is required to store course enrollments and payments.");
  }
  return memoryStore;
}

/** True once the learner has paid for the course (in full, or the deposit). */
export async function hasCourseAccess(userId: string, courseSlug: string) {
  const enrollment = await (await getEnrollmentStore()).getEnrollmentForCourse(userId, courseSlug);
  return enrollment?.status === "active";
}
