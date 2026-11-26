"use client";

import React, { useEffect, useRef, useState } from "react";
import { Check, Copy, Grip, PhoneCall, Send, X } from "lucide-react";
import { MELLO_CONTACT } from "@/data/contactInfo";
import { submitLeadToGoogleSheet } from "@/lib/submitLead";
import { openWhatsAppBooking } from "@/lib/whatsappBooking";
import { WhatsAppIcon } from "../icons/Icons";

/**
 * Compact floating trigger icon at the bottom-left that reveals Mello Health's
 * Call Dialer (+91 95947 02242), WhatsApp launcher, and quick-callback panel when clicked.
 */
export function FloatingActionDock() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [dockOpen, setDockOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [callbackPhone, setCallbackPhone] = useState("");
  const [sendingCallback, setSendingCallback] = useState(false);
  const [callbackSent, setCallbackSent] = useState(false);

  useEffect(() => {
    if (!dockOpen) return;

    const handleOutsideClick = (e: MouseEvent) => {
      if (
        containerRef.current &&
        e.target instanceof Node &&
        !containerRef.current.contains(e.target)
      ) {
        setDockOpen(false);
      }
    };

    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setDockOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [dockOpen]);

  const handleCopyNumber = async () => {
    try {
      await navigator.clipboard.writeText(MELLO_CONTACT.phoneDisplay);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleCallbackSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = callbackPhone.trim();
    if (!cleaned || sendingCallback) return;

    setSendingCallback(true);

    openWhatsAppBooking({
      name: "Callback Request",
      phone: cleaned,
      selectedDetails: "Urgent Callback Request from Website Dialer",
    });

    await submitLeadToGoogleSheet({
      source: "Dialer Callback",
      name: "Dialer Callback Request",
      phone: cleaned,
      notesOrMessage: "Requested immediate callback via bottom dialer widget",
    });

    setSendingCallback(false);
    setCallbackSent(true);
    setCallbackPhone("");
    setTimeout(() => setCallbackSent(false), 4000);
  };

  return (
    <div
      ref={containerRef}
      className="floating-action-dock fixed bottom-4 left-3.5 sm:bottom-6 sm:left-6 z-40 flex flex-col items-start transition-opacity duration-200"
    >
      {/* Expanded Dialer + WhatsApp Panel (Hidden inside trigger until clicked) */}
      {dockOpen && (
        <div
          role="dialog"
          aria-label="Mello Health Dialer and WhatsApp"
          className="mb-3 w-[min(21.5rem,calc(100vw-2.25rem))] rounded-2xl bg-white border border-primary/15 shadow-[0_20px_50px_rgba(4,67,64,0.22)] overflow-hidden animate-modal-panel"
        >
          {/* Card Header */}
          <div className="bg-gradient-to-r from-[#022927] via-primary to-[#085a56] px-4 py-3.5 text-white flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-secondary" />
              </span>
              <div>
                <p className="text-xs font-semibold tracking-wide font-poppins text-white">
                  Mello Health Care Desk
                </p>
                <p className="text-[11px] font-poppins text-white/75">
                  Daily: 10:00 AM – 08:30 PM
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setDockOpen(false)}
              aria-label="Close dialer and WhatsApp panel"
              className="w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-3.5 h-3.5 text-white" />
            </button>
          </div>

          <div className="p-4 space-y-3.5 bg-white">
            {/* Direct Helpline Display + Copy */}
            <div className="flex items-center justify-between gap-2 rounded-xl bg-containerBg border border-stroke/60 px-3.5 py-2.5">
              <div>
                <span className="block text-[10px] font-semibold uppercase tracking-wider text-paragraph/75 font-poppins">
                  Direct Helpline
                </span>
                <span className="text-base font-bold font-bricolage text-primary tracking-tight">
                  +91 95947 02242
                </span>
              </div>
              <button
                type="button"
                onClick={handleCopyNumber}
                aria-label="Copy helpline number"
                className="inline-flex items-center gap-1 rounded-lg border border-stroke/80 bg-white hover:border-primary px-2.5 py-1.5 text-xs font-medium font-poppins text-primary transition-colors cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-accentGreen" />
                    <span className="text-accentGreen">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            {/* Dual Action Pills Revealed Inside */}
            <div className="grid grid-cols-2 gap-2.5">
              <a
                href={MELLO_CONTACT.phoneHref}
                aria-label={`Call Mello Health on ${MELLO_CONTACT.phoneDisplay}`}
                className="group flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#022927] via-primary to-[#06524e] text-white py-2.5 px-3 text-xs font-semibold font-poppins shadow-[0_4px_14px_rgba(4,67,64,0.24)] hover:shadow-[0_6px_18px_rgba(4,67,64,0.34)] transition-all"
              >
                <PhoneCall className="w-3.5 h-3.5 text-secondary transition-transform group-hover:rotate-[-10deg]" />
                <span>Call Dialer</span>
              </a>

              <a
                href={MELLO_CONTACT.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat with Mello Health on WhatsApp"
                className="group flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#25D366] to-[#16b852] text-white py-2.5 px-3 text-xs font-semibold font-poppins shadow-[0_4px_14px_rgba(37,211,102,0.3)] hover:shadow-[0_6px_18px_rgba(37,211,102,0.42)] transition-all"
              >
                <WhatsAppIcon className="w-4 h-4 text-white" />
                <span>WhatsApp</span>
              </a>
            </div>

            {/* Instant Callback Request */}
            <form
              onSubmit={handleCallbackSubmit}
              className="pt-2 border-t border-stroke/45 space-y-2"
            >
              <label
                htmlFor="quick-dialer-phone"
                className="block text-[11px] font-semibold uppercase tracking-wider text-primary/80 font-poppins"
              >
                Request Instant Callback
              </label>
              <div className="flex items-center gap-2">
                <input
                  id="quick-dialer-phone"
                  type="tel"
                  required
                  value={callbackPhone}
                  onChange={(e) => setCallbackPhone(e.target.value)}
                  placeholder="Enter mobile number"
                  className="flex-1 min-w-0 rounded-xl border border-stroke bg-containerBg/60 px-3 py-2 text-xs font-poppins text-darkBlack focus:outline-none focus:bg-white focus:border-primary"
                />
                <button
                  type="submit"
                  disabled={sendingCallback}
                  aria-label="Send callback request"
                  className="shrink-0 w-9 h-9 rounded-xl bg-secondary hover:bg-secondary-hover text-primary flex items-center justify-center transition-colors cursor-pointer disabled:opacity-60"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
              {callbackSent && (
                <p className="text-[11px] font-medium font-poppins text-accentGreen">
                  Callback request sent to WhatsApp!
                </p>
              )}
            </form>
          </div>
        </div>
      )}

      {/* Single Compact Toggle Button Containing Both Tools */}
      <button
        type="button"
        onClick={() => setDockOpen((prev) => !prev)}
        aria-expanded={dockOpen}
        aria-label="Toggle Dialer and WhatsApp quick menu"
        className={`relative w-12 h-12 sm:w-[52px] sm:h-[52px] rounded-full flex items-center justify-center border transition-all duration-200 cursor-pointer shadow-[0_12px_30px_rgba(4,67,64,0.22)] hover:-translate-y-0.5 active:translate-y-0 ${
          dockOpen
            ? "bg-primary text-secondary border-primary"
            : "bg-white/95 backdrop-blur-md text-primary border-primary/20 hover:border-primary/45 ring-2 ring-white/80"
        }`}
      >
        {dockOpen ? (
          <X className="w-5 h-5" />
        ) : (
          <>
            <Grip className="w-5 h-5 text-primary" />
            <span className="absolute top-0.5 right-0.5 flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#25D366] opacity-75" />
              <span className="relative inline-flex rounded-full h-3 w-3 bg-[#25D366] ring-2 ring-white" />
            </span>
          </>
        )}
      </button>
    </div>
  );
}
