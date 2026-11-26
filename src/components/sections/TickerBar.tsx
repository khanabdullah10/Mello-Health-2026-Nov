"use client";

import React from "react";
import { motion } from "framer-motion";
import { WebflowMailIcon, WebflowPhoneIcon, ScallopedBadge } from "../icons/Icons";
import { MELLO_CONTACT } from "@/data/contactInfo";

export function TickerBar() {
  const marqueeItems = [
    {
      type: "email",
      label: `Email: ${MELLO_CONTACT.email}`,
      href: MELLO_CONTACT.emailHref,
      Icon: WebflowMailIcon,
    },
    {
      type: "phone",
      label: `Call Us: ${MELLO_CONTACT.phoneDisplay}`,
      href: MELLO_CONTACT.phoneHref,
      Icon: WebflowPhoneIcon,
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.45, ease: [0.25, 1, 0.5, 1] }}
      className="home-hero-marquee-wrapper bg-primary py-7 relative z-10 overflow-hidden"
    >
      <div className="marquee-row animate-infinite-marquee flex items-center gap-10 whitespace-nowrap">
        {/* Render repeated copies to ensure seamless infinite looping */}
        {[...Array(12)].map((_, loopIdx) => (
          <React.Fragment key={loopIdx}>
            {marqueeItems.map((item, itemIdx) => (
              <React.Fragment key={`${loopIdx}-${itemIdx}`}>
                <a
                  href={item.href}
                  className="home-hero-marquee-item flex items-center gap-4 text-white hover:underline transition-colors font-bricolage text-[1.125rem] font-medium leading-[140%]"
                >
                  <span className="home-hero-marquee-icon w-6 h-6 flex items-center justify-center text-white flex-shrink-0">
                    <item.Icon className="w-6 h-6" />
                  </span>
                  <span>{item.label}</span>
                </a>
                <span className="marquee-icon w-6 h-6 flex items-center justify-center text-[#9CE069] flex-shrink-0">
                  <ScallopedBadge className="w-6 h-6 text-[#9CE069]" />
                </span>
              </React.Fragment>
            ))}
          </React.Fragment>
        ))}
      </div>
    </motion.div>
  );
}
