// Google Apps Script: paste into script.google.com, attached to your Google Sheet.
// Deploy > New deployment > Web app > Execute as: Me, Who has access: Anyone.
function doPost(e) {
  var p = e.parameter;
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var isReg = p.form_type === "registration";
  var sheet = ss.getSheetByName(isReg ? "Registrations" : "Requests") || ss.insertSheet(isReg ? "Registrations" : "Requests");
  if (isReg) {
    if (sheet.getLastRow() === 0) sheet.appendRow(["Time","Business","Category","City","Phone","WhatsApp","Email","Facebook","Instagram","Website","Google link","Description","Consent listing","Consent marketing","Status"]);
    sheet.appendRow([new Date(), p.business_name, p.category, p.city, p.phone, p.whatsapp, p.email, p.facebook, p.instagram, p.website, p.google_link, p.description, p.consent_listing ? "yes" : "no", p.consent_marketing ? "yes" : "no", "New"]);
  } else {
    if (sheet.getLastRow() === 0) sheet.appendRow(["Time","Business","Contact","Request","Status"]);
    sheet.appendRow([new Date(), p.business_name, p.contact, p.request, "New"]);
  }
  return ContentService.createTextOutput("ok");
}
