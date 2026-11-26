"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Home, ShieldCheck, Clock, FileCheck2, CheckCircle2 } from "lucide-react";

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

interface CredibilityPillar {
  eyebrow: string;
  title: string;
  description: string;
  endorsementTag: string;
  Icon: React.ComponentType<{ className?: string }>;
}

const CREDIBILITY_PILLARS: CredibilityPillar[] = [
  {
    eyebrow: "Doorstep Care",
    title: "100% Home Visit",
    description:
      "Certified phlebotomists and home-care clinicians collect samples safely from your home on schedule.",
    endorsementTag: "Zero clinic waiting",
    Icon: Home,
  },
  {
    eyebrow: "Lab Accreditation",
    title: "NABL Certified",
    description:
      "All diagnostics are processed across NABL-accredited partner laboratories under strict multi-stage QC.",
    endorsementTag: "ISO 15189 protocols",
    Icon: ShieldCheck,
  },
  {
    eyebrow: "Rapid Turnaround",
    title: "Within 6 Hours",
    description:
      "Priority cold-chain sample logistics and automated analyzers ensure fast same-day report readiness.",
    endorsementTag: "Express clinical SLA",
    Icon: Clock,
  },
  {
    eyebrow: "Smart Delivery",
    title: "Digital Reports",
    description:
      "Clinician-reviewed smart lab reports delivered securely via patient portal, WhatsApp, and email.",
    endorsementTag: "Doctor-verified insights",
    Icon: FileCheck2,
  },
];

const ENDORSEMENT_HIGHLIGHTS = [
  "Cold-Chain Sample Integrity",
  "Clinician-Reviewed Results",
  "Encrypted Digital Health Records",
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: EASE_OUT },
  },
};

/**
 * Credibility & clinical endorsement section placed directly below the hero
 * marquee ticker, highlighting Mello Health's core diagnostic guarantees.
 */
export function CredibilitySection() {
  return (
    <section
      id="clinical-credibility"
      className="relative z-10 w-full bg-containerBg pt-12 sm:pt-16 pb-16 sm:pb-20"
    >
      <div className="max-w-[81rem] mx-auto px-4 sm:px-8 lg:px-12">
        {/* Top Credibility Header & Medical Endorsement Pill */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.6, ease: EASE_OUT }}
          className="flex flex-col xl:flex-row xl:items-center justify-between gap-4 sm:gap-5 mb-8 sm:mb-10"
        >
          <h2 className="text-xl sm:text-2xl lg:text-[1.95rem] xl:text-[2.05rem] lg:whitespace-nowrap font-medium font-bricolage text-primary leading-[1.2] tracking-[-0.02em]">
            Accredited Home Diagnostics, Backed by Doctors
          </h2>

          <div className="inline-flex items-center gap-3 self-start xl:self-auto shrink-0 rounded-full bg-white border border-stroke/70 px-4 py-2.5 shadow-xs">
            <span className="w-8 h-8 rounded-full bg-[#e9f8de] text-primary flex items-center justify-center flex-shrink-0">
              <ShieldCheck className="w-4 h-4 text-accentGreen" />
            </span>
            <div className="text-xs sm:text-[13px] font-poppins text-paragraph leading-snug">
              <span className="font-semibold text-primary block sm:inline">
                Clinically Endorsed Protocol
              </span>
              <span className="hidden sm:inline text-stroke mx-1.5">|</span>
              <span>From Lab to Doctor &mdash; All in One</span>
            </div>
          </div>
        </motion.div>

        {/* 4 Core Trust Pillar Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: "some" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5"
        >
          {CREDIBILITY_PILLARS.map((item) => {
            const Icon = item.Icon;
            return (
              <motion.div
                key={item.title}
                variants={cardVariants}
                className="group relative flex flex-col justify-between rounded-2xl bg-white border border-stroke/70 p-6 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg"
              >
                <div>
                  {/* Icon + Eyebrow */}
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <div className="w-12 h-12 rounded-xl bg-primary text-secondary flex items-center justify-center flex-shrink-0 transition-all duration-300 group-hover:bg-secondary group-hover:text-primary-dark group-hover:scale-105">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-paragraph/80 font-poppins">
                      {item.eyebrow}
                    </span>
                  </div>

                  {/* Pillar Heading */}
                  <h3 className="text-xl sm:text-[1.375rem] font-semibold font-bricolage text-primary leading-snug tracking-[-0.01em]">
                    {item.title}
                  </h3>

                  {/* Supporting Copy */}
                  <p className="mt-2.5 text-sm font-poppins text-paragraph leading-relaxed">
                    {item.description}
                  </p>
                </div>

                {/* Bottom Verification Chip */}
                <div className="mt-6 pt-4 border-t border-stroke/40 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#eef8e6] px-3 py-1 text-xs font-medium font-poppins text-primary">
                    <span className="w-1.5 h-1.5 rounded-full bg-accentGreen" />
                    {item.endorsementTag}
                  </span>
                  <CheckCircle2 className="w-4 h-4 text-accentGreen/80 flex-shrink-0" />
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Subtle Dark-Emerald Clinical Endorsement Summary Bar */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.6, delay: 0.15, ease: EASE_OUT }}
          className="mt-5 rounded-2xl bg-primary text-white px-5 py-3.5 sm:px-6 flex flex-col lg:flex-row lg:items-center justify-between gap-3 lg:gap-4 shadow-sm"
        >
          <div className="flex items-center gap-3 shrink-0">
            <span className="w-8 h-8 rounded-lg bg-white/95 p-1 flex items-center justify-center flex-shrink-0 shadow-xs">
              <Image
                src="/images/mello-health-mark.png"
                alt="Mello Health Quality Mark"
                width={26}
                height={30}
                className="w-full h-full object-contain"
              />
            </span>
            <span className="font-bricolage font-medium text-sm sm:text-base text-white sm:whitespace-nowrap">
              Endorsed Clinical Standards
            </span>
          </div>

          <div className="flex flex-wrap lg:flex-nowrap items-center gap-x-5 xl:gap-x-6 gap-y-2 text-xs sm:text-[13px] font-poppins text-white/90">
            {ENDORSEMENT_HIGHLIGHTS.map((point) => (
              <span key={point} className="inline-flex items-center gap-1.5 sm:whitespace-nowrap">
                <CheckCircle2 className="w-4 h-4 text-secondary flex-shrink-0" />
                <span>{point}</span>
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
