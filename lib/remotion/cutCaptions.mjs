// CAPTIONS OF A FILM'S VOICE (the user, 2026-11-27, of the Training Innovation film: "make me a variation where we don't have the title in blue with title in white, just a
// caption control, with some words on the screen like how videos of real softwares do it"; written, NOT looked at or played). What the voice says, as a video's captions are:
// one short line at a time at the bottom of the picture, changing with the voice, turned on and off by the player's CC button (components/StoryboardRemotionCut.jsx); the film
// draws them when it is asked to (`captions`, components/remotion/CutParts.jsx `CutCaptions`), so a render can have them too.
// A line of the voice (lib/remotion/efficiencyVoice.mjs `voiceLinesOf`: the title, then each sentence, with the second its voice starts) is cut into captions of at most
// `CAPTIONS.max` letters, at a comma where one is near the middle, else between two words; each is on for its share of the line's seconds, by its letters and its pauses (the
// way a narrator's words turn white: lib/remotion/cutCore.mjs `SAID`). Pure: no React, no Remotion.
import {cutVoiceSeconds, cutVoiceWords} from './cutVoice.mjs';
import {voiceLinesOf} from './efficiencyVoice.mjs';

export const CAPTIONS = {max: 58, comma: 3, stop: 6, tail: 0.3, near: 24}; // a caption's letters; a pause's weight, in letters (a comma, a full stop); the last caption of a line stays this long after the voice; how many letters off the middle a comma is still the place to cut
const pauseOf = w => (/[.!?]["”’)]?$/.test(w) ? CAPTIONS.stop : /[,;:]$/.test(w) ? CAPTIONS.comma : 0);
// `text` in captions of at most `max` letters: [[word, ...], ...]. Cut in two where the halves are nearest in length, a comma within `near` letters of that winning; then each half again
export function captionChunks(text, max = CAPTIONS.max) {
  const split = words => {
    if (words.join(' ').length <= max || words.length < 2) return [words];
    let best = 1, score = Infinity;
    for (let i = 1; i < words.length; i++) {
      const left = words.slice(0, i).join(' ').length, right = words.slice(i).join(' ').length, s = Math.abs(left - right) - (/[,;:.!?]$/.test(words[i - 1]) ? CAPTIONS.near : 0);
      if (s < score) { score = s; best = i; }
    }
    return [...split(words.slice(0, best)), ...split(words.slice(best))];
  };
  return split(String(text ?? '').split(/\s+/).filter(Boolean));
}
// The captions of a cut, in order: [{id, from, to, text}], REAL seconds of the film (a cut with a voice of its own, `voiceKey`; else none)
export function captionCuesOf(cut) {
  if (!cut?.voiceKey) return [];
  const cues = [];
  for (const line of voiceLinesOf(cut)) {
    // (a break the voice was sent for a "[pause]" in the line is not a word of the caption)
    const seconds = Math.max(0.3, cutVoiceSeconds(cut.voiceKey, line.id, line.text)), chunks = captionChunks(line.text.replace(/<break[^>]*>/g, ' ')), words = chunks.flat();
    const weight = w => w.length + pauseOf(w), total = Math.max(1, words.reduce((n, w) => n + weight(w), 0) - pauseOf(words.at(-1) ?? ''));
    // (the line's words as measured in its audio, lib/remotion/cutVoiceAlign.mjs: a caption comes with its first word, 2026-12-02; else by the letters)
    const heard = cutVoiceWords(cut.voiceKey, line.id, line.text);
    if (heard && heard.length === words.length) {
      let k = 0;
      chunks.forEach((chunk, i) => { const a = k; k += chunk.length; cues.push({id: `${line.id}-${i}`, from: line.at + heard[a][0], to: i === chunks.length - 1 ? line.at + seconds + CAPTIONS.tail : line.at + heard[k][0], text: chunk.join(' ')}); });
      continue;
    }
    let n = 0;
    chunks.forEach((chunk, i) => {
      const from = line.at + (seconds * n) / total;
      n += chunk.reduce((sum, w) => sum + weight(w), 0);
      cues.push({id: `${line.id}-${i}`, from, to: i === chunks.length - 1 ? line.at + seconds + CAPTIONS.tail : line.at + (seconds * n) / total, text: chunk.join(' ')});
    });
  }
  for (let i = 0; i + 1 < cues.length; i++) if (cues[i].to > cues[i + 1].from) cues[i].to = cues[i + 1].from; // (a line that starts before the one before has had its tail)
  return cues;
}
// The same captions as a WebVTT file's text (for a player's own caption track)
export function captionsVtt(cut) {
  const stamp = s => { const ms = Math.max(0, Math.round(s * 1000)), h = Math.floor(ms / 3600000), m = Math.floor(ms / 60000) % 60, sec = Math.floor(ms / 1000) % 60; return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(sec).padStart(2, '0')}.${String(ms % 1000).padStart(3, '0')}`; };
  return `WEBVTT\n\n${captionCuesOf(cut).map((c, i) => `${i + 1}\n${stamp(c.from)} --> ${stamp(c.to)}\n${c.text}`).join('\n\n')}\n`;
}
