"use client";

import React, { useCallback, useEffect, useState } from "react";
import { useModalBehavior } from "@/hooks/useModalBehavior";
import { submitLeadToGoogleSheet } from "@/lib/submitLead";
import { openWhatsAppBooking } from "@/lib/whatsappBooking";
import { WhatsAppIcon } from "../icons/Icons";
import { Button } from "../ui/Button";

interface BookModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultNotes?: string;
}

const INPUT_CLASS =
  "w-full px-3.5 py-2.5 rounded-xl border border-stroke bg-white text-sm font-poppins text-darkBlack transition-colors duration-150 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/15";

const INITIAL_FORM_STATE = {
  name: "",
  email: "",
  phone: "",
  type: "In-Person Visit",
  date: "",
  time: "10:00 AM - 11:00 AM",
};

/**
 * Lightweight, GPU-composited Appointment Booking popup modal with body scroll lock,
 * Escape dismissal, exact test/package prefill, Google Sheet lead capture, and
 * direct WhatsApp handoff.
 */
export function BookModal({ isOpen, onClose, defaultNotes = "" }: BookModalProps) {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [whatsappUrl, setWhatsappUrl] = useState("");
  const [formData, setFormData] = useState({
    ...INITIAL_FORM_STATE,
    notes: defaultNotes,
  });

  const handleClose = useCallback(() => {
    setSubmitted(false);
    setSubmitting(false);
    setWhatsappUrl("");
    setFormData({
      ...INITIAL_FORM_STATE,
      notes: "",
    });
    onClose();
  }, [onClose]);

  useModalBehavior(isOpen, handleClose);

  useEffect(() => {
    if (isOpen) {
      setSubmitted(false);
      setWhatsappUrl("");
      setFormData((prev) => ({
        ...prev,
        notes: defaultNotes,
      }));
    }
  }, [isOpen, defaultNotes]);

  const updateField = useCallback(
    <K extends keyof typeof formData>(key: K, value: (typeof formData)[K]) => {
      setFormData((prev) => ({ ...prev, [key]: value }));
    },
    []
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;

    setSubmitting(true);

    // Open WhatsApp synchronously within the submit gesture so popups are never blocked
    const directUrl = openWhatsAppBooking({
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      consultationType: formData.type,
      preferredDate: formData.date,
      timeSlot: formData.time,
      selectedDetails: formData.notes,
    });
    setWhatsappUrl(directUrl);

    await submitLeadToGoogleSheet({
      source: "Appointment Popup",
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      consultationType: formData.type,
      preferredDate: formData.date,
      timeSlot: formData.time,
      notesOrMessage: formData.notes,
    });

    setSubmitting(false);
    setSubmitted(true);
  };

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="book-modal-heading"
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
    >
      {/* Fast GPU Scrim Overlay (no expensive full-screen backdrop blur) */}
      <div
        onClick={handleClose}
        className="fixed inset-0 bg-[#021e1c]/65 animate-modal-scrim"
      />

      {/* Modal Card */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative z-10 w-full max-w-xl bg-white rounded-2xl shadow-2xl overflow-hidden border border-stroke animate-modal-panel"
      >
        {/* Header */}
        <div className="bg-primary px-6 py-5 text-white flex items-center justify-between">
          <div>
            <h3
              id="book-modal-heading"
              className="text-2xl font-bricolage text-white font-medium"
            >
              Book Your Appointment
            </h3>
            <p className="text-white/80 text-sm font-poppins mt-0.5">
              Available hours: 10:00 AM – 08:30 PM
            </p>
          </div>
          <button
            type="button"
            onClick={handleClose}
            className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            ✕
          </button>
        </div>

        {submitted ? (
          <div className="p-8 text-center space-y-5">
            <div className="w-16 h-16 bg-secondary/25 text-primary mx-auto rounded-full flex items-center justify-center text-3xl font-bold">
              ✓
            </div>
            <h4 className="text-2xl font-bricolage text-primary font-medium">
              Redirected to WhatsApp!
            </h4>
            <p className="text-paragraph text-sm font-poppins max-w-md mx-auto">
              Thank you, <strong className="text-darkBlack">{formData.name}</strong>. Your booking details have been prepared on WhatsApp with your selected test/package information.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
              {whatsappUrl && (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#25D366] hover:bg-[#1ebe5d] text-white px-5 py-2.5 text-sm font-semibold font-poppins transition-colors shadow-sm"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>Open on WhatsApp</span>
                </a>
              )}
              <button
                type="button"
                onClick={handleClose}
                className="px-5 py-2.5 rounded-full border border-stroke text-paragraph hover:text-darkBlack text-sm font-poppins transition-colors cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="p-6 space-y-4 max-h-[80vh] overflow-y-auto overscroll-contain"
          >
            {defaultNotes.trim() && (
              <div className="rounded-xl border border-secondary/70 bg-secondary/10 px-4 py-3">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-primary font-poppins mb-1">
                  Selected Test / Package
                </div>
                <p className="text-xs sm:text-sm text-darkBlack font-poppins whitespace-pre-line leading-relaxed">
                  {defaultNotes}
                </p>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-darkBlack mb-1 font-poppins">
                  Full Name *
                </label>
                <input
                  required
                  type="text"
                  autoComplete="name"
                  placeholder="e.g. Sarah Jenkins"
                  value={formData.name}
                  onChange={(e) => updateField("name", e.target.value)}
                  className={INPUT_CLASS}
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-darkBlack mb-1 font-poppins">
                  Email Address *
                </label>
                <input
                  required
                  type="email"
                  autoComplete="email"
                  placeholder="sarah@example.com"
                  value={formData.email}
                  onChange={(e) => updateField("email", e.target.value)}
                  className={INPUT_CLASS}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-darkBlack mb-1 font-poppins">
                  Phone Number *
                </label>
                <input
                  required
                  type="tel"
                  autoComplete="tel"
                  placeholder="+91 98000 00000"
                  value={formData.phone}
                  onChange={(e) => updateField("phone", e.target.value)}
                  className={INPUT_CLASS}
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-darkBlack mb-1 font-poppins">
                  Consultation Type
                </label>
                <select
                  value={formData.type}
                  onChange={(e) => updateField("type", e.target.value)}
                  className={INPUT_CLASS}
                >
                  <option>In-Person Visit</option>
                  <option>Home Sample Collection</option>
                  <option>Doctor Video Consultation</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-darkBlack mb-1 font-poppins">
                  Preferred Date *
                </label>
                <input
                  required
                  type="date"
                  value={formData.date}
                  onChange={(e) => updateField("date", e.target.value)}
                  className={INPUT_CLASS}
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-darkBlack mb-1 font-poppins">
                  Time Slot
                </label>
                <select
                  value={formData.time}
                  onChange={(e) => updateField("time", e.target.value)}
                  className={INPUT_CLASS}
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
              <label className="block text-xs font-semibold uppercase tracking-wider text-darkBlack mb-1 font-poppins">
                Selected Test / Package & Medical Notes
              </label>
              <textarea
                rows={3}
                placeholder="Briefly describe your symptoms, tests, or package for visit..."
                value={formData.notes}
                onChange={(e) => updateField("notes", e.target.value)}
                className={`${INPUT_CLASS} resize-none`}
              />
            </div>

            <div className="pt-2 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={handleClose}
                className="px-5 py-2.5 rounded-full border border-stroke text-paragraph hover:text-darkBlack text-sm font-poppins transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <Button
                type="submit"
                variant="primary"
                showArrow={true}
                disabled={submitting}
              >
                {submitting ? "Opening WhatsApp..." : "Confirm & Book on WhatsApp"}
              </Button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
