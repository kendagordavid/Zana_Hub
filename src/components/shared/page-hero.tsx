import type { ReactNode } from "react";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { cn } from "@/lib/utils";

type PageHeroProps = {
  eyebrow: string;
  title: ReactNode;
  description: ReactNode;
  breadcrumbs: { label: string; href?: string }[];
  actions?: ReactNode;
  /** Optional visual (image, stats card) shown on the right on wide screens. */
  aside?: ReactNode;
  className?: string;
};

/** Shared header band at the top of every inner page. */
export function PageHero({
  eyebrow,
  title,
  description,
  breadcrumbs,
  actions,
  aside,
  className,
}: PageHeroProps) {
  return (
    <section className={cn("relative isolate overflow-hidden border-b border-border bg-background", className)}>
      <div aria-hidden className="hero-atmosphere absolute inset-0 -z-10" />
      <div
        className={cn(
          "container-page grid gap-10 py-12 sm:py-16 lg:py-20",
          aside && "lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-16",
        )}
      >
        <div className="max-w-2xl">
          <Breadcrumbs items={breadcrumbs} />
          <p className="section-label">{eyebrow}</p>
          <h1 className="mt-3 text-brand-primary">{title}</h1>
          <p className="mt-5 text-body-lg text-muted-foreground">{description}</p>
          {actions && <div className="mt-8 flex flex-col gap-3 sm:flex-row">{actions}</div>}
        </div>
        {aside}
      </div>
    </section>
  );
}
