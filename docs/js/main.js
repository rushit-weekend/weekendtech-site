// Mobile navigation
const toggle = document.querySelector('.nav-toggle');
const nav = document.getElementById('site-nav');

function setNav(open) {
  toggle.setAttribute('aria-expanded', String(open));
  nav.classList.toggle('is-open', open);
}

toggle.addEventListener('click', () => setNav(toggle.getAttribute('aria-expanded') !== 'true'));
nav.addEventListener('click', (e) => { if (e.target.closest('a')) setNav(false); });
// Close when the visitor taps elsewhere or tabs out of the open menu
document.addEventListener('click', (e) => {
  if (nav.classList.contains('is-open') && !nav.contains(e.target) && !toggle.contains(e.target)) setNav(false);
});
nav.addEventListener('focusout', (e) => {
  if (nav.classList.contains('is-open') && !nav.contains(e.relatedTarget) && e.relatedTarget !== toggle) setNav(false);
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && nav.classList.contains('is-open')) { setNav(false); toggle.focus(); }
});

document.getElementById('year').textContent = new Date().getFullYear();

// Contact form: validate, then send to the Google Apps Script web app
// (apps-script/contact-form.gs), which emails hello@ and logs to a Google Sheet.
const FORM_ENDPOINT = 'https://script.google.com/macros/s/AKfycbwnbxQdB1M8q4NC6qsgfVOx0ZhTUdNllQxCl_Rw6CWXOYsJemCMM_J3-9KcCxr9uHJoug/exec';
const CONTACT_EMAIL = 'hello@weekendtech.org';
const form = document.getElementById('contact-form');
const note = document.getElementById('form-note');
const submit = form.querySelector('button[type="submit"]');
const submitLabel = submit.textContent;

const checks = {
  name: (v) => v.trim().length > 0,
  email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()),
  company: (v) => v.trim().length > 0,
  message: (v) => v.trim().length > 0,
};

function validate(field) {
  const ok = checks[field.name](field.value);
  const error = document.getElementById(`${field.name}-error`);
  field.setAttribute('aria-invalid', String(!ok));
  if (ok) field.removeAttribute('aria-describedby');
  else field.setAttribute('aria-describedby', error.id);
  error.hidden = ok;
  return ok;
}

Object.keys(checks).forEach((name) => {
  form.elements[name].addEventListener('blur', (e) => {
    if (e.target.value || e.target.getAttribute('aria-invalid')) validate(e.target);
  });
});

function showSent(email) {
  const sent = document.createElement('div');
  sent.className = 'form-sent';
  sent.setAttribute('role', 'status');
  sent.tabIndex = -1;
  sent.innerHTML = '<h3>Thanks, we have your details</h3><p></p>';
  sent.querySelector('p').textContent = `We'll reply to ${email} the same working day to set up a discovery call. If it's urgent, write to ${CONTACT_EMAIL}.`;
  form.replaceWith(sent);
  sent.focus();
}

// Everything the visitor typed, with the extra details folded into `message`. A copy of the
// Apps Script that predates these fields only saves name, email, kind and message, so this
// keeps nothing from being lost. The current script reads `problem` and the separate fields.
const DETAILS = [
  ['phone', 'Phone or WhatsApp'], ['company', 'Company'], ['role', 'Role'], ['industry', 'Industry'],
  ['revenue', 'Annual revenue'], ['outcome', 'Good outcome'],
];

function payload() {
  const body = new URLSearchParams(new FormData(form));
  const problem = body.get('message').trim();
  const details = DETAILS
    .map(([name, label]) => [label, (body.get(name) || '').trim()])
    .filter(([, value]) => value)
    .map(([label, value]) => `${label}: ${value}`);
  body.set('problem', problem);
  body.set('message', [problem, ...details].join('\n\n'));
  return body;
}

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const invalid = Object.keys(checks).map((n) => form.elements[n]).filter((f) => !validate(f));
  if (invalid.length) { invalid[0].focus(); return; }

  submit.disabled = true;
  submit.textContent = 'Sending…';
  note.textContent = '';
  note.classList.remove('is-error');
  note.setAttribute('role', 'status');

  try {
    const res = await fetch(FORM_ENDPOINT, { method: 'POST', body: payload() });
    let data = null;
    try { data = await res.json(); } catch { /* not JSON, handled below */ }
    // Apps Script runs the script, then redirects to googleusercontent.com for the reply.
    // That last hop occasionally returns an HTML page instead of the JSON, but by then the
    // enquiry is already saved and emailed, so a redirected response still counts as sent.
    const delivered = data ? data.ok : res.redirected && new URL(res.url).hostname.endsWith('googleusercontent.com');
    if (!delivered) throw new Error((data && data.error) || 'send_failed');
    showSent(form.elements.email.value.trim());
  } catch {
    submit.disabled = false;
    submit.textContent = submitLabel;
    note.classList.add('is-error');
    note.setAttribute('role', 'alert');
    note.textContent = "Your details didn't send. Check your connection and try again, or email ";
    const mail = document.createElement('a');
    mail.href = `mailto:${CONTACT_EMAIL}`;
    mail.textContent = CONTACT_EMAIL;
    note.append(mail, '.');
  }
});
