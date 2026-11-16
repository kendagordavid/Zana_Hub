import { describe, expect, it } from "vitest";
import type { TutorContent, UploadDraft } from "@/types/tutor-content";
import {
  canContinueDetails,
  filterTutorContent,
  getContentForOwner,
  getContentTypeLabel,
  getInitials,
  getStatusLabel,
  validateVideoFile,
} from "./tutor-content";

const item: TutorContent = {
  id: "lesson-1",
  title: "Control board wiring",
  description: "Wiring fundamentals",
  type: "lms-lesson",
  status: "published",
  destinationId: "gate-automation",
  destinationTitle: "Gate Automation: Swing, Sliding and Roller Shutter",
  visibility: "enrolled-only",
  createdAt: "2026-08-01",
  updatedAt: "2026-08-20",
  views: 148,
  ownerId: "user_james",
  tutor: { name: "Eng. James Mwangi", initials: "JM", role: "Lead Tutor" },
};

describe("filterTutorContent", () => {
  it("matches title and destination case-insensitively", () => {
    expect(
      filterTutorContent([item], {
        query: "GATE AUTOMATION",
        type: "all",
        status: "all",
      }),
    ).toEqual([item]);
  });

  it("combines type and status filters", () => {
    expect(
      filterTutorContent([item], {
        query: "",
        type: "training-resource",
        status: "published",
      }),
    ).toEqual([]);
  });
});

describe("validateVideoFile", () => {
  it("accepts MP4, MOV, and WebM files at or below 2 GB", () => {
    expect(validateVideoFile({ type: "video/mp4", size: 1_000 })).toBeNull();
  });

  it("rejects unsupported file types", () => {
    expect(validateVideoFile({ type: "application/pdf", size: 1_000 })).toBe(
      "Choose an MP4, MOV, or WebM video.",
    );
  });

  it("rejects files larger than 2 GB", () => {
    expect(
      validateVideoFile({ type: "video/mp4", size: 2_147_483_649 }),
    ).toBe("Video must be 2 GB or smaller.");
  });
});

describe("upload details", () => {
  const draft: UploadDraft = {
    type: "lms-lesson",
    title: "Control board wiring",
    description: "A practical wiring lesson",
    destinationId: "gate-automation",
    moduleTitle: "Module 3",
    cohortLabel: "",
    visibility: "enrolled-only",
    file: null,
  };

  it("requires a module for an LMS lesson", () => {
    expect(canContinueDetails({ ...draft, moduleTitle: "" })).toBe(false);
  });

  it("allows announcements without module or cohort metadata", () => {
    expect(
      canContinueDetails({
        ...draft,
        type: "announcement",
        moduleTitle: "",
      }),
    ).toBe(true);
  });
});

describe("labels", () => {
  it("maps machine values to readable labels", () => {
    expect(getStatusLabel("needs-changes")).toBe("Needs changes");
    expect(getContentTypeLabel("lms-lesson")).toBe("LMS lesson");
  });
});

describe("tutor ownership", () => {
  it("only returns content the tutor owns", () => {
    const other = { ...item, id: "lesson-2", ownerId: "user_david" };
    expect(getContentForOwner("user_david", [item, other])).toEqual([other]);
    expect(getContentForOwner("user_nobody", [item, other])).toEqual([]);
  });

  it("builds initials from the name or email", () => {
    expect(getInitials("David Kendagor")).toBe("DK");
    expect(getInitials("David Kip Kendagor")).toBe("DK");
    expect(getInitials("", "kenda@example.com")).toBe("KE");
  });
});
