import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Poppins } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SmoothScrollProvider } from "@/components/layout/SmoothScrollProvider";
import { FloatingActionDock } from "@/components/layout/FloatingActionDock";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  DEFAULT_OG_IMAGE,
  SITE_NAME,
  SITE_URL,
  buildOrganizationJsonLd,
  buildWebSiteJsonLd,
} from "@/lib/seo";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-bricolage",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#044340",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} — NABL Home Blood Tests, Diagnostics & Doctor Care`,
    template: `%s | ${SITE_NAME}`,
  },
  description:
    "Book NABL-certified diagnostic blood tests, preventive ProSelf health checkup packages, radiology scans, and specialist video consultations across Mumbai, Navi Mumbai, and Thane with 100% home sample collection.",
  applicationName: SITE_NAME,
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  category: "Health & Medical Diagnostics",
  keywords: [
    "Mello Health",
    "home blood sample collection Mumbai",
    "NABL certified diagnostic lab",
    "full body health checkup packages",
    "ProSelf health packages",
    "radiology MRI CT X-ray Mumbai",
    "doctor video consultation India",
    "preventive diagnostic tests",
    "Navi Mumbai diagnostic center",
    "Thane home blood test",
  ],
  alternates: {
    canonical: "/",
  },
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: `${SITE_NAME} — NABL Home Blood Tests, Diagnostics & Doctor Care`,
    description:
      "NABL-certified home sample collection, transparent diagnostic pricing, non-pathology imaging scans, and experienced doctors in one connected platform.",
    images: [
      {
        url: `${SITE_URL}${DEFAULT_OG_IMAGE}`,
        width: 1200,
        height: 630,
        alt: `${SITE_NAME} Diagnostic & Home Healthcare Services`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_NAME} — NABL Home Blood Tests, Diagnostics & Doctor Care`,
    description:
      "Book trusted diagnostic blood tests, full-body health panels, radiology scans, and doctor video consultations from home.",
    images: [`${SITE_URL}${DEFAULT_OG_IMAGE}`],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${bricolage.variable} ${poppins.variable}`}>
      <body className="antialiased min-h-screen flex flex-col bg-white text-paragraph">
        <JsonLd data={[buildOrganizationJsonLd(), buildWebSiteJsonLd()]} />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[200] focus:px-4 focus:py-2 focus:rounded-full focus:bg-primary focus:text-white focus:text-xs focus:font-semibold"
        >
          Skip to main content
        </a>
        <SmoothScrollProvider>
          <Navbar />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />
          <FloatingActionDock />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
