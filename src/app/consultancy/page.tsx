import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  Check,
  ClipboardCheck,
  DoorOpen,
  Factory,
  Zap,
  Hammer,
  Headphones,
  Home,
  Hotel,
  KeyRound,
  Search,
  Settings,
} from "lucide-react";
import { CtaStrip } from "@/components/shared/cta-strip";
import { PageHero } from "@/components/shared/page-hero";
import { SectionHeading } from "@/components/shared/section-heading";
import { Button } from "@/components/ui/button";
import { projects } from "@/lib/data";
import { siteImages } from "@/lib/media-paths";
import { siteContact } from "@/lib/site";

export const metadata = {
  title: "Technical Services",
  description:
    "Automated doors, access control, electrical installation, and maintenance contracts delivered by certified engineers across Kenya.",
};

/* ---- Page content (placeholder copy, replace before launch) ---- */

const services = [
  {
    icon: Zap,
    title: "Electrical installation",
    description: "Power, cabling, and backup supplies for automated and secure buildings.",
    includes: ["Dedicated circuits and earthing", "UPS and solar backup", "Certificate of compliance"],
  },
  {
    icon: DoorOpen,
    title: "Automated doors",
    description: "Sliding, revolving, and accessible entrance systems for commercial buildings.",
    includes: ["Hotels, banks, and malls", "Fire-alarm integration", "Accessibility compliance"],
  },
  {
    icon: KeyRound,
    title: "Access control",
    description: "Card readers, biometrics, intercoms, and central access management.",
    includes: ["Fingerprint and RFID", "Visitor and staff logs", "Cloud dashboards"],
  },
  {
    icon: Settings,
    title: "Maintenance contracts",
    description: "Scheduled servicing and fast call-outs that keep systems running.",
    includes: ["Quarterly service visits", "24-hour emergency line", "Priority spare parts"],
  },
];

const processSteps = [
  { icon: Headphones, title: "Consult", description: "Tell us what you need by phone, email, or the quote form." },
  { icon: Search, title: "Survey", description: "An engineer assesses the site, power, and safety needs." },
  { icon: ClipboardCheck, title: "Quote", description: "You receive a written proposal with clear pricing." },
  { icon: Hammer, title: "Install", description: "Certified technicians install, test, and commission." },
  { icon: Settings, title: "Support", description: "Handover training, warranty, and ongoing maintenance." },
];

const sectors = [
  { icon: Home, label: "Homes and estates" },
  { icon: Building2, label: "Offices and banks" },
  { icon: Hotel, label: "Hotels and hospitality" },
  { icon: Factory, label: "Factories and warehouses" },
];

export default function ConsultancyPage() {
  return (
    <>
      {/* ---- Page header ---- */}
      <PageHero
        eyebrow="Technical services"
        title="Doors, access, and power systems, installed right"
        description="Our engineering team designs, installs, and maintains automation systems for homes and businesses across Kenya, backed by a 12-month workmanship guarantee."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Services" }]}
        actions={
          <>
            <Button size="lg" className="btn-accent h-11 px-5" render={<Link href="/consultancy/quote" />}>
              Request a free quote
              <ArrowRight className="size-4" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="h-11 border-border bg-card px-5 hover:bg-accent"
              render={<a href={siteContact.phoneHref} />}
            >
              Call {siteContact.phone}
            </Button>
          </>
        }
        aside={
          <div className="image-frame relative aspect-[4/3] overflow-hidden">
            <Image
              src={siteImages.consultancyHero}
              alt="Kenyan technicians working together on a field installation"
              fill
              loading="eager"
              fetchPriority="high"
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 45vw"
            />
          </div>
        }
      />

      {/* ---- Services ---- */}
      <section className="section-y">
        <div className="container-page">
          <SectionHeading
            eyebrow="What we install"
            title="Our technical services"
            description="One team from first survey to long-term maintenance."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service) => (
              <article
                key={service.title}
                className="card-lift flex flex-col rounded-2xl border border-border bg-card p-6 shadow-[var(--shadow-sm)]"
              >
                <span className="flex size-11 items-center justify-center rounded-xl bg-accent text-brand-primary">
                  <service.icon className="size-5" aria-hidden />
                </span>
                <h3 className="mt-5 text-lg text-brand-primary">{service.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{service.description}</p>
                <ul className="mt-5 space-y-2 border-t border-border pt-5 text-sm">
                  {service.includes.map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <Check className="size-4 shrink-0 text-brand-primary" aria-hidden />
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ---- Process ---- */}
      <section className="relative isolate overflow-hidden bg-brand-navy text-white">
        <div aria-hidden className="blueprint-grid absolute inset-0 -z-10" />
        <div className="container-page section-y">
          <SectionHeading
            tone="inverse"
            align="center"
            eyebrow="How it works"
            title="A clear process, start to finish"
            description="You always know what happens next and what it costs."
          />
          <ol className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-5 lg:gap-6">
            {processSteps.map((step, index) => (
              <li key={step.title} className="relative text-center">
                {index < processSteps.length - 1 && (
                  <span aria-hidden className="absolute top-6 left-[calc(50%+2rem)] hidden h-px w-[calc(100%-4rem+1.5rem)] bg-white/15 lg:block" />
                )}
                <span className="mx-auto flex size-12 items-center justify-center rounded-full bg-brand-warm text-brand-navy">
                  <step.icon className="size-5" aria-hidden />
                </span>
                <p className="mt-4 font-mono text-xs text-white/50">Step {index + 1}</p>
                <h3 className="mt-1 text-lg text-white">{step.title}</h3>
                <p className="mx-auto mt-2 max-w-[16rem] text-sm leading-relaxed text-white/70">{step.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ---- Sectors served ---- */}
      <section className="border-b border-border bg-card py-10">
        <div className="container-page flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <p className="font-heading text-lg font-bold text-brand-primary">Sectors we serve</p>
          <ul className="grid grid-cols-2 gap-4 sm:flex sm:flex-wrap sm:gap-8">
            {sectors.map((sector) => (
              <li key={sector.label} className="flex items-center gap-2.5 text-sm font-medium text-muted-foreground">
                <sector.icon className="size-5 text-brand-primary" aria-hidden />
                {sector.label}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---- Recent projects ---- */}
      <section className="section-y">
        <div className="container-page">
          <SectionHeading
            eyebrow="Our work"
            title="Recent projects"
            description="A selection of installations completed by our engineering team."
            action={
              <Button
                variant="outline"
                className="h-10 border-border bg-card px-4 hover:bg-accent"
                render={<Link href="/consultancy/projects" />}
              >
                View full gallery
                <ArrowRight className="size-4" />
              </Button>
            }
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {projects.slice(0, 3).map((project) => (
              <Link
                key={project.slug}
                href="/consultancy/projects"
                className="card-lift group overflow-hidden rounded-2xl border border-border bg-card shadow-[var(--shadow-sm)]"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-muted">
                  <Image
                    src={project.image}
                    alt={`Completed project: ${project.title}`}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px"
                  />
                </div>
                <div className="p-5">
                  <p className="section-label">{project.tag}</p>
                  <h3 className="mt-2 text-lg text-brand-primary">{project.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{project.location}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaStrip
        title="Need a custom installation?"
        description="Tell us about your site and our engineers will prepare a detailed, no-obligation quote."
        primaryLabel="Request a quote"
        primaryHref="/consultancy/quote"
        secondaryLabel="Ask a question"
        secondaryHref="/contact"
      />
    </>
  );
}
