// What every Remotion cut shares (the user, 2026-11-05: Improved Quality's cut "same style as variation 4 increased efficiency"): the stage, the one speed, the words (ONE band under the art, the
// chapter's label at the left of the sentence with a thin line between them, the sentence centered on the picture: `.rc-group`), a new scene opening on its words (written alone in the middle of the
// picture, then pulled down to the band as its art comes in, pulled down with them), the title (word by word, pushing in, a few words struck or underlined in yellow) and the yellow outlines.
// A cut (lib/remotion/efficiencyCut.mjs, lib/remotion/qualityCut.mjs) chains its beats from its words with `story(words, ...)`: what it says, when, and what follows the time for these parts; the art is its own.
// Its words can be retyped (lib/remotion/cutWords.mjs): a longer sentence takes longer to write and everything after it comes later. Pure: no React, no Remotion.
import {linesOfText, titleCase} from './cutWords.mjs';
import {addedOf, wrapVoice} from './cutTitles.mjs';
import {TITLE_AT, VOICE_PAUSE, voiceClock} from './efficiencyVoice.mjs';
import {cutVoiceMeasured, cutVoiceSeconds, cutVoiceWords} from './cutVoice.mjs';

export const CUT_FPS = 30, CUT_W = 1600, CUT_H = 900;
// THE YELLOW OUTLINE (the user, 2026-12-04, of every video, with a picture of "365 Days" whose outline lay on the 3 and one of a phone whose outline ran on its metal edge
// with squarer corners than the phone's: "the highlight sometimes overlap with what it highlights. so it needs to always be bigger. and sometimes we don't highlight
// exactly following the border of what we are highlighting"). `border`: the yellow line's own thickness (.iq2-mark, drawn INSIDE its box). `clear`: the room between what
// is outlined and the yellow's inner edge, at least. `soft`: the corner of an outline round something square. `fill`: an outline whose target fills this share of a
// rounded thing it is in (a phone's screen in its phone, a card's content in its card) goes round THAT thing. components/remotion/CutParts.jsx `outlineOf`
// `inset`: how far inside a phone's screen an outline stays when what it marks reaches the screen's edge (it then follows the screen's own round corners)
export const MARK = {border: 6, clear: 4, soft: 12, fill: 0.9, inset: 3};
export const ANCHOR = {x: 800, y: 367}; // the middle of the room over the words: what is shown is centered here

// ---- motion ----
// A CSS-like cubic-bezier (x1, y1, x2, y2) -> ease(p)
export function bezier(x1, y1, x2, y2) {
  const cx = 3 * x1, bx = 3 * (x2 - x1) - cx, ax = 1 - cx - bx, cy = 3 * y1, by = 3 * (y2 - y1) - cy, ay = 1 - cy - by;
  const X = s => ((ax * s + bx) * s + cx) * s, Y = s => ((ay * s + by) * s + cy) * s, dX = s => (3 * ax * s + 2 * bx) * s + cx;
  return p => {
    if (p <= 0) return 0;
    if (p >= 1) return 1;
    let s = p;
    for (let i = 0; i < 8; i++) { const e = X(s) - p, d = dX(s); if (Math.abs(e) < 1e-6 || Math.abs(d) < 1e-6) break; s -= e / d; }
    if (!(s >= 0 && s <= 1) || Math.abs(X(s) - p) > 1e-4) { let lo = 0, hi = 1; s = p; for (let i = 0; i < 40; i++) { if (X(s) < p) lo = s; else hi = s; s = (lo + hi) / 2; } }
    return Y(s);
  };
}
export const EASE = bezier(0.7, 0, 0.3, 1);    // After Effects' Easy Ease, 70% influence on both sides
export const POP = bezier(0.3, 1.45, 0.55, 1); // a pop: one small overshoot, then still
export const OUT = bezier(0.2, 0.8, 0.3, 1);   // words and fades that only arrive
export const clamp = (n, a = 0, b = 1) => Math.min(b, Math.max(a, n));
export const mix = (a, b, p) => a + (b - a) * p;
export const prog = (t, at, dur, ease = EASE) => ease(clamp(dur > 0 ? (t - at) / dur : t >= at ? 1 : 0));
export const clock = s => { s = Math.max(0, Math.floor(s)); return [s / 3600, (s / 60) % 60, s % 60].map(n => String(Math.floor(n)).padStart(2, '0')).join(':'); };
// value at `t` of keys [{t, v, dur = M, ease}]: from the key before to this one (dur 0: at once)
export function keyed(keys, t) {
  let i = 0;
  while (i + 1 < keys.length && keys[i + 1].t <= t) i++;
  const k = keys[i];
  if (i === 0 || t < k.t) return {...keys[0].v};
  const dur = k.dur ?? M, p = (k.ease ?? EASE)(clamp(dur > 0 ? (t - k.t) / dur : 1)), a = keys[i - 1].v, out = {};
  for (const [key, b] of Object.entries(k.v)) out[key] = typeof b === 'number' ? mix(a[key] ?? b, b, p) : b;
  return out;
}

export const M = 0.76;                       // every move, scale and fade
export const POST = {each: 0.15, fade: 0.34}; // something posted (a mission, a card): one after the other
export const FACES = 0.09;                   // faces, one after the other
export const WORDS = {lps: 45, fade: 0.3, rise: 0.35, out: 0.38, size: 34, lead: 0.5, slide: 0.6}; // (45 letters a second, each word in 0.3 s: the user, 2026-11-06, "faster" ... "not cursor timing but the text"; were 30 and 0.42) // letters a second; a word fades in and rises `rise` em in `fade` s; the words go in `out` s
// (the band: the blue label comes in first, alone, and the white words `lead` s after it, each one moving `slide` em to the right into its place: the user, 2026-11-06)
// The band: the words' bottom `bottom` px over the picture's bottom edge, a line 1.3 em tall; a new scene's words are first centered on the picture's middle (`mid`)
export const BAND = {bottom: 34, line: WORDS.size * 1.3, mid: CUT_H / 2};
// A new scene: its words start `gap` x M after the art there is starts to go, are held `hold` s once written, then pulled down to the band in M as the new art comes in from `pull` px above its place
export const INTRO = {gap: 0.65, hold: 0.4, pull: 70};
// THE ART HAS THE SAME ROOM OVER IT AS UNDER IT (the user, 2026-11-10, Increased Efficiency's Variation 6: "the title should stay where it is, but the art needs to be fixed to have the same
// space between it and the title and it and the top"): art centered on ANCHOR.y is drawn `ART_DY` px lower, so its middle is the middle of the room from the picture's top to the top of the
// words' capital letters (`WORDS_TOP`: two lines of words; 10: from a line's box to the top of its capitals). The cuts told that way move their art by it (lib/remotion/efficiencyRedo.mjs,
// lib/remotion/qualityCut.mjs with the layout 'ie').
export const WORDS_TOP = CUT_H - BAND.bottom - 2 * BAND.line + 10;
export const ART_DY = Math.round(WORDS_TOP / 2 - ANCHOR.y);
// The cursor a cut can have (`cursorAt` in its plan; components/remotion/CutParts.jsx Cursor): the demos' yellow hand (public/demo-hand.png, `w` x `h`, its fingertip at `tip`). A click: it is there
// `lead` s before, the press and a yellow ring (`ripple` s); after the last thing of a run it stays `hold` s, then fades in `fade` s
export const CURSOR = {go: 0.76, lead: 0.12, ripple: 0.5, hold: 0.45, fade: 0.3, // (`go`: one move of the cursor, the one speed; the user's "faster" of 2026-11-06 was the words, not the cursor)
   w: 52, h: 64, tip: {x: 19.8, y: 1.2}};
// The title: its words one after the other (`each` s apart, each fading in over `fade` s and rising `rise` em), the picture pushing in by `push` while it holds
export const TITLE = {each: 0.11, fade: 0.6, rise: 0.45, push: 0.025};
// Words that SLIDE (a cut made with `story(words, {slide: true})`; the user, 2026-11-09, on the board All storyboards: "move the title from left to center then to right, for all slides, .3s to show
// then after scen is done .3 seconds to go right"; then, having watched it: "the titles shouldn't move the way it moves right now, it should move slowely more, and doesn't cross each other, and it
// should show only the blue title at first then the white comes it with the animation we had. also the first title should be typed the same way without moving"): the blue label and its line come in
// ALONE from the left, slowly (`in` s, `dist` px); `lead` s after they have arrived the white words are written word by word as every cut's are (WORDS); once the scene is done the whole goes on to
// the right, slowly (`out` s), fading at the far end. A second sentence on the same picture comes in only once the first has gone: they never cross (the cut chains them so). The title is written word
// by word where it stands, with no move, and fades.
// 30% FASTER (the user, 2026-11-10, of the film that has them, lib/remotion/efficiencyRedo.mjs: "make all the transtions after the title finishes faster by 30%"; written, NOT played): in 0.65 s,
// out 0.58 s, the white words 0.09 s after the label (they were 0.85, 0.75 and 0.12); the film's other transitions are its own `QUICK`
export const SLIDE = {in: 0.65, out: 0.58, dist: 170, lead: 0.09};
// Words BESIDE the art (a sentence said with `{beside: {x, y, moveAt}}` in a cut whose words slide; the user, 2026-11-11, a comment on Increased Efficiency's Variation 6, pinned at the right of the
// missions alone: "another variation where title starts on the middle, and then moves right in this scene where we have missions and then fade out to next title or move vertically"; written, NOT
// played): the words are not in the band but at the right of what they are about, the blue label OVER the white words, both left-aligned on the thin line (the sentence's left edge at `x`, the
// block's middle at `y`). They come in from `rise` px lower, fading in (`in` s: the label alone, the white words written `lead` s after), and go the same way, up and fading (`out` s), so the
// next ones come up into their place: a vertical move, never crossing. With `moveAt` the block is first centered on the picture (nothing is there yet) and glides to its place from then, in M
// (`besideOf`; components/remotion/CutParts.jsx BesideBand).
// THEY MOVE UP AND DOWN WITH WHAT THEY ARE ABOUT (the CEO, 2026-11-09, his rule for the videos with no tablet: "the words NEXT TO it, moving up and down with what they are about"): a cut can
// say what a sentence follows, `followOf(c, t)` -> {a, b, p, within} (the element `a`, or the way `p` from `a` to `b`; `within`: a window that scrolls, the part of the element seen in it),
// and the block's middle is put at that element's middle each frame, kept inside the picture (BesideBand measures it on the picture, as the outlines are)
export const BESIDE = {in: 0.45, out: 0.45, rise: 34, lead: 0.09};
export const SLIDE_IN = bezier(0.2, 0.6, 0.3, 1);    // arrives, slowing down gently to its place
export const SLIDE_OUT = bezier(0.5, 0, 0.75, 0.6);  // leaves, gently speeding up
// A NARRATOR'S FILM HAS SMOOTH TITLES (a cut made with a `narration`, the layout `NARRATOR`; the user, 2026-11-18: "the title in video should have a smooth animation"; written, NOT played;
// `SMOOTH`, the plan's `smooth`): the same seconds as the film it tells (nothing after a title moves), other curves. The label and its words glide in `dist` px (not 170), slowing down to a
// soft stop, fading in over the WHOLE move; each white word fades in over `fade` s (not 0.3) moving `slide` em, so several are coming at once and the sentence washes in instead of being
// typed; it leaves from rest, gently, fading over the whole move. Words beside the art and the opening title the same way (`rise` px).
// (The narrator's script is NOT in the film: it is on the page, over the video, where it is retyped and its voice made: components/StoryboardScriptBar.jsx. It was drawn at the top of the
// picture for an hour; the user: "not in video! I mean on top of it in the website UI so I can edit it and generate voice".)
export const SMOOTH = {dist: 56, fade: 0.55, slide: 0.28, rise: 16};
// IN A NARRATOR'S FILM THE WHITE WORDS ARE WHAT THE NARRATOR SAYS (the user, 2026-11-18: "now make title down say what's in narator but like keep same size just show word by word when narator
// reaches it", then "with grayed out a bit on what's next"; written, NOT played): under the blue label, at the title's own size, the narrator's line for the scene (`c.voice`) instead of the
// title's words. The words still to be said are there GRAYED OUT (`dim`) and each turns white as the voice gets to it (`saidOf(c)`; components/remotion/CutParts.jsx `Lines`).
// SHORT LINES THAT ROLL (the user, the same day, with a picture of two lines of 45 letters: "some titles are too long do not cross a limit like 'The Lesson Doubles / As A Written Notice'
// and then when next line is ahead and we read a line move it up and show next line down while fade in and fade out the other one"): the line is cut into lines of at most `max` letters
// (about as wide as the films' own titles), all with nearly the same number of letters (`linesOfWords`). TWO are seen: the one being read and the next one, grayed, under it. When the voice
// gets to the lower line and there is another one after it, everything moves up one line in `roll` s: the line read goes up and fades out, the lower one takes its place, the next one
// comes up into the lower place fading in. The last two lines stay as they are (nothing rolls when no line is left to bring in).
// A word's second: the voice's own length shared out by letters, a comma counting `comma` letters more and the end of a sentence `stop` (the voice pauses there); it starts to turn white
// `lead` s before, over `fade` s. The first two lines come in grayed over `show` s as the white words would have started. NOTHING ELSE CHANGES: the film's seconds are still the title's
// (`c.lines`, `c.written`: the action starts when the title would have been written), the title's words are still the cut's (the Titles tab, the other variation), and a title with no line
// of the narrator's is written as before.
// (`dim` 0: A WORD IS NOT SEEN UNTIL THE VOICE GETS TO IT, THEN IT IS WHITE: the words are typed with the narrator, never gray. The user, 2026-11-20: "make the title always white
// no gray that goes with narator", then, of all the words standing there white from the start: "type but the gray should become transparent". They were grayed, 0.4, each turning
// white as the voice got to it; the lines still roll up with the voice.)
export const SAID = {max: 26, rows: 2, dim: 0, lead: 0.06, fade: 0.24, roll: 0.5, show: 0.3, comma: 3, stop: 6, rest: 8}; // (`rest`: a "[pause]" in the line, in letters: lib/remotion/efficiencyVoice.mjs `VOICE_PAUSE`)
// IN A NARRATOR'S FILM THE ACTION OF A SCENE TAKES AS LONG AS THE NARRATOR'S LINE (the user, 2026-11-19: "make all scenes animation follow exactly what is in the text, basically following
// exactly what is the guy saying time wise, and finishing as soon as he finishes, for example make poping missions faster, slower etc..", then "make it so that if I change the narator
// script the animation times itself automatically"; written, NOT played). The plan is still made in ITS OWN seconds, at the films' own speeds (the PLAN's time: every beat, `stateAt`,
// the cursor, the outlines, the words' slides). What changes is how fast those seconds are played: the film's REAL seconds. For each sentence the narrator says, its action starts `lead` s
// after his first word (`c.written`: not after a title that is no longer written) and the plan's seconds from there to THE END OF ITS ACTION (`c.done`: the last thing has landed, the
// outline is on; the user, the same hour, watching it: "I still see the action finishes before the narator") are played in exactly the time his line takes from there, less `early`: the
// action lands on his last word. Faster when he is brief, slower when he takes his time (a mission posted, a claim, the cursor: all of the scene, by the same amount), never more than
// `max` times faster (the sentence then outlasts the voice) nor slower than `min` times (what is left is held after the action). The words go `pad` s after both have ended: what a cut
// asked for after its action (a time to look, `GONE`) is not kept, the voice has covered it. A cut says when a sentence's action ends: `c.done` (the tellers of sectionCore and the cuts'
// own `acted` / `shown` do); none said: `gone` s before the second it asked its words to go. A sentence with nothing under it (`c.reads`) stays as long as he talks, as before.
// Between two sentences (the words going, the next label coming) the film plays at its own speed. `story` gives the two clocks: `realAt(t)` (a plan's second -> the film's), `planAt(T)` (the film's -> the plan's),
// `since(t, from)` (the REAL seconds between two of the plan's: a timer, which ticks a second a second whatever the scene's speed, and a clip that plays). A film draws itself at
// `cut.planAt(frame / fps)`; its length, its voice and the narrator's words turning white are in real seconds. The line's length is its audio's when it is made for exactly these words,
// else what its letters take (`cutVoiceSeconds`): retype the narrator's line and the scene is timed again by itself, at once, and exactly once its voice is made.
// (`min` was 0.25: a scene whose only action is an outline popping was held after it; the user, asked: "yes stretch them to full line too the outline": it is now slowed as far as his line needs)
export const FIT = {lead: 0.25, early: 0.1, pad: 0.3, gone: 0.3, min: 0.08, max: 2.5};
// NO LULL BETWEEN TWO STATEMENTS (the CEO's review of 2026-12-03, of Training Innovation's motion look, twice: "a little bit of lull between the statements. So just tighten
// it where you keep going at all times", "a little bit of downtime between the statements. Let them keep going"). Between the end of one line of the narrator and the start of
// the next there were 1.5 s of silence, whatever the film: the words stay `FIT.pad` after the action (0.3, less the 0.1 the action ends before the voice), take `SLIDE.out` to go
// (0.58), then the next label slides in alone before the voice starts (`SLIDE.in` + `SLIDE.lead`, 0.74). That last wait is for a blue label that slides in; a telling that has
// none (the motion look: key words that come with a spring) waits for nothing. A cut made with `story(words, {tight: TIGHT})` has: the words `pad` s after the action, gone in
// `out` s, the voice `lead` s after the next sentence starts: about half a second of silence, a breath. Opt-in: every other film and telling is as it was.
export const TIGHT = {pad: 0.2, out: 0.3, lead: 0.15};
export const GENTLE = bezier(0.4, 0, 0.6, 1);            // a fade: slow, a little faster, slow
export const SETTLE = bezier(0.215, 0.61, 0.355, 1);     // arrives with a long soft landing
export const DEPART = bezier(0.55, 0.055, 0.675, 0.19);  // leaves from rest, gently

// ---- the words ----
const lettersOf = s => s.replace(/\s+/g, '').length;
export const writeTime = lines => lettersOf(lines.join(' ')) / WORDS.lps + WORDS.fade;
// [[{w, s}]]: each word of each line and when it starts, in seconds from the caption's start (at the pen's pace)
export function wordsOf(lines, lps = WORDS.lps) { // (`lps`: letters a second, a cut's own pace for its words: Increased Efficiency's Variation 8 comes in more gently)
  let n = 0;
  return lines.map(line => line.split(' ').filter(Boolean).map(w => { const s = n / lps; n += lettersOf(w); return {w, s}; }));
}

// Words in `parts` runs of nearly the same number of letters (a run ends where going on would leave its share further behind than stopping)
const cutEven = (ws, parts) => {
  const total = ws.reduce((n, w) => n + w.length + 1, 0), out = [];
  let run = [], n = 0, k = 1;
  for (const w of ws) {
    if (run.length && k < parts && n + (w.length + 1) / 2 > (total * k) / parts) { out.push(run); run = []; k++; }
    run.push(w); n += w.length + 1;
  }
  if (run.length) out.push(run);
  return out;
};
// A text on lines of at most `max` letters, all with nearly the same number of letters (what the narrator says, under the blue label: `SAID`); a word longer than `max` is a line by itself
export function linesOfWords(text, max = SAID.max) {
  const ws = String(text ?? '').split(/\s+/).filter(Boolean);
  if (!ws.length) return [];
  for (let n = Math.max(1, Math.ceil(ws.join(' ').length / max)); ; n++) {
    const lines = cutEven(ws, n).map(line => line.join(' '));
    if (n >= ws.length || lines.every(line => line.length <= max || !line.includes(' '))) return lines;
  }
}

// ---- a cut's story: its words, its new scenes, its outlines, as its beats are chained ----
// words: {key: text} (retyped: lib/remotion/cutWords.mjs). title: {lines, mark: {words: [...], kind: 'strike' | 'underline'}} (the narration's). -> {
//   say(id, kicker, lines, at, {side, beside}): a sentence in the band, written from `at` (its lines as retyped, else `lines`); -> the caption {id, kicker, lines, at, written, until (set by the cut), down, side,
//     original}. `side` {x, y}: the words are not in the band but BESIDE tall art (Improved Quality's 9:16 mission, the user, 2026-11-05: "should be a 9:16 ratio not as small as this"): the sentence's
//     left edge at x, its middle at y, the label and its line at its left as in the band. `beside` {x, y, moveAt}: sliding words that are beside the art instead (`BESIDE`), the label over them
//   sceneIn(id, kicker, lines, out, gap, {side}): a sentence that opens a new scene: at `out` (the words before gone) the art there is goes in M, the words are written in the middle from
//     `out + gap x M`, held, then pulled down (`down`) as the new art comes in (beside it, `side`: they glide to the right as the art comes in from the left, as Increased Efficiency's "words in
//     the middle" variation did); the new art is put in its place unseen at `dark` (c.dark): any change of a piece there is at once (dur 0)
//   after(c): when the action of a sentence starts (once its words are written; a new scene's: once they are down and its art is in)
//   mark(from, to, targets, pad, within): yellow outlines round the elements `targets` (selectors) from `from` to `to` (`within`: a selector the outline is cut to, a window that scrolls)
//   named(key, original): a text of the UI as retyped (one line)
//   title: {lines, original, mark}, B: the title's beats (`title`, `mark`: the yellow line drawn, `titleOut`)
//   finish(): what follows the time for these parts: {artAt, bandLift, slideAt, shadeAt, captionAt, marksAt, titleAt, sceneAt, textOf} (and `voiceKey` when the cut has a voice), and the
//     two clocks {realAt, planAt, since} (`FIT`: also on the story itself, for the plan's timers; use them once the plan's beats are all set)
// }
// `slide`: the label slides in alone and the whole slides out (SLIDE); the white words are written as always. The title is written in place, with no move.
// `voice`: the cut has a VOICE-OVER (the user, 2026-11-16: "add voice over to all videos"; lib/remotion/cutVoice.mjs; the key its audio is kept under, the cut's id): each sentence is said
//   as its white words start to be written, and THE VOICE SETS THE PACE: a sentence never goes before its voice has said it (`until` is never before that, whatever the cut sets it to:
//   what follows a sentence is chained from it, so it comes later), and the title stays until it is said. The plan says so (`voiceKey`); CutParts' `CutVoice` plays it.
//   next(c, gone): when the next sentence can start, once `c` has gone (`gone` s: how long its words take to go; by default the way this cut's words go) AND the titles ADDED after it
//     (lib/remotion/cutTitles.mjs: 'add:<k>:after' = c's id; the user, 2026-11-16: "put text in between texts") have been said and have gone: each is said where `c` was (the band; beside
//     the art when `c` is), over the picture as `c` left it, read (and, with a voice, said). Every cut chains its sentences with it.
//   last(c, gone): the same after the film's LAST sentence, with the added titles that follow no sentence of the film (none given, or one it no longer has)
//   until(c, gone): when the words after `c` start to go (its own `until`, or the last title added after it): for a scene that goes WITH a sentence's words
//   tell: a cut's own way of saying an added title, (a {id, kicker, lines}, at, place {side, beside}) -> its caption with `until` set (Increased Efficiency's: its own words' style and voice)
// `narration`: A NARRATOR'S SCRIPT (the user, 2026-11-16: "for all videos add a narrator style voice over variation ... the same video just with a narrator behind it instead of reading
//   what's on screen"; Increased Efficiency's Variation 10 was the model): {title, <sentence id>: what the narrator says}. The screen shows the same words; the voice says the narrator's
//   (`c.voice`, the plan's `voiceTitle`: lib/remotion/efficiencyVoice.mjs `voiceLinesOf` reads them), and since the voice sets the pace a sentence stays as long as the narrator talks.
//   A line with no narration (a title added on the page) is read as it is written. What the narrator says can be retyped: the words' key '<id>:voice' ('title:voice'), kept as typed.
//   A cut that has both tellings takes its options from `voiceOf(id, layout, narration)`: the layout `NARRATOR` is the same film with the narrator, its audio under '<id>-Narrator'.
//   Since 2026-11-18 a narrator's film has smooth titles (`smooth`, `SMOOTH`) and its white words are what the narrator says, grayed out until the voice gets to them (`saidOf`, `SAID`):
//   above. Its script is retyped on the All videos page, over the video (components/StoryboardScriptBar.jsx). A cut that keeps its voice its own way says how long a sentence's line takes
//   with `st.voiceSeconds = c => seconds` (Increased Efficiency's); else it is the audio's own length (`cutVoiceSeconds`).
export const READ = lines => 0.8 + lines.join('').replace(/\s+/g, '').length / 18; // words with nothing under them: read
export const NARRATOR = 'narrator'; // the layout of a cut's narrator variation (the look `remotion-narrator`, lib/storyboardVariations.mjs)
// (a layout named 'narrator-<something>' is the narrator's film laid out another way: the same script, the same voice, its audio under the same key. Automated Coaching's
// 'narrator-zoom', the user, 2026-11-19: "add another variation that has zooming in and out in the dashboard")
export const narratorLike = layout => layout === NARRATOR || String(layout ?? '').startsWith(`${NARRATOR}-`);
export const voiceOf = (id, layout, narration) => (narratorLike(layout) ? {voice: `${id}-Narrator`, narration} : {voice: id});
// THE OPENING TITLE AND A CLOSING TITLE, RETYPED, SET THEMSELVES (the user, 2026-11-24, with a picture of Tracking Expirations's title, "Expiration Tracking Can Be / Automated
// To Minimize Waste": "add a constraint to all first title/conclusion where if I change it it automatically adjust itself to look always same way with first letter of every
// word capital and return to next line when reaching boundary, I sent you a good title reference for the best size we can follow. the best case scenario is when first sentence
// closely match the second and so on"; written, NOT run, looked at or played): whatever is typed (on one line or several: the lines typed are not kept), the title is Title
// Case and laid out again in lines AS EQUAL AS ITS WORDS ALLOW: as many lines as its letters need at about `best` letters a line (the reference's 26 and 27; two lines from
// `two` letters on), one more whenever a line would pass `max`. A title nobody retyped keeps the lines its film gives it.
// NO LINE ENDS ON A FULL STOP, A COMMA, A SEMICOLON OR A COLON (2026-11-25): no title of any film shows one there ("Taskmaverick Automates Surveys / To Prevent Legal Liability"),
// and a narrator's line put in as the title (the script box over the video, components/StoryboardScriptBar.jsx) has them ("Taskmaverick automates surveys, to prevent legal
// liability."): they are taken off the end of each line once it is laid out; a comma inside a line stays ("Live, From Anywhere"), and so do "?" and "!".
export const TITLE_FIT = {best: 27, max: 38, two: 25};
const LINE_END = /[\s.,;:…]+$/u;
export function titleLines(text, {best = TITLE_FIT.best, max = TITLE_FIT.max, two = TITLE_FIT.two} = {}) {
  const all = titleCase(String(text ?? '').replace(/\s+/g, ' ').trim().replace(LINE_END, '')).split(' ').filter(w => w && !/^[.,;:…]+$/u.test(w)), W = all.length;
  if (!W) return [];
  const span = (i, j) => all.slice(i, j).join(' '), memo = new Map();
  // the words from `i` on in `k` lines, the lines as equal as they can be (the least sum of their lengths squared)
  const split = (i, k) => {
    const key = i * 64 + k;
    if (memo.has(key)) return memo.get(key);
    let out = {cost: Infinity, lines: [span(i, W)]};
    if (k <= 1) out = {cost: span(i, W).length ** 2, lines: [span(i, W)]};
    else for (let j = i + 1; j <= W - (k - 1); j++) { const rest = split(j, k - 1), cost = span(i, j).length ** 2 + rest.cost; if (cost < out.cost) out = {cost, lines: [span(i, j), ...rest.lines]}; }
    memo.set(key, out);
    return out;
  };
  const letters = span(0, W).length;
  for (let n = Math.min(W, Math.max(letters >= two ? 2 : 1, Math.round(letters / best))); ; n++) {
    const lines = split(0, n).lines;
    if (n >= W || Math.max(...lines.map(l => l.length)) <= max) return lines.map(l => l.replace(LINE_END, '')).filter(Boolean);
  }
}
// THE NARRATOR'S LINE OF A TITLE'S SCENE IS ALSO THE TITLE (the user, 2026-11-25, with pictures of the script box over Risk & Liability's closing title, "Taskmaverick automates
// surveys, to prevent legal liability. 2" typed and the film still showing "Taskmaverick Automates Surveys / To Prevent Legal Liability"; written, NOT run or played): on the scene
// of the opening title and of a closing title, what the narrator says and what is shown are kept the same. -> the words to keep under the title's key ('title', or the closing
// sentence's id) for the line `text`: Title Case, laid out as a retyped title is (`titleLines`, so no full stop or comma at a line's end), kept on lines of at most 100 letters
// (the title is laid out again from them: `story`, `finish`); '' (the title's own words play again) when nothing is typed or the words are the film's own title (`original`: its lines)
export function titleOfScript(text, original = []) {
  const lines = titleLines(text), own = titleLines([].concat(original).join(' '));
  if (!lines.length || lines.join(' ') === own.join(' ')) return '';
  return wrapVoice(lines.join(' '));
}
export function story(words = {}, {title: told, slide = false, voice = null, narration = null, tight = null}) { // (`tight`: a shorter silence between two statements, `TIGHT`)
  const captions = [], scenes = [], marks = [], ui = {}, B = {};
  const smooth = !!narration; // (a narrator's film: its titles move smoothly, `SMOOTH`)
  // what the narrator says for a line: as retyped ('<id>:voice'), else the script's; none: the words on the screen are said
  const narrated = id => (!narration ? null : words[`${id}:voice`] ? linesOfText(words[`${id}:voice`]).join(' ') : narration[id] ?? null);
  // (a cut with a voice: `until` is what the cut asks for, or the second its voice has said it if that is later; `untilAsked`: what the cut asked for, for the checks)
  // (a narrator's film, `FIT`: the action of a sentence he says is played in the time his line takes, so in the plan's seconds `until` is what the cut asks for; only an action so
  // short that it would be played slower than `FIT.min` is held at its end)
  const fits = !!narration;
  const lineSeconds = c => { let v = lineOf.get(c); if (v == null) { v = st.voiceSeconds ? st.voiceSeconds(c) : cutVoiceSeconds(voice, c.id, c.voice ?? c.lines); lineOf.set(c, v); } return v; }; // (how long the voice takes to say it; a cut that keeps its voice its own way says so)
  const fitted = c => fits && !!c.voice;
  // How a sentence's action is fitted to its line: the plan's seconds [from, to] (`written` to the end of its action) played `rate` times their speed, then held `hold` s when the
  // action is too short for the slowest speed; null: nothing to fit (no narrator's line, nothing under the words, or its end not known yet)
  const fitOf = (c, asked = c.untilAsked) => {
    if (!fitted(c) || c.reads) return null;
    const to = c.done ?? (asked == null ? null : asked - FIT.gone);
    if (to == null || !(to > c.written + 0.05)) return null;
    const room = Math.max(0.3, lineSeconds(c) - FIT.early - (c.written - c.white)), own = to - c.written, rate = clamp(own / room, FIT.min, FIT.max);
    return {from: c.written, to, rate, hold: Math.max(0, room - own / rate)};
  };
  const lineOf = new WeakMap(); // (a line's length is asked for at every frame: kept)
  const voiced = c => {
    let asked = null, seconds = null;
    const said = () => c.white + (seconds ??= lineSeconds(c));
    // (`c.tail`: seconds its words and its scene stay AFTER that, at the film's own speed: something heard once the narrator has stopped, a lesson's own audio; Training
    // Innovation's micro-lesson, 2026-12-02. None in any other film)
    const until = () => { const f = fitOf(c, asked); return (f ? f.to + f.hold + (tight?.pad ?? FIT.pad) : Math.max(asked, said())) + (c.tail ?? 0); };
    Object.defineProperty(c, 'until', {enumerable: true, configurable: true, get: () => (asked == null ? null : until()), set: v => { asked = v; }});
    Object.defineProperty(c, 'untilAsked', {enumerable: false, get: () => asked});
    Object.defineProperty(c, 'voiceEnd', {enumerable: false, get: said});
  };
  const say = (id, kicker, lines, at, {side = null, beside = null} = {}) => {
    // (the label retyped on several lines, Shift+Enter in its text box: the user, 2026-11-10, "add a way to add a new line using shift+enter to the title": its lines are kept as typed,
    // `kickerLines`; typed on one line, or not retyped, it is split in two by itself: components/remotion/CutParts.jsx `labelLines`)
    const own = words[id] ? linesOfText(words[id]) : lines, typed = words[`${id}:kicker`] ? linesOfText(words[`${id}:kicker`]) : null, label = typed ? typed.join(' ') : kicker;
    const c = {id, kicker: label, kickerLines: typed && typed.length > 1 ? typed : null, lines: own.length ? own : lines, at, written: 0, until: null, down: null, side, beside, original: {kicker, lines}};
    // (`key`: the sentence's KEY WORDS as retyped, '<id>:key', null: not retyped. A film that has a key-words telling gives each sentence its own after this (`c.key`,
    // `c.original.key`); they are drawn in place of the label and the white words when the cut says `look.keywords`: components/remotion/CutParts.jsx `KeyWords`; the user, 2026-11-27)
    c.key = words[`${id}:key`] ? linesOfText(words[`${id}:key`]) : null;
    c.white = at + (!label ? 0 : tight ? tight.lead : beside ? BESIDE.in + BESIDE.lead : slide ? SLIDE.in + SLIDE.lead : WORDS.lead); // (the label alone first, then the white words; `tight`: no label to wait for)
    if (narration) { const says = narrated(id); if (says) c.voice = says; }
    c.written = c.white + (fitted(c) ? FIT.lead : writeTime(c.lines)); // (a line the narrator says: its action starts with his words, `FIT`; else once the white words are written)
    if (voice || fits) voiced(c);
    captions.push(c);
    return c;
  };
  const sceneIn = (id, kicker, lines, out, gap = INTRO.gap, opts = {}) => {
    const c = say(id, kicker, lines, out + M * gap, opts);
    c.dark = out + M; c.down = c.written + INTRO.hold;
    scenes.push({id, out, dark: c.dark, down: c.down, side: !!c.side});
    return c;
  };
  const after = c => (c.down != null ? c.down + M : c.written) + 0.12;
  const mark = (from, to, targets, pad = 9, within = null) => marks.push({from, to, targets, pad, within});
  const named = (key, original) => { const value = words[key] ? linesOfText(words[key]).join(' ') || original : original; ui[key] = {value, original}; return value; };

  // the title (retyped: as long as its words need)
  const lines = words.title ? titleLines(words.title) : told.lines, count = lines.join(' ').split(' ').filter(Boolean).length; // (retyped: it sets itself, `titleLines`)
  const title = {lines: lines.length ? lines : told.lines, original: told.lines, mark: told.mark ?? null};
  B.title = 0; B.mark = Math.max(1.5, (count - 1) * TITLE.each + TITLE.fade + 0.2); B.titleOut = Math.max(3.0, B.mark + 1.5);
  if (slide) { B.mark = writeTime(title.lines) + 0.3; B.titleOut = writeTime(title.lines) + Math.max(1.6, 0.25 * count); } // (written at the words' pace, read, then it fades)
  const voiceTitle = narrated('title');
  const titleSeconds = voice ? cutVoiceSeconds(voice, 'title', voiceTitle ?? title.lines) : null; // (how long the voice takes to say the title's line)
  if (voice) B.titleOut = Math.max(B.titleOut, TITLE_AT + titleSeconds + 0.2); // (a voice: the title stays until it is said)
  // IN A NARRATOR'S FILM THE TITLE IS WRITTEN AS HE TALKS (the user, 2026-11-19: "also the title should be slowed down, word by word following narator"; written, NOT played): its words
  // come one after the other over the whole of his line, each when its share of the title's letters has been said (`titleSaid`: {from, seconds}; components/remotion/CutParts.jsx
  // TypedTitle), not at the pen's pace; its yellow line, when it has one, is drawn once the last word is there. A cut that keeps its voice its own way says the line's length:
  // `st.titleSeconds` (Increased Efficiency's)
  if (narration && titleSeconds != null) B.mark = Math.max(B.mark, TITLE_AT + titleSeconds);
  // (the second of each of the title's words as it was MEASURED in his audio, from his first word: `titleSaid.starts`; the title's words then come exactly as he says them,
  // when the title on the screen has as many words as his line; none: by the letters, as before. 2026-12-02)
  const titleStarts = voice ? cutVoiceWords(voice, 'title', voiceTitle ?? title.lines)?.map(p => p[0]) ?? null : null;

  // ---- the titles ADDED to the cut, said after the sentence they follow ----
  const extra = addedOf(words), told2 = new Map();
  const goneOf = (c, gone) => gone ?? (tight ? tight.out : slide ? (c.beside ? BESIDE.out : SLIDE.out) : WORDS.out);
  const tellOne = (a, at, c) => {
    const place = {side: c.side ?? null, beside: c.beside ? {x: c.beside.x, y: c.beside.y, moveAt: null} : null}; // (where the sentence it follows was, with no move of its own)
    let x;
    if (st.tell) x = st.tell(a, at, place);
    else { x = say(a.id, a.kicker, a.lines, at, place); x.until = x.written + READ(x.lines); }
    x.original = {kicker: '', lines: []}; // (nothing to go back to: emptied, it is gone)
    told2.set(a.id, x);
    return x;
  };
  const moved = (x, d) => { const until = x.until; x.at += d; x.white += d; x.written += d; if (x.down != null) x.down += d; x.until = until + d; }; // (said again later: the sentence it follows was made longer)
  function next(c, gone, rest = false) {
    let at = c.until + goneOf(c, gone);
    for (const a of extra) {
      if (a.after !== c.id || a.id === c.id) continue;
      const x = told2.get(a.id);
      if (!x) tellOne(a, at, c);
      else if (Math.abs(x.at - at) > 1e-6) moved(x, at - x.at);
      at = next(told2.get(a.id), gone);
    }
    if (rest) for (const a of extra) if (!told2.has(a.id)) at = next(tellOne(a, at, c), gone); // (the ones that follow no sentence of this film: after the last one)
    return at;
  }
  // when the words after `c` start to go: its own, or those of the last title added after it (a scene that goes WITH a sentence's words waits for the titles put after it)
  function until(c, gone) {
    next(c, gone);
    let x = c;
    for (;;) { const kids = extra.filter(a => a.after === x.id && a.id !== x.id && told2.has(a.id)); if (!kids.length) return x.until; x = told2.get(kids.at(-1).id); }
  }
  // A sentence or the title sliding at `t` ({x: px from its place, op}): in from the left from `at`, out to the right from `until`
  const slid = (t, at, until) => {
    const pin = clamp((t - at) / SLIDE.in), pout = until == null ? 0 : clamp((t - until) / (tight?.out ?? SLIDE.out));
    if (smooth) return {x: -SMOOTH.dist * (1 - SETTLE(pin)) + SMOOTH.dist * DEPART(pout), op: GENTLE(pin) * (1 - GENTLE(pout))}; // (a narrator's film: a short glide, a soft stop, the fade over the whole move)
    return {x: -SLIDE.dist * (1 - SLIDE_IN(pin)) + SLIDE.dist * SLIDE_OUT(pout), op: clamp(pin / 0.6) * (1 - clamp((pout - 0.35) / 0.65))};
  };
  const tail = tight?.out ?? (slide ? SLIDE.out : WORDS.out); // (how long words take to go)

  // ---- the two clocks of a film whose action is fitted to its narrator (`FIT`): the plan's seconds <-> the film's real seconds. Each sentence he says is a stretch [written, done] of the
  // plan played `rate` times its speed (its length over the room his line gives it, `fitOf`); everything else at its own speed. Any other film: the two are the same. Made once the plan is finished
  // (`finish`); asked before, it is made from the sentences as they are then ----
  let finished = false, clocks = null;
  const clocksNow = () => {
    const P = [0], R = [0];
    const to = (p, rate) => { const dp = p - P.at(-1); if (dp > 1e-9) { R.push(R.at(-1) + dp / rate); P.push(p); } };
    if (fits) for (const c of [...captions].sort((a, b) => a.written - b.written)) {
      const f = fitOf(c);
      if (!f) continue;
      const a = Math.max(f.from, P.at(-1));
      if (!(f.to > a + 1e-6)) continue;
      to(a, 1);
      to(f.to, f.rate);
    }
    const walk = (X, Y, x) => { // (piecewise straight; past the last sentence: at its own speed)
      if (!(x > 0)) return x;
      let i = 1;
      while (i < X.length && X[i] < x) i++;
      if (i >= X.length) return Y.at(-1) + (x - X.at(-1));
      return Y[i - 1] + ((x - X[i - 1]) / (X[i] - X[i - 1])) * (Y[i] - Y[i - 1]);
    };
    return {P, R, real: t => walk(P, R, t), plan: T => walk(R, P, T)};
  };
  const clocksOf = () => (finished ? (clocks ??= clocksNow()) : clocksNow());
  const realAt = t => (fits ? clocksOf().real(t) : t), planAt = T => (fits ? clocksOf().plan(T) : T), since = (t, from) => realAt(t) - realAt(from);

  const finish = () => {
    finished = true; clocks = null;
    for (const c of captions) if (c.closing && words[c.id]) c.lines = titleLines(words[c.id]); // (a closing title that was retyped sets itself as the opening one does: the same letters, so its timing is the same)
    if (told2.size) captions.sort((a, b) => a.at - b.at); // (added titles were said as the cut chained its sentences: the sentences in the order they play; a stable sort)
    // How much the art is seen and how far from its place it is, at `t` ({op, x, y}): at a new scene the art there is goes in M, then there is none (the words alone, in the middle), then the new art
    // comes in in M as the words are pulled down, from `INTRO.pull` px above its place (the same curve as the words); beside the words (`side`), from that far at its left as they glide to the right
    const artAt = t => {
      for (const s of scenes) {
        if (t < s.out) break;
        if (t < s.down) return {op: 1 - prog(t, s.out, M), x: 0, y: 0};
        if (t < s.down + M) { const p = prog(t, s.down, M), off = -INTRO.pull * (1 - p); return {op: p, x: s.side ? off : 0, y: s.side ? 0 : off}; }
      }
      return {op: 1, x: 0, y: 0};
    };
    // How far words beside the art are on their way from the middle of the picture to their place (0 to 1): a new scene's glide there from `down` in M; the others are there
    const slideAt = (c, t) => (!c?.side ? 0 : c.down == null ? 1 : prog(t, c.down, M));
    // How much the band's shade is seen: none while the words are beside tall art (it would darken its bottom); it goes and comes back while the art is gone, at a new scene
    // It has a straight edge since 2026-11-10 (the user: "the faded color behind title shouldn't be faded, should be a solid", "solid edges I mean"; the background's own dark blue, not a color
    // of its own: `.rc-band-shade`), so it would trim what a fade let through: none under the opening title
    // (`bar`: it comes in as the title goes), and at a new scene it goes and comes back with the art, the words being alone in the middle of the picture
    const shadeAt = t => {
      const first = scenes[0];
      if (first && first.out <= B.titleOut + M && t < first.down) return 0; // (a film that opens on a new scene's words: no bar until its art comes in)
      const bar = prog(t, B.titleOut, M);
      let i = -1;
      scenes.forEach((s, j) => { if (s.out <= t) i = j; });
      if (i < 0) return bar;
      const s = scenes[i], was = i > 0 && scenes[i - 1].side;
      if (s.side) return was ? 0 : bar * (1 - prog(t, s.out, M));
      return was && t < s.down ? 0 : bar * artAt(t).op;
    };
    // How far a sentence's words are over their place in the band, at `t`: a new scene's are centered on the picture's middle until `down`, then pulled down in M (words beside the art: none)
    const bandLift = (c, t) => {
      if (!c || c.down == null || c.side) return 0;
      const h = c.lines.length * BAND.line;
      return (CUT_H - BAND.bottom - h - (BAND.mid - h / 2)) * (1 - prog(t, c.down, M));
    };
    // the words on at `t` (one at a time: the next starts after the last has gone; each with its label at its left)
    const captionAt = t => captions.find(c => t >= c.at && t < c.until + tail) ?? null;
    // all the words on at `t` (sliding words: two while one goes to the right as the next comes in from the left)
    const captionsAt = t => captions.filter(c => t >= c.at && t < c.until + tail);
    // where sliding words are at `t` ({x, op})
    const slideOf = (c, t) => slid(t, c.at, c.until);
    // where words beside the art are at `t` ({op, y: px under their place, go: 0 to 1 from the middle of the picture to their place}): up into their place, then up out of it
    const besideOf = (c, t) => {
      const go = c.beside?.moveAt == null ? 1 : prog(t, c.beside.moveAt, M);
      if (smooth) { // (a narrator's film: up into its place with a soft stop, up out of it from rest, the fade over the whole move)
        const a = clamp((t - c.at) / BESIDE.in), b = c.until == null ? 0 : clamp((t - c.until) / (tight?.out ?? BESIDE.out));
        return {op: GENTLE(a) * (1 - GENTLE(b)), y: SMOOTH.rise * (1 - SETTLE(a)) - SMOOTH.rise * DEPART(b), go};
      }
      const pin = prog(t, c.at, BESIDE.in, OUT), pout = c.until == null ? 0 : prog(t, c.until, BESIDE.out);
      return {op: pin * (1 - pout), y: BESIDE.rise * (1 - pin) - BESIDE.rise * pout, go};
    };
    // the outlines on at `t`
    const marksAt = t => marks.filter(m => t >= m.from && t < m.to + 0.3).map(m => ({...m, op: prog(t, m.from, 0.38, OUT) * (1 - prog(t, m.to, 0.3, OUT)), pop: mix(1.06, 1, prog(t, m.from, 0.38, OUT))}));
    // the title: in, pushing in, its yellow line drawn, then out (growing a little); sliding: in from the left, pushing in, out to the right (`x`)
    const titleAt = t => {
      if (slide && smooth) return {op: 1 - prog(t, B.titleOut, WORDS.out, GENTLE), x: 0, y: -SMOOTH.rise * prog(t, B.titleOut, WORDS.out, DEPART), scale: 1, mark: prog(t, B.mark, 0.5)}; // (a narrator's film: it goes up a little as it fades, from rest)
      if (slide) return {op: 1 - prog(t, B.titleOut, WORDS.out, OUT), x: 0, scale: 1, mark: prog(t, B.mark, 0.5)}; // (written where it stands, no move)
      return {op: 1 - prog(t, B.titleOut, M), x: 0, scale: 1 + TITLE.push * prog(t, 0, B.titleOut, x => x) + 0.04 * prog(t, B.titleOut, M), mark: prog(t, B.mark, 0.5)};
    };
    // the sentence a second is in (from a little before its words come; -1 before the first): a comment's pin shows only in its scene
    const sceneAt = t => { let at = -1; captions.forEach((c, i) => { if (c.at - 0.8 <= t) at = i; }); return at; };
    // the text a key is (the editor's first words): its lines and what the cut says without it
    const textOf = key => {
      if (key === 'title') return {lines: title.lines, original: title.original};
      if (key.endsWith(':voice')) { // (what the narrator says for a line, and what the script says without a retype)
        if (!narration) return null;
        const id = key.slice(0, -6), says = id === 'title' ? voiceTitle : captions.find(x => x.id === id)?.voice;
        return {lines: says ? [says] : [], original: narration[id] ? [narration[id]] : [], voice: true};
      }
      if (key.endsWith(':key')) { const c = captions.find(x => x.id === key.slice(0, -4)); return c?.key ? {lines: c.key, original: c.original.key ?? []} : null; } // (a sentence's key words)
      if (ui[key]) return {lines: [ui[key].value], original: [ui[key].original], ui: true};
      const kick = key.endsWith(':kicker'), c = captions.find(x => x.id === (kick ? key.slice(0, -7) : key)); // (a title added on the All videos page has a colon in its id: 'add:<k>')
      if (!c) return null;
      return kick ? {lines: c.kickerLines ?? [c.kicker], original: [c.original.kicker]} : {lines: c.lines, original: c.original.lines};
    };
    // WHAT THE NARRATOR SAYS FOR A SENTENCE, AS ITS WHITE WORDS (a narrator's film; `SAID`): null (it has no line of the narrator's: its title is written), or {text, seconds (the voice's),
    // lines: [{from (seconds from `c.white`: when the voice gets to its first word), words: [{w, s (seconds from `c.white`)}]}]}
    const saidBy = new WeakMap();
    const pauseOf = w => (/[.!?]["”’)]?$/.test(w) ? SAID.stop : /[,;:]$/.test(w) ? SAID.comma : 0);
    const saidOf = c => {
      if (!c?.voice) return null;
      let v = saidBy.get(c);
      if (v && v.text === c.voice) return v;
      // (a "[pause]" in the line, lib/remotion/efficiencyVoice.mjs: it is not one of the words on the screen, and the words after it turn white that many seconds later: its own
      // seconds, where the audio has it when that was measured: `voiceClock`; it was `SAID.rest` letters whatever its length, until a pause of 3 s for a lesson heard in it)
      const seconds = Math.max(0.3, st.voiceSeconds ? st.voiceSeconds(c) : cutVoiceSeconds(voice, c.id, c.voice));
      const said = voiceClock(c.voice, seconds, {comma: SAID.comma, stop: SAID.stop, measured: cutVoiceMeasured(voice, c.id, c.voice)}).items.filter(x => x.w); // (each word where it is heard, when the line's words were measured: lib/remotion/cutVoiceAlign.mjs)
      const texts = linesOfWords(said.map(x => x.w).join(' '), SAID.max);
      let at = 0;
      const lines = texts.map(line => { const words = line.split(' ').map(w => ({w, s: said[at++]?.from ?? seconds})); return {from: words[0].s, words}; });
      v = {text: c.voice, seconds, lines};
      saidBy.set(c, v);
      return v;
    };
    return {artAt, bandLift, slideAt, shadeAt, captionAt, captionsAt, slideOf, besideOf, marksAt, titleAt, sceneAt, textOf, slide, realAt, planAt, since, fitOf, ...(voice ? {voiceKey: voice} : null), ...(narration ? {voiceTitle, narrated: true, smooth: true, fitted: true, saidOf, titleSaid: (st.titleSeconds ?? titleSeconds) != null ? {from: TITLE_AT, seconds: st.titleSeconds ?? titleSeconds, starts: titleStarts} : null} : null)};
  };
  const st = {B, captions, scenes, marks, ui, title, say, sceneIn, after, mark, named, finish, next, last: (c, gone) => next(c, gone, true), until, tell: null, voiceSeconds: null, titleSeconds: null, voiceTitle, realAt, planAt, since};
  return st;
}

// ---- the cursor of a cut that has one (Improved Quality's, lib/remotion/qualityCut.mjs, where this was written; Live Oversight's, lib/remotion/oversightCut.mjs) ----
// The demos' yellow hand by the storyboard videos' rules. It does what is done (a click, a drag, a swipe) and can point at what is outlined (its fingertip at the outline's bottom right corner).
// Words first: a cut sets it off once they are written; it glides at the one speed (CURSOR.go) and stays on a screen from one thing to the next; it comes in from the left of the words and fades
// out after the last thing of a run, before the screen changes or a clip plays (`leave`). What it does starts at its click.
// -> {hand: the stops [{kind, t (the click; the arrival of a point; the start of a swipe or a drag), until, target, anchor (where in the target a click lands), pad, within (an outline's), run}],
//   click(from, target, anchor) -> when it clicks (it sets off at `from`, is there CURSOR.go later, clicks CURSOR.lead after), point(from, target, pad, within) -> when it is there,
//   swipe(from, dur, target), drag(from, dur, target) -> when it starts, leave(): the run ends,
//   finish() -> cursorAt(t): {op, from, to (a stop's spot {kind, target, anchor, pad, within, q}, or {entry: true}: the left of the words), p (how far, Easy Ease), press (0 to 1),
//     ripple: {spot, p} (a click's yellow ring)} or null; the picture says where a spot is (components/remotion/CutParts.jsx Cursor measures it each frame)}
export function cursorPlan() {
  const hand = [];
  let run = 0;
  const stop = (kind, t, target, extra) => { hand.push({kind, t, target, run, ...extra}); return t; };
  // (`go`: this move's own length; none: the one speed. A SHORT HOP inside one small thing, from a day of a calendar to the next, from one line of a menu to the one under
  // it, takes less: at the one speed a 30 px hop looked held back, and three of them did not fit a sentence. Auditing Effectively's calendar and Group by menu, 2026-12-04)
  const click = (from, target, anchor = null, go = CURSOR.go) => stop('click', from + go + CURSOR.lead, target, {anchor, go});
  const point = (from, target, pad = 7, within = null) => stop('point', from + CURSOR.go, target, {pad, within});
  // ON a thing without pressing it (the user, 2026-12-03, of Workflow Automation's planning page: "show scheduling by hovering over the different times of one mission"): the
  // fingertip where a click's would be, no press, no ring. It arrives at the second it returns; stops at least `CURSOR.go` apart glide from one to the next
  const hover = (from, target, anchor = null, go = CURSOR.go) => stop('hover', from + go, target, {anchor, go});
  // up a screen as it scrolls, FROM ITS CENTER (the user, 2026-11-20, a comment on Automated Coaching's film, where the cursor pressed a lesson's down arrow to go to the next one:
  // "don't press to swipe up on all of them, always swipe up from center on all of the videos even reactive training etc.."; it was near the list's right edge). `target`: what
  // is swiped, something that does not move (a phone's screen, a window): the cursor is on its middle, from a little under it to a little over it (components/remotion/CutParts.jsx `spotAt`)
  const swipe = (from, dur, target) => { const at = from + CURSOR.go; stop('swipe', at, target, {until: at + dur}); return at; };
  const drag = (from, dur, target) => { const at = from + CURSOR.go; stop('drag', at, target, {until: at + dur}); return at; };  // holding what it carries
  const leave = () => { run++; };
  const finish = () => {
    const arriveOf = s => (s.kind === 'click' ? s.t - CURSOR.lead : s.t), goOf = s => s.go ?? CURSOR.go;
    const doneOf = s => s.until ?? s.t;
    const runs = [];
    for (const s of hand) (runs[s.run] ??= {stops: []}).stops.push(s);
    for (const r of runs) if (r) { r.from = arriveOf(r.stops[0]) - goOf(r.stops[0]); r.gone = doneOf(r.stops.at(-1)) + CURSOR.hold; r.to = r.gone + CURSOR.fade; }
    const spotOf = (s, q = 0) => ({kind: s.kind, target: s.target, anchor: s.anchor ?? null, pad: s.pad ?? null, within: s.within ?? null, q});
    return Object.assign(function cursorAt(t) {
      const r = runs.find(x => x && t >= x.from && t < x.to);
      if (!r) return null;
      let i = 0;
      while (i + 1 < r.stops.length && t >= arriveOf(r.stops[i + 1]) - goOf(r.stops[i + 1])) i++;
      const s = r.stops[i], prev = r.stops[i - 1], holds = s.kind === 'swipe' || s.kind === 'drag';
      const press = holds ? prog(t, s.t - 0.08, 0.14, OUT) * (1 - prog(t, s.until, 0.14, OUT)) : s.kind === 'click' ? clamp(1 - Math.abs(t - s.t + 0.02) / 0.14) : 0;
      const clicked = r.stops.find(x => x.kind === 'click' && t >= x.t && t < x.t + CURSOR.ripple);
      return {
        op: prog(t, r.from, 0.3, OUT) * (1 - prog(t, r.gone, CURSOR.fade, OUT)),
        from: prev ? spotOf(prev, 1) : {entry: true, at: arriveOf(s)}, to: spotOf(s, s.kind === 'swipe' ? prog(t, s.t, s.until - s.t) : 0), p: prog(t, arriveOf(s) - goOf(s), goOf(s)), press,
        ripple: clicked ? {spot: spotOf(clicked), p: (t - clicked.t) / CURSOR.ripple} : null,
      };
    }, {stops: hand}); // (`cursorAt.stops`: the stops themselves; the board All storyboards has a slide for each, the cursor on it: scripts/capture-cuts.mjs)
  };
  return {hand, click, point, hover, swipe, drag, leave, finish};
}

// A cut made from its words and how it is laid out (`opts.layout`: a variation's, lib/remotion/cuts.mjs), the same object for the same ones (a few are kept): `build(words, opts)` -> the cut
export function cutMaker(build) {
  const made = new Map(), NONE = Object.freeze({});
  return (words = NONE, opts = {}) => {
    const layout = opts?.layout ?? null, key = JSON.stringify([layout, ...Object.keys(words ?? {}).sort().map(k => [k, words[k]])]);
    let cut = made.get(key);
    if (!cut) {
      cut = build(words ?? NONE, {layout});
      made.set(key, cut);
      if (made.size > 12) made.delete(made.keys().next().value);
    }
    return cut;
  };
}
