/*
  OPTIONAL REAL BLOG POSTER BACKEND
  Put this in Google Apps Script connected to your Google Sheet.
  Deploy as Web App. Then call it from script.js with fetch().

  Sheet name: Blog
  Columns: title, tag, date, content, author
*/

const ADMIN_EMAIL = "mindyannakawee.2@gmail.com";
const SECRET_CODE = "CHANGE_THIS_SECRET_CODE";

function doPost(e) {
  const body = JSON.parse(e.postData.contents || "{}");
  if (body.email !== ADMIN_EMAIL || body.secret !== SECRET_CODE) {
    return json({ ok: false, error: "Unauthorized" });
  }

  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName("Blog") || ss.insertSheet("Blog");
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(["title", "tag", "date", "content", "author"]);
  }

  sheet.appendRow([
    body.title || "Untitled",
    body.tag || "Update",
    new Date().toISOString().slice(0, 10),
    body.content || "",
    ADMIN_EMAIL
  ]);

  return json({ ok: true });
}

function json(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
