// The voice-over of Increased Efficiency's Remotion cut (the user, 2026-11-13: "use eleven labs and make me voice over for video of increased effeciency in .../storyboard?video=all-videos").
// ElevenLabs, the voice the demos already use (lib/demoScript.mjs: TTS_VOICE_ID, which the user asked never to change). The cut says each sentence (the white words under the blue label) as its words
// start to be written (`c.white`), and the title as it is typed. The lines come from the cut's own plan, so a retyped sentence is read as retyped: `voiceLinesOf(cut)`.
// The audio is made ahead (`node scripts/generate-ie-voice.mjs`, `npm run gen:ie-voice`): public/tts/ie/<layout>/<id>.mp3, with what was made in lib/remotion/efficiencyVoiceAudio.mjs
// ({<layout>: {<id>: {hash, duration, text}}}); a sentence whose text no longer matches the audio made for it stays silent until the audio is made again (never the wrong words).
// Pure data and functions: the generator, the film (components/remotion/EfficiencyRedo.jsx) and the checks share it.
export const VOICE_ID = 'O4Sq7yQC1fd484Lr500R';       // (the demos' voice: do not change)
export const VOICE_MODEL = 'eleven_multilingual_v2';
export const VOICE_SETTINGS = {stability: 0.5, similarity_boost: 0.75};
// A FILM CAN HAVE A NARRATOR OF ITS OWN (the user, 2026-12-01, of Training Innovation: "find a better voice over sound of a girl that sound more attractive and us english,
// happy toned"; six of the account's American women were sampled on the film's first lines and the user chose "jessa", then, the same evening, having heard the samples
// again: "use jessica instead"). `FILM_VOICES[<a cut's voice key>]` = the voice that
// says that cut, with its own settings (a little more expressive than the films': the settings the sample was made with, so the film sounds as the sample did). EVERY OTHER
// FILM KEEPS THE VOICE ABOVE, which is still the one "never to change" without the user saying so: give a film another narrator only when the user asks for that film.
// A line's audio counts as made only for the voice that says it now (`voiceHash(text, key)`): the lines made in the old voice are silent until they are made again
// (`npm run gen:voice -- --video <board> --layout narrator`, and `--layout plain` for the film told without the narrator)
// (WHICH VOICE EACH SUCH FILM HAS is lib/remotion/filmVoices.mjs since 2026-12-02: the page's Voices list writes it when a voice is chosen, "make it possible to choose and use
// it for next generations". Training Innovation: Jessica, "Playful, Bright, Warm"; Jessa said it for an hour before)
// (THE FILMS' VOICE IS MARIE since 2026-12-03, the user: "use Marie as the voice for all the videos for now on": `FILMS_VOICE` in lib/remotion/filmVoices.mjs says every
// film that has no narrator of its own in `FILM_VOICES`. `VOICE_ID` above is the DEMOS' voice and what a film falls back to should `FILMS_VOICE` ever be taken away; the
// demos, the AI demo call and the lessons heard inside a scene keep their own voices: lib/demoScript.mjs, scripts/generate-lesson-audio.mjs)
import {FILMS_VOICE, FILM_VOICES} from './filmVoices.mjs';
export {FILMS_VOICE, FILM_VOICES};
// the voice that says a cut ({id, model, settings}): its own, else the films'
export const voiceFor = key => (key && FILM_VOICES[key]) || FILMS_VOICE || {id: VOICE_ID, model: VOICE_MODEL, settings: VOICE_SETTINGS};
export const TITLE_AT = 0.4;                          // the title is typed from the very start: it is said a moment in
export const VOICE_GAIN = 1;
export const voiceDir = layout => `tts/ie/${layout ?? 'redo'}`;   // under public/
export const voiceFile = (layout, id) => `${voiceDir(layout)}/${String(id).replace(/[^\w-]/g, '-')}.mp3`; // (a title added on the All videos page is 'add:<k>': no colon in a file's name)

// A PAUSE IN A LINE THE VOICE SAYS (the user, 2026-11-27, a comment on the Training Innovation film: "small pauses between daily, weekly"): "[pause]" in a narrator's line, or
// "[pause 0.8]" for another length in seconds. The voice is sent a break there (`spokenOf`: ElevenLabs' `<break time="..s" />`, which the model in use reads); the words on the
// screen and the captions do not have it (`shownVoice`; lib/remotion/cutCore.mjs `saidOf`, lib/remotion/cutCaptions.mjs), and the words after it turn white that much later.
// It can be typed in the script box over a video.
export const VOICE_PAUSE = /\s*\[pause(?:\s+(\d+(?:\.\d+)?))?\]\s*/gi;
export const PAUSE_S = 0.5;
// the pauses typed in a line, in order: their seconds
export const pausesOf = text => [...String(text ?? '').matchAll(/\[pause(?:\s+(\d+(?:\.\d+)?))?\]/gi)].map(m => Number(m[1]) || PAUSE_S);
// A LINE BY THE CLOCK (2026-11-27, for a lesson heard inside a narrator's pause): where each word and each pause of `text` falls when the voice takes `seconds` to say it, in
// seconds from its first word -> {seconds, items: [{w, from, to} | {pause, from, to}]}. The words share the time that is not pauses by their letters (a comma weighs `comma`
// letters, the end of a sentence `stop`: lib/remotion/cutCore.mjs `SAID`); a pause takes its own seconds. `measured` [[at, seconds], ...]: the pauses as they were FOUND IN THE
// AUDIO when it was made (lib/remotion/cutVoice.mjs `cutVoicePauses`): they then stand where they really are, and the words are shared out between them.
// THE WORDS AS THEY WERE MEASURED IN THE AUDIO (the user, 2026-12-02, "fix timing in first video": shared out by letters, a word was put 0.3 to 0.7 s after the voice says it,
// and far more round a pause that was not found): `measured` can be {pauses, words} (lib/remotion/cutVoice.mjs `cutVoiceMeasured`), `words` [[from, to], ...] a pair a word
// of the line, seconds from the audio's start (lib/remotion/cutVoiceAlign.mjs). Each word is then where it is heard and a pause is the silence between the word before it
// and the word after; nothing is shared out. A line whose words were not measured (or are not this line's: another count) is laid out by its letters as before.
export function voiceClock(text, seconds, {comma = 3, stop = 6, measured = null} = {}) {
  const items = String(text ?? '').replace(VOICE_PAUSE, (_, s) => ` \u0001${s ?? ''} `).split(/\s+/).filter(Boolean).map(tok => (tok[0] === '\u0001' ? {pause: Number(tok.slice(1)) || PAUSE_S} : {w: tok}));
  const end = w => (/[.!?]["”’)]?$/.test(w) ? stop : /[,;:]$/.test(w) ? comma : 0), size = x => x.w.length + end(x.w);
  const words = items.filter(x => x.w), rests = items.filter(x => x.pause != null), heard = Array.isArray(measured) ? null : measured?.words ?? null;
  measured = Array.isArray(measured) ? measured : measured?.pauses ?? null; // (the pauses alone, as it always was, or {pauses, words})
  const known = !!measured && rests.length > 0 && rests.every((_, i) => Array.isArray(measured[i]));
  if (known) rests.forEach((x, i) => { x.pause = measured[i][1]; });
  const letters = Math.max(1, words.reduce((n, x) => n + size(x), 0) - end(words.at(-1)?.w ?? '')), quiet = rests.reduce((n, x) => n + x.pause, 0);
  const T = Math.max(0.3, seconds), per = Math.max(0.3, T - quiet) / letters;
  if (heard && words.length && heard.length === words.length) { // (the words where they are heard)
    words.forEach((x, i) => { x.from = Math.min(T, heard[i][0]); x.to = Math.min(T, Math.max(heard[i][0], heard[i][1])); });
    items.forEach((x, i) => {
      if (x.pause == null) return;
      let a = i - 1, b = i + 1;
      while (a >= 0 && items[a].pause != null) a--;
      while (b < items.length && items[b].pause != null) b++;
      x.from = a >= 0 ? items[a].to : 0; x.to = Math.max(x.from, b < items.length ? items[b].from : T); x.pause = x.to - x.from;
    });
    return {seconds: T, items, heard: true};
  }
  let at = 0;
  for (const x of items) { x.from = at; at += x.w ? size(x) * per : x.pause; x.to = at; }
  if (known) { // (laid out by the letters, then moved onto the audio: the stretch of words before each pause ends where that pause was found, the last one at the line's end)
    const laid = [0, ...rests.flatMap(x => [x.from, x.to]), Math.max(at, 1e-6)], real = [0, ...measured.slice(0, rests.length).flatMap(([a, s]) => [a, a + s]), T];
    const move = v => { let k = 1; while (k < laid.length - 1 && v > laid[k]) k++; const span = laid[k] - laid[k - 1]; return real[k - 1] + (span > 0 ? ((v - laid[k - 1]) / span) * (real[k] - real[k - 1]) : 0); };
    for (const x of items) { x.from = move(x.from); x.to = move(x.to); }
  }
  return {seconds: T, items};
}
// a line as it is read on the screen: without its pauses
export const shownVoice = text => String(text ?? '').replace(VOICE_PAUSE, ' ').replace(/\s+/g, ' ').trim();
// What is said for a text's lines: one sentence, "&" read as "and", with its full stop (a "[pause]": a break)
export const BREAK_MAX = 3; // (ElevenLabs makes a break of 3 s at most: a "[pause 5]" sent as one came out 3.35 s long)
const breaksFor = s => {
  const n = Number(s) || PAUSE_S;
  if (n <= BREAK_MAX) return `<break time="${s || PAUSE_S}s" />`; // (as it always was: the lines made before keep their hash)
  const parts = [];
  for (let left = n; left > 1e-6; left -= BREAK_MAX) parts.push(Math.round(Math.min(BREAK_MAX, left) * 100) / 100);
  return parts.map(x => `<break time="${x}s" />`).join(' ');
};
// HOW A WORD IS SAID (the user, 2026-12-02, of Training Innovation's closing line: "the voice says Taskmayvrick instead of Taskmaverick"; the CEO, the same day: "it's like I
// give it different words to actually say"): what is SENT to the voice can differ from what is written. `SAY_AS`: [what is written, what the voice is given]; `saidAs(text)` is
// applied by the maker to the text it sends (lib/remotion/cutVoiceMake.mjs), NOT to the line's own text: its hash, its captions and its words on the screen are unchanged, so
// the lines already made still count. A line made before a word was added here is made again with `node scripts/generate-voice.mjs --line <id>`
export const SAY_AS = [[/\bTaskmaverick/gi, 'Task Maverick'], // (the brand as two words: one word, a voice can say "may-vrick")
  [/\bAi\b/g, 'AI']]; // ("Ai models", as the narration document of November 25 (4) writes it in Monitoring Live's closing line: sent as "AI", the way every other film's line writes it, so it is said as two letters; 2026-12-05)
export const saidAs = text => SAY_AS.reduce((out, [from, to]) => out.replace(from, to), String(text ?? ''));
export const spokenOf = lines => {
  // (a pause longer than ElevenLabs gives one break, `BREAK_MAX`, is sent as several breaks one after the other: "[pause 5]" is a 3 s break and a 2 s one, 2026-11-30)
  const text = (Array.isArray(lines) ? lines.join(' ') : String(lines ?? '')).replace(VOICE_PAUSE, (_, s) => ` ${breaksFor(s)} `).replace(/\s*&\s*/g, ' and ').replace(/\s+/g, ' ').trim();
  // (a pause at the very END of a line, 2026-11-30: its full stop goes before the break, so that the line is said to its end and the silence comes after it)
  const tail = text.match(/(?:\s*<break time="[\d.]+s" \/>)+$/);
  if (tail) { const head = text.slice(0, tail.index).trim(); return `${head && !/[.!?]$/.test(head) ? `${head}.` : head}${tail[0]}`; }
  return text && !/[.!?]$/.test(text) ? `${text}.` : text;
};
// (a plain 53-bit string hash, cyrb53: the film runs in the browser, where node:crypto is not)
// (`key`: the cut's voice key, when the audio is a cut's: a film with a narrator of its own has its own hashes; none, or any other film: the films' voice, as it always was)
export const voiceHash = (text, key = null) => {
  const v = voiceFor(key), str = JSON.stringify([v.id, v.model, v.settings, text]);
  let h1 = 0xdeadbeef, h2 = 0x41c6ce57;
  for (let i = 0; i < str.length; i++) { const ch = str.charCodeAt(i); h1 = Math.imul(h1 ^ ch, 2654435761); h2 = Math.imul(h2 ^ ch, 1597334677); }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  return (4294967296 * (2097151 & h2) + (h1 >>> 0)).toString(16);
};

// The lines a cut says, in order: [{id, text, at}] (`at`: the second its voice starts)
export function voiceLinesOf(cut) {
  const lines = [{id: 'title', text: spokenOf(cut.voiceTitle ?? cut.title.lines), at: TITLE_AT}]; // (`voiceTitle`, `c.voice`: a narrator's words, which are not the screen's: Variation 10)
  const real = cut.realAt ?? (t => t); // (a film fitted to its narrator: the plan's second -> the film's, lib/remotion/cutCore.mjs `FIT`)
  for (const c of cut.captions) lines.push({id: c.id, text: spokenOf(c.voice ?? c.lines), at: real(c.white)});
  return lines.filter(l => l.text);
}
