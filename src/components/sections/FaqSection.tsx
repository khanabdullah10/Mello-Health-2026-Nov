"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SectionBadge } from "../ui/SectionBadge";
import { FaqArrowIcon } from "../icons/Icons";
import { faqData } from "@/data/faqData";

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>("1");

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section className="py-20 sm:py-28 bg-white border-t border-stroke/40 overflow-hidden">
      <div className="max-w-[67.25rem] mx-auto px-4 sm:px-8 space-y-14">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.55, ease: [0.25, 1, 0.5, 1] }}
          className="text-center space-y-4 max-w-2xl mx-auto"
        >
          <SectionBadge>FAQ</SectionBadge>
          <h2 className="text-3xl sm:text-4xl lg:text-[3rem] font-medium leading-[1.2] text-primary font-bricolage">
            Frequently Asked Questions
          </h2>
          <p className="text-base sm:text-lg text-paragraph font-poppins leading-relaxed">
            We&apos;ve answered some of the most common questions to help you feel confident and informed before your appointment.
          </p>
        </motion.div>

        {/* Accordions List */}
        <div className="space-y-4">
          {faqData.map((item, i) => {
            const isOpen = openId === item.id;

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{
                  duration: 0.45,
                  ease: [0.25, 1, 0.5, 1],
                  delay: 0.04 * i,
                }}
                className="faq-dropdown bg-containerBg rounded-2xl border border-stroke/70 overflow-hidden transition-all duration-300"
              >
                <button
                  type="button"
                  onClick={() => toggle(item.id)}
                  className="w-full p-5 sm:p-6 flex items-center justify-between text-left gap-4"
                  aria-expanded={isOpen}
                >
                  <span className="text-lg sm:text-xl font-medium text-primary font-bricolage">
                    {item.question}
                  </span>
                  <div className="w-10 sm:w-12 h-10 sm:h-12 rounded-full border-[1.5px] border-stroke bg-white flex items-center justify-center flex-shrink-0 text-primary shadow-xs">
                    <FaqArrowIcon isOpen={isOpen} className="w-5 sm:w-6 h-5 sm:h-6" />
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 sm:px-6 pb-6 pt-2">
                        <div className="pt-4 border-t border-dashed border-stroke text-paragraph font-poppins text-sm sm:text-base leading-relaxed">
                          {item.answer}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
