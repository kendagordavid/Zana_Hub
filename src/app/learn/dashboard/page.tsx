import Link from "next/link";
import {
  Award,
  BookOpen,
  LayoutDashboard,
  Play,
  Settings,
  TrendingUp,
} from "lucide-react";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Achievements,
  ActivityWeek,
  CourseProgress,
  LearnerStats,
} from "@/components/learn/learner-stats";
import { requireRole } from "@/lib/auth-guards";
import { courses } from "@/lib/data";
import { getPublishedLmsLessonsForCourse } from "@/lib/tutor-content";
import { cn } from "@/lib/utils";

export const metadata = { title: "Student Dashboard" };

const sidebarLinks = [
  { href: "/learn/dashboard", label: "My Courses", icon: BookOpen, active: true },
  { href: "/learn/dashboard", label: "Progress", icon: TrendingUp, active: false },
  { href: "/learn/dashboard", label: "Certificates", icon: Award, active: false },
  { href: "/learn/dashboard", label: "Account", icon: Settings, active: false },
];

const enrolledCourse = courses[0];
const enrolledLessons = enrolledCourse
  ? getPublishedLmsLessonsForCourse(enrolledCourse.slug)
  : [];
const nextLesson = enrolledLessons[0];

export default async function DashboardPage() {
  const { user } = await requireRole("student");
  const displayName = user.firstName ?? user.email?.split("@")[0] ?? "Student";

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Learn", href: "/learn" },
          { label: "Dashboard" },
        ]}
      />

      <div className="flex items-center gap-2">
        <LayoutDashboard className="size-6 text-brand-cyan" />
        <h1 className="text-3xl font-bold">Student dashboard</h1>
        <Badge variant="outline" className="ml-2 border-brand-cyan/30 bg-brand-cyan/10 text-brand-cyan">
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

          {enrolledCourse && (
            <Card className="corner-brackets overflow-hidden">
              <div className="grid lg:grid-cols-3">
                <CardHeader className="lg:col-span-2">
                  <Badge className="mb-2 w-fit bg-brand-cyan/10 text-brand-cyan">
                    In progress
                  </Badge>
                  <CardTitle>{enrolledCourse.title}</CardTitle>
                  <p className="text-sm text-muted-foreground">
                    {enrolledCourse.instructor} · {enrolledCourse.duration}
                  </p>
                  <CourseProgress
                    lessonIds={enrolledLessons.map((lesson) => lesson.id)}
                  />
                </CardHeader>
                <CardContent className="flex flex-col justify-center border-t lg:border-t-0 lg:border-l">
                  <p className="text-sm font-medium">Next lesson</p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {nextLesson?.moduleTitle
                      ? `${nextLesson.moduleTitle}: ${nextLesson.title}`
                      : "Control board wiring basics"}
                  </p>
                  <Button
                    className="mt-4 btn-primary"
                    render={
                      <Link
                        href={
                          nextLesson
                            ? `/learn/${enrolledCourse.slug}/lesson/${nextLesson.id}`
                            : `/learn/${enrolledCourse.slug}`
                        }
                      />
                    }
                  >
                    <Play className="size-4" />
                    Continue learning
                  </Button>
                </CardContent>
              </div>
            </Card>
          )}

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

          <Card className="corner-brackets">
            <CardHeader>
              <div className="flex items-center gap-2">
                <Award className="size-5 text-brand-amber" />
                <CardTitle className="text-base">Certificate</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="font-medium">
                    Introduction to Gate Automation
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Complete all modules to unlock your certificate
                  </p>
                </div>
                <Button variant="outline" disabled>
                  Download certificate
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
