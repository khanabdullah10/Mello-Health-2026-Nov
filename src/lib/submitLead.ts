export interface LeadSubmissionPayload {
  source:
    | "Appointment Popup"
    | "Book Appointment Page"
    | "Contact Us Form"
    | "Patient Review Form"
    | "Dialer Callback";
  name: string;
  email?: string;
  phone?: string;
  consultationType?: string;
  preferredDate?: string;
  timeSlot?: string;
  subject?: string;
  rating?: number | string;
  notesOrMessage?: string;
  pageUrl?: string;
}

export interface LeadSubmissionResult {
  ok: boolean;
  configured?: boolean;
  error?: string;
}

/**
 * Shared client helper that sends any user-entered form data to the Next.js
 * /api/leads route handler, which forwards it to the configured Google Sheet.
 */
export async function submitLeadToGoogleSheet(
  payload: LeadSubmissionPayload
): Promise<LeadSubmissionResult> {
  try {
    const response = await fetch("/api/leads", {
      method: "POST",
      keepalive: true,
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        ...payload,
        pageUrl:
          payload.pageUrl ||
          (typeof window !== "undefined" ? window.location.href : ""),
        submittedAt: new Date().toISOString(),
      }),
    });

    const data = (await response.json().catch(() => ({}))) as {
      ok?: boolean;
      configured?: boolean;
      error?: string;
    };

    if (!response.ok || !data.ok) {
      return {
        ok: false,
        configured: data.configured,
        error:
          data.error ||
          "Unable to save your submission right now. Please try again or contact us on WhatsApp.",
      };
    }

    return { ok: true, configured: true };
  } catch {
    return {
      ok: false,
      error:
        "Network error while submitting your form. Please check your connection and try again.",
    };
  }
}
