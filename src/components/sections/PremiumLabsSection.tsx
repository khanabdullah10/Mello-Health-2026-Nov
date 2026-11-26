"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { BadgePercent, ShieldCheck } from "lucide-react";

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

interface LabPartner {
  name: string;
  tagline: string;
  logo: string;
  alt: string;
}

const PREMIUM_LAB_PARTNERS: LabPartner[] = [
  {
    name: "Suburban Diagnostics",
    tagline: "Precise Testing Partner",
    logo: "/images/labs/suburban-diagnostics.png",
    alt: "Suburban Diagnostics",
  },
  {
    name: "Metropolis Labs",
    tagline: "Pathology Specialist",
    logo: "/images/labs/metropolis-labs.png",
    alt: "Metropolis Labs",
  },
  {
    name: "Agilus Diagnostics",
    tagline: "Formerly SRL Diagnostics",
    logo: "/images/labs/agilus-diagnostics.png",
    alt: "Agilus Diagnostics",
  },
  {
    name: "Dr. Lal Pathlabs",
    tagline: "National Reference Labs",
    logo: "/images/labs/dr-lal-pathlabs.png",
    alt: "Dr. Lal Pathlabs",
  },
  {
    name: "Thyrocare",
    tagline: "Preventive Diagnostics",
    logo: "/images/labs/thyrocare.png",
    alt: "Thyrocare",
  },
  {
    name: "Nanavati Max",
    tagline: "Super Speciality Diagnostics",
    logo: "/images/labs/nanavati-max.svg",
    alt: "Nanavati Max Super Speciality Hospital",
  },
  {
    name: "Healthians",
    tagline: "Home Sample Network",
    logo: "/images/labs/healthians.svg",
    alt: "Healthians",
  },
];

const gridVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.05,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: EASE_OUT },
  },
};

/**
 * Highlighted banner showcasing Mello Health's 7 accredited blood test partner
 * laboratories cleanly on a single desktop line with transparent logos and no borders.
 */
export function PremiumLabsSection() {
  return (
    <section
      id="partner-labs"
      className="relative w-full py-16 sm:py-20 bg-gradient-to-b from-[#edf6ef] via-[#f4faf5] to-[#edf6ef] border-y border-primary/15 overflow-hidden"
    >
      <div className="max-w-[81rem] mx-auto px-4 sm:px-8 lg:px-12">
        {/* Highlighted Section Header framed end-to-end */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.6, ease: EASE_OUT }}
          className="text-center max-w-4xl mx-auto mb-10 sm:mb-12"
        >
          <div className="inline-flex flex-col items-center">
            <div
              aria-hidden="true"
              className="w-full h-[2px] mb-5 rounded-full bg-gradient-to-r from-primary via-accentGreen to-secondary"
            />

            <h2 className="text-2xl sm:text-3xl lg:text-[2.35rem] font-medium font-bricolage text-primary leading-[1.25] tracking-[-0.02em]">
              Providing Blood Tests from{" "}
              <span className="inline-block px-2.5 py-0.5 rounded-lg bg-gradient-to-r from-secondary via-secondary/65 to-transparent text-primary font-semibold">
                Premium Labs
              </span>
            </h2>

            <div
              aria-hidden="true"
              className="w-full h-[2.5px] mt-4 rounded-full bg-gradient-to-r from-secondary via-accentGreen to-primary"
            />
          </div>

          <p className="mt-4 text-base sm:text-[1.0625rem] font-poppins text-paragraph leading-relaxed">
            With highly discounted rates and affordable prices
          </p>

          <div className="mt-5 inline-flex flex-wrap items-center justify-center gap-2.5 sm:gap-4 rounded-full bg-white border border-primary/15 px-4 py-2 text-xs sm:text-[13px] font-poppins text-primary shadow-xs">
            <span className="inline-flex items-center gap-1.5 font-medium">
              <BadgePercent className="w-4 h-4 text-accentGreen shrink-0" />
              <span>Discounted Partner Rates</span>
            </span>
            <span className="hidden sm:inline text-stroke">|</span>
            <span className="inline-flex items-center gap-1.5 font-medium">
              <ShieldCheck className="w-4 h-4 text-accentGreen shrink-0" />
              <span>NABL &amp; CAP Accredited Partners</span>
            </span>
          </div>
        </motion.div>

        {/* Elevated White Showcase Panel hosting Single-Line 7-Partner Strip (No Borders) */}
        <div className="rounded-3xl bg-white/95 shadow-[0_12px_36px_rgba(4,67,64,0.06)] border border-primary/10 px-3 py-5 sm:px-5 sm:py-6">
          <motion.div
            variants={gridVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: "some" }}
            className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-2.5 sm:gap-3 lg:gap-2 items-stretch"
          >
            {PREMIUM_LAB_PARTNERS.map((lab) => {
              const isSvg = lab.logo.endsWith(".svg");
              return (
                <motion.div
                  key={lab.name}
                  variants={cardVariants}
                  className="group w-full flex flex-col items-center justify-center text-center rounded-2xl px-2 py-4 transition-all duration-300 ease-out hover:-translate-y-1 hover:bg-[#edf6ef]"
                >
                  {/* Seamless Transparent Logo Display */}
                  <div className="w-full h-14 sm:h-16 px-1 flex items-center justify-center">
                    <Image
                      src={lab.logo}
                      alt={lab.alt}
                      width={160}
                      height={80}
                      unoptimized={isSvg}
                      className="max-h-12 sm:max-h-14 max-w-full w-auto h-auto object-contain transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>

                  {/* Single-Line Partner Name + Tagline on Desktop, Clean Wrap on Smaller Viewports */}
                  <h3 className="mt-3 text-xs sm:text-[13px] lg:text-[11px] xl:text-[13px] lg:whitespace-nowrap font-semibold font-bricolage text-primary leading-tight">
                    {lab.name}
                  </h3>
                  <p className="mt-1.5 inline-flex items-center justify-center gap-1 text-[10px] lg:text-[9px] xl:text-[10px] font-medium font-poppins text-accentGreen lg:whitespace-nowrap">
                    <span className="inline-block w-1.5 h-1.5 rounded-full bg-accentGreen shrink-0" />
                    {lab.tagline}
                  </p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
