/**
 * 77sense: leads from the website form → this Google Sheet + an email to you.
 *
 * Setup (once):
 *   1. In the Google Sheet: Extensions → Apps Script. Delete what's there and paste this whole file.
 *   2. Save, then Deploy → New deployment → type "Web app".
 *      Execute as: Me.  Who has access: Anyone.  → Deploy → Authorize access (your Google account).
 *   3. Copy the "Web app URL" (ends with /exec) and send it to Claude.
 *
 * Each lead is added as a row in the "לידים" tab and you get an email with a tap-to-call link.
 */

const SHEET_NAME = "לידים";
const HEADERS = ["תאריך", "שם", "טלפון", "סוג העסק", "מקור", "טופל"];

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const data = JSON.parse((e && e.postData && e.postData.contents) || "{}");
    const name = clean(data.name, 80);
    const phone = clean(data.phone, 30);
    const space = clean(data.space, 40);
    const source = clean(data.source, 120);

    if (!name || !/^[0-9+\-\s()]{9,20}$/.test(phone)) return reply({ ok: false, error: "invalid" });

    // the same phone twice within 10 minutes counts once (double clicks, refresh, simple floods)
    const cache = CacheService.getScriptCache();
    const key = "p:" + phone.replace(/\D/g, "");
    if (cache.get(key)) return reply({ ok: true, duplicate: true });
    cache.put(key, "1", 600);

    const sheet = getSheet();
    sheet.appendRow([new Date(), name, "'" + phone, space, source, false]);
    sheet.getRange(sheet.getLastRow(), HEADERS.length).insertCheckboxes();

    const digits = phone.replace(/[^\d+]/g, "");
    MailApp.sendEmail({
      to: Session.getEffectiveUser().getEmail(),
      subject: "ליד חדש מהאתר: " + name,
      htmlBody:
        '<div dir="rtl" style="font-family:Arial,sans-serif;font-size:16px;line-height:1.7">' +
        "<p><b>ליד חדש מ-77sense</b></p>" +
        "<p>שם: " + esc(name) + "<br>" +
        'טלפון: <a href="tel:' + esc(digits) + '">' + esc(phone) + "</a><br>" +
        "סוג העסק: " + esc(space || "—") + "</p>" +
        '<p><a href="' + SpreadsheetApp.getActiveSpreadsheet().getUrl() + '">לכל הלידים בגיליון</a></p>' +
        "</div>",
    });

    return reply({ ok: true });
  } catch (err) {
    return reply({ ok: false, error: "server" });
  } finally {
    lock.releaseLock();
  }
}

function getSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) sheet = ss.insertSheet(SHEET_NAME, 0);
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.setFrozenRows(1);
    sheet.setRightToLeft(true);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight("bold");
    sheet.getRange("A:A").setNumberFormat("dd/MM/yyyy HH:mm");
  }
  return sheet;
}

// trims, cuts to a max length, and stops text that starts with = + - @ from running as a formula
function clean(value, max) {
  let text = String(value == null ? "" : value).replace(/\s+/g, " ").trim().slice(0, max);
  if (/^[=+\-@]/.test(text) && !/^\+?\d/.test(text)) text = "'" + text;
  return text;
}

function esc(text) {
  return String(text).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
}

function reply(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
