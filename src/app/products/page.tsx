import { CreditCard, ShieldCheck, Truck, Wrench } from "lucide-react";
import { ProductCatalog } from "@/components/products/product-catalog";
import { CtaStrip } from "@/components/shared/cta-strip";
import { PageHero } from "@/components/shared/page-hero";
import { products } from "@/lib/data";

export const metadata = {
  title: "Products",
  description:
    "Door operators, access control, magnetic locks, training kits, and installer tools, delivered across Kenya.",
};

/* Reasons to buy from Zana Hub, shown under the page header */
const assurances = [
  { icon: Truck, title: "Countrywide delivery", text: "1 to 3 working days by courier" },
  { icon: ShieldCheck, title: "Up to 24-month warranty", text: "On door operators and readers" },
  { icon: CreditCard, title: "Pay with M-Pesa", text: "Or card and bank transfer" },
  { icon: Wrench, title: "Installation available", text: "By Zana-certified technicians" },
];

export default function ProductsPage() {
  return (
    <>
      {/* ---- Page header ---- */}
      <PageHero
        eyebrow="Engineering shop"
        title="Professional equipment for the field"
        description="Door operators, access control readers, magnetic locks, training kits, and installer tools, tested by our engineers and shipped across Kenya."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Products" }]}
      />

      {/* ---- Assurances ---- */}
      <section aria-label="Why buy from Zana Hub" className="border-b border-border bg-card">
        <ul className="container-page grid grid-cols-2 gap-6 py-8 lg:grid-cols-4">
          {assurances.map((item) => (
            <li key={item.title} className="flex items-start gap-3">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-accent text-brand-primary">
                <item.icon className="size-5" aria-hidden />
              </span>
              <span>
                <span className="block text-sm font-semibold text-brand-primary">{item.title}</span>
                <span className="block text-caption text-muted-foreground">{item.text}</span>
              </span>
            </li>
          ))}
        </ul>
      </section>

      {/* ---- Catalogue with search and category filters ---- */}
      <section className="section-y pt-12 lg:pt-14">
        <div className="container-page">
          <ProductCatalog products={products} />
        </div>
      </section>

      <CtaStrip
        title="Buying for an installation company?"
        description="Ask about trade pricing, bulk orders, and installer accounts for teams that buy every month."
        primaryLabel="Contact sales"
        primaryHref="/contact"
        secondaryLabel="Request a quote"
        secondaryHref="/consultancy/quote"
      />
    </>
  );
}
