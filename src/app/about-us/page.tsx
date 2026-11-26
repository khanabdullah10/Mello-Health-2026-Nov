import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import { SectionBadge } from "@/components/ui/SectionBadge";
import { Button } from "@/components/ui/Button";
import { AboutStatsSection } from "@/components/sections/AboutStatsSection";
import { VisionMissionMottoSection } from "@/components/sections/VisionMissionMottoSection";
import { TeamSection } from "@/components/sections/TeamSection";
import { GlobalCtaSection } from "@/components/sections/GlobalCtaSection";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "About Mello Health — Mission, Vision & Diagnostic Excellence",
  description:
    "Discover Mello Health's commitment to accurate NABL-certified home diagnostics, preventive health panels, and doctor-backed patient care across Mumbai, Navi Mumbai, and Thane.",
  path: "/about-us",
  ogImage: "/images/hero-card-3.webp",
  keywords: [
    "About Mello Health",
    "NABL certified diagnostics Mumbai",
    "preventive healthcare mission",
  ],
});

export default function AboutPage() {
  return (
    <div className="pt-28 sm:pt-36">
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "About Us", path: "/about-us" },
        ])}
      />
      {/* Hero Header */}
      <section className="py-16 sm:py-24 bg-containerBg border-b border-stroke/40">
        <div className="max-w-[81rem] mx-auto px-4 sm:px-8 lg:px-12 text-center space-y-6">
          <SectionBadge>ABOUT MELLO HEALTH</SectionBadge>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-medium text-primary font-bricolage max-w-3xl mx-auto leading-tight">
            Compassionate, Accessible Healthcare Built on Trust
          </h1>
          <p className="text-base sm:text-lg text-paragraph font-poppins max-w-2xl mx-auto leading-relaxed">
            Founded with a vision to redefine community medicine, Mello Health brings together clinical excellence, modern diagnostic technology, and genuine human warmth.
          </p>
        </div>
      </section>

      {/* Story & Vision Split */}
      <section className="py-20 sm:py-28 bg-white">
        <div className="max-w-[81rem] mx-auto px-4 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-lg border border-stroke/60">
              <Image
                src="/images/hero-card-3.webp"
                alt="Medical team conference"
                fill
                className="object-cover"
              />
            </div>
            <div className="space-y-6">
              <SectionBadge>OUR STORY</SectionBadge>
              <h2 className="text-3xl sm:text-4xl font-medium text-primary font-bricolage leading-snug">
                Putting Patients at the Center of Every Decision
              </h2>
              <p className="text-base text-paragraph font-poppins leading-relaxed">
                Healthcare is deeply personal. For over two decades, our multidisciplinary clinics have operated under the principle that every patient deserves timely, attentive care without bureaucratic friction.
              </p>
              <div className="space-y-3 pt-2 font-poppins text-sm text-darkBlack">
                <div className="flex items-center gap-3">
                  <span className="w-5 h-5 rounded-full bg-secondary text-primary font-bold flex items-center justify-center text-xs">
                    ✓
                  </span>
                  Evidence-based clinical guidelines combined with preventative wellness.
                </div>
                <div className="flex items-center gap-3">
                  <span className="w-5 h-5 rounded-full bg-secondary text-primary font-bold flex items-center justify-center text-xs">
                    ✓
                  </span>
                  Integrated pharmacy and laboratory for seamless, fast diagnosis.
                </div>
                <div className="flex items-center gap-3">
                  <span className="w-5 h-5 rounded-full bg-secondary text-primary font-bold flex items-center justify-center text-xs">
                    ✓
                  </span>
                  State-of-the-art secure telehealth consultations anywhere in the state.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Vision, Mission & Motto */}
      <VisionMissionMottoSection />

      {/* Stats Section */}
      <AboutStatsSection />

      {/* Team Section */}
      <TeamSection />

      {/* Global CTA */}
      <GlobalCtaSection />
    </div>
  );
}
