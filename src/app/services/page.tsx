import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SectionBadge } from "@/components/ui/SectionBadge";
import { ArrowRightCircle } from "@/components/icons/Icons";
import { servicesData } from "@/data/servicesData";
import { WhyChooseUsSection } from "@/components/sections/WhyChooseUsSection";
import { GlobalCtaSection } from "@/components/sections/GlobalCtaSection";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  buildBreadcrumbJsonLd,
  buildDirectoryItemListJsonLd,
  buildPageMetadata,
} from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Medical & Diagnostic Services",
  description:
    "Explore Mello Health services including General Clinic Care, Pharmacy & Medication, NABL Diagnostic Tests, and Telehealth consultations.",
  path: "/services",
  keywords: [
    "Mello Health medical services",
    "diagnostic test services",
    "telehealth and pharmacy India",
  ],
});

export default function ServicesPage() {
  return (
    <div className="pt-28 sm:pt-36">
      <JsonLd
        data={[
          buildBreadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
          ]),
          buildDirectoryItemListJsonLd({
            name: "Mello Health Medical & Diagnostic Services",
            description: "Core clinical and home healthcare services.",
            path: "/services",
            items: servicesData.map((s) => ({
              name: s.title,
              description: s.description,
            })),
          }),
        ]}
      />
      {/* Header */}
      <section className="py-16 sm:py-24 bg-containerBg border-b border-stroke/40">
        <div className="max-w-[81rem] mx-auto px-4 sm:px-8 lg:px-12 text-center space-y-6">
          <SectionBadge>OUR SERVICES</SectionBadge>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-medium text-primary font-bricolage max-w-3xl mx-auto leading-tight">
            Comprehensive Care Tailored to Your Family
          </h1>
          <p className="text-base sm:text-lg text-paragraph font-poppins max-w-2xl mx-auto leading-relaxed">
            From routine checkups and pediatric visits to chronic condition management, our multidisciplinary team provides total healthcare support.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 sm:py-28 bg-white">
        <div className="max-w-[81rem] mx-auto px-4 sm:px-8 lg:px-12 space-y-12">
          {servicesData.map((service, index) => (
            <div
              key={service.id}
              className="bg-containerBg rounded-3xl p-8 lg:p-12 border border-stroke/70 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center hover:shadow-xl transition-all duration-500"
            >
              <div className="lg:col-span-5 relative aspect-[4/3] rounded-2xl overflow-hidden border border-stroke/60">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-700"
                />
                <span className="absolute top-4 left-4 px-3.5 py-1.5 rounded-full bg-primary text-secondary text-xs font-semibold font-poppins">
                  [ {service.number} ]
                </span>
              </div>

              <div className="lg:col-span-7 space-y-6">
                <div>
                  <h2 className="text-2xl sm:text-3xl font-medium text-primary font-bricolage">
                    {service.title}
                  </h2>
                  <p className="text-base text-paragraph font-poppins mt-2 leading-relaxed">
                    {service.fullDescription || service.description}
                  </p>
                </div>

                {service.features && (
                  <div className="space-y-2">
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-darkBlack font-poppins">
                      Key Highlights & Inclusions:
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm font-poppins text-paragraph">
                      {service.features.map((f, i) => (
                        <div key={i} className="flex items-center gap-2">
                          <span className="text-secondary font-bold">✓</span>
                          <span>{f}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="pt-2">
                  <Link
                    href={`/service/${service.slug}`}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-secondary-hover font-poppins transition-colors"
                  >
                    <span>View Full Service Details</span>
                    <ArrowRightCircle className="w-5 h-5 text-secondary" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Why Choose Us */}
      <WhyChooseUsSection />

      {/* Global CTA */}
      <GlobalCtaSection />
    </div>
  );
}
