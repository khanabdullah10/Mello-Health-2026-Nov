"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  ShieldCheck,
  X,
} from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/Icons";
import { useModalBehavior } from "@/hooks/useModalBehavior";

interface WhatsappProofItem {
  id: string;
  imageSrc: string;
  patientName: string;
  highlightTag: string;
  quote: string;
  detailNote: string;
  featured?: boolean;
}

const WHATSAPP_PROOF_CHATS: WhatsappProofItem[] = [
  {
    id: "pooja-family-reports",
    imageSrc: "/images/reviews/wa-6.jpg",
    patientName: "Pooja Balotiya & Family",
    highlightTag: "Early & Fast PDF Reports",
    quote:
      "Thank you dear sir/ma'am for sharing all three family lab reports early and fast directly on WhatsApp.",
    detailNote:
      "Three complete family diagnostic report PDFs shared swiftly on WhatsApp with clear turnarounds.",
    featured: true,
  },
  {
    id: "veronica-collector-praise",
    imageSrc: "/images/reviews/wa-4.jpg",
    patientName: "Veronica Roy Kallingal",
    highlightTag: "Friendly Home Collection",
    quote:
      "So far we are quite impressed with your service and special thanks to the sample collector.",
    detailNote: "Verified home visit appreciation & instant digital payment.",
  },
  {
    id: "vikas-prompt-reply",
    imageSrc: "/images/reviews/wa-1.jpg",
    patientName: "Vikas Baban Dhawle",
    highlightTag: "Fast Response & Scheduling",
    quote:
      "Aap ka service or reply jaldi aata he, aacha he — timely callback & next-evening report confirmation.",
    detailNote: "Quick coordinator support & reliable report commitment.",
  },
  {
    id: "gerson-kind-phlebo",
    imageSrc: "/images/reviews/wa-3.jpg",
    patientName: "Gerson Seregn",
    highlightTag: "Polite Home Phlebotomist",
    quote: "Good morning, yes she was very friendly and kind, thanks a lot.",
    detailNote: "Morning home sample collection appreciated by patient.",
  },
  {
    id: "trupal-same-day",
    imageSrc: "/images/reviews/wa-5.jpg",
    patientName: "Trupal Kava",
    highlightTag: "Same-Day Evening Reports",
    quote: "Btw I liked your service.. Good!",
    detailNote: "Smooth payment workflow with same-day report timeline.",
  },
  {
    id: "akki-prompt-action",
    imageSrc: "/images/reviews/wa-7.jpg",
    patientName: "Akki D",
    highlightTag: "On-Time Morning Visit",
    quote:
      "Thanks for the prompt action... sample collection done well. Thank you so much for your consideration.",
    detailNote: "7:28 AM phlebotomist arrival confirmed and completed smoothly.",
  },
  {
    id: "bhukya-transparent-pricing",
    imageSrc: "/images/reviews/wa-2.jpg",
    patientName: "Bhukya Vijendar",
    highlightTag: "Clear Test Breakdown",
    quote:
      "Transparent panel checkup quote covering CRP, ESR, SGOT & Creatinine before confirming booking.",
    detailNote: "Upfront test inclusions & pricing shared prior to sample pickup.",
  },
];

interface WhatsappReviewsGalleryProps {
  onBookClick: (defaultNotes?: string) => void;
}

/**
 * High-trust gallery presenting real, unedited patient WhatsApp conversations inside
 * sleek dark-mode mobile bezels with an interactive full-resolution lightbox viewer.
 */
export function WhatsappReviewsGallery({
  onBookClick,
}: WhatsappReviewsGalleryProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const featuredItem = WHATSAPP_PROOF_CHATS[0];
  const gridItems = WHATSAPP_PROOF_CHATS.slice(1);
  const activeItem =
    activeIndex !== null ? WHATSAPP_PROOF_CHATS[activeIndex] : null;

  useModalBehavior(activeIndex !== null, () => setActiveIndex(null));

  useEffect(() => {
    if (activeIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") {
        setActiveIndex((prev) =>
          prev === null ? 0 : (prev + 1) % WHATSAPP_PROOF_CHATS.length
        );
      } else if (e.key === "ArrowLeft") {
        setActiveIndex((prev) =>
          prev === null
            ? 0
            : (prev - 1 + WHATSAPP_PROOF_CHATS.length) %
              WHATSAPP_PROOF_CHATS.length
        );
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [activeIndex]);

  return (
    <>
      <section className="py-16 sm:py-24 bg-white border-b border-stroke/40">
        <div className="max-w-[81rem] mx-auto px-4 sm:px-8 lg:px-12 space-y-12">
          {/* Section Heading */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#e9f8ee] border border-[#25D366]/30 px-3.5 py-1.5 text-xs font-semibold font-poppins text-primary">
                <WhatsAppIcon className="w-3.5 h-3.5 text-[#17a94e]" />
                <span>UNEDITED WHATSAPP CONVERSATIONS</span>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold font-bricolage text-primary leading-[1.16] tracking-[-0.02em]">
                Real Patients.{" "}
                <span className="inline-block px-2.5 py-0.5 rounded-xl bg-gradient-to-r from-secondary via-secondary/65 to-transparent text-primary">
                  Verified Trust.
                </span>
              </h2>
              <p className="text-sm sm:text-base font-poppins text-paragraph leading-relaxed">
                Genuine WhatsApp screenshots from patients across Mumbai, Navi Mumbai, and Thane highlighting our punctual home phlebotomy, transparent pricing, and fast digital reports. Tap any chat to view full size.
              </p>
            </div>

            <div className="inline-flex items-center gap-2.5 self-start lg:self-auto rounded-2xl bg-containerBg border border-stroke/65 px-4 py-3 text-xs font-poppins text-primary">
              <ShieldCheck className="w-5 h-5 text-accentGreen shrink-0" />
              <div>
                <span className="font-semibold block">100% Authentic Chats</span>
                <span className="text-paragraph/80">
                  Real report &amp; home-visit updates
                </span>
              </div>
            </div>
          </div>

          {/* 1. Featured Hero Spotlight Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.55 }}
            className="rounded-[2rem] bg-gradient-to-br from-[#022927] via-primary to-[#07524e] p-6 sm:p-10 text-white shadow-[0_22px_50px_rgba(4,67,64,0.2)] overflow-hidden relative"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center relative z-10">
              {/* Spotlight Phone Preview */}
              <div className="lg:col-span-5 flex justify-center">
                <button
                  type="button"
                  onClick={() => setActiveIndex(0)}
                  aria-label={`Zoom WhatsApp conversation with ${featuredItem.patientName}`}
                  className="group relative w-full max-w-[16.5rem] rounded-[2rem] border-[4px] border-white/20 bg-[#0b141a] p-2 shadow-2xl transition-transform duration-300 hover:-translate-y-1.5 cursor-pointer focus:outline-none"
                >
                  <div className="mx-auto mb-1.5 h-1.5 w-14 rounded-full bg-white/15" />
                  <div className="relative aspect-[9/19] w-full rounded-[1.4rem] overflow-hidden bg-[#0b141a]">
                    <Image
                      src={featuredItem.imageSrc}
                      alt={`Verified WhatsApp review from ${featuredItem.patientName}`}
                      fill
                      sizes="264px"
                      className="object-contain"
                    />
                    <span className="absolute bottom-3 left-1/2 -translate-x-1/2 inline-flex items-center gap-1.5 rounded-full bg-black/75 backdrop-blur-sm border border-white/15 px-3 py-1 text-[11px] font-medium font-poppins text-white opacity-90 group-hover:bg-primary group-hover:border-secondary transition-colors whitespace-nowrap">
                      <Maximize2 className="w-3 h-3 text-secondary" />
                      View Full Chat
                    </span>
                  </div>
                </button>
              </div>

              {/* Spotlight Editorial Narrative */}
              <div className="lg:col-span-7 space-y-5">
                <div className="inline-flex items-center gap-2 rounded-full bg-secondary/15 border border-secondary/35 px-3.5 py-1 text-xs font-semibold font-poppins text-secondary">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>{featuredItem.highlightTag}</span>
                </div>

                <h3 className="text-2xl sm:text-3xl lg:text-[2.15rem] font-medium font-bricolage text-white leading-snug">
                  &ldquo;{featuredItem.quote}&rdquo;
                </h3>

                <p className="text-sm sm:text-base font-poppins text-white/80 leading-relaxed max-w-xl">
                  {featuredItem.detailNote} Families routinely receive verified NABL PDF reports directly via WhatsApp within hours, followed by instant clinician guidance whenever needed.
                </p>

                <div className="pt-2 flex flex-wrap items-center gap-4">
                  <div className="pr-4 border-r border-white/15">
                    <p className="text-base font-semibold font-bricolage text-white">
                      {featuredItem.patientName}
                    </p>
                    <p className="text-xs font-poppins text-secondary">
                      Verified Family Diagnostic Booking
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setActiveIndex(0)}
                    className="inline-flex items-center gap-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 px-4 py-2 text-xs font-semibold font-poppins text-white transition-colors cursor-pointer"
                  >
                    <Maximize2 className="w-3.5 h-3.5 text-secondary" />
                    <span>Inspect Screenshot</span>
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      onBookClick("Family Home Sample Collection & Rapid Reports")
                    }
                    className="inline-flex items-center gap-2 rounded-full bg-secondary hover:bg-secondary-hover text-primary px-5 py-2 text-xs sm:text-sm font-semibold font-poppins transition-colors cursor-pointer"
                  >
                    Book Home Visit
                  </button>
                </div>
              </div>
            </div>
          </motion.div>

          {/* 2. Symmetrical 3x2 Showcase Grid of Remaining 6 Real WhatsApp Chats */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {gridItems.map((item, idx) => {
              const globalIdx = idx + 1;
              return (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{ duration: 0.5, delay: 0.05 * (idx % 3) }}
                  className="group flex flex-col rounded-3xl bg-containerBg border border-stroke/65 p-5 shadow-[0_6px_22px_rgba(4,67,64,0.05)] hover:shadow-[0_18px_38px_rgba(4,67,64,0.12)] hover:border-primary/35 transition-all duration-300"
                >
                  {/* Dark WhatsApp Mobile Frame Container */}
                  <button
                    type="button"
                    onClick={() => setActiveIndex(globalIdx)}
                    aria-label={`Open full WhatsApp chat screenshot from ${item.patientName}`}
                    className="relative w-full mx-auto max-w-[15.5rem] rounded-[1.75rem] border-[4px] border-primary/85 bg-[#0b141a] p-1.5 shadow-lg overflow-hidden cursor-pointer focus:outline-none"
                  >
                    <div className="mx-auto mb-1 h-1 w-12 rounded-full bg-white/15" />
                    <div className="relative aspect-[9/19] w-full rounded-[1.25rem] overflow-hidden bg-[#0b141a]">
                      <Image
                        src={item.imageSrc}
                        alt={`Verified WhatsApp conversation with ${item.patientName}`}
                        fill
                        sizes="(max-width: 640px) 248px, 248px"
                        className="object-contain transition-transform duration-300 group-hover:scale-[1.015]"
                      />
                      <span className="absolute bottom-2.5 left-1/2 -translate-x-1/2 inline-flex items-center gap-1.5 rounded-full bg-black/75 backdrop-blur-sm border border-white/15 px-3 py-1 text-[11px] font-medium font-poppins text-white group-hover:bg-primary group-hover:border-secondary transition-colors whitespace-nowrap">
                        <Maximize2 className="w-3 h-3 text-secondary" />
                        Tap to Enlarge
                      </span>
                    </div>
                  </button>

                  {/* Caption & Verified Summary */}
                  <div className="mt-5 pt-4 border-t border-stroke/45 flex-1 flex flex-col justify-between space-y-2.5 text-center sm:text-left">
                    <div>
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-white border border-stroke/60 px-2.5 py-0.5 text-[11px] font-semibold font-poppins text-accentGreen mb-2">
                        <WhatsAppIcon className="w-3 h-3 text-[#17a94e]" />
                        {item.highlightTag}
                      </span>
                      <p className="text-sm font-medium font-bricolage text-primary leading-snug">
                        &ldquo;{item.quote}&rdquo;
                      </p>
                      <p className="mt-1.5 text-xs font-poppins text-paragraph/85 leading-relaxed">
                        {item.detailNote}
                      </p>
                    </div>

                    <div className="pt-2 flex items-center justify-between gap-2 text-xs font-poppins">
                      <span className="font-semibold text-darkBlack truncate">
                        {item.patientName}
                      </span>
                      <span className="inline-flex items-center gap-1 text-accentGreen font-medium shrink-0">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Verified Chat
                      </span>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Full-Resolution Interactive Screenshot Lightbox */}
      {activeItem && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Verified WhatsApp review from ${activeItem.patientName}`}
          className="fixed inset-0 z-[95] flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
        >
          <div
            onClick={() => setActiveIndex(null)}
            className="fixed inset-0 bg-[#021e1c]/80 animate-modal-scrim"
          />

          <div
            onClick={(e) => e.stopPropagation()}
            className="relative z-10 w-full max-w-4xl max-h-[92vh] rounded-3xl bg-white border border-stroke/70 shadow-2xl overflow-hidden flex flex-col md:flex-row animate-modal-panel"
          >
            {/* Left Full Screenshot Frame */}
            <div className="relative md:w-[52%] bg-[#0b141a] flex items-center justify-center p-4 sm:p-6 min-h-[380px] sm:min-h-[480px]">
              <button
                type="button"
                onClick={() =>
                  setActiveIndex(
                    (activeIndex - 1 + WHATSAPP_PROOF_CHATS.length) %
                      WHATSAPP_PROOF_CHATS.length
                  )
                }
                aria-label="Previous WhatsApp screenshot"
                className="absolute left-3 top-1/2 -translate-y-1/2 z-10 w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <div className="relative w-full max-w-[17rem] aspect-[9/19.5] rounded-2xl overflow-hidden shadow-2xl">
                <Image
                  src={activeItem.imageSrc}
                  alt={`Full WhatsApp chat with ${activeItem.patientName}`}
                  fill
                  sizes="320px"
                  className="object-contain"
                  priority
                />
              </div>

              <button
                type="button"
                onClick={() =>
                  setActiveIndex(
                    (activeIndex + 1) % WHATSAPP_PROOF_CHATS.length
                  )
                }
                aria-label="Next WhatsApp screenshot"
                className="absolute right-3 top-1/2 -translate-y-1/2 z-10 w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            {/* Right Story Panel */}
            <div className="md:w-[48%] p-6 sm:p-8 flex flex-col justify-between gap-6 overflow-y-auto">
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-3">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#e9f8ee] border border-[#25D366]/30 px-3 py-1 text-xs font-semibold font-poppins text-primary">
                    <WhatsAppIcon className="w-3.5 h-3.5 text-[#17a94e]" />
                    <span>{activeItem.highlightTag}</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => setActiveIndex(null)}
                    aria-label="Close lightbox"
                    className="w-8 h-8 rounded-full border border-stroke/80 text-paragraph hover:text-primary hover:border-primary flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div>
                  <h3 className="text-2xl font-semibold font-bricolage text-primary">
                    {activeItem.patientName}
                  </h3>
                  <p className="text-xs font-poppins text-accentGreen font-medium mt-0.5">
                    Unedited Patient WhatsApp Thread ({activeIndex + 1} of{" "}
                    {WHATSAPP_PROOF_CHATS.length})
                  </p>
                </div>

                <blockquote className="rounded-2xl bg-containerBg border border-stroke/60 p-4 text-sm sm:text-base font-medium font-bricolage text-darkBlack leading-relaxed">
                  &ldquo;{activeItem.quote}&rdquo;
                </blockquote>

                <p className="text-xs sm:text-sm font-poppins text-paragraph leading-relaxed">
                  {activeItem.detailNote}
                </p>

                {/* Quick Thumbnail Switcher */}
                <div className="pt-2">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-paragraph/70 font-poppins mb-2">
                    Browse Conversations
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {WHATSAPP_PROOF_CHATS.map((thumb, idx) => (
                      <button
                        key={thumb.id}
                        type="button"
                        onClick={() => setActiveIndex(idx)}
                        className={`px-3 py-1.5 rounded-full text-xs font-medium font-poppins transition-all cursor-pointer border ${
                          idx === activeIndex
                            ? "bg-primary text-secondary border-primary"
                            : "bg-white text-paragraph border-stroke/70 hover:border-primary/50"
                        }`}
                      >
                        {idx + 1}. {thumb.patientName.split(" ")[0]}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-stroke/50 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => {
                    const note = `${activeItem.highlightTag} (Same as ${activeItem.patientName})`;
                    setActiveIndex(null);
                    onBookClick(note);
                  }}
                  className="rounded-full bg-primary hover:bg-secondary text-white hover:text-primary-dark px-6 py-2.5 text-sm font-semibold font-poppins transition-all cursor-pointer"
                >
                  Book Home Collection
                </button>
                <button
                  type="button"
                  onClick={() => setActiveIndex(null)}
                  className="rounded-full border border-stroke px-4 py-2.5 text-xs font-poppins text-paragraph hover:text-darkBlack transition-colors cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
