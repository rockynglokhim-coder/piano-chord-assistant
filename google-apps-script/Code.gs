/**
 * Piano Chord Assistant V1 — read-only Chord Database endpoint.
 * Attach this script to the Google Sheet that contains the "Chord Database" tab.
 */
function doGet() {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Chord Database');
  if (!sheet) {
    return jsonResponse_({ ok: false, error: 'Chord Database sheet not found' });
  }

  const values = sheet.getDataRange().getDisplayValues();
  if (values.length < 2) {
    return jsonResponse_({ ok: false, error: 'Chord Database is empty' });
  }

  // Locate the real header row so the title rows in the source workbook are allowed.
  const headerRowIndex = values.findIndex(row => row[0] === 'Chord' && row.includes('Left_151') && row.includes('Right_351'));
  if (headerRowIndex < 0) {
    return jsonResponse_({ ok: false, error: 'Required headers were not found' });
  }

  const headers = values[headerRowIndex];
  const chords = values.slice(headerRowIndex + 1)
    .filter(row => row[0])
    .map(row => Object.fromEntries(headers.map((header, index) => [header, row[index]])));

  return jsonResponse_({ ok: true, sheet: 'Chord Database', count: chords.length, chords: chords });
}

function jsonResponse_(payload) {
  return ContentService
    .createTextOutput(JSON.stringify(payload))
    .setMimeType(ContentService.MimeType.JSON);
}
