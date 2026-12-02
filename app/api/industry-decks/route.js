// The admin dashboard's PowerPoint uploads for the industries (/admin/industries). Local-only, like the
// other admin routes: no auth, so every method answers 404 in production.
//
//   GET                       -> {decks: {[industry]: summary | null}}
//   GET ?job=<id>             -> the conversion's progress {state, phase, done, total, error, deck}
//   POST multipart {industry, file}  -> {job}: the file is kept, then PowerPoint converts it in the background
//   DELETE ?industry=<id>     -> the deck is removed and the industry shows its generated content again
//
// The work is lib/industryDeckImport.mjs; the files are described in lib/industryUploads.mjs.

import path from 'node:path';

import { INDUSTRY_ORDER } from '@/lib/industryDecks';
import { deckSummary, isIndustry, readDeck } from '@/lib/industryUploads.mjs';
import { PPT_EXTS, importDeck, keepSource, removeDeck } from '@/lib/industryDeckImport.mjs';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const PROD = process.env.NODE_ENV === 'production';
const MAX_BYTES = 1024 * 1024 * 1024; // 1 GB: decks with videos are big

// One conversion at a time (PowerPoint is one program); kept on globalThis so a hot reload keeps it.
const jobs = (globalThis.__tmDeckJobs ||= new Map());
const running = () => [...jobs.values()].find((j) => j.state === 'running') || null;
let counter = 0;

const json = (body, status = 200) => Response.json(body, { status, headers: { 'Cache-Control': 'no-store' } });

export async function GET(request) {
  if (PROD) return new Response(null, { status: 404 });
  const url = new URL(request.url);
  const id = url.searchParams.get('job');
  if (id) {
    const job = jobs.get(id);
    if (!job) return json({ error: 'No such job' }, 404);
    return json(job);
  }
  const decks = {};
  for (const ind of INDUSTRY_ORDER) decks[ind] = deckSummary(readDeck(ind));
  return json({ decks, busy: running()?.industry || null });
}

export async function POST(request) {
  if (PROD) return new Response(null, { status: 404 });
  const busy = running();
  if (busy) return json({ error: `PowerPoint is still converting the ${busy.industry} deck.` }, 409);

  let form;
  try {
    form = await request.formData();
  } catch {
    return json({ error: 'Expected multipart form data' }, 400);
  }
  const industry = String(form.get('industry') || '');
  const file = form.get('file');
  if (!isIndustry(industry)) return json({ error: 'Unknown industry' }, 400);
  if (!file || typeof file.arrayBuffer !== 'function') return json({ error: 'No file provided' }, 400);
  const name = path.basename(String(file.name || 'deck.pptx'));
  if (!PPT_EXTS.includes(path.extname(name).toLowerCase())) {
    return json({ error: `Upload a PowerPoint file (${PPT_EXTS.join(', ')}).` }, 415);
  }
  const buf = Buffer.from(await file.arrayBuffer());
  if (buf.length === 0 || buf.length > MAX_BYTES) return json({ error: 'File too large or empty' }, 413);

  let source;
  try {
    source = await keepSource(industry, buf, name);
  } catch (e) {
    return json({ error: e.message || 'Could not keep the file' }, 500);
  }

  counter += 1;
  const id = `${Date.now().toString(36)}-${counter}`;
  const job = { id, industry, file: name, state: 'running', phase: 'export', done: 0, total: 0, error: null, deck: null, startedAt: Date.now() };
  jobs.set(id, job);
  // Old finished jobs are forgotten (the dashboard only polls the latest).
  for (const [k, j] of jobs) if (k !== id && j.state !== 'running' && Date.now() - j.startedAt > 60 * 60 * 1000) jobs.delete(k);

  importDeck({
    industry,
    source,
    originalName: name,
    onProgress: (p) => Object.assign(job, p),
  })
    .then((manifest) => {
      job.state = 'done';
      job.deck = deckSummary(manifest);
    })
    .catch((e) => {
      job.state = 'error';
      job.error = e?.message || String(e);
    });

  return json({ job: id });
}

export async function DELETE(request) {
  if (PROD) return new Response(null, { status: 404 });
  const industry = new URL(request.url).searchParams.get('industry') || '';
  if (!isIndustry(industry)) return json({ error: 'Unknown industry' }, 400);
  if (running()?.industry === industry) return json({ error: 'That deck is being converted.' }, 409);
  await removeDeck(industry);
  return json({ ok: true });
}
