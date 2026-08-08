import Link from "next/link";
import { Button } from "@/components/ui/button";

type CtaStripProps = {
  title: string;
  description: string;
  primaryLabel: string;
  primaryHref: string;
  secondaryLabel?: string;
  secondaryHref?: string;
};

export function CtaStrip({
  title,
  description,
  primaryLabel,
  primaryHref,
  secondaryLabel,
  secondaryHref,
}: CtaStripProps) {
  return (
    <section className="hero-gradient relative overflow-hidden py-20 text-white">
      <div className="blueprint-grid absolute inset-0 opacity-50" />
      <div className="glow-orb-amber pointer-events-none absolute top-0 left-1/4 size-72 rounded-full blur-3xl" />
      <div className="glow-orb-cyan pointer-events-none absolute right-1/4 bottom-0 size-72 rounded-full blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold sm:text-3xl lg:text-4xl">
          {title}
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-lg text-slate-300">
          {description}
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button
            size="lg"
            className="btn-glow border-0 bg-linear-to-r from-brand-gold to-brand-amber px-8 font-semibold text-brand-navy hover:from-brand-amber hover:to-brand-gold"
            render={<Link href={primaryHref} />}
          >
            {primaryLabel}
          </Button>
          {secondaryLabel && secondaryHref && (
            <Button
              size="lg"
              variant="outline"
              className="border-brand-cyan/40 bg-brand-cyan/5 px-8 text-white backdrop-blur-sm hover:border-brand-cyan hover:bg-brand-cyan/15"
              render={<Link href={secondaryHref} />}
            >
              {secondaryLabel}
            </Button>
          )}
        </div>
      </div>
    </section>
  );
}
