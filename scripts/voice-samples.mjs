#!/usr/bin/env node
// Samples of candidate narrators, to listen to on the page (the user, 2026-12-02: "give me different voices with samples to the right side"): the film's first lines said by
// each voice of `VOICES`, with the settings a film's own narrator has (lib/remotion/efficiencyVoice.mjs `FILM_VOICES`), into public/voice-samples/<id>.mp3 with
// public/voice-samples/index.json ([{id, name, about, voice, file}]). The inspector's Voices list (components/StoryboardAllVideos.jsx) reads that index and plays them.
// ElevenLabs' public library voices can be used for speech as they are (no need to add them to the account). Already made ones are kept (--force: all again).
//   node scripts/voice-samples.mjs            the site need not run; reads ELEVENLABS_API_KEY as the other voice scripts do (never printed)
import '../lib/secretEnv.mjs'; // the keys, from ~/.secrets/taskmaverick.env (outside the project)
import fs from 'node:fs/promises';
import path from 'node:path';
import {loadVoiceKey} from '../lib/remotion/cutVoiceMake.mjs';

const ROOT = process.cwd(), OUT = path.join(ROOT, 'public', 'voice-samples'), FORCE = process.argv.includes('--force');
const TEXT = 'Constant training is essential to business success. But due to time constraints, training is either postponed, or totally ignored. Taskmaverick innovation allows for brief and effective training.';
const SETTINGS = {stability: 0.4, similarity_boost: 0.75, style: 0.35, use_speaker_boost: true}, MODEL = 'eleven_multilingual_v2';
// [file id, name, what ElevenLabs says of it, the voice's id]
export const VOICES = [
  ['jessica', 'Jessica', 'Playful, bright, warm · young', 'cgSgspJ2msm6clMCkdW9'],
  ['christina', 'Christina', 'Energetic commercial voice, confident, clear', 'BuaKXS4Sv1Mccaw3flfU'],
  ['mia', 'Mia', 'Lively, crisp, expressive · upbeat', '052jzHJceQiZr7ltnY0C'],
  ['maya', 'Maya', 'The upbeat creator: bright, naturally confident', 'Y2pP8eXRDH19yyV1Tslt'],
  ['beth', 'Beth', 'Commercial, upbeat, engaging, high energy', 'FLj50PrMa40MhGHappOt'],
  ['caroline', 'Caroline', 'Warm, bright and genuine, optimistic', 'yK2Ny0mq8WplixhD1td3'],
  ['sia', 'Sia', 'Energetic, confident, commercial', 'qTRV75fy2dUja4REMifv'],
  ['marie', 'Marie', 'Young and optimistic: warm, bright, trustworthy (the voice of every film)', 'ijbjxuucMt4vnA0kA9IO'],
  ['lyan', 'Lyan', 'Friendly girl-next-door, upbeat, sweet', 'OHbs18UsFunlwffsTLNn'],
  ['lara', 'Lara', 'Natural, relatable, engaging · casual', 'vChnJZ1Cu89g2XXumPfT'],
  ['brielle', 'Brielle', 'Podcast girl, extremely natural · chill', '6u6JbqKdaQy89ENzLSju'],
  ['sarah-c', 'Sarah (charming)', 'Alluring, intimate, charming · rich', 'dOH0XAoGHoc4a487cs6i'],
  ['samantha', 'Samantha', 'Warm and professional, friendly', 'LJwPgeJYv0dNJzEtXVO6'],
  ['victoria', 'Victoria', 'Warm, trustworthy narrator', 'qSeXEcewz7tA0Q0qk9fH'],
  ['cassidy', 'Cassidy', 'Confident, conversational', '56AoDkrOh6qfVPDXZ7Pt'],
  ['jessa', 'Jessa', 'Easygoing and effortless · young', 'yj30vwTGJxSHezdAGsv9'],
  ['laura', 'Laura', 'Enthusiastic, quirky · young', 'FGY2WhTYpPnrIDTdsKH5'],
  ['bella', 'Bella', 'Professional, bright, warm', 'hpp4J3VqNfWAUOO0d1Us'],
  ['matilda', 'Matilda', 'Knowledgeable, upbeat', 'XrExE9yKIg1WjnnlVkGX'],
  ['sarah', 'Sarah', 'Reassuring, confident · young', 'EXAVITQu4vr4xnSDxMaL'],
];
const key = await loadVoiceKey(ROOT);
if (!key) { console.error('Missing ELEVENLABS_API_KEY (set it in the environment or in ~/.secrets/taskmaverick.env).'); process.exit(1); }
await fs.mkdir(OUT, {recursive: true});
const index = [];
await Promise.all(VOICES.map(async ([id, name, about, voice]) => {
  const file = path.join(OUT, `${id}.mp3`);
  let ok = false;
  if (!FORCE) { try { await fs.access(file); ok = true; } catch { /* to make */ } }
  if (!ok) {
    const res = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${voice}`, {method: 'POST', headers: {'xi-api-key': key, 'content-type': 'application/json', accept: 'audio/mpeg'}, body: JSON.stringify({text: TEXT, model_id: MODEL, voice_settings: SETTINGS})});
    if (!res.ok) { console.log(`${name}: ElevenLabs answered ${res.status}: left out`); return; }
    await fs.writeFile(file, Buffer.from(await res.arrayBuffer()));
    console.log(`${name}: made`);
  } else console.log(`${name}: kept`);
  index.push({id, name, about, voice, file: `/voice-samples/${id}.mp3`});
}));
index.sort((a, b) => VOICES.findIndex(v => v[0] === a.id) - VOICES.findIndex(v => v[0] === b.id));
await fs.writeFile(path.join(OUT, 'index.json'), `${JSON.stringify({text: TEXT, voices: index}, null, 1)}\n`);
console.log(`${index.length} samples -> public/voice-samples (index.json)`);
