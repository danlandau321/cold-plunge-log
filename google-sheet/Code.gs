// Cold plunge log: the script that lets the app save to this Google Sheet.
// Setup steps are in make-your-own.md.

// 1. Make up your own connection key and type it between the quotes.
//    It works like a password: at least 12 characters, and don't share it.
const KEY = 'CHANGE-ME';

// Everything below can stay as it is.
const TAB = 'Sessions';
const COLS = ['id', 'when', 'kind', 'secs', 'water', 'air', 'src', 'place', 'lat', 'lon', 'at', 'upd'];
const NUMBERS = ['secs', 'water', 'air', 'lat', 'lon', 'at', 'upd'];

// The app sends its new and changed sessions here and gets the full list back.
function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    if (KEY === 'CHANGE-ME' || KEY.length < 12) {
      return reply({ error: 'Set your own connection key (12+ characters) on line 6 of the script, then deploy a new version.' });
    }
    const req = JSON.parse(e.postData.contents);
    if (req.key !== KEY) return reply({ error: 'key' });

    lock.waitLock(20000);
    const sheet = getSheet();
    const rows = readRows(sheet);
    let changed = false;

    for (const id of req.del || []) {
      if (rows.delete(String(id))) changed = true;
    }
    for (const r of req.up || []) {
      if (!r || !r.id) continue;
      const id = String(r.id);
      const old = rows.get(id);
      // If two devices changed the same session, the newer change wins.
      if (old && Number(old.upd) > Number(r.upd)) continue;
      rows.set(id, { ...r, id });
      changed = true;
    }

    if (changed) writeRows(sheet, rows);
    return reply({ rows: [...rows.values()] });
  } catch (err) {
    return reply({ error: String((err && err.message) || err) });
  } finally {
    try { lock.releaseLock(); } catch (_) {}
  }
}

// Opening the web app URL in a browser shows this, so you can tell it's deployed.
function doGet() {
  return ContentService.createTextOutput('The cold plunge log script is running.');
}

function reply(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

function getSheet() {
  const book = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = book.getSheetByName(TAB) || book.insertSheet(TAB);
  if (sheet.getLastRow() === 0) {
    sheet.getRange(1, 1, 1, COLS.length).setValues([COLS]).setFontWeight('bold');
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function readRows(sheet) {
  const rows = new Map();
  const last = sheet.getLastRow();
  if (last < 2) return rows;
  for (const line of sheet.getRange(2, 1, last - 1, COLS.length).getValues()) {
    const r = {};
    COLS.forEach((c, i) => {
      const v = line[i];
      if (c === 'when') return; // only there for people reading the Sheet
      r[c] = NUMBERS.includes(c) ? (v === '' || v === null || isNaN(v) ? null : Number(v)) : String(v);
    });
    if (r.id) rows.set(r.id, r);
  }
  return rows;
}

function writeRows(sheet, rows) {
  const list = [...rows.values()].sort((a, b) => (b.at || 0) - (a.at || 0)); // newest first
  const old = sheet.getLastRow();
  if (old > 1) sheet.getRange(2, 1, old - 1, COLS.length).clearContent();
  if (!list.length) return;
  const text = v => {
    v = String(v == null ? '' : v);
    return /^[=+@-]/.test(v) ? "'" + v : v; // never let typed text turn into a formula
  };
  const values = list.map(r => COLS.map(c => {
    if (c === 'when') return r.at ? new Date(r.at) : '';
    if (NUMBERS.includes(c)) return typeof r[c] === 'number' && isFinite(r[c]) ? r[c] : '';
    return text(r[c]);
  }));
  sheet.getRange(2, 1, list.length, 1).setNumberFormat('@'); // ids stay text
  sheet.getRange(2, 2, list.length, 1).setNumberFormat('yyyy-mm-dd h:mm am/pm');
  sheet.getRange(2, 1, list.length, COLS.length).setValues(values);
}
