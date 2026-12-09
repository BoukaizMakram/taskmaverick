import fs from 'node:fs/promises';
import path from 'node:path';
import { CUTS, cutFor } from '@/lib/remotion/cuts.mjs';
import { cutWordsOf } from '@/lib/remotion/cutWords.mjs';
import { titlesCut, voicedLayouts } from '@/lib/remotion/cutTitles.mjs';
import { makeVoice } from '@/lib/remotion/cutVoiceMake.mjs';
import { FILM_VOICES } from '@/lib/remotion/filmVoices.mjs';

// A FILM'S NARRATOR CHOSEN ON THE PAGE (the user, 2026-12-02: "give me different voices with samples to the right side", "make it possible to choose and use it for next
// generations"; written, NOT tested). The Voices list of the inspector (components/StoryboardAllVideos.jsx) posts here:
//   POST { board, voice: {id, name}, make: true | false } -> { voice, keys, made (lines made now), sent (characters), seconds }
// The voice becomes the film's narrator (lib/remotion/filmVoices.mjs is rewritten: every telling of the film, `<cut id>` and `<cut id>-Narrator`), so EVERYTHING GENERATED FROM
// THEN ON is in it: a line made from the script box or the Titles tab, `npm run gen:voice`. A line's audio counts only for the voice that says it, so the film is silent until
// its lines are made in the new voice: `make` (the default) makes them all now, here (about a minute; ElevenLabs is sent every line of the film).
// The settings are the ones a film's own narrator has (the samples' own). Local development only: it writes files in the source tree; production answers 404.
export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
const SETTINGS = { stability: 0.4, similarity_boost: 0.75, style: 0.35, use_speaker_boost: true }, MODEL = 'eleven_multilingual_v2';

export async function POST(request) {
  if (process.env.NODE_ENV === 'production') return new Response(null, { status: 404 });
  if (request.headers.get('origin') !== new URL(request.url).origin) return Response.json({ error: 'This must come from this site.' }, { status: 403 });
  let body;
  try { body = JSON.parse(await request.text()); } catch (error) { return Response.json({ error: error.message }, { status: 400 }); }
  const { board, voice } = body ?? {}, make = body?.make !== false;
  if (typeof board !== 'string' || !CUTS[board]) return Response.json({ error: 'Unknown video.' }, { status: 400 });
  if (!voice || typeof voice.id !== 'string' || !/^[A-Za-z0-9]{10,40}$/.test(voice.id)) return Response.json({ error: 'No such voice.' }, { status: 400 });
  const root = process.cwd(), layouts = [null, ...voicedLayouts(board).filter(Boolean)].filter(l => titlesCut(board, l)), keys = new Set();
  try {
    // the film's voice keys: what each of its tellings keeps its audio under
    const saved = JSON.parse(await fs.readFile(path.join(root, 'content', 'storyboard', `${board}.json`), 'utf8').catch(() => '{}'));
    const plans = layouts.map(layout => { const cut = cutFor(board, layout); return { layout, plan: cut.make(cutWordsOf(saved, cut.id), { layout }) }; }).filter(p => p.plan.voiceKey);
    for (const p of plans) keys.add(p.plan.voiceKey);
    const chosen = { id: voice.id, name: String(voice.name ?? 'Voice').slice(0, 60), model: MODEL, settings: SETTINGS };
    for (const key of keys) FILM_VOICES[key] = chosen; // (this server's copy, for the lines made right now)
    const file = path.join(root, 'lib', 'remotion', 'filmVoices.mjs'), text = await fs.readFile(file, 'utf8'), at = text.indexOf('export const FILM_VOICES = ');
    const rows = Object.entries(FILM_VOICES).map(([k, v]) => `  ${JSON.stringify(k)}: ${JSON.stringify(v).replace(/":/g, '": ').replace(/,"/g, ', "')}`).join(',\n');
    await fs.writeFile(file, `${text.slice(0, at)}export const FILM_VOICES = {\n${rows}\n};\n`);
    let made = 0, sent = 0, seconds = 0;
    if (make) {
      const done = new Set();
      for (const p of plans) {
        if (done.has(p.plan.voiceKey)) continue; // (tellings that share their audio: once)
        done.add(p.plan.voiceKey);
        const out = await makeVoice({ root, layout: p.layout, cut: p.plan });
        made += out.made.length; sent += out.sent;
        if (out.missing.length) return Response.json({ error: 'No ElevenLabs key on this machine (ELEVENLABS_API_KEY in ~/.secrets/taskmaverick.env): the voice is chosen but its lines are not made.' }, { status: 502 });
      }
      const narrator = plans.find(p => p.layout === 'narrator') ?? plans[0];
      seconds = narrator ? cutFor(board, narrator.layout).make(cutWordsOf(saved, cutFor(board, narrator.layout).id), { layout: narrator.layout }).seconds : 0;
    }
    return Response.json({ voice: chosen, keys: [...keys], made, sent, seconds });
  } catch (error) { return Response.json({ error: error.message || 'The voice could not be used.' }, { status: 502 }); }
}
