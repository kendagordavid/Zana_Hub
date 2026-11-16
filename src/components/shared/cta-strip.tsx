import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

type CtaStripProps = {
  title: string;
  description: string;
  primaryLabel: string;
  primaryHref: string;
  secondaryLabel?: string;
  secondaryHref?: string;
};

/** Closing call-to-action panel used at the bottom of most pages. */
export function CtaStrip({
  title,
  description,
  primaryLabel,
  primaryHref,
  secondaryLabel,
  secondaryHref,
}: CtaStripProps) {
  return (
    <section className="section-y">
      <div className="container-page">
        <div className="relative isolate overflow-hidden rounded-3xl bg-brand-primary px-6 py-12 text-white shadow-[var(--shadow-lg)] sm:px-12 lg:py-16">
          <div aria-hidden className="blueprint-grid absolute inset-0 -z-10" />
          <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <h2 className="text-white">{title}</h2>
              <p className="mt-4 max-w-xl text-body-lg text-white/75">{description}</p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button size="lg" className="btn-accent h-12 px-6" render={<Link href={primaryHref} />}>
                {primaryLabel}
                <ArrowRight className="size-4" />
              </Button>
              {secondaryLabel && secondaryHref && (
                <Button
                  size="lg"
                  variant="outline"
                  className="h-12 border-white/25 bg-transparent px-6 text-white hover:bg-white/10 hover:text-white"
                  render={<Link href={secondaryHref} />}
                >
                  {secondaryLabel}
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
