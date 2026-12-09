/**
 * Death Is a Door — CC Jasper · email sender + public sign-ups
 * A separate Google Apps Script web app.
 *  - Sends offer sheets, checklists and press links straight from the workroom pages.
 *  - Saves public sign-ups (closing party RSVPs, walkthrough requests…) to the
 *    team RSVPs page, and emails the gallery about each one.
 *
 * SET UP / UPDATE (~3 minutes):
 * 1. script.google.com → open the "DIAD mailer" project (signed in as the account
 *    emails should come FROM).
 * 2. Replace all the code with this file. Click Save.
 * 3. Type the team password between the quotes on the TEAM_PASS line below. Save.
 *    (It stays private: Apps Script code is not public, unlike the website.)
 * 4. Deploy → Manage deployments → pencil (edit) on the existing Web app →
 *    Version: "New version" → Deploy. Approve permissions if asked.
 *    Editing the existing deployment keeps the same web app URL, so the site
 *    needs no change.
 */

var SECRET = 'ccj-diad-mail-2026';            // must match the pages
var ALWAYS_CC = ['s@ccjasper.nyc', 'gallery@ccjasper.nyc', 'doug@allart.la'];
var FROM_NAME = 'CC Jasper';
var REPLY_TO = 'gallery@ccjasper.nyc';
var DAILY_LIMIT = 60;                          // safety cap on sends per day

// Public sign-ups are written to the team's shared store (the one the workroom uses).
var SYNC_URL = 'https://script.google.com/macros/s/AKfycbxFcWwhdD7p_ik8z8d4CxQK38QbWZ8na921Riq3deBbDcswPMJPL_MFHpkR5TZmkV6hPg/exec';
var TEAM_PASS = '';                            // ← type the team password here
var SIGNUP_KEYS = { 'didad-closing-rsvp': 'Closing party RSVP', 'didad-walkthrough-requests': 'Walkthrough request',
                    'didad-afterparty-rsvp': 'After-party RSVP', 'didad-scentclub-rsvp': 'Scent club RSVP' };

function doPost(e) {
  try {
    var d = JSON.parse(e.postData.contents || '{}');
    if (d.secret !== SECRET) return out({ ok: false, error: 'not allowed' });
    var res = { ok: true };
    if (d.action === 'signup') {
      try { res.saved = saveSignup(d); } catch (se) { res.saved = { ok: false, error: String(se) }; }
      if (!res.saved.ok) res.ok = false;
    }
    if (d.to) {
      var sent = sendMail(d);
      res.mailed = sent;
      if (!sent.ok && d.action !== 'signup') return out(sent);
    }
    return out(res);
  } catch (err) {
    return out({ ok: false, error: String(err) });
  }
}

function sendMail(d) {
  var to = String(d.to || '').trim();
  if (!/^[^\s@,]+@[^\s@,]+\.[^\s@,]+$/.test(to)) return { ok: false, error: 'bad address' };
  var props = PropertiesService.getScriptProperties(), day = Utilities.formatDate(new Date(), 'America/New_York', 'yyyy-MM-dd');
  var n = Number(props.getProperty('n-' + day) || 0);
  if (n >= DAILY_LIMIT) return { ok: false, error: 'daily limit reached' };
  var opts = { name: FROM_NAME, replyTo: String(d.replyTo || REPLY_TO), cc: ALWAYS_CC.filter(function (c) { return c.toLowerCase() !== to.toLowerCase(); }).join(',') };
  if (d.pdf) opts.attachments = [Utilities.newBlob(Utilities.base64Decode(String(d.pdf).replace(/^data:[^,]+,/, '')), 'application/pdf', String(d.filename || 'Death Is a Door.pdf'))];
  var subject = String(d.subject || 'Death Is a Door — CC Jasper').slice(0, 200);
  var body = String(d.body || '').slice(0, 20000);
  MailApp.sendEmail(to, subject, body, opts);
  props.setProperty('n-' + day, String(n + 1));
  return { ok: true, sentAt: new Date().toISOString() };
}

function saveSignup(d) {
  var key = String(d.key || ''), label = SIGNUP_KEYS[key];
  if (!label) return { ok: false, error: 'unknown form' };
  if (!TEAM_PASS) return { ok: false, error: 'TEAM_PASS not set in the mailer' };
  var en = d.entry || {}, email = String(en.email || '').trim().slice(0, 200), name = String(en.name || '').trim().slice(0, 120);
  if (!name || !/^[^\s@,]+@[^\s@,]+\.[^\s@,]+$/.test(email)) return { ok: false, error: 'missing name or email' };
  var clean = { at: Date.now(), name: name, email: email, status: 'Requested' };
  ['guests', 'role', 'when'].forEach(function (f) { if (en[f] != null) clean[f] = typeof en[f] === 'number' ? en[f] : String(en[f]).slice(0, 120); });
  var lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    var all = JSON.parse(UrlFetchApp.fetch(SYNC_URL + '?t=' + Date.now(), { muteHttpExceptions: true }).getContentText() || '{}');
    var cur = all[key] && all[key].value, L = Array.isArray(cur) ? cur : [];
    L = L.filter(function (x) { return String(x.email || '').toLowerCase() !== email.toLowerCase(); });
    L.push(clean);
    var r = UrlFetchApp.fetch(SYNC_URL, { method: 'post', contentType: 'text/plain', muteHttpExceptions: true, followRedirects: true,
      payload: JSON.stringify({ key: key, value: L, by: name + ' (RSVP)', page: 'rsvp', pass: TEAM_PASS,
        log: [{ ts: clean.at, action: label, text: [name, clean.role, clean.when, email].filter(Boolean).join(' · ') }] }) });
    var txt = r.getContentText() || '';
    var j = {}; try { j = JSON.parse(txt); } catch (_) {}
    if (j && j.ok === false) return { ok: false, error: 'store: ' + (j.error || 'rejected') };
    return { ok: true, count: L.length };
  } finally { lock.releaseLock(); }
}

// Run this once from the editor (pick "authorize" in the function menu, click Run)
// to grant the permissions the mailer needs.
function authorize() {
  UrlFetchApp.fetch(SYNC_URL, { muteHttpExceptions: true });
  Logger.log('Emails left today: ' + MailApp.getRemainingDailyQuota());
}

function doGet() { return out({ ok: true, service: 'DIAD mailer', signups: !!TEAM_PASS }); }
function out(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
