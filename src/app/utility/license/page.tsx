import React from "react";
import { SectionBadge } from "@/components/ui/SectionBadge";

export const metadata = {
  title: "Licenses — Mello Health",
  robots: { index: false, follow: false },
};

export default function LicensePage() {
  return (
    <div className="pt-28 sm:pt-36 pb-24 bg-white">
      <section className="py-16 sm:py-24 bg-containerBg border-b border-stroke/40">
        <div className="max-w-[81rem] mx-auto px-4 sm:px-8 lg:px-12 text-center space-y-4">
          <SectionBadge>LEGAL & ASSETS</SectionBadge>
          <h1 className="text-4xl sm:text-5xl font-medium text-primary font-bricolage">
            Licenses & Attribution
          </h1>
          <p className="text-base text-paragraph font-poppins max-w-xl mx-auto">
            All photography, typography, icons, and illustrations utilized in the Mello Health template.
          </p>
        </div>
      </section>

      <div className="max-w-3xl mx-auto px-4 sm:px-8 py-16 space-y-10 font-poppins text-paragraph text-sm sm:text-base leading-relaxed">
        <div className="space-y-3">
          <h2 className="text-2xl font-medium text-primary font-bricolage">Typography</h2>
          <p>
            The typography used across Mello Health includes <strong>Bricolage Grotesque</strong> and <strong>Poppins</strong>, both available under the open-source SIL Open Font License (OFL) via Google Fonts.
          </p>
        </div>

        <div className="space-y-3">
          <h2 className="text-2xl font-medium text-primary font-bricolage">Photography & Graphics</h2>
          <p>
            All clinical and doctor portrait photography are provided for commercial demonstration and licensed from Unsplash and Freepik under their respective creative common commercial licenses.
          </p>
        </div>

        <div className="space-y-3">
          <h2 className="text-2xl font-medium text-primary font-bricolage">Icons & SVG Assets</h2>
          <p>
            Custom medical crosses, brand marks, and geometric icons were created specifically for Mello Health and are free for commercial customization with this template.
          </p>
        </div>
      </div>
    </div>
  );
}
