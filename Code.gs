const SPREADSHEET_ID = '1WnpVnRN102DcCEemmJEJYmpImrtIa7jYOgOg89u7FHY';
const DATA_SHEET_NAME = 'ServiceData';
const SECTION_NAMES = ['tables', 'staff', 'orders', 'turnovers'];
const MAX_POST_CHARS = 180000;

function doGet(e) {
  const result = { ok: true, state: readState_() };
  const callback = e && e.parameter ? e.parameter.callback : '';
  if (callback) {
    if (!/^[A-Za-z_$][\w$]*$/.test(callback)) {
      return output_('Invalid callback', ContentService.MimeType.TEXT);
    }
    return output_(callback + '(' + JSON.stringify(result) + ');', ContentService.MimeType.JAVASCRIPT);
  }
  return output_(JSON.stringify(result), ContentService.MimeType.JSON);
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const raw = e && e.parameter ? e.parameter.payload : '';
    if (!raw || raw.length > MAX_POST_CHARS) throw new Error('Missing or oversized payload.');
    const state = JSON.parse(raw);
    validateState_(state);
    const sheet = dataSheet_();
    const now = new Date();
    const values = [['section', 'json_data', 'updated_at']];
    SECTION_NAMES.forEach(name => values.push([name, JSON.stringify(state[name]), now]));
    sheet.clearContents();
    sheet.getRange(1, 1, values.length, values[0].length).setValues(values);
    sheet.setFrozenRows(1);
    sheet.autoResizeColumns(1, 3);
    return output_(JSON.stringify({ok: true}), ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}

function readState_() {
  const sheet = dataSheet_();
  if (sheet.getLastRow() < 2) return null;
  const rows = sheet.getRange(2, 1, sheet.getLastRow() - 1, 2).getValues();
  const state = {};
  rows.forEach(row => {
    const key = String(row[0] || '');
    if (SECTION_NAMES.indexOf(key) >= 0 && row[1]) state[key] = JSON.parse(row[1]);
  });
  return SECTION_NAMES.every(name => Array.isArray(state[name])) ? state : null;
}

function dataSheet_() {
  const spreadsheet = SpreadsheetApp.openById(SPREADSHEET_ID);
  let sheet = spreadsheet.getSheetByName(DATA_SHEET_NAME);
  if (!sheet) {
    sheet = spreadsheet.getSheets()[0];
    if (sheet && sheet.getLastRow() === 0) sheet.setName(DATA_SHEET_NAME);
    else sheet = spreadsheet.insertSheet(DATA_SHEET_NAME);
  }
  if (sheet.getLastRow() === 0) {
    sheet.getRange(1, 1, 1, 3).setValues([['section', 'json_data', 'updated_at']]);
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function validateState_(state) {
  if (!state || typeof state !== 'object' || Array.isArray(state)) throw new Error('Invalid state.');
  SECTION_NAMES.forEach(name => {
    if (!Array.isArray(state[name])) throw new Error('Missing section: ' + name);
    if (state[name].length > 500) throw new Error('Too many rows in ' + name);
  });
}

function output_(text, mimeType) {
  return ContentService.createTextOutput(text).setMimeType(mimeType);
}
