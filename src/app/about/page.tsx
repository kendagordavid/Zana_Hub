import Image from "next/image";
import Link from "next/link";
import {
  Award,
  BadgeCheck,
  Compass,
  Eye,
  HeartHandshake,
  Lightbulb,
  ShieldCheck,
  Target,
} from "lucide-react";
import { CtaStrip } from "@/components/shared/cta-strip";
import { PageHero } from "@/components/shared/page-hero";
import { SectionHeading } from "@/components/shared/section-heading";
import { TrustBar } from "@/components/shared/trust-bar";
import { Button } from "@/components/ui/button";
import { siteImages } from "@/lib/media-paths";

export const metadata = {
  title: "About Us",
  description:
    "Zana Hub is a Nairobi engineering company that trains installers and delivers door, access-control, and automation systems across Kenya.",
};

/* ---- Page content (placeholder copy, replace before launch) ---- */

const values = [
  {
    icon: ShieldCheck,
    title: "Safety first",
    description:
      "Every lesson, workshop, and installation follows electrical safety standards. No shortcuts on site.",
  },
  {
    icon: Target,
    title: "Practical over theory",
    description:
      "We teach what technicians use on real jobs, on real equipment, in Kenyan conditions.",
  },
  {
    icon: HeartHandshake,
    title: "Built on trust",
    description:
      "Clear quotes, honest timelines, and support after handover. Our reputation travels by referral.",
  },
  {
    icon: Lightbulb,
    title: "Always improving",
    description:
      "From IoT access control to smart buildings, we update our courses as the technology moves.",
  },
];

const milestones = [
  { year: "2012", title: "Founded in Nairobi", description: "Started as a two-person installation team in Industrial Area." },
  { year: "2016", title: "First training cohort", description: "Opened our training yard and certified 18 installers in the first year." },
  { year: "2020", title: "Commercial projects", description: "Expanded into revolving doors and access control for hotels and offices." },
  { year: "2024", title: "Online learning", description: "Launched self-paced courses so technicians anywhere in Kenya can learn." },
  { year: "2026", title: "2,500+ learners", description: "Today a network of Zana-trained installers serves clients across East Africa." },
];

const team = [
  { name: "Eng. James Mwangi", role: "Founder and lead engineer", initials: "JM", bio: "20 years in automation and electrical installation." },
  { name: "Eng. Sarah Okello", role: "Head of training", initials: "SO", bio: "PLC and access-control specialist, leads our curriculum." },
  { name: "Eng. Peter Kamau", role: "Door systems specialist", initials: "PK", bio: "Commercial doors and electrical safety instructor." },
  { name: "Grace Wanjiku", role: "Operations manager", initials: "GW", bio: "Runs scheduling, client care, and our installer network." },
];

const credentials = [
  "Registered engineering consultancy in Kenya",
  "Authorised distributor for leading door and access-control brands",
  "ISO-aligned training and installation procedures",
  "Member, East Africa Automation Association",
];

export default function AboutPage() {
  return (
    <>
      {/* ---- Page header ---- */}
      <PageHero
        eyebrow="About Zana Hub"
        title="Engineering skills and systems, built in Kenya"
        description="Zana Hub combines online learning, hands-on training, professional equipment, and technical services. We specialise in automation, door systems, and access control for students, installers, and businesses across East Africa."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "About" }]}
        actions={
          <>
            <Button size="lg" className="btn-primary h-11 px-5" render={<Link href="/learn" />}>
              Explore courses
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="h-11 border-border bg-card px-5 hover:bg-accent"
              render={<Link href="/contact" />}
            >
              Talk to our team
            </Button>
          </>
        }
        aside={
          <div className="image-frame relative aspect-[4/3] overflow-hidden">
            <Image
              src={siteImages.aboutTeam}
              alt="A facilitator leads a small-group training session in Nairobi"
              fill
              loading="eager"
              fetchPriority="high"
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 45vw"
            />
          </div>
        }
      />

      {/* ---- Mission and vision ---- */}
      <section className="section-y">
        <div className="container-page grid gap-6 md:grid-cols-2">
          {[
            {
              icon: Compass,
              label: "Our mission",
              text: "To make practical engineering skills accessible to every Kenyan technician, and to deliver reliable automation systems to the homes and businesses they serve.",
            },
            {
              icon: Eye,
              label: "Our vision",
              text: "An East Africa where every automated door and access system is installed safely by a certified local professional.",
            },
          ].map((item) => (
            <article key={item.label} className="rounded-2xl border border-border bg-card p-8 shadow-[var(--shadow-sm)] lg:p-10">
              <span className="flex size-11 items-center justify-center rounded-xl bg-accent text-brand-primary">
                <item.icon className="size-5" aria-hidden />
              </span>
              <h2 className="mt-6 text-2xl text-brand-primary">{item.label}</h2>
              <p className="mt-3 text-body-lg text-muted-foreground">{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      {/* ---- Values ---- */}
      <section className="section-y border-y border-border bg-card">
        <div className="container-page">
          <SectionHeading
            eyebrow="What we stand for"
            title="Our values"
            description="Four principles guide how we teach, sell, and install."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value) => (
              <div key={value.title} className="rounded-2xl border border-border bg-background p-6">
                <value.icon className="size-6 text-brand-primary" aria-hidden />
                <h3 className="mt-5 text-lg text-brand-primary">{value.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---- Story timeline ---- */}
      <section className="section-y">
        <div className="container-page grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHeading
            eyebrow="Our story"
            title="From one van to a national network"
            description="Fourteen years of installing, teaching, and learning alongside the people we train."
          />
          <ol className="relative space-y-8 border-l-2 border-border pl-8">
            {milestones.map((milestone) => (
              <li key={milestone.year} className="relative">
                <span className="absolute top-1 -left-[39px] size-4 rounded-full border-4 border-background bg-brand-warm ring-2 ring-brand-warm/40" aria-hidden />
                <p className="font-mono text-sm font-semibold text-brand-secondary">{milestone.year}</p>
                <h3 className="mt-1 text-lg text-brand-primary">{milestone.title}</h3>
                <p className="mt-1 text-muted-foreground">{milestone.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ---- Team ---- */}
      <section className="section-y border-t border-border bg-card">
        <div className="container-page">
          <SectionHeading
            align="center"
            eyebrow="Our team"
            title="Practising engineers who teach"
            description="Every instructor still works on live installations, so what you learn is current."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((member) => (
              <article key={member.name} className="card-lift rounded-2xl border border-border bg-background p-6 text-center">
                <div className="mx-auto flex size-20 items-center justify-center rounded-full bg-brand-primary font-heading text-xl font-extrabold text-white ring-4 ring-accent">
                  {member.initials}
                </div>
                <h3 className="mt-5 text-lg text-brand-primary">{member.name}</h3>
                <p className="text-sm font-medium text-brand-primary">{member.role}</p>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{member.bio}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ---- Credentials ---- */}
      <section className="section-y">
        <div className="container-page">
          <div className="grid gap-8 rounded-3xl border border-border bg-card p-8 shadow-[var(--shadow-sm)] lg:grid-cols-[auto_1fr] lg:items-center lg:p-12">
            <span className="flex size-16 items-center justify-center rounded-2xl bg-brand-warm/15 text-brand-primary">
              <Award className="size-8" aria-hidden />
            </span>
            <div>
              <h2 className="text-2xl text-brand-primary">Credentials and partnerships</h2>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {credentials.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-muted-foreground">
                    <BadgeCheck className="mt-0.5 size-5 shrink-0 text-brand-primary" aria-hidden />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <TrustBar />

      <CtaStrip
        title="Join the Zana Hub community"
        description="Whether you want to learn, buy equipment, or need an installation, our team is ready to help."
        primaryLabel="Browse courses"
        primaryHref="/learn"
        secondaryLabel="Contact us"
        secondaryHref="/contact"
      />
    </>
  );
}
