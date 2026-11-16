import {
  ConsultancyHighlight,
  FaqTeaser,
  FeaturedCourses,
  PopularProducts,
  Testimonials,
  UpcomingTraining,
} from "@/components/home/sections";
import { GateAutomationFeature } from "@/components/home/gate-automation-feature";
import { Hero } from "@/components/home/hero";
import { HomeAnnouncements } from "@/components/home/home-announcements";
import { LearningLoop } from "@/components/home/learning-loop";
import { CtaStrip } from "@/components/shared/cta-strip";
import { TrustBar } from "@/components/shared/trust-bar";
import { tutorContent } from "@/data/tutor-content";

const freePreview = tutorContent.find(
  (item) =>
    item.type === "lms-lesson" &&
    item.status === "published" &&
    item.visibility === "free-preview",
);

/**
 * Home page: hero → proof → gate automation → how learning works → courses → training →
 * shop → services → testimonials → FAQ → closing call to action.
 */
export default function HomePage() {
  return (
    <>
      <HomeAnnouncements />
      <Hero />
      <TrustBar />
      <GateAutomationFeature />
      <LearningLoop
        previewHref={
          freePreview
            ? `/learn/${freePreview.destinationId}/lesson/${freePreview.id}`
            : "/learn"
        }
      />
      <FeaturedCourses />
      <UpcomingTraining />
      <PopularProducts />
      <ConsultancyHighlight />
      <Testimonials />
      <FaqTeaser />
      <CtaStrip
        title="Ready to start your engineering journey?"
        description="Register for an online course or request a quote for technical installation today."
        primaryLabel="Register for a course"
        primaryHref="/learn/register"
        secondaryLabel="Request a quote"
        secondaryHref="/consultancy/quote"
      />
    </>
  );
}
