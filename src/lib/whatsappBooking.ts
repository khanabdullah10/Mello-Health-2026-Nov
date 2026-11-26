import { MELLO_CONTACT } from "@/data/contactInfo";

export interface WhatsAppBookingDetails {
  name: string;
  phone?: string;
  email?: string;
  consultationType?: string;
  preferredDate?: string;
  timeSlot?: string;
  selectedDetails?: string;
}

/**
 * Formats user appointment fields together with the exact selected test or package
 * details into a ready-to-send WhatsApp deep link targeting Mello Health's official number.
 */
export function buildWhatsAppBookingUrl(details: WhatsAppBookingDetails): string {
  const lines: string[] = [
    "Hello Mello Health! I would like to book the following:",
    "",
  ];

  const cleanNotes = details.selectedDetails?.trim();
  if (cleanNotes) {
    lines.push("*Selected Test / Package / Details:*");
    lines.push(cleanNotes);
    lines.push("");
  }

  if (details.name.trim()) {
    lines.push(`*Name:* ${details.name.trim()}`);
  }
  if (details.phone?.trim()) {
    lines.push(`*Phone:* ${details.phone.trim()}`);
  }
  if (details.email?.trim()) {
    lines.push(`*Email:* ${details.email.trim()}`);
  }
  if (details.consultationType?.trim()) {
    lines.push(`*Consultation Type:* ${details.consultationType.trim()}`);
  }
  if (details.preferredDate?.trim()) {
    lines.push(`*Preferred Date:* ${details.preferredDate.trim()}`);
  }
  if (details.timeSlot?.trim()) {
    lines.push(`*Time Slot:* ${details.timeSlot.trim()}`);
  }

  const text = encodeURIComponent(lines.join("\n"));
  return `https://wa.me/91${MELLO_CONTACT.whatsappNumber}?text=${text}`;
}

/**
 * Opens WhatsApp synchronously inside a user action so browsers allow the new tab/app switch.
 */
export function openWhatsAppBooking(details: WhatsAppBookingDetails): string {
  const url = buildWhatsAppBookingUrl(details);
  if (typeof window !== "undefined") {
    window.open(url, "_blank", "noopener,noreferrer");
  }
  return url;
}
