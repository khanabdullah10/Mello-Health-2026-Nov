"use client";

import React, { useEffect, useState } from "react";
import { SectionBadge } from "@/components/ui/SectionBadge";
import { Button } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/icons/Icons";
import { submitLeadToGoogleSheet } from "@/lib/submitLead";
import { openWhatsAppBooking } from "@/lib/whatsappBooking";

const FIELD_CLASS =
  "w-full px-4 py-3 rounded-xl border border-stroke bg-white text-sm font-poppins text-darkBlack transition-colors duration-150 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/15";

export default function BookAppointmentPage() {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [whatsappUrl, setWhatsappUrl] = useState("");
  const [preselectedText, setPreselectedText] = useState("");
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    type: "In-Person Visit",
    date: "",
    time: "10:00 AM - 11:00 AM",
    notes: "",
  });

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const selected =
      params.get("selected") || params.get("test") || params.get("notes") || "";
    if (selected.trim()) {
      setPreselectedText(selected.trim());
      setForm((prev) => ({
        ...prev,
        notes: prev.notes ? prev.notes : selected.trim(),
      }));
    }
  }, []);

  const updateField = <K extends keyof typeof form>(
    key: K,
    value: (typeof form)[K]
  ) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;

    setSubmitting(true);

    const directUrl = openWhatsAppBooking({
      name: form.name,
      email: form.email,
      phone: form.phone,
      consultationType: form.type,
      preferredDate: form.date,
      timeSlot: form.time,
      selectedDetails: form.notes,
    });
    setWhatsappUrl(directUrl);

    await submitLeadToGoogleSheet({
      source: "Book Appointment Page",
      name: form.name,
      email: form.email,
      phone: form.phone,
      consultationType: form.type,
      preferredDate: form.date,
      timeSlot: form.time,
      notesOrMessage: form.notes,
    });

    setSubmitting(false);
    setSubmitted(true);
  };

  return (
    <div className="pt-28 sm:pt-36">
      <section className="py-16 sm:py-24 bg-containerBg border-b border-stroke/40">
        <div className="max-w-[81rem] mx-auto px-4 sm:px-8 lg:px-12 text-center space-y-6">
          <SectionBadge>ONLINE SCHEDULING</SectionBadge>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-medium text-primary font-bricolage max-w-3xl mx-auto leading-tight">
            Schedule Your Appointment
          </h1>
          <p className="text-base sm:text-lg text-paragraph font-poppins max-w-2xl mx-auto leading-relaxed">
            Choose your consultation type, preferred date, and time slot. We offer flexible appointments six days a week.
          </p>
        </div>
      </section>

      <section className="py-20 sm:py-28 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-8">
          <div className="bg-containerBg rounded-3xl p-8 sm:p-12 border border-stroke/70 shadow-lg">
            {submitted ? (
              <div className="text-center py-12 space-y-5">
                <div className="w-16 h-16 bg-secondary text-primary rounded-full flex items-center justify-center text-3xl font-bold mx-auto shadow-sm">
                  ✓
                </div>
                <h2 className="text-3xl font-medium text-primary font-bricolage">
                  Redirected to WhatsApp!
                </h2>
                <p className="text-base text-paragraph font-poppins max-w-md mx-auto">
                  Thank you, <strong>{form.name}</strong>. Your {form.type.toLowerCase()} details for {form.date || "your selected date"} ({form.time}) have been formatted directly for WhatsApp.
                </p>
                <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
                  {whatsappUrl && (
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-[#25D366] hover:bg-[#1ebe5d] text-white px-6 py-3 text-sm font-semibold font-poppins transition-colors shadow-sm"
                    >
                      <WhatsAppIcon className="w-4 h-4" />
                      <span>Open on WhatsApp</span>
                    </a>
                  )}
                  <Button href="/" variant="primary">
                    Return to Home
                  </Button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                {preselectedText && (
                  <div className="rounded-xl border border-secondary/70 bg-white px-4 py-3">
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-primary font-poppins mb-1">
                      Selected Test / Service
                    </div>
                    <p className="text-sm text-darkBlack font-poppins whitespace-pre-line">
                      {preselectedText}
                    </p>
                  </div>
                )}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-darkBlack mb-2 font-poppins">
                      Full Patient Name *
                    </label>
                    <input
                      required
                      type="text"
                      autoComplete="name"
                      placeholder="e.g. Eleanor Vance"
                      value={form.name}
                      onChange={(e) => updateField("name", e.target.value)}
                      className={FIELD_CLASS}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-darkBlack mb-2 font-poppins">
                      Email Address *
                    </label>
                    <input
                      required
                      type="email"
                      autoComplete="email"
                      placeholder="eleanor@example.com"
                      value={form.email}
                      onChange={(e) => updateField("email", e.target.value)}
                      className={FIELD_CLASS}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-darkBlack mb-2 font-poppins">
                      Phone Number *
                    </label>
                    <input
                      required
                      type="tel"
                      autoComplete="tel"
                      placeholder="+91 98000 00000"
                      value={form.phone}
                      onChange={(e) => updateField("phone", e.target.value)}
                      className={FIELD_CLASS}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-darkBlack mb-2 font-poppins">
                      Consultation Format
                    </label>
                    <select
                      value={form.type}
                      onChange={(e) => updateField("type", e.target.value)}
                      className={FIELD_CLASS}
                    >
                      <option>In-Person Visit</option>
                      <option>Home Sample Collection</option>
                      <option>Doctor Video Consultation</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-darkBlack mb-2 font-poppins">
                      Preferred Date *
                    </label>
                    <input
                      required
                      type="date"
                      value={form.date}
                      onChange={(e) => updateField("date", e.target.value)}
                      className={FIELD_CLASS}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-darkBlack mb-2 font-poppins">
                      Time Slot
                    </label>
                    <select
                      value={form.time}
                      onChange={(e) => updateField("time", e.target.value)}
                      className={FIELD_CLASS}
                    >
                      <option>10:00 AM - 11:00 AM</option>
                      <option>11:30 AM - 12:30 PM</option>
                      <option>02:00 PM - 03:00 PM</option>
                      <option>03:30 PM - 04:30 PM</option>
                      <option>05:00 PM - 06:00 PM</option>
                      <option>07:00 PM - 08:30 PM</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-darkBlack mb-2 font-poppins">
                    Selected Test / Package & Medical Notes
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Provide any relevant symptoms, selected tests, or package details..."
                    value={form.notes}
                    onChange={(e) => updateField("notes", e.target.value)}
                    className={`${FIELD_CLASS} resize-none`}
                  />
                </div>

                <div className="pt-2">
                  <Button
                    type="submit"
                    variant="primary"
                    disabled={submitting}
                    className="w-full justify-center py-4"
                  >
                    {submitting ? "Opening WhatsApp..." : "Confirm & Book on WhatsApp"}
                  </Button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
