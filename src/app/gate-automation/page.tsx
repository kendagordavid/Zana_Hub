import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  CalendarDays,
  CheckCircle2,
  Clapperboard,
  MapPin,
  MonitorPlay,
  Quote,
  Wrench,
} from "lucide-react";
import { VideoLesson } from "@/components/gate-automation/video-lesson";
import { ProductCard } from "@/components/products/product-card";
import { CtaStrip } from "@/components/shared/cta-strip";
import { PageHero } from "@/components/shared/page-hero";
import { SectionHeading } from "@/components/shared/section-heading";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import {
  GATE_COURSE_PRICE,
  GATE_COURSE_SLUG,
  gateCourseFacts,
  gateCourseFaqs,
  gateCourseIncludes,
  gateTypes,
} from "@/data/gate-automation";
import { tutorContent } from "@/data/tutor-content";
import { gateCourse, gateKitProducts } from "@/lib/data";
import { formatPrice } from "@/lib/format";
import { siteImages } from "@/lib/media-paths";
import { cn } from "@/lib/utils";

export const metadata = {
  title: "Gate Automation Course",
  description:
    "Learn to install swing gates, sliding gates, and roller shutter doors. Short video lessons plus two practical Saturdays in Nairobi. Ksh 45,000.",
};

const enrollHref = `/learn/register?course=${GATE_COURSE_SLUG}`;
const price = formatPrice(GATE_COURSE_PRICE);

const freePreview = tutorContent.find(
  (item) =>
    item.destinationId === GATE_COURSE_SLUG &&
    item.type === "lms-lesson" &&
    item.status === "published" &&
    item.visibility === "free-preview",
);

const jumpLinks = [
  ...gateTypes.map((type) => ({ href: `#${type.id}`, label: type.shortName })),
  { href: "#how-it-works", label: "How it works" },
  { href: "#pricing", label: "Pricing" },
  { href: "#faq", label: "FAQ" },
];

/* Structured data so search engines can show the course and its price */
const courseJsonLd = {
  "@context": "https://schema.org",
  "@type": "Course",
  name: gateCourse.title,
  description: gateCourse.description,
  provider: { "@type": "Organization", name: "Zana Hub", sameAs: "https://zanahub.co.ke" },
  offers: { "@type": "Offer", price: GATE_COURSE_PRICE, priceCurrency: "KES", category: "Paid" },
  hasCourseInstance: { "@type": "CourseInstance", courseMode: "Blended", location: "Industrial Area, Nairobi" },
};

/**
 * Gate Automation: the one place on the site for gates. Hero → jump nav →
 * swing, sliding, and roller shutter sections with short videos → how the
 * course runs → equipment → pricing → FAQ.
 */
export default function GateAutomationPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(courseJsonLd) }}
      />

      {/* ---- Page header ---- */}
      <PageHero
        eyebrow="Flagship course"
        title={
          <>
            Gate Automation
            <span className="mt-2 block text-[0.55em] leading-tight text-foreground">
              Swing gates, sliding gates, and roller shutter doors
            </span>
          </>
        }
        description="Learn to survey, install, wire, and commission the three systems Kenyan clients ask for most. Watch short video lessons at your own pace, then practise on live rigs at our Nairobi training yard."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Gate Automation" }]}
        actions={
          <>
            <Button size="lg" className="btn-primary btn-sheen h-12 px-6 font-semibold" render={<Link href={enrollHref} />}>
              Enroll for {price}
              <ArrowRight className="size-4" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="h-12 border-brand-primary/30 px-6 hover:border-brand-primary hover:bg-accent"
              render={<Link href="#swing" />}
            >
              <MonitorPlay className="size-4" />
              Watch the videos
            </Button>
          </>
        }
        aside={
          <div className="relative">
            <div className="grid grid-cols-2 grid-rows-2 gap-3">
              {gateTypes.map((type, i) => (
                <Link
                  key={type.id}
                  href={`#${type.id}`}
                  className={cn(
                    "image-frame group relative overflow-hidden",
                    i === 0 ? "row-span-2 aspect-[3/4] sm:aspect-auto" : "aspect-[4/3]",
                  )}
                >
                  <Image
                    src={type.image}
                    alt={type.imageAlt}
                    fill
                    loading="eager"
                    fetchPriority={i === 0 ? "high" : "auto"}
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 1024px) 50vw, 25vw"
                  />
                  <span className="absolute inset-0 bg-gradient-to-t from-brand-navy/75 via-transparent to-transparent" />
                  <span className="absolute bottom-3 left-3 text-sm font-semibold text-white">{type.name}</span>
                </Link>
              ))}
            </div>
            <div className="glass-card absolute -top-5 -right-2 flex items-center gap-3 px-4 py-3 sm:-right-5">
              <span className="live-dot" aria-hidden />
              <div>
                <p className="font-heading text-xl font-bold text-brand-primary">{price}</p>
                <p className="text-caption text-muted-foreground">Full course · 6 weeks</p>
              </div>
            </div>
          </div>
        }
      />

      {/* ---- Course facts and jump navigation ---- */}
      <section aria-label="Course at a glance" className="border-b border-border bg-card">
        <dl className="container-page grid grid-cols-2 gap-6 py-8 lg:grid-cols-4">
          {gateCourseFacts.map((fact) => (
            <div key={fact.label}>
              <dt className="text-caption text-muted-foreground">{fact.label}</dt>
              <dd className="mt-1 font-semibold text-brand-primary">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </section>
      <nav
        aria-label="On this page"
        className="glass-header sticky top-16 z-40 border-b border-border"
      >
        <ul className="container-page flex gap-1 overflow-x-auto py-2 text-sm font-medium [scrollbar-width:none]">
          {jumpLinks.map((link) => (
            <li key={link.href} className="shrink-0">
              <a
                href={link.href}
                className="inline-flex h-9 items-center rounded-full px-4 text-muted-foreground transition-colors hover:bg-accent hover:text-brand-primary"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {/* ---- One section per gate type, each with its short videos ---- */}
      {gateTypes.map((type, index) => (
        <section
          key={type.id}
          id={type.id}
          aria-labelledby={`${type.id}-title`}
          className={cn("section-y scroll-mt-32", index % 2 === 1 && "bg-secondary/60")}
        >
          <div className="container-page">
            <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start lg:gap-14">
              <div className={cn("image-frame relative aspect-[4/3] overflow-hidden", index % 2 === 1 && "lg:order-2")}>
                <Image
                  src={type.image}
                  alt={type.imageAlt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 45vw"
                />
                <span className="absolute top-4 left-4 rounded-full bg-brand-navy/85 px-3 py-1 font-mono text-xs font-semibold text-brand-neon">
                  Module {index + 2}
                </span>
              </div>

              <div>
                <p className="section-label">
                  {String(index + 1).padStart(2, "0")} · {type.tagline}
                </p>
                <h2 id={`${type.id}-title`} className="mt-3 text-brand-primary">
                  {type.name}
                </h2>
                <p className="mt-4 text-body-lg text-muted-foreground">{type.intro}</p>
                <p className="mt-4 flex items-start gap-2.5 rounded-xl border border-border bg-card p-4 text-sm leading-relaxed">
                  <MapPin className="mt-0.5 size-4 shrink-0 text-brand-primary" aria-hidden />
                  <span>
                    <span className="font-semibold text-brand-primary">Where you&apos;ll see it: </span>
                    {type.whereUsed}
                  </span>
                </p>

                <h3 className="mt-8 font-sans text-sm font-semibold tracking-[0.14em] text-foreground uppercase">
                  What you&apos;ll be able to do
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {type.skills.map((skill) => (
                    <li key={skill} className="flex items-start gap-3 text-sm leading-relaxed">
                      <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-brand-neon-deep" aria-hidden />
                      {skill}
                    </li>
                  ))}
                </ul>

                <ul aria-label="Equipment covered" className="mt-6 flex flex-wrap gap-2">
                  {type.equipment.map((item) => (
                    <li key={item} className="rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-muted-foreground">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-14">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <h3 className="flex items-center gap-2.5 text-xl text-brand-primary">
                  <Clapperboard className="size-5" aria-hidden />
                  Short videos: {type.name.toLowerCase()}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {type.videos.length} videos · under 8 minutes each
                </p>
              </div>
              <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {type.videos.map((video, i) => (
                  <VideoLesson key={video.youtubeId} video={video} index={i} />
                ))}
              </div>
            </div>
          </div>
        </section>
      ))}

      {/* ---- How the course runs: online lessons plus practical Saturdays ---- */}
      <section id="how-it-works" className="section-y scroll-mt-32 bg-brand-navy text-white">
        <div className="container-page">
          <SectionHeading
            tone="inverse"
            eyebrow="How it works"
            title="Learn online, then prove it on the rig"
            description="Most of the course is short video lessons you can watch between jobs. Twice in six weeks you come to the yard and do it for real, with an engineer watching."
          />

          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {[
              {
                icon: MonitorPlay,
                title: "Online video lessons",
                text: "36 short lessons on your phone or laptop, each followed by a knowledge check that earns XP.",
                image: siteImages.gateOnlineLearning,
                alt: "A Kenyan student following a lesson on a laptop",
              },
              {
                icon: Wrench,
                title: "Two practical Saturdays",
                text: "Weeks 3 and 6 at our Industrial Area yard: full-size swing, sliding, and roller shutter rigs. PPE and lunch provided.",
                image: siteImages.gatePracticalDay,
                alt: "An instructor guiding trainees in overalls through a practical session",
              },
            ].map((item) => (
              <article key={item.title} className="overflow-hidden rounded-2xl border border-white/10 bg-white/5">
                <div className="relative aspect-[16/9]">
                  <Image src={item.image} alt={item.alt} fill className="object-cover" sizes="(max-width: 1024px) 100vw, 50vw" />
                </div>
                <div className="flex items-start gap-4 p-6">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-brand-neon text-brand-navy">
                    <item.icon className="size-5" aria-hidden />
                  </span>
                  <div>
                    <h3 className="text-lg text-white">{item.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-white/70">{item.text}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <h3 className="mt-16 text-xl text-white">Course outline</h3>
          <ol className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {gateCourse.curriculum.map((module, i) => (
              <li key={module.title} className="rounded-2xl border border-white/10 bg-white/5 p-5">
                <p className="font-mono text-xs text-brand-neon">Week {i === 0 ? "1" : `${i + 1}–${i + 2}`}</p>
                <p className="mt-2 font-semibold text-white">{module.title.replace(/^Module \d+: /, "")}</p>
                <ul className="mt-3 space-y-1.5 text-sm text-white/65">
                  {module.lessons.map((lesson) => (
                    <li key={lesson}>{lesson}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ---- Equipment trainees work with (bought from the gate kit, not the shop) ---- */}
      <section id="equipment" className="section-y scroll-mt-32">
        <div className="container-page">
          <SectionHeading
            eyebrow="Equipment"
            title="The kit you'll train on"
            description="Every motor, beam, and board on our rigs is stock we supply and support. Trainees get installer pricing on everything below."
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {gateKitProducts.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* ---- Pricing, instructor, and a graduate's word ---- */}
      <section id="pricing" className="section-y scroll-mt-32 bg-secondary/60">
        <div className="container-page grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
          <div className="relative isolate overflow-hidden rounded-3xl bg-brand-navy p-8 text-white shadow-[var(--shadow-lg)] sm:p-10">
            <div aria-hidden className="blueprint-grid absolute inset-0 -z-10" />
            <p className="section-label text-brand-neon">Course fee</p>
            <p className="mt-3 font-heading text-5xl font-extrabold tracking-tight">
              {price}
            </p>
            <p className="mt-2 text-white/70">
              Or Ksh 25,000 to start and Ksh 20,000 before your first practical Saturday.
            </p>
            <ul className="mt-8 space-y-3">
              {gateCourseIncludes.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-white/85">
                  <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-brand-neon" aria-hidden />
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button size="lg" className="btn-accent btn-sheen h-12 px-6 font-semibold" render={<Link href={enrollHref} />}>
                Enroll now
                <ArrowRight className="size-4" />
              </Button>
              {freePreview && (
                <Button
                  size="lg"
                  variant="outline"
                  className="h-12 border-white/25 bg-transparent px-6 text-white hover:bg-white/10 hover:text-white"
                  render={<Link href={`/learn/${GATE_COURSE_SLUG}/lesson/${freePreview.id}`} />}
                >
                  Try a free lesson
                </Button>
              )}
            </div>
            <p className="mt-5 flex items-center gap-2 text-xs text-white/55">
              <CalendarDays className="size-4" aria-hidden />
              Next intake starts 12 January 2027 · Pay with M-Pesa, card, or bank transfer
            </p>
          </div>

          <div className="space-y-6">
            <article className="rounded-2xl border border-border bg-card p-6 shadow-[var(--shadow-sm)]">
              <p className="section-label">Your instructor</p>
              <div className="mt-4 flex items-center gap-4">
                <span className="flex size-14 items-center justify-center rounded-full bg-brand-primary font-heading text-lg font-bold text-white">
                  JM
                </span>
                <div>
                  <p className="font-semibold text-brand-primary">{gateCourse.instructor}</p>
                  <p className="text-sm text-muted-foreground">Founder and lead engineer</p>
                </div>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                Twenty years installing and servicing automated systems across Nairobi,
                Kiambu, and Mombasa. James built every rig in our training yard.
              </p>
              <p className="mt-4 flex items-center gap-2 text-sm font-medium text-brand-neon-deep">
                <BadgeCheck className="size-4" aria-hidden />
                Rated {gateCourse.rating} / 5 by {gateCourse.reviewCount} learners
              </p>
            </article>

            <figure className="rounded-2xl border border-border bg-card p-6 shadow-[var(--shadow-sm)]">
              <Quote className="size-6 text-brand-warm/40" aria-hidden />
              <blockquote className="mt-3 leading-relaxed">
                The gate automation course gave me the confidence to start my own
                installation business. The practical Saturdays are where it all clicked.
              </blockquote>
              <figcaption className="mt-4 text-sm">
                <span className="font-semibold text-brand-primary">David K.</span>
                <span className="text-muted-foreground"> · Certified installer, Nairobi</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* ---- Questions about the course ---- */}
      <section id="faq" className="section-y scroll-mt-32">
        <div className="container-page max-w-3xl">
          <SectionHeading align="center" eyebrow="FAQ" title="Questions about the course" />
          <Accordion className="mt-10 rounded-2xl border border-border bg-card px-6 shadow-[var(--shadow-sm)]">
            {gateCourseFaqs.map((faq) => (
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
      </section>

      <CtaStrip
        title="Start installing gates the right way"
        description={`Six weeks, three gate systems, one certificate. Seats on the practical Saturdays are limited to 20.`}
        primaryLabel={`Enroll for ${price}`}
        primaryHref={enrollHref}
        secondaryLabel="Talk to us on WhatsApp"
        secondaryHref="/contact"
      />
    </>
  );
}
