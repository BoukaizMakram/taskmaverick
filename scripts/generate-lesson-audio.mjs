// A lesson's own audio, as the product reads a text lesson aloud: a FEMALE voice, not the films' narrator (the user, 2026-11-19, comments on Automated Coaching's film: "press button
// and play audio ... say "Store heavy..." with a female voice", then "click on play audio ... in spanish for like 1 second same female voice as before").
//
//   node scripts/generate-lesson-audio.mjs           # the clips that are missing or whose text changed
//   node scripts/generate-lesson-audio.mjs --force   # all of them again
//
// The clips are listed here (`CLIPS`: id, text). ElevenLabs makes each one (`LESSON_VOICE_ID`, a multilingual model: the same voice says the Spanish), the mp3 is written under
// public/tts/lessons/ (and copied to the Remotion project's public/, where the MP4 render finds it) and lib/remotion/lessonAudio.mjs is written again: {id: {file, duration, text}}.
// A film plays a clip by the clock (components/remotion/SectionParts.jsx `LessonAudio`). Reads ELEVENLABS_API_KEY from the environment or ~/.secrets/taskmaverick.env; the key is never printed.
import '../lib/secretEnv.mjs'; // the keys, from ~/.secrets/taskmaverick.env (outside the project)
import fs from 'node:fs/promises';
import path from 'node:path';
import {mp3Duration} from './mp3-duration.mjs';
import {loadVoiceKey} from '../lib/remotion/cutVoiceMake.mjs';
import {NOTICE} from '../lib/sections/automated-coaching.mjs';
import {AUDIO_LESSON, LIFT_AUDIO, MALE_AUDIO} from '../lib/remotion/microTrainingCut.mjs';

const ROOT = process.cwd(), FORCE = process.argv.includes('--force');
const VIDEOS_PUBLIC = 'D:\\Documents\\Saas\\videos\\public';
export const LESSON_VOICE_ID = 'EXAVITQu4vr4xnSDxMaL'; // ElevenLabs' "Sarah" (a woman's voice every account has)
// A MAN'S VOICE for the lessons heard in Training Innovation's three shorter videos (the user, 2026-12-09, a comment on the first: "change the voiceover of the phone's voice
// over to a male"): a clip that says `voice` is read by it, with the same steady settings; the multilingual model, so the same man says the Spanish
export const LESSON_VOICE_MALE = 'nPczCjzI2devNBz1zQrb'; // ElevenLabs' "Brian" (a man's voice every account has)
// HOW IT READS (the user, 2026-11-19, of the first clips, made at ElevenLabs' middle settings, stability 0.5: "change the ai female voice to being more serious less creative ...
// when reading both languages"): the same voice, read STEADILY. `stability` high (ElevenLabs' own scale runs from "creative" to "robust": the higher, the less it varies and plays
// with the line), no `style` exaggeration, close to the voice (`similarity_boost`). A clip is made again when these change (`settings` in the manifest).
const MODEL = 'eleven_multilingual_v2', SETTINGS = {stability: 0.85, similarity_boost: 0.8, style: 0, use_speaker_boost: true};
const SETTINGS_KEY = JSON.stringify([MODEL, SETTINGS]);
// Automated Coaching's written lesson, Storage Rules, and its Spanish (lib/remotion/coachingCut.mjs TEXT)
const CLIPS = [
  {id: 'storage-rules-en', text: NOTICE.join(' ')},
  // what is HEARD in the film: the lesson read to a full stop the user named, not cut off in a word (2026-11-19, comments on Variation 4: "stop the ai voice in label facing
  // out.", "also stop in inferiories not before"): the first two sentences in English, the first one in Spanish. The whole texts, above and below, give the lessons' lengths
  {id: 'storage-rules-en-2', text: NOTICE.slice(0, 2).join(' ')},
  {id: 'storage-rules-es-1', text: 'Guarde los artículos pesados en los estantes inferiores.'},
  {id: 'storage-rules-es', text: 'Guarde los artículos pesados en los estantes inferiores. Mantenga todas las etiquetas hacia afuera. Use primero el inventario más antiguo. Nunca deje cajas en el piso.'},
  // Training Innovation's audio lesson (the user, 2026-11-27: "play audio and play video"): what is heard, its first sentence, to its full stop (since 2026-11-30 Fire Safety's
  // "How To Use It": "Pull the pin, then aim at the base of the fire."; it was Shelving Standards)
  // (lib/remotion/microTrainingCut.mjs `AUDIO_LESSON`, `HEAR`)
  {id: AUDIO_LESSON.id, text: AUDIO_LESSON.text},
  // Training Innovation's checklist training, its video heard in English, then in Spanish once ES is pressed (the CEO, 2026-12-02: "they should play the Spanish"): the
  // lesson's first point in each (`LIFT_AUDIO`, `LIFT_HEAR`)
  ...LIFT_AUDIO.map(c => ({id: c.id, text: c.text})),
  // Training Innovation's three shorter videos: the micro-lesson heard from its new first words, then in Spanish; the checklist's training in English and in Spanish; a man's
  // voice (lib/remotion/microTrainingCut.mjs `MALE_AUDIO`, `HEAR_M`, `LIFT_HEAR_M`)
  ...MALE_AUDIO.map(c => ({id: c.id, text: c.text, voice: LESSON_VOICE_MALE})),
];
const MANIFEST = path.join(ROOT, 'lib', 'remotion', 'lessonAudio.mjs'), fileOf = id => `tts/lessons/${id}.mp3`;

let was = {};
try { const m = (await fs.readFile(MANIFEST, 'utf8')).match(/export const LESSON_AUDIO = (\{[\s\S]*\});?\s*$/); if (m) was = JSON.parse(m[1]); } catch { /* none yet */ }
const key = await loadVoiceKey(ROOT);
if (!key) { console.error('Missing ELEVENLABS_API_KEY (set it in the environment or in ~/.secrets/taskmaverick.env).'); process.exit(1); }

const out = {};
for (const clip of CLIPS) {
  const rel = fileOf(clip.id), file = path.join(ROOT, 'public', rel), had = was[clip.id], voice = clip.voice ?? LESSON_VOICE_ID;
  let ok = false;
  if (!FORCE && had?.text === clip.text && had?.voice === voice && had?.settings === SETTINGS_KEY) { try { await fs.access(file); ok = true; } catch { /* make it again */ } }
  if (ok) { out[clip.id] = had; console.log(`kept  ${rel} (${had.duration} s)`); }
  else {
    const res = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${voice}`, {
      method: 'POST', headers: {'xi-api-key': key, 'content-type': 'application/json', accept: 'audio/mpeg'},
      body: JSON.stringify({text: clip.text, model_id: MODEL, voice_settings: SETTINGS}),
    });
    if (!res.ok) { console.error(`ElevenLabs answered ${res.status} for ${clip.id}`); process.exit(1); }
    const buf = Buffer.from(await res.arrayBuffer());
    await fs.mkdir(path.dirname(file), {recursive: true});
    await fs.writeFile(file, buf);
    out[clip.id] = {file: rel, duration: Math.round(mp3Duration(buf) * 1000) / 1000, text: clip.text, voice, settings: SETTINGS_KEY};
    console.log(`wrote ${rel} (${out[clip.id].duration} s)`);
  }
  try { const copy = path.join(VIDEOS_PUBLIC, rel); await fs.mkdir(path.dirname(copy), {recursive: true}); await fs.copyFile(file, copy); } catch { /* no render project on this machine */ }
}
await fs.writeFile(MANIFEST, `// Generated by scripts/generate-lesson-audio.mjs: a lesson's own audio (a woman's voice reading a text lesson aloud, as the product does), {id: {file under public/, seconds, the text said, the voice}}. Do not edit by hand.\nexport const LESSON_AUDIO = ${JSON.stringify(out, null, 2)};\n`);
console.log(`wrote lib/remotion/lessonAudio.mjs (${Object.keys(out).length} clips)`);
