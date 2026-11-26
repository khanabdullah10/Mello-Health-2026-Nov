"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { SectionBadge } from "../ui/SectionBadge";
import { Button } from "../ui/Button";
import { ArrowRightCircle } from "../icons/Icons";

const blogPosts = [
  {
    id: "1",
    title: "5 Everyday Habits for a Healthier Heart",
    slug: "5-everyday-habits-for-a-healthier-heart",
    date: "July 24, 2025",
    readTime: "5 min read",
    image: "/images/blog-1.webp",
    aspect: "aspect-[414/520]",
  },
  {
    id: "2",
    title: "Signs It's Time to Visit Your Family Doctor",
    slug: "signs-its-time-to-visit-your-family-doctor",
    date: "July 24, 2025",
    readTime: "7 min read",
    image: "/images/blog-2.webp",
    aspect: "aspect-[414/420]",
  },
  {
    id: "3",
    title: "How Stress Affects Your Body and Mind",
    slug: "how-stress-affects-your-body-and-mind",
    date: "July 24, 2025",
    readTime: "7 min read",
    image: "/images/blog-3.webp",
    aspect: "aspect-[414/340]",
  },
];

export function BlogSection() {
  return (
    <section className="py-20 sm:py-28 bg-white border-t border-stroke/40 overflow-hidden">
      <div className="home-blog-section-wrapper max-w-[81rem] mx-auto px-4 sm:px-8 lg:px-12 space-y-16">
        {/* Header with CTA on right */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.55, ease: [0.25, 1, 0.5, 1] }}
          className="home-blog-heading-wrap flex flex-col md:flex-row md:items-end justify-between gap-6"
        >
          <div className="space-y-4 max-w-xl">
            <SectionBadge>BLOG</SectionBadge>
            <h2 className="text-3xl sm:text-4xl lg:text-[3rem] font-medium leading-[1.2] text-primary font-bricolage">
              Health Tips & Insights
            </h2>
            <p className="text-base sm:text-lg text-paragraph font-poppins">
              Stay up-to-date with practical wellness tips, clinic announcements, and modern preventive medicine advice.
            </p>
          </div>
          <div>
            <Button href="/blog" variant="primary">
              View More Blog
            </Button>
          </div>
        </motion.div>

        {/* 3 Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          {blogPosts.map((post, i) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{
                duration: 0.5,
                ease: [0.25, 1, 0.5, 1],
                delay: 0.08 * i,
              }}
              className="blog-card group flex flex-col space-y-4"
            >
              {/* Image with Staggered Aspect Ratio */}
              <Link
                href={`/blog/${post.slug}`}
                className={`relative w-full rounded-2xl overflow-hidden block border border-stroke/60 bg-neutral-100 ${post.aspect}`}
              >
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </Link>

              {/* Meta Date with Calendar Icon */}
              <div className="flex items-center gap-2 text-xs font-poppins text-paragraph/80 pt-1">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  className="w-4 h-4 text-paragraph/70"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M16 2V6M8 2V6" />
                  <rect width="18" height="18" x="3" y="4" rx="2" />
                  <path d="M3 10H21" />
                </svg>
                <span>{post.date}</span>
              </div>

              {/* Title */}
              <h3 className="text-xl sm:text-2xl font-medium text-primary font-bricolage group-hover:text-darkBlack transition-colors leading-snug">
                <Link href={`/blog/${post.slug}`}>
                  {post.title}
                </Link>
              </h3>

              {/* Bottom Row: Read time on left, Read More on right */}
              <div className="flex items-center justify-between pt-2 border-t border-stroke/30 text-sm font-poppins text-paragraph">
                <span>{post.readTime}</span>
                <Link
                  href={`/blog/${post.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-primary group-hover:text-secondary-hover transition-colors"
                >
                  <span>Read More</span>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 16 16"
                    fill="none"
                    className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  >
                    <path d="M11 5L4 12" />
                    <path d="M5 5H11V11" />
                  </svg>
                </Link>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
