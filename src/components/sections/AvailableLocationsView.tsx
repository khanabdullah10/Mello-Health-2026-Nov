"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Clock, Home, MapPin, ShieldCheck, Stethoscope } from "lucide-react";
import { SectionBadge } from "@/components/ui/SectionBadge";
import { BookModal } from "@/components/layout/BookModal";
import { GlobalCtaSection } from "@/components/sections/GlobalCtaSection";
import {
  AVAILABLE_LOCATIONS,
  type DiagnosticLocation,
} from "@/data/directoryServicesData";

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

/**
 * Dedicated Available Locations page showcasing Mello Health's 8 Mumbai & Thane
 * radiology center hubs alongside 100% home blood-sample collection coverage.
 */
export function AvailableLocationsView() {
  const [modalOpen, setModalOpen] = useState(false);
  const [bookingNotes, setBookingNotes] = useState("");

  const handleBookLocation = (loc?: DiagnosticLocation) => {
    setBookingNotes(
      loc
        ? `Preferred Diagnostic Center: ${loc.name}\nAvailable Services: ${loc.services}`
        : "Center Visit / Home Collection Booking"
    );
    setModalOpen(true);
  };

  return (
    <>
      <div className="pt-28 sm:pt-36">
        {/* Hero Header */}
        <section className="py-16 sm:py-24 bg-containerBg border-b border-stroke/40">
          <div className="max-w-[81rem] mx-auto px-4 sm:px-8 lg:px-12 text-center space-y-5">
            <SectionBadge>MUMBAI, NAVI MUMBAI &amp; THANE</SectionBadge>
            <h1 className="text-4xl sm:text-5xl lg:text-[3.25rem] font-semibold text-primary font-bricolage max-w-4xl mx-auto leading-[1.14] tracking-[-0.02em]">
              Available{" "}
              <span className="inline-block px-3 py-0.5 rounded-xl bg-gradient-to-r from-secondary via-secondary/65 to-transparent text-primary">
                Locations
              </span>
            </h1>
            <p className="text-base sm:text-lg text-paragraph font-poppins max-w-2xl mx-auto leading-relaxed">
              Visit any of our partner non-pathology and imaging centers across Mumbai, Navi Mumbai, and Thane for diagnostic scans, or book 100% doorstep blood sample collection.
            </p>

            <div className="pt-2 flex flex-wrap items-center justify-center gap-3 text-xs sm:text-sm font-poppins">
              <span className="inline-flex items-center gap-2 rounded-full bg-white border border-stroke/70 px-4 py-2 text-primary font-medium shadow-xs">
                <MapPin className="w-4 h-4 text-accentGreen" />
                <span>{AVAILABLE_LOCATIONS.length} Accredited Center Locations</span>
              </span>
              <span className="inline-flex items-center gap-2 rounded-full bg-white border border-stroke/70 px-4 py-2 text-primary font-medium shadow-xs">
                <Home className="w-4 h-4 text-accentGreen" />
                <span>100% Home Sample Collection</span>
              </span>
              <span className="inline-flex items-center gap-2 rounded-full bg-white border border-stroke/70 px-4 py-2 text-primary font-medium shadow-xs">
                <ShieldCheck className="w-4 h-4 text-accentGreen" />
                <span>NABL Certified Network</span>
              </span>
            </div>
          </div>
        </section>

        {/* 8 Locations Grid */}
        <section className="py-20 sm:py-24 bg-white border-b border-stroke/40">
          <div className="max-w-[81rem] mx-auto px-4 sm:px-8 lg:px-12">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
              <div>
                <h2 className="text-2xl sm:text-3xl lg:text-[2.25rem] font-semibold font-bricolage text-primary">
                  Non Pathology &amp; Diagnostic Centers
                </h2>
                <p className="mt-2 text-sm sm:text-base font-poppins text-paragraph">
                  Select a neighborhood hub near you to schedule an imaging scan or non-pathology test.
                </p>
              </div>

              <Link
                href="/non-pathology-services"
                className="inline-flex items-center gap-1.5 text-sm font-semibold font-poppins text-primary hover:text-accentGreen transition-colors shrink-0"
              >
                <span>Explore Non Pathology Services</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {AVAILABLE_LOCATIONS.map((loc, idx) => (
                <motion.div
                  key={loc.id}
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{ duration: 0.5, ease: EASE_OUT, delay: 0.05 * (idx % 4) }}
                  className="group flex flex-col justify-between h-full rounded-3xl bg-white border border-stroke/70 p-6 shadow-[0_4px_18px_rgba(4,67,64,0.04)] transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/45 hover:shadow-[0_14px_30px_rgba(4,67,64,0.10)]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <div className="w-11 h-11 rounded-2xl bg-[#edf6ef] border border-primary/15 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-secondary transition-colors">
                        <MapPin className="w-5 h-5" strokeWidth={2} />
                      </div>
                      <span className="text-[11px] font-semibold uppercase tracking-[0.06em] text-accentGreen font-poppins text-right">
                        {loc.areaLabel}
                      </span>
                    </div>

                    <h3 className="text-lg font-semibold font-bricolage text-primary leading-snug min-h-[3.1rem]">
                      {loc.name}
                    </h3>

                    <div className="mt-3 flex items-start gap-2 text-xs font-poppins text-paragraph leading-relaxed">
                      <Stethoscope className="w-3.5 h-3.5 text-primary/70 shrink-0 mt-0.5" />
                      <span>{loc.services}</span>
                    </div>
                  </div>

                  <div className="mt-5 pt-4 border-t border-stroke/40 space-y-3.5">
                    <div className="flex items-center gap-2 text-xs font-poppins text-paragraph/85">
                      <Clock className="w-3.5 h-3.5 text-accentGreen shrink-0" />
                      <span>{loc.timings}</span>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleBookLocation(loc)}
                      className="w-full rounded-full bg-containerBg hover:bg-primary text-primary hover:text-white border border-stroke/70 hover:border-primary py-2.5 px-4 text-xs font-semibold font-poppins transition-all cursor-pointer"
                    >
                      Book at This Center
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <GlobalCtaSection />
      </div>

      <BookModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        defaultNotes={bookingNotes}
      />
    </>
  );
}
