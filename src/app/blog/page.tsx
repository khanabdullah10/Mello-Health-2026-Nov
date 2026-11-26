import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SectionBadge } from "@/components/ui/SectionBadge";
import { ArrowRightCircle } from "@/components/icons/Icons";
import { blogPosts } from "@/data/blogData";
import { GlobalCtaSection } from "@/components/sections/GlobalCtaSection";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Health Tips & Clinical Insights Blog",
  description:
    "Read evidence-based preventive wellness articles, heart care guidance, and diagnostic testing insights from Mello Health.",
  path: "/blog",
  ogImage: "/images/blog-1.webp",
  keywords: [
    "Mello Health blog",
    "preventive healthcare tips",
    "diagnostic test preparation articles",
  ],
});

export default function BlogListPage() {
  return (
    <div className="pt-28 sm:pt-36">
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
        ])}
      />
      {/* Header */}
      <section className="py-16 sm:py-24 bg-containerBg border-b border-stroke/40">
        <div className="max-w-[81rem] mx-auto px-4 sm:px-8 lg:px-12 text-center space-y-6">
          <SectionBadge>CLINICAL BLOG & INSIGHTS</SectionBadge>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-medium text-primary font-bricolage max-w-3xl mx-auto leading-tight">
            Evidence-Based Health Knowledge
          </h1>
          <p className="text-base sm:text-lg text-paragraph font-poppins max-w-2xl mx-auto leading-relaxed">
            Discover actionable health tips, nutrition advice, and preventative guidance straight from our doctors and specialists.
          </p>
        </div>
      </section>

      {/* Articles Grid */}
      <section className="py-20 sm:py-28 bg-white">
        <div className="max-w-[81rem] mx-auto px-4 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {blogPosts.map((post) => (
              <article
                key={post.id}
                className="group flex flex-col space-y-4 rounded-2xl bg-containerBg/50 p-5 border border-stroke/70 hover:shadow-lg transition-all duration-300"
              >
                <Link
                  href={`/blog/${post.slug}`}
                  className="relative w-full aspect-[4/3] rounded-xl overflow-hidden block border border-stroke/60 bg-neutral-100"
                >
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-white/95 text-xs font-semibold text-primary font-poppins uppercase tracking-wider">
                    {post.tag}
                  </span>
                </Link>

                <div className="flex items-center gap-2 text-xs font-poppins text-paragraph/80 pt-1">
                  <span>{post.date}</span>
                  <span>·</span>
                  <span>{post.readTime}</span>
                </div>

                <h2 className="text-xl font-medium text-darkBlack font-bricolage group-hover:text-primary transition-colors leading-snug">
                  <Link href={`/blog/${post.slug}`}>
                    {post.title}
                  </Link>
                </h2>

                <p className="text-sm text-paragraph font-poppins leading-relaxed line-clamp-3">
                  {post.excerpt}
                </p>

                <div className="pt-2 mt-auto">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-primary group-hover:text-secondary-hover font-poppins transition-colors"
                  >
                    <span>Read Article</span>
                    <ArrowRightCircle className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Global CTA */}
      <GlobalCtaSection />
    </div>
  );
}
