import { describe, expect, it } from "vitest";
import {
  addEnrollment,
  createReference,
  getAmountDue,
  normalizeKenyanPhone,
  parseEnrollments,
  validateLearner,
  type Enrollment,
} from "./enrollments";

describe("normalizeKenyanPhone", () => {
  it("accepts the common Kenyan formats", () => {
    for (const input of ["0712345678", "0712 345 678", "712345678", "+254712345678", "254 712-345-678", "0110 123 456"]) {
      expect(normalizeKenyanPhone(input)).toMatch(/^\+254[17]\d{8}$/);
    }
    expect(normalizeKenyanPhone("0712 345 678")).toBe("+254712345678");
  });

  it("rejects numbers that are not Kenyan mobiles", () => {
    for (const input of ["", "12345", "0812345678", "+255712345678", "07123456789"]) {
      expect(normalizeKenyanPhone(input)).toBeNull();
    }
  });
});

describe("validateLearner", () => {
  it("flags every missing field", () => {
    expect(Object.keys(validateLearner({ firstName: "", lastName: "", email: "", phone: "" }))).toEqual([
      "firstName",
      "lastName",
      "email",
      "phone",
    ]);
  });

  it("passes valid details", () => {
    expect(
      validateLearner({ firstName: "Wanjiru", lastName: "Kamau", email: "wanjiru@gmail.com", phone: "0712 345 678" }),
    ).toEqual({});
  });
});

describe("getAmountDue", () => {
  it("charges the deposit only for courses with instalments", () => {
    expect(getAmountDue("gate-automation", 45_000, "deposit")).toBe(25_000);
    expect(getAmountDue("gate-automation", 45_000, "full")).toBe(45_000);
    expect(getAmountDue("plc-basics-access-control", 18_500, "deposit")).toBe(18_500);
  });
});

describe("enrollment storage helpers", () => {
  const base: Enrollment = {
    reference: "ZH-261116-AAAA",
    courseSlug: "gate-automation",
    courseTitle: "Gate Automation",
    learner: { firstName: "A", lastName: "B", email: "a@b.co", phone: "+254712345678" },
    method: "mpesa",
    plan: "full",
    amountDue: 45_000,
    total: 45_000,
    createdAt: "2026-11-16T00:00:00.000Z",
  };

  it("replaces an earlier enrollment for the same course", () => {
    const list = addEnrollment([base], { ...base, reference: "ZH-261116-BBBB" });
    expect(list).toHaveLength(1);
    expect(list[0].reference).toBe("ZH-261116-BBBB");
  });

  it("ignores corrupt storage", () => {
    expect(parseEnrollments("not json")).toEqual([]);
    expect(parseEnrollments(JSON.stringify([{ nope: 1 }, base]))).toEqual([base]);
  });

  it("creates readable references", () => {
    expect(createReference(new Date("2026-11-16T09:00:00Z"), () => 0)).toBe("ZH-261116-AAAA");
  });
});
