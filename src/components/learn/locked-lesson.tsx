import Link from "next/link";
import { Lock } from "lucide-react";
import { signInAction } from "@/app/auth/actions";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { instalmentDeposits } from "@/lib/enrollments";
import { formatPrice } from "@/lib/format";
import type { Course } from "@/types";
import type { TutorContent } from "@/types/tutor-content";

/** Shown instead of the player when a lesson needs a paid enrollment the learner doesn't have. */
export function LockedLesson({
  course,
  lesson,
  signedIn,
}: {
  course: Course;
  lesson: TutorContent;
  signedIn: boolean;
}) {
  const deposit = instalmentDeposits[course.slug];

  return (
    <div className="grid gap-8 lg:grid-cols-3">
      <div className="lg:col-span-2">
        <div className="relative aspect-video overflow-hidden rounded-lg bg-brand-navy shadow-lg">
          <div className="lesson-stage absolute inset-0" />
          <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center text-white">
            <span className="flex size-16 items-center justify-center rounded-full bg-white/10 backdrop-blur">
              <Lock className="size-7" aria-hidden />
            </span>
            <p className="mt-4 font-semibold">This lesson is for enrolled learners</p>
            <p className="mt-1 text-sm text-white/70">Register for {course.title} to unlock every lesson.</p>
          </div>
        </div>
        {lesson.moduleTitle && <p className="section-label mt-6">{lesson.moduleTitle}</p>}
        <h1 className="mt-1 text-2xl font-bold sm:text-3xl">{lesson.title}</h1>
        <p className="mt-3 leading-relaxed text-muted-foreground">{lesson.description}</p>
      </div>

      <aside>
        <Card className="sticky top-24">
          <CardContent className="p-6">
            <p className="text-3xl font-bold text-brand-navy">{formatPrice(course.price)}</p>
            <p className="mt-1 text-sm text-muted-foreground">
              {deposit ? `Or start with a ${formatPrice(deposit)} deposit` : "One-time payment · Lifetime access"}
            </p>
            <Button
              size="lg"
              className="btn-accent mt-4 w-full"
              render={<Link href={`/learn/register?course=${course.slug}`} />}
            >
              Register &amp; pay
            </Button>
            {!signedIn && (
              <form action={signInAction} className="mt-2">
                <input type="hidden" name="returnTo" value={`/learn/${course.slug}/lesson/${lesson.id}`} />
                <Button type="submit" variant="outline" className="w-full">
                  Already paid? Sign in
                </Button>
              </form>
            )}
            <p className="mt-4 text-xs text-muted-foreground">Pay with M-Pesa or bank transfer.</p>
          </CardContent>
        </Card>
      </aside>
    </div>
  );
}
