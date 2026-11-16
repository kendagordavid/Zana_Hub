import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Play } from "lucide-react";
import { SectionHeading } from "@/components/shared/section-heading";
import { Button } from "@/components/ui/button";
import { GATE_COURSE_PRICE, gateTypes } from "@/data/gate-automation";
import { formatPrice } from "@/lib/format";

/** Home page teaser for the Gate Automation section. */
export function GateAutomationFeature() {
  return (
    <section aria-labelledby="gate-feature-title" className="section-y">
      <div className="container-page">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="New flagship course"
            title={<span id="gate-feature-title">Gate Automation</span>}
            description="Swing gates, sliding gates, and roller shutter doors in one six-week course: short video lessons plus two practical Saturdays in Nairobi."
          />
          <div className="flex shrink-0 items-center gap-4">
            <p className="font-heading text-3xl font-extrabold text-brand-primary">
              {formatPrice(GATE_COURSE_PRICE)}
            </p>
            <Button className="btn-primary btn-sheen h-11 px-5 font-semibold" render={<Link href="/gate-automation" />}>
              Explore the course
              <ArrowRight className="size-4" />
            </Button>
          </div>
        </div>

        <ul className="mt-10 grid gap-5 md:grid-cols-3">
          {gateTypes.map((type) => (
            <li key={type.id}>
              <Link
                href={`/gate-automation#${type.id}`}
                className="card-lift group relative block aspect-[4/5] overflow-hidden rounded-2xl shadow-[var(--shadow-md)] sm:aspect-[4/3] md:aspect-[3/4]"
              >
                <Image
                  src={type.image}
                  alt={type.imageAlt}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-brand-navy via-brand-navy/30 to-transparent" />
                <span className="absolute inset-x-0 bottom-0 p-5 text-white">
                  <span className="flex items-center gap-2 font-mono text-xs text-brand-neon">
                    <Play className="size-3 fill-current" aria-hidden />
                    {type.videos.length} short videos
                  </span>
                  <span className="mt-2 block font-heading text-2xl font-bold">{type.name}</span>
                  <span className="mt-1 block text-sm text-white/75">{type.tagline}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
