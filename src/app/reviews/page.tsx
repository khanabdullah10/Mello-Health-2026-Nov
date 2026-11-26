import React from "react";
import type { Metadata } from "next";
import { ReviewsPageView } from "@/components/sections/ReviewsPageView";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Verified Patient Reviews & Diagnostic Experiences",
  description:
    "Read patient testimonials on Mello Health home blood collection, fast digital NABL lab reports, radiology scans, and doctor consultations across Mumbai & Thane.",
  path: "/reviews",
  keywords: [
    "Mello Health reviews",
    "patient feedback Mumbai diagnostics",
    "home blood test review",
  ],
});

export default function ReviewsPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Reviews", path: "/reviews" },
        ])}
      />
      <ReviewsPageView />
    </>
  );
}
