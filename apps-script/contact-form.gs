/**
 * Weekend Tech — website contact form handler (Google Apps Script).
 *
 * Bound to the "Weekend Tech — website enquiries" Google Sheet.
 * Each submission from weekendtech.org is appended to the "Enquiries" sheet
 * and emailed to hello@weekendtech.org, with Reply-To set to the visitor.
 *
 * Deploy: Deploy > New deployment > Web app
 *   Execute as: Me    Who has access: Anyone
 * Paste the /exec URL into FORM_ENDPOINT in docs/js/main.js.
 * After editing this file, use Deploy > Manage deployments > Edit > New version
 * so the same URL keeps working.
 */

const NOTIFY_TO = 'hello@weekendtech.org';
// The script sends as its owner, and Gmail keeps your own messages to a group out of
// your inbox. A direct copy to the owner makes sure they still see every enquiry.
const OWNER_COPY = 'rushit@weekendtech.org';
const SHEET_NAME = 'Enquiries';
const MAX_LEN = {
  name: 200, email: 254, kind: 100, message: 5000,
  phone: 60, company: 200, role: 200, industry: 100, revenue: 100, outcome: 5000,
};
// New columns go on the end, so rows saved before they existed stay lined up.
const COLUMNS = [
  ['Received', 'received'], ['Name', 'name'], ['Email', 'email'], ['Needs', 'kind'], ['Problem', 'message'],
  ['Phone or WhatsApp', 'phone'], ['Company', 'company'], ['Role', 'role'], ['Industry', 'industry'],
  ['Annual revenue', 'revenue'], ['Good outcome', 'outcome'],
];

function doPost(e) {
  const p = (e && e.parameter) || {};

  // Bots fill the hidden "wt_extra" field; real visitors never see it. (It used to be
  // "company", which browser autofill could fill in for real people.)
  if (p.wt_extra) return json({ ok: true });

  const data = {};
  Object.keys(MAX_LEN).forEach((key) => { data[key] = clean(p[key], MAX_LEN[key]); });
  // The page folds the extra details into `message` for older copies of this script;
  // `problem` is the visitor's own text.
  if (p.problem) data.message = clean(p.problem, MAX_LEN.message);

  if (!data.name || !data.message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    return json({ ok: false, error: 'missing_fields' });
  }

  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    sheet().appendRow(COLUMNS.map(([, key]) => (key === 'received' ? new Date() : asText(data[key]))));
  } finally {
    lock.releaseLock();
  }

  MailApp.sendEmail({
    to: NOTIFY_TO,
    bcc: OWNER_COPY,
    replyTo: data.email,
    name: 'Weekend Tech website',
    subject: `New enquiry: ${data.kind || 'Website'} from ${data.name}${data.company ? `, ${data.company}` : ''}`,
    body: [
      `Name: ${data.name}`,
      `Email: ${data.email}`,
      `Phone or WhatsApp: ${data.phone || '-'}`,
      `Company: ${data.company || '-'}`,
      `Role: ${data.role || '-'}`,
      `Industry: ${data.industry || '-'}`,
      `Annual revenue: ${data.revenue || '-'}`,
      `Needs: ${data.kind || '-'}`,
      '',
      'Problem:',
      data.message,
      '',
      'Good outcome:',
      data.outcome || '-',
      '',
      '— Sent from the contact form on weekendtech.org. Reply to this email to answer them directly.',
    ].join('\n'),
  });

  return json({ ok: true });
}

// Lets you open the /exec URL in a browser to check the deployment is live.
function doGet() {
  return json({ ok: true, service: 'weekendtech contact form' });
}

function sheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sh = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
  const headers = COLUMNS.map(([title]) => title);
  if (sh.getLastColumn() < headers.length) {
    sh.getRange(1, 1, 1, headers.length).setValues([headers]).setFontWeight('bold');
    sh.setFrozenRows(1);
  }
  return sh;
}

// Sheets reads a leading =, +, - or @ as a formula, which would mangle "+91 …" phone numbers.
function asText(value) {
  return /^[=+\-@]/.test(value) ? `'${value}` : value;
}

function clean(value, max) {
  return String(value || '').trim().slice(0, max);
}

function json(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
