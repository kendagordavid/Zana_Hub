import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  DoorOpen,
  Fence,
  Headphones,
  KeyRound,
  Search,
  Settings,
  Wrench,
} from "lucide-react";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { CtaStrip } from "@/components/shared/cta-strip";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { projects } from "@/lib/data";
import { siteImages } from "@/lib/media-paths";

export const metadata = { title: "Consultancy — Technical Services" };

const services = [
  {
    icon: Fence,
    title: "Electric gates",
    description:
      "Automated sliding and swing gates for residential, commercial, and industrial properties.",
  },
  {
    icon: DoorOpen,
    title: "Automated doors",
    description:
      "Sliding, revolving, and access-controlled entrance systems for buildings.",
  },
  {
    icon: KeyRound,
    title: "Access systems",
    description:
      "Card readers, biometrics, intercoms, and centralized access management.",
  },
  {
    icon: Settings,
    title: "Maintenance contracts",
    description:
      "Scheduled servicing, emergency call-outs, and system health monitoring.",
  },
];

const processSteps = [
  { icon: Headphones, title: "Consult", description: "Discuss your requirements" },
  { icon: Search, title: "Survey", description: "On-site assessment" },
  { icon: Wrench, title: "Quote", description: "Detailed proposal & pricing" },
  { icon: Settings, title: "Install", description: "Professional installation" },
  { icon: Headphones, title: "Support", description: "Ongoing maintenance" },
];

export default function ConsultancyPage() {
  const featuredProjects = projects.slice(0, 3);

  return (
    <>
      <section className="bg-brand-navy text-white">
        <div className="blueprint-grid relative">
          <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-8">
            <div>
              <Breadcrumbs
                items={[{ label: "Home", href: "/" }, { label: "Technical services" }]}
                className="text-slate-400 [&_span]:text-white"
              />
              <h1 className="mt-4 max-w-2xl text-3xl font-bold sm:text-4xl">
                Technical installation and automation
              </h1>
              <p className="mt-4 max-w-xl text-slate-400">
                Expert engineering team for electric gates, automated doors, access
                control, and ongoing maintenance across Kenya.
              </p>
              <Button
                className="mt-6 bg-brand-amber text-brand-navy hover:bg-brand-amber/90"
                render={<Link href="/consultancy/quote" />}
              >
                Request a quote
                <ArrowRight className="size-4" />
              </Button>
            </div>
            <div className="relative aspect-video overflow-hidden rounded-lg border border-white/10 lg:aspect-[4/3]">
              <Image
                src={siteImages.consultancyHero}
                alt="Sliding gate motor mounted on a concrete pad beside a mesh security gate"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 480px"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold">Our technical services</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service) => (
              <Card key={service.title} className="corner-brackets">
                <CardContent className="p-6">
                  <div className="flex size-11 items-center justify-center rounded-lg bg-brand-cyan/10 text-brand-cyan">
                    <service.icon className="size-5" />
                  </div>
                  <h3 className="mt-4 font-semibold">{service.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {service.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y bg-secondary/50 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-2xl font-bold">Our process</h2>
          <div className="mt-10 flex flex-col gap-6 sm:flex-row sm:justify-between">
            {processSteps.map((step, index) => (
              <div key={step.title} className="flex flex-1 flex-col items-center text-center">
                <div className="flex size-12 items-center justify-center rounded-full bg-brand-navy text-brand-amber">
                  <step.icon className="size-5" />
                </div>
                <p className="mt-3 font-semibold">{step.title}</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  {step.description}
                </p>
                {index < processSteps.length - 1 && (
                  <ArrowRight className="mt-4 hidden size-4 rotate-0 text-muted-foreground sm:block lg:absolute" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between">
            <h2 className="text-2xl font-bold">Recent projects</h2>
            <Button variant="outline" render={<Link href="/consultancy/projects" />}>
              View gallery
              <ArrowRight className="size-4" />
            </Button>
          </div>
          <div className="mt-8 grid gap-6 sm:grid-cols-3">
            {featuredProjects.map((project) => (
              <Link
                key={project.slug}
                href="/consultancy/projects"
                className="group corner-brackets overflow-hidden rounded-lg border"
              >
                <div className="relative aspect-video">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform group-hover:scale-105"
                    sizes="400px"
                  />
                </div>
                <div className="p-4">
                  <Badge variant="outline">{project.tag}</Badge>
                  <h3 className="mt-2 font-semibold group-hover:text-brand-cyan">
                    {project.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {project.location}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaStrip
        title="Need a custom installation?"
        description="Tell us about your project and our engineering team will prepare a detailed quote."
        primaryLabel="Request a quote"
        primaryHref="/consultancy/quote"
        secondaryLabel="View projects"
        secondaryHref="/consultancy/projects"
      />
    </>
  );
}
