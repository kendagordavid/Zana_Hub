import { tutorContent } from "@/data/tutor-content";
import type {
  ContentFilters,
  ContentStatus,
  ContentType,
  TutorContent,
  UploadDraft,
} from "@/types/tutor-content";

const MAX_VIDEO_BYTES = 2 * 1024 * 1024 * 1024;
const VIDEO_TYPES = new Set(["video/mp4", "video/quicktime", "video/webm"]);

export function filterTutorContent(
  items: TutorContent[],
  filters: ContentFilters,
) {
  const query = filters.query.trim().toLowerCase();
  return items.filter((item) => {
    const matchesQuery =
      !query ||
      item.title.toLowerCase().includes(query) ||
      item.destinationTitle.toLowerCase().includes(query);
    const matchesType =
      filters.type === "all" || item.type === filters.type;
    const matchesStatus =
      filters.status === "all" || item.status === filters.status;
    return matchesQuery && matchesType && matchesStatus;
  });
}

export function validateVideoFile(file: Pick<File, "type" | "size">) {
  if (!VIDEO_TYPES.has(file.type)) {
    return "Choose an MP4, MOV, or WebM video.";
  }
  if (file.size > MAX_VIDEO_BYTES) {
    return "Video must be 2 GB or smaller.";
  }
  return null;
}

export function canContinueDetails(draft: UploadDraft) {
  if (
    !draft.title.trim() ||
    !draft.description.trim() ||
    !draft.destinationId
  ) {
    return false;
  }
  if (draft.type === "lms-lesson" && !draft.moduleTitle.trim()) {
    return false;
  }
  if (draft.type === "training-resource" && !draft.cohortLabel.trim()) {
    return false;
  }
  return true;
}

const statusLabels: Record<ContentStatus, string> = {
  draft: "Draft",
  "in-review": "In review",
  published: "Published",
  "needs-changes": "Needs changes",
};

const typeLabels: Record<ContentType, string> = {
  "lms-lesson": "LMS lesson",
  "training-resource": "Training resource",
  announcement: "Announcement",
};

export const getStatusLabel = (status: ContentStatus) => statusLabels[status];
export const getContentTypeLabel = (type: ContentType) => typeLabels[type];

export function getTutorContent(id: string) {
  return tutorContent.find((item) => item.id === id);
}

/** Content belonging to one tutor; nobody sees another tutor's workspace. */
export function getContentForOwner(ownerId: string, items: TutorContent[] = tutorContent) {
  return items.filter((item) => item.ownerId === ownerId);
}

/** Initials from a name, falling back to the email address. */
export function getInitials(name: string, email = "") {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  const letters = parts.length >= 2 ? parts[0][0] + parts[parts.length - 1][0] : (parts[0] ?? email).slice(0, 2);
  return letters.toUpperCase();
}

export function getPublishedLmsLessonsForCourse(courseSlug: string) {
  return tutorContent.filter(
    (item) =>
      item.type === "lms-lesson" &&
      item.status === "published" &&
      item.destinationId === courseSlug,
  );
}

export function getTrainingResourcesForProgram(programSlug: string) {
  return tutorContent.filter(
    (item) =>
      item.destinationId === programSlug &&
      item.status === "published" &&
      (item.type === "training-resource" || item.type === "announcement"),
  );
}

export function formatFileSize(bytes: number) {
  if (bytes >= 1024 * 1024 * 1024) {
    return `${(bytes / (1024 * 1024 * 1024)).toFixed(1)} GB`;
  }
  if (bytes >= 1024 * 1024) {
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  }
  return `${Math.round(bytes / 1024)} KB`;
}
