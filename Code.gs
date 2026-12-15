// Tempel di Google Sheet: Extensions > Apps Script. Lalu Deploy > New deployment > Web app
// (Execute as: Me, Who has access: Anyone). Salin alamat berakhiran /exec ke PWA.
const KUNCI = '';      // isi kata sandi bebas (samakan di PWA), atau biarkan kosong
const SHEET = 'Data';  // nama tab tujuan, dibuat otomatis kalau belum ada

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(30000);
  try {
    const body = JSON.parse(e.postData.contents);
    if (KUNCI && body.key !== KUNCI) return out({ ok: false, error: 'kata sandi salah' });
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sh = ss.getSheetByName(SHEET) || ss.insertSheet(SHEET);
    if (sh.getLastRow() === 0) sh.appendRow(['lokasi', 'perangkat', 'waktu', 'epoch', 'suhu_c', 'rh_persen', 'baterai_mv']);
    const n = sh.getLastRow();
    const seen = new Set();
    if (n > 1) sh.getRange(2, 2, n - 1, 3).getValues().forEach(r => seen.add(r[0] + '|' + r[2]));
    const fresh = body.rows.filter(r => !seen.has(r[1] + '|' + r[3]));
    if (fresh.length) sh.getRange(n + 1, 1, fresh.length, 7).setValues(fresh);
    return out({ ok: true, added: fresh.length });
  } catch (err) {
    return out({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

function out(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
