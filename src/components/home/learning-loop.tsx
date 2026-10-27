"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Award,
  Brain,
  Check,
  Flame,
  Play,
  Sparkles,
  Zap,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const STEP_MS = 3200;
const ease = [0.22, 1, 0.36, 1] as const;

const steps = [
  {
    icon: Play,
    title: "Watch",
    description: "Short, practical video lessons recorded on real installation sites.",
  },
  {
    icon: Brain,
    title: "Check",
    description: "A quick knowledge check after each lesson, with instant explanations.",
  },
  {
    icon: Zap,
    title: "Earn XP",
    description: "Every lesson and correct answer earns XP. Keep a daily streak going.",
  },
  {
    icon: Award,
    title: "Level up",
    description: "Climb from Apprentice to Master Engineer and unlock badges and certificates.",
  },
];

export function LearningLoop({ previewHref }: { previewHref: string }) {
  const reduceMotion = useReducedMotion();
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const autoplay = !reduceMotion && !paused;

  useEffect(() => {
    if (!autoplay) return;
    const timer = setTimeout(() => setActive((i) => (i + 1) % steps.length), STEP_MS);
    return () => clearTimeout(timer);
  }, [active, autoplay]);

  return (
    <section className="relative overflow-hidden py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_1fr] lg:gap-16">
          <div
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
          >
            <div className="accent-rule mb-4" />
            <p className="section-label">How learning works</p>
            <h2 className="mt-2 font-bold text-brand-primary">
              Learning that feels like levelling up
            </h2>
            <p className="mt-3 max-w-md text-muted-foreground">
              Every course follows the same simple loop, so you always know what
              to do next — and you can see yourself getting better.
            </p>

            <ol className="mt-8 space-y-2">
              {steps.map((step, i) => {
                const isActive = i === active;
                return (
                  <li key={step.title}>
                    <button
                      type="button"
                      onClick={() => setActive(i)}
                      aria-current={isActive ? "step" : undefined}
                      className={cn(
                        "relative flex w-full items-start gap-4 overflow-hidden rounded-lg border p-4 text-left transition-colors",
                        isActive
                          ? "border-brand-primary/20 bg-card shadow-[0_12px_30px_-18px_rgba(26,46,31,0.4)]"
                          : "border-transparent hover:bg-muted/60",
                      )}
                    >
                      <span
                        className={cn(
                          "flex size-9 shrink-0 items-center justify-center rounded-full transition-colors",
                          isActive
                            ? "bg-brand-primary text-brand-primary-foreground"
                            : "bg-muted text-muted-foreground",
                        )}
                      >
                        <step.icon className="size-4" />
                      </span>
                      <span>
                        <span className="flex items-baseline gap-2">
                          <span className="font-mono text-xs text-muted-foreground">0{i + 1}</span>
                          <span className="font-semibold">{step.title}</span>
                        </span>
                        <span
                          className={cn(
                            "mt-0.5 block text-sm leading-relaxed text-muted-foreground transition-opacity",
                            !isActive && "opacity-70",
                          )}
                        >
                          {step.description}
                        </span>
                      </span>
                      {isActive && autoplay && (
                        <motion.span
                          key={active}
                          aria-hidden
                          className="absolute bottom-0 left-0 h-0.5 bg-brand-secondary"
                          initial={{ width: "0%" }}
                          animate={{ width: "100%" }}
                          transition={{ duration: STEP_MS / 1000, ease: "linear" }}
                        />
                      )}
                    </button>
                  </li>
                );
              })}
            </ol>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button className="btn-primary btn-sheen h-11 px-5 font-semibold" render={<Link href={previewHref} />}>
                Try a free lesson
                <ArrowRight className="size-4" />
              </Button>
              <Button
                variant="outline"
                className="h-11 border-brand-primary/25 px-5 hover:border-brand-primary hover:bg-accent"
                render={<Link href="/learn" />}
              >
                Browse courses
              </Button>
            </div>
          </div>

          <div className="relative">
            <div aria-hidden className="absolute -inset-6 -z-10 rounded-[2rem] bg-gradient-to-br from-brand-warm/25 via-transparent to-brand-cyan/20 blur-2xl" />
            <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-brand-navy p-5 text-brand-primary-foreground shadow-[0_40px_80px_-40px_rgba(26,46,31,0.7)] sm:p-7">
              <div aria-hidden className="lesson-stage absolute inset-0" />
              <div className="relative flex items-center justify-between text-xs text-white/60">
                <span className="font-mono">Introduction to Gate Automation</span>
                <span className="flex items-center gap-1 rounded-full bg-white/10 px-2 py-0.5 font-semibold text-brand-warm">
                  <Flame className="size-3" /> 5 day streak
                </span>
              </div>
              <div className="relative mt-5 min-h-[270px]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={active}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -14 }}
                    transition={{ duration: 0.35, ease }}
                  >
                    {active === 0 && <WatchDemo />}
                    {active === 1 && <CheckDemo />}
                    {active === 2 && <XpDemo />}
                    {active === 3 && <LevelDemo />}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function WatchDemo() {
  return (
    <div>
      <div className="relative flex aspect-video items-center justify-center overflow-hidden rounded-lg border border-white/10 bg-black/30">
        <span className="flex size-14 items-center justify-center rounded-full bg-brand-warm text-brand-navy">
          <Play className="ml-0.5 size-6 fill-current" />
        </span>
        <div className="absolute inset-x-3 bottom-3">
          <div className="h-1 overflow-hidden rounded-full bg-white/15">
            <motion.div
              className="h-full bg-brand-warm"
              initial={{ width: "10%" }}
              animate={{ width: "72%" }}
              transition={{ duration: 2.6, ease: "linear" }}
            />
          </div>
          <div className="mt-1.5 flex justify-between font-mono text-[10px] text-white/60">
            <span>Limit switches and photocells</span>
            <span>14:55</span>
          </div>
        </div>
      </div>
      <p className="mt-4 text-sm text-white/70">Module 3 · Control &amp; Wiring</p>
    </div>
  );
}

const demoOptions = [
  "Speed up to finish closing",
  "Stop and reverse to open",
  "Sound an alarm only",
];

function CheckDemo() {
  const [picked, setPicked] = useState(false);
  useEffect(() => {
    const timer = setTimeout(() => setPicked(true), 1100);
    return () => clearTimeout(timer);
  }, []);
  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-widest text-brand-warm">Knowledge check</p>
      <p className="mt-2 font-medium">
        A car is in the gateway while the gate is closing. What should the photocells make it do?
      </p>
      <ul className="mt-4 space-y-2">
        {demoOptions.map((option, i) => {
          const correct = i === 1;
          return (
            <li
              key={option}
              className={cn(
                "flex items-center gap-3 rounded-md border px-3 py-2.5 text-sm transition-all duration-300",
                picked && correct
                  ? "border-brand-teal bg-brand-teal/20"
                  : "border-white/10 bg-white/5",
                picked && !correct && "opacity-50",
              )}
            >
              <span
                className={cn(
                  "flex size-5 items-center justify-center rounded-full border border-white/20 font-mono text-[10px] transition-colors",
                  picked && correct && "border-brand-teal bg-brand-teal text-brand-navy",
                )}
              >
                {picked && correct ? <Check className="size-3" /> : String.fromCharCode(65 + i)}
              </span>
              {option}
            </li>
          );
        })}
      </ul>
      <p className={cn("mt-3 text-xs text-brand-teal transition-opacity", picked ? "opacity-100" : "opacity-0")}>
        Correct — safety beams reverse the gate so it can&apos;t close on a vehicle.
      </p>
    </div>
  );
}

function XpDemo() {
  return (
    <div className="flex flex-col items-center pt-4 text-center">
      <motion.p
        initial={{ scale: 0.6, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 260, damping: 14 }}
        className="font-heading text-6xl font-bold text-brand-warm"
      >
        +105
        <span className="ml-1 text-2xl">XP</span>
      </motion.p>
      <div className="mt-6 w-full max-w-xs space-y-2 text-left text-sm">
        {[
          ["Lesson complete", "+50"],
          ["3 correct answers", "+30"],
          ["Perfect score bonus", "+25"],
        ].map(([label, xp], i) => (
          <motion.div
            key={label}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 + i * 0.25 }}
            className="flex justify-between border-b border-white/10 pb-2"
          >
            <span className="text-white/75">{label}</span>
            <span className="font-mono text-brand-warm">{xp}</span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function LevelDemo() {
  return (
    <div className="pt-2">
      <div className="flex items-center gap-4">
        <motion.span
          initial={{ rotate: -20, scale: 0.6 }}
          animate={{ rotate: 0, scale: 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 12 }}
          className="flex size-16 items-center justify-center rounded-full bg-brand-warm text-brand-navy shadow-[0_0_0_6px_rgba(212,163,115,0.2)]"
        >
          <Sparkles className="size-7" />
        </motion.span>
        <div>
          <p className="text-xs uppercase tracking-widest text-white/60">Level up!</p>
          <p className="font-heading text-2xl font-bold">Level 3 · Field Technician</p>
        </div>
      </div>
      <div className="mt-6 h-2 overflow-hidden rounded-full bg-white/10">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-brand-teal to-brand-warm"
          initial={{ width: "92%" }}
          animate={{ width: ["92%", "100%", "0%", "18%"] }}
          transition={{ duration: 1.6, times: [0, 0.4, 0.45, 1], ease: "easeOut" }}
        />
      </div>
      <p className="mt-6 text-xs font-semibold uppercase tracking-widest text-white/60">Badges unlocked</p>
      <div className="mt-3 flex gap-3">
        {["First Spark", "Flawless Circuit", "On a Roll"].map((badge, i) => (
          <motion.span
            key={badge}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 + i * 0.2 }}
            className="rounded-full border border-brand-warm/40 bg-brand-warm/10 px-3 py-1 text-xs font-medium text-brand-warm"
          >
            {badge}
          </motion.span>
        ))}
      </div>
    </div>
  );
}
