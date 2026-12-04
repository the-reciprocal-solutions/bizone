/**
 * BizOne enquiry receiver (Google Apps Script).
 * Saves every landing-page enquiry (Book-a-call section form and every pop-up form) as a row in this Google Sheet
 * and sends an alert email to the sales inbox.
 *
 * Setup: see google-apps-script/SETUP.md
 */
// BizOne enquiries Google Sheet:
// https://docs.google.com/spreadsheets/d/1mve4z0Lqc8BbH3gNXXeJ4udYJBmr4jFXL4oyn_wmRjo/edit
const SPREADSHEET_ID = "1mve4z0Lqc8BbH3gNXXeJ4udYJBmr4jFXL4oyn_wmRjo";
const SHEET_NAME = "Enquiries"; // tab name; created automatically on the first enquiry
const ALERT_EMAIL = "info@thereciprocalsolutions.com";
const HEADERS = [
  "Received at", "Name", "Mobile / WhatsApp", "Business name", "Email", "Current system",
  "Best time to call", "Message", "Migration / Tally lead", "Form", "Consent", "Source", "Page", "Status",
];

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const d = JSON.parse((e && e.postData && e.postData.contents) || "{}");

    // Spam trap: real visitors never fill the hidden "website" field.
    if (d.website) return reply({ ok: true });

    const required = ["name", "phone", "company"]; // email is optional
    for (const key of required) {
      if (!d[key] || String(d[key]).trim().length < 2) return reply({ ok: false, error: "Missing " + key });
    }

    const sheet = getSheet();
    const isMigration = /migrat|switch|tally/i.test(String(d.message || "") + String(d.form || "") + String(d.currentSystem || "")) ? "Yes" : "";
    const row = [
      new Date(), d.name, d.phone, d.company, d.email || "", d.currentSystem || "",
      d.callTime || "", d.message || "", isMigration, d.form || "", d.consent ? "Yes" : "No", d.source || "", d.page || "", "New",
    ];
    sheet.appendRow(row.map(cleanCell));

    sendAlert(d, isMigration, sheet);
    return reply({ ok: true });
  } catch (err) {
    console.error(err);
    return reply({ ok: false, error: "Server error" });
  } finally {
    lock.releaseLock();
  }
}

// Quick check in a browser: opening the web-app URL should show {"ok":true,"service":"bizone-enquiries"}
function doGet() {
  return reply({ ok: true, service: "bizone-enquiries" });
}

function getSheet() {
  const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  const sheet = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.setFrozenRows(1);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight("bold").setBackground("#0a1330").setFontColor("#ffffff");
  }
  return sheet;
}

function sendAlert(d, isMigration, sheet) {
  const subject = (isMigration ? "[Migration] " : "") + "New BizOne call request: " + clip(d.name, 60) + ", " + clip(d.company, 80);
  const rows = [
    ["Name", d.name], ["Mobile / WhatsApp", d.phone], ["Business", d.company], ["Email", d.email || "-"],
    ["Current system", d.currentSystem || "-"], ["Best time to call", d.callTime || "-"], ["Message", d.message || "-"],
    ["Form", d.form || "-"],
    ["Page", d.page || "-"],
  ];
  const table = rows.map(([k, v]) =>
    '<tr><td style="padding:6px 12px;color:#4a5677;white-space:nowrap">' + k +
    '</td><td style="padding:6px 12px;color:#0b1430"><b>' + escapeHtml(v) + "</b></td></tr>").join("");
  const html =
    '<div style="font-family:Arial,sans-serif">' +
    '<h2 style="color:#0a1330;margin:0 0 4px">New enquiry from thebizone.com</h2>' +
    (isMigration ? '<p style="color:#b07a00;margin:0 0 10px"><b>Migration / Tally lead</b>: plan the data move and training.</p>' : "") +
    '<table style="border-collapse:collapse;border:1px solid #dfe5f1">' + table + "</table>" +
    '<p style="margin-top:14px">Please call within one working day (preferred time: ' + escapeHtml(d.callTime || "Anytime") + '). All enquiries: <a href="' +
    sheet.getParent().getUrl() + '">Enquiries sheet</a></p></div>';

  MailApp.sendEmail({ to: ALERT_EMAIL, subject: subject, htmlBody: html, replyTo: String(d.email || ALERT_EMAIL) });
}

// Stops spreadsheet formula injection (values starting with = + - @) and caps length.
function cleanCell(v) {
  if (v instanceof Date) return v;
  const s = clip(v, 1000);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}
function clip(v, n) { return String(v == null ? "" : v).slice(0, n); }
function escapeHtml(v) {
  return String(v).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}
function reply(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
