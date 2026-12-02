import Link from "next/link";
import { notFound } from "next/navigation";
import { LessonPlayer } from "@/components/learn/lesson-player";
import { LockedLesson } from "@/components/learn/locked-lesson";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { GATE_COURSE_SLUG } from "@/data/gate-automation";
import { tutorContent } from "@/data/tutor-content";
import { getOptionalUser } from "@/lib/auth-guards";
import { getCourse } from "@/lib/data";
import { hasCourseAccess } from "@/lib/enrollment-store";
import { getPublishedLmsLessonsForCourse } from "@/lib/tutor-content";

type Props = { params: Promise<{ slug: string; lessonId: string }> };

export async function generateMetadata({ params }: Props) {
  const { lessonId } = await params;
  const lesson = tutorContent.find((item) => item.id === lessonId);
  return { title: lesson?.title ?? "Lesson" };
}

export default async function LessonPage({ params }: Props) {
  const { slug, lessonId } = await params;
  const course = getCourse(slug);
  const lesson = tutorContent.find((item) => item.id === lessonId);

  if (
    !course ||
    !lesson ||
    lesson.type !== "lms-lesson" ||
    lesson.status !== "published" ||
    lesson.destinationId !== slug
  ) {
    notFound();
  }

  const curriculumItems = getPublishedLmsLessonsForCourse(slug);

  // Free previews are open to everyone; every other lesson needs a paid enrollment
  const user = await getOptionalUser();
  const hasAccess = user ? await hasCourseAccess(user.id, slug) : false;
  const unlocked = hasAccess || lesson.visibility === "free-preview";

  return (
    <div className="container-page py-10">
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          ...(course.slug === GATE_COURSE_SLUG
            ? [{ label: "Gate Automation", href: "/gate-automation" }]
            : [
                { label: "Learn", href: "/learn" },
                { label: course.title, href: `/learn/${course.slug}` },
              ]),
          { label: lesson.title },
        ]}
      />
      <div className="mt-6">
        {unlocked ? (
          <LessonPlayer
            course={course}
            lesson={lesson}
            curriculumItems={curriculumItems}
            hasAccess={hasAccess}
          />
        ) : (
          <LockedLesson course={course} lesson={lesson} signedIn={Boolean(user)} />
        )}
      </div>
      <p className="mt-8 text-center text-sm text-muted-foreground">
        <Link href={`/learn/${course.slug}`} className="text-brand-primary hover:underline">
          Back to course overview
        </Link>
      </p>
    </div>
  );
}
