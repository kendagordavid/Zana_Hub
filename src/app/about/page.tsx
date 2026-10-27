import Image from "next/image";
import { Award, Target, Users, Zap } from "lucide-react";
import { siteImages } from "@/lib/media-paths";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { CtaStrip } from "@/components/shared/cta-strip";
import { TrustBar } from "@/components/shared/trust-bar";
import { Card, CardContent } from "@/components/ui/card";

export const metadata = { title: "About Us" };

const team = [
  { name: "Eng. James Mwangi", role: "Founder & Lead Engineer", initials: "JM" },
  { name: "Eng. Sarah Okello", role: "Head of Training", initials: "SO" },
  { name: "Eng. Peter Kamau", role: "Door Systems Specialist", initials: "PK" },
  { name: "Grace Wanjiku", role: "Operations Manager", initials: "GW" },
];

const values = [
  {
    icon: Target,
    title: "Precision engineering",
    description: "Every installation and course is built on technical accuracy and industry standards.",
  },
  {
    icon: Users,
    title: "People-first",
    description: "We train installers, serve clients, and grow the automation ecosystem in East Africa.",
  },
  {
    icon: Award,
    title: "Certified excellence",
    description: "Industry-recognized certifications and OEM partnerships ensure quality outcomes.",
  },
  {
    icon: Zap,
    title: "Innovation",
    description: "From IoT access systems to smart building integration, we stay ahead of the curve.",
  },
];

export default function AboutPage() {
  return (
    <>
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[{ label: "Home", href: "/" }, { label: "About" }]}
        />

        <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-center">
          <div className="max-w-3xl">
          <h1 className="text-3xl font-bold sm:text-4xl">About Zana Hub</h1>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            Zana Hub is an engineering-oriented platform combining online
            learning, hands-on training, professional equipment, and technical
            technical services. We specialize in gate automation, door systems,
            and access control — serving students, installers, and businesses
            across Kenya and East Africa.
          </p>
          </div>
          <div className="relative aspect-[16/10] overflow-hidden rounded-sm border">
            <Image
              src={siteImages.aboutTeam}
              alt="Trainers and learners working together at computers in a classroom"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 45vw"
              priority
            />
          </div>
        </div>

        <section className="mt-16">
          <h2 className="text-2xl font-bold">Our mission</h2>
          <p className="mt-4 max-w-3xl leading-relaxed text-muted-foreground">
            To democratize engineering knowledge and deliver world-class
            automation solutions — empowering the next generation of technicians
            while providing reliable products and technical services to homes and
            businesses.
          </p>
        </section>

        <section className="mt-16">
          <h2 className="text-2xl font-bold">Our values</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value) => (
              <Card key={value.title} className="corner-brackets">
                <CardContent className="p-6">
                  <value.icon className="size-8 text-brand-amber" />
                  <h3 className="mt-4 font-semibold">{value.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {value.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section className="mt-16">
          <h2 className="text-2xl font-bold">Our team</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((member) => (
              <Card key={member.name}>
                <CardContent className="flex flex-col items-center p-6 text-center">
                  <div className="flex size-16 items-center justify-center rounded-full bg-brand-navy text-lg font-bold text-brand-amber">
                    {member.initials}
                  </div>
                  <p className="mt-4 font-semibold">{member.name}</p>
                  <p className="text-sm text-muted-foreground">{member.role}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section className="mt-16 rounded-lg border bg-brand-navy p-8 text-white">
          <h2 className="text-xl font-bold">Credentials & partnerships</h2>
          <ul className="mt-4 space-y-2 text-slate-400">
            <li>• Registered engineering consultancy — Kenya</li>
            <li>• Authorized distributor for leading gate motor brands</li>
            <li>• ISO-aligned training and installation procedures</li>
            <li>• Member, East Africa Automation Association</li>
          </ul>
        </section>
      </div>

      <TrustBar />
      <CtaStrip
        title="Join the Zana Hub community"
        description="Whether you want to learn, buy equipment, or need installation — we are here to help."
        primaryLabel="Browse courses"
        primaryHref="/learn"
        secondaryLabel="Contact us"
        secondaryHref="/contact"
      />
    </>
  );
}
