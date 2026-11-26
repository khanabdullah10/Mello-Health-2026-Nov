import React from "react";
import { SectionBadge } from "@/components/ui/SectionBadge";

export const metadata = {
  title: "Changelog — Mello Health",
  robots: { index: false, follow: false },
};

export default function ChangelogPage() {
  return (
    <div className="pt-28 sm:pt-36 pb-24 bg-white">
      <section className="py-16 sm:py-24 bg-containerBg border-b border-stroke/40">
        <div className="max-w-[81rem] mx-auto px-4 sm:px-8 lg:px-12 text-center space-y-4">
          <SectionBadge>TEMPLATE RELEASES</SectionBadge>
          <h1 className="text-4xl sm:text-5xl font-medium text-primary font-bricolage">
            Changelog & Updates
          </h1>
          <p className="text-base text-paragraph font-poppins max-w-xl mx-auto">
            Version history and technical releases of the Mello Health Next.js website.
          </p>
        </div>
      </section>

      <div className="max-w-3xl mx-auto px-4 sm:px-8 py-16 space-y-8 font-poppins">
        <div className="p-8 rounded-2xl bg-containerBg border border-stroke/70 space-y-4">
          <div className="flex items-center justify-between">
            <span className="px-3.5 py-1 rounded-full bg-secondary text-primary font-semibold text-xs font-poppins">
              v1.0.0 — Production Release
            </span>
            <span className="text-xs text-paragraph">November 2026</span>
          </div>
          <h2 className="text-2xl font-medium text-primary font-bricolage">
            Initial Full Next.js & Tailwind Port
          </h2>
          <ul className="space-y-2 text-sm text-paragraph list-disc pl-5 leading-relaxed">
            <li>100% pixel-accurate replication of Webflow layout, typography, colors, and styling.</li>
            <li>Interactive sticky hover service cards with background texture transition.</li>
            <li>Infinite smooth marquee tickers for both hero and footer.</li>
            <li>Live animated number counters for clinical stats.</li>
            <li>Interactive Appointment Booking modal.</li>
            <li>Full responsive optimization across desktop, tablet, and mobile breakpoints.</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
