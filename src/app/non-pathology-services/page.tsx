import React from "react";
import type { Metadata } from "next";
import { NonPathologyServicesView } from "@/components/sections/NonPathologyServicesView";
import { JsonLd } from "@/components/seo/JsonLd";
import { NON_PATHOLOGY_SERVICES } from "@/data/directoryServicesData";
import {
  buildBreadcrumbJsonLd,
  buildDirectoryItemListJsonLd,
  buildPageMetadata,
} from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Non-Pathology, Radiology & Imaging Scans — MRI, CT, Sonography",
  description:
    "Book Ultrasound Sonography, 2D ECHO, Digital X-Ray, ECG, BMD-DEXA, Mammography, MRI, CT Scan, Nuclear Medicine & TMT across Mello Health Mumbai & Thane centers.",
  path: "/non-pathology-services",
  keywords: [
    "non pathology services Mumbai",
    "Sonography ultrasound Mumbai",
    "2D ECHO test Mumbai",
    "MRI CT scan Navi Mumbai",
    "DEXA scan BMD bone density",
  ],
});

export default function NonPathologyServicesPage() {
  return (
    <>
      <JsonLd
        data={[
          buildBreadcrumbJsonLd([
            { name: "Home", path: "/" },
            {
              name: "Non Pathology Services",
              path: "/non-pathology-services",
            },
          ]),
          buildDirectoryItemListJsonLd({
            name: "Mello Health Non-Pathology & Radiology Modalities",
            description:
              "Imaging, cardiac diagnostics, and specialty scans across Mumbai, Navi Mumbai, and Thane.",
            path: "/non-pathology-services",
            items: NON_PATHOLOGY_SERVICES.map((svc) => ({
              name: `${svc.title} (${svc.subtitle})`,
              description: svc.description,
            })),
          }),
        ]}
      />
      <NonPathologyServicesView />
    </>
  );
}
