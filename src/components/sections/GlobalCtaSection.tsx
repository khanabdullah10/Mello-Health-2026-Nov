"use client";

import React, { useState, useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { BookModal } from "../layout/BookModal";

export function GlobalCtaSection() {
  const [modalOpen, setModalOpen] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  // Webflow IX2 scroll trigger:
  // Starts when section top enters viewport ("start end")
  // Settles at mid-viewport ("center 45%"), then clamps so images remain locked in view.
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "center 45%"],
  });

  // Exact Webflow IX2 transforms (relative to 132px height of wrapper):
  // _1 (Doctor with clipboard, top-left initial): moves DOWN by +200% (+264px) -> settles at bottom-left
  // _2 (Group of doctors, bottom-left initial): moves UP by -100% (-132px) -> settles at top-left
  // _3 (Doctor with tablet, top-right initial): moves DOWN by +150% (+198px) -> settles at bottom-right
  // _4 (Dental examination, bottom-right initial): moves UP by -200% (-264px) -> settles at top-right
  const y1 = useTransform(scrollYProgress, [0, 1], [0, 264]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -132]);
  const y3 = useTransform(scrollYProgress, [0, 1], [0, 198]);
  const y4 = useTransform(scrollYProgress, [0, 1], [0, -264]);

  return (
    <>
      <section
        ref={sectionRef}
        className="py-16 sm:py-24 bg-white relative overflow-hidden"
      >
        <div className="max-w-[81rem] mx-auto px-4 sm:px-8 lg:px-12">
          <div
            className="cta-section-wrapper rounded-2xl py-16 sm:py-20 lg:py-24 px-6 sm:px-12 text-center relative overflow-hidden flex flex-col items-center justify-center min-h-[430px] sm:min-h-[488px] bg-cover bg-center border border-[#cbe6cb]"
            style={{
              backgroundImage:
                "linear-gradient(135deg, rgba(228, 245, 223, 0.95) 0%, rgba(212, 237, 214, 0.95) 50%, rgba(184, 228, 190, 0.95) 100%), url('/images/cta-bg.webp')",
            }}
          >
            {/* 4 Corner Floating Parallax Images (Webflow a-35 up/down scroll motion) */}
            {/* _1 (Top-Left Initial): Doctor with clipboard - glides DOWN into bottom-left */}
            <motion.div
              style={{ y: y1 }}
              className="hidden lg:block absolute top-12 left-4 xl:left-[10.125rem] w-[178px] h-[132px] rounded-[10px] overflow-hidden shadow-sm z-0 pointer-events-none"
            >
              <Image
                src="/images/cta-img-1.webp"
                alt="Doctor with clipboard"
                fill
                className="object-cover"
              />
            </motion.div>

            {/* _2 (Bottom-Left Initial): Group of doctors - glides UP into top-left */}
            <motion.div
              style={{ y: y2 }}
              className="hidden lg:block absolute bottom-[10.25rem] left-2 xl:left-[2.5rem] w-[178px] h-[132px] rounded-[10px] overflow-hidden shadow-sm z-0 pointer-events-none"
            >
              <Image
                src="/images/cta-img-2.webp"
                alt="A group of doctors"
                fill
                className="object-cover"
              />
            </motion.div>

            {/* _3 (Top-Right Initial): Doctor explaining on tablet - glides DOWN into bottom-right */}
            <motion.div
              style={{ y: y3 }}
              className="hidden lg:block absolute top-[10.25rem] right-2 xl:right-[2.5rem] w-[178px] h-[132px] rounded-[10px] overflow-hidden shadow-sm z-0 pointer-events-none"
            >
              <Image
                src="/images/cta-img-3.webp"
                alt="Doctor explaining on tablet"
                fill
                className="object-cover"
              />
            </motion.div>

            {/* _4 (Bottom-Right Initial): Diagnostic laboratory testing - glides UP into top-right */}
            <motion.div
              style={{ y: y4 }}
              className="hidden lg:block absolute bottom-12 right-4 xl:right-[10.125rem] w-[178px] h-[132px] rounded-[10px] overflow-hidden shadow-sm z-0 pointer-events-none"
            >
              <Image
                src="/images/diagnostic-test.jpg"
                alt="Diagnostic laboratory sample testing"
                fill
                className="object-cover"
              />
            </motion.div>

            {/* Center Content: constrained to max-w-[24.5rem] to match Webflow exact typography and guarantee zero overlap */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.55, ease: [0.25, 1, 0.5, 1] }}
              className="cta-container relative z-10 w-full max-w-[24.5rem] sm:max-w-[26rem] mx-auto text-center flex flex-col items-center justify-center space-y-4 sm:space-y-5 px-2"
            >
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/60 border border-primary/10 text-xs font-semibold text-primary uppercase tracking-wider font-poppins">
                <span className="w-2 h-2 rounded-full bg-primary" />
                <span>APPOINTMENT</span>
              </div>

              <h2 className="text-[2.25rem] sm:text-[2.75rem] lg:text-[3rem] font-medium leading-[1.2] text-primary font-bricolage tracking-tight">
                Start Your Health Journey Today
              </h2>

              <p className="text-sm sm:text-base text-paragraph/80 font-poppins leading-relaxed max-w-sm">
                Book online for trusted checkups, prescriptions, and convenient medical care.
              </p>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => setModalOpen(true)}
                  className="bg-secondary text-primary hover:bg-secondary-hover px-7 sm:px-8 py-3.5 rounded-full font-bricolage font-medium text-base sm:text-lg inline-flex items-center gap-3 shadow-md hover:shadow-lg transition-all"
                >
                  <span>Book Your Appointment</span>
                  <div className="w-7 h-7 rounded-full bg-primary text-secondary flex items-center justify-center">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                      className="w-4 h-4"
                    >
                      <path
                        fillRule="evenodd"
                        d="M7.21 14.77a.75.75 0 01.02-1.06L11.168 10 7.23 6.29a.75.75 0 111.04-1.08l4.5 4.25a.75.75 0 010 1.08l-4.5 4.25a.75.75 0 01-1.06-.02z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <BookModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    </>
  );
}
