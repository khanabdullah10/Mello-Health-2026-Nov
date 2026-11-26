"use client";

import React from "react";
import Image from "next/image";
import { Clock, FileText, FlaskConical, X } from "lucide-react";
import { useModalBehavior } from "@/hooks/useModalBehavior";
import type { ConditionTestItem } from "@/data/healthConditionsData";

interface DiagnosticCategoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  subtitle: string;
  thumbnailSrc?: string;
  thumbnailAlt?: string;
  customThumbnail?: React.ReactNode;
  tests: ConditionTestItem[];
  onBookTest: (test: ConditionTestItem) => void;
  pauseEscapeClose?: boolean;
}

/**
 * High-performance centered popup dialog rendering matching diagnostic tests with
 * Test Code, Sample & Prep, Turnaround time, MRP Price, and a 'Book' button.
 */
export function DiagnosticCategoryModal({
  isOpen,
  onClose,
  title,
  subtitle,
  thumbnailSrc,
  thumbnailAlt,
  customThumbnail,
  tests,
  onBookTest,
  pauseEscapeClose = false,
}: DiagnosticCategoryModalProps) {
  useModalBehavior(isOpen, onClose, pauseEscapeClose);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="category-modal-title"
      className="fixed inset-0 z-[90] flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
    >
      {/* Fast GPU Scrim Overlay */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-[#021e1c]/65 animate-modal-scrim"
      />

      {/* Centered Modal Window */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative z-10 w-full max-w-5xl max-h-[88vh] flex flex-col rounded-3xl bg-white border border-stroke/70 shadow-2xl overflow-hidden animate-modal-panel"
      >
        {/* Modal Header */}
        <div className="px-5 py-4 sm:px-8 sm:py-6 bg-containerBg border-b border-stroke/50 flex items-center justify-between gap-4 shrink-0">
          <div className="flex items-center gap-3.5 sm:gap-4 min-w-0">
            {thumbnailSrc ? (
              <div className="relative w-12 h-12 sm:w-14 sm:h-14 rounded-2xl overflow-hidden border border-stroke/60 bg-white shrink-0">
                <Image
                  src={thumbnailSrc}
                  alt={thumbnailAlt || title}
                  fill
                  sizes="56px"
                  className="object-cover"
                />
              </div>
            ) : customThumbnail ? (
              <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full border border-stroke/70 bg-white flex items-center justify-center shrink-0">
                {customThumbnail}
              </div>
            ) : null}

            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2.5">
                <h3
                  id="category-modal-title"
                  className="text-xl sm:text-2xl font-semibold font-bricolage text-primary leading-tight"
                >
                  {title}
                </h3>
                <span className="rounded-full bg-[#edf6ef] border border-primary/15 px-3 py-0.5 text-[11px] font-semibold font-poppins text-accentGreen">
                  Showing {tests.length} results
                </span>
              </div>
              <p className="mt-1 text-xs sm:text-sm font-poppins text-paragraph truncate">
                {subtitle}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={`Close ${title} tests popup`}
            className="w-9 h-9 rounded-full bg-white border border-stroke/80 text-primary hover:bg-primary hover:text-white flex items-center justify-center transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable Test Cards Body */}
        <div className="p-5 sm:p-8 overflow-y-auto overscroll-contain flex-1 bg-containerBg/40">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {tests.map((test) => (
              <div
                key={`${title}-${test.code}`}
                className="group flex flex-col justify-between h-full rounded-2xl bg-white border border-stroke/65 p-5 shadow-[0_3px_14px_rgba(4,67,64,0.04)] transition-[transform,border-color,box-shadow] duration-150 hover:-translate-y-0.5 hover:border-primary/45 hover:shadow-[0_10px_24px_rgba(4,67,64,0.09)]"
              >
                <div>
                  {/* Test Name + Code */}
                  <div className="flex items-start justify-between gap-2.5 mb-3.5">
                    <h4
                      title={test.name}
                      className="text-base sm:text-[1.03rem] font-semibold font-bricolage text-primary leading-snug line-clamp-2 min-h-[2.7rem]"
                    >
                      {test.name}
                    </h4>
                    <span className="shrink-0 rounded-full bg-primary text-secondary px-2.5 py-0.5 text-[10px] font-mono font-semibold tracking-wide">
                      {test.code}
                    </span>
                  </div>

                  {/* 2-Column Essentials */}
                  <div className="grid grid-cols-2 gap-3 text-xs font-poppins text-paragraph mb-4">
                    <div className="flex items-start gap-1.5">
                      <FlaskConical className="w-3.5 h-3.5 text-accentGreen shrink-0 mt-0.5" />
                      <div className="min-w-0">
                        <span className="block text-[10px] font-semibold uppercase tracking-[0.06em] text-paragraph/70">
                          SAMPLE &amp; PREP
                        </span>
                        <span className="block font-medium text-primary truncate">
                          {test.sample}
                        </span>
                        <span className="block text-[11px] text-paragraph/80 truncate">
                          {test.fasting}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-start gap-1.5">
                      <FileText className="w-3.5 h-3.5 text-primary/75 shrink-0 mt-0.5" />
                      <div className="min-w-0">
                        <span className="block text-[10px] font-semibold uppercase tracking-[0.06em] text-paragraph/70">
                          REPORTS WITHIN
                        </span>
                        <span className="inline-flex items-center gap-1 font-medium text-primary">
                          <Clock className="w-3 h-3 text-accentGreen shrink-0" />
                          {test.reportTime}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Bottom Bar: MRP Price + Book CTA */}
                <div className="rounded-xl bg-containerBg/75 border border-stroke/50 px-3.5 py-2.5 flex items-center justify-between gap-3">
                  <div>
                    <span className="block text-[10px] font-semibold uppercase tracking-[0.08em] text-paragraph/70 font-poppins">
                      MRP PRICE
                    </span>
                    <div className="text-xl font-bold font-bricolage text-primary leading-tight">
                      &#8377;{test.mrp.toLocaleString("en-IN")}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => onBookTest(test)}
                    className="rounded-full bg-primary text-white hover:bg-secondary hover:text-primary-dark px-5 py-2 text-xs sm:text-sm font-semibold font-poppins transition-colors duration-150 shadow-xs shrink-0 cursor-pointer"
                  >
                    Book
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
