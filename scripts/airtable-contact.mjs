// THE CONTACT FORM'S AIRTABLE (the user, 2026-12-09: "I had used airtable in website 1 can we do that again for contact form again and give me link to it").
// Makes the table the website's contact form writes to (app/api/contact/route.js `byAirtable`), or adds the columns it lacks, and prints its link.
//
//   npm run setup:airtable -- --workspace wspXXXXXXXXXXXXXX    a NEW base "Taskmaverick Website" in that workspace, with the table "Contacts"
//   npm run setup:airtable -- --base appXXXXXXXXXXXXXX         the table in a base you already have (the old website's, say)
//   npm run setup:airtable                                    the base AIRTABLE_BASE_ID names
//   options: --name "<base name>"  --table "<table name>" (AIRTABLE_TABLE, default "Contacts")  --test (adds one test row)
//
// It needs AIRTABLE_TOKEN in ~/.secrets/taskmaverick.env (lib/secretEnv.mjs): a personal access token made at https://airtable.com/create/tokens with the scopes
// data.records:write, schema.bases:read and schema.bases:write, and access to that workspace or base. The token is never printed. A base it makes is written to that
// file as AIRTABLE_BASE_ID (not a secret: it is in the base's link). The live site needs both on Vercel too (Project → Settings → Environment Variables).
import fs from 'node:fs';
import { SECRETS_FILE } from '../lib/secretEnv.mjs'; // (importing it loads the keys, from ~/.secrets/taskmaverick.env, outside the project)

const args = process.argv.slice(2);
const arg = (name) => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 ? args[i + 1] : undefined;
};
const TOKEN = process.env.AIRTABLE_TOKEN;
const TABLE = arg('table') || process.env.AIRTABLE_TABLE || 'Contacts';
const BASE_NAME = arg('name') || 'Taskmaverick Website';
const API = 'https://api.airtable.com/v0';

// The columns: the first website's Contacts table's, as they are ("TM: Demo Bookings", appUTMoLj9Dsw6hGv), the names the route writes (`airtableFieldsOf` in
// app/api/contact/route.js). The first is the table's primary column.
const FIELDS = ['Name', 'First Name', 'Last Name', 'Company Name', { name: 'Phone', type: 'phoneNumber' }, 'Email', 'Industry', { name: 'Message', type: 'multilineText' }, 'Source', 'Page', 'Submitted At'].map(
  (f) => (typeof f === 'string' ? { name: f, type: 'singleLineText' } : f)
);
const DESCRIPTION = 'Messages sent from the contact form of the Taskmaverick website (/contact).';

function fail(text) {
  console.error(`\n${text}\n`);
  process.exit(1);
}

async function call(method, path, body) {
  const res = await fetch(`${API}${path}`, {
    method,
    headers: { Authorization: `Bearer ${TOKEN}`, 'Content-Type': 'application/json' },
    body: body ? JSON.stringify(body) : undefined,
  });
  const text = await res.text();
  let data = null;
  try {
    data = JSON.parse(text);
  } catch {}
  if (!res.ok) {
    const why = data?.error?.message || data?.error?.type || data?.error || text.slice(0, 300);
    const hint =
      res.status === 401 ? ' (the token is wrong or expired)' : res.status === 403 || res.status === 404 ? ' (the token has no access to this workspace or base, or lacks a scope: see the top of this file)' : '';
    fail(`Airtable answered ${res.status} to ${method} ${path}: ${typeof why === 'string' ? why : JSON.stringify(why)}${hint}`);
  }
  return data;
}

// A line KEY=value in the secrets file, unless the key is already there
function remember(key, value) {
  let text = '';
  try {
    text = fs.readFileSync(SECRETS_FILE, 'utf8');
  } catch {}
  if (new RegExp(`^\\s*${key}\\s*=`, 'm').test(text)) return false;
  fs.appendFileSync(SECRETS_FILE, `${text && !text.endsWith('\n') ? '\n' : ''}${key}=${value}\n`);
  return true;
}

if (!TOKEN)
  fail(`No AIRTABLE_TOKEN. Make a personal access token at https://airtable.com/create/tokens (scopes: data.records:write, schema.bases:read, schema.bases:write; access: your
workspace), then add this line to ${SECRETS_FILE}:
  AIRTABLE_TOKEN=<the token>`);

let base = arg('base') || process.env.AIRTABLE_BASE_ID;
const workspace = arg('workspace');
let table = null;

if (workspace) {
  // a new base with the table in it
  const made = await call('POST', '/meta/bases', { name: BASE_NAME, workspaceId: workspace, tables: [{ name: TABLE, description: DESCRIPTION, fields: FIELDS }] });
  base = made.id;
  table = made.tables?.find((t) => t.name === TABLE) ?? made.tables?.[0];
  console.log(`Made the base "${BASE_NAME}" (${base}) with the table "${TABLE}".`);
  if (remember('AIRTABLE_BASE_ID', base)) console.log(`Wrote AIRTABLE_BASE_ID=${base} to ${SECRETS_FILE}.`);
  else console.log(`${SECRETS_FILE} already has an AIRTABLE_BASE_ID: set it to ${base}.`);
} else {
  if (!base) fail('Which base? Give --workspace wsp... (a new base) or --base app... (one you have), or set AIRTABLE_BASE_ID.');
  const { tables = [] } = await call('GET', `/meta/bases/${encodeURIComponent(base)}/tables`);
  table = tables.find((t) => t.name === TABLE);
  if (!table) {
    table = await call('POST', `/meta/bases/${encodeURIComponent(base)}/tables`, { name: TABLE, description: DESCRIPTION, fields: FIELDS });
    console.log(`Made the table "${TABLE}" in ${base}.`);
  } else {
    const have = new Set((table.fields ?? []).map((f) => f.name));
    const missing = FIELDS.filter((f) => !have.has(f.name));
    for (const field of missing) await call('POST', `/meta/bases/${encodeURIComponent(base)}/tables/${table.id}/fields`, field);
    console.log(missing.length ? `Added ${missing.map((f) => f.name).join(', ')} to "${TABLE}".` : `"${TABLE}" already has every column.`);
  }
  if (!process.env.AIRTABLE_BASE_ID && remember('AIRTABLE_BASE_ID', base)) console.log(`Wrote AIRTABLE_BASE_ID=${base} to ${SECRETS_FILE}.`);
}
if (TABLE !== 'Contacts' && remember('AIRTABLE_TABLE', TABLE)) console.log(`Wrote AIRTABLE_TABLE=${TABLE} to ${SECRETS_FILE}.`);

if (args.includes('--test')) {
  await call('POST', `/${encodeURIComponent(base)}/${table.id}`, {
    typecast: true,
    records: [{ fields: { Name: 'Test from the setup', Email: 'test@example.com', Message: 'A test row: delete it.', Source: 'Website · Setup test', 'Submitted At': new Date().toISOString().slice(0, 16).replace('T', ' ') + ' UTC' } }],
  });
  console.log('Added a test row.');
}

console.log(`\nThe contact form's table: https://airtable.com/${base}/${table.id}`);
console.log('For the live site, add AIRTABLE_TOKEN and AIRTABLE_BASE_ID on Vercel (Project → Settings → Environment Variables), then redeploy.');
