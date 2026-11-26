import React from "react";
import type { Metadata } from "next";
import { AvailableLocationsView } from "@/components/sections/AvailableLocationsView";
import { JsonLd } from "@/components/seo/JsonLd";
import { AVAILABLE_LOCATIONS } from "@/data/directoryServicesData";
import {
  buildBreadcrumbJsonLd,
  buildDirectoryItemListJsonLd,
  buildPageMetadata,
} from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Diagnostic Center Locations Across Mumbai, Navi Mumbai & Thane",
  description:
    "Locate Mello Health partner imaging and non-pathology diagnostic centers across Chembur, Vashi, Ghatkopar, Thane, Dadar, Andheri, Borivali & South Mumbai, plus 100% home blood sample collection.",
  path: "/available-locations",
  keywords: [
    "Mello Health diagnostic centers",
    "diagnostic center Chembur",
    "radiology center Vashi Navi Mumbai",
    "diagnostic center Thane West",
    "home sample collection Mumbai",
  ],
});

export default function AvailableLocationsPage() {
  return (
    <>
      <JsonLd
        data={[
          buildBreadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Available Locations", path: "/available-locations" },
          ]),
          buildDirectoryItemListJsonLd({
            name: "Mello Health Partner Diagnostic Locations",
            description:
              "Verified partner diagnostic centers across Mumbai, Navi Mumbai, and Thane.",
            path: "/available-locations",
            items: AVAILABLE_LOCATIONS.map((loc) => ({
              name: `${loc.name} (${loc.areaLabel})`,
              description: `${loc.services} | Timings: ${loc.timings}`,
            })),
          }),
        ]}
      />
      <AvailableLocationsView />
    </>
  );
}
