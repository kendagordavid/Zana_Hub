import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Quote } from "lucide-react";
import { CourseCard } from "@/components/learn/course-card";
import { ProductCard } from "@/components/products/product-card";
import { ProgramCard } from "@/components/training/program-card";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { courses, products, projects, trainingPrograms } from "@/lib/data";

const testimonials = [
  {
    quote:
      "The gate automation course gave me the confidence to start my own installation business. The curriculum is practical and well structured.",
    author: "David K.",
    role: "Certified Installer",
  },
  {
    quote:
      "Zana Hub installed our estate entry system on time and within budget. Professional team from survey to handover.",
    author: "Grace M.",
    role: "Estate Manager",
  },
  {
    quote:
      "The 5-day workshop was intense but worth every shilling. Real equipment, real scenarios, real certification.",
    author: "Samuel O.",
    role: "Field Technician",
  },
];

export function FeaturedCourses() {
  const featured = courses.slice(0, 3);
  return (
    <section className="section-wash-cyan py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-brand-cyan">
              Online learning
            </p>
            <h2 className="mt-1 text-2xl font-bold text-brand-indigo sm:text-3xl">
              Featured courses
            </h2>
          </div>
          <Button
            variant="outline"
            className="border-brand-cyan/30 hover:border-brand-cyan hover:bg-brand-cyan/5 hover:text-brand-cyan"
            render={<Link href="/learn" />}
          >
            View all
            <ArrowRight className="size-4" />
          </Button>
        </div>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((course) => (
            <CourseCard key={course.slug} course={course} />
          ))}
        </div>
      </div>
    </section>
  );
}

export function UpcomingTraining() {
  const upcoming = trainingPrograms.slice(0, 2);
  return (
    <section className="section-wash-amber border-y border-brand-gold/10 py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-brand-gold">
              Hands-on training
            </p>
            <h2 className="mt-1 text-2xl font-bold text-brand-indigo sm:text-3xl">
              Upcoming programs
            </h2>
          </div>
          <Button
            variant="outline"
            className="border-brand-gold/30 hover:border-brand-gold hover:bg-brand-gold/5 hover:text-brand-gold"
            render={<Link href="/training" />}
          >
            View all
            <ArrowRight className="size-4" />
          </Button>
        </div>
        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          {upcoming.map((program) => (
            <ProgramCard key={program.slug} program={program} />
          ))}
        </div>
      </div>
    </section>
  );
}

export function PopularProducts() {
  const popular = products.slice(0, 4);
  return (
    <section className="section-wash-violet py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-brand-emerald">
              Engineering shop
            </p>
            <h2 className="mt-1 text-2xl font-bold text-brand-indigo sm:text-3xl">
              Popular products
            </h2>
          </div>
          <Button
            variant="outline"
            className="border-brand-emerald/30 hover:border-brand-emerald hover:bg-brand-emerald/5 hover:text-brand-emerald"
            render={<Link href="/products" />}
          >
            Shop all
            <ArrowRight className="size-4" />
          </Button>
        </div>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {popular.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}

export function ConsultancyHighlight() {
  const featuredProjects = projects.slice(0, 3);
  return (
    <section className="bg-brand-navy py-16 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <p className="text-sm font-medium uppercase tracking-wider text-brand-cyan">
              Technical services
            </p>
            <h2 className="mt-1 text-2xl font-bold sm:text-3xl">
              Automated gates, doors & access systems
            </h2>
            <p className="mt-4 leading-relaxed text-slate-400">
              From residential sliding gates to commercial revolving doors, our
              engineering team handles survey, installation, commissioning, and
              ongoing maintenance contracts.
            </p>
            <Button
              className="mt-6 bg-brand-amber text-brand-navy hover:bg-brand-amber/90"
              render={<Link href="/consultancy" />}
            >
              Explore services
              <ArrowRight className="size-4" />
            </Button>
          </div>
          <div className="grid grid-cols-3 gap-3">
            {featuredProjects.map((project) => (
              <Link
                key={project.slug}
                href="/consultancy/projects"
                className="group relative aspect-square overflow-hidden rounded-lg"
              >
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform group-hover:scale-105"
                  sizes="200px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/80 to-transparent" />
                <p className="absolute bottom-2 left-2 right-2 text-xs font-medium leading-tight">
                  {project.title}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function Testimonials() {
  return (
    <section className="py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-2xl font-bold sm:text-3xl">What our clients say</h2>
          <p className="mt-2 text-muted-foreground">
            Students, installers, and businesses trust Zana Hub
          </p>
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-3">
          {testimonials.map((item) => (
            <Card key={item.author} className="corner-brackets">
              <CardContent className="p-6">
                <Quote className="size-8 text-brand-amber/40" />
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                  &ldquo;{item.quote}&rdquo;
                </p>
                <div className="mt-4 border-t pt-4">
                  <p className="font-semibold">{item.author}</p>
                  <p className="text-sm text-muted-foreground">{item.role}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
