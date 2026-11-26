"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { SectionBadge } from "../ui/SectionBadge";
import { QuoteIcon } from "../icons/Icons";

const testimonials = [
  {
    id: 1,
    headline: "Clean, Professional",
    review:
      "The clinic is spotless, and the team is highly professional. I always feel confident I'm in good hands.",
    name: "Monica T.",
    avatar: "/images/author-1.webp",
    rotateClass: "-rotate-[6.2deg]",
  },
  {
    id: 2,
    headline: "Genuinely Caring Staff",
    review:
      "Everyone made me feel comfortable and heard. It's rare to find such kind and attentive care these days.",
    name: "Emily Carter",
    avatar: "/images/author-2.webp",
    rotateClass: "rotate-[10.66deg]",
  },
  {
    id: 3,
    headline: "Fast, Easy Appointments",
    review:
      "I booked online in minutes and saw the doctor the same day—super convenient and stress-free.",
    name: "David R.",
    avatar: "/images/author-3.webp",
    rotateClass: "-rotate-[5.89deg]",
  },
  {
    id: 4,
    headline: "Trusted by Our Family",
    review:
      "We've been coming here for years. The doctors know us, and the care is always consistent and thoughtful.",
    name: "Priya K",
    avatar: "/images/author-4.webp",
    rotateClass: "rotate-[8.06deg]",
  },
  {
    id: 5,
    headline: "Great Experience",
    review:
      "The staff took the time to answer all my questions thoroughly without rushing me. Very reassuring.",
    name: "Sarah L.",
    avatar: "/images/author-5.webp",
    rotateClass: "-rotate-[6.39deg]",
  },
  {
    id: 6,
    headline: "Prompt and Helpful",
    review:
      "From checking in to seeing the doctor, the entire visit was seamless and compassionate.",
    name: "James B.",
    avatar: "/images/author-1.webp",
    rotateClass: "rotate-[8.06deg]",
  },
];

export function TestimonialsSection() {
  return (
    <section id="reviews" className="section px-0 py-20 sm:py-28 bg-white overflow-hidden scroll-mt-24">
      <div className="max-w-[81rem] mx-auto px-4 sm:px-8 lg:px-12 text-center space-y-4 mb-16">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.55, ease: [0.25, 1, 0.5, 1] }}
          className="space-y-4"
        >
          <SectionBadge>TESTIMONIAL</SectionBadge>
          <h2 className="text-3xl sm:text-4xl lg:text-[3.5rem] font-medium text-primary font-bricolage leading-tight">
            What Our Patients Say
          </h2>
          <p className="text-base sm:text-lg text-paragraph font-poppins max-w-xl mx-auto">
            Read genuine reviews from individuals and families who rely on Mello Health for their ongoing healthcare.
          </p>
        </motion.div>
      </div>

      {/* Infinite Horizontal Carousel with angled card tilts */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.55, ease: [0.25, 1, 0.5, 1], delay: 0.1 }}
        className="testimonial-contents-wrapper relative py-8 overflow-hidden"
      >
        <div className="testimonial-row animate-infinite-marquee flex items-center gap-10 px-4">
          {[...testimonials, ...testimonials].map((item, index) => (
            <div
              key={`${item.id}-${index}`}
              className={`testimonial-card-wrapper min-w-[19.375rem] max-w-[19.375rem] flex-shrink-0 transition-all duration-500 hover:rotate-0 hover:scale-105 ${item.rotateClass}`}
            >
              <div className="testimonial-card bg-containerBg border-b-2 border-primary rounded-2xl p-6 sm:p-7 shadow-sm space-y-5 flex flex-col justify-between min-h-[310px]">
                {/* Top: Quote icon aligned to top right */}
                <div className="flex justify-end">
                  <QuoteIcon className="w-8 h-6 text-primary opacity-40" />
                </div>

                {/* Content */}
                <div className="space-y-3">
                  <h3 className="text-lg font-semibold text-primary font-bricolage">
                    {item.headline}
                  </h3>
                  <p className="text-sm text-paragraph font-poppins leading-relaxed line-clamp-4">
                    {item.review}
                  </p>
                </div>

                {/* Author Info */}
                <div className="testimonial-author-contents-wrapper flex items-center gap-3 pt-3 border-t border-stroke/40">
                  <div className="w-11 h-11 rounded-full overflow-hidden relative flex-shrink-0 border border-stroke">
                    <Image
                      src={item.avatar}
                      alt={item.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <h4 className="text-base font-semibold text-darkBlack font-bricolage">
                      {item.name}
                    </h4>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
