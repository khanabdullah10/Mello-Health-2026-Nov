/**
 * Google Apps Script Web App for collecting all Mello Health website form submissions
 * into Google Sheets automatically from visitor browsers via /api/leads.
 *
 * Setup steps:
 * 1. Open your Google Sheet -> Extensions -> Apps Script.
 * 2. Replace Code.gs contents with this file and Save.
 * 3. Click Deploy -> New deployment -> Type: Web app.
 * 4. Set "Execute as": Me, and "Who has access": Anyone.
 * 5. Authorize and copy the generated Web app URL (ends with /exec).
 * 6. Paste it as GOOGLE_SHEET_WEBHOOK_URL in your .env.local (and hosting env vars).
 */

const SHEET_TAB_NAME = "Leads";

const HEADERS = [
  "Submitted At",
  "Source Form",
  "Full Name",
  "Email",
  "Phone",
  "Consultation Type",
  "Preferred Date",
  "Time Slot",
  "Subject / Headline",
  "Rating",
  "Notes / Message",
  "Page URL",
];

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);

  try {
    const rawBody = e && e.postData && e.postData.contents ? e.postData.contents : "{}";
    const data = JSON.parse(rawBody);

    const expectedSecret =
      PropertiesService.getScriptProperties().getProperty("WEBHOOK_SECRET");
    if (expectedSecret && data.secret !== expectedSecret) {
      return jsonResponse({ ok: false, error: "Unauthorized webhook request." });
    }

    const ss = SpreadsheetApp.getActiveSpreadsheet();
    let sheet = ss.getSheetByName(SHEET_TAB_NAME);
    if (!sheet) {
      sheet = ss.insertSheet(SHEET_TAB_NAME);
    }

    if (sheet.getLastRow() === 0) {
      sheet.appendRow(HEADERS);
      sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight("bold");
      sheet.setFrozenRows(1);
    }

    const row = [
      data.submittedAt || new Date().toISOString(),
      data.source || "",
      data.name || "",
      data.email || "",
      data.phone || "",
      data.consultationType || "",
      data.preferredDate || "",
      data.timeSlot || "",
      data.subject || "",
      data.rating || "",
      data.notesOrMessage || "",
      data.pageUrl || "",
    ];

    sheet.appendRow(row);

    return jsonResponse({ ok: true, row: sheet.getLastRow() });
  } catch (err) {
    return jsonResponse({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

function doGet() {
  return jsonResponse({
    ok: true,
    message: "Mello Health Google Sheet collector is active.",
  });
}

function jsonResponse(payload) {
  return ContentService.createTextOutput(JSON.stringify(payload)).setMimeType(
    ContentService.MimeType.JSON
  );
}
