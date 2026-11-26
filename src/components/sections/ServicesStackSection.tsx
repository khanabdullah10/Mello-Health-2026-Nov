"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { SectionBadge } from "../ui/SectionBadge";
import { servicesData } from "@/data/servicesData";

export function ServicesStackSection() {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <section id="services" className="py-20 sm:py-28 bg-white overflow-hidden">
      <div className="max-w-[81rem] mx-auto px-4 sm:px-8 lg:px-12 space-y-16">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.55, ease: [0.25, 1, 0.5, 1] }}
          className="max-w-3xl space-y-4"
        >
          <SectionBadge>OUR SERVICES</SectionBadge>
          <h2 className="text-3xl sm:text-4xl lg:text-[3rem] font-medium leading-[1.2] text-primary font-bricolage">
            Complete Care for Your Everyday Health Needs
          </h2>
          <p className="text-base sm:text-lg text-paragraph font-poppins leading-relaxed">
            At Mello Health, we offer a wide range of healthcare services to support you and your family, whether in person or online.
          </p>
        </motion.div>

        {/* Interactive Services Cards Rows */}
        <div className="divide-y divide-stroke">
          {servicesData.map((service, index) => {
            const isHovered = hoveredId === service.id;

            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{
                  duration: 0.5,
                  ease: [0.25, 1, 0.5, 1],
                  delay: index * 0.06,
                }}
                onMouseEnter={() => setHoveredId(service.id)}
                onMouseLeave={() => setHoveredId(null)}
                className={`group py-8 sm:py-10 transition-all duration-700 rounded-2xl relative overflow-hidden ${
                  isHovered ? "px-6 sm:px-8 shadow-md" : "px-0"
                }`}
                style={{
                  backgroundImage: isHovered
                    ? "url('/images/service-card-bg.webp')"
                    : "none",
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              >
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-10 items-center">
                  {/* Left Column: Number & Title */}
                  <div className="md:col-span-4 flex items-baseline gap-4">
                    <span className="text-sm font-semibold text-primary font-poppins flex-shrink-0">
                      [ {service.number} ]
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-medium text-primary font-bricolage group-hover:text-darkBlack transition-colors">
                      <Link href={`/service/${service.slug}`}>
                        {service.title}
                      </Link>
                    </h3>
                  </div>

                  {/* Center Column: Service Image Preview */}
                  <div className="md:col-span-4 flex justify-center">
                    <div className="w-full max-w-[280px] aspect-[16/10] rounded-xl overflow-hidden relative shadow-sm border border-stroke/40">
                      <Image
                        src={service.image}
                        alt={service.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                    </div>
                  </div>

                  {/* Right Column: Description & Arrow Button */}
                  <div className="md:col-span-4 flex items-center justify-between gap-6">
                    <p className="text-sm sm:text-base text-paragraph font-poppins leading-relaxed">
                      {service.description}
                    </p>
                    <Link
                      href={`/service/${service.slug}`}
                      className="w-12 h-12 rounded-full border border-stroke bg-white group-hover:bg-primary group-hover:text-secondary group-hover:border-primary flex items-center justify-center flex-shrink-0 transition-all duration-500 shadow-xs"
                      aria-label={`View details for ${service.title}`}
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 40 40"
                        fill="none"
                        className="w-5 h-5 text-current transition-transform duration-500 group-hover:rotate-45"
                      >
                        <path
                          d="M30.8995 9.09887C31.1234 9.32279 31.2648 9.6292 31.2648 9.98275L31.2648 24.2899C31.2648 24.9734 30.6992 25.5391 30.0156 25.5391C29.3321 25.5391 28.7664 24.9734 28.7664 24.2899L28.7664 11.232L15.7085 11.232C15.025 11.232 14.4593 10.6663 14.4593 9.98276C14.4593 9.29922 15.025 8.73353 15.7085 8.73353L30.0156 8.73353C30.3692 8.73353 30.6756 8.87495 30.8995 9.09887Z"
                          fill="currentColor"
                        />
                        <path
                          d="M30.7026 9.29916C31.1858 9.78235 31.1858 10.5837 30.7026 11.0669L10.8683 30.9013C10.3851 31.3845 9.58368 31.3845 9.10049 30.9013C8.6173 30.4181 8.6173 29.6167 9.10049 29.1335L28.9348 9.29916C29.418 8.81597 30.2194 8.81597 30.7026 9.29916Z"
                          fill="currentColor"
                        />
                      </svg>
                    </Link>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
