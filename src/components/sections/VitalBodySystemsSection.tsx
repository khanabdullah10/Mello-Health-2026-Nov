"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { SectionBadge } from "../ui/SectionBadge";
import { BookModal } from "../layout/BookModal";
import { BodySystemIcon } from "../icons/BodySystemIcons";
import { DiagnosticCategoryModal } from "../ui/DiagnosticCategoryModal";
import {
  VITAL_BODY_SYSTEMS_DATA,
  type BodySystemItem,
} from "@/data/vitalBodySystemsData";
import type { ConditionTestItem } from "@/data/healthConditionsData";

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

/**
 * Interactive Vital Body Systems circular icon carousel replicated from reference UI;
 * clicking any organ/system tile opens a popup modal of matching diagnostic tests with 'Book' CTAs.
 */
export function VitalBodySystemsSection() {
  const sliderRef = useRef<HTMLDivElement>(null);

  const [selectedSystemId, setSelectedSystemId] = useState<string | null>(null);
  const [bookModalOpen, setBookModalOpen] = useState(false);
  const [selectedBookingNote, setSelectedBookingNote] = useState("");
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const activeSystem = useMemo(
    () =>
      VITAL_BODY_SYSTEMS_DATA.find((s) => s.id === selectedSystemId) ?? null,
    [selectedSystemId]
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
    const step = Math.max(260, Math.round(el.clientWidth * 0.6));
    el.scrollBy({
      left: direction === "next" ? step : -step,
      behavior: "smooth",
    });
  };

  const handleBookTest = (system: BodySystemItem, test: ConditionTestItem) => {
    setSelectedBookingNote(
      `Vital Body System: ${system.label}\nTest: ${test.name} (Code: ${test.code}) — MRP ₹${test.mrp.toLocaleString("en-IN")}\nEssentials: ${test.sample} | ${test.fasting} | Reports within ${test.reportTime}`
    );
    setSelectedSystemId(null);
    setBookModalOpen(true);
  };

  return (
    <>
      <section
        id="vital-body-systems"
        style={{ overflowAnchor: "none" }}
        className="w-full py-14 sm:py-20 bg-white border-b border-stroke/40 overflow-x-hidden"
      >
        <div className="max-w-[81rem] mx-auto px-4 sm:px-8 lg:px-12">
          {/* Header Row */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.55, ease: EASE_OUT }}
            className="mb-4"
          >
            <div className="space-y-2 max-w-2xl">
              <SectionBadge>FOR YOUR</SectionBadge>
              <h2 className="text-3xl sm:text-4xl lg:text-[2.6rem] font-semibold font-bricolage text-primary leading-[1.15] tracking-[-0.02em]">
                Vital Body{" "}
                <span className="inline-block px-2.5 py-0.5 rounded-lg bg-gradient-to-r from-secondary via-secondary/65 to-transparent text-primary">
                  Systems
                </span>
              </h2>
            </div>
          </motion.div>

          {/* Horizontal Circular Organ Tiles Strip with Soft Edge Fade & Floating Chevron */}
          <div className="relative">
            <div
              ref={sliderRef}
              onScroll={updateScrollEdges}
              className="flex items-start gap-4 sm:gap-5 overflow-x-auto pt-4 pb-3 pl-1 pr-14 -mx-1 scroll-smooth"
              style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
            >
              {VITAL_BODY_SYSTEMS_DATA.map((system) => {
                const isActive = system.id === selectedSystemId;
                return (
                  <button
                    key={system.id}
                    type="button"
                    onClick={() => setSelectedSystemId(system.id)}
                    aria-haspopup="dialog"
                    aria-expanded={isActive}
                    className="group shrink-0 flex flex-col items-center text-center w-[5.5rem] sm:w-[6.25rem] cursor-pointer focus:outline-none"
                  >
                    <div
                      className={`w-20 h-20 sm:w-[5.75rem] sm:h-[5.75rem] rounded-full bg-white border flex items-center justify-center transition-all duration-300 ${
                        isActive
                          ? "border-primary ring-2 ring-secondary shadow-[0_10px_22px_rgba(4,67,64,0.14)] -translate-y-1.5"
                          : "border-stroke/65 shadow-[0_3px_12px_rgba(4,67,64,0.05)] group-hover:-translate-y-1.5 group-hover:border-primary/55 group-hover:ring-2 group-hover:ring-secondary/70 group-hover:shadow-[0_10px_20px_rgba(4,67,64,0.10)]"
                      }`}
                    >
                      <BodySystemIcon
                        kind={system.iconKey}
                        className="w-14 h-14 sm:w-[4.25rem] sm:h-[4.25rem] transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>

                    <span
                      className={`mt-2.5 text-xs sm:text-[13px] font-medium font-poppins transition-colors whitespace-nowrap ${
                        isActive
                          ? "text-primary font-semibold"
                          : "text-darkBlack group-hover:text-primary"
                      }`}
                    >
                      {system.label}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Soft Left Side-Fade Overlay + Floating Circular Arrow */}
            {canScrollLeft && (
              <div className="pointer-events-none absolute top-4 bottom-8 -left-1 w-20 sm:w-28 bg-gradient-to-r from-white from-20% via-white/80 via-60% to-transparent flex items-center justify-start pl-1 z-10">
                <button
                  type="button"
                  onClick={() => handleScrollCarousel("prev")}
                  aria-label="Scroll vital body systems left"
                  className="pointer-events-auto w-9 h-9 rounded-full bg-paragraph/75 hover:bg-primary text-white shadow-md backdrop-blur-sm flex items-center justify-center transition-all cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
              </div>
            )}

            {/* Soft Right Side-Fade Overlay + Floating Circular Arrow */}
            {canScrollRight && (
              <div className="pointer-events-none absolute top-4 bottom-8 -right-1 w-20 sm:w-28 bg-gradient-to-l from-white from-20% via-white/80 via-60% to-transparent flex items-center justify-end pr-1 z-10">
                <button
                  type="button"
                  onClick={() => handleScrollCarousel("next")}
                  aria-label="Scroll vital body systems right"
                  className="pointer-events-auto w-9 h-9 rounded-full bg-paragraph/75 hover:bg-primary text-white shadow-md backdrop-blur-sm flex items-center justify-center transition-all cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      <DiagnosticCategoryModal
        isOpen={Boolean(activeSystem)}
        onClose={() => setSelectedSystemId(null)}
        title={activeSystem?.label ?? ""}
        subtitle={activeSystem?.tagline ?? ""}
        customThumbnail={
          activeSystem ? (
            <BodySystemIcon
              kind={activeSystem.iconKey}
              className="w-9 h-9 sm:w-10 sm:h-10"
            />
          ) : undefined
        }
        tests={activeSystem?.tests ?? []}
        pauseEscapeClose={bookModalOpen}
        onBookTest={(test) => {
          if (activeSystem) handleBookTest(activeSystem, test);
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
