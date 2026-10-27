# Tutor Video Portal Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a responsive mock tutor portal for managing LMS lessons, training resources, and announcements, including a simulated video upload workflow and student-facing content previews.

**Architecture:** Typed static content in `src/data/tutor-content.ts` feeds server-rendered tutor pages and small client components for filtering and upload state. Pure utilities own filtering, labels, validation, and step eligibility so browser behavior remains independently testable. Existing course and training data supply upload destinations and student-facing context.

**Tech Stack:** Next.js 16 App Router, React 19, TypeScript, Tailwind CSS 4, Base UI/shadcn components, Lucide icons, Vitest

## Global Constraints

- This phase is a mockup: do not add real authentication, persistence, storage, transcoding, or API routes.
- Uploads must never transmit or retain file bytes.
- Accepted video MIME types are `video/mp4`, `video/quicktime`, and `video/webm`.
- The mock maximum file size is 2 GB.
- Publishing statuses are `draft`, `in-review`, `published`, and `needs-changes`.
- Content types are `lms-lesson`, `training-resource`, and `announcement`.
- Use the existing Zana Hub engineering palette and responsive component conventions.
- Do not commit changes unless the user explicitly requests a commit.

---

## File Structure

### Create

- `vitest.config.mts` — test runner and TypeScript path configuration
- `src/types/tutor-content.ts` — tutor content, status, type, filter, and upload draft contracts
- `src/data/tutor-content.ts` — typed content and tutor profile fixtures
- `src/lib/tutor-content.ts` — pure labels, filtering, validation, and lookup rules
- `src/lib/tutor-content.test.ts` — unit tests for domain behavior
- `src/components/tutor/tutor-shell.tsx` — shared responsive tutor navigation
- `src/components/tutor/content-badges.tsx` — status and type badges
- `src/components/tutor/metric-card.tsx` — dashboard summary card
- `src/components/tutor/content-library.tsx` — client-side searchable/filterable library
- `src/components/tutor/video-dropzone.tsx` — mock file selection and progress
- `src/components/tutor/upload-flow.tsx` — three-step tutor upload workflow
- `src/components/tutor/training-resources.tsx` — published resources for training programs
- `src/components/learn/lesson-player.tsx` — student lesson preview
- `src/app/tutor/layout.tsx` — tutor route shell
- `src/app/tutor/dashboard/page.tsx` — tutor overview
- `src/app/tutor/content/page.tsx` — content library
- `src/app/tutor/content/[id]/page.tsx` — content detail and review preview
- `src/app/tutor/upload/page.tsx` — upload workflow route
- `src/app/learn/[slug]/lesson/[lessonId]/page.tsx` — student lesson route

### Modify

- `package.json` and `package-lock.json` — Vitest dependency and scripts
- `src/app/sign-in/page.tsx` — tutor portal preview entry
- `src/app/training/[slug]/page.tsx` — training resources section
- `src/app/learn/[slug]/page.tsx` — link published curriculum content to lesson preview

---

### Task 1: Testing foundation and tutor content domain

**Files:**
- Create: `vitest.config.mts`
- Create: `src/types/tutor-content.ts`
- Create: `src/data/tutor-content.ts`
- Create: `src/lib/tutor-content.ts`
- Test: `src/lib/tutor-content.test.ts`
- Modify: `package.json`
- Modify: `package-lock.json`

**Interfaces:**
- Produces: `TutorContent`, `ContentType`, `ContentStatus`, `ContentVisibility`, `ContentFilters`, `UploadDraft`
- Produces: `filterTutorContent(items, filters)`, `validateVideoFile(file)`, `canContinueDetails(draft)`, `getTutorContent(id)`, `getStatusLabel(status)`, `getContentTypeLabel(type)`

- [ ] **Step 1: Install and configure Vitest**

Run:

```bash
npm install -D vitest vite-tsconfig-paths
```

Add scripts:

```json
"test": "vitest run",
"test:watch": "vitest"
```

Create `vitest.config.mts`:

```ts
import { defineConfig } from "vitest/config";
import tsconfigPaths from "vite-tsconfig-paths";

export default defineConfig({
  plugins: [tsconfigPaths()],
  test: {
    environment: "node",
    include: ["src/**/*.test.ts"],
  },
});
```

- [ ] **Step 2: Define the domain contracts**

Create `src/types/tutor-content.ts` with literal unions and these core shapes:

```ts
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
```

- [ ] **Step 3: Write failing domain tests**

Create tests asserting:

```ts
import { describe, expect, it } from "vitest";
import {
  canContinueDetails,
  filterTutorContent,
  getContentTypeLabel,
  getStatusLabel,
  validateVideoFile,
} from "./tutor-content";
import type { TutorContent, UploadDraft } from "@/types/tutor-content";

const item: TutorContent = {
  id: "lesson-1",
  title: "Control board wiring",
  description: "Wiring fundamentals",
  type: "lms-lesson",
  status: "published",
  destinationId: "introduction-to-gate-automation",
  destinationTitle: "Introduction to Gate Automation",
  visibility: "enrolled-only",
  createdAt: "2026-08-01",
  updatedAt: "2026-08-20",
  views: 148,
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
    destinationId: "introduction-to-gate-automation",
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
```

- [ ] **Step 4: Run tests and verify the expected failure**

Run:

```bash
npm test
```

Expected: FAIL because `src/lib/tutor-content.ts` does not exist.

- [ ] **Step 5: Implement pure domain behavior**

Implement:

```ts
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
```

Export fixture lookup:

```ts
export function getTutorContent(id: string) {
  return tutorContent.find((item) => item.id === id);
}
```

- [ ] **Step 6: Add representative fixtures**

Create at least six typed items covering every content type and status. Include two published LMS lessons for `introduction-to-gate-automation`, two published resources for `gate-installation-workshop`, one in-review item, and one needs-changes item with explicit admin feedback. Export a tutor profile for Eng. James Mwangi.

- [ ] **Step 7: Run tests**

Run:

```bash
npm test
```

Expected: all domain tests PASS.

---

### Task 2: Shared tutor shell and presentation components

**Files:**
- Create: `src/components/tutor/tutor-shell.tsx`
- Create: `src/components/tutor/content-badges.tsx`
- Create: `src/components/tutor/metric-card.tsx`
- Create: `src/app/tutor/layout.tsx`

**Interfaces:**
- Consumes: `ContentStatus`, `ContentType`, label helpers
- Produces: `TutorShell`, `ContentStatusBadge`, `ContentTypeBadge`, `TutorMetricCard`

- [ ] **Step 1: Build status and type badges**

Map all statuses and types exhaustively:

```ts
const statusStyles: Record<ContentStatus, string> = {
  draft: "border-slate-200 bg-slate-100 text-slate-700",
  "in-review": "border-blue-200 bg-blue-50 text-blue-700",
  published: "border-emerald-200 bg-emerald-50 text-emerald-700",
  "needs-changes": "border-amber-200 bg-amber-50 text-amber-800",
};
```

Use the label utilities for displayed text.

- [ ] **Step 2: Build the metric card**

Accept `{ title, value, description, icon, tone }`. Use existing `Card` primitives, a colored icon well, and `card-glow`.

- [ ] **Step 3: Build the tutor shell**

Create a client component using `usePathname`. Desktop navigation contains:

- Dashboard → `/tutor/dashboard`
- Content library → `/tutor/content`
- Upload content → `/tutor/upload`
- Back to site → `/`

Add a mobile `Sheet`, tutor avatar initials, role, and a persistent “Mock tutor workspace” badge.

- [ ] **Step 4: Wrap tutor routes**

`src/app/tutor/layout.tsx` exports metadata title template and renders:

```tsx
export default function TutorLayout({ children }: { children: React.ReactNode }) {
  return <TutorShell>{children}</TutorShell>;
}
```

- [ ] **Step 5: Verify static quality**

Run:

```bash
npm run lint
npx tsc --noEmit
```

Expected: both exit 0.

---

### Task 3: Tutor dashboard and content library

**Files:**
- Create: `src/app/tutor/dashboard/page.tsx`
- Create: `src/components/tutor/content-library.tsx`
- Create: `src/app/tutor/content/page.tsx`

**Interfaces:**
- Consumes: tutor fixtures, `filterTutorContent`, badges, metric cards
- Produces: responsive tutor overview and interactive content library

- [ ] **Step 1: Build dashboard metrics**

Calculate from fixture data:

```ts
const published = tutorContent.filter((item) => item.status === "published");
const inReview = tutorContent.filter((item) => item.status === "in-review");
const views = published.reduce((total, item) => total + item.views, 0);
```

Render total content, published, in review, and total views cards.

- [ ] **Step 2: Add dashboard activity and feedback**

Render the four most recently updated items with type/status badges and links to `/tutor/content/[id]`. Render all needs-changes items in an amber review-feedback panel with the exact fixture feedback.

- [ ] **Step 3: Build interactive library filters**

`ContentLibrary` owns:

```ts
const [query, setQuery] = useState("");
const [type, setType] = useState<ContentFilters["type"]>("all");
const [status, setStatus] = useState<ContentFilters["status"]>("all");
```

Use `filterTutorContent` to produce rows. Desktop uses a semantic table; mobile uses cards. Include title, destination, updated date, visibility, type, status, and manage link.

- [ ] **Step 4: Add the empty state**

When filtering returns no rows, show a searchable-content icon, “No content found,” and a button that clears all filters.

- [ ] **Step 5: Add the library page**

Render heading, descriptive copy, “Upload content” action, and `ContentLibrary` with all fixtures.

- [ ] **Step 6: Verify**

Run:

```bash
npm test
npm run lint
npx tsc --noEmit
```

Expected: all commands exit 0.

---

### Task 4: Simulated upload workflow

**Files:**
- Create: `src/components/tutor/video-dropzone.tsx`
- Create: `src/components/tutor/upload-flow.tsx`
- Create: `src/app/tutor/upload/page.tsx`

**Interfaces:**
- Consumes: `UploadDraft`, `validateVideoFile`, `canContinueDetails`, courses, training programs
- Produces: mock selection/progress UI and in-review success state

- [ ] **Step 1: Build `VideoDropzone`**

Accept:

```ts
type VideoDropzoneProps = {
  file: File | null;
  onFileChange: (file: File | null) => void;
};
```

Use an accessible `<input type="file" accept="video/mp4,video/quicktime,video/webm">`. Validate selected files immediately. Display errors with `role="alert"`. For a valid file, animate local progress from 0 to 100 using a short interval, then display filename, formatted size, and “Ready for review.” Clear the interval on unmount.

- [ ] **Step 2: Build upload step 1**

Use selectable content-type cards. Destination options come from:

- LMS lesson → `courses`
- Training resource → `trainingPrograms`
- Announcement → both course and training options

Conditionally show module or cohort input. Keep Continue disabled until `canContinueDetails(draft)` returns true.

- [ ] **Step 3: Build upload step 2**

For LMS and training video types, render `VideoDropzone` and require a valid file before continuing. For announcements, display a notice that written announcements do not require media and allow continuing.

- [ ] **Step 4: Build upload step 3**

Show a metadata summary, selected file summary if present, radio options for `enrolled-only` and `free-preview`, and the explicit copy:

> Mock upload only — no file will be sent or stored.

Submit changes only local component state to the success screen.

- [ ] **Step 5: Build success state**

Display “Submitted for admin review,” an `in-review` badge, the content title, and links to `/tutor/dashboard` and `/tutor/content`.

- [ ] **Step 6: Add upload route**

The page contains title, mock warning, and `TutorUploadFlow`.

- [ ] **Step 7: Verify**

Run:

```bash
npm test
npm run lint
npx tsc --noEmit
```

Expected: all commands exit 0.

---

### Task 5: Tutor content detail and portal entry

**Files:**
- Create: `src/app/tutor/content/[id]/page.tsx`
- Modify: `src/app/sign-in/page.tsx`

**Interfaces:**
- Consumes: `getTutorContent(id)`, badges, fixture content
- Produces: preview/manage route and tutor portal discovery link

- [ ] **Step 1: Add static content params and lookup**

Generate fixture IDs:

```ts
export function generateStaticParams() {
  return tutorContent.map((item) => ({ id: item.id }));
}
```

Await Next.js 16 route params, call `notFound()` for unknown content IDs, and generate a metadata title.

- [ ] **Step 2: Build content preview**

Display:

- Type and status badges
- Title, destination, module/cohort, description
- Video placeholder with play icon for video content
- Announcement callout for announcement content
- Visibility, duration, file details, dates, and views
- Admin feedback panel for needs-changes items
- Static publishing-history timeline
- Disabled edit/publish controls labeled as mock actions

- [ ] **Step 3: Add tutor portal entry to sign-in**

Below the mock auth notice, add a secondary button:

```tsx
<Button variant="outline" render={<Link href="/tutor/dashboard" />}>
  Preview tutor portal
</Button>
```

- [ ] **Step 4: Verify**

Run:

```bash
npm run lint
npx tsc --noEmit
npm run build
```

Expected: all commands exit 0 and tutor content detail routes are generated.

---

### Task 6: Student lesson player and training resources

**Files:**
- Create: `src/components/learn/lesson-player.tsx`
- Create: `src/app/learn/[slug]/lesson/[lessonId]/page.tsx`
- Create: `src/components/tutor/training-resources.tsx`
- Modify: `src/app/learn/[slug]/page.tsx`
- Modify: `src/app/training/[slug]/page.tsx`

**Interfaces:**
- Consumes: published tutor content, course/training lookups
- Produces: student lesson preview and published training resources

- [ ] **Step 1: Build lesson player**

Accept `{ course, lesson, curriculumItems }`. Render:

- Responsive 16:9 dark video surface with play icon and “Video preview”
- Lesson title, module, and description
- Mock-access notice
- Progress bar
- Previous and next controls
- Curriculum sidebar with current lesson highlighted

The mock player uses no `<video>` source because no video bytes or hosted URL exist.

- [ ] **Step 2: Add lesson route**

Generate parameters only from published LMS fixture content. Validate both course slug and content destination. Unknown or mismatched IDs call `notFound()`.

- [ ] **Step 3: Link course curriculum to the player**

On course detail, add a “Start preview lesson” action using the first published LMS item for that course. Leave existing textual curriculum intact.

- [ ] **Step 4: Build training resources**

Filter fixture content to:

```ts
item.destinationId === programSlug &&
item.status === "published" &&
(item.type === "training-resource" || item.type === "announcement")
```

Render resource cards with video/announcement icons, type badge, duration, cohort, and visibility. Return `null` when no published resources exist.

- [ ] **Step 5: Add resources to training details**

Place `<TrainingResources programSlug={program.slug} />` after the schedule and before instructor information.

- [ ] **Step 6: Verify**

Run:

```bash
npm test
npm run lint
npx tsc --noEmit
npm run build
```

Expected: tests, lint, types, and build pass; lesson routes appear in the build route list.

---

### Task 7: Final responsive and accessibility verification

**Files:**
- Modify only files from Tasks 2–6 if verification exposes issues

**Interfaces:**
- Consumes: completed tutor portal
- Produces: verified implementation with no known lint, type, test, or build failures

- [ ] **Step 1: Run the full automated suite**

Run:

```bash
npm test && npm run lint && npx tsc --noEmit && npm run build
```

Expected: exit 0 with no warnings introduced by this feature.

- [ ] **Step 2: Start the app for route checks**

Run:

```bash
npm run dev
```

Check:

- `/tutor/dashboard`
- `/tutor/content`
- `/tutor/upload`
- One `/tutor/content/[id]`
- One `/learn/[slug]/lesson/[lessonId]`
- `/training/gate-installation-workshop`
- `/sign-in`

- [ ] **Step 3: Check responsive behavior**

At narrow width, verify tutor sidebar becomes a mobile sheet, tables become cards, upload controls do not overflow, and video surfaces retain 16:9 aspect ratio.

- [ ] **Step 4: Check accessibility behavior**

Verify keyboard access to navigation, filters, file input, step controls, and content links. Verify upload errors are announced and every icon-only control has an accessible label.

- [ ] **Step 5: Review the final diff**

Run:

```bash
git status --short
git diff --check
git diff --stat
```

Expected: only tutor portal files, planned student-page integrations, testing configuration, package manifests, the approved spec, and this implementation plan are changed.

