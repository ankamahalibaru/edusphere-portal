// Google Apps Script Bridge untuk Google Sites + Google Sheets
const SHEET_ID = PropertiesService.getScriptProperties().getProperty('SHEET_ID');

function doPost(e) {
  try {
    const body = JSON.parse(e.postData.contents || '{}');
    const ss = SpreadsheetApp.openById(SHEET_ID);
    const sh = ss.getSheetByName('audit_bridge') || ss.insertSheet('audit_bridge');
    sh.appendRow([
      body.ts || new Date().toISOString(),
      body.actor || 'UNKNOWN',
      body.action || 'EVENT',
      JSON.stringify(body.payload || {})
    ]);
    return ContentService.createTextOutput(JSON.stringify({ ok: true }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ ok: false, error: err.message }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet() {
  return ContentService.createTextOutput(JSON.stringify({ status: 'EduSphere Sites Bridge Online' }))
    .setMimeType(ContentService.MimeType.JSON);
}
