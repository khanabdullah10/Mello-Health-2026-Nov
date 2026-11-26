"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { BookModal } from "../layout/BookModal";

interface EcosystemFeature {
  id: string;
  badge?: string;
  title: string;
  description: string;
  linkText?: string;
  linkHref?: string;
  isExternal?: boolean;
  imageSrc: string;
  imageAlt: string;
  imageWidth: number;
  imageHeight: number;
  reverseDesktop?: boolean; // true = Text Left, Image Right | false = Image Left, Text Right
  bgClass?: string;
}

// Adapted 1:1 from https://www.letsgetchecked.com/for-businesses/
const features: EcosystemFeature[] = [
  {
    id: "lab-logistics",
    title: "Lab & Logistics",
    description:
      "Powered by our high-complexity labs and in-house manufacturing and dispatch, our vertically integrated supply chain ensures we can scale to meet client needs.",
    imageSrc: "/images/lab-logistics-feature.png",
    imageAlt:
      "Images of lab equipment, a branded test kit, and stacked shipping boxes illustrating lab and logistics capabilities.",
    imageWidth: 538,
    imageHeight: 538,
    reverseDesktop: false, // Image Left, Text Right
    bgClass: "bg-white",
  },
  {
    id: "telehealth",
    title: "Telehealth",
    description:
      "Our teams of physicians, nurses, and pharmacists offer a human touch to patients wherever they are in their healthcare journey.",
    imageSrc: "/images/telehealth-b2b-feature.png",
    imageAlt:
      "Collage showing a young man reading a message on his phone with an overlaid notification reading 'New reply from Dr. Mary,' and a female clinician reviewing a tablet.",
    imageWidth: 538,
    imageHeight: 538,
    reverseDesktop: true, // Text Left, Image Right
    bgClass: "bg-white",
  },
  {
    id: "patient-engagement",
    title: "Patient Engagement",
    description:
      "Flexible multi-channel communication strategies to engage with patients when it matters most. Virtual healthcare - online, in-app, or over the phone.",
    imageSrc: "/images/patient-engagement-feature.png",
    imageAlt:
      "Woman receiving a video phone call from a healthcare professional, while she sits on her bed with a cat.",
    imageWidth: 538,
    imageHeight: 538,
    reverseDesktop: false, // Image Left, Text Right
    bgClass: "bg-white",
  },
  {
    id: "data-technology",
    title: "Data & Technology",
    description:
      "Our proprietary technology enables real-time data visualizations, API integrations, and more to help you make timely decisions around care.",
    imageSrc: "/images/data-technology-feature.png",
    imageAlt:
      "Dashboard showing health trends on a computer screen illustrating data and technology capabilities.",
    imageWidth: 538,
    imageHeight: 538,
    reverseDesktop: true, // Text Left, Image Right
    bgClass: "bg-white",
  },
];

export function CareEcosystemSection() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <>
      <div className="w-full bg-white">
        {/* Section Header (Exact Header from /for-businesses/) */}
        <div className="max-w-[81rem] mx-auto px-4 sm:px-8 lg:px-12 pt-16 sm:pt-20 lg:pt-24 pb-8 sm:pb-12 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.55, ease: [0.25, 1, 0.5, 1] }}
            className="max-w-3xl mx-auto space-y-4"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#e7eefa] text-[#213f66] text-xs font-semibold tracking-wider font-poppins uppercase">
              <span className="w-2 h-2 rounded-full bg-[#007990]" />
              <span>For Healthcare Partners & Businesses</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bricolage font-normal text-[#213f66] leading-[1.2] tracking-tight">
              One healthcare platform. Unmatched configurability.
            </h2>

            <p className="text-base sm:text-lg lg:text-[1.2rem] text-[#445973] font-poppins leading-relaxed max-w-2xl mx-auto">
              What makes Mello Health different is that we own the whole platform, from manufacturing and dispatch, to care and treatment.
            </p>
          </motion.div>
        </div>

        {/* 4 Alternating Feature Blocks */}
        {features.map((feature, idx) => (
          <section
            key={feature.id}
            id={feature.id}
            className={`py-10 sm:py-14 lg:py-16 overflow-x-clip transition-colors ${feature.bgClass || "bg-white"}`}
          >
            <div className="max-w-[81rem] mx-auto px-4 sm:px-8 lg:px-12">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
                {/* Visual / Image Column */}
                <motion.div
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{ duration: 0.55, ease: [0.25, 1, 0.5, 1], delay: 0.05 }}
                  className={`w-full flex justify-center lg:col-span-6 ${
                    feature.reverseDesktop ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  <div className="relative w-full max-w-[538px] aspect-square flex items-center justify-center transition-transform duration-500 hover:scale-[1.015]">
                    <Image
                      src={feature.imageSrc}
                      alt={feature.imageAlt}
                      width={feature.imageWidth}
                      height={feature.imageHeight}
                      className="w-full h-auto object-contain drop-shadow-sm select-none"
                      priority={idx === 0}
                    />
                  </div>
                </motion.div>

                {/* Text Content Column */}
                <motion.div
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{ duration: 0.55, ease: [0.25, 1, 0.5, 1], delay: 0.1 }}
                  className={`flex flex-col justify-center space-y-4 lg:space-y-5 lg:col-span-6 ${
                    feature.reverseDesktop
                      ? "lg:order-1 lg:pr-6 xl:pr-12"
                      : "lg:order-2 lg:pl-6 xl:pl-12"
                  }`}
                >
                  <h2 className="text-2xl sm:text-3xl lg:text-[2.25rem] font-bricolage font-normal leading-[1.22] text-[#213f66] tracking-tight">
                    {feature.title}
                  </h2>

                  <p className="text-base sm:text-lg lg:text-[1.25rem] font-poppins text-[#445973] leading-[1.5] max-w-xl">
                    {feature.description}
                  </p>

                  {feature.linkText && feature.linkHref && (
                    <div className="pt-2">
                      {feature.isExternal ? (
                        <a
                          href={feature.linkHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 text-base sm:text-lg lg:text-[1.25rem] font-medium text-[#007990] hover:text-[#213f66] group transition-colors"
                        >
                          <span>{feature.linkText}</span>
                          <svg
                            className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <polyline points="9 18 15 12 9 6" />
                          </svg>
                        </a>
                      ) : (
                        <Link
                          href={feature.linkHref}
                          className="inline-flex items-center gap-2 text-base sm:text-lg lg:text-[1.25rem] font-medium text-[#007990] hover:text-[#213f66] group transition-colors"
                        >
                          <span>{feature.linkText}</span>
                          <svg
                            className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <polyline points="9 18 15 12 9 6" />
                          </svg>
                        </Link>
                      )}
                    </div>
                  )}
                </motion.div>
              </div>
            </div>
          </section>
        ))}
      </div>

      <BookModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    </>
  );
}