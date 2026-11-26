import type { MetadataRoute } from "next";
import { blogPosts } from "@/data/blogData";
import { servicesData } from "@/data/servicesData";
import { SITE_URL } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const coreRoutes: Array<{
    path: string;
    changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
    priority: number;
  }> = [
    { path: "/", changeFrequency: "daily", priority: 1.0 },
    { path: "/non-pathology-services", changeFrequency: "weekly", priority: 0.9 },
    { path: "/available-locations", changeFrequency: "weekly", priority: 0.9 },
    {
      path: "/doctor-video-consultation",
      changeFrequency: "weekly",
      priority: 0.9,
    },
    { path: "/services", changeFrequency: "weekly", priority: 0.9 },
    { path: "/book-appointment", changeFrequency: "monthly", priority: 0.85 },
    { path: "/about-us", changeFrequency: "monthly", priority: 0.8 },
    { path: "/reviews", changeFrequency: "weekly", priority: 0.8 },
    { path: "/blog", changeFrequency: "weekly", priority: 0.8 },
    { path: "/contact-us", changeFrequency: "monthly", priority: 0.75 },
    { path: "/legal/privacy-policy", changeFrequency: "yearly", priority: 0.3 },
  ];

  const staticEntries: MetadataRoute.Sitemap = coreRoutes.map((route) => ({
    url: `${SITE_URL}${route.path}`,
    lastModified: now,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));

  const serviceEntries: MetadataRoute.Sitemap = servicesData.map((service) => ({
    url: `${SITE_URL}/service/${service.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const blogEntries: MetadataRoute.Sitemap = blogPosts.map((post) => {
    const parsed = Date.parse(post.date);
    return {
      url: `${SITE_URL}/blog/${post.slug}`,
      lastModified: Number.isNaN(parsed) ? now : new Date(parsed),
      changeFrequency: "monthly",
      priority: 0.75,
    };
  });

  return [...staticEntries, ...serviceEntries, ...blogEntries];
}
