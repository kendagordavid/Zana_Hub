import Link from "next/link";
import { notFound } from "next/navigation";
import { LessonPlayer } from "@/components/learn/lesson-player";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { GATE_COURSE_SLUG } from "@/data/gate-automation";
import { tutorContent } from "@/data/tutor-content";
import { getCourse } from "@/lib/data";
import { getPublishedLmsLessonsForCourse } from "@/lib/tutor-content";

type Props = { params: Promise<{ slug: string; lessonId: string }> };

export function generateStaticParams() {
  return tutorContent
    .filter(
      (item) => item.type === "lms-lesson" && item.status === "published",
    )
    .map((item) => ({
      slug: item.destinationId,
      lessonId: item.id,
    }));
}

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

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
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
        <LessonPlayer
          course={course}
          lesson={lesson}
          curriculumItems={curriculumItems}
        />
      </div>
      <p className="mt-8 text-center text-sm text-muted-foreground">
        <Link href={`/learn/${course.slug}`} className="text-brand-cyan hover:underline">
          Back to course overview
        </Link>
      </p>
    </div>
  );
}
