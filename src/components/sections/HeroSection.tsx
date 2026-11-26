"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { Button } from "../ui/Button";
import { BookModal } from "../layout/BookModal";

export function HeroSection() {
  const [bookModalOpen, setBookModalOpen] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const checkDesktop = () => setIsDesktop(window.innerWidth >= 1024);
    checkDesktop();
    window.addEventListener("resize", checkDesktop);
    return () => window.removeEventListener("resize", checkDesktop);
  }, []);

  // Use scroll position for smooth physical fan-out opening and closing
  const { scrollY } = useScroll();

  // Webflow exact values: 18rem (288px) for card 1/3, -2.25rem (-36px) for card 2
  // Scroll ranges: 0px (closed stack) to 160px (fully open 3-column fan)
  const rawX1 = useTransform(scrollY, [0, 160], [isDesktop ? 288 : 0, 0]);
  const rawX3 = useTransform(scrollY, [0, 160], [isDesktop ? -288 : 0, 0]);
  const rawY2 = useTransform(scrollY, [0, 160], [isDesktop ? -36 : 0, 0]);
  const rawRotate1 = useTransform(scrollY, [0, 160], [isDesktop ? 2 : 0, 0]);
  const rawRotate3 = useTransform(scrollY, [0, 160], [isDesktop ? -2 : 0, 0]);
  const rawScale2 = useTransform(scrollY, [0, 160], [isDesktop ? 1.02 : 1, 1]);

  const springConfig = { damping: 28, stiffness: 200, mass: 0.7 };
  const card1X = useSpring(rawX1, springConfig);
  const card3X = useSpring(rawX3, springConfig);
  const card2Y = useSpring(rawY2, springConfig);
  const card1Rotate = useSpring(rawRotate1, springConfig);
  const card3Rotate = useSpring(rawRotate3, springConfig);
  const card2Scale = useSpring(rawScale2, springConfig);

  return (
    <>
      <section
        ref={sectionRef}
        className="relative pt-32 sm:pt-40 pb-20 sm:pb-28 overflow-hidden bg-containerBg"
      >
        {/* Background Mesh Image */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          <Image
            src="/images/hero-bg.webp"
            alt="Hero Background Mesh"
            fill
            priority
            className="object-cover object-top opacity-90"
          />
        </div>

        <div className="relative z-10 max-w-[81rem] mx-auto px-4 sm:px-8 lg:px-12">
          {/* Hero Header Content */}
          <div className="max-w-[56.375rem] mx-auto text-center space-y-6 sm:space-y-8">
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="text-[clamp(2.15rem,7.2vw,4.8125rem)] font-medium leading-[1.1] text-darkBlack tracking-[-0.03em] font-bricolage"
            >
              Trustworthy{" "}
              <span className="hero-care-highlight font-bricolage pr-2">Care</span> for
              You and Your Family
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="text-base sm:text-lg lg:text-[1.125rem] text-paragraph font-poppins max-w-2xl mx-auto leading-relaxed"
            >
              Because Your Health Deserves Care, Not Compromise. Get comprehensive health services from the comfort of your home.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-wrap items-center justify-center gap-4 pt-2"
            >
              <Button
                variant="primary"
                onClick={() => setBookModalOpen(true)}
                className="text-base py-3.5 px-6"
              >
                Book Appointment
              </Button>
              <Button
                variant="white"
                href="#services"
                className="text-base py-3.5 px-6 border border-stroke/60"
              >
                Browse Test
              </Button>
            </motion.div>
          </div>

          {/* 3 Visual Image Cards Grid with Webflow Scroll-Triggered Fan-Out & Fan-In Animation */}
          <div className="mt-14 sm:mt-20 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-6 relative">
            {/* Card 1 - Doctor & Patient */}
            <motion.div
              style={{
                x: isDesktop ? card1X : 0,
                rotate: isDesktop ? card1Rotate : 0,
              }}
              whileHover={{ y: -6, transition: { duration: 0.2 } }}
              className="relative rounded-2xl bg-white/90 border border-white/60 p-2.5 shadow-xl flex flex-col gap-2.5 z-10 will-change-transform"
            >
              <div className="relative aspect-[390/368] w-full rounded-lg overflow-hidden bg-neutral-200">
                <Image
                  src="/images/hero-card-1.webp"
                  alt="Male doctor consulting female patient"
                  fill
                  priority
                  className="object-cover"
                />
              </div>

              {/* Bottom Dark Green Bar */}
              <div className="bg-[#074641] rounded-lg p-4 flex items-center gap-3.5 text-white shadow-xs">
                <div className="w-12 h-12 rounded-full overflow-hidden relative flex-shrink-0">
                  <Image
                    src="/images/hero-avatar-1.png"
                    alt="Happy patients avatar"
                    fill
                    className="object-contain"
                  />
                </div>
                <div className="flex flex-col">
                  <span className="text-xl sm:text-2xl font-medium font-bricolage leading-none text-white">
                    500K+
                  </span>
                  <span className="text-xs text-white/70 font-poppins mt-1">
                    Happy Patients
                  </span>
                </div>
              </div>
            </motion.div>

            {/* Card 2 - Nurse & Senior (Elevated Center Card) */}
            <motion.div
              style={{
                y: isDesktop ? card2Y : 0,
                scale: isDesktop ? card2Scale : 1,
              }}
              whileHover={{ y: -8, transition: { duration: 0.2 } }}
              className="relative rounded-2xl bg-white/90 border border-white/60 p-2.5 shadow-2xl flex flex-col gap-2.5 z-20 will-change-transform"
            >
              <div className="relative aspect-[390/368] w-full rounded-lg overflow-hidden bg-neutral-200">
                <Image
                  src="/images/hero-card-2.webp"
                  alt="Smiling nurse supporting senior man"
                  fill
                  priority
                  className="object-cover"
                />
              </div>

              {/* Bottom Dark Green Bar */}
              <div className="bg-[#074641] rounded-lg p-4 flex items-center gap-3.5 text-white shadow-xs">
                <div className="w-12 h-12 rounded-full overflow-hidden relative flex-shrink-0">
                  <Image
                    src="/images/hero-avatar-2.png"
                    alt="Nurse avatar"
                    fill
                    className="object-contain"
                  />
                </div>
                <div className="flex flex-col">
                  <span className="text-xl sm:text-2xl font-medium font-bricolage leading-none text-white">
                    24/7
                  </span>
                  <span className="text-xs text-white/70 font-poppins mt-1">
                    Emergency Support
                  </span>
                </div>
              </div>
            </motion.div>

            {/* Card 3 - Five Doctors Consulting */}
            <motion.div
              style={{
                x: isDesktop ? card3X : 0,
                rotate: isDesktop ? card3Rotate : 0,
              }}
              whileHover={{ y: -6, transition: { duration: 0.2 } }}
              className="relative rounded-2xl bg-white/90 border border-white/60 p-2.5 shadow-xl flex flex-col gap-2.5 z-10 will-change-transform"
            >
              <div className="relative aspect-[390/368] w-full rounded-lg overflow-hidden bg-neutral-200">
                <Image
                  src="/images/hero-card-3.webp"
                  alt="Doctor team in conference"
                  fill
                  priority
                  className="object-cover"
                />
              </div>

              {/* Bottom Dark Green Bar */}
              <div className="bg-[#074641] rounded-lg p-4 flex items-center gap-3.5 text-white shadow-xs">
                <div className="w-12 h-12 rounded-full overflow-hidden relative flex-shrink-0">
                  <Image
                    src="/images/hero-avatar-3.png"
                    alt="Doctor holding tablet avatar"
                    fill
                    className="object-contain"
                  />
                </div>
                <div className="flex flex-col">
                  <span className="text-xl sm:text-2xl font-medium font-bricolage leading-none text-white">
                    20+ Years
                  </span>
                  <span className="text-xs text-white/70 font-poppins mt-1">
                    Trusted Healthcare Service
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <BookModal isOpen={bookModalOpen} onClose={() => setBookModalOpen(false)} />
    </>
  );
}
