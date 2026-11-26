import type { Metadata } from "next";
import type { BlogPost } from "@/data/blogData";
import { MELLO_CONTACT } from "@/data/contactInfo";
import type { FaqItem } from "@/data/faqData";
import { PANEL_PACKAGES_DATA } from "@/data/panelPackagesData";
import type { ServiceItem } from "@/data/servicesData";

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://mellohealth.in"
).replace(/\/+$/, "");

export const SITE_NAME = "Mello Health";
export const DEFAULT_OG_IMAGE = "/images/blood-test-banner.jpg";

export interface PageSeoInput {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  ogImage?: string;
  type?: "website" | "article";
  publishedTime?: string;
  noIndex?: boolean;
  useRawTitle?: boolean;
}

/**
 * Generates consistent, search-engine-ready Next.js Metadata including canonical URLs,
 * Open Graph tags, Twitter cards, and crawler directives across every route.
 */
export function buildPageMetadata({
  title,
  description,
  path,
  keywords,
  ogImage = DEFAULT_OG_IMAGE,
  type = "website",
  publishedTime,
  noIndex = false,
  useRawTitle = false,
}: PageSeoInput): Metadata {
  const canonicalPath = path.startsWith("/") ? path : `/${path}`;
  const fullUrl = `${SITE_URL}${canonicalPath}`;
  const imageUrl = ogImage.startsWith("http")
    ? ogImage
    : `${SITE_URL}${ogImage}`;

  return {
    title: useRawTitle ? { absolute: title } : title,
    description,
    keywords,
    alternates: {
      canonical: canonicalPath,
    },
    robots: noIndex
      ? {
          index: false,
          follow: false,
          googleBot: {
            index: false,
            follow: false,
          },
        }
      : {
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
      type,
      locale: "en_IN",
      url: fullUrl,
      siteName: SITE_NAME,
      title,
      description,
      ...(publishedTime ? { publishedTime } : {}),
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: `${title} — ${SITE_NAME}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [imageUrl],
    },
  };
}

/**
 * Primary MedicalOrganization + DiagnosticLab Schema.org entity for local & diagnostic rankings.
 */
export function buildOrganizationJsonLd(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": ["DiagnosticLab", "MedicalClinic", "MedicalOrganization"],
    "@id": `${SITE_URL}/#organization`,
    name: SITE_NAME,
    url: SITE_URL,
    logo: `${SITE_URL}/images/mello-health-logo.png`,
    image: `${SITE_URL}${DEFAULT_OG_IMAGE}`,
    description:
      "NABL-certified home blood sample collection, preventive diagnostic panels, radiology & imaging partner network, and online doctor consultations across Mumbai, Navi Mumbai, and Thane.",
    telephone: "+91-9594702242",
    email: MELLO_CONTACT.email,
    priceRange: "₹₹",
    areaServed: [
      { "@type": "City", name: "Mumbai" },
      { "@type": "City", name: "Navi Mumbai" },
      { "@type": "City", name: "Thane" },
    ],
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "10:00",
        closes: "20:30",
      },
    ],
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+91-9594702242",
      contactType: "customer service",
      areaServed: "IN",
      availableLanguage: ["English", "Hindi", "Marathi"],
    },
    sameAs: [
      MELLO_CONTACT.socials.facebook,
      MELLO_CONTACT.socials.instagram,
      MELLO_CONTACT.socials.linkedin,
    ],
  };
}

export function buildWebSiteJsonLd(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: SITE_NAME,
    url: SITE_URL,
    inLanguage: "en-IN",
    publisher: {
      "@id": `${SITE_URL}/#organization`,
    },
  };
}

export function buildBreadcrumbJsonLd(
  items: Array<{ name: string; path: string }>
): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${SITE_URL}${item.path.startsWith("/") ? item.path : `/${item.path}`}`,
    })),
  };
}

export function buildFaqJsonLd(faqs: FaqItem[]): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function buildHomeOfferCatalogJsonLd(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "OfferCatalog",
    name: "Mello Health Diagnostic Panels & Preventive Checkups",
    provider: {
      "@id": `${SITE_URL}/#organization`,
    },
    itemListElement: PANEL_PACKAGES_DATA.map((panel, index) => ({
      "@type": "Offer",
      position: index + 1,
      priceCurrency: "INR",
      price: panel.offerPrice,
      availability: "https://schema.org/InStock",
      itemOffered: {
        "@type": "MedicalTest",
        name: `${panel.title} (${panel.badge})`,
        description: panel.summary,
      },
    })),
  };
}

export function buildServiceJsonLd(
  service: ServiceItem
): Array<Record<string, unknown>> {
  return [
    buildBreadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Services", path: "/services" },
      { name: service.title, path: `/service/${service.slug}` },
    ]),
    {
      "@context": "https://schema.org",
      "@type": "MedicalProcedure",
      name: service.title,
      description: service.fullDescription || service.description,
      url: `${SITE_URL}/service/${service.slug}`,
      image: `${SITE_URL}${service.image}`,
      provider: {
        "@id": `${SITE_URL}/#organization`,
      },
    },
  ];
}

export function buildBlogPostingJsonLd(
  post: BlogPost
): Array<Record<string, unknown>> {
  const parsedDate = Date.parse(post.date);
  const isoDate = Number.isNaN(parsedDate)
    ? undefined
    : new Date(parsedDate).toISOString();

  return [
    buildBreadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Blog", path: "/blog" },
      { name: post.title, path: `/blog/${post.slug}` },
    ]),
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: post.title,
      description: post.excerpt,
      articleSection: post.tag,
      image: `${SITE_URL}${post.image}`,
      url: `${SITE_URL}/blog/${post.slug}`,
      ...(isoDate ? { datePublished: isoDate, dateModified: isoDate } : {}),
      author: {
        "@type": "Organization",
        name: `${SITE_NAME} Clinical Editorial Team`,
      },
      publisher: {
        "@id": `${SITE_URL}/#organization`,
      },
    },
  ];
}

export function buildDirectoryItemListJsonLd({
  name,
  description,
  path,
  items,
}: {
  name: string;
  description: string;
  path: string;
  items: Array<{ name: string; description?: string }>;
}): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name,
    description,
    url: `${SITE_URL}${path}`,
    numberOfItems: items.length,
    itemListElement: items.map((entry, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: entry.name,
      ...(entry.description ? { description: entry.description } : {}),
    })),
  };
}
