import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SectionBadge } from "@/components/ui/SectionBadge";
import { Button } from "@/components/ui/Button";
import { servicesData } from "@/data/servicesData";
import { GlobalCtaSection } from "@/components/sections/GlobalCtaSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildPageMetadata, buildServiceJsonLd } from "@/lib/seo";

interface PageProps {
  params: { slug: string };
}

export function generateStaticParams() {
  return servicesData.map((s) => ({ slug: s.slug }));
}

export function generateMetadata({ params }: PageProps): Metadata {
  const service = servicesData.find((s) => s.slug === params.slug);
  if (!service) {
    return buildPageMetadata({
      title: "Service Not Found",
      description: "The requested medical service could not be found.",
      path: `/service/${params.slug}`,
      noIndex: true,
    });
  }

  return buildPageMetadata({
    title: `${service.title} — Clinical Care & Booking`,
    description: service.fullDescription || service.description,
    path: `/service/${service.slug}`,
    ogImage: service.image,
    keywords: [
      service.title,
      "Mello Health services",
      "home diagnostic care Mumbai",
      ...(service.features || []),
    ],
  });
}

export default function ServiceDetailPage({ params }: PageProps) {
  const service = servicesData.find((s) => s.slug === params.slug);

  if (!service) {
    notFound();
  }

  return (
    <div className="pt-28 sm:pt-36">
      <JsonLd data={buildServiceJsonLd(service)} />
      {/* Header */}
      <section className="py-16 sm:py-24 bg-containerBg border-b border-stroke/40">
        <div className="max-w-[81rem] mx-auto px-4 sm:px-8 lg:px-12 space-y-6">
          <div className="flex items-center gap-3">
            <Link href="/services" className="text-sm font-poppins text-paragraph hover:text-primary">
              Services
            </Link>
            <span className="text-paragraph/40">/</span>
            <span className="text-sm font-semibold text-primary font-poppins">{service.title}</span>
          </div>

          <div className="max-w-3xl space-y-4">
            <SectionBadge>SPECIALIZED CLINICAL SERVICE</SectionBadge>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-medium text-primary font-bricolage leading-tight">
              {service.title}
            </h1>
            <p className="text-base sm:text-lg text-paragraph font-poppins leading-relaxed">
              {service.description}
            </p>
          </div>
        </div>
      </section>

      {/* Main Details */}
      <section className="py-20 sm:py-28 bg-white">
        <div className="max-w-[81rem] mx-auto px-4 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left Image & Stats */}
            <div className="lg:col-span-6 space-y-6">
              <div className="relative aspect-[4/3] rounded-3xl overflow-hidden border border-stroke/70 shadow-lg">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className="object-cover"
                />
              </div>

              <div className="bg-containerBg p-6 rounded-2xl border border-stroke/60 space-y-3">
                <h3 className="text-base font-semibold text-darkBlack font-poppins">
                  Book Care for This Specialty
                </h3>
                <p className="text-sm text-paragraph font-poppins">
                  Our medical staff is available six days a week for both in-person visits and telehealth consultations.
                </p>
                <div className="pt-2">
                  <Button
                    href={`/book-appointment?selected=${encodeURIComponent(`Service: ${service.title}`)}`}
                    variant="primary"
                  >
                    Schedule {service.title}
                  </Button>
                </div>
              </div>
            </div>

            {/* Right Copy */}
            <div className="lg:col-span-6 space-y-8">
              <div className="space-y-4">
                <h2 className="text-2xl sm:text-3xl font-medium text-primary font-bricolage">
                  Overview & Clinical Philosophy
                </h2>
                <p className="text-base text-paragraph font-poppins leading-relaxed">
                  {service.fullDescription}
                </p>
                <p className="text-base text-paragraph font-poppins leading-relaxed">
                  At Mello Health, our approach emphasizes preventive monitoring, individualized diagnostic evaluation, and transparent doctor-patient communication. Whether you require acute intervention or long-term wellness strategy, we tailor our medical plans to your lifestyle.
                </p>
              </div>

              {service.features && (
                <div className="space-y-4 pt-4 border-t border-stroke/60">
                  <h3 className="text-xl font-medium text-primary font-bricolage">
                    Included Treatments & Procedures
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {service.features.map((feature, i) => (
                      <div
                        key={i}
                        className="p-4 rounded-xl bg-containerBg border border-stroke/60 flex items-start gap-3 text-sm font-poppins text-darkBlack"
                      >
                        <span className="text-secondary font-bold text-base mt-0.5">✓</span>
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <FaqSection />

      {/* Global CTA */}
      <GlobalCtaSection />
    </div>
  );
}
