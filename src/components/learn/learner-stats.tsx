"use client";

import { motion } from "framer-motion";
import {
  Award,
  Brain,
  CheckCircle2,
  Flame,
  Lock,
  Sparkles,
  TrendingUp,
  Zap,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { getBadges, getLevel, getStreak, toDayKey } from "@/lib/learning-progress";
import { useLearningProgress } from "@/lib/use-learning-progress";
import { cn } from "@/lib/utils";

const badgeIcons = {
  "first-spark": Sparkles,
  "sharp-mind": Brain,
  flawless: CheckCircle2,
  "on-a-roll": Flame,
  "level-up": TrendingUp,
} as const;

export function CourseProgress({ lessonIds }: { lessonIds: string[] }) {
  const { progress } = useLearningProgress();
  const done = lessonIds.filter((id) => progress.completedLessons.includes(id)).length;
  const percent = lessonIds.length ? Math.round((done / lessonIds.length) * 100) : 0;
  return (
    <div className="mt-4">
      <div className="flex justify-between text-sm">
        <span>
          {done} of {lessonIds.length} published lessons complete
        </span>
        <span className="font-semibold">{percent}%</span>
      </div>
      <Progress value={percent} className="mt-2 h-2" />
    </div>
  );
}

export function LearnerStats() {
  const { progress } = useLearningProgress();
  const level = getLevel(progress.xp);
  const streak = getStreak(progress.activeDays);
  const ring = level.xpIntoLevel / level.xpForNextLevel;
  const circumference = 2 * Math.PI * 34;

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-[1.6fr_1fr_1fr]">
      <Card className="relative overflow-hidden bg-brand-navy text-brand-primary-foreground ring-0 sm:col-span-2 xl:col-span-1">
        <div className="lesson-stage absolute inset-0" aria-hidden />
        <CardContent className="relative flex items-center gap-5 p-5">
          <div className="relative size-20 shrink-0">
            <svg viewBox="0 0 80 80" className="size-20 -rotate-90">
              <circle cx="40" cy="40" r="34" fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="6" />
              <motion.circle
                cx="40"
                cy="40"
                r="34"
                fill="none"
                stroke="var(--brand-warm)"
                strokeWidth="6"
                strokeLinecap="round"
                strokeDasharray={circumference}
                initial={{ strokeDashoffset: circumference }}
                animate={{ strokeDashoffset: circumference * (1 - ring) }}
                transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
              />
            </svg>
            <span className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-[10px] uppercase tracking-widest text-white/60">Lvl</span>
              <span className="font-heading text-2xl font-bold leading-none">{level.level}</span>
            </span>
          </div>
          <div>
            <p className="section-label text-brand-warm">Your rank</p>
            <p className="font-heading text-xl font-bold">{level.title}</p>
            <p className="mt-1 font-mono text-xs text-white/60">
              {level.xpForNextLevel - level.xpIntoLevel} XP to level {level.level + 1}
            </p>
          </div>
        </CardContent>
      </Card>

      <StatCard
        icon={Zap}
        label="Total XP"
        value={progress.xp}
        hint="Earn XP from lessons and quizzes"
      />
      <StatCard
        icon={Flame}
        label="Day streak"
        value={streak}
        hint={streak > 0 ? "Keep the fire burning!" : "Learn today to start a streak"}
        accent
      />
    </div>
  );
}

function StatCard({
  icon: Icon,
  label,
  value,
  hint,
  accent,
}: {
  icon: typeof Zap;
  label: string;
  value: number;
  hint: string;
  accent?: boolean;
}) {
  return (
    <Card>
      <CardContent className="p-5">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Icon className={cn("size-4", accent ? "text-brand-secondary" : "text-brand-cyan")} />
          {label}
        </div>
        <p className="mt-2 font-heading text-3xl font-bold text-brand-primary">{value}</p>
        <p className="mt-1 text-caption text-muted-foreground">{hint}</p>
      </CardContent>
    </Card>
  );
}

export function ActivityWeek() {
  const { progress } = useLearningProgress();
  const today = new Date();
  const days = Array.from({ length: 7 }, (_, i) => {
    const date = new Date(today);
    date.setUTCDate(date.getUTCDate() - (6 - i));
    return {
      key: toDayKey(date),
      label: date.toLocaleDateString("en-KE", { weekday: "narrow", timeZone: "UTC" }),
    };
  });
  return (
    <div className="flex gap-2">
      {days.map((day) => {
        const active = progress.activeDays.includes(day.key);
        return (
          <div key={day.key} className="flex flex-col items-center gap-1">
            <span
              title={day.key}
              className={cn(
                "size-7 rounded-md border transition-colors",
                active ? "border-brand-cyan bg-brand-cyan" : "bg-muted",
              )}
            />
            <span className="text-[10px] text-muted-foreground">{day.label}</span>
          </div>
        );
      })}
    </div>
  );
}

export function Achievements() {
  const { progress } = useLearningProgress();
  const badges = getBadges(progress);
  const earned = badges.filter((badge) => badge.earned).length;

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div className="flex items-center gap-2">
          <Award className="size-5 text-brand-amber" />
          <CardTitle className="text-base">Achievements</CardTitle>
        </div>
        <span className="font-mono text-xs text-muted-foreground">
          {earned} / {badges.length} unlocked
        </span>
      </CardHeader>
      <CardContent>
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-5">
          {badges.map((badge, i) => {
            const Icon = badgeIcons[badge.id as keyof typeof badgeIcons] ?? Award;
            return (
              <motion.li
                key={badge.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06 }}
                className={cn(
                  "flex flex-col items-center rounded-lg border p-3 text-center",
                  badge.earned
                    ? "border-brand-warm/60 bg-gradient-to-b from-brand-warm/15 to-transparent"
                    : "border-dashed opacity-60",
                )}
              >
                <span
                  className={cn(
                    "flex size-10 items-center justify-center rounded-full",
                    badge.earned
                      ? "bg-brand-warm text-brand-navy shadow-[0_0_0_4px_rgba(212,163,115,0.2)]"
                      : "bg-muted text-muted-foreground",
                  )}
                >
                  {badge.earned ? <Icon className="size-5" /> : <Lock className="size-4" />}
                </span>
                <span className="mt-2 text-xs font-semibold">{badge.title}</span>
                <span className="mt-0.5 text-[11px] leading-tight text-muted-foreground">
                  {badge.description}
                </span>
              </motion.li>
            );
          })}
        </ul>
      </CardContent>
    </Card>
  );
}
