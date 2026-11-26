import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SectionBadge } from "@/components/ui/SectionBadge";
import { Button } from "@/components/ui/Button";
import { doctorsData } from "@/data/doctorsData";
import { GlobalCtaSection } from "@/components/sections/GlobalCtaSection";

interface PageProps {
  params: { slug: string };
}

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export function generateStaticParams() {
  return doctorsData.map((d) => ({ slug: d.slug }));
}

export default function DoctorDetailPage({ params }: PageProps) {
  const doctor = doctorsData.find((d) => d.slug === params.slug);

  if (!doctor) {
    notFound();
  }

  return (
    <div className="pt-28 sm:pt-36">
      {/* Header */}
      <section className="py-16 sm:py-24 bg-containerBg border-b border-stroke/40">
        <div className="max-w-[81rem] mx-auto px-4 sm:px-8 lg:px-12 space-y-6">
          <div className="flex items-center gap-3">
            <Link href="/" className="text-sm font-poppins text-paragraph hover:text-primary">
              Home
            </Link>
            <span className="text-paragraph/40">/</span>
            <span className="text-sm font-semibold text-primary font-poppins">{doctor.name}</span>
          </div>

          <div className="max-w-3xl space-y-4">
            <SectionBadge>CERTIFIED CLINICAL SPECIALIST</SectionBadge>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-medium text-primary font-bricolage leading-tight">
              {doctor.name}
            </h1>
            <p className="text-lg font-semibold text-secondary-hover font-poppins">
              {doctor.role}
            </p>
          </div>
        </div>
      </section>

      {/* Main Details */}
      <section className="py-20 sm:py-28 bg-white">
        <div className="max-w-[81rem] mx-auto px-4 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left Doctor Photo */}
            <div className="lg:col-span-5 space-y-6">
              <div className="relative aspect-[416/427] rounded-3xl overflow-hidden border border-stroke/70 shadow-xl bg-neutral-100">
                <Image
                  src={doctor.image}
                  alt={doctor.name}
                  fill
                  priority
                  className="object-cover object-top"
                />
              </div>

              {/* Booking Card */}
              <div className="bg-containerBg p-6 sm:p-8 rounded-2xl border border-stroke/70 space-y-4">
                <h3 className="text-xl font-medium text-primary font-bricolage">
                  Consult With {doctor.name}
                </h3>
                <p className="text-sm text-paragraph font-poppins">
                  Available for in-clinic evaluations and telehealth appointments.
                </p>
                <div className="pt-2">
                  <Button href="/book-appointment" variant="primary" className="w-full justify-center">
                    Book an Appointment
                  </Button>
                </div>
              </div>
            </div>

            {/* Right Information */}
            <div className="lg:col-span-7 space-y-10">
              <div className="space-y-4">
                <h2 className="text-2xl sm:text-3xl font-medium text-primary font-bricolage">
                  Professional Biography
                </h2>
                <p className="text-base sm:text-lg text-paragraph font-poppins leading-relaxed">
                  {doctor.bio}
                </p>
                <div className="pt-2">
                  <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary font-semibold text-xs font-poppins">
                    {doctor.experience}
                  </span>
                </div>
              </div>

              {/* Education & Qualifications */}
              {doctor.education && (
                <div className="space-y-4 pt-6 border-t border-stroke/60">
                  <h3 className="text-xl font-medium text-primary font-bricolage">
                    Education & Credentials
                  </h3>
                  <ul className="space-y-2.5 font-poppins text-sm sm:text-base text-darkBlack">
                    {doctor.education.map((edu, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <span className="w-2 h-2 rounded-full bg-secondary mt-2 flex-shrink-0"></span>
                        <span>{edu}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Specialties */}
              {doctor.specialties && (
                <div className="space-y-4 pt-6 border-t border-stroke/60">
                  <h3 className="text-xl font-medium text-primary font-bricolage">
                    Areas of Expertise
                  </h3>
                  <div className="flex flex-wrap gap-2.5">
                    {doctor.specialties.map((spec, i) => (
                      <span
                        key={i}
                        className="px-4 py-2 rounded-xl bg-containerBg border border-stroke/70 text-sm font-poppins text-primary font-medium"
                      >
                        {spec}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <GlobalCtaSection />
    </div>
  );
}
