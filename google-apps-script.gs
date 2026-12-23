/**
 * Miracle & Okenwa: RSVP + QR gate check-in.
 * Paste into Extensions > Apps Script of a Google Sheet, then deploy as a Web app
 * (Execute as: Me, Who has access: Anyone). See README.md.
 *
 * Staff PIN: Project Settings (gear) > Script Properties > add STAFF_PIN.
 * Never type the PIN into this file if the file is in a public repository.
 */
var SHEET = 'Guest List';
var HEAD = ['Time', 'Code', 'Name', 'Phone', 'Attending', 'Guests', 'Message', 'Days', 'Traditional check-in', 'Wedding check-in'];
// Scans before 31 Dec 2026 count for the Traditional; from then on, for the Wedding.
function today_() { return new Date() < new Date('2026-12-31T00:00:00+01:00') ? 'Traditional' : 'Wedding'; }
function col_() { return today_() === 'Traditional' ? 8 : 9; }

function sheet_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sh = ss.getSheetByName(SHEET) || ss.insertSheet(SHEET);
  if (sh.getLastRow() === 0) { sh.appendRow(HEAD); sh.setFrozenRows(1); }
  return sh;
}
function clean_(v, max) {
  var s = String(v == null ? '' : v).trim().slice(0, max);
  return /^[=+\-@\t\r]/.test(s) ? "'" + s : s;   // stops spreadsheet formulas
}
function digits_(v) { return String(v).replace(/\D/g, ''); }
function json_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }

function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    var d = JSON.parse(e.postData.contents);
    if (d.website) return json_({ ok: false, error: 'spam' });
    var code = String(d.code || '');
    var name = clean_(d.name, 80), phone = digits_(d.phone).slice(0, 20);
    if (!/^UO-[A-Z2-9]{8}$/.test(code) || name.length < 2 || phone.length < 7) return json_({ ok: false, error: 'invalid' });
    var attending = d.attending === 'Yes' ? 'Yes' : 'No';
    var guests = attending === 'Yes' ? Math.min(5, Math.max(1, parseInt(d.guests, 10) || 1)) : 0;
    var days = ['Both', 'Traditional', 'Wedding'].indexOf(d.days) >= 0 ? d.days : 'Both';

    lock.waitLock(20000);
    var sh = sheet_();
    var rows = sh.getDataRange().getValues();
    for (var i = 1; i < rows.length; i++) {
      var sameCode = rows[i][1] === code;
      var samePerson = digits_(rows[i][3]) === phone && String(rows[i][2]).toLowerCase() === name.toLowerCase();
      if (sameCode && !samePerson) return json_({ ok: false, error: 'invalid' });
      if (samePerson) {
        // once someone has been admitted, their reply is locked
        if (!rows[i][8] && !rows[i][9]) sh.getRange(i + 1, 5, 1, 4).setValues([[attending, guests, clean_(d.message, 500), days]]);
        else { guests = rows[i][5]; days = rows[i][7]; }
        return json_({ ok: true, code: rows[i][1], guests: guests, days: days });
      }
    }
    // the leading ' keeps the zero at the start of phone numbers
    sh.appendRow([new Date(), code, name, "'" + phone, attending, guests, clean_(d.message, 500), days, '', '']);
    return json_({ ok: true, code: code, guests: guests, days: days });
  } catch (err) {
    return json_({ ok: false, error: 'server' });
  } finally {
    lock.releaseLock();
  }
}

function find_(code) {
  var sh = sheet_(), rows = sh.getDataRange().getValues();
  var c = String(code || '').trim().toUpperCase();
  if (c && c.indexOf('UO-') !== 0) c = 'UO-' + c;
  for (var i = 1; i < rows.length; i++) if (rows[i][1] === c) return { sh: sh, row: i + 1, v: rows[i] };
  return null;
}
function time_(t) { return t ? Utilities.formatDate(new Date(t), 'Africa/Lagos', 'd MMM, h:mm a') : ''; }
function view_(f) {
  if (!f) return { status: 'NOT FOUND' };
  var at = f.v[col_()];
  var listed = f.v[7] === 'Both' || f.v[7] === today_();
  var status = f.v[4] !== 'Yes' ? 'DECLINED' : !listed ? 'NOT LISTED FOR TODAY' : at ? 'ALREADY CHECKED IN' : 'VALID';
  return { status: status, code: f.v[1], name: String(f.v[2]), guests: f.v[5], days: f.v[7], at: time_(at) };
}

/** Called by the check-in page. */
function lookup(code) { return view_(find_(code)); }

function checkIn(code, pin) {
  var real = PropertiesService.getScriptProperties().getProperty('STAFF_PIN');
  if (!real) return { error: 'No STAFF_PIN has been set in Script Properties.' };
  var cache = CacheService.getScriptCache(), fails = Number(cache.get('fails') || 0);
  if (fails >= 15) return { error: 'Too many wrong PINs. Wait 10 minutes.' };
  if (String(pin) !== String(real)) { cache.put('fails', String(fails + 1), 600); return { error: 'Wrong PIN.' }; }
  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    var f = find_(code);
    var before = view_(f);
    if (before.status !== 'VALID') return before;
    f.sh.getRange(f.row, col_() + 1).setValue(new Date());
    before.status = 'CHECKED IN';
    return before;
  } finally { lock.releaseLock(); }
}

/** The page that opens when a gate pass QR is scanned. */
function doGet(e) {
  var code = String((e && e.parameter && e.parameter.code) || '').replace(/[^A-Za-z0-9-]/g, '').slice(0, 12);
  var html = '<!doctype html><meta charset="utf-8"><style>'
    + 'body{font-family:system-ui,sans-serif;margin:0;padding:20px;text-align:center;background:#fdf8ee;color:#33170f}'
    + 'input,button{font-size:20px;padding:14px;width:100%;box-sizing:border-box;margin:6px 0;border-radius:8px;border:1px solid #855000}'
    + 'button{background:#6d1028;color:#fff}#s{font-size:30px;font-weight:700;padding:22px;border-radius:10px;color:#fff;background:#666}'
    + '</style><h2>Miracle &amp; Okenwa · Gate Check</h2><div id="s">Enter a pass code</div><h2 id="n"></h2><p id="d"></p>'
    + '<input id="c" placeholder="Pass code" value="' + code + '"><button onclick="look()">Look up</button>'
    + '<input id="p" type="password" inputmode="numeric" placeholder="Staff PIN"><button onclick="admit()">Check in</button>'
    + '<script>function $(i){return document.getElementById(i)}'
    + 'try{$("p").value=localStorage.getItem("pin")||""}catch(e){}'
    + 'function show(r){if(r.error){$("d").textContent=r.error;return}'
    + '$("s").textContent=r.status;$("s").style.background=(r.status==="VALID"||r.status==="CHECKED IN")?"#2e6b1f":"#a3001e";'
    + '$("n").textContent=r.name||"";$("d").textContent=r.code?("Admits "+r.guests+" · "+r.days+(r.at?" · checked in "+r.at:"")):""}'
    + 'function fail(){$("d").textContent="Network problem. Try again."}'
    + 'function look(){$("d").textContent="Checking…";google.script.run.withSuccessHandler(show).withFailureHandler(fail).lookup($("c").value)}'
    + 'function admit(){try{localStorage.setItem("pin",$("p").value)}catch(e){}$("d").textContent="Checking in…";'
    + 'google.script.run.withSuccessHandler(show).withFailureHandler(fail).checkIn($("c").value,$("p").value)}'
    + 'if($("c").value)look();</script>';
  return HtmlService.createHtmlOutput(html).setTitle('Gate check')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}
