// THE MOTION LOOK OF A REMOTION FILM (the user, 2026-12-01, of Training Innovation: "make me a variation ... where the video closely match the motion, the morphing the beauty of
// https://www.youtube.com/watch?v=M8tXsQ34f30 while keeping our elements but in a way we convey the message in a better way"). The reference is a product explainer (StoreTrack,
// by Zelios, 73 s), looked at frame by frame. What it does, and what this look takes from it:
//   - FLAT BACKDROPS, two of them, a pale one and the brand's blue, that FLIP between beats: the new color grows as a circle out of a point of the picture (an iris) and what was on
//     the old color is on the new one. Here: `tones` (a cut says them, [{at, tone: 'pale' | 'blue', x, y}]), `irisOf`; drawn by components/remotion/MotionLook.jsx `MotionBackdrop`
//   - GIANT ROUNDED OUTLINES drifting slowly behind everything, a little lighter than the backdrop (its logo's shapes). Here: an octagon, the product's avatars' frame, and a
//     rounded bar (`DECO`)
//   - KINETIC TYPE: a short sentence in the middle or beside the art, its words coming one by one, each rising to its place with a small spring; the part that matters BOLD in
//     the brand's color (on the pale) or bold white (on the blue). Here: a sentence's key words with `*` round the part that matters (`emLines`), the opening title's words lit
//     as the narrator says them, the titles in the middle typed the same way
//   - WHAT COMES IN COMES IN WITH A SPRING, a window TILTED IN SPACE settling flat, a phone rising; what goes shrinks a little as it fades (`enterOf`, `exitOf`)
// It is a LOOK, not another film: the plan, its seconds, its words and its voice are the narrator's film's (a layout named 'narrator-...'); a cut has it by saying
// `look.motion` {tones, enters, exits, em} (and `look.keywords`, `look.captions`: its sentences are key words, its voice has captions). components/remotion/CutParts.jsx
// `CutFrame` draws `MotionFrame` for such a cut; nothing else in a film knows about it but the entrances of its own layers.
// Pure: no React, no Remotion.
import {CUT_H, CUT_W, clamp, mix} from './cutCore.mjs';

export const MOTION = {
  iris: 0.8,    // a backdrop's flip: the new color's circle from nothing to the whole picture
  enter: 1.0,   // what comes in: its spring, to rest (it is most of the way after a third of it, while the film fades it in, then settles)
  exit: 0.4,    // what goes: as long as the films' change of screen (sectionCore `XF`)
  // the key words: the first one this long after the sentence starts, the next ones after each other; a word's fade, its rise (em), its spring's seconds
  word: {lead: 0.1, each: 0.075, fade: 0.2, rise: 0.75, spring: 0.75},
  // the opening title, there from the first frame: a word still to be said is this dim; said, it lights up and lifts (`lift` em, `grow` of its size) for `pop` s
  said: {dim: 0.34, pop: 0.5, lift: 0.09, grow: 0.05},
  // a title typed in the middle (the closing one, a line that introduces what follows): a word's spring and rise
  typed: {spring: 0.6, rise: 0.6, fade: 0.2},
  // a line of key words is cut in two past this many letters: beside the art, in the band's room
  beside: 20, wide: 46,
};
// the two backdrops and what is written on each (the stylesheet has the same: components/remotion/MotionLook.css)
export const TONES = {pale: {bg: '#eef2fb', fg: '#0f2740', em: '#1271b7'}, blue: {bg: '#1271b7', fg: '#ffffff', em: '#ffffff'}};

// ---- the curves ----
// a spring that goes about 10 % past its place, comes back and rests (small things: a word, a card)
export const spring = x => (x <= 0 ? 0 : x >= 1 ? 1 : 1 - Math.exp(-6.5 * x) * Math.cos(8.5 * x));
// a slower one, 5 % past, that takes its time to settle (big things: a page, a phone): two thirds of the way at a fifth of its time, there at four tenths, at rest at the end
// (the first one written was there at a quarter of its time: a page tilted in space was flat before the film had faded it in, seen on the frames)
export const soft = x => (x <= 0 ? 0 : x >= 1 ? 1 : 1 - Math.exp(-4.2 * x) * Math.cos(3.8 * x) * (1 - x * x * x));
// slow, fast, slow (the iris)
export const inOut = x => (x <= 0 ? 0 : x >= 1 ? 1 : x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);

// ---- the backdrops ----
// The flip that is on at `t`: {i, cur, prev, p (how far the new color has grown, 0 to 1), r (its circle's radius, px)}. The first tone is there from the start
export function irisOf(tones, t) {
  let i = 0;
  tones.forEach((k, j) => { if (t >= k.at) i = j; });
  const cur = tones[i], prev = tones[i - 1] ?? cur, x = cur.x ?? CUT_W / 2, y = cur.y ?? CUT_H / 2;
  const p = i ? inOut(clamp((t - cur.at) / (cur.dur ?? MOTION.iris))) : 1;
  return {i, cur, prev, x, y, p, r: (Math.hypot(Math.max(x, CUT_W - x), Math.max(y, CUT_H - y)) + 30) * p};
}
// the tone the picture is in at `t` (what is written straight on the backdrop takes its colors from it): the new one once its circle is over half the picture
export const toneAt = (tones, t) => { const k = irisOf(tones, t); return k.p > 0.45 ? k.cur.tone : k.prev.tone; };
// the giant outlines of a backdrop (stage px): an octagon {x, y, r, turn (degrees)} and a rounded bar {x, y, w, h, turn}; a backdrop takes the next set at each flip
export const DECO = [
  {o: {x: 1330, y: 180, r: 430, turn: 8}, b: {x: 60, y: 760, w: 760, h: 300, turn: -18}},
  {o: {x: 210, y: 770, r: 470, turn: 22}, b: {x: 1260, y: 90, w: 700, h: 280, turn: 24}},
  {o: {x: 1420, y: 800, r: 410, turn: 0}, b: {x: 150, y: 120, w: 720, h: 290, turn: -32}},
  {o: {x: 160, y: 120, r: 440, turn: 14}, b: {x: 1280, y: 820, w: 780, h: 300, turn: 14}},
];
export const octagon = (x, y, r, turn = 0) => Array.from({length: 8}, (_, i) => { const a = ((turn + 22.5 + i * 45) * Math.PI) / 180; return `${(x + r * Math.cos(a)).toFixed(1)},${(y + r * Math.sin(a)).toFixed(1)}`; }).join(' ');

// ---- what comes in, what goes ----
// The transform of a layer that came in at `at`, as `kind`: 'rise' (up into its place, growing a little), 'tilt' (a page tilted in space, settling flat), 'pop' (growing out of
// its middle). null once it rests (the layer is then as the film draws it: nothing is written on it), so what a film measures on the picture is only off while it comes in
export function enterOf(t, at, kind = 'rise', dur = MOTION.enter) {
  if (at == null) return null;
  const x = (t - at) / dur;
  if (x >= 1) return null;
  const s = kind === 'pop' ? spring(x) : soft(x), d = 1 - s;
  if (kind === 'tilt') return `perspective(2200px) translateY(${(d * 120).toFixed(2)}px) rotateX(${(d * 12).toFixed(3)}deg) rotateY(${(d * -20).toFixed(3)}deg) scale(${mix(0.82, 1, s).toFixed(4)})`;
  if (kind === 'pop') return `scale(${mix(0.8, 1, s).toFixed(4)})`;
  return `translateY(${(d * 110).toFixed(2)}px) rotate(${(d * -3).toFixed(3)}deg) scale(${mix(0.9, 1, s).toFixed(4)})`;
}
// ... of a layer that goes from `at` on: up a little, a little smaller, as it fades (the film fades it)
export function exitOf(t, at, dur = MOTION.exit) {
  if (at == null || t <= at) return null;
  const p = clamp((t - at) / dur);
  return `translateY(${(-20 * p).toFixed(2)}px) scale(${(1 - 0.05 * p).toFixed(4)})`;
}
// a layer's transform at `t`, from a cut's `look.motion` ({enters: {id: [at, kind]}, exits: {id: at}}): going, if it has started to go; else coming in; else none
export function layerMotion(motion, id, t) {
  if (!motion) return undefined;
  const e = motion.enters?.[id], x = motion.exits?.[id];
  return exitOf(t, x) ?? (e ? enterOf(t, e[0], e[1]) : null) ?? undefined;
}

// ---- the words ----
// A sentence's key words with the part that matters: `*` opens it and closes it ("Make It *Brief And Effective*"; it can run from a line to the next). -> a line: [{w, em}]
export function emLines(lines) {
  let em = false;
  return (lines ?? []).map(line => String(line).split(' ').filter(Boolean).map(tok => {
    let w = tok;
    if (w.startsWith('*')) { em = true; w = w.slice(1); }
    const on = em;
    if (w.includes('*')) { em = false; w = w.replace(/\*/g, ''); }
    return {w, em: on};
  }).filter(x => x.w)).filter(line => line.length);
}
// ... no line longer than `max` letters: a longer one is cut in two where its halves are nearest in length (as a label is)
export function fitLines(lines, max) {
  return lines.flatMap(line => {
    const len = ws => ws.map(x => x.w).join(' ').length;
    if (line.length < 2 || len(line) <= max) return [line];
    let best = 1, gap = Infinity;
    for (let i = 1; i < line.length; i++) { const d = Math.abs(len(line.slice(0, i)) - len(line.slice(i))); if (d < gap) { gap = d; best = i; } }
    return [line.slice(0, best), line.slice(best)];
  });
}
// a title's lines with its words that matter (`words`: as they are written, without their punctuation)
export const emBy = (lines, words = []) => { const set = new Set(words.map(w => w.toLowerCase())); return (lines ?? []).map(line => String(line).split(' ').filter(Boolean).map(w => ({w, em: set.has(w.replace(/[.,;:!?]+$/, '').toLowerCase())}))); };

// ---- THE CAMERA (the user, 2026-12-01, of the first version of this look, the film itself on new backdrops: "u changed the backgroudn I want this variation to be different
// totally like the video I sent"). The reference never stands still: it pushes INTO a pill until the pill is the backdrop, shows the product in a window that rises tilted,
// then pushes in until the page fills the picture, goes in on what is being used. Here the film's whole stage (its art, its outlines, its cursor: `.rc-stage`) is moved as one
// by `MotionFrame`, as the mobile film's camera moves it: every film measures itself against that stage, so nothing in a film is put off by it. The backdrop and the words are
// not in it. A pose: the stage is seen `z` times its size, its own (0, 0) at (x, y) of the picture, tilted `rx`, `ry` degrees in space about the middle of a page ----
export const WHOLE = {z: 1, x: 0, y: 0, rx: 0, ry: 0};
// the stage `z` times bigger, its point (ax, ay) staying where it is on the picture
export const about = (z, ax, ay) => ({z, x: ax * (1 - z), y: ay * (1 - z), rx: 0, ry: 0});
// AN EDGE-TO-EDGE PAGE AS A WINDOW (its 1600 x 744, with a bar over it: MotionLook.css `.rc-mo-window`): centered, the bar's room over it, the words' room under it; and
// where it comes from, under the picture, smaller, tilted
export const PAGE_H = 744;
export const WINDOW = {z: 0.8, x: 160, y: 100, rx: 0, ry: 0};
export const WINDOW_LOW = {z: 0.7, x: 240, y: 980, rx: 14, ry: -18};
const EASES = {inOut, line: x => clamp(x), spring: soft, in: x => { x = clamp(x); return x * x * x; }, out: x => 1 - Math.pow(1 - clamp(x), 3)};
// The camera at `t`, from its keys [{at, pose, dur, ease}] in the order of their `at`: each key takes the camera from where it IS when the key starts (never a jump, also
// when the key before had not finished) to its pose in `dur` s (0: at once); `ease`: 'inOut' (the default), 'line' (a slow steady push), 'spring', 'in', 'out'
export function camAt(keys, t) {
  let cur = {...WHOLE};
  for (let i = 0; i < keys.length; i++) {
    const k = keys[i];
    if (t < k.at) break;
    const end = Math.min(t, keys[i + 1]?.at ?? Infinity), p = k.dur > 0 ? (EASES[k.ease] ?? inOut)((end - k.at) / k.dur) : 1, to = {...WHOLE, ...k.pose};
    cur = {z: mix(cur.z, to.z, p), x: mix(cur.x, to.x, p), y: mix(cur.y, to.y, p), rx: mix(cur.rx, to.rx, p), ry: mix(cur.ry, to.ry, p)};
  }
  return cur;
}
// the stage's transform for a pose (after the scale that fits the stage to the video)
export const camTransform = c => `translate(${c.x.toFixed(2)}px, ${c.y.toFixed(2)}px) scale(${c.z.toFixed(5)})${Math.abs(c.rx) > 0.01 || Math.abs(c.ry) > 0.01 ? ` translate(${CUT_W / 2}px, ${PAGE_H / 2}px) perspective(2600px) rotateX(${c.rx.toFixed(3)}deg) rotateY(${c.ry.toFixed(3)}deg) translate(${-CUT_W / 2}px, ${-PAGE_H / 2}px)` : ''}`;
