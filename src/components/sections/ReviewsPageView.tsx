"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  CheckCircle2,
  ExternalLink,
  MessageSquarePlus,
  Quote,
  Star,
} from "lucide-react";
import { SectionBadge } from "@/components/ui/SectionBadge";
import { GlobalCtaSection } from "@/components/sections/GlobalCtaSection";
import { WhatsappReviewsGallery } from "@/components/sections/WhatsappReviewsGallery";
import { BookModal } from "@/components/layout/BookModal";
import { MELLO_CONTACT } from "@/data/contactInfo";
import { submitLeadToGoogleSheet } from "@/lib/submitLead";

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

interface ReviewCardItem {
  id: string;
  headline: string;
  review: string;
  name: string;
  serviceTag: string;
  avatar: string;
  rating: number;
}

const PATIENT_REVIEWS: ReviewCardItem[] = [
  {
    id: "1",
    headline: "Clean, Professional",
    review:
      "The clinic is spotless, and the team is highly professional. I always feel confident I'm in good hands.",
    name: "Monica T.",
    serviceTag: "Diagnostic Screening",
    avatar: "/images/author-1.webp",
    rating: 5,
  },
  {
    id: "2",
    headline: "Genuinely Caring Staff",
    review:
      "Everyone made me feel comfortable and heard. It's rare to find such kind and attentive care these days.",
    name: "Emily Carter",
    serviceTag: "Home Sample Collection",
    avatar: "/images/author-2.webp",
    rating: 5,
  },
  {
    id: "3",
    headline: "Fast, Easy Appointments",
    review:
      "I booked online in minutes and saw the doctor the same day—super convenient and stress-free.",
    name: "David R.",
    serviceTag: "Doctor Video Consultation",
    avatar: "/images/author-3.webp",
    rating: 5,
  },
  {
    id: "4",
    headline: "Trusted by Our Family",
    review:
      "We've been coming here for years. The doctors know us, and the care is always consistent and thoughtful.",
    name: "Priya K.",
    serviceTag: "Full Body Package",
    avatar: "/images/author-4.webp",
    rating: 5,
  },
  {
    id: "5",
    headline: "Great Experience",
    review:
      "The staff took the time to answer all my questions thoroughly without rushing me. Very reassuring.",
    name: "Sarah L.",
    serviceTag: "Radiology & Lab Tests",
    avatar: "/images/author-5.webp",
    rating: 5,
  },
  {
    id: "6",
    headline: "Prompt and Helpful",
    review:
      "From checking in to receiving my digital reports quickly, the entire visit was seamless and compassionate.",
    name: "James B.",
    serviceTag: "Digital Reports",
    avatar: "/images/author-1.webp",
    rating: 5,
  },
];

/**
 * Dedicated Patient Reviews page featuring full testimonial cards and an
 * interactive feedback submission form aligned with Mello Health's design system.
 */
export function ReviewsPageView() {
  const [modalOpen, setModalOpen] = useState(false);
  const [bookingNotes, setBookingNotes] = useState("");
  const [submittedReviews, setSubmittedReviews] = useState<ReviewCardItem[]>([]);
  const [reviewerName, setReviewerName] = useState("");
  const [headline, setHeadline] = useState("");
  const [message, setMessage] = useState("");
  const [rating, setRating] = useState(5);
  const [submitting, setSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [copiedToClipboard, setCopiedToClipboard] = useState(false);

  const allReviews = [...submittedReviews, ...PATIENT_REVIEWS];

  const handleSubmitReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting || !reviewerName.trim() || !message.trim()) return;

    setSubmitting(true);

    const cleanName = reviewerName.trim();
    const cleanHeadline = headline.trim();
    const cleanMessage = message.trim();
    const textToCopy = cleanHeadline
      ? `${cleanHeadline} — ${cleanMessage}`
      : cleanMessage;

    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard
        .writeText(textToCopy)
        .then(() => setCopiedToClipboard(true))
        .catch(() => setCopiedToClipboard(false));
    }

    // Open Mello Health's official Google Business Profile review dialog synchronously
    if (typeof window !== "undefined") {
      window.open(MELLO_CONTACT.googleReviewUrl, "_blank", "noopener,noreferrer");
    }

    const newItem: ReviewCardItem = {
      id: `user-${Date.now()}`,
      headline: cleanHeadline || "Verified Patient Experience",
      review: cleanMessage,
      name: cleanName,
      serviceTag: "Patient Feedback",
      avatar: "/images/author-2.webp",
      rating,
    };

    setSubmittedReviews((prev) => [newItem, ...prev]);

    await submitLeadToGoogleSheet({
      source: "Patient Review Form",
      name: cleanName,
      subject: cleanHeadline || "Verified Patient Experience",
      rating,
      notesOrMessage: cleanMessage,
    });

    setSubmitting(false);
    setReviewerName("");
    setHeadline("");
    setMessage("");
    setRating(5);
    setSubmitSuccess(true);
  };

  return (
    <>
      <div className="pt-28 sm:pt-36">
        {/* Hero Header */}
        <section className="py-16 sm:py-24 bg-containerBg border-b border-stroke/40">
          <div className="max-w-[81rem] mx-auto px-4 sm:px-8 lg:px-12 text-center space-y-5">
            <SectionBadge>PATIENT REVIEWS</SectionBadge>
            <h1 className="text-4xl sm:text-5xl lg:text-[3.25rem] font-semibold text-primary font-bricolage max-w-4xl mx-auto leading-[1.14] tracking-[-0.02em]">
              What Our Patients{" "}
              <span className="inline-block px-3 py-0.5 rounded-xl bg-gradient-to-r from-secondary via-secondary/65 to-transparent text-primary">
                Say About Us
              </span>
            </h1>
            <p className="text-base sm:text-lg text-paragraph font-poppins max-w-2xl mx-auto leading-relaxed">
              Read genuine experiences from individuals and families who trust Mello Health for home sample collection, diagnostic testing, radiology, and doctor consultations.
            </p>
            <div className="pt-2 flex flex-wrap items-center justify-center gap-3.5">
              <button
                type="button"
                onClick={() => {
                  setBookingNotes("");
                  setModalOpen(true);
                }}
                className="rounded-full bg-primary text-white hover:bg-secondary hover:text-primary-dark px-7 py-3 text-sm font-semibold font-poppins transition-all shadow-sm cursor-pointer"
              >
                Book Your Visit
              </button>
              <a
                href={MELLO_CONTACT.googleReviewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-white border border-stroke/80 text-primary hover:border-primary px-6 py-3 text-sm font-semibold font-poppins transition-all shadow-xs"
              >
                <span>Review Us on Google</span>
                <ExternalLink className="w-4 h-4 text-accentGreen" />
              </a>
            </div>
          </div>
        </section>

        {/* Verified Unedited Patient WhatsApp Conversations */}
        <WhatsappReviewsGallery
          onBookClick={(notes) => {
            setBookingNotes(notes || "");
            setModalOpen(true);
          }}
        />

        {/* Patient Reviews Grid */}
        <section className="py-20 sm:py-24 bg-white border-b border-stroke/40">
          <div className="max-w-[81rem] mx-auto px-4 sm:px-8 lg:px-12">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {allReviews.map((item, idx) => (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{ duration: 0.5, ease: EASE_OUT, delay: 0.05 * (idx % 3) }}
                  className="flex flex-col justify-between h-full rounded-3xl bg-containerBg border border-stroke/65 p-7 shadow-[0_4px_18px_rgba(4,67,64,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-[0_14px_30px_rgba(4,67,64,0.08)]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-4">
                      <div className="flex items-center gap-1">
                        {Array.from({ length: item.rating }).map((_, starIdx) => (
                          <Star
                            key={starIdx}
                            className="w-4 h-4 fill-accentGreen text-accentGreen"
                          />
                        ))}
                      </div>
                      <Quote className="w-6 h-6 text-primary/25 shrink-0" />
                    </div>

                    <span className="inline-block rounded-full bg-white border border-stroke/60 px-3 py-1 text-[11px] font-semibold font-poppins text-accentGreen mb-3">
                      {item.serviceTag}
                    </span>

                    <h2 className="text-xl font-semibold font-bricolage text-primary leading-snug">
                      {item.headline}
                    </h2>
                    <p className="mt-2.5 text-sm font-poppins text-paragraph leading-relaxed">
                      &ldquo;{item.review}&rdquo;
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-stroke/40 flex items-center gap-3">
                    <div className="w-11 h-11 rounded-full overflow-hidden relative shrink-0 border border-stroke">
                      <Image
                        src={item.avatar}
                        alt={item.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-primary font-bricolage">
                        {item.name}
                      </p>
                      <p className="text-xs text-paragraph/75 font-poppins">
                        Verified Patient
                      </p>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        {/* Share a Review Interactive Form */}
        <section className="py-16 sm:py-20 bg-containerBg border-b border-stroke/40">
          <div className="max-w-3xl mx-auto px-4 sm:px-8">
            <div className="rounded-3xl bg-white border border-stroke/70 p-7 sm:p-10 shadow-[0_8px_28px_rgba(4,67,64,0.05)]">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-11 h-11 rounded-2xl bg-[#edf6ef] border border-primary/15 flex items-center justify-center text-primary">
                  <MessageSquarePlus className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-2xl font-semibold font-bricolage text-primary">
                    Share Your Experience on Google
                  </h2>
                  <p className="text-xs sm:text-sm font-poppins text-paragraph">
                    Write your feedback below — we copy it for quick pasting and open Mello Health&apos;s official Google Review page.
                  </p>
                </div>
              </div>

              <form onSubmit={handleSubmitReview} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="review-name"
                      className="block text-xs font-semibold uppercase tracking-[0.06em] text-primary font-poppins mb-1.5"
                    >
                      Your Name *
                    </label>
                    <input
                      id="review-name"
                      type="text"
                      required
                      value={reviewerName}
                      onChange={(e) => setReviewerName(e.target.value)}
                      placeholder="e.g. Rohan Mehta"
                      className="w-full rounded-xl bg-containerBg/70 border border-stroke/70 px-4 py-2.5 text-sm font-poppins text-darkBlack focus:outline-none focus:bg-white focus:border-primary"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="review-headline"
                      className="block text-xs font-semibold uppercase tracking-[0.06em] text-primary font-poppins mb-1.5"
                    >
                      Headline
                    </label>
                    <input
                      id="review-headline"
                      type="text"
                      value={headline}
                      onChange={(e) => setHeadline(e.target.value)}
                      placeholder="e.g. On-Time Home Visit"
                      className="w-full rounded-xl bg-containerBg/70 border border-stroke/70 px-4 py-2.5 text-sm font-poppins text-darkBlack focus:outline-none focus:bg-white focus:border-primary"
                    />
                  </div>
                </div>

                <div>
                  <span className="block text-xs font-semibold uppercase tracking-[0.06em] text-primary font-poppins mb-1.5">
                    Rating
                  </span>
                  <div className="flex items-center gap-1.5">
                    {[1, 2, 3, 4, 5].map((value) => (
                      <button
                        key={value}
                        type="button"
                        onClick={() => setRating(value)}
                        aria-label={`Rate ${value} out of 5 stars`}
                        className="p-1 cursor-pointer"
                      >
                        <Star
                          className={`w-6 h-6 transition-colors ${
                            value <= rating
                              ? "fill-accentGreen text-accentGreen"
                              : "text-stroke"
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="review-message"
                    className="block text-xs font-semibold uppercase tracking-[0.06em] text-primary font-poppins mb-1.5"
                  >
                    Your Review *
                  </label>
                  <textarea
                    id="review-message"
                    required
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share how your test, radiology scan, or consultation went..."
                    className="w-full rounded-xl bg-containerBg/70 border border-stroke/70 px-4 py-2.5 text-sm font-poppins text-darkBlack focus:outline-none focus:bg-white focus:border-primary"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center gap-2 rounded-full bg-primary text-white hover:bg-secondary hover:text-primary-dark px-7 py-3 text-sm font-semibold font-poppins transition-all cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    <span>
                      {submitting ? "Opening Google..." : "Submit & Post on Google"}
                    </span>
                    <ExternalLink className="w-4 h-4" />
                  </button>

                  {submitSuccess && (
                    <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm font-poppins">
                      <span className="inline-flex items-center gap-1.5 font-medium text-accentGreen">
                        <CheckCircle2 className="w-4 h-4 shrink-0" />
                        <span>
                          {copiedToClipboard
                            ? "Review copied! Paste & publish on our Google Profile:"
                            : "Review saved! Complete posting on Google:"}
                        </span>
                      </span>
                      <a
                        href={MELLO_CONTACT.googleReviewUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-semibold text-primary underline underline-offset-2 hover:text-accentGreen"
                      >
                        <span>Open Google Review</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  )}
                </div>
              </form>
            </div>
          </div>
        </section>

        <GlobalCtaSection />
      </div>

      <BookModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        defaultNotes={bookingNotes}
      />
    </>
  );
}
