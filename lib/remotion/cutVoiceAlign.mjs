// THE WORDS OF A VOICE LINE WHERE THEY REALLY ARE IN ITS AUDIO (the user, 2026-12-02, of Training Innovation: "fix timing in first video").
//
// A film places what happens at a word of the narrator's line (`saidAt` in the plans, the words that turn white, the captions, a title lit word by word) by a clock of the
// line, lib/remotion/efficiencyVoice.mjs `voiceClock`. Until now that clock only GUESSED where a word falls: the line's seconds shared out by letters. Measured against the
// audio, the guess was 0.3 to 0.7 s LATE on most words (a voice lingers on the last word of a sentence and leaves a third of a second of silence after it, so the words
// before come sooner than their letters say), and up to 2.5 s late round a pause that was not found ("... on a daily, [pause] weekly, [pause] and monthly basis": the day,
// the week and the month were outlined a second after their words).
//
// Now each line can have its words MEASURED: `words` in the voice manifest (lib/remotion/cutVoiceAudio.mjs), one [from, to] a word, seconds from the audio's start, in the
// order `voiceClock` counts them. They come from one of two places:
//   - a line made from now on: ElevenLabs gives the time of every character with the audio (the maker asks for it: lib/remotion/cutVoiceMake.mjs) -> `wordsFromChars`;
//   - a line made before: scripts/align-voice.mjs listens to the file (scripts/align-voice.py: each stretch of speech between two silences transcribed by itself, so a word
//     after a pause starts exactly where the sound does) -> `wordsFromHeard`.
// With no `words` a line is placed by its letters, as before. Pure functions; nothing here reads a file.
import {VOICE_PAUSE, saidAs} from './efficiencyVoice.mjs';

// the words of a line as `voiceClock` counts them (its pauses and the breaks sent for them are not words)
export const lineWordsOf = text => String(text ?? '').replace(/<break[^>]*>/g, ' ').replace(VOICE_PAUSE, ' ').split(/\s+/).filter(Boolean);
// what is HEARD of a word, as letters: the way the voice is given it (`saidAs`: "Taskmaverick" is sent as "Task Maverick"), lower case, letters and digits only
const lettersOf = w => saidAs(String(w)).toLowerCase().replace(/[^a-z0-9]/g, '');

// in the manifest: "from,to from,to ..." in hundredths of a second (a line of 20 words is 150 bytes, and the manifest is in the page's bundle)
export const packWords = pairs => pairs.map(([a, b]) => `${Math.round(a * 100)},${Math.round(b * 100)}`).join(' ');
export const unpackWords = text => String(text ?? '').split(' ').filter(Boolean).map(p => p.split(',').map(n => Number(n) / 100));

// starts that never go back, each word ending where the next one starts unless told otherwise (`ends`), nothing after `duration`
function settle(starts, ends, duration) {
  const out = [];
  let at = 0;
  for (let i = 0; i < starts.length; i++) { at = Math.min(duration, Math.max(at, starts[i])); out.push([at, at]); }
  for (let i = 0; i < out.length; i++) {
    const next = i + 1 < out.length ? out[i + 1][0] : duration, own = ends[i] == null ? next : Math.min(next, Math.max(out[i][0], ends[i]));
    out[i][1] = Math.min(duration, Math.max(out[i][0], own));
  }
  return out.map(([a, b]) => [Math.round(a * 100) / 100, Math.round(b * 100) / 100]);
}
// words that were not found get their place between the ones that were, by their letters
function fillGaps(words, starts, duration) {
  const size = w => Math.max(1, lettersOf(w).length);
  for (let i = 0; i < starts.length; i++) {
    if (starts[i] != null) continue;
    let b = i; while (b < starts.length && starts[b] == null) b++;
    const from = i ? starts[i - 1] : 0, to = b < starts.length ? starts[b] : duration, run = words.slice(Math.max(0, i - 1), b);
    const total = run.reduce((n, w) => n + size(w), 0);
    let done = i ? size(words[i - 1]) : 0;
    for (let k = i; k < b; k++) { starts[k] = from + ((to - from) * done) / Math.max(1, total); done += size(words[k]); }
    i = b - 1;
  }
  return starts;
}

// ---- FROM WHAT IS HEARD IN THE FILE (scripts/align-voice.py): `heard` [[word, from, to, chunk], ...] as recognized, `chunks` [[from, to], ...] the stretches of speech.
// What is recognized is not word for word what was written ("Task Maverick", "micro -training", "1" said "one", a comma heard as a full stop), so the two are laid side by
// side LETTER BY LETTER (the cheapest way to turn the one into the other), and each written word takes the time of the heard letters it lies on. The first word of a stretch
// starts where the stretch does and its last word ends where it ends: a pause between two words is then exactly the silence of the file.
// -> [[from, to], ...] a pair a word of `text`, or null (too little of the line was recognized to trust it)
export function wordsFromHeard(text, heard, chunks, duration) {
  const words = lineWordsOf(text);
  if (!words.length || !heard?.length) return null;
  const A = [], B = [];
  words.forEach((w, i) => { for (const ch of lettersOf(w)) A.push({ch, i}); });
  heard.forEach((h, j) => { const s = String(h[0]).toLowerCase().replace(/[^a-z0-9]/g, ''); [...s].forEach((ch, k) => B.push({ch, j, at: k / s.length})); });
  if (!A.length || !B.length) return null;
  const n = A.length, m = B.length, W = m + 1, score = new Int32Array((n + 1) * W), step = new Uint8Array((n + 1) * W);
  for (let i = 1; i <= n; i++) { score[i * W] = -i; step[i * W] = 1; }
  for (let j = 1; j <= m; j++) { score[j] = -j; step[j] = 2; }
  for (let i = 1; i <= n; i++) for (let j = 1; j <= m; j++) {
    const same = A[i - 1].ch === B[j - 1].ch, d = score[(i - 1) * W + j - 1] + (same ? 2 : -1), u = score[(i - 1) * W + j] - 1, l = score[i * W + j - 1] - 1;
    if (d >= u && d >= l) { score[i * W + j] = d; step[i * W + j] = 0; } else if (u >= l) { score[i * W + j] = u; step[i * W + j] = 1; } else { score[i * W + j] = l; step[i * W + j] = 2; }
  }
  const first = Array(words.length).fill(null); // (each word: the heard letter its FIRST matched letter lies on)
  let got = 0;
  for (let i = n, j = m; i > 0 || j > 0;) {
    const s = step[i * W + j];
    if (i > 0 && j > 0 && s === 0) { if (A[i - 1].ch === B[j - 1].ch) first[A[i - 1].i] = B[j - 1]; i--; j--; } else if (i > 0 && (s === 1 || j === 0)) i--; else j--;
  }
  const starts = Array(words.length).fill(null), stretch = Array(words.length).fill(null);
  first.forEach((b, i) => { if (!b) return; const h = heard[b.j]; starts[i] = h[1] + (h[2] - h[1]) * b.at; stretch[i] = h[3] ?? null; got++; });
  if (got < 0.7 * words.length) return null;
  // a word that was not found is in the stretch of the word before it (the first ones: of the word after)
  for (let i = 1; i < words.length; i++) if (stretch[i] == null) stretch[i] = stretch[i - 1];
  for (let i = words.length - 2; i >= 0; i--) if (stretch[i] == null) stretch[i] = stretch[i + 1];
  // the first word of a stretch starts with it; the last one ends with it
  const ends = Array(words.length).fill(null);
  for (let i = 0; i < words.length; i++) {
    const c = chunks?.[stretch[i]];
    if (!c) continue;
    if ((i === 0 || stretch[i - 1] !== stretch[i]) && first[i]) starts[i] = c[0];
    if (i === words.length - 1 || stretch[i + 1] !== stretch[i]) ends[i] = c[1];
  }
  return settle(fillGaps(words, starts, duration), ends, duration);
}

// ---- FROM THE CHARACTERS' TIMES ElevenLabs gives with the audio (its "with-timestamps" answer: {characters, character_start_times_seconds, character_end_times_seconds}).
// `sent`: the text as it was sent (lib/remotion/efficiencyVoice.mjs `saidAs` of the line: its breaks as tags, a word said another way). Each word of the line is looked for,
// in order, among the letters and digits of what was sent; a tag (`<break .../>`) and everything that is not a letter or a digit is passed over.
// -> [[from, to], ...] a pair a word, or null (the characters are not the line's: nothing is kept, the line is placed by its letters)
export function wordsFromChars(text, alignment, duration) {
  const chars = alignment?.characters, from = alignment?.character_start_times_seconds, to = alignment?.character_end_times_seconds;
  if (!Array.isArray(chars) || !Array.isArray(from) || !Array.isArray(to) || chars.length !== from.length || chars.length !== to.length) return null;
  const words = lineWordsOf(text), starts = [], ends = [];
  let p = 0;
  const next = () => { // the next letter or digit: its index, or -1
    for (; p < chars.length; p++) {
      const ch = String(chars[p]);
      if (ch === '<') { while (p < chars.length && String(chars[p]) !== '>') p++; continue; }
      if (/[a-z0-9]/i.test(ch)) return p++;
    }
    return -1;
  };
  for (const w of words) {
    const want = lettersOf(w);
    if (!want) { starts.push(null); ends.push(null); continue; }
    let a = -1, b = -1;
    for (const ch of want) { const k = next(); if (k < 0 || String(chars[k]).toLowerCase() !== ch) return null; if (a < 0) a = k; b = k; }
    starts.push(Number(from[a])); ends.push(Number(to[b]));
  }
  if (starts.every(v => v == null) || starts.some(v => v != null && !Number.isFinite(v))) return null;
  return settle(fillGaps(words, starts, duration), ends, duration);
}
