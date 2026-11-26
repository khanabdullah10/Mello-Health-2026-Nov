"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, Info, Sparkles, X } from "lucide-react";
import { SectionBadge } from "../ui/SectionBadge";
import { BookModal } from "../layout/BookModal";
import { useModalBehavior } from "@/hooks/useModalBehavior";
import {
  PANEL_PACKAGES_DATA,
  type DiagnosticPanelPackage,
} from "@/data/panelPackagesData";

/**
 * Specialized Diagnostic Panels section (using panel images 1.png–10.png);
 * clicking any card opens a centered popup modal with clinical significance, PDF MRP/Offer prices, and Book CTA.
 */
export function TeamSection() {
  const [selectedPanel, setSelectedPanel] =
    useState<DiagnosticPanelPackage | null>(null);
  const [bookModalOpen, setBookModalOpen] = useState(false);
  const [bookingNote, setBookingNote] = useState("");

  useModalBehavior(
    Boolean(selectedPanel),
    () => setSelectedPanel(null),
    bookModalOpen
  );

  const handleBookPanel = (panel: DiagnosticPanelPackage) => {
    setBookingNote(
      `Diagnostic Panel Package: ${panel.title} (${panel.badge})\nSpecial Offer Price: ₹${panel.offerPrice.toLocaleString("en-IN")} (MRP ₹${panel.mrp.toLocaleString("en-IN")})`
    );
    setSelectedPanel(null);
    setBookModalOpen(true);
  };

  return (
    <>
      <section
        id="diagnostic-panels"
        className="section home-team-section py-20 sm:py-28 bg-cover bg-center relative overflow-hidden"
        style={{ backgroundImage: "url('/images/team-bg.webp')" }}
      >
        <div className="home-team-section-wrapper max-w-[81rem] mx-auto px-4 sm:px-8 lg:px-12 text-center space-y-4 mb-14">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-4"
          >
            <SectionBadge>SPECIALIZED DIAGNOSTIC PANELS</SectionBadge>
            <h2 className="text-3xl sm:text-4xl lg:text-[3rem] font-medium leading-[1.2] text-primary font-bricolage">
              Focused Health Panels You Can Trust
            </h2>
            <p className="text-base sm:text-lg text-paragraph font-poppins max-w-2xl mx-auto">
              Click any diagnostic panel below to view included biomarkers, clinical significance, and special package pricing.
            </p>
          </motion.div>
        </div>

        {/* Continuous Poster Carousel Replacing Former Doctor Cards */}
        <div className="home-team-marquee-wrapper relative py-4 overflow-hidden">
          <div className="home-team-marquee-row animate-infinite-marquee flex items-stretch gap-6 px-4">
            {[...PANEL_PACKAGES_DATA, ...PANEL_PACKAGES_DATA].map(
              (panel, index) => (
                <button
                  key={`${panel.id}-${index}`}
                  type="button"
                  onClick={() => setSelectedPanel(panel)}
                  aria-haspopup="dialog"
                  className="group w-[19.5rem] sm:w-[21rem] shrink-0 text-left bg-white rounded-3xl p-2.5 border border-stroke/70 shadow-sm hover:shadow-xl hover:-translate-y-1.5 hover:border-primary/50 transition-[transform,box-shadow,border-color] duration-200 flex flex-col cursor-pointer focus:outline-none"
                >
                  {/* Crisp 1:1 Square Poster Image (1.png - 10.png) */}
                  <div className="relative aspect-square w-full rounded-2xl overflow-hidden bg-containerBg">
                    <Image
                      src={panel.imageSrc}
                      alt={panel.title}
                      fill
                      sizes="(max-width: 640px) 312px, 336px"
                      className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </div>

                  {/* Compact Info Bar with PDF Pricing Only */}
                  <div className="mt-3 px-2 pb-1 flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <h3 className="text-base sm:text-lg font-semibold text-primary font-bricolage truncate">
                        {panel.title}
                      </h3>
                      <div className="mt-0.5 flex items-center gap-2 text-xs font-poppins">
                        <span className="font-bold text-primary text-sm">
                          &#8377;{panel.offerPrice.toLocaleString("en-IN")}
                        </span>
                        <span className="line-through text-paragraph/60">
                          &#8377;{panel.mrp.toLocaleString("en-IN")}
                        </span>
                        <span className="text-[11px] font-medium text-accentGreen truncate">
                          &bull; {panel.badge}
                        </span>
                      </div>
                    </div>

                    <span className="w-9 h-9 rounded-full bg-[#edf6ef] border border-primary/15 text-primary group-hover:bg-primary group-hover:text-secondary flex items-center justify-center shrink-0 transition-colors">
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </div>
                </button>
              )
            )}
          </div>
        </div>
      </section>

      {/* Fast GPU-Composited PDF Significance & Pricing Popup Window */}
      {selectedPanel && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="panel-modal-title"
          className="fixed inset-0 z-[90] flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
        >
          <div
            onClick={() => setSelectedPanel(null)}
            className="fixed inset-0 bg-[#021e1c]/65 animate-modal-scrim"
          />

          <div
            onClick={(e) => e.stopPropagation()}
            className="relative z-10 w-full max-w-4xl max-h-[88vh] flex flex-col rounded-3xl bg-white border border-stroke/70 shadow-2xl overflow-hidden animate-modal-panel"
          >
            {/* Modal Header */}
            <div className="px-5 py-4 sm:px-8 sm:py-6 bg-containerBg border-b border-stroke/50 flex items-center justify-between gap-4 shrink-0">
              <div className="flex items-center gap-4 min-w-0">
                <div className="relative w-14 h-14 sm:w-16 sm:h-16 rounded-2xl overflow-hidden border border-stroke/70 bg-white shrink-0">
                  <Image
                    src={selectedPanel.imageSrc}
                    alt={selectedPanel.title}
                    fill
                    sizes="64px"
                    className="object-cover"
                  />
                </div>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3
                      id="panel-modal-title"
                      className="text-xl sm:text-2xl font-semibold font-bricolage text-primary leading-tight"
                    >
                      {selectedPanel.title}
                    </h3>
                    <span className="rounded-full bg-[#edf6ef] border border-primary/15 px-3 py-0.5 text-[11px] font-semibold font-poppins text-accentGreen">
                      {selectedPanel.badge}
                    </span>
                  </div>
                  <p className="mt-1 text-xs sm:text-sm font-poppins text-paragraph line-clamp-2">
                    {selectedPanel.summary}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setSelectedPanel(null)}
                aria-label="Close panel details popup"
                className="w-9 h-9 rounded-full bg-white border border-stroke/80 text-primary hover:bg-primary hover:text-white flex items-center justify-center transition-colors shrink-0 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Scrollable Clinical Significance List */}
            <div className="p-5 sm:p-8 overflow-y-auto overscroll-contain flex-1 space-y-5 bg-white">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.08em] text-primary/80 font-poppins">
                <Sparkles className="w-4 h-4 text-accentGreen" />
                <span>Tests Included &amp; Clinical Significance</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                {selectedPanel.tests.map((item) => (
                  <div
                    key={item.test}
                    className="rounded-2xl bg-containerBg/75 border border-stroke/55 p-4 space-y-1.5"
                  >
                    <div className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-accentGreen shrink-0 mt-0.5" />
                      <h4 className="text-sm sm:text-[15px] font-semibold font-bricolage text-primary leading-snug">
                        {item.test}
                      </h4>
                    </div>
                    <p className="pl-6 text-xs sm:text-[13px] font-poppins text-paragraph leading-relaxed">
                      {item.significance}
                    </p>
                  </div>
                ))}
              </div>

              {/* Clinical Advisory Box */}
              <div className="rounded-2xl bg-[#edf6ef] border border-primary/15 p-4 flex items-start gap-3">
                <Info className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                <p className="text-xs font-poppins text-primary/90 leading-relaxed">
                  {selectedPanel.clinicalNote}
                </p>
              </div>
            </div>

            {/* Modal Footer: PDF MRP, Special Offer Price & Book CTA */}
            <div className="px-5 py-4 sm:px-8 sm:py-5 bg-containerBg border-t border-stroke/50 flex flex-wrap items-center justify-between gap-4 shrink-0">
              <div className="flex items-center gap-4">
                <div>
                  <span className="block text-[10px] font-semibold uppercase tracking-[0.08em] text-paragraph/70 font-poppins">
                    MRP
                  </span>
                  <span className="text-sm sm:text-base font-poppins text-paragraph/70 line-through">
                    &#8377;{selectedPanel.mrp.toLocaleString("en-IN")}
                  </span>
                </div>
                <div className="h-8 w-[1px] bg-stroke/60" />
                <div>
                  <span className="block text-[10px] font-semibold uppercase tracking-[0.08em] text-accentGreen font-poppins">
                    SPECIAL OFFER PRICE
                  </span>
                  <div className="text-2xl sm:text-[1.65rem] font-bold font-bricolage text-primary leading-none">
                    &#8377;{selectedPanel.offerPrice.toLocaleString("en-IN")}
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => handleBookPanel(selectedPanel)}
                className="rounded-full bg-primary text-white hover:bg-secondary hover:text-primary-dark px-7 py-3 text-sm font-semibold font-poppins transition-colors duration-150 shadow-sm shrink-0 cursor-pointer"
              >
                Book {selectedPanel.title}
              </button>
            </div>
          </div>
        </div>
      )}

      <BookModal
        isOpen={bookModalOpen}
        onClose={() => setBookModalOpen(false)}
        defaultNotes={bookingNote}
      />
    </>
  );
}
