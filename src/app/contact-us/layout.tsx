import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Contact Mello Health — Helpline, WhatsApp & Support",
  description:
    "Reach Mello Health on +91 95947 02242 or connect@mellohealth.in for blood test booking, home sample collection, report queries, and clinic coordination.",
  path: "/contact-us",
  keywords: [
    "Contact Mello Health",
    "Mello Health phone number",
    "Mello Health email",
    "home sample collection support Mumbai",
  ],
});

export default function ContactUsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Contact Us", path: "/contact-us" },
        ])}
      />
      {children}
    </>
  );
}
