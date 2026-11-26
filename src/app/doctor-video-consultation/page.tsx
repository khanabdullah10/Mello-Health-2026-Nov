import React from "react";
import type { Metadata } from "next";
import { DoctorVideoConsultationView } from "@/components/sections/DoctorVideoConsultationView";
import { JsonLd } from "@/components/seo/JsonLd";
import { VIDEO_CONSULTATION_SPECIALTIES } from "@/data/directoryServicesData";
import {
  buildBreadcrumbJsonLd,
  buildDirectoryItemListJsonLd,
  buildPageMetadata,
} from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Online Doctor Video Consultation — 15 Medical Specialties",
  description:
    "Book online video consultations with experienced specialists in General Medicine, Cardiology, Endocrinology, Gynaecology, Paediatrics, Orthopaedics, and more via Mello Health.",
  path: "/doctor-video-consultation",
  keywords: [
    "doctor video consultation online",
    "online cardiologist consultation",
    "teleconsultation Mumbai doctors",
    "post lab report doctor review",
  ],
});

export default function DoctorVideoConsultationPage() {
  return (
    <>
      <JsonLd
        data={[
          buildBreadcrumbJsonLd([
            { name: "Home", path: "/" },
            {
              name: "Doctor Video Consultation",
              path: "/doctor-video-consultation",
            },
          ]),
          buildDirectoryItemListJsonLd({
            name: "Mello Health Video Consultation Specialties",
            description:
              "Online medical specialties for diagnostic report review and primary specialist care.",
            path: "/doctor-video-consultation",
            items: VIDEO_CONSULTATION_SPECIALTIES.map((spec) => ({
              name: spec.title,
              description: spec.focus,
            })),
          }),
        ]}
      />
      <DoctorVideoConsultationView />
    </>
  );
}
