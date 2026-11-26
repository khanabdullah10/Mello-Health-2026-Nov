"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Activity,
  ArrowRight,
  Bone,
  Clock,
  Droplets,
  FileCheck2,
  HeartPulse,
  Layers,
  MapPin,
  Orbit,
  PhoneCall,
  Radio,
  Scan,
  ScanLine,
  Stethoscope,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";
import { SectionBadge } from "@/components/ui/SectionBadge";
import { BookModal } from "@/components/layout/BookModal";
import { GlobalCtaSection } from "@/components/sections/GlobalCtaSection";
import { NonPathologyIllustration } from "@/components/icons/NonPathologyIllustrations";
import {
  AVAILABLE_LOCATIONS,
  NON_PATHOLOGY_CATEGORIES,
  NON_PATHOLOGY_SERVICES,
  type NonPathologyCategory,
  type NonPathologyIconKey,
  type NonPathologyModality,
} from "@/data/directoryServicesData";

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

const MODALITY_ICONS: Record<NonPathologyIconKey, LucideIcon> = {
  sonography: Stethoscope,
  echo: HeartPulse,
  xray: Radio,
  ecg: Activity,
  bmd: Bone,
  mammography: Scan,
  mri: ScanLine,
  ct: Layers,
  nuclear: Orbit,
  uroflowmetry: Droplets,
  tmt: TrendingUp,
};

/**
 * Dedicated interactive Non Pathology Services showcase featuring all 11
 * imaging & diagnostic modalities with bespoke illustrations, category filters,
 * clinical icons, and instant center booking.
 */
export function NonPathologyServicesView() {
  const [selectedCategory, setSelectedCategory] =
    useState<NonPathologyCategory>("All Services");
  const [modalOpen, setModalOpen] = useState(false);
  const [bookingNotes, setBookingNotes] = useState("");

  const categoryCounts = useMemo(() => {
    const counts: Record<NonPathologyCategory, number> = {
      "All Services": NON_PATHOLOGY_SERVICES.length,
      "Imaging & Scans": 0,
      "Cardiac Diagnostics": 0,
      "Specialty Screenings": 0,
    };
    for (const item of NON_PATHOLOGY_SERVICES) {
      counts[item.category] += 1;
    }
    return counts;
  }, []);

  const visibleServices = useMemo(() => {
    if (selectedCategory === "All Services") return NON_PATHOLOGY_SERVICES;
    return NON_PATHOLOGY_SERVICES.filter(
      (item) => item.category === selectedCategory
    );
  }, [selectedCategory]);

  const handleBookScan = (modality?: NonPathologyModality) => {
    setBookingNotes(
      modality
        ? `Non Pathology Service Request: ${modality.title} (${modality.subtitle})\nTurnaround: ${modality.turnaround}`
        : "Non Pathology Service Appointment Enquiry"
    );
    setModalOpen(true);
  };

  return (
    <>
      <div className="pt-28 sm:pt-36">
        {/* Hero Header */}
        <section className="py-16 sm:py-24 bg-containerBg border-b border-stroke/40">
          <div className="max-w-[81rem] mx-auto px-4 sm:px-8 lg:px-12 text-center space-y-5">
            <SectionBadge>IMAGING &amp; NON-PATHOLOGY DIAGNOSTICS</SectionBadge>
            <h1 className="text-4xl sm:text-5xl lg:text-[3.25rem] font-semibold text-primary font-bricolage max-w-4xl mx-auto leading-[1.14] tracking-[-0.02em]">
              Non Pathology{" "}
              <span className="inline-block px-3 py-0.5 rounded-xl bg-gradient-to-r from-secondary via-secondary/65 to-transparent text-primary">
                Services
              </span>
            </h1>
            <p className="text-base sm:text-lg text-paragraph font-poppins max-w-2xl mx-auto leading-relaxed">
              Advanced imaging and diagnostic services delivered across certified centers in Mumbai, Navi Mumbai, and Thane with rapid specialist reporting.
            </p>
            <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => handleBookScan()}
                className="rounded-full bg-primary text-white hover:bg-secondary hover:text-primary-dark px-7 py-3 text-sm font-semibold font-poppins transition-all shadow-sm cursor-pointer"
              >
                Book Diagnostic Scan
              </button>
              <Link
                href="/available-locations"
                className="inline-flex items-center gap-2 rounded-full bg-white border border-stroke/80 hover:border-primary text-primary px-6 py-3 text-sm font-semibold font-poppins transition-all"
              >
                <MapPin className="w-4 h-4 text-accentGreen" />
                <span>View {AVAILABLE_LOCATIONS.length} Center Locations</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* All Non-Pathology Services Section */}
        <section className="py-20 sm:py-24 bg-white border-b border-stroke/40">
          <div className="max-w-[81rem] mx-auto px-4 sm:px-8 lg:px-12">
            {/* Section Title & Category Filter Pills */}
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
              <div>
                <h2 className="text-2xl sm:text-3xl lg:text-[2.35rem] font-semibold font-bricolage text-primary leading-tight">
                  Advanced Imaging &amp; Diagnostic Services
                </h2>
                <p className="mt-2 text-sm sm:text-base font-poppins text-paragraph">
                  High-precision imaging, cardiac diagnostics, and preventive screening modalities with specialist reporting.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {NON_PATHOLOGY_CATEGORIES.map((category) => {
                  const active = selectedCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      onClick={() => setSelectedCategory(category)}
                      className={`rounded-full px-4 py-2 text-xs sm:text-[13px] font-semibold font-poppins border transition-all cursor-pointer ${
                        active
                          ? "bg-primary text-secondary border-primary shadow-xs"
                          : "bg-containerBg text-paragraph border-stroke/65 hover:border-primary/45 hover:text-primary"
                      }`}
                    >
                      {category} ({categoryCounts[category]})
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Immaculate 3-Column Card Grid with Dedicated Illustrations & Icons */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
              {visibleServices.map((item, idx) => {
                const Icon = MODALITY_ICONS[item.iconKey];
                return (
                  <motion.article
                    key={item.id}
                    initial={{ opacity: 0, y: 22 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: "some" }}
                    transition={{
                      duration: 0.5,
                      ease: EASE_OUT,
                      delay: 0.04 * (idx % 3),
                    }}
                    className="group flex flex-col justify-between h-full rounded-3xl bg-white border border-stroke/70 p-5 sm:p-6 shadow-[0_4px_20px_rgba(4,67,64,0.04)] transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/45 hover:shadow-[0_16px_34px_rgba(4,67,64,0.10)]"
                  >
                    <div>
                      {/* Dedicated Illustrated Visual Stage + Floating Icon */}
                      <div className="relative h-40 w-full rounded-2xl bg-gradient-to-br from-[#edf6ef] via-[#f7fbf7] to-[#e4f2e6] border border-primary/10 overflow-hidden mb-5">
                        <NonPathologyIllustration
                          kind={item.iconKey}
                          className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-[1.04]"
                        />

                        {/* Top-Left Modality Badge */}
                        <span className="absolute top-3 left-3 rounded-full bg-white/95 backdrop-blur-sm border border-primary/15 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.07em] text-primary font-poppins shadow-xs">
                          {item.badgeText}
                        </span>

                        {/* Top-Right Dedicated Icon Pill */}
                        <div className="absolute top-3 right-3 w-9 h-9 rounded-xl bg-primary text-secondary flex items-center justify-center shadow-sm group-hover:bg-accentGreen group-hover:text-white transition-colors">
                          <Icon className="w-4 h-4" strokeWidth={2} />
                        </div>
                      </div>

                      {/* Category + Subtitle */}
                      <div className="flex items-center justify-between gap-2 mb-1.5">
                        <span className="text-[11px] font-semibold uppercase tracking-[0.07em] text-accentGreen font-poppins">
                          {item.subtitle}
                        </span>
                      </div>

                      {/* Modality Title */}
                      <h3 className="text-xl sm:text-[1.4rem] font-semibold font-bricolage text-primary leading-snug">
                        {item.title}
                      </h3>

                      {/* Concise Clinical Summary */}
                      <p className="mt-2 text-sm font-poppins text-paragraph leading-relaxed">
                        {item.description}
                      </p>
                    </div>

                    {/* Preparation + Turnaround + Schedule Action */}
                    <div className="mt-6 pt-4 border-t border-stroke/40 space-y-4">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-poppins text-paragraph">
                        <span className="inline-flex items-center gap-1.5">
                          <FileCheck2 className="w-3.5 h-3.5 text-accentGreen shrink-0" />
                          <span>{item.prep}</span>
                        </span>
                        <span className="inline-flex items-center gap-1.5 font-medium text-primary/90">
                          <Clock className="w-3.5 h-3.5 text-primary/70 shrink-0" />
                          <span>{item.turnaround}</span>
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleBookScan(item)}
                        className="w-full rounded-full bg-primary text-white hover:bg-secondary hover:text-primary-dark py-2.5 px-5 text-sm font-semibold font-poppins transition-all cursor-pointer shadow-xs"
                      >
                        Schedule {item.title}
                      </button>
                    </div>
                  </motion.article>
                );
              })}

              {/* 12th Balancing Assistance Card on 'All Services' */}
              {selectedCategory === "All Services" && (
                <motion.div
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{ duration: 0.5, ease: EASE_OUT, delay: 0.08 }}
                  className="flex flex-col justify-between h-full rounded-3xl bg-gradient-to-br from-primary via-primary to-primary-dark text-white border border-primary-light/40 p-6 sm:p-7 shadow-[0_18px_40px_rgba(4,67,64,0.18)]"
                >
                  <div className="space-y-4">
                    <div className="w-12 h-12 rounded-2xl bg-secondary/15 border border-secondary/35 text-secondary flex items-center justify-center">
                      <PhoneCall className="w-6 h-6" />
                    </div>
                    <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.08em] text-secondary font-poppins">
                      Scan Guidance &amp; Multi-Center Support
                    </span>
                    <h3 className="text-2xl font-semibold font-bricolage leading-snug">
                      Need Help Finding the Right Center?
                    </h3>
                    <p className="text-sm text-white/85 font-poppins leading-relaxed">
                      Share your doctor&apos;s prescription and our diagnostic coordinators will match you with the nearest center across Mumbai or Thane.
                    </p>
                  </div>

                  <div className="mt-8 space-y-2.5">
                    <button
                      type="button"
                      onClick={() => handleBookScan()}
                      className="w-full rounded-full bg-secondary text-primary hover:bg-white py-2.5 px-5 text-sm font-semibold font-poppins transition-colors cursor-pointer"
                    >
                      Request Scan Callback
                    </button>
                    <Link
                      href="/available-locations"
                      className="w-full inline-flex items-center justify-center gap-1.5 rounded-full border border-white/25 hover:border-secondary py-2.5 px-5 text-xs font-semibold font-poppins text-white hover:text-secondary transition-colors"
                    >
                      <span>Browse {AVAILABLE_LOCATIONS.length} Center Locations</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </motion.div>
              )}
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
