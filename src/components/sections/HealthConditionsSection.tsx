"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { SectionBadge } from "../ui/SectionBadge";
import { BookModal } from "../layout/BookModal";
import { DiagnosticCategoryModal } from "../ui/DiagnosticCategoryModal";
import {
  HEALTH_CONDITIONS_DATA,
  type ConditionTestItem,
  type HealthConditionItem,
} from "@/data/healthConditionsData";

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

/**
 * Interactive Health Conditions carousel showcasing condition cards sourced from
 * mellohealth.in; selecting any card opens a centered popup modal with matching tests and Book CTAs.
 */
export function HealthConditionsSection() {
  const sliderRef = useRef<HTMLDivElement>(null);

  const [selectedConditionId, setSelectedConditionId] = useState<string | null>(
    null
  );
  const [bookModalOpen, setBookModalOpen] = useState(false);
  const [selectedBookingNote, setSelectedBookingNote] = useState("");
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const activeCondition = useMemo(
    () =>
      HEALTH_CONDITIONS_DATA.find((c) => c.id === selectedConditionId) ?? null,
    [selectedConditionId]
  );

  const updateScrollEdges = () => {
    const el = sliderRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 8);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 8);
  };

  useEffect(() => {
    updateScrollEdges();
    window.addEventListener("resize", updateScrollEdges);
    return () => window.removeEventListener("resize", updateScrollEdges);
  }, []);

  const handleScrollCarousel = (direction: "prev" | "next") => {
    const el = sliderRef.current;
    if (!el) return;
    const step = Math.max(280, Math.round(el.clientWidth * 0.65));
    el.scrollBy({
      left: direction === "next" ? step : -step,
      behavior: "smooth",
    });
  };

  const handleBookTest = (
    condition: HealthConditionItem,
    test: ConditionTestItem
  ) => {
    setSelectedBookingNote(
      `Health Condition: ${condition.title}\nTest: ${test.name} (Code: ${test.code}) — MRP ₹${test.mrp.toLocaleString("en-IN")}\nEssentials: ${test.sample} | ${test.fasting} | Reports within ${test.reportTime}`
    );
    setSelectedConditionId(null);
    setBookModalOpen(true);
  };

  return (
    <>
      <section
        id="health-conditions"
        style={{ overflowAnchor: "none" }}
        className="w-full py-16 sm:py-20 bg-containerBg border-b border-stroke/40 overflow-x-hidden"
      >
        <div className="max-w-[81rem] mx-auto px-4 sm:px-8 lg:px-12">
          {/* Header Row with Previously Placed Slider Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.6, ease: EASE_OUT }}
            className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 mb-5"
          >
            <div className="space-y-2.5 max-w-2xl">
              <SectionBadge>FOR YOUR</SectionBadge>
              <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold font-bricolage text-primary leading-[1.15] tracking-[-0.02em]">
                Health{" "}
                <span className="inline-block px-2.5 py-0.5 rounded-lg bg-gradient-to-r from-secondary via-secondary/65 to-transparent text-primary">
                  Conditions
                </span>
              </h2>
              <p className="text-sm sm:text-base font-poppins text-paragraph">
                Select any health focus below to open tailored diagnostic tests and book instantly.
              </p>
            </div>

            <div className="flex items-center gap-2.5 self-start sm:self-auto shrink-0">
              <button
                type="button"
                onClick={() => handleScrollCarousel("prev")}
                aria-label="Scroll health conditions left"
                className="w-10 h-10 rounded-full bg-white border border-stroke/80 text-primary hover:bg-primary hover:text-secondary hover:border-primary flex items-center justify-center shadow-xs transition-all cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => handleScrollCarousel("next")}
                aria-label="Scroll health conditions right"
                className="w-10 h-10 rounded-full bg-white border border-stroke/80 text-primary hover:bg-primary hover:text-secondary hover:border-primary flex items-center justify-center shadow-xs transition-all cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </motion.div>

          {/* Horizontal Framed Condition Carousel with Soft Side-Fade Edge Effects */}
          <div className="relative">
            <div
              ref={sliderRef}
              onScroll={updateScrollEdges}
              className="flex items-stretch gap-4 sm:gap-5 overflow-x-auto pt-4 pb-5 pl-2 pr-14 -mx-2 snap-x snap-mandatory scroll-smooth"
              style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
            >
              {HEALTH_CONDITIONS_DATA.map((condition) => {
                const isActive = condition.id === selectedConditionId;
                return (
                  <button
                    key={condition.id}
                    type="button"
                    onClick={() => setSelectedConditionId(condition.id)}
                    aria-haspopup="dialog"
                    aria-expanded={isActive}
                    className={`group snap-start shrink-0 w-[13.75rem] sm:w-[15.25rem] text-left rounded-3xl p-2.5 bg-white border transition-all duration-300 cursor-pointer flex flex-col justify-between ${
                      isActive
                        ? "border-primary ring-2 ring-secondary shadow-[0_12px_28px_rgba(4,67,64,0.14)] -translate-y-1.5"
                        : "border-stroke/65 shadow-[0_4px_14px_rgba(4,67,64,0.05)] hover:-translate-y-1.5 hover:border-primary/60 hover:ring-2 hover:ring-secondary/70 hover:shadow-[0_12px_24px_rgba(4,67,64,0.10)]"
                    }`}
                  >
                    <div className="relative w-full aspect-square rounded-2xl overflow-hidden bg-containerBg">
                      <Image
                        src={condition.image}
                        alt={condition.alt}
                        fill
                        sizes="(max-width: 640px) 220px, 244px"
                        className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </div>

                    <div className="mt-2.5 px-1.5 py-1 flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold font-poppins text-primary">
                        {condition.tests.length} Tests
                      </span>
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold font-poppins transition-colors ${
                          isActive
                            ? "bg-primary text-secondary"
                            : "bg-[#edf6ef] text-accentGreen group-hover:bg-primary group-hover:text-secondary"
                        }`}
                      >
                        {isActive ? "Selected" : "View"}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            {canScrollLeft && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 -left-2 w-20 sm:w-28 bg-gradient-to-r from-containerBg from-15% via-containerBg/75 via-55% to-transparent z-10"
              />
            )}

            {canScrollRight && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 -right-2 w-20 sm:w-28 bg-gradient-to-l from-containerBg from-15% via-containerBg/75 via-55% to-transparent z-10"
              />
            )}
          </div>
        </div>
      </section>

      <DiagnosticCategoryModal
        isOpen={Boolean(activeCondition)}
        onClose={() => setSelectedConditionId(null)}
        title={activeCondition?.title ?? ""}
        subtitle={activeCondition?.tagline ?? ""}
        thumbnailSrc={activeCondition?.image}
        thumbnailAlt={activeCondition?.alt}
        tests={activeCondition?.tests ?? []}
        pauseEscapeClose={bookModalOpen}
        onBookTest={(test) => {
          if (activeCondition) handleBookTest(activeCondition, test);
        }}
      />

      <BookModal
        isOpen={bookModalOpen}
        onClose={() => setBookModalOpen(false)}
        defaultNotes={selectedBookingNote}
      />
    </>
  );
}
