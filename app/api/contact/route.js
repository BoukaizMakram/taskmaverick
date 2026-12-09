// THE CONTACT FORM'S MESSAGES (components/Contact.jsx; the user, 2026-12-08).
//   POST {topic, name, email, company, size, message, website, page} → sends the message, then {ok: true}.
// It is sent the ways set up in the environment, every one of them (none is set up by default):
//   AIRTABLE_TOKEN + AIRTABLE_BASE_ID → a row in the base's table AIRTABLE_TABLE, as the first website did (the user, 2026-12-09: "I had used airtable in website 1 can
//                     we do that again for contact form"): the first website's own table, "Contacts" in the base "TM: Demo Bookings" (appUTMoLj9Dsw6hGv,
//                     tbl6pfo8kSDNKL79B), its columns as they are: Name, First Name, Last Name, Email, Company Name, Message (the topic and the team size on its first
//                     line), Source, Page, Submitted At. The token is a personal access token (airtable.com/create/tokens) with data.records:write on that base; all three
//                     locally in ~/.secrets/taskmaverick.env, on Vercel Environment Variables. (scripts/airtable-contact.mjs makes such a table in another base.)
//   RESEND_API_KEY  → an email through Resend (https://resend.com), to CONTACT_TO (default contact@taskmaverick.com), from CONTACT_FROM (a sender on a domain verified at
//                     Resend, e.g. "Taskmaverick Website <website@taskmaverick.com>"), its Reply-To the visitor's email;
//   CONTACT_WEBHOOK_URL → the message as JSON, POSTed there (Slack, Zapier, Make, a CRM ...).
// With none set it answers 501, and the page opens the message in the visitor's email app instead (ready to send to contact@taskmaverick.com).
// `website` is a field people never see: a form that fills it is a robot's, answered "ok" and dropped.

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const TO = process.env.CONTACT_TO || 'contact@taskmaverick.com';
const FROM = process.env.CONTACT_FROM || 'Taskmaverick Website <onboarding@resend.dev>';
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const LIMIT = {name: 120, email: 200, company: 160, size: 40, topic: 60, message: 5000, page: 500};

// at most 5 messages from one address in 10 minutes (kept in this instance's memory: a brake, not a wall)
const WINDOW = 10 * 60 * 1000, MAX = 5;
const recent = new Map();
function tooMany(ip) {
  const now = Date.now(), list = (recent.get(ip) ?? []).filter(t => now - t < WINDOW);
  list.push(now);
  recent.set(ip, list);
  if (recent.size > 2000) for (const [key, times] of recent) if (!times.some(t => now - t < WINDOW)) recent.delete(key);
  return list.length > MAX;
}

const clean = (value, max) => String(value ?? '').replace(/\r\n?/g, '\n').trim().slice(0, max);
const oneLine = value => value.replace(/\s+/g, ' ');

async function byEmail(m) {
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {Authorization: `Bearer ${process.env.RESEND_API_KEY}`, 'Content-Type': 'application/json'},
    body: JSON.stringify({
      from: FROM,
      to: [TO],
      reply_to: m.email,
      subject: oneLine(`${m.topic || 'Contact'} · ${m.name}${m.company ? ` (${m.company})` : ''}`),
      text: [
        `Name: ${m.name}`,
        `Email: ${m.email}`,
        m.company ? `Company: ${m.company}` : null,
        m.size ? `Team size: ${m.size}` : null,
        m.topic ? `Topic: ${m.topic}` : null,
        '',
        m.message,
        '',
        `Sent from ${m.page || 'the website'} at ${m.at}`,
      ].filter(x => x != null).join('\n'),
    }),
  });
  if (!res.ok) throw new Error(`Resend ${res.status}: ${(await res.text()).slice(0, 300)}`);
}

// The row's fields: the Contacts table's columns (FIELDS in scripts/airtable-contact.mjs). Its columns are text: the time is written "2026-12-09 14:32 UTC".
const SOURCE = 'Website · Contact form';
const stampOf = iso => iso.slice(0, 16).replace('T', ' ') + ' UTC';
function airtableFieldsOf(m) {
  const [first, ...rest] = m.name.split(' ');
  const head = [m.topic ? `Topic: ${m.topic}` : null, m.size ? `Team size: ${m.size}` : null].filter(Boolean).join(' · ');
  const fields = {
    Name: m.name,
    'First Name': first,
    'Last Name': rest.join(' '),
    Email: m.email,
    'Company Name': m.company,
    Message: head ? `${head}

${m.message}` : m.message,
    Source: SOURCE,
    Page: m.page,
    'Submitted At': stampOf(m.at),
  };
  return Object.fromEntries(Object.entries(fields).filter(([, v]) => v));
}

async function byAirtable(m) {
  const table = process.env.AIRTABLE_TABLE || 'Contacts';
  const res = await fetch(`https://api.airtable.com/v0/${encodeURIComponent(process.env.AIRTABLE_BASE_ID)}/${encodeURIComponent(table)}`, {
    method: 'POST',
    headers: {Authorization: `Bearer ${process.env.AIRTABLE_TOKEN}`, 'Content-Type': 'application/json'},
    body: JSON.stringify({typecast: true, records: [{fields: airtableFieldsOf(m)}]}),
  });
  if (!res.ok) throw new Error(`Airtable ${res.status}: ${(await res.text()).slice(0, 300)}`);
}

async function byWebhook(m) {
  const res = await fetch(process.env.CONTACT_WEBHOOK_URL, {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({type: 'contact', ...m}),
  });
  if (!res.ok) throw new Error(`Webhook ${res.status}`);
}

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json({ok: false, error: 'bad-request'}, {status: 400});
  }
  if (clean(body?.website, 200)) return Response.json({ok: true});

  const m = {
    topic: oneLine(clean(body.topic, LIMIT.topic)),
    name: oneLine(clean(body.name, LIMIT.name)),
    email: oneLine(clean(body.email, LIMIT.email)),
    company: oneLine(clean(body.company, LIMIT.company)),
    size: oneLine(clean(body.size, LIMIT.size)),
    message: clean(body.message, LIMIT.message),
    page: oneLine(clean(body.page, LIMIT.page)),
    at: new Date().toISOString(),
  };
  if (!m.name || !EMAIL.test(m.email) || !m.message) return Response.json({ok: false, error: 'invalid'}, {status: 422});

  const ways = [
    process.env.AIRTABLE_TOKEN && process.env.AIRTABLE_BASE_ID ? byAirtable : null,
    process.env.RESEND_API_KEY ? byEmail : null,
    process.env.CONTACT_WEBHOOK_URL ? byWebhook : null,
  ].filter(Boolean);
  if (!ways.length) return Response.json({ok: false, error: 'not-set-up'}, {status: 501});

  const ip = (request.headers.get('x-forwarded-for') ?? '').split(',')[0].trim() || request.headers.get('x-real-ip') || 'local';
  if (tooMany(ip)) return Response.json({ok: false, error: 'too-many'}, {status: 429});

  const results = await Promise.allSettled(ways.map(send => send(m)));
  results.filter(r => r.status === 'rejected').forEach(r => console.error('[contact]', r.reason?.message ?? r.reason));
  if (!results.some(r => r.status === 'fulfilled')) return Response.json({ok: false, error: 'not-sent'}, {status: 502});
  return Response.json({ok: true});
}
