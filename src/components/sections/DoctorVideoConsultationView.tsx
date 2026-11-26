"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Activity,
  Apple,
  Baby,
  Bone,
  Droplet,
  Dumbbell,
  Ear,
  FileText,
  HeartPulse,
  Leaf,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Sun,
  UserCheck,
  Video,
  Wind,
  type LucideIcon,
} from "lucide-react";
import { SectionBadge } from "@/components/ui/SectionBadge";
import { BookModal } from "@/components/layout/BookModal";
import { GlobalCtaSection } from "@/components/sections/GlobalCtaSection";
import {
  VIDEO_CONSULTATION_SPECIALTIES,
  type ConsultationSpecialty,
} from "@/data/directoryServicesData";

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

const SPECIALTY_ICONS: Record<ConsultationSpecialty["iconKey"], LucideIcon> = {
  general: Stethoscope,
  cardiology: HeartPulse,
  diabetesMellitus: Droplet,
  nutrition: Apple,
  dermatology: Sun,
  endocrinology: Sparkles,
  ent: Ear,
  gynaecology: UserCheck,
  paediatrics: Baby,
  respiratory: Wind,
  urology: ShieldCheck,
  varicose: Activity,
  orthopaedics: Bone,
  homeopathy: Leaf,
  physiotherapy: Dumbbell,
};

/**
 * Dedicated Doctor Video Consultation page displaying Mello Health's 15 online
 * specialist consultation departments with instant appointment booking.
 */
export function DoctorVideoConsultationView() {
  const [modalOpen, setModalOpen] = useState(false);
  const [bookingNotes, setBookingNotes] = useState("");

  const handleBookConsultation = (specialty?: ConsultationSpecialty) => {
    setBookingNotes(
      specialty
        ? `Doctor Video Consultation — Specialty: ${specialty.title} (${specialty.subtitle})`
        : "Doctor Video Consultation Request"
    );
    setModalOpen(true);
  };

  return (
    <>
      <div className="pt-28 sm:pt-36">
        {/* Hero Header */}
        <section className="py-16 sm:py-24 bg-containerBg border-b border-stroke/40">
          <div className="max-w-[81rem] mx-auto px-4 sm:px-8 lg:px-12 text-center space-y-5">
            <SectionBadge>ONLINE SPECIALIST CARE</SectionBadge>
            <h1 className="text-4xl sm:text-5xl lg:text-[3.25rem] font-semibold text-primary font-bricolage max-w-4xl mx-auto leading-[1.14] tracking-[-0.02em]">
              Doctor Video{" "}
              <span className="inline-block px-3 py-0.5 rounded-xl bg-gradient-to-r from-secondary via-secondary/65 to-transparent text-primary">
                Consultation
              </span>
            </h1>
            <p className="text-base sm:text-lg text-paragraph font-poppins max-w-2xl mx-auto leading-relaxed">
              Consult with qualified specialists from the comfort of your home—ideal for diagnostic report reviews, second opinions, and personalized treatment guidance.
            </p>

            <div className="pt-2 flex flex-wrap items-center justify-center gap-3 text-xs sm:text-sm font-poppins">
              <span className="inline-flex items-center gap-2 rounded-full bg-white border border-stroke/70 px-4 py-2 text-primary font-medium shadow-xs">
                <Video className="w-4 h-4 text-accentGreen" />
                <span>Private Video Consultations</span>
              </span>
              <span className="inline-flex items-center gap-2 rounded-full bg-white border border-stroke/70 px-4 py-2 text-primary font-medium shadow-xs">
                <FileText className="w-4 h-4 text-accentGreen" />
                <span>Digital Report Review &amp; Advice</span>
              </span>
            </div>
          </div>
        </section>

        {/* 10 Specialties Grid */}
        <section className="py-20 sm:py-24 bg-white border-b border-stroke/40">
          <div className="max-w-[81rem] mx-auto px-4 sm:px-8 lg:px-12">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
              <div>
                <h2 className="text-2xl sm:text-3xl lg:text-[2.25rem] font-semibold font-bricolage text-primary">
                  Choose a Medical Specialty
                </h2>
                <p className="mt-2 text-sm sm:text-base font-poppins text-paragraph">
                  Connect one-on-one across {VIDEO_CONSULTATION_SPECIALTIES.length} clinical specialties without commute or waiting rooms.
                </p>
              </div>
              <span className="text-xs font-semibold uppercase tracking-[0.08em] text-accentGreen font-poppins shrink-0">
                {VIDEO_CONSULTATION_SPECIALTIES.length} Specialties Available
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {VIDEO_CONSULTATION_SPECIALTIES.map((spec, idx) => {
                const Icon = SPECIALTY_ICONS[spec.iconKey];
                return (
                  <motion.div
                    key={spec.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: "some" }}
                    transition={{ duration: 0.5, ease: EASE_OUT, delay: 0.04 * (idx % 3) }}
                    className="group flex flex-col justify-between h-full rounded-3xl bg-white border border-stroke/70 p-6 shadow-[0_4px_18px_rgba(4,67,64,0.04)] transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/45 hover:shadow-[0_14px_30px_rgba(4,67,64,0.10)]"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-4">
                        <div className="w-12 h-12 rounded-2xl bg-[#edf6ef] border border-primary/15 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-secondary transition-colors">
                          <Icon className="w-6 h-6" strokeWidth={1.85} />
                        </div>
                        <span className="rounded-full bg-containerBg border border-stroke/60 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.06em] font-poppins text-accentGreen">
                          Online Video
                        </span>
                      </div>

                      <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-paragraph/70 font-poppins">
                        {spec.subtitle}
                      </p>
                      <h3 className="mt-1 text-lg sm:text-xl font-semibold font-bricolage text-primary leading-snug">
                        {spec.title}
                      </h3>
                      <p className="mt-2 text-xs sm:text-sm font-poppins text-paragraph leading-relaxed">
                        {spec.focus}
                      </p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-stroke/40">
                      <button
                        type="button"
                        onClick={() => handleBookConsultation(spec)}
                        className="w-full rounded-full bg-primary text-white hover:bg-secondary hover:text-primary-dark py-2.5 px-4 text-xs sm:text-sm font-semibold font-poppins transition-all cursor-pointer"
                      >
                        Consult Online
                      </button>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        <GlobalCtaSection />
      </div>

      <BookModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        defaultNotes={bookingNotes}
      />
    </>
  );
}
