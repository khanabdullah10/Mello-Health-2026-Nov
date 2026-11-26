import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SectionBadge } from "@/components/ui/SectionBadge";
import { Button } from "@/components/ui/Button";
import { blogPosts } from "@/data/blogData";
import { GlobalCtaSection } from "@/components/sections/GlobalCtaSection";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildBlogPostingJsonLd, buildPageMetadata } from "@/lib/seo";

interface PageProps {
  params: { slug: string };
}

export function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: PageProps): Metadata {
  const post = blogPosts.find((p) => p.slug === params.slug);
  if (!post) {
    return buildPageMetadata({
      title: "Article Not Found",
      description: "The requested health guide could not be found.",
      path: `/blog/${params.slug}`,
      noIndex: true,
    });
  }

  const parsedDate = Date.parse(post.date);
  return buildPageMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/blog/${post.slug}`,
    ogImage: post.image,
    type: "article",
    publishedTime: Number.isNaN(parsedDate)
      ? undefined
      : new Date(parsedDate).toISOString(),
    keywords: [post.tag, "Mello Health blog", "preventive health India"],
  });
}

export default function BlogPostDetailPage({ params }: PageProps) {
  const post = blogPosts.find((p) => p.slug === params.slug);

  if (!post) {
    notFound();
  }

  const relatedPosts = blogPosts.filter((p) => p.slug !== params.slug);

  return (
    <article className="pt-28 sm:pt-36">
      <JsonLd data={buildBlogPostingJsonLd(post)} />
      {/* Header */}
      <section className="py-16 sm:py-24 bg-containerBg border-b border-stroke/40">
        <div className="max-w-4xl mx-auto px-4 sm:px-8 space-y-6 text-center">
          <div className="flex items-center justify-center gap-3">
            <Link href="/blog" className="text-sm font-poppins text-paragraph hover:text-primary">
              Blog
            </Link>
            <span className="text-paragraph/40">/</span>
            <span className="text-sm font-semibold text-primary font-poppins">{post.tag}</span>
          </div>

          <SectionBadge>{post.tag}</SectionBadge>

          <h1 className="text-3xl sm:text-5xl lg:text-[3.5rem] font-medium text-primary font-bricolage leading-tight">
            {post.title}
          </h1>

          <div className="flex items-center justify-center gap-3 text-sm font-poppins text-paragraph">
            <span>Published on {post.date}</span>
            <span>·</span>
            <span>{post.readTime}</span>
          </div>
        </div>
      </section>

      {/* Article Content */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-8 space-y-10">
          {/* Main Featured Image */}
          <div className="relative aspect-[16/10] rounded-3xl overflow-hidden border border-stroke/70 shadow-lg">
            <Image
              src={post.image}
              alt={post.title}
              fill
              priority
              className="object-cover"
            />
          </div>

          {/* Lead Paragraph */}
          <p className="text-xl font-medium text-darkBlack font-bricolage leading-relaxed">
            {post.excerpt}
          </p>

          {/* Body Sections */}
          <div className="space-y-6 text-base sm:text-lg text-paragraph font-poppins leading-relaxed border-t border-stroke/60 pt-8">
            {post.content ? (
              post.content.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))
            ) : (
              <p>
                Medical preventative care relies on actionable consistency. By monitoring resting heart rates, maintaining hydration, and scheduling routine annual physicals, patients can identify early warning signs long before they manifest into chronic conditions.
              </p>
            )}
          </div>

          {/* Author Box */}
          <div className="p-8 rounded-2xl bg-containerBg border border-stroke/80 flex flex-col sm:flex-row items-center gap-6 mt-12">
            <div className="w-16 h-16 rounded-full overflow-hidden relative flex-shrink-0 border border-stroke">
              <Image
                src="/images/doctor-1.webp"
                alt="Medical Reviewer"
                fill
                className="object-cover"
              />
            </div>
            <div className="space-y-1 text-center sm:text-left">
              <h4 className="text-base font-semibold text-darkBlack font-bricolage">
                Clinically Reviewed by Dr. Rahim Sultan
              </h4>
              <p className="text-xs text-paragraph font-poppins">
                Chief of Neurology & Preventive Medicine at Mello Health Clinic. Dedicated to patient education and evidence-based longevity.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Related Posts */}
      <section className="py-16 bg-containerBg border-t border-stroke/40">
        <div className="max-w-[81rem] mx-auto px-4 sm:px-8 lg:px-12 space-y-10">
          <h2 className="text-2xl sm:text-3xl font-medium text-primary font-bricolage">
            More Health Articles
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {relatedPosts.slice(0, 2).map((rel) => (
              <Link
                key={rel.id}
                href={`/blog/${rel.slug}`}
                className="bg-white p-6 rounded-2xl border border-stroke/70 flex gap-6 items-center hover:shadow-md transition-all group"
              >
                <div className="w-24 h-24 rounded-xl overflow-hidden relative flex-shrink-0">
                  <Image
                    src={rel.image}
                    alt={rel.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform"
                  />
                </div>
                <div>
                  <span className="text-xs font-semibold text-secondary-hover font-poppins uppercase">
                    {rel.tag}
                  </span>
                  <h3 className="text-base font-medium text-darkBlack font-bricolage group-hover:text-primary transition-colors mt-1 line-clamp-2">
                    {rel.title}
                  </h3>
                  <span className="text-xs text-paragraph font-poppins mt-2 block">
                    {rel.date} · {rel.readTime}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <GlobalCtaSection />
    </article>
  );
}
