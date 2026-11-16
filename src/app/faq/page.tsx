import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { PageHero } from "@/components/shared/page-hero";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { faqGroups } from "@/data/faqs";
import { siteContact } from "@/lib/site";

export const metadata = {
  title: "Frequently Asked Questions",
  description:
    "Answers about Zana Hub online courses, workshops, payments, products, delivery, and installations.",
};

// Structured data so search engines can show answers directly in results.
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqGroups.flatMap((group) =>
    group.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  ),
};

export default function FaqPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c") }}
      />

      {/* ---- Page header ---- */}
      <PageHero
        eyebrow="FAQ"
        title="Frequently asked questions"
        description="Everything you need to know about learning, training, buying, and installing with Zana Hub. Can’t find an answer? Our team is a message away."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "FAQ" }]}
      />

      <section className="section-y pt-12 lg:pt-16">
        <div className="container-page grid gap-10 lg:grid-cols-[240px_1fr] lg:gap-16">
          {/* ---- Topic navigation ---- */}
          <nav aria-label="FAQ topics" className="lg:sticky lg:top-24 lg:self-start">
            <p className="section-label">Topics</p>
            <ul className="mt-4 flex flex-wrap gap-2 lg:flex-col lg:gap-1">
              {faqGroups.map((group) => (
                <li key={group.id}>
                  <a
                    href={`#${group.id}`}
                    className="block rounded-full border border-border bg-card px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:border-brand-primary/40 hover:text-brand-primary lg:rounded-lg lg:border-transparent lg:bg-transparent lg:px-3 lg:hover:bg-card"
                  >
                    {group.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* ---- Questions by topic ---- */}
          <div className="space-y-12">
            {faqGroups.map((group) => (
              <section key={group.id} id={group.id} aria-labelledby={`${group.id}-title`} className="scroll-mt-24">
                <h2 id={`${group.id}-title`} className="text-2xl text-brand-primary">
                  {group.title}
                </h2>
                <Accordion className="mt-5 rounded-2xl border border-border bg-card px-6 shadow-[var(--shadow-sm)]">
                  {group.faqs.map((faq) => (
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
              </section>
            ))}

            {/* ---- Still need help ---- */}
            <div className="flex flex-col gap-6 rounded-2xl bg-brand-primary p-8 text-white sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-4">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-brand-warm text-brand-navy">
                  <MessageCircle className="size-6" aria-hidden />
                </span>
                <div>
                  <h2 className="text-xl text-white">Still have a question?</h2>
                  <p className="mt-1 text-white/75">Call {siteContact.phone} or send us a message.</p>
                </div>
              </div>
              <Button className="btn-accent h-11 shrink-0 px-5" render={<Link href="/contact" />}>
                Contact us
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
