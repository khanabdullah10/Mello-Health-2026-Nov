import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Book Diagnostic Test or Appointment Online",
  description:
    "Schedule your home blood sample collection, diagnostic test, preventive health panel, or doctor consultation with Mello Health in seconds.",
  path: "/book-appointment",
  keywords: [
    "book blood test online",
    "home sample collection booking",
    "Mello Health appointment",
    "diagnostic test booking Mumbai",
  ],
});

export default function BookAppointmentLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Book Appointment", path: "/book-appointment" },
        ])}
      />
      {children}
    </>
  );
}
