import {
  ConsultancyHighlight,
  FeaturedCourses,
  PopularProducts,
  Testimonials,
  UpcomingTraining,
} from "@/components/home/sections";
import { Hero } from "@/components/home/hero";
import { CtaStrip } from "@/components/shared/cta-strip";
import { TrustBar } from "@/components/shared/trust-bar";

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustBar />
      <FeaturedCourses />
      <UpcomingTraining />
      <PopularProducts />
      <ConsultancyHighlight />
      <Testimonials />
      <CtaStrip
        title="Ready to start your engineering journey?"
        description="Register for an online course or request a quote for installation services today."
        primaryLabel="Register for a course"
        primaryHref="/learn/register"
        secondaryLabel="Request a quote"
        secondaryHref="/consultancy/quote"
      />
    </>
  );
}
