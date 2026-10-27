# Tutor Video Portal Design

## Goal

Add a high-fidelity, mock-only tutor workspace to Zana Hub. Tutors can visually manage LMS lessons, training resources, and important announcements, simulate video uploads, preview content, and submit drafts for admin review. No authentication, database, storage provider, or persistent upload is included in this phase.

## Scope

### Included

- Dedicated tutor portal separate from the student dashboard
- Tutor dashboard with summary metrics and recent content
- Searchable and filterable content library
- Three-step upload flow with file validation and simulated progress
- Draft, in-review, published, and needs-changes states
- Content preview/edit screen with review history
- Student-facing LMS lesson player mockup
- Training resources displayed on program pages
- Typed static mock data
- Responsive layouts consistent with the current Zana Hub design system

### Excluded

- Real user authentication or tutor authorization
- Persistent database records
- Real video storage, transcoding, or streaming
- Admin moderation backend
- Payment-based access enforcement
- Persistent student progress tracking

## Information Architecture

### Tutor routes

- `/tutor/dashboard`: metrics, recent uploads, review feedback, and quick actions
- `/tutor/content`: all tutor content with search, type, destination, and status filters
- `/tutor/upload`: guided content creation and simulated upload
- `/tutor/content/[id]`: preview, metadata, publishing state, and review history

### Student routes

- `/learn/[slug]/lesson/[lessonId]`: video lesson player with curriculum navigation
- `/training/[slug]`: gains a resources section containing preparation videos, recordings, and announcements

### Entry points

- Sign-in page includes a visible tutor portal preview link
- Student dashboard remains student-only
- Tutor pages share a dedicated sidebar and top-level tutor identity block

## Content Model

Each tutor content item contains:

- `id`
- `title`
- `description`
- `type`: `lms-lesson`, `training-resource`, or `announcement`
- `status`: `draft`, `in-review`, `published`, or `needs-changes`
- `destinationId` and `destinationTitle`
- Optional `moduleTitle`
- Optional `cohortLabel`
- Optional `videoUrl`
- Optional `fileName`, `fileSize`, and `duration`
- `visibility`: `enrolled-only` or `free-preview`
- `createdAt` and `updatedAt`
- Tutor identity
- Optional admin feedback

## Tutor Dashboard

The dashboard uses the existing vibrant engineering palette and contains:

- Welcome header and tutor identity
- Summary cards for total content, published, in review, and total views
- Quick actions for uploading content and viewing the library
- Recent content table/cards with type and status badges
- Admin feedback panel for items requiring changes
- Small performance overview for published videos

## Content Library

The library provides:

- Search by title or destination
- Filters for content type and publishing status
- Responsive table on desktop and stacked cards on mobile
- Thumbnail or content-type icon
- Destination, last updated date, visibility, and status
- Links to preview/manage each item
- Empty state when no filters match

Filtering runs entirely in the browser against static typed data.

## Upload Flow

### Step 1: Content details

- Select one of the three content types
- Select a course or training program destination
- Enter title and description
- Add a module name for LMS lessons
- Add a cohort label for training resources

### Step 2: Media

- LMS lessons and training resources expose drag/drop and file selection
- Announcements skip required video selection and use written content
- Accepted video formats: MP4, MOV, and WebM
- Mock maximum size: 2 GB
- Invalid files display an inline error
- Valid files show simulated upload progress followed by a ready state
- No bytes are transmitted or stored

### Step 3: Review

- Summary of content metadata and selected file
- Visibility selection
- Explicit mock-only notice
- Submit action changes the local success state to `in-review`
- Success screen links to the tutor dashboard and content library

Refreshing the page resets the simulated upload.

## Publishing Workflow

The mockup represents this lifecycle:

1. Tutor saves or prepares a draft
2. Tutor submits content for review
3. Admin reviews the item
4. Admin publishes it or requests changes
5. Tutor can inspect feedback and resubmit

No role enforcement or admin interface is included, but status and feedback UI prepare the design for that later integration.

## Student Experience

### LMS lesson player

- Responsive 16:9 video placeholder
- Course and module context
- Lesson title and description
- Previous/next lesson controls
- Curriculum sidebar
- Completion/progress display
- Mock access notice

### Training resources

- Resources section on each training detail page
- Preparation video, safety briefing, recording, or announcement cards
- Published items only
- Clear labels for video and announcement content

## Components

- `TutorShell`: shared tutor sidebar and responsive navigation
- `TutorMetricCard`: dashboard summary statistic
- `ContentStatusBadge`: consistent publishing state
- `ContentTypeBadge`: LMS, training, or announcement identity
- `TutorContentTable`: searchable/filterable library output
- `TutorUploadFlow`: step state and submission success
- `VideoDropzone`: selection, validation, and simulated progress
- `LessonPlayer`: student-facing video placeholder and controls
- `TrainingResources`: published program resources

Business rules such as status formatting, content filtering, and file validation remain in small pure utility modules so they can be tested independently.

## Error and Empty States

- Unsupported file type
- File over the mock size limit
- Missing title, description, or destination
- Media required for LMS/training video content
- No content matching library filters
- Missing content or lesson IDs use the existing not-found behavior
- All upload screens state that the flow is a non-persistent mockup

## Testing

Automated tests cover:

- Video file type and size validation
- Content filtering by search, type, and status
- Status and content-type label mapping
- Upload step eligibility rules

Project verification includes:

- Unit tests
- ESLint
- TypeScript type checking
- Next.js production build
- Manual checks of tutor routes and responsive navigation

## Future Integration Boundary

The mockup is designed so future services can replace local behavior without redesigning the pages:

- Authentication provider supplies tutor identity and role
- Database replaces static content data
- Video provider supplies direct-upload URLs and playback IDs
- API routes persist metadata and publishing status
- Webhooks update processing state
- Enrollment checks guard student playback

