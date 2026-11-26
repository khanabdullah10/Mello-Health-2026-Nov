import React from "react";
import { SectionBadge } from "@/components/ui/SectionBadge";
import { Button } from "@/components/ui/Button";

export const metadata = {
  title: "Style Guide — Mello Health Design System",
  description: "Comprehensive style guide and design token reference for Mello Health template.",
  robots: { index: false, follow: false },
};

export default function StyleGuidePage() {
  const colors = [
    { name: "Primary Brand", hex: "#044340", bg: "bg-[#044340]", text: "text-white" },
    { name: "Secondary / Accent", hex: "#9ce069", bg: "bg-[#9ce069]", text: "text-[#044340]" },
    { name: "Accent Green Stroke", hex: "#5cae1f", bg: "bg-[#5cae1f]", text: "text-white" },
    { name: "Container / Surface", hex: "#fcfaf7", bg: "bg-[#fcfaf7]", text: "text-[#044340]" },
    { name: "Paragraph / Muted", hex: "#59595d", bg: "bg-[#59595d]", text: "text-white" },
    { name: "Stroke / Border", hex: "#cbcbcb", bg: "bg-[#cbcbcb]", text: "text-black" },
    { name: "Neutral Dark Black", hex: "#040404", bg: "bg-[#040404]", text: "text-white" },
  ];

  return (
    <div className="pt-28 sm:pt-36 pb-24 bg-white">
      <section className="py-16 sm:py-24 bg-containerBg border-b border-stroke/40">
        <div className="max-w-[81rem] mx-auto px-4 sm:px-8 lg:px-12 text-center space-y-4">
          <SectionBadge>DESIGN SYSTEM REFERENCE</SectionBadge>
          <h1 className="text-4xl sm:text-5xl font-medium text-primary font-bricolage">
            Mello Health Style Guide
          </h1>
          <p className="text-base text-paragraph font-poppins max-w-xl mx-auto">
            Typography hierarchy, color palette, component variants, and layout rules replicating the Webflow template.
          </p>
        </div>
      </section>

      <div className="max-w-[81rem] mx-auto px-4 sm:px-8 lg:px-12 py-16 space-y-20">
        {/* Colors */}
        <div className="space-y-6">
          <h2 className="text-2xl font-medium text-primary font-bricolage border-b border-stroke pb-3">
            01. Color Palette Tokens
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
            {colors.map((c) => (
              <div
                key={c.name}
                className="rounded-2xl border border-stroke/70 overflow-hidden shadow-xs"
              >
                <div className={`h-24 ${c.bg} flex items-end p-4`}>
                  <span className={`text-xs font-mono font-bold ${c.text}`}>{c.hex}</span>
                </div>
                <div className="p-4 bg-white space-y-1">
                  <div className="text-sm font-semibold text-darkBlack font-poppins">{c.name}</div>
                  <div className="text-xs text-paragraph font-mono">{c.hex}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Typography */}
        <div className="space-y-8">
          <h2 className="text-2xl font-medium text-primary font-bricolage border-b border-stroke pb-3">
            02. Typography Hierarchy
          </h2>

          <div className="space-y-8">
            <div className="border border-stroke/60 rounded-2xl p-6 space-y-2">
              <span className="text-xs font-mono text-paragraph uppercase">
                Display H1 — Bricolage Grotesque (4.8125rem / 77px)
              </span>
              <h1 className="text-4xl sm:text-6xl lg:text-[4.8125rem] font-medium leading-[1.1] text-primary font-bricolage">
                Trustworthy Care for You
              </h1>
            </div>

            <div className="border border-stroke/60 rounded-2xl p-6 space-y-2">
              <span className="text-xs font-mono text-paragraph uppercase">
                Section H2 — Bricolage Grotesque (4rem / 64px)
              </span>
              <h2 className="text-3xl sm:text-5xl font-medium leading-[1.2] text-primary font-bricolage">
                What Our Patients Say
              </h2>
            </div>

            <div className="border border-stroke/60 rounded-2xl p-6 space-y-2">
              <span className="text-xs font-mono text-paragraph uppercase">
                Subsection H3 — Bricolage Grotesque (3rem / 48px)
              </span>
              <h3 className="text-2xl sm:text-4xl font-medium text-primary font-bricolage">
                Complete Care for Your Everyday Health Needs
              </h3>
            </div>

            <div className="border border-stroke/60 rounded-2xl p-6 space-y-2">
              <span className="text-xs font-mono text-paragraph uppercase">
                Body Large — Poppins Regular (1.125rem / 18px)
              </span>
              <p className="text-lg text-paragraph font-poppins leading-relaxed">
                Because Your Health Deserves Care, Not Compromise. Get comprehensive health services from the comfort of your home.
              </p>
            </div>

            <div className="border border-stroke/60 rounded-2xl p-6 space-y-2">
              <span className="text-xs font-mono text-paragraph uppercase">
                Body Regular — Poppins Regular (1rem / 16px, #59595d)
              </span>
              <p className="text-base text-paragraph font-poppins leading-relaxed">
                At Mello Health, we provide compassionate, reliable medical services tailored to individuals and families with modern clinical standards.
              </p>
            </div>
          </div>
        </div>

        {/* Buttons & Interactive Elements */}
        <div className="space-y-6">
          <h2 className="text-2xl font-medium text-primary font-bricolage border-b border-stroke pb-3">
            03. Button Variants
          </h2>
          <div className="flex flex-wrap items-center gap-6">
            <Button variant="primary">Primary Button</Button>
            <Button variant="outline">Outline Button</Button>
            <Button variant="dark">Dark Button</Button>
            <Button variant="white" className="border border-stroke">
              White Button
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
