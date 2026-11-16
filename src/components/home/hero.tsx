"use client";

import type { PointerEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Flame,
  GraduationCap,
  ShoppingBag,
  Wrench,
} from "lucide-react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { CountUp } from "@/components/shared/count-up";
import { Button } from "@/components/ui/button";
import { siteImages } from "@/lib/media-paths";
import { cn } from "@/lib/utils";

const pillars = [
  {
    href: "/learn",
    icon: BookOpen,
    title: "Learn",
    description: "Self-paced courses in PLC, electrical safety, and smart access.",
    tags: ["Quizzes", "XP", "Badges"],
  },
  {
    href: "/training",
    icon: GraduationCap,
    title: "Training",
    description: "Instructor-led workshops and field certification for installers.",
  },
  {
    href: "/products",
    icon: ShoppingBag,
    title: "Products",
    description: "Door operators, access control, locks, and installer tools.",
  },
  {
    href: "/consultancy",
    icon: Wrench,
    title: "Technical services",
    description: "Professional installation of doors, access control, and power across Kenya.",
  },
];

const ease = [0.22, 1, 0.36, 1] as const;

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.5, ease },
  }),
};

export function Hero() {
  const reduceMotion = useReducedMotion();
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const rotateX = useSpring(useTransform(pointerY, [-0.5, 0.5], [6, -6]), {
    stiffness: 120,
    damping: 18,
  });
  const rotateY = useSpring(useTransform(pointerX, [-0.5, 0.5], [-8, 8]), {
    stiffness: 120,
    damping: 18,
  });
  // Floating cards drift opposite the image for a sense of depth.
  const floatX = useTransform(rotateY, [-8, 8], [10, -10]);
  const floatY = useTransform(rotateX, [-6, 6], [-8, 8]);

  function onPointerMove(event: PointerEvent<HTMLDivElement>) {
    if (reduceMotion || event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    pointerX.set((event.clientX - rect.left) / rect.width - 0.5);
    pointerY.set((event.clientY - rect.top) / rect.height - 0.5);
  }

  function onPointerLeave() {
    pointerX.set(0);
    pointerY.set(0);
  }

  return (
    <section className="relative isolate overflow-hidden border-b border-border bg-background">
      <div aria-hidden className="hero-atmosphere absolute inset-0 -z-10" />

      <div className="container-page py-14 sm:py-20 lg:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <motion.div initial="hidden" animate="visible" className="max-w-xl lg:max-w-none">
            <motion.p custom={0} variants={fadeUp} className="section-label mb-4 flex items-center gap-2">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-brand-neon/70" />
                <span className="relative inline-flex size-2 rounded-full bg-brand-neon shadow-[0_0_8px_rgb(var(--rgb-neon)/0.9)]" />
              </span>
              Nairobi · Engineering education
            </motion.p>
            <motion.h1
              custom={1}
              variants={fadeUp}
              className="text-brand-primary"
            >
              Build{" "}
              <span className="relative inline-block whitespace-nowrap text-brand-secondary">
                real skills
                <svg
                  aria-hidden
                  viewBox="0 0 200 12"
                  preserveAspectRatio="none"
                  className="absolute -bottom-1.5 left-0 h-3 w-full text-brand-warm"
                >
                  <motion.path
                    d="M2 9 C 50 2, 120 2, 198 7"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="4"
                    strokeLinecap="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ delay: 0.7, duration: 0.8, ease }}
                  />
                </svg>
              </span>{" "}
              in automation — from your first course to your first installation.
            </motion.h1>
            <motion.p custom={2} variants={fadeUp} className="mt-6 text-body-lg text-muted-foreground">
              Zana Hub connects Kenyan learners and technicians with structured
              online courses, hands-on workshops, professional equipment, and
              expert field support.
            </motion.p>
            <motion.div custom={3} variants={fadeUp} className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button
                size="lg"
                className="btn-primary btn-sheen h-11 px-5 font-semibold"
                render={<Link href="/learn/register" />}
              >
                Enroll in a course
                <ArrowRight className="size-4 transition-transform group-hover/button:translate-x-0.5" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="h-11 border-brand-primary/30 px-5 hover:border-brand-primary hover:bg-accent"
                render={<Link href="/training" />}
              >
                View training schedule
              </Button>
            </motion.div>
            <motion.div
              custom={4}
              variants={fadeUp}
              className="mt-8 flex items-center gap-3 text-sm text-muted-foreground"
            >
              <div className="flex -space-x-2">
                {["JM", "SO", "PK"].map((initials, i) => (
                  <span
                    key={initials}
                    className="flex size-8 items-center justify-center rounded-full border-2 border-background font-mono text-[10px] font-semibold text-brand-primary-foreground"
                    style={{
                      background: ["var(--brand-primary)", "var(--brand-secondary)", "var(--brand-accent)"][i],
                    }}
                  >
                    {initials}
                  </span>
                ))}
              </div>
              <span>
                Taught by practising engineers · courses rated{" "}
                <strong className="text-foreground">4.8 / 5</strong>
              </span>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease, delay: 0.2 }}
            onPointerMove={onPointerMove}
            onPointerLeave={onPointerLeave}
            className="relative mx-auto w-full max-w-md [perspective:1200px] lg:max-w-none lg:translate-x-6"
          >
            <motion.div style={{ rotateX, rotateY }} className="relative [transform-style:preserve-3d]">
              <div className="image-frame relative aspect-[4/5] max-h-[min(80vh,620px)] w-full overflow-hidden">
                <Image
                  src={siteImages.hero}
                  alt="An instructor guides trainees in overalls through a practical lab session at a Kenyan technical institute"
                  fill
                  loading="eager"
                  fetchPriority="high"
                  className="object-cover object-[36%_center]"
                  sizes="(max-width: 1024px) 90vw, 45vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/40 via-transparent to-transparent" />
              </div>
            </motion.div>

            <motion.div
              style={{ x: floatX, y: floatY }}
              className="absolute -bottom-4 -left-4 hidden sm:block lg:-left-8"
            >
              <div className="glass-card max-w-[210px] p-4">
                <p className="font-heading text-3xl font-bold text-brand-primary">
                  <CountUp to={2500} suffix="+" duration={2} />
                </p>
                <p className="text-caption text-muted-foreground">learners trained across Kenya</p>
              </div>
            </motion.div>

            <motion.div
              style={{ x: floatX, y: floatY }}
              className="absolute top-10 -left-4 hidden sm:block lg:-left-14"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 10 }}
                animate={reduceMotion ? { opacity: 1, scale: 1, y: 0 } : { opacity: 1, scale: 1, y: [0, -6, 0] }}
                transition={{
                  opacity: { delay: 1, duration: 0.4 },
                  scale: { delay: 1, duration: 0.4 },
                  y: { delay: 1.4, duration: 4, repeat: Infinity, ease: "easeInOut" },
                }}
                className="glass-card w-56 p-3.5"
              >
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="size-4 text-brand-neon-deep" />
                  <p className="text-xs font-semibold">Lesson complete</p>
                  <span className="ml-auto rounded-full bg-brand-navy px-2 py-0.5 font-mono text-[10px] font-semibold text-brand-neon">
                    +50 XP
                  </span>
                </div>
                <div className="mt-2.5 h-1.5 overflow-hidden rounded-full bg-muted">
                  <motion.div
                    className="neon-bar h-full rounded-full"
                    initial={{ width: "35%" }}
                    animate={{ width: "85%" }}
                    transition={{ delay: 1.5, duration: 1.2, ease }}
                  />
                </div>
                <div className="mt-1.5 flex items-center justify-between text-[10px] text-muted-foreground">
                  <span>Level 2 · Wiring Rookie</span>
                  <span className="flex items-center gap-0.5 font-semibold text-brand-secondary">
                    <Flame className="size-3" />5
                  </span>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45, duration: 0.5 }}
          className="mt-16 lg:mt-20"
        >
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {pillars.map((pillar) => (
              <Link
                key={pillar.href}
                href={pillar.href}
                className={cn(
                  "card-lift group relative rounded-xl border border-border bg-card p-5 shadow-[var(--shadow-sm)] hover:border-brand-primary/40",
                  pillar.tags && "border-brand-neon-deep/40 bg-gradient-to-br from-brand-neon-tint to-card",
                )}
              >
                <div className="flex items-center justify-between">
                  <span className="mb-4 flex size-10 items-center justify-center rounded-lg bg-accent text-brand-primary">
                    <pillar.icon className="size-5" aria-hidden />
                  </span>
                  <ArrowRight aria-hidden className="mb-4 size-4 -translate-x-1 text-brand-accent opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100" />
                </div>
                <h3 className="text-base font-bold text-brand-primary">
                  {pillar.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                  {pillar.description}
                </p>
                {pillar.tags && (
                  <div className="mt-3 flex flex-wrap items-center gap-1 text-[11px] font-medium text-brand-primary">
                    {pillar.tags.map((tag, i) => (
                      <span key={tag} className="flex items-center gap-1">
                        {i > 0 && <ArrowRight className="size-3 text-brand-primary" />}
                        <span className="rounded-full border border-brand-primary/15 bg-card px-2 py-0.5">
                          {tag}
                        </span>
                      </span>
                    ))}
                  </div>
                )}
              </Link>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
