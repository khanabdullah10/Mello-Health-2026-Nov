"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { BookModal } from "@/components/layout/BookModal";
import { SlideUpButton } from "@/components/ui/SlideUpButton";

const SINE_IN_OUT = [0.445, 0.05, 0.55, 0.95] as const;

const ctaContainerVariants = {
  hidden: { opacity: 0, scale: 0.96, y: 24 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: SINE_IN_OUT,
      staggerChildren: 0.07,
    },
  },
};

const ctaItemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: SINE_IN_OUT },
  },
};

/**
 * Replicates AirDoc's rounded stethoscope CTA banner (`Stay Informed, Stay Healthy`)
 * with `Cta [Scale]` container entrance, staggered `Slide To Up 'Item'` children,
 * and dual-layer slide-up pill buttons adapted to Mello Health's emerald/cream/lime palette.
 */
export function StayInformedCtaSection() {
  const [isBookModalOpen, setIsBookModalOpen] = useState(false);

  return (
    <>
      <section
        id="stay-informed-cta"
        className="w-full scroll-mt-24 bg-containerBg py-14 sm:py-16 lg:py-20"
      >
        <div className="max-w-[81rem] mx-auto px-4 sm:px-8 lg:px-12">
          <motion.div
            variants={ctaContainerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: "some" }}
            className="relative overflow-hidden rounded-[1.25rem] min-h-[22rem] sm:min-h-[25rem] lg:h-[26.8rem] px-6 py-10 sm:px-10 lg:px-8 flex flex-col justify-center items-start bg-primary-dark"
          >
            {/* Background Stethoscope Image + Mello Health Emerald Color Harmonization */}
            <Image
              src="/images/airdoc/cta-stethoscope.webp"
              alt="Stethoscope on a clean clinical surface"
              fill
              sizes="(max-width: 1296px) 100vw, 1296px"
              className="object-cover object-center select-none pointer-events-none"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[#085a56]/30 mix-blend-color"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#022927]/95 via-[#044340]/55 to-transparent"
            />

            {/* Foreground Text & CTAs */}
            <div className="relative z-10 max-w-[31.25rem]">
              <motion.h2
                variants={ctaItemVariants}
                className="font-bricolage font-medium text-white text-[2rem] sm:text-[2.75rem] lg:text-[3.375rem] leading-[1.15] tracking-[-0.02em]"
              >
                Stay Informed,{" "}
                <br />
                Stay Healthy
              </motion.h2>

              <motion.p
                variants={ctaItemVariants}
                className="mt-6 max-w-[25rem] font-poppins text-sm sm:text-[15px] text-white/90 leading-relaxed"
              >
                Get expert advice, patient stories, and healthcare news delivered
                straight to your inbox.
              </motion.p>

              <motion.div
                variants={ctaItemVariants}
                className="mt-8 flex flex-wrap items-center gap-4 sm:gap-6"
              >
                <SlideUpButton
                  variant="secondary"
                  onClick={() => setIsBookModalOpen(true)}
                  ariaLabel="Book a medical consultation"
                >
                  Book Consultation
                </SlideUpButton>

                <SlideUpButton
                  variant="transparent"
                  href="/services"
                  ariaLabel="Browse Mello Health diagnostic tests and services"
                >
                  Browse Test
                </SlideUpButton>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      <BookModal
        isOpen={isBookModalOpen}
        onClose={() => setIsBookModalOpen(false)}
      />
    </>
  );
}
