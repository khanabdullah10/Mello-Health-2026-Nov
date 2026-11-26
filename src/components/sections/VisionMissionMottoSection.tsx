"use client";

import React from "react";
import { motion } from "framer-motion";
import { Eye, HeartHandshake, Quote, Target, type LucideIcon } from "lucide-react";
import { SectionBadge } from "../ui/SectionBadge";

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

interface PillarItem {
  id: string;
  index: string;
  title: string;
  leadQuote?: string;
  body: string;
  tag: string;
  Icon: LucideIcon;
  featured?: boolean;
}

const PILLARS: PillarItem[] = [
  {
    id: "vision",
    index: "01",
    title: "Vision",
    body: "\u201CTo make quality healthcare accessible, compassionate, and trustworthy\u2014bringing reliable care within everyone's reach, because every life deserves health without compromise.\u201D",
    tag: "Healthcare Without Compromise",
    Icon: Eye,
  },
  {
    id: "mission",
    index: "02",
    title: "Mission",
    body: "\u201CWe are here to care, guide, and support you at every step of your health journey. With empathy, trust, and innovation, we deliver accurate diagnostics and timely care that feels simple, personal, and reassuring. By blending advanced technology with a human touch, we make healthcare reliable, affordable, and truly patient-centered.\u201D",
    tag: "Technology Meets Empathy",
    Icon: Target,
    featured: true,
  },
  {
    id: "motto",
    index: "03",
    title: "Motto",
    leadQuote: "\u201CCare Without Compromise.\u201D",
    body: "Delivering precision diagnostics with a commitment to care, accuracy, and reliability. At Sahar Diagnostic Centre, we ensure every test result supports your journey toward better health with confidence and trust.",
    tag: "Precision, Accuracy & Trust",
    Icon: HeartHandshake,
  },
];

/**
 * Showcases Mello Health's core Vision, Mission, and Motto in a balanced 3-card
 * editorial layout aligned with the brand's forest-teal and mint design system.
 */
export function VisionMissionMottoSection() {
  return (
    <section
      id="vision-mission-motto"
      className="py-20 sm:py-28 bg-containerBg border-y border-stroke/40 overflow-hidden"
    >
      <div className="max-w-[81rem] mx-auto px-4 sm:px-8 lg:px-12">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.65, ease: EASE_OUT }}
          className="text-center max-w-5xl mx-auto mb-14 sm:mb-16 space-y-4"
        >
          <SectionBadge>OUR PURPOSE &amp; VALUES</SectionBadge>
          <h2 className="text-3xl sm:text-4xl lg:text-[2.85rem] font-semibold font-bricolage text-primary leading-[1.15] tracking-[-0.02em]">
            Our Vision, Mission &amp;{" "}
            <span className="inline-block px-2.5 py-0.5 rounded-lg bg-gradient-to-r from-secondary via-secondary/65 to-transparent text-primary">
              Motto
            </span>
          </h2>
          <p className="text-sm sm:text-base lg:text-[1.0625rem] font-poppins text-paragraph leading-relaxed lg:whitespace-nowrap">
            Guided by precision diagnostics, compassionate service, and an unwavering commitment to your well-being.
          </p>
        </motion.div>

        {/* 3-Card Balanced Editorial Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch">
          {PILLARS.map((item, idx) => {
            const Icon = item.Icon;
            const isFeatured = Boolean(item.featured);

            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{
                  duration: 0.6,
                  ease: EASE_OUT,
                  delay: 0.08 * idx,
                }}
                className={`relative rounded-3xl p-8 sm:p-9 flex flex-col justify-between transition-all duration-300 overflow-hidden ${
                  isFeatured
                    ? "bg-gradient-to-br from-primary via-primary to-primary-dark text-white border border-primary-light/40 shadow-[0_18px_42px_rgba(4,67,64,0.18)] hover:-translate-y-1.5"
                    : "bg-white text-darkBlack border border-stroke/70 shadow-[0_4px_20px_rgba(4,67,64,0.04)] hover:-translate-y-1.5 hover:border-primary/40 hover:shadow-[0_14px_34px_rgba(4,67,64,0.10)]"
                }`}
              >
                {/* Top Accent Glow / Subtle Corner Ornament */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute -top-12 -right-12 w-36 h-36 rounded-full blur-2xl ${
                    isFeatured ? "bg-secondary/15" : "bg-secondary/25"
                  }`}
                />

                <div className="relative z-10 space-y-5">
                  {/* Top Row: Icon Badge + Pillar Number */}
                  <div className="flex items-center justify-between gap-3">
                    <div
                      className={`w-12 h-12 rounded-2xl flex items-center justify-center border ${
                        isFeatured
                          ? "bg-secondary/15 border-secondary/35 text-secondary"
                          : "bg-[#edf6ef] border-primary/15 text-primary"
                      }`}
                    >
                      <Icon className="w-6 h-6" strokeWidth={1.85} />
                    </div>

                    <span
                      className={`text-xs font-mono font-semibold tracking-[0.14em] px-3 py-1 rounded-full border ${
                        isFeatured
                          ? "border-white/15 bg-white/10 text-secondary"
                          : "border-stroke/65 bg-containerBg text-primary/70"
                      }`}
                    >
                      {item.index}
                    </span>
                  </div>

                  {/* Card Heading */}
                  <div className="flex items-center gap-2">
                    <h3
                      className={`text-2xl sm:text-[1.65rem] font-semibold font-bricolage leading-tight ${
                        isFeatured ? "text-white" : "text-primary"
                      }`}
                    >
                      {item.title}
                    </h3>
                  </div>

                  {/* Highlighted Motto Pull-Quote (Motto Card Only) */}
                  {item.leadQuote && (
                    <div className="rounded-2xl bg-[#edf6ef] border border-primary/15 px-4 py-3 flex items-start gap-2.5">
                      <Quote className="w-4 h-4 text-accentGreen shrink-0 mt-0.5" />
                      <p className="text-base font-semibold font-bricolage text-primary leading-snug">
                        {item.leadQuote}
                      </p>
                    </div>
                  )}

                  {/* Body Statement */}
                  <p
                    className={`text-sm sm:text-[0.95rem] font-poppins leading-[1.72] ${
                      isFeatured ? "text-white/90" : "text-paragraph"
                    }`}
                  >
                    {item.body}
                  </p>
                </div>

                {/* Bottom Alignment Pill */}
                <div
                  className={`relative z-10 mt-8 pt-5 border-t flex items-center justify-between gap-2 ${
                    isFeatured ? "border-white/15" : "border-stroke/40"
                  }`}
                >
                  <span
                    className={`inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.06em] font-poppins ${
                      isFeatured ? "text-secondary" : "text-accentGreen"
                    }`}
                  >
                    <span
                      className={`w-1.5 h-1.5 rounded-full ${
                        isFeatured ? "bg-secondary" : "bg-accentGreen"
                      }`}
                    />
                    {item.tag}
                  </span>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
