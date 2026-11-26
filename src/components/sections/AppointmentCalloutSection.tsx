"use client";

import React, { useState, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Button } from "../ui/Button";
import { BookModal } from "../layout/BookModal";

export function AppointmentCalloutSection() {
  const [modalOpen, setModalOpen] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  // GPU-composited scale expansion from compact teaser card to full banner without layout thrash
  const scaleTransform = useTransform(scrollYProgress, [0, 0.15, 0.55], [0.68, 0.68, 1]);
  const contentOpacity = useTransform(
    scrollYProgress,
    [0.25, 0.52],
    [0, 1]
  );
  const contentY = useTransform(
    scrollYProgress,
    [0.25, 0.52],
    [32, 0]
  );

  return (
    <>
      <section
        ref={sectionRef}
        className="section hba relative h-[140vh] sm:h-[165vh] bg-white overflow-x-clip"
      >
        <div className="sticky top-[14vh] w-full h-[30rem] sm:h-[35rem] flex items-center justify-center max-w-[81rem] mx-auto px-4 sm:px-8 lg:px-12">
          {/* Banner that smoothly scales open on the GPU compositor */}
          <motion.div
            style={{ scale: scaleTransform }}
            className="hba-contents-wrap w-full h-full rounded-2xl relative overflow-hidden shadow-2xl flex flex-col justify-end items-center bg-cover bg-center origin-center will-change-transform transition-shadow duration-500"
          >
            {/* Background image + gradient overlay */}
            <div
              className="absolute inset-0 bg-cover bg-center z-0"
              style={{
                backgroundImage:
                  "linear-gradient(180deg, rgba(4, 67, 64, 0.15) 0%, rgba(4, 67, 64, 0.65) 52%, #044340 100%), url('/images/blood-test-banner.jpg')",
              }}
            />

            {/* Content that fades and floats up as banner expands */}
            <motion.div
              style={{ opacity: contentOpacity, y: contentY }}
              className="hba-container w-full max-w-2xl mx-auto pb-10 sm:pb-14 px-4 text-center text-white relative z-10 space-y-6"
            >
              {/* Time Badge with Lime Dot */}
              <div className="inline-flex items-center gap-2.5 backdrop-blur-sm bg-white/10 border border-white/20 rounded-full px-5 py-2 text-xs sm:text-sm font-medium text-white font-poppins">
                <span className="w-2.5 h-2.5 rounded-sm bg-secondary animate-pulse flex-shrink-0" />
                <span>Available at - 10AM to 08:30PM</span>
              </div>

              {/* Heading with Highlight on 'Appointment' */}
              <h2 className="text-3xl sm:text-5xl lg:text-6xl font-medium text-white font-bricolage leading-[1.15]">
                Book Your{" "}
                <span className="text-secondary font-bricolage">
                  Appointment
                </span>{" "}
                Today!
              </h2>

              {/* 3 Checklist Items */}
              <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-8 text-sm sm:text-base text-white/90 font-poppins pt-2">
                <div className="flex items-center gap-2.5">
                  <span className="w-6 h-6 rounded-full bg-secondary/20 text-secondary flex items-center justify-center font-bold text-xs">
                    ✓
                  </span>
                  <span>Fast & secure booking</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <span className="w-6 h-6 rounded-full bg-secondary/20 text-secondary flex items-center justify-center font-bold text-xs">
                    ✓
                  </span>
                  <span>Flexible time slots</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <span className="w-6 h-6 rounded-full bg-secondary/20 text-secondary flex items-center justify-center font-bold text-xs">
                    ✓
                  </span>
                  <span>In-person or virtual options</span>
                </div>
              </div>

              {/* Action Button */}
              <div className="pt-2">
                <Button
                  variant="primary"
                  onClick={() => setModalOpen(true)}
                  className="text-base sm:text-lg py-4 px-8 shadow-lg"
                >
                  Book an Appointment
                </Button>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <BookModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    </>
  );
}
