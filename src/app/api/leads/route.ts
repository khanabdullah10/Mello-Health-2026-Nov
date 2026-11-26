import { NextResponse } from "next/server";

interface IncomingLeadBody {
  source?: unknown;
  name?: unknown;
  email?: unknown;
  phone?: unknown;
  consultationType?: unknown;
  preferredDate?: unknown;
  timeSlot?: unknown;
  subject?: unknown;
  rating?: unknown;
  notesOrMessage?: unknown;
  pageUrl?: unknown;
  submittedAt?: unknown;
}

function asTrimmedString(value: unknown): string {
  if (typeof value === "string") return value.trim();
  if (typeof value === "number") return String(value);
  return "";
}

function isValidWebhookUrl(rawUrl: string): boolean {
  if (!rawUrl || rawUrl.includes("YOUR_")) return false;
  try {
    const parsed = new URL(rawUrl);
    return parsed.protocol === "https:";
  } catch {
    return false;
  }
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as IncomingLeadBody;

    const source = asTrimmedString(body.source);
    const name = asTrimmedString(body.name);
    const email = asTrimmedString(body.email);
    const phone = asTrimmedString(body.phone);
    const consultationType = asTrimmedString(body.consultationType);
    const preferredDate = asTrimmedString(body.preferredDate);
    const timeSlot = asTrimmedString(body.timeSlot);
    const subject = asTrimmedString(body.subject);
    const rating = asTrimmedString(body.rating);
    const notesOrMessage = asTrimmedString(body.notesOrMessage);
    const pageUrl = asTrimmedString(body.pageUrl);
    const submittedAt =
      asTrimmedString(body.submittedAt) || new Date().toISOString();

    if (!source || !name) {
      return NextResponse.json(
        { ok: false, error: "Name and form source are required." },
        { status: 400 }
      );
    }

    const webhookUrl = (
      process.env.GOOGLE_SHEET_WEBHOOK_URL ||
      process.env.NEXT_PUBLIC_GOOGLE_SHEET_WEBHOOK_URL ||
      ""
    ).trim();

    if (!isValidWebhookUrl(webhookUrl)) {
      return NextResponse.json(
        {
          ok: false,
          configured: false,
          error:
            "Google Sheet integration is not configured yet. Add your Google Apps Script Web App URL to GOOGLE_SHEET_WEBHOOK_URL in .env.local.",
        },
        { status: 503 }
      );
    }

    const sheetPayload = {
      submittedAt,
      source,
      name,
      email,
      phone,
      consultationType,
      preferredDate,
      timeSlot,
      subject,
      rating,
      notesOrMessage,
      pageUrl,
      ...(process.env.GOOGLE_SHEET_WEBHOOK_SECRET
        ? { secret: process.env.GOOGLE_SHEET_WEBHOOK_SECRET.trim() }
        : {}),
    };

    const upstreamResponse = await fetch(webhookUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(sheetPayload),
      redirect: "follow",
      cache: "no-store",
    });

    const contentType = upstreamResponse.headers.get("content-type") || "";
    const rawText = await upstreamResponse.text();

    if (!upstreamResponse.ok) {
      return NextResponse.json(
        {
          ok: false,
          error: `Google Sheet webhook returned status ${upstreamResponse.status}.`,
        },
        { status: 502 }
      );
    }

    // Apps Script redirects to an HTML sign-in page if deployment access is not set to "Anyone".
    if (contentType.includes("text/html") && !contentType.includes("json")) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Google Sheet Apps Script returned an HTML page instead of JSON. Ensure the Web App is deployed with 'Who has access: Anyone'.",
        },
        { status: 502 }
      );
    }

    let parsedUpstream: { ok?: boolean; status?: string; error?: string } = {};
    try {
      parsedUpstream = JSON.parse(rawText);
    } catch {
      parsedUpstream = { ok: true };
    }

    if (parsedUpstream.ok === false) {
      return NextResponse.json(
        {
          ok: false,
          error:
            parsedUpstream.error ||
            "Google Sheet rejected the submitted payload.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid submission request." },
      { status: 400 }
    );
  }
}
