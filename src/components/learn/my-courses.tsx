"use client";

import Link from "next/link";
import { Award, BookOpen, Play } from "lucide-react";
import { CourseProgress } from "@/components/learn/learner-stats";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatPrice } from "@/lib/format";
import { useEnrollments } from "@/lib/use-enrollments";

export type DashboardCourse = {
  slug: string;
  title: string;
  instructor: string;
  duration: string;
  lessonIds: string[];
  nextLessonHref: string;
  nextLessonLabel: string;
};

/** The learner's registered courses, read from the enrollments saved at registration. */
export function MyCourses({ courses }: { courses: DashboardCourse[] }) {
  const { enrollments } = useEnrollments();
  const enrolled = enrollments
    .map((enrollment) => ({ enrollment, course: courses.find((course) => course.slug === enrollment.courseSlug) }))
    .filter((item): item is { enrollment: (typeof enrollments)[number]; course: DashboardCourse } => Boolean(item.course));

  if (enrolled.length === 0) {
    return (
      <Card className="corner-brackets">
        <CardContent className="flex flex-col items-start gap-4 p-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <BookOpen className="mt-0.5 size-5 text-brand-primary" aria-hidden />
            <div>
              <p className="font-semibold">You haven&apos;t registered for a course yet</p>
              <p className="text-sm text-muted-foreground">
                Pick a course and it will show up here with your progress.
              </p>
            </div>
          </div>
          <div className="flex gap-2">
            <Button className="btn-primary" render={<Link href="/gate-automation" />}>
              Gate Automation
            </Button>
            <Button variant="outline" render={<Link href="/learn" />}>
              All courses
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <>
      {enrolled.map(({ enrollment, course }) => {
        const balance = enrollment.total - enrollment.amountDue;
        return (
          <Card key={course.slug} className="corner-brackets overflow-hidden">
            <div className="grid lg:grid-cols-3">
              <CardHeader className="lg:col-span-2">
                <div className="mb-2 flex flex-wrap gap-2">
                  <Badge className="w-fit bg-accent text-brand-primary">In progress</Badge>
                  {balance > 0 && (
                    <Badge variant="outline" className="w-fit">
                      Balance {formatPrice(balance)}
                    </Badge>
                  )}
                </div>
                <CardTitle>{course.title}</CardTitle>
                <p className="text-sm text-muted-foreground">
                  {course.instructor} · {course.duration} · Ref{" "}
                  <span className="font-mono">{enrollment.reference}</span>
                </p>
                <CourseProgress lessonIds={course.lessonIds} />
              </CardHeader>
              <CardContent className="flex flex-col justify-center border-t lg:border-t-0 lg:border-l">
                <p className="text-sm font-medium">Next lesson</p>
                <p className="mt-1 text-sm text-muted-foreground">{course.nextLessonLabel}</p>
                <Button className="btn-primary mt-4" render={<Link href={course.nextLessonHref} />}>
                  <Play className="size-4" />
                  Continue learning
                </Button>
              </CardContent>
            </div>
          </Card>
        );
      })}
    </>
  );
}

/** Certificate status for the most recent course. */
export function CertificateCard() {
  const { enrollments } = useEnrollments();
  const latest = enrollments[0];

  return (
    <Card className="corner-brackets">
      <CardHeader>
        <div className="flex items-center gap-2">
          <Award className="size-5 text-brand-neon-deep" />
          <CardTitle className="text-base">Certificate</CardTitle>
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-medium">{latest?.courseTitle ?? "No course yet"}</p>
            <p className="text-sm text-muted-foreground">
              {latest ? "Complete all modules to unlock your certificate" : "Register for a course to work towards a certificate"}
            </p>
          </div>
          <Button variant="outline" disabled>
            Download certificate
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
