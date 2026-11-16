export type ContentType =
  | "lms-lesson"
  | "training-resource"
  | "announcement";

export type ContentStatus =
  | "draft"
  | "in-review"
  | "published"
  | "needs-changes";

export type ContentVisibility = "enrolled-only" | "free-preview";

export type TutorContent = {
  id: string;
  title: string;
  description: string;
  type: ContentType;
  status: ContentStatus;
  destinationId: string;
  destinationTitle: string;
  moduleTitle?: string;
  cohortLabel?: string;
  fileName?: string;
  fileSize?: number;
  duration?: string;
  visibility: ContentVisibility;
  createdAt: string;
  updatedAt: string;
  views: number;
  /** WorkOS user id of the tutor who owns this content */
  ownerId: string;
  tutor: { name: string; initials: string; role: string };
  adminFeedback?: string;
};

export type ContentFilters = {
  query: string;
  type: "all" | ContentType;
  status: "all" | ContentStatus;
};

export type UploadDraft = {
  type: ContentType;
  title: string;
  description: string;
  destinationId: string;
  moduleTitle: string;
  cohortLabel: string;
  visibility: ContentVisibility;
  file: File | null;
};
