"use client";

import React, { useState } from "react";
import { SectionBadge } from "@/components/ui/SectionBadge";
import { Button } from "@/components/ui/Button";
import { PhoneIcon, MailIcon, WhatsAppIcon } from "@/components/icons/Icons";
import { MELLO_CONTACT } from "@/data/contactInfo";
import { submitLeadToGoogleSheet } from "@/lib/submitLead";

const CONTACT_FIELD_CLASS =
  "w-full px-4 py-3 rounded-xl border border-stroke bg-white text-sm font-poppins text-darkBlack transition-colors duration-150 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/15";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const updateField = <K extends keyof typeof form>(
    key: K,
    value: (typeof form)[K]
  ) => {
    setSubmitError(null);
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;

    setSubmitting(true);
    setSubmitError(null);

    const result = await submitLeadToGoogleSheet({
      source: "Contact Us Form",
      name: form.name,
      email: form.email,
      subject: form.subject,
      notesOrMessage: form.message,
    });

    setSubmitting(false);

    if (!result.ok) {
      setSubmitError(result.error || "Unable to send your message.");
      return;
    }

    setSubmitted(true);
  };

  return (
    <div className="pt-28 sm:pt-36">
      {/* Header */}
      <section className="py-16 sm:py-24 bg-containerBg border-b border-stroke/40">
        <div className="max-w-[81rem] mx-auto px-4 sm:px-8 lg:px-12 text-center space-y-6">
          <SectionBadge>GET IN TOUCH</SectionBadge>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-medium text-primary font-bricolage max-w-3xl mx-auto leading-tight">
            We’re Here When You Need Us
          </h1>
          <p className="text-base sm:text-lg text-paragraph font-poppins max-w-2xl mx-auto leading-relaxed">
            Have questions about an appointment, prescription, or insurance coverage? Reach out through our contact form or call our clinic directly.
          </p>
        </div>
      </section>

      {/* Main Grid: Info + Form */}
      <section className="py-20 sm:py-28 bg-white">
        <div className="max-w-[81rem] mx-auto px-4 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Contact Info */}
            <div className="lg:col-span-5 space-y-8">
              <div className="space-y-4">
                <h2 className="text-2xl sm:text-3xl font-medium text-primary font-bricolage">
                  Direct Clinic Contacts
                </h2>
                <p className="text-base text-paragraph font-poppins leading-relaxed">
                  Our front desk receptionists are available Monday through Saturday to assist with scheduling and patient inquiries.
                </p>
              </div>

              <div className="space-y-4">
                <a
                  href={MELLO_CONTACT.phoneHref}
                  className="flex items-center gap-4 p-5 rounded-2xl bg-containerBg border border-stroke/70 hover:border-primary transition-all group"
                >
                  <div className="w-12 h-12 rounded-xl bg-primary text-secondary flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform">
                    <PhoneIcon className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-xs uppercase tracking-wider text-paragraph font-semibold font-poppins block">
                      Phone Number
                    </span>
                    <span className="text-base font-semibold text-primary font-poppins">
                      {MELLO_CONTACT.phoneDisplay}
                    </span>
                  </div>
                </a>

                <a
                  href={MELLO_CONTACT.emailHref}
                  className="flex items-center gap-4 p-5 rounded-2xl bg-containerBg border border-stroke/70 hover:border-primary transition-all group"
                >
                  <div className="w-12 h-12 rounded-xl bg-primary text-secondary flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform">
                    <MailIcon className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-xs uppercase tracking-wider text-paragraph font-semibold font-poppins block">
                      Email Inquiries
                    </span>
                    <span className="text-base font-semibold text-primary font-poppins">
                      {MELLO_CONTACT.email}
                    </span>
                  </div>
                </a>

                <a
                  href={MELLO_CONTACT.whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-4 p-5 rounded-2xl bg-containerBg border border-stroke/70 hover:border-primary transition-all group"
                >
                  <div className="w-12 h-12 rounded-xl bg-primary text-secondary flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform">
                    <WhatsAppIcon className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-xs uppercase tracking-wider text-paragraph font-semibold font-poppins block">
                      WhatsApp Support
                    </span>
                    <span className="text-base font-semibold text-primary font-poppins">
                      Chat on WhatsApp ({MELLO_CONTACT.phoneDisplay})
                    </span>
                  </div>
                </a>
              </div>

              {/* Working Hours */}
              <div className="p-6 rounded-2xl bg-containerBg border border-stroke/70 space-y-3 font-poppins text-sm">
                <h4 className="font-semibold text-darkBlack text-base font-bricolage">
                  Operating Hours
                </h4>
                <div className="flex justify-between border-b border-stroke/40 pb-2">
                  <span className="text-paragraph">Monday – Friday</span>
                  <span className="font-medium text-darkBlack">10:00 AM – 08:30 PM</span>
                </div>
                <div className="flex justify-between border-b border-stroke/40 pb-2">
                  <span className="text-paragraph">Saturday</span>
                  <span className="font-medium text-darkBlack">10:00 AM – 06:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-paragraph">Sunday</span>
                  <span className="font-medium text-secondary-hover font-semibold">Emergency Support On-call</span>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-7 bg-containerBg rounded-3xl p-8 sm:p-10 border border-stroke/70 shadow-sm">
              <h3 className="text-2xl font-medium text-primary font-bricolage mb-6">
                Send Us a Message
              </h3>

              {submitted ? (
                <div className="p-8 text-center bg-white rounded-2xl border border-secondary space-y-3">
                  <div className="w-14 h-14 bg-secondary/30 text-primary font-bold rounded-full mx-auto flex items-center justify-center text-2xl">
                    ✓
                  </div>
                  <h4 className="text-xl font-medium text-primary font-bricolage">Message Received!</h4>
                  <p className="text-sm text-paragraph font-poppins">
                    Thank you, {form.name}. Our patient coordinator will respond to your message within 24 business hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-darkBlack mb-1.5 font-poppins">
                        Your Name *
                      </label>
                      <input
                        required
                        type="text"
                        autoComplete="name"
                        placeholder="e.g. John Doe"
                        value={form.name}
                        onChange={(e) => updateField("name", e.target.value)}
                        className={CONTACT_FIELD_CLASS}
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-darkBlack mb-1.5 font-poppins">
                        Email Address *
                      </label>
                      <input
                        required
                        type="email"
                        autoComplete="email"
                        placeholder="john@example.com"
                        value={form.email}
                        onChange={(e) => updateField("email", e.target.value)}
                        className={CONTACT_FIELD_CLASS}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-darkBlack mb-1.5 font-poppins">
                      Subject
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Question regarding general checkup"
                      value={form.subject}
                      onChange={(e) => updateField("subject", e.target.value)}
                      className={CONTACT_FIELD_CLASS}
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-darkBlack mb-1.5 font-poppins">
                      Message *
                    </label>
                    <textarea
                      required
                      rows={5}
                      placeholder="How can our clinical team help you today?"
                      value={form.message}
                      onChange={(e) => updateField("message", e.target.value)}
                      className={`${CONTACT_FIELD_CLASS} resize-none`}
                    />
                  </div>

                  {submitError && (
                    <div
                      role="alert"
                      className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-poppins text-red-700"
                    >
                      {submitError}
                    </div>
                  )}

                  <div className="pt-2">
                    <Button type="submit" variant="primary" disabled={submitting}>
                      {submitting ? "Sending Message..." : "Send Message"}
                    </Button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
