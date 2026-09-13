"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookOpen, GraduationCap, ShoppingBag, Wrench } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const pillars = [
  {
    href: "/learn",
    icon: BookOpen,
    title: "Learn",
    description: "Self-paced courses in gate automation, PLC, and electrical safety.",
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
    description: "Gate motors, sensors, control boards, and installer tools.",
  },
  {
    href: "/consultancy",
    icon: Wrench,
    title: "Consultancy",
    description: "Installation of electric gates, doors, and access control systems.",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.1,
      duration: 0.5,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  }),
};

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-border bg-background">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <motion.div
            initial="hidden"
            animate="visible"
            className="max-w-xl lg:max-w-none"
          >
            <motion.p
              custom={0}
              variants={fadeUp}
              className="section-label mb-4"
            >
              Nairobi · Engineering education
            </motion.p>
            <motion.h1
              custom={1}
              variants={fadeUp}
              className="text-4xl font-bold sm:text-5xl lg:text-[3.25rem]"
            >
              Build real skills in automation — from your first course to your
              first installation.
            </motion.h1>
            <motion.p
              custom={2}
              variants={fadeUp}
              className="mt-6 text-body-lg text-muted-foreground"
            >
              Zana Hub connects Kenyan learners and technicians with structured
              online courses, hands-on workshops, professional equipment, and
              expert field support.
            </motion.p>
            <motion.div
              custom={3}
              variants={fadeUp}
              className="mt-8 flex flex-col gap-3 sm:flex-row"
            >
              <Button
                size="lg"
                className="btn-primary font-semibold"
                render={<Link href="/learn/register" />}
              >
                Enroll in a course
                <ArrowRight className="size-4" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-brand-primary/30 hover:border-brand-primary hover:bg-accent"
                render={<Link href="/training" />}
              >
                View training schedule
              </Button>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
            className="relative mx-auto w-full max-w-md lg:max-w-none lg:translate-x-6"
          >
            <div className="image-frame relative aspect-[4/5] overflow-hidden rounded-sm sm:aspect-[5/6]">
              <Image
                src="https://images.unsplash.com/photo-1666324190230-c21ccdb230b5?w=900&q=80"
                alt="Young African student taking an online engineering lesson on a laptop at home"
                fill
                priority
                className="object-cover"
                sizes="(max-width: 1024px) 90vw, 45vw"
              />
            </div>
            <div className="absolute -bottom-4 -left-4 hidden max-w-[200px] border border-border bg-card p-4 sm:block lg:-left-8">
              <p className="text-2xl font-bold text-brand-primary">2,500+</p>
              <p className="text-caption text-muted-foreground">
                learners trained across Kenya
              </p>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45, duration: 0.5 }}
          className="mt-16 border-t border-border pt-10"
        >
          <div className="grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-4">
            {pillars.map((pillar, index) => (
              <Link
                key={pillar.href}
                href={pillar.href}
                className={cn(
                  "group bg-card p-5 transition-colors hover:bg-accent",
                  index === 0 && "lg:rounded-tl-sm",
                )}
              >
                <pillar.icon className="mb-3 size-5 text-brand-secondary" />
                <h3 className="font-semibold text-brand-primary group-hover:text-brand-accent">
                  {pillar.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                  {pillar.description}
                </p>
              </Link>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
