import type { Metadata } from "next";
import { HeroSection } from "@/components/sections/HeroSection";
import { CredibilitySection } from "@/components/sections/CredibilitySection";
import { PremiumLabsSection } from "@/components/sections/PremiumLabsSection";
import { HealthConditionsSection } from "@/components/sections/HealthConditionsSection";
import { VitalBodySystemsSection } from "@/components/sections/VitalBodySystemsSection";
import { TickerBar } from "@/components/sections/TickerBar";
import { AboutStatsSection } from "@/components/sections/AboutStatsSection";
import { ServicesStackSection } from "@/components/sections/ServicesStackSection";
import { MostBookedTestsSection } from "@/components/sections/MostBookedTestsSection";
import { WhyChooseUsSection } from "@/components/sections/WhyChooseUsSection";
import { CareEcosystemSection } from "@/components/sections/CareEcosystemSection";
import { AppointmentCalloutSection } from "@/components/sections/AppointmentCalloutSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { PricingPlansSection } from "@/components/sections/PricingPlansSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { TeamSection } from "@/components/sections/TeamSection";
import { BlogSection } from "@/components/sections/BlogSection";
import { StayInformedCtaSection } from "@/components/sections/StayInformedCtaSection";
import { JsonLd } from "@/components/seo/JsonLd";
import { faqData } from "@/data/faqData";
import {
  buildFaqJsonLd,
  buildHomeOfferCatalogJsonLd,
  buildPageMetadata,
} from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Mello Health — Home Blood Tests, NABL Diagnostics & Doctor Care",
  description:
    "Because your health deserves care, not compromise. Book 100% NABL-certified home sample collection, ProSelf preventive health checkups, and doctor consultations across Mumbai, Navi Mumbai & Thane.",
  path: "/",
  useRawTitle: true,
  keywords: [
    "Mello Health",
    "home blood test Mumbai",
    "NABL accredited lab diagnostics",
    "full body health checkup India",
    "ProSelf health package",
    "diagnostic lab near me",
    "allergy panel test Mumbai",
    "doctor video consultation",
  ],
});

export default function HomePage() {
  return (
    <>
      <JsonLd data={[buildFaqJsonLd(faqData), buildHomeOfferCatalogJsonLd()]} />

      {/* 1. Hero Section */}
      <HeroSection />

      {/* 2. Hero Ticker / Marquee Bar */}
      <TickerBar />

      {/* 3. Clinical Credibility & Diagnostic Endorsements (100% Home Visit, NABL Certified, Within 6 Hours, Digital Reports) */}
      <CredibilitySection />

      {/* 4. Premium Lab Partners Showcase */}
      <PremiumLabsSection />

      {/* 5. Interactive Health Conditions Strip */}
      <HealthConditionsSection />

      {/* 6. Interactive Vital Body Systems Strip */}
      <VitalBodySystemsSection />

      {/* 7. About Us & Live Animated Stats */}
      <AboutStatsSection />

      {/* 5. Complete Services Stack with Interactive Hover States */}
      <ServicesStackSection />

      {/* 6. Most Booked Diagnostic Tests (Catalog Codes & MRP Pricing) */}
      <MostBookedTestsSection />

      {/* 7. Flexible Pricing Plans with Interactive Width & Glow Swap */}
      <PricingPlansSection />

      {/* 8. Why Choose Mello Health 3 Value Pillars */}
      <WhyChooseUsSection />

      {/* 9. Complete Care Solutions Ecosystem (Health Testing, Telehealth, Pharmacy, Powered Platform) */}
      <CareEcosystemSection />

      {/* 10. Mid-Page Appointment Callout Banner */}
      <AppointmentCalloutSection />

      {/* 11. Patient Testimonials with Signature Angled Tilts */}
      <TestimonialsSection />

      {/* 12. Interactive FAQ Accordion */}
      <FaqSection />

      {/* 11. Meet Our Medical Team */}
      <TeamSection />

      {/* 12. Health Tips & Insights Blog */}
      <BlogSection />

      {/* 13. Stay Informed Healthcare CTA Banner */}
      <StayInformedCtaSection />
    </>
  );
}
