"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { CourseCard } from "@/components/learn/course-card";
import { ProductCard } from "@/components/products/product-card";
import { ProgramCard } from "@/components/training/program-card";
import { Button } from "@/components/ui/button";
import { courses, products, projects, trainingPrograms } from "@/lib/data";

const testimonials = [
  {
    quote:
      "The gate automation course gave me the confidence to start my own installation business. The curriculum is practical and well structured.",
    author: "David K.",
    role: "Certified Installer, Nairobi",
    featured: true,
  },
  {
    quote:
      "Zana Hub installed our estate entry system on time and within budget. Professional team from survey to handover.",
    author: "Grace M.",
    role: "Estate Manager, Kiambu",
    featured: false,
  },
  {
    quote:
      "The 5-day workshop was intense but worth every shilling. Real equipment, real scenarios, real certification.",
    author: "Samuel O.",
    role: "Field Technician, Mombasa",
    featured: false,
  },
];

const sectionReveal = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export function FeaturedCourses() {
  const featured = courses.slice(0, 3);
  return (
    <motion.section
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      variants={sectionReveal}
      className="py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[280px_1fr] lg:items-end">
          <div>
            <div className="accent-rule mb-4" />
            <p className="section-label">Online learning</p>
            <h2 className="mt-2 font-bold text-brand-primary">
              Courses built for Kenyan installers
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Structured modules you can complete between jobs — with certificates
              recognised by our training partners.
            </p>
            <Button
              variant="outline"
              className="mt-6 border-brand-primary/25 hover:border-brand-primary hover:bg-accent"
              render={<Link href="/learn" />}
            >
              Browse catalog
              <ArrowRight className="size-4" />
            </Button>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((course) => (
              <CourseCard key={course.slug} course={course} />
            ))}
          </div>
        </div>
      </div>
    </motion.section>
  );
}

export function UpcomingTraining() {
  const upcoming = trainingPrograms.slice(0, 2);
  return (
    <motion.section
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      variants={sectionReveal}
      className="border-y border-border bg-muted/50 py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="accent-rule mb-4" />
            <p className="section-label">Hands-on training</p>
            <h2 className="mt-2 font-bold text-brand-primary">
              Upcoming Nairobi intakes
            </h2>
          </div>
          <Button
            variant="outline"
            className="shrink-0 border-brand-secondary/30 hover:border-brand-secondary hover:bg-accent"
            render={<Link href="/training" />}
          >
            Full schedule
            <ArrowRight className="size-4" />
          </Button>
        </div>
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {upcoming.map((program) => (
            <ProgramCard key={program.slug} program={program} />
          ))}
        </div>
      </div>
    </motion.section>
  );
}

export function PopularProducts() {
  const popular = products.slice(0, 4);
  return (
    <motion.section
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      variants={sectionReveal}
      className="py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between gap-4">
          <div>
            <div className="accent-rule mb-4" />
            <p className="section-label">Engineering shop</p>
            <h2 className="mt-2 font-bold text-brand-primary">
              Equipment for the field
            </h2>
          </div>
          <Button
            variant="outline"
            className="hidden border-brand-primary/25 sm:flex"
            render={<Link href="/products" />}
          >
            Shop all
            <ArrowRight className="size-4" />
          </Button>
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {popular.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </div>
    </motion.section>
  );
}

export function ConsultancyHighlight() {
  const featuredProjects = projects.slice(0, 3);
  return (
    <section className="bg-brand-navy py-16 text-brand-primary-foreground lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.1fr]">
          <div className="relative lg:pr-8">
            <p className="section-label text-brand-warm">Technical services</p>
            <h2 className="mt-3 font-bold text-brand-primary-foreground">
              Automated gates, doors & access systems
            </h2>
            <p className="mt-4 max-w-md leading-relaxed text-brand-primary-foreground/75">
              From residential sliding gates to commercial revolving doors, our
              engineering team handles survey, installation, commissioning, and
              ongoing maintenance contracts across Kenya.
            </p>
            <Button
              className="mt-6 bg-brand-warm font-semibold text-brand-navy hover:bg-brand-warm/90"
              render={<Link href="/consultancy" />}
            >
              Request a site survey
              <ArrowRight className="size-4" />
            </Button>
          </div>
          <div className="relative">
            <div className="grid grid-cols-6 grid-rows-2 gap-3">
              {featuredProjects.map((project, index) => (
                <Link
                  key={project.slug}
                  href="/consultancy/projects"
                  className={cnProjectCell(index)}
                >
                  <Image
                    src={project.image}
                    alt={`Completed project: ${project.title}`}
                    fill
                    loading="lazy"
                    className="object-cover transition-transform duration-500 hover:scale-105"
                    sizes="(max-width: 1024px) 33vw, 200px"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/90 via-brand-navy/20 to-transparent" />
                  <p className="absolute bottom-2 left-2 right-2 text-xs font-medium leading-tight">
                    {project.title}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function cnProjectCell(index: number) {
  const base =
    "group relative overflow-hidden rounded-sm border border-white/10";
  if (index === 0) return `${base} col-span-4 row-span-2 aspect-[4/3]`;
  if (index === 1) return `${base} col-span-2 aspect-square`;
  return `${base} col-span-2 aspect-square`;
}

export function Testimonials() {
  const featured = testimonials.find((t) => t.featured)!;
  const others = testimonials.filter((t) => !t.featured);

  return (
    <motion.section
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      variants={sectionReveal}
      className="py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="accent-rule mx-auto mb-4" />
        <h2 className="text-center font-bold text-brand-primary">
          What learners and clients say
        </h2>

        <div className="mt-12 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <blockquote className="surface-elevated rounded-sm p-8 lg:p-10">
            <p className="font-heading text-xl leading-relaxed text-brand-primary sm:text-2xl">
              &ldquo;{featured.quote}&rdquo;
            </p>
            <footer className="mt-6 border-t border-border pt-4">
              <cite className="not-italic">
                <span className="font-semibold">{featured.author}</span>
                <span className="mt-0.5 block text-sm text-muted-foreground">
                  {featured.role}
                </span>
              </cite>
            </footer>
          </blockquote>

          <div className="flex flex-col gap-4">
            {others.map((item) => (
              <blockquote
                key={item.author}
                className="surface-inset flex-1 rounded-sm p-5"
              >
                <p className="text-sm leading-relaxed text-muted-foreground">
                  &ldquo;{item.quote}&rdquo;
                </p>
                <footer className="mt-3">
                  <cite className="not-italic text-sm font-semibold text-brand-primary">
                    {item.author}
                  </cite>
                  <p className="text-caption text-muted-foreground">
                    {item.role}
                  </p>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </div>
    </motion.section>
  );
}
