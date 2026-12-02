'use client';
// THE MOBILE FILM OF A MISSION OPEN IN A PHONE WHOSE ANSWERS RAISE CARDS (Reactive Training's and Dynamic Testing's): the purple arrows, which go DOWN there, as one tree out
// of the phone's bottom (the user, 2026-11-23, of the vertical films: "if a mission ... is on the right in the desktop version ... move it down"; written, NOT looked at).
// Where everything stands, and why, is components/remotion/phoneStackMobile.mjs (`PHONE_STACK`). Nothing here animates by itself.
// SINCE THE SAME EVENING THE ARROWS COME OUT OF THE ANSWERS (the user: "also make sure arrow coming out of the answer not the phone", "in mobile version", "applies to any video
// has arrow coming out of answers in desktop"; written, NOT looked at or played): `AnswerArrow`, under `TreeArrow`, is what the two films draw now. `TreeArrow` (out of the
// phone's bottom) is kept as it was and is no film's any more.
import {useLayoutEffect, useRef} from 'react';
import {CUT_W} from '@/lib/remotion/cutCore.mjs';
import {PHONE_STACK, answerPath} from './phoneStackMobile.mjs';

const PURPLE = '#7b3cf0'; // (the arrows of the flows: components/sections/parts.jsx)

// ---- an arrow of the tree: from the middle of the phone's bottom edge (`from`) to `to` [x, y], its tip pointing DOWN. Straight when `to` is right under it; else down to the
// bar, along it, and down. Drawn out of the phone like a trim path (`p`: how far, 0 to 1), its head once it is there; `op`: how much it is seen. Its own svg, in the film's
// px (it is drawn past the film's own 900 px: the mobile stage is taller); on the board All storyboards it would be a piece of its own, as the other arrows are.
// It is OVER the phone's shadow (the phone is z 3, SectionParts.css `.rc-sp-device`, and its shadow falls 30 px under it, where the tree starts: under it the purple would be
// dimmed) and under the cards (z 9) and the people (z 12), which it never crosses ----
export function TreeArrow({to, p = 1, op = 1, from = [PHONE_STACK.mid, PHONE_STACK.from], bar = PHONE_STACK.bar, s = PHONE_STACK.arrow}) {
  if (!(p > 0.001) || !(op > 0.001)) return null;
  const [x1, y1] = from, [x2, y2] = to, r = n => Math.round(n * 100) / 100;
  const d = Math.abs(x1 - x2) < 1 ? `M${r(x1)} ${r(y1)}V${r(y2)}` : `M${r(x1)} ${r(y1)}V${r(bar)}H${r(x2)}V${r(y2)}`;
  return <svg data-cut-part="Arrow" viewBox="0 0 1600 900" fill="none" stroke={PURPLE} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"
    style={{position: 'absolute', left: 0, top: 0, zIndex: 4, width: 1600, height: 900, overflow: 'visible', opacity: op < 1 ? op : undefined}}>
    <path d={d} pathLength="1" strokeDasharray="1" strokeDashoffset={(1 - Math.min(1, p)).toFixed(4)} strokeWidth={3 * s}/>
    {p > 0.96 && <path d={`M${r(x2 - 10 * s)} ${r(y2 - 18 * s)}L${r(x2)} ${r(y2)}L${r(x2 + 10 * s)} ${r(y2 - 18 * s)}`} strokeWidth={4.5 * s} opacity={Math.min(1, (p - 0.96) / 0.04).toFixed(3)}/>}
  </svg>;
}

// ---- AN ARROW OUT OF AN ANSWER (the user, 2026-11-23: "also make sure arrow coming out of the answer not the phone", "in mobile version"; written, NOT looked at or played):
// it starts AT THE ANSWER THAT RAISED THE CARD, as the horizontal films' arrows do, leaves the phone through the side that answer is on, runs DOWN a lane beside the phone and
// ends with its head, pointing down, on the card under the phone (phoneStackMobile.mjs says the lanes, the sides and why: `PHONE_STACK.side`, `answerPath`).
//   answer   what it comes out of: a selector in the stage (a Fail, an option). ITS HEIGHT IS MEASURED ON THE PICTURE EACH TIME THIS IS DRAWN: the middle of that element's box
//   within   the window its page scrolls in (a selector): the height is kept inside it, 8 px from its edges, so an answer scrolled out of the window keeps its arrow from the
//            window's edge (the horizontal film's `hY`, `eY`)
//   side, lane, to   'right' | 'left'; the lane's x; where its head lands [x, y] (straight down when that is under the lane, else along `bar` and down)
//   p, op    drawn out of the answer like a trim path (how far, 0 to 1), its head once it is there; how much it is seen
//   level    the height to draw it at when the answer is not in the picture (none: it is not drawn)
// Two cards from one answer are two of these with the same answer and lane: they are one line down to the bar, where they part.
// NOTHING IS KEPT FROM ONE PICTURE TO THE NEXT: the line is set here, in a layout effect, from what is measured then (no state: the same second gives the same line however it
// is reached). Put it AFTER the phone in the art: the page's scroll is set by the phone's own effects (SectionParts `PanelScroll`), which then run before this one.
// Its own svg in the film's px, over the phone's shadow and under the cards and the people, as `TreeArrow` is ----
export function AnswerArrow({answer, within = null, side = 'right', lane, to, bar = PHONE_STACK.bar, p = 1, op = 1, level = null, s = PHONE_STACK.arrow}) {
  const me = useRef(null), on = p > 0.001 && op > 0.001;
  useLayoutEffect(() => {
    const svg = me.current, stage = svg?.closest('.rc-stage');
    if (!svg || !stage) return;
    const S = stage.getBoundingClientRect(), k = S.width / CUT_W || 1, yOf = v => (v - S.top) / k;
    const el = stage.querySelector(answer), win = within ? stage.querySelector(within) : null;
    let y = level;
    if (el) {
      const r = el.getBoundingClientRect();
      y = yOf((r.top + r.bottom) / 2);
      if (win) { const w = win.getBoundingClientRect(), lo = yOf(w.top) + 8, hi = yOf(w.bottom) - 8; if (hi > lo) y = Math.min(hi, Math.max(lo, y)); }
    }
    if (y == null || !Number.isFinite(y)) { svg.style.display = 'none'; return; }
    svg.style.display = '';
    svg.querySelector('path')?.setAttribute('d', answerPath(y, {side, lane, to, bar}));
  });
  if (!on) return null;
  const [x2, y2] = to, r = n => Math.round(n * 100) / 100;
  return <svg ref={me} data-cut-part="Arrow" viewBox="0 0 1600 900" fill="none" stroke={PURPLE} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"
    style={{position: 'absolute', left: 0, top: 0, zIndex: 4, width: 1600, height: 900, overflow: 'visible', opacity: op < 1 ? op : undefined}}>
    <path pathLength="1" strokeDasharray="1" strokeDashoffset={(1 - Math.min(1, p)).toFixed(4)} strokeWidth={3 * s}/>
    {p > 0.96 && <path d={`M${r(x2 - 10 * s)} ${r(y2 - 18 * s)}L${r(x2)} ${r(y2)}L${r(x2 + 10 * s)} ${r(y2 - 18 * s)}`} strokeWidth={4.5 * s} opacity={Math.min(1, (p - 0.96) / 0.04).toFixed(3)}/>}
  </svg>;
}
