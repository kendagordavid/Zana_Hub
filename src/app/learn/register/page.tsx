import { withAuth } from "@workos-inc/authkit-nextjs";
import { PageHero } from "@/components/shared/page-hero";
import {
  CourseRegistration,
  type RegistrationCourse,
} from "@/components/learn/course-registration";
import { isAuthConfigured } from "@/lib/auth-config";
import { allCourses } from "@/lib/data";
import { getPublishedLmsLessonsForCourse } from "@/lib/tutor-content";

export const metadata = {
  title: "Course Registration",
  description: "Register and pay for a Zana Hub course with M-Pesa, card, or bank transfer.",
};

type Props = { searchParams: Promise<{ course?: string | string[] }> };

/* Plain data for the client form; "Start learning" opens the first lesson when there is one */
const registrationCourses: RegistrationCourse[] = allCourses.map((course) => {
  const firstLesson = getPublishedLmsLessonsForCourse(course.slug)[0];
  return {
    slug: course.slug,
    title: course.title,
    price: course.price,
    duration: course.duration,
    modules: course.modules,
    instructor: course.instructor,
    image: course.image,
    startHref: firstLesson ? `/learn/${course.slug}/lesson/${firstLesson.id}` : `/learn/${course.slug}`,
  };
});

export default async function CourseRegistrationPage({ searchParams }: Props) {
  const { course } = await searchParams;
  const requested = Array.isArray(course) ? course[0] : course;
  const initialSlug = registrationCourses.some((item) => item.slug === requested)
    ? requested!
    : registrationCourses[0].slug;

  // Signed-in learners don't have to retype their name and email
  const user = isAuthConfigured() ? (await withAuth()).user : null;

  return (
    <>
      <PageHero
        eyebrow="Register and pay"
        title="Course registration"
        description="Three quick steps: your details, your course, and payment. Your course appears on your dashboard as soon as you finish."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Learn", href: "/learn" },
          { label: "Register" },
        ]}
      />
      <section className="section-y pt-10 lg:pt-12">
        <div className="container-page max-w-2xl">
          <CourseRegistration
            courses={registrationCourses}
            initialSlug={initialSlug}
            prefill={{
              firstName: user?.firstName ?? undefined,
              lastName: user?.lastName ?? undefined,
              email: user?.email,
            }}
          />
        </div>
      </section>
    </>
  );
}
