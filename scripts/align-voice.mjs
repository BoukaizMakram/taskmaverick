// THE WORDS OF THE VOICE LINES ALREADY MADE, MEASURED IN THEIR FILES (the user, 2026-12-02: "fix timing in first video").
//
//   node scripts/align-voice.mjs --video <board>                    # the cut the board plays (website-micro-training, ...)
//   node scripts/align-voice.mjs --video <board> --layout plain     # the film as it is told without the narrator; or any layout by name (narrator, narrator-motion ...)
//   node scripts/align-voice.mjs --key MT-Cut-Narrator              # a voice key as the manifest has it
//   node scripts/align-voice.mjs --all                              # every voice key of the manifest (minutes: about 700 lines)
//   ... --line dashboards,day                                       # only these lines
//
// What a film does at a word of its narrator's line is placed by the line's clock (lib/remotion/efficiencyVoice.mjs `voiceClock`). With the line's words measured, each is where
// it is heard; without, they are shared out by letters, which puts most of them 0.3 to 0.7 s late (lib/remotion/cutVoiceAlign.mjs says why). A line made from now on gets its
// words from ElevenLabs as it is made (lib/remotion/cutVoiceMake.mjs); this is for the lines made before, and for a line whose words ElevenLabs did not give.
//
// It listens to the files (scripts/align-voice.py: faster-whisper, each stretch of speech between two silences by itself), lays what is heard on what was written
// (`wordsFromHeard`) and keeps the result in lib/remotion/cutVoiceAudio.mjs (`words`, packed), with each file's real length. Nothing is sent anywhere; no audio is changed.
// Needs Python with faster-whisper (PYTHON=<exe> to name another python).
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import {spawnSync} from 'node:child_process';
import {CUTS, cutFor, cutLayoutOf} from '../lib/remotion/cuts.mjs';
import {cutWordsOf} from '../lib/remotion/cutWords.mjs';
import {CUT_VOICE_AUDIO} from '../lib/remotion/cutVoiceAudio.mjs';
import {cutVoiceDir} from '../lib/remotion/cutVoice.mjs';
import {keepHeardWords} from '../lib/remotion/cutVoiceMake.mjs';

const ROOT = process.cwd(), args = process.argv.slice(2), opt = name => (args.includes(name) ? args[args.indexOf(name) + 1] : null);
const board = opt('--video'), asked = opt('--layout'), only = opt('--line');
let keys = [];
if (args.includes('--all')) keys = Object.keys(CUT_VOICE_AUDIO);
else if (opt('--key')) keys = [opt('--key')];
else if (board) {
  if (!CUTS[board]) { console.error(`No Remotion cut for "${board}". Boards: ${Object.keys(CUTS).join(', ')}`); process.exit(1); }
  let saved = {};
  try { saved = JSON.parse(await fs.readFile(path.join(ROOT, 'content', 'storyboard', `${board}.json`), 'utf8')); } catch { /* nothing saved: the cut's own words */ }
  const layout = asked === 'plain' ? null : asked ?? cutLayoutOf(saved), cut = cutFor(board, layout), plan = cut.make(cutWordsOf(saved, cut.id), {layout});
  if (!plan.voiceKey) { console.error(`${board}${layout ? ` (layout ${layout})` : ''}: this cut keeps no voice of its own.`); process.exit(1); }
  keys = [plan.voiceKey];
} else { console.error('Which lines? --video <board> [--layout <layout>], --key <voice key>, or --all'); process.exit(1); }

let kept = 0, lost = [];
for (const key of keys) {
  if (!CUT_VOICE_AUDIO[key]) { console.log(`\n${key}: nothing was made for it`); continue; }
  const folder = path.join(ROOT, 'public', cutVoiceDir(key)), out = path.join(os.tmpdir(), `align-voice-${key}-${process.pid}.json`);
  console.log(`\n${key}: listening to ${folder}`);
  const ran = spawnSync(process.env.PYTHON ?? 'python', [path.join(ROOT, 'scripts', 'align-voice.py'), folder, out, ...(only ? [only.split(',').map(id => id.trim().replace(/[^\w-]/g, '-')).join(',')] : [])], {stdio: ['ignore', 'inherit', 'inherit']});
  if (ran.status !== 0) { console.error(`${key}: the listening failed (python with faster-whisper is needed)`); continue; }
  const heard = JSON.parse(await fs.readFile(out, 'utf8'));
  await fs.rm(out, {force: true});
  const res = await keepHeardWords({root: ROOT, key, heard, log: text => console.log(`  ${text}`)});
  kept += res.kept.length; lost.push(...res.lost.map(id => `${key}/${id}`));
  console.log(`  ${res.kept.length} lines have their words${res.lost.length ? `; not recognized: ${res.lost.join(', ')}` : ''}`);
}
console.log(`\nDone: ${kept} lines measured.${lost.length ? ` Still placed by their letters: ${lost.join(', ')}` : ''}`);
