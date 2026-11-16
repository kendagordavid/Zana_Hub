"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Quote, Star } from "lucide-react";
import { motion } from "framer-motion";
import { CourseCard } from "@/components/learn/course-card";
import { ProductCard } from "@/components/products/product-card";
import { SectionHeading } from "@/components/shared/section-heading";
import { ProgramCard } from "@/components/training/program-card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { featuredFaqs } from "@/data/faqs";
import { courses, products, projects, trainingPrograms } from "@/lib/data";

const testimonials = [
  {
    quote:
      "The PLC course finally made ladder logic click for me. I now program the access systems I used to only wire.",
    author: "David K.",
    role: "Certified installer, Nairobi",
  },
  {
    quote:
      "Zana Hub installed access control across our office block on time and within budget. Professional team from survey to handover.",
    author: "Grace M.",
    role: "Facilities manager, Westlands",
  },
  {
    quote:
      "The access control bootcamp was intense but worth every shilling. Real equipment, real scenarios, real certification.",
    author: "Samuel O.",
    role: "Field technician, Mombasa",
  },
];

const serviceHighlights = [
  "Free site survey in the Nairobi area",
  "Certified engineers and insured installations",
  "12-month workmanship guarantee",
];

/* Shared scroll-reveal for each home section */
const sectionReveal = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const },
  },
};

function RevealSection({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <motion.section
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      variants={sectionReveal}
      className={className}
    >
      {children}
    </motion.section>
  );
}

function SecondaryAction({ href, label }: { href: string; label: string }) {
  return (
    <Button
      variant="outline"
      className="h-10 border-border bg-card px-4 hover:border-brand-primary/40 hover:bg-accent"
      render={<Link href={href} />}
    >
      {label}
      <ArrowRight className="size-4" />
    </Button>
  );
}

/* ---- Featured online courses ---- */
export function FeaturedCourses() {
  return (
    <RevealSection className="section-y">
      <div className="container-page">
        <SectionHeading
          eyebrow="Online learning"
          title="Courses built for Kenyan installers"
          description="Structured modules you can complete between jobs, with certificates recognised by our training partners."
          action={<SecondaryAction href="/learn" label="Browse all courses" />}
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {courses.slice(0, 3).map((course) => (
            <CourseCard key={course.slug} course={course} />
          ))}
        </div>
      </div>
    </RevealSection>
  );
}

/* ---- Upcoming in-person training ---- */
export function UpcomingTraining() {
  return (
    <RevealSection className="section-y border-y border-border bg-card">
      <div className="container-page">
        <SectionHeading
          eyebrow="Hands-on training"
          title="Upcoming Nairobi intakes"
          description="Small cohorts, real equipment, and a certificate employers recognise."
          action={<SecondaryAction href="/training" label="Full schedule" />}
        />
        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {trainingPrograms.slice(0, 2).map((program) => (
            <ProgramCard key={program.slug} program={program} />
          ))}
        </div>
      </div>
    </RevealSection>
  );
}

/* ---- Shop preview ---- */
export function PopularProducts() {
  return (
    <RevealSection className="section-y">
      <div className="container-page">
        <SectionHeading
          eyebrow="Engineering shop"
          title="Equipment for the field"
          description="Genuine motors, sensors, and installer tools, delivered countrywide."
          action={<SecondaryAction href="/products" label="Shop all products" />}
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.slice(0, 4).map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </div>
    </RevealSection>
  );
}

/* ---- Technical services band ---- */
export function ConsultancyHighlight() {
  const featuredProjects = projects.slice(0, 3);
  return (
    <section className="relative isolate overflow-hidden bg-brand-navy text-white">
      <div aria-hidden className="blueprint-grid absolute inset-0 -z-10" />
      <div className="container-page section-y grid items-center gap-12 lg:grid-cols-[1fr_1.1fr]">
        <div>
          <SectionHeading
            tone="inverse"
            eyebrow="Technical services"
            title="Automated doors, access control, and power"
            description="From office access control to hotel revolving doors, our engineers handle survey, installation, commissioning, and maintenance across Kenya."
          />
          <ul className="mt-8 space-y-3">
            {serviceHighlights.map((item) => (
              <li key={item} className="flex items-center gap-3 text-white/85">
                <CheckCircle2 className="size-5 shrink-0 text-brand-neon" aria-hidden />
                {item}
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button className="btn-accent h-11 px-5" render={<Link href="/consultancy/quote" />}>
              Request a site survey
              <ArrowRight className="size-4" />
            </Button>
            <Button
              variant="outline"
              className="h-11 border-white/25 bg-transparent px-5 text-white hover:bg-white/10 hover:text-white"
              render={<Link href="/consultancy" />}
            >
              Explore services
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-6 grid-rows-2 gap-3">
          {featuredProjects.map((project, index) => (
            <Link
              key={project.slug}
              href="/consultancy/projects"
              className={projectCellClass(index)}
            >
              <Image
                src={project.image}
                alt={`Completed project: ${project.title}`}
                fill
                loading="lazy"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 1024px) 50vw, 360px"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/90 via-brand-navy/10 to-transparent" />
              <div className="absolute inset-x-3 bottom-3">
                <p className="text-[11px] font-medium uppercase tracking-wider text-brand-warm">
                  {project.tag}
                </p>
                <p className="text-sm leading-tight font-semibold">{project.title}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function projectCellClass(index: number) {
  const base = "group relative overflow-hidden rounded-xl ring-1 ring-white/10";
  if (index === 0) return `${base} col-span-6 aspect-[16/10] sm:col-span-4 sm:row-span-2 sm:aspect-auto`;
  return `${base} col-span-3 aspect-square sm:col-span-2`;
}

/* ---- Testimonials ---- */
export function Testimonials() {
  return (
    <RevealSection className="section-y">
      <div className="container-page">
        <SectionHeading
          align="center"
          eyebrow="Testimonials"
          title="Trusted by learners and clients"
          description="Installers, technicians, and property managers on working with Zana Hub."
        />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {testimonials.map((item) => (
            <figure
              key={item.author}
              className="card-lift flex flex-col rounded-2xl border border-border bg-card p-7 shadow-[var(--shadow-sm)]"
            >
              <div className="flex items-center justify-between">
                <div className="flex gap-0.5" aria-label="Rated 5 out of 5">
                  {Array.from({ length: 5 }, (_, i) => (
                    <Star key={i} className="size-4 fill-brand-warm text-brand-warm" aria-hidden />
                  ))}
                </div>
                <Quote className="size-6 text-brand-warm/40" aria-hidden />
              </div>
              <blockquote className="mt-5 flex-1 leading-relaxed text-foreground">
                &ldquo;{item.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3 border-t border-border pt-5">
                <span className="flex size-10 items-center justify-center rounded-full bg-brand-primary font-heading text-sm font-bold text-white">
                  {item.author.charAt(0)}
                </span>
                <span>
                  <span className="block text-sm font-semibold text-brand-primary">{item.author}</span>
                  <span className="block text-caption text-muted-foreground">{item.role}</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </RevealSection>
  );
}

/* ---- FAQ teaser ---- */
export function FaqTeaser() {
  return (
    <RevealSection className="section-y border-t border-border bg-card">
      <div className="container-page grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
        <SectionHeading
          eyebrow="FAQ"
          title="Questions, answered"
          description="Short answers to what learners and clients ask us most."
          action={<SecondaryAction href="/faq" label="See all FAQs" />}
          className="sm:flex-col sm:items-start"
        />
        <Accordion className="rounded-2xl border border-border bg-background px-6">
          {featuredFaqs.map((faq) => (
            <AccordionItem key={faq.question} value={faq.question}>
              <AccordionTrigger className="py-5 text-base font-semibold text-brand-primary hover:no-underline">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="pb-5 leading-relaxed text-muted-foreground">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </RevealSection>
  );
}
