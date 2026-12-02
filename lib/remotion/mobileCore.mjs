// THE MOBILE VARIATION OF EVERY REMOTION FILM: A VERTICAL VIDEO, 9:16 (the user, 2026-11-23, on the All videos page: "make a mobile variation (vertical videos instead of horizontal)
// for all the videos ... operations and training. make sure it looks good, keep same style as horizontal video"; written, NOT run, looked at or played).
// The film is NOT made again: it is the very film the board plays (the narrator's: the same plan, words, voice and seconds), drawn 1600 x 900 as always, and SEEN THROUGH A WINDOW of a
// vertical picture by a camera that frames what is on the screen. What the picture is made of (components/remotion/CutParts.jsx `MobileFrame`, `.rc-m-*`):
//   - the picture: `w` x `h` (900 x 1600), drawn 1080 x 1920; the films' own dark background
//   - THE WINDOW (`view`): the art is seen in it, as big as it is on the horizontal video at `c` = 1 (a px of the film is then a px of the 1920 wide video), the whole width of the picture
//   - THE WORDS UNDER IT, as the horizontal film has them under its art: the blue label over a short line over the white words, all centered, in bigger letters (`words`, `label`);
//     nothing in the picture's bottom sixth nor in its top fourteenth (a phone's own buttons and captions are there)
//   - the opening and the closing titles in the middle of the picture, on shorter lines (`title`)
// THE CAMERA (`viewOf`): each picture, what is on the screen is measured (the films' named pieces, `data-cut-part`, as much as each is seen) and framed:
//   - all of it, as big as the window allows, between `min` and `max` (a phone fills the window; a tablet or a mission with its cards is seen whole)
//   - something too wide to be read whole (a dashboard edge to edge: wider than `wide.to`) is as TALL as the window and the camera looks at the part the film is about: what is
//     outlined, what the cursor goes to (`focus`); it moves only as far as it has to (what it is about is kept in the middle `keep` of the window) and stays there when nothing is
//     pointed at; with nothing to go by it starts at the page's left (a table's names), or at the middle of something the film itself has zoomed in on
// It follows softly (`smooth` s, a camera operator's lag: `damp`): what was framed the picture before is remembered while the film plays on. A picture asked for by itself (a seek,
// a slide of the board All storyboards) is framed at once; a render must draw its pictures in order for the same soft moves (`--concurrency=1`, lib/remotion/cuts.mjs `mobileRender`).
// Pure: no React, no Remotion, no DOM.
import {CUT_H, CUT_W, clamp, mix} from './cutCore.mjs';

export const MOBILE = {
  w: 900, h: 1600, video: {width: 1080, height: 1920},
  // (THE WORDS LOWER, THE HEIGHT USED: the user, 2026-11-23, with a picture of the first version, the art in the upper half, the words at two thirds, the bottom fifth empty: "move the
  // title down more and use the vertical space better". The window was y 120 to 1110, the words at 1150 in 44 px letters, a phone at most 1.3 times the horizontal's size)
  view: {x: 0, y: 80, w: 900, h: 1170},
  pad: {x: 22, y: 24},            // the room kept between what is framed whole and the window's edges (the picture's px)
  min: 0.62, max: 1.6,            // how big the art is seen (0.62: three phones side by side, 1260 px, are still seen whole; 1.6: a phone of 345 x 688 is 1100 px tall, a page 744 px tall fills the window)
  wide: {from: 1400, to: 1560},   // (the film's px) up to `from` wide it is framed whole; from `to` on (a page edge to edge is 1600) it is as tall as the window and the camera pans
  keep: 0.56,                     // what the film is about is kept in this share of the window's width, in its middle
  band: 744,                      // where the band of the words starts on the horizontal picture: what is under it there is not seen here either
  tall: 1140,                     // ... but a dashboard made for the mobile picture (components/remotion/CompactBoard.jsx) is taller than the film's picture: the film's layer is then seen down to here
  // THE MOBILE STAGE (the user, 2026-11-23, of the vertical films: "when you go to a different scene, it's like you zoom in on something, then you zoom out, then you move left ...
  // I don't want that ... a view that doesn't zoom in and zoom out whatsoever ... use the vertical space instead of just using the horizontal one, so that if a mission is on the right
  // in the desktop version, move it down"): a film that lays its scenes out FOR the vertical picture puts them in this box of its own space (its px: as wide as the mobile picture,
  // taller than the film's own 900) and says so (`data-cut-frame`, components/remotion/CutParts.jsx `MobileBox`). The camera then looks at that box and nothing else: it never moves,
  // whatever comes and goes in it. A film that does not is still followed by the camera (what is on the screen, measured)
  frame: {x: 370, y: 6, w: 860, h: 1100},
  smooth: {pan: 0.5, zoom: 0.6},  // the camera's lag, seconds
  seek: 0.3,                      // two pictures further apart than this (or backwards) are not one move: framed at once
  band_y: 1296,                   // the words: the label's top (two lines of words end at y 1500)
  label: {max: 26},               // a label longer than this is on two lines
  words: {size: 50, line: 65, max: 24}, // the white words: their size, a line's height, a line's letters (a title that is written, not said: the narrator's lines are the film's, 26 letters)
  title: {y: 780, max: 20, run: 320},     // the titles: their middle, a line's letters, the travelling yellow line's length
  slide: 0.6,                     // the words slide in and out this share of the horizontal film's way
};
// A portrait picture is the mobile film (the composition's own size says so: nothing else is passed down)
export const isMobile = ({width, height}) => height > width;

// Words on lines of at most `max` letters, as equal as they can be (the least sum of the lines' lengths squared); the words are kept as they are; a word longer than `max` is a line by itself
export function wrapEven(text, max) {
  const all = String(text ?? '').split(/\s+/).filter(Boolean), W = all.length;
  if (!W) return [];
  const span = (i, j) => all.slice(i, j).join(' '), memo = new Map();
  const split = (i, k) => {
    const key = i * 64 + k;
    if (memo.has(key)) return memo.get(key);
    let out = {cost: Infinity, lines: [span(i, W)]};
    if (k <= 1) out = {cost: span(i, W).length ** 2, lines: [span(i, W)]};
    else for (let j = i + 1; j <= W - (k - 1); j++) { const rest = split(j, k - 1), cost = span(i, j).length ** 2 + rest.cost; if (cost < out.cost) out = {cost, lines: [span(i, j), ...rest.lines]}; }
    memo.set(key, out);
    return out;
  };
  for (let n = Math.min(W, Math.max(1, Math.ceil(span(0, W).length / max))); ; n++) {
    const lines = split(0, n).lines;
    if (n >= W || lines.every(l => l.length <= max || !l.includes(' '))) return lines;
  }
}

// ---- boxes: {x0, y0, x1, y1}, the film's px ----
export const union = (a, b) => (!a ? b : !b ? a : {x0: Math.min(a.x0, b.x0), y0: Math.min(a.y0, b.y0), x1: Math.max(a.x1, b.x1), y1: Math.max(a.y1, b.y1)});
export const mixBox = (a, b, p) => ({x0: mix(a.x0, b.x0, p), y0: mix(a.y0, b.y0, p), x1: mix(a.x1, b.x1, p), y1: mix(a.y1, b.y1, p)});
// a box cut to the film's picture, down to `limit` (the band's edge while the band is there); null: nothing of it is in the picture
export function inPicture(b, limit = CUT_H) {
  const c = {x0: Math.max(0, b.x0), y0: Math.max(0, b.y0), x1: Math.min(CUT_W, b.x1), y1: Math.min(limit, b.y1)};
  return c.x1 - c.x0 < 1 || c.y1 - c.y0 < 1 ? null : c;
}
// What is on the screen, from its pieces [{x0, y0, x1, y1, w: how much it is seen, 0 to 1}] -> {box, seen: the most any piece is seen} or null. A piece that is coming or going
// counts for as much as it is seen (against the one seen most), so the frame makes room for it as it comes instead of jumping
export function contentOf(pieces) {
  const top = pieces.reduce((m, p) => Math.max(m, p.w), 0);
  if (!(top > 0.02)) return null;
  let box = null;
  for (const p of pieces) if (p.w / top >= 0.999) box = union(box, p);
  for (const p of pieces) { const w = p.w / top; if (w > 0 && w < 0.999) box = box ? mixBox(box, union(box, p), w) : p; }
  return box ? {box: {x0: box.x0, y0: box.y0, x1: box.x1, y1: box.y1}, seen: top} : null;
}

const smoothstep = p => { const x = clamp(p); return x * x * (3 - 2 * x); };
// along one axis: the middle of what is seen (`lo` to `hi`: where it can be), given what the film is about (`f0` to `f1`, or none) and where the camera is (`stay`, or none)
function aim(lo, hi, seen, f0, f1, stay, rest) {
  if (!(hi > lo)) return (lo + hi) / 2;
  if (f0 != null) {
    const half = (seen * MOBILE.keep) / 2, a = f1 - half, b = f0 + half; // (the camera's middle can be from `a` to `b` with what it is about inside the kept share)
    return clamp(a > b ? (f0 + f1) / 2 : stay == null ? (f0 + f1) / 2 : clamp(stay, a, b), lo, hi);
  }
  return clamp(stay ?? rest, lo, hi);
}
// THE CAMERA for what is on the screen -> {c: how big the film is seen, x, y: the film's point in the middle of the window}.
//   content  {x0, y0, x1, y1}: all that is seen (the film's px)
//   focus    what the film is about now (what is outlined, what the cursor goes to), or null
//   stay     {x, y}: where the camera is (it moves only as far as it has to), or null: no camera yet
//   zoomed   the film itself has something bigger than its picture (a tablet zoomed in): with nothing to go by the camera looks at its middle, not at its left
//   limit    the picture's bottom (the band's edge while the band is there)
export function viewOf({content: C, focus = null, stay = null, zoomed = false, limit = CUT_H}) {
  const V = MOBILE.view, W = Math.max(1, C.x1 - C.x0), H = Math.max(1, C.y1 - C.y0);
  const whole = clamp(Math.min((V.w - 2 * MOBILE.pad.x) / W, (V.h - 2 * MOBILE.pad.y) / H), MOBILE.min, MOBILE.max); // all of it in the window
  const tall = clamp(V.h / H, MOBILE.min, MOBILE.max);                                                                 // as tall as the window
  const c = mix(whole, tall, smoothstep((W - MOBILE.wide.from) / (MOBILE.wide.to - MOBILE.wide.from)));
  const sw = V.w / c, sh = V.h / c; // what the window shows of the film
  // across: all of it seen -> its middle; else the part the film is about, never past its ends
  const x = W <= sw ? (C.x0 + C.x1) / 2 : aim(C.x0 + sw / 2, C.x1 - sw / 2, sw, focus?.x0, focus?.x1, stay?.x, zoomed ? (C.x0 + C.x1) / 2 : C.x0);
  const y = H <= sh ? (C.y0 + C.y1) / 2 : aim(C.y0 + sh / 2, C.y1 - sh / 2, sh, focus?.y0, focus?.y1, stay?.y, C.y0);
  // (the window can look past the film's own picture: a phone at the film's left edge is then in the window's MIDDLE, the films' dark round it. Nothing that was outside the film's
  // picture is seen for it: the film's layer is cut at its own edges, components/remotion/CutParts.jsx MobileFrame. `limit` is where that layer ends: the content was measured to it)
  return {c, x, y};
}
// The camera before anything is on the screen: the film's picture, whole width's middle
export const REST = {c: MOBILE.min, x: CUT_W / 2, y: MOBILE.band / 2};

// A value following its target softly (a critically damped spring: no overshoot, stable whatever the step) -> [value, speed]
export function damp(value, target, speed, time, dt) {
  if (!(dt > 0)) return [value, speed];
  const omega = 2 / Math.max(0.0001, time), x = omega * dt, exp = 1 / (1 + x + 0.48 * x * x + 0.235 * x * x * x);
  const change = value - target, temp = (speed + omega * change) * dt;
  return [target + (change + temp) * exp, (speed - omega * temp) * exp];
}
// The camera a step later: from `cam` {c, x, y, vc, vx, vy} towards `to` {c, x, y}, `dt` s on
export function follow(cam, to, dt) {
  const [x, vx] = damp(cam.x, to.x, cam.vx ?? 0, MOBILE.smooth.pan, dt), [y, vy] = damp(cam.y, to.y, cam.vy ?? 0, MOBILE.smooth.pan, dt), [c, vc] = damp(cam.c, to.c, cam.vc ?? 0, MOBILE.smooth.zoom, dt);
  return {x, y, c, vx, vy, vc};
}
// The film's layer in the window: its top left corner (the picture's px) and its scale
export const placeOf = cam => ({x: MOBILE.view.w / 2 - cam.x * cam.c, y: MOBILE.view.h / 2 - cam.y * cam.c, k: cam.c});
