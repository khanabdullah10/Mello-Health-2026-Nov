import React from "react";
import type { Metadata } from "next";
import { SectionBadge } from "@/components/ui/SectionBadge";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Privacy Policy & Patient Data Confidentiality",
  description:
    "Read how Mello Health protects patient personal health records, test reports, and booking data.",
  path: "/legal/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <div className="pt-28 sm:pt-36 pb-24 bg-white">
      <section className="py-16 sm:py-24 bg-containerBg border-b border-stroke/40">
        <div className="max-w-[81rem] mx-auto px-4 sm:px-8 lg:px-12 text-center space-y-4">
          <SectionBadge>PRIVACY & COMPLIANCE</SectionBadge>
          <h1 className="text-4xl sm:text-5xl font-medium text-primary font-bricolage">
            Privacy Policy & HIPAA Notice
          </h1>
          <p className="text-base text-paragraph font-poppins max-w-xl mx-auto">
            How Mello Health protects your personal health information and privacy.
          </p>
        </div>
      </section>

      <div className="max-w-3xl mx-auto px-4 sm:px-8 py-16 space-y-8 font-poppins text-paragraph text-sm sm:text-base leading-relaxed">
        <div className="space-y-3">
          <h2 className="text-2xl font-medium text-primary font-bricolage">1. Information We Collect</h2>
          <p>
            When booking an appointment or contacting Mello Health, we collect necessary contact information (name, email, phone number) and preferred medical consultation topics to coordinate your clinical appointments.
          </p>
        </div>

        <div className="space-y-3">
          <h2 className="text-2xl font-medium text-primary font-bricolage">2. HIPAA & Health Data Protection</h2>
          <p>
            Protected Health Information (PHI) is handled strictly in adherence to HIPAA standards and regulations. We employ end-to-end encryption for virtual consultations, electronic records, and laboratory communications.
          </p>
        </div>

        <div className="space-y-3">
          <h2 className="text-2xl font-medium text-primary font-bricolage">3. Contacting Our Privacy Officer</h2>
          <p>
            If you have questions regarding your data or wish to request copies of your medical records, please email connect@mellohealth.in or call +91 9594702242.
          </p>
        </div>
      </div>
    </div>
  );
}
