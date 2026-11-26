"use client";

import React from "react";
import { motion } from "framer-motion";
import { SectionBadge } from "../ui/SectionBadge";
import {
  WhyChooseUsIcon1,
  WhyChooseUsIcon2,
  WhyChooseUsIcon3,
} from "../icons/Icons";
import {
  Microscope,
  UserCheck,
  Stethoscope,
  HeartHandshake,
  Zap,
  Clock,
} from "lucide-react";

type PillarIcon =
  | React.ComponentType<{ className?: string }>
  | React.FC<{ className?: string }>;

export function WhyChooseUsSection() {
  const pillars: {
    title: string;
    description: string;
    Icon: PillarIcon;
    isLucide?: boolean;
  }[] = [
    {
      title: "Cutting-Edge Technology",
      description:
        "Using state-of-the-art advanced imaging equipment available today",
      Icon: WhyChooseUsIcon1,
    },
    {
      title: "Expert Healthcare Professional",
      description:
        "Highly skilled professionals with extensive experience and specialized training",
      Icon: WhyChooseUsIcon2,
    },
    {
      title: "Comprehensive Services",
      description:
        "Offering a full spectrum of diagnostic and interventional procedures",
      Icon: WhyChooseUsIcon3,
    },
    {
      title: "Patient-Centric Approach",
      description:
        "Focusing on comfort, clarity, and individualized patient care throughout",
      Icon: HeartHandshake,
      isLucide: true,
    },
    {
      title: "Advanced Interventions",
      description:
        "Performing minimally invasive procedures with state-of-the-art imaging technology",
      Icon: Microscope,
      isLucide: true,
    },
    {
      title: "Rapid Reporting",
      description:
        "Providing fast, accurate results to facilitate timely clinical decisions",
      Icon: Clock,
      isLucide: true,
    },
  ];

  return (
    <section
      className="wcu-section py-20 sm:py-28 bg-cover bg-center relative overflow-hidden"
      style={{ backgroundImage: "url('/images/wcu-section-bg.webp')" }}
    >
      <div className="wcu-section-wrapper max-w-[81rem] mx-auto px-4 sm:px-8 lg:px-12 space-y-16">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.55, ease: [0.25, 1, 0.5, 1] }}
          className="text-center mx-auto space-y-4"
        >
          <SectionBadge>WHY CHOOSE US</SectionBadge>
          <h2 className="text-3xl sm:text-4xl lg:text-[3rem] font-medium leading-[1.2] text-primary font-bricolage">
            Why Choose Mello Health?
          </h2>
          <p className="text-base sm:text-lg text-paragraph font-poppins lg:whitespace-nowrap">
            We combine high medical standards with modern patient convenience to deliver exceptional healthcare.
          </p>
        </motion.div>

        {/* 6-Card Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 pb-12 lg:pb-16">
          {pillars.map((pillar, i) => {
            const Icon = pillar.Icon;
            return (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{
                  duration: 0.5,
                  ease: [0.25, 1, 0.5, 1],
                  delay: 0.06 * (i % 3),
                }}
                className="wcu-card bg-containerBg rounded-2xl p-8 border border-stroke/70 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col gap-5 group overflow-hidden"
              >
                {/* Icon */}
                <div className="w-full h-14 relative flex items-center overflow-x-hidden overflow-y-visible py-1">
                  {pillar.isLucide ? (
                    <div className="w-14 h-14 rounded-xl bg-primary/8 flex items-center justify-center shrink-0">
                      <Icon className="w-7 h-7 text-primary" />
                    </div>
                  ) : (
                    <motion.div
                      animate={{
                        x: ["0%", "280%", "0%"],
                        rotate: [0, 360, 0],
                      }}
                      transition={{
                        duration: 5.5,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                      className="wcu-card-icon w-14 h-14 flex items-center justify-center shrink-0"
                    >
                      <Icon className="w-14 h-14" />
                    </motion.div>
                  )}
                </div>

                {/* Text */}
                <div className="space-y-2">
                  <h3 className="text-xl font-semibold text-primary font-bricolage leading-snug">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-paragraph font-poppins leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
