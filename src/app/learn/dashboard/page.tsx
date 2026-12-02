import Link from "next/link";
import {
  Award,
  BookOpen,
  LayoutDashboard,
  Settings,
  TrendingUp,
} from "lucide-react";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import {
  Achievements,
  ActivityWeek,
  LearnerStats,
} from "@/components/learn/learner-stats";
import {
  CertificateCard,
  MyCourses,
  type DashboardCourse,
} from "@/components/learn/my-courses";
import { requireRole } from "@/lib/auth-guards";
import { allCourses } from "@/lib/data";
import { getEnrollmentStore } from "@/lib/enrollment-store";
import { getPublishedLmsLessonsForCourse } from "@/lib/tutor-content";
import { cn } from "@/lib/utils";

export const metadata = { title: "Student Dashboard" };

const sidebarLinks = [
  { href: "/learn/dashboard", label: "My Courses", icon: BookOpen, active: true },
  { href: "/learn/dashboard", label: "Progress", icon: TrendingUp, active: false },
  { href: "/learn/dashboard", label: "Certificates", icon: Award, active: false },
  { href: "/learn/dashboard", label: "Account", icon: Settings, active: false },
];

/* Plain course data for the client list of registered courses */
const dashboardCourses: DashboardCourse[] = allCourses.map((course) => {
  const lessons = getPublishedLmsLessonsForCourse(course.slug);
  const next = lessons[0];
  return {
    slug: course.slug,
    title: course.title,
    instructor: course.instructor,
    duration: course.duration,
    lessonIds: lessons.map((lesson) => lesson.id),
    nextLessonHref: next ? `/learn/${course.slug}/lesson/${next.id}` : `/learn/${course.slug}`,
    nextLessonLabel: next
      ? `${next.moduleTitle ? `${next.moduleTitle}: ` : ""}${next.title}`
      : course.curriculum[0]?.lessons[0] ?? "Course introduction",
  };
});

export default async function DashboardPage() {
  const { user } = await requireRole("student");
  const displayName = user.firstName ?? user.email?.split("@")[0] ?? "Student";
  const enrollments = await (await getEnrollmentStore()).listEnrollments(user.id);

  return (
    <div className="container-page py-10">
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Learn", href: "/learn" },
          { label: "Dashboard" },
        ]}
      />

      <div className="flex items-center gap-2">
        <LayoutDashboard className="size-6 text-brand-primary" />
        <h1 className="text-3xl font-bold">Student dashboard</h1>
        <Badge variant="outline" className="ml-2 border-brand-primary/30 bg-brand-primary/10 text-brand-primary">
          Student
        </Badge>
      </div>
      <p className="mt-2 text-muted-foreground">
        Welcome back, {displayName}. Track your enrolled courses, progress, and certificates.
      </p>

      <div className="mt-8 flex flex-col gap-8 lg:flex-row">
        <aside className="w-full shrink-0 lg:w-56">
          <nav className="space-y-1 rounded-lg border bg-card p-2">
            {sidebarLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className={cn(
                  "flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium transition-colors",
                  link.active
                    ? "bg-brand-navy text-white"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground",
                )}
              >
                <link.icon className="size-4" />
                {link.label}
              </Link>
            ))}
          </nav>
        </aside>

        <div className="flex-1 space-y-6">
          <LearnerStats />

          <MyCourses courses={dashboardCourses} enrollments={enrollments} />

          <Card>
            <CardContent className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="font-semibold">This week</p>
                <p className="text-sm text-muted-foreground">
                  Days you completed a lesson or knowledge check
                </p>
              </div>
              <ActivityWeek />
            </CardContent>
          </Card>

          <Achievements />

          <CertificateCard courses={dashboardCourses} enrollments={enrollments} />
        </div>
      </div>
    </div>
  );
}
