import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/shared/page-hero";
import { photoCredits } from "@/lib/media-paths";

export const metadata = {
  title: "Photo Credits",
  description: "Attribution for the photographs of Kenyan learners and technicians used on Zana Hub.",
};

/* Lists every Creative Commons photo on the site, as their licences require */
export default function CreditsPage() {
  return (
    <>
      <PageHero
        eyebrow="Credits"
        title="Photo credits"
        description="Most learning photos on this site were taken at Kenyan institutions. These photos are shared under Creative Commons licences. Thank you to the photographers."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Photo credits" }]}
      />

      <section className="section-y pt-12 lg:pt-16">
        <ul className="container-page grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {photoCredits.map((credit) => (
            <li
              key={credit.source}
              className="overflow-hidden rounded-2xl border border-border bg-card shadow-[var(--shadow-sm)]"
            >
              <div className="relative aspect-[4/3]">
                <Image src={credit.image} alt={credit.title} fill className="object-cover" sizes="(max-width: 640px) 100vw, 25vw" />
              </div>
              <div className="p-4 text-sm">
                <p className="font-semibold text-brand-primary">{credit.title}</p>
                <p className="mt-1 text-muted-foreground">
                  {credit.author} · {credit.license}
                </p>
                <Link
                  href={credit.source}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-1 font-medium text-brand-primary hover:underline"
                >
                  View source
                  <ArrowUpRight className="size-3.5" aria-hidden />
                </Link>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
