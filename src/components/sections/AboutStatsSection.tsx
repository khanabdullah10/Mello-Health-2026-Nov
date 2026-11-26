"use client";

import React from "react";
import { motion } from "framer-motion";
import { SectionBadge } from "../ui/SectionBadge";
import { Button } from "../ui/Button";
import { AnimatedCounter } from "../ui/AnimatedCounter";

export function AboutStatsSection() {
  const stats = [
    { value: 24, suffix: "+", label: "Years Experience" },
    { value: 97, suffix: "%", label: "Client Satisfaction" },
    { value: 35, suffix: "+", label: "Certified specialists" },
    { value: 12, suffix: "+", label: "Awards" },
  ];

  return (
    <section className="py-20 sm:py-28 bg-white border-b border-stroke/40 overflow-hidden">
      <div className="max-w-[81rem] mx-auto px-4 sm:px-8 lg:px-12">
        {/* Top Split Layout: Heading & Copy with responsive slideInBottom */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.55, ease: [0.25, 1, 0.5, 1] }}
            className="lg:col-span-6 space-y-4"
          >
            <SectionBadge>ABOUT US</SectionBadge>
            <h2 className="text-3xl sm:text-4xl lg:text-[3rem] font-medium leading-[1.2] text-primary font-bricolage">
              Dedicated to Your Health, Every Step of the Way
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.55, ease: [0.25, 1, 0.5, 1], delay: 0.1 }}
            className="lg:col-span-6 space-y-6 lg:pt-8"
          >
            <p className="text-base sm:text-lg text-paragraph font-poppins leading-relaxed">
              Welcome to Mello Health! Enjoy the convenience of advanced diagnostic services without leaving your home. We bring cutting-edge laboratory solutions right to your doorstep, ensuring accuracy, speed, and comfort. Backed by trusted certifications and the confidence of healthcare experts, Mello Health is your reliable partner in wellness. Experience care that puts you first – because nothing matters more than your well-being.
            </p>
            <div>
              <Button href="/about-us" variant="primary">
                About Us
              </Button>
            </div>
          </motion.div>
        </div>

        {/* 4-Column Stats Grid with expanding divider lines */}
        <div className="mt-16 sm:mt-24 pt-12 border-t border-stroke/30">
          <div className="hidden lg:grid grid-cols-[1fr_1px_1fr_1px_1fr_1px_1fr] items-center gap-6">
            {stats.map((stat, i) => (
              <React.Fragment key={stat.label}>
                <motion.div
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{
                    duration: 0.55,
                    ease: [0.25, 1, 0.5, 1],
                    delay: i * 0.08,
                  }}
                  className="flex flex-col gap-2"
                >
                  <div className="text-4xl sm:text-5xl lg:text-6xl font-medium text-primary font-bricolage tracking-tight">
                    <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                  </div>
                  <div className="text-sm sm:text-base text-paragraph font-poppins">
                    {stat.label}
                  </div>
                </motion.div>
                {i < stats.length - 1 && (
                  <motion.div
                    initial={{ scaleY: 0 }}
                    whileInView={{ scaleY: 1 }}
                    viewport={{ once: true, amount: "some" }}
                    transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 }}
                    className="w-[1px] h-20 bg-stroke origin-top"
                  />
                )}
              </React.Fragment>
            ))}
          </div>

          {/* Mobile / Tablet 2x2 Grid */}
          <div className="grid grid-cols-2 lg:hidden gap-6 sm:gap-8">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{
                  duration: 0.5,
                  ease: [0.25, 1, 0.5, 1],
                  delay: 0.08 * i,
                }}
                className="flex flex-col gap-2"
              >
                <div className="text-4xl sm:text-5xl font-medium text-primary font-bricolage tracking-tight">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                </div>
                <div className="text-sm sm:text-base text-paragraph font-poppins">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
