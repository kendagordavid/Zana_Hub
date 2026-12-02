"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Circle,
  Clock,
  Flame,
  Lock,
  Play,
  Zap,
} from "lucide-react";
import { toast } from "sonner";
import { KnowledgeCheck } from "@/components/learn/knowledge-check";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { lessonQuizzes } from "@/data/lesson-quizzes";
import { completeLesson, getLevel, getStreak } from "@/lib/learning-progress";
import { useLearningProgress } from "@/lib/use-learning-progress";
import type { Course } from "@/types";
import type { TutorContent } from "@/types/tutor-content";
import { cn } from "@/lib/utils";

type LessonPlayerProps = {
  course: Course;
  lesson: TutorContent;
  curriculumItems: TutorContent[];
  /** False while watching a free preview without having paid */
  hasAccess: boolean;
};

export function LessonPlayer({
  course,
  lesson,
  curriculumItems,
  hasAccess,
}: LessonPlayerProps) {
  const router = useRouter();
  const { progress, update } = useLearningProgress();

  const currentIndex = curriculumItems.findIndex((item) => item.id === lesson.id);
  const previous = currentIndex > 0 ? curriculumItems[currentIndex - 1] : null;
  const next =
    currentIndex >= 0 && currentIndex < curriculumItems.length - 1
      ? curriculumItems[currentIndex + 1]
      : null;

  const completedHere = curriculumItems.filter((item) =>
    progress.completedLessons.includes(item.id),
  ).length;
  const coursePercent =
    curriculumItems.length > 0
      ? Math.round((completedHere / curriculumItems.length) * 100)
      : 0;
  const isComplete = progress.completedLessons.includes(lesson.id);
  const level = getLevel(progress.xp);
  const streak = getStreak(progress.activeDays);
  const quiz = lessonQuizzes[lesson.id];

  const lessonHref = (item: TutorContent) =>
    `/learn/${course.slug}/lesson/${item.id}`;

  const nextHref = next ? lessonHref(next) : null;
  const previousHref = previous ? lessonHref(previous) : null;

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      const target = event.target as HTMLElement | null;
      if (target?.closest("input, textarea, select, [contenteditable]")) return;
      if (event.key === "ArrowRight" && nextHref) router.push(nextHref);
      if (event.key === "ArrowLeft" && previousHref) router.push(previousHref);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [nextHref, previousHref, router]);

  function markComplete() {
    let gained = 0;
    update((current) => {
      const result = completeLesson(current, lesson.id);
      gained = result.xpGained;
      return result.progress;
    });
    if (gained > 0) {
      const before = getLevel(progress.xp).level;
      const after = getLevel(progress.xp + gained);
      toast.success(`Lesson complete · +${gained} XP`, {
        description:
          after.level > before
            ? `Level up! You're now a ${after.title}.`
            : next
              ? `Up next: ${next.title}`
              : "You've finished every published lesson in this course.",
      });
    }
  }

  return (
    <div className="grid gap-8 lg:grid-cols-3">
      <div className="space-y-6 lg:col-span-2">
        <div className="group relative aspect-video overflow-hidden rounded-lg bg-brand-navy shadow-[0_24px_60px_-24px_rgb(var(--rgb-ink)/0.55)]">
          <div className="lesson-stage absolute inset-0" />
          <div className="absolute inset-x-0 top-0 flex items-center justify-between p-4 text-xs text-white/70">
            <span className="rounded-full bg-white/10 px-2.5 py-1 backdrop-blur">
              {lesson.moduleTitle}
            </span>
            {lesson.duration && (
              <span className="flex items-center gap-1 rounded-full bg-white/10 px-2.5 py-1 font-mono backdrop-blur">
                <Clock className="size-3" />
                {lesson.duration}
              </span>
            )}
          </div>
          <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
            <motion.span
              whileHover={{ scale: 1.06 }}
              className="relative flex size-20 items-center justify-center rounded-full bg-brand-warm text-brand-navy shadow-lg"
            >
              <span className="absolute inset-0 animate-ping rounded-full bg-brand-warm/40 [animation-duration:2.4s]" />
              <Play className="relative ml-1 size-8 fill-current" />
            </motion.span>
            <p className="mt-4 text-sm text-white/70">
              Video preview — streaming is not enabled in this demo
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="section-label">
              Lesson {currentIndex + 1} of {curriculumItems.length}
            </p>
            <h1 className="mt-1 text-2xl font-bold sm:text-3xl">{lesson.title}</h1>
            <p className="mt-3 leading-relaxed text-muted-foreground">
              {lesson.description}
            </p>
          </div>
          <Button
            onClick={markComplete}
            disabled={isComplete}
            className={cn(
              "shrink-0 font-semibold",
              isComplete
                ? "bg-brand-primary/15 text-brand-primary disabled:opacity-100"
                : "btn-primary",
            )}
          >
            {isComplete ? (
              <>
                <CheckCircle2 className="size-4 text-brand-primary" />
                Completed
              </>
            ) : (
              <>
                <Zap className="size-4" />
                Mark complete · +50 XP
              </>
            )}
          </Button>
        </div>

        {quiz && <KnowledgeCheck lessonId={lesson.id} questions={quiz} />}

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex gap-2">
            {previous ? (
              <Button variant="outline" render={<Link href={lessonHref(previous)} />}>
                <ChevronLeft className="size-4" />
                Previous
              </Button>
            ) : (
              <Button variant="outline" disabled>
                <ChevronLeft className="size-4" />
                Previous
              </Button>
            )}
            {next ? (
              <Button className="btn-primary" render={<Link href={lessonHref(next)} />}>
                Next
                <ChevronRight className="size-4" />
              </Button>
            ) : (
              <Button disabled>
                Next
                <ChevronRight className="size-4" />
              </Button>
            )}
          </div>
          <p className="hidden text-caption text-muted-foreground sm:block">
            Tip: use <kbd className="kbd">←</kbd> <kbd className="kbd">→</kbd> to move between lessons
          </p>
        </div>
      </div>

      <aside className="space-y-4">
        <Card className="overflow-hidden">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-caption text-muted-foreground">Level {level.level}</p>
                <p className="font-semibold text-brand-primary">{level.title}</p>
              </div>
              <div className="flex items-center gap-1 rounded-full bg-brand-secondary/10 px-2.5 py-1 text-sm font-semibold text-brand-secondary">
                <Flame className="size-4" />
                {streak}
                <span className="sr-only">day streak</span>
              </div>
            </div>
            <div className="mt-3 h-2 overflow-hidden rounded-full bg-muted">
              <motion.div
                className="neon-bar h-full rounded-full"
                initial={false}
                animate={{ width: `${(level.xpIntoLevel / level.xpForNextLevel) * 100}%` }}
                transition={{ type: "spring", stiffness: 120, damping: 20 }}
              />
            </div>
            <p className="mt-1.5 font-mono text-caption text-muted-foreground">
              {level.xpIntoLevel} / {level.xpForNextLevel} XP to next level
            </p>
          </CardContent>
        </Card>

        <Card className="sticky top-24">
          <CardContent className="p-4">
            <p className="font-semibold">{course.title}</p>
            <div className="mt-2 flex items-center justify-between text-sm">
              <span className="text-muted-foreground">
                {completedHere} of {curriculumItems.length} complete
              </span>
              <span className="font-medium">{coursePercent}%</span>
            </div>
            <Progress value={coursePercent} className="mt-2" />
            <ul className="mt-4 space-y-2">
              {curriculumItems.map((item, i) => {
                const isCurrent = item.id === lesson.id;
                const done = progress.completedLessons.includes(item.id);
                const locked = !hasAccess && item.visibility !== "free-preview";
                return (
                  <li key={item.id}>
                    <Link
                      href={lessonHref(item)}
                      className={cn(
                        "flex items-start gap-3 rounded-lg border px-3 py-2 text-sm transition-colors",
                        isCurrent
                          ? "border-brand-primary bg-brand-primary/5 font-medium"
                          : "hover:bg-muted/50",
                      )}
                    >
                      {locked ? (
                        <Lock className="mt-0.5 size-4 shrink-0 text-muted-foreground/70" aria-label="Locked" />
                      ) : done ? (
                        <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-brand-primary" />
                      ) : (
                        <Circle className="mt-0.5 size-4 shrink-0 text-muted-foreground/50" />
                      )}
                      <span className="min-w-0">
                        <span className="line-clamp-2">
                          {i + 1}. {item.title}
                        </span>
                        {item.duration && (
                          <span className="mt-0.5 block font-mono text-xs text-muted-foreground">
                            {item.duration}
                            {lessonQuizzes[item.id] && " · quiz"}
                          </span>
                        )}
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
            {!hasAccess && (
              <div className="mt-4 rounded-lg bg-secondary p-4">
                <p className="text-sm font-semibold">You&apos;re watching a free preview</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Register to unlock all {curriculumItems.length} lessons.
                </p>
                <Button
                  className="btn-accent mt-3 w-full"
                  render={<Link href={`/learn/register?course=${course.slug}`} />}
                >
                  Register &amp; pay
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      </aside>
    </div>
  );
}
