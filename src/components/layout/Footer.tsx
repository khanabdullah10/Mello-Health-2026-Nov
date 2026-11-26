"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  MelloHealthLogo,
  ScallopedBadge,
  FacebookIcon,
  InstagramIcon,
  LinkedinIcon,
  WhatsAppIcon,
} from "../icons/Icons";
import { Mail, Phone } from "lucide-react";
import { MELLO_CONTACT } from "@/data/contactInfo";
import { BookModal } from "./BookModal";

export function Footer() {
  const [bookModalOpen, setBookModalOpen] = useState(false);

  const quickLinks = [
    { label: "Home", href: "/" },
    { label: "About", href: "/about-us" },
    { label: "Services", href: "/services" },
    { label: "Blog", href: "/blog" },
    { label: "Contact", href: "/contact-us" },
  ];

  const utilityLinks = [
    { label: "Non Pathology Services", href: "/non-pathology-services" },
    { label: "Available Locations", href: "/available-locations" },
    { label: "Doctor Video Consultation", href: "/doctor-video-consultation" },
    { label: "Book Appointment", href: "/book-appointment" },
    { label: "Privacy Policy", href: "/legal/privacy-policy" },
  ];

  return (
    <>
      <footer className="footer bg-white">
        {/* Giant Top Brand Mark Graphic on White Background matching architectural layout */}
        <div className="footer_top-image-container max-w-[64rem] mx-auto px-4 pt-14 sm:pt-20 pb-0 flex justify-center items-end overflow-hidden">
          <div className="inline-flex items-center justify-center gap-3 sm:gap-5 select-none pointer-events-none translate-y-[0.06em]">
            <Image
              src="/images/mello-health-mark.png"
              alt=""
              width={205}
              height={240}
              className="h-[clamp(1.85rem,7.5vw,5.75rem)] w-auto object-contain mb-1 sm:mb-2"
              priority
            />
            <span
              aria-label="Mello Health"
              className="font-bricolage font-semibold tracking-[-0.04em] leading-[0.82] text-[clamp(2.05rem,9.2vw,6.8rem)] whitespace-nowrap"
            >
              <span className="text-primary">Mello</span>
              <span className="text-secondary">Health</span>
            </span>
          </div>
        </div>

        {/* Main Dark Green Section Wrapper */}
        <div className="footer_section-wrapper bg-primary text-white pt-0 pb-24 sm:pb-24 relative overflow-hidden">
          {/* Footer Infinite Marquee Ticker with Lime Pill Buttons */}
          <div className="footer_marquee-wrapper border-y border-white/10 py-5 mb-16 overflow-hidden bg-transparent">
            <div
              id="footer-marquee"
              className="animate-infinite-marquee flex items-center gap-10 whitespace-nowrap cursor-pointer"
              onClick={() => setBookModalOpen(true)}
            >
              {[...Array(12)].map((_, i) => (
                <React.Fragment key={i}>
                  <div className="inline-flex items-center gap-3 bg-secondary hover:bg-secondary-hover text-primary font-bricolage text-base sm:text-lg font-medium px-6 py-3 rounded-full transition-all shadow-sm">
                    <span>Book Appointment Now</span>
                    <div className="w-6 h-6 rounded-full bg-primary text-secondary flex items-center justify-center flex-shrink-0">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                        className="w-3.5 h-3.5"
                      >
                        <path
                          fillRule="evenodd"
                          d="M7.21 14.77a.75.75 0 01.02-1.06L11.168 10 7.23 6.29a.75.75 0 111.04-1.08l4.5 4.25a.75.75 0 010 1.08l-4.5 4.25a.75.75 0 01-1.06-.02z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                  </div>
                  <span className="w-6 h-6 flex items-center justify-center text-secondary flex-shrink-0">
                    <ScallopedBadge className="w-6 h-6 text-secondary" />
                  </span>
                </React.Fragment>
              ))}
            </div>
          </div>

        {/* 3-Column Main Content Grid with expanding dividers (Webflow a-19) */}
        <div className="relative z-10 max-w-[81rem] mx-auto px-4 sm:px-8 lg:px-12 pb-16">
          <div className="grid grid-cols-1 md:grid-cols-[1fr_1.5px_1.5fr_1.5px_1fr] gap-8 md:gap-10 items-start">
            {/* Col 1: Quick Links */}
            <div>
              <div className="flex items-center gap-2 mb-6">
                <span className="w-2 h-2 rounded-full bg-secondary" />
                <h4 className="text-base font-medium text-white font-bricolage">
                  Quick Links
                </h4>
              </div>
              <ul className="space-y-3 font-poppins text-sm">
                {quickLinks.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-white/80 hover:text-secondary hover:translate-x-1 inline-block transition-all"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Vertical Divider 1 with Webflow a-19 animation */}
            <motion.div
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.8, ease: "easeOut" }}
              className="footer_divider hidden md:block w-[1.5px] h-full min-h-[200px] bg-gradient-to-b from-transparent via-[#9ce069] to-transparent opacity-40 origin-top"
            />

            {/* Col 2: Brand Summary & Social Media matching Image 5 & ss2 */}
            <div className="flex flex-col items-start md:items-center text-left md:text-center space-y-6">
              <div className="flex items-center gap-2">
                <MelloHealthLogo className="h-10 sm:h-11 w-auto" theme="dark" />
              </div>
              <p className="text-white/80 text-sm font-poppins max-w-sm leading-relaxed">
                Mello Health provides trusted, NABL-certified diagnostics, home sample collection, and doctor consultations — from lab to doctor, all in one.
              </p>

              {/* Direct Contact Info from mellohealth.in */}
              <div className="flex flex-wrap items-center justify-start md:justify-center gap-x-5 gap-y-2 text-xs sm:text-sm font-poppins text-white/90">
                <a
                  href={MELLO_CONTACT.phoneHref}
                  className="inline-flex items-center gap-1.5 hover:text-secondary transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-secondary shrink-0" />
                  <span>{MELLO_CONTACT.phoneDisplay}</span>
                </a>
                <a
                  href={MELLO_CONTACT.emailHref}
                  className="inline-flex items-center gap-1.5 hover:text-secondary transition-colors"
                >
                  <Mail className="w-3.5 h-3.5 text-secondary shrink-0" />
                  <span>{MELLO_CONTACT.email}</span>
                </a>
              </div>

              <div className="flex items-center gap-3 pt-1">
                <a
                  href={MELLO_CONTACT.socials.facebook}
                  target="_blank"
                  rel="noreferrer"
                  className="w-11 h-11 rounded-full border border-secondary text-secondary hover:bg-secondary hover:text-primary flex items-center justify-center transition-all"
                  aria-label="Mello Health on Facebook"
                >
                  <FacebookIcon className="w-4 h-4" />
                </a>
                <a
                  href={MELLO_CONTACT.socials.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="w-11 h-11 rounded-full border border-secondary text-secondary hover:bg-secondary hover:text-primary flex items-center justify-center transition-all"
                  aria-label="Mello Health on Instagram"
                >
                  <InstagramIcon className="w-4 h-4" />
                </a>
                <a
                  href={MELLO_CONTACT.socials.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="w-11 h-11 rounded-full border border-secondary text-secondary hover:bg-secondary hover:text-primary flex items-center justify-center transition-all"
                  aria-label="Mello Health on LinkedIn"
                >
                  <LinkedinIcon className="w-4 h-4" />
                </a>
                <a
                  href={MELLO_CONTACT.whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="w-11 h-11 rounded-full border border-secondary text-secondary hover:bg-secondary hover:text-primary flex items-center justify-center transition-all"
                  aria-label="Chat with Mello Health on WhatsApp"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Vertical Divider 2 with Webflow a-19 animation */}
            <motion.div
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.8, ease: "easeOut" }}
              className="footer_divider hidden md:block w-[1.5px] h-full min-h-[200px] bg-gradient-to-b from-transparent via-[#9ce069] to-transparent opacity-40 origin-top"
            />

            {/* Col 3: Resources */}
            <div className="md:text-right">
              <div className="flex items-center gap-2 mb-6 md:justify-end">
                <span className="w-2 h-2 rounded-full bg-secondary" />
                <h4 className="text-base font-medium text-white font-bricolage">
                  Resources
                </h4>
              </div>
              <ul className="space-y-3 font-poppins text-sm">
                {utilityLinks.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-white/80 hover:text-secondary hover:translate-x-0.5 inline-block transition-all"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="relative z-10 max-w-[81rem] mx-auto px-4 sm:px-8 lg:px-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between text-xs text-white/70 font-poppins gap-4">
          <div>© 2025 Mello Health. All rights reserved.</div>
          <div className="text-white/80">
            Design and developed by{" "}
            <span className="text-secondary font-medium">Khan Developer</span>
          </div>
        </div>

        {/* Bottom Arch Vector Equalizer Graphic (Webflow .footer_bottom-vector-wrapper) matching ss2 */}
        <div className="footer_bottom-vector-wrapper absolute inset-x-0 -bottom-64 sm:-bottom-72 md:-bottom-96 lg:-bottom-[26rem] pointer-events-none z-0 flex justify-center overflow-hidden opacity-90">
          <div className="w-full max-w-[81rem] px-4 sm:px-8 lg:px-12 flex justify-center">
            <Image
              src="/images/footer-bottom-vector.svg"
              alt=""
              width={1296}
              height={799}
              className="w-full max-w-[1296px] h-auto object-cover object-top select-none pointer-events-none"
            />
          </div>
        </div>
      </div>
    </footer>

      <BookModal isOpen={bookModalOpen} onClose={() => setBookModalOpen(false)} />
    </>
  );
}
