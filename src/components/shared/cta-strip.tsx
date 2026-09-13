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
    <section className="border-t border-border bg-brand-primary py-16 text-brand-primary-foreground lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <h2 className="font-bold text-brand-primary-foreground">{title}</h2>
            <p className="mt-3 max-w-lg text-brand-primary-foreground/80">
              {description}
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
            <Button
              size="lg"
              className="bg-brand-warm font-semibold text-brand-navy hover:bg-brand-warm/90"
              render={<Link href={primaryHref} />}
            >
              {primaryLabel}
            </Button>
            {secondaryLabel && secondaryHref && (
              <Button
                size="lg"
                variant="outline"
                className="border-brand-primary-foreground/30 bg-transparent text-brand-primary-foreground hover:bg-brand-primary-foreground/10"
                render={<Link href={secondaryHref} />}
              >
                {secondaryLabel}
              </Button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
