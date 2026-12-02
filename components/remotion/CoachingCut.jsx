'use client';
// Automated Coaching, the Remotion cut: a Remotion composition (1600 x 900 drawn, scaled to the video's size) made of the product's own pieces, each set by lib/remotion/coachingCut.mjs as a
// function of the time (why it is told this way, and the user's comments it follows: the top of that file). Played on the All videos page by Remotion's Player
// (components/StoryboardRemotionCut.jsx) when automated-coaching-v2's variation is the look `remotion`, and rendered to an MP4 by the Remotion project D:\Documents\Saas\videos (AC-Cut).
// Props (Remotion's input props): `words`, the words retyped ({key: text}, lib/remotion/cutWords.mjs: the cut is made from them, `makeCoachingCut`), `hide`, the key of the text being retyped,
// `layout` ('narrator': the same film with the narrator's voice).
// The frame, the title, the band, the cursor, the outlines and the closing title are every cut's (components/remotion/CutParts.jsx); the pieces are the section films'
// (components/remotion/SectionParts.jsx). The art:
//   - THE PHONES (the user, 2026-11-19: "more realistic to real iphones with realistic edges", "always keep phones same proportions with edges"): the product's own phone (`Device`
//     round a PhoneShell), three of them in the first scene, a face over each, their Media lessons popping in a round at a time; then Anna F's alone, the same phone, big, at the left
//     of its words
//   - the lesson INSIDE her phone, as the real software pages a Media mission (`LessonMission`; the user: "single element per screen ... claim ... up and down arrow, and slide down"):
//     its page of lessons with Claim, then "1/3 Video", "2/3 Audio", "3/3 Quiz", one a screen; the text is heard, a woman's voice (`LessonAudio`, the plan's `lessonAudio`)
//   - the web Timeline over a month, edge to edge over the band (components/sections/CoachingStage.jsx `bare`), Ben R's lessons the film's own (`BEN`), and the tags of "adds up" (`Tags`)
//   - micro-training: four missions side by side, each with its lesson shown, its schedule and its month (`Micro`; the user, 2026-11-20)
import {Fragment, useLayoutEffect, useMemo, useRef} from 'react';
import {Img, useCurrentFrame, useVideoConfig} from 'remotion';
import {CutFrame, CutVideo, MobileBox, boxOn} from './CutParts';
import {Card, Device, Layer, LessonAudio, LessonMission, MediaCard} from './SectionParts';
import {CoachingTimeCard, TIME_PICKS} from './CoachingTimeCard'; // (the mobile film's smaller Timeline)
import CoachingStage from '../sections/CoachingStage';
import PhoneShell from '../PhoneShell';
import MissionChip from '../MissionChip';
import {AVATAR} from '../sections/parts';
import {ADD_DAYS, BEN, BIG, BOARD, MICRO, PHONE, ROWS, makeCoachingCut} from '@/lib/remotion/coachingCut.mjs';
import {CUT_W, M, POP, clamp, mix} from '@/lib/remotion/cutCore.mjs';
import {CARD, DEVICE, MEDIA} from '@/lib/remotion/sectionCore.mjs';
import {MOBILE, isMobile} from '@/lib/remotion/mobileCore.mjs';
import '../EfficiencyStoryDemo.css';       // (the films' shared pieces the sections' art leans on, as components/sections/SectionStage.jsx imports them)
import '../ImprovedQualityDemo.css';
import '../ImprovedQualityV2Demo.css';    // .iq2-report (the web window), .iq2-mission (the opened lesson)
import '../LiveOversightDemo.css';
import '../EfficiencyV2Demo.css';
import '../web/web.css';                  // .ow-* (the workspace)
import '../sections/sections.css';
import '../sections/sectionStyles';       // .sec-co-*, .sec-tr-* (the lesson's panel, the faces), .sec-pl-* (the Timeline's table)
import './OversightCut.css';              // .rc-lo-board: the web page edge to edge, no border, corners or shadow
import './CoachingCut.css';

// ---- THE MOBILE FILM (a vertical picture; the user, 2026-11-23: "when you go to a different scene, it's like you zoom in on something, then you zoom out, then you move left ...
// I don't want that ... a view that doesn't zoom in and zoom out whatsoever ... use the vertical space instead of just using the horizontal one, so that if a mission is on the
// right in the desktop version, move it down"; "I want you to check out everything"; written, NOT looked at). The film is laid out in the mobile stage (`MobileBox`: the camera
// looks at that box, x 370 to 1230, y 6 to 1106 of the film's px, and never moves); every scene changes where it stands, with a fade. The plan is the horizontal film's: the same
// seconds, words, beats and data; only where things are, here (`MOB`, the film's px). Nothing of the horizontal film is touched (`mobile` false: every number is its own).
//   1 · THREE PHONES IN A ROW (`row`), as big as the stage's width allows (265 x 529 each, 18 px apart: they keep the product's phone's proportions), in the middle of its
//       height; a face ON each phone, over its island, as in the horizontal film (smaller as the phone is)
//   2 to 6 · ANNA F'S PHONE ALONE, AS TALL AS THE STAGE (`tall`: 509 x 1016, in the middle of its width, 24 px under its top): it does not grow out of the row and come to the
//       left: the three go where they stand and it comes in the middle (a fade, a small pop: `from`). The words that are at its right in the horizontal film are under the
//       picture (the mobile frame's). A lesson's title on a phone of the row is 13 px, on this one 25
//   7 · THE TIMELINE IS ITS SMALLER SELF (components/remotion/CoachingTimeCard.jsx: the desktop first, whole on a monitor, then the card), beside the names only the days the
//       film is about (`days`): the month's first days while it is about Anna F (`anna`: up to the last day it points at: its two picked days, the days of "adds up"), then,
//       as the cursor opens Ben R, the days his lessons fall on (`ben`), with a short fade of the days (`fade` s, half way through his group's unfolding). The phone does not go
//       off to the left before it: it fades where it is. Never zoomed, never scrolled
//   8 · MICRO-TRAINING, THE TWO MISSIONS ONE UNDER THE OTHER (`tile`; they are side by side in the horizontal film, a column each): a mission is a tile as wide as the stage:
//       at its left its card, its schedule and its month one under the other, at its right its lesson's viewer, as tall as the three; `k` times the horizontal film's size
const MOB = (() => {
  const F = MOBILE.frame, mid = {x: F.x + F.w / 2, y: F.y + F.h / 2};
  const side = 14, gap = 18, k3 = (F.w - 2 * side - 2 * gap) / (3 * DEVICE.w), w3 = DEVICE.w * k3;
  const row = {k: k3, x: i => F.x + side + i * (w3 + gap), y: mid.y - (DEVICE.h * k3) / 2, face: (PHONE.face * k3) / PHONE.k};
  // (not the whole height: the phone's shadow reaches 100 px under it and the film's layer ends 34 px under the stage, where a longer shadow would be cut along a line)
  const kT = 1.27, tall = {k: kT, cx: mid.x, cy: F.y + 24 + (DEVICE.h * kT) / 2, from: 0.94};
  const k = 1.32, between = 30, apart = 70, cardW = CARD.w * k, cardH = CARD.h * k, viewW = MEDIA.w * k, viewH = MEDIA.h * k, pillH = MICRO.pillH * k, monthW = MICRO.gridW * k;
  const monthH = (MICRO.cell.head + MICRO.weeks * MICRO.cell.h + (MICRO.weeks - 1) * MICRO.cell.row) * k, room = (viewH - cardH - pillH - monthH) / 2; // (the room between the card, the schedule and the month: the three are as tall as the viewer together)
  const x = mid.x - (cardW + between + viewW) / 2, y0 = mid.y - (2 * viewH + apart) / 2;
  const tile = {k, x, y: i => y0 + i * (viewH + apart), viewX: x + cardW + between, pillX: x + cardW / 2, pillY: cardH + room + (pillH - MICRO.pillH) / 2, monthX: x + (cardW - monthW) / 2, monthY: cardH + room + pillH + room};
  const first = Math.max(...Object.values(TIME_PICKS), ...ADD_DAYS.map(d => d.day));
  const days = {anna: Array.from({length: first}, (_, i) => i + 1), ben: [...new Set(BEN.flatMap(l => l[2]))].sort((a, b) => a - b), fade: 0.2};
  return {row, tall, tile, days};
})();

// ---- the tags of "adds up" (the user, 2026-11-19: "change the video to show what I was talking about": a few minutes per day, hours of training over time): a small blue tag over
// what it is about, placed each frame on the picture (measured, as the outlines are: it follows its target), its bottom 8 px over the target's top, popping in from there. A tag:
// {id, target (a selector in the stage), text, big (the one that counts: text [what, how much]), pop (0 to 1), op}. On the board All storyboards each is a piece of its own ----
// (`mobile`: the mobile film: the tags' letters are bigger (`.is-mobile`), and the three small ones GO AS THE ONE THAT COUNTS COMES (`hush`): on the smaller Timeline the days
// are side by side in half the page's width, so it stands over the very days they stand over; written, NOT looked at. The horizontal film: `hush` is 1, nothing changes)
export function Tags({tags, stage, mobile = false}) { // (exported: Micro-Training's film has the same tags, components/remotion/MicroTrainingCut.jsx)
  const layer = useRef(null), sum = mobile ? tags.find(g => g.big) : null, hush = sum ? 1 - clamp(sum.pop / 0.6) : 1;
  useLayoutEffect(() => {
    const el = layer.current, root = stage.current;
    if (!el || !root) return;
    const S = root.getBoundingClientRect(), k = S.width / CUT_W || 1;
    el.querySelectorAll('[data-tag]').forEach(n => {
      const target = root.querySelector(n.dataset.tag);
      if (!target) { n.style.visibility = 'hidden'; return; }
      const r = boxOn(target, S, k);
      n.style.visibility = '';
      n.style.left = `${(r.x + r.w / 2).toFixed(2)}px`;
      n.style.top = `${(r.y - 8).toFixed(2)}px`;
    });
  });
  return <div ref={layer} className={`rc-co-tags${mobile ? ' is-mobile' : ''}`}>{tags.map(g => <span key={g.id} className={`rc-co-tag${g.big ? ' is-big' : ''}`} data-cut-part={g.big ? 'Training time' : 'Time tag'} data-tag={g.target}
    style={{opacity: (g.op * clamp(g.pop / 0.6) * (g.big ? 1 : hush)).toFixed(3), transform: `translate(-50%, -100%) scale(${mix(0.8, 1, POP(clamp(g.pop))).toFixed(4)})`}}>{g.big ? <>{g.text[0]} <b>{g.text[1]}</b></> : g.text}</span>)}</div>;
}

// ---- THE CAMERA ON THE DASHBOARD (the layout 'narrator-zoom': the user, 2026-11-19, "add another variation that has zooming in and out in the dashboard"): the web page in a window
// of its own size (1600 x 744, what is outside is cut), drawn bigger and moved by the clock. `cam` {a, b, p} (the plan's `stateAt().web.cam`): the shot it comes from, the one it
// goes to, how far. A shot {z, on: [selectors]} puts the middle of what `on` names in the window's middle, `z` times bigger, never past the page's edges; none: the whole page.
// Each frame the page is put back at its own size, what the two shots name is measured, and the page is moved between the two: nothing is kept from one frame to the next, so a
// frame is the same played or rendered. The outlines, the underlines, the tags and the cursor are measured on the picture after this, so they go with it ----
export function Zoomed({cam, children}) { // (exported, 2026-11-30: Training Innovation's Timeline has the same camera; a shot's `cx`: where its middle stands, a share of the page's width, 0.5 none given)
  const view = useRef(null), page = useRef(null);
  useLayoutEffect(() => {
    const v = view.current, el = page.current;
    if (!v || !el) return;
    el.style.transform = 'none';
    if (!cam) return;
    const V = v.getBoundingClientRect(), k = V.width / BOARD.w || 1;
    const at = s => {
      if (!s?.on?.length || !(s.z > 1)) return {z: 1, x: 0, y: 0};
      let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
      for (const sel of s.on) {
        const n = el.querySelector(sel);
        if (!n) continue;
        const r = n.getBoundingClientRect();
        x0 = Math.min(x0, (r.left - V.left) / k); y0 = Math.min(y0, (r.top - V.top) / k); x1 = Math.max(x1, (r.right - V.left) / k); y1 = Math.max(y1, (r.bottom - V.top) / k);
      }
      if (!(x1 > x0)) return {z: 1, x: 0, y: 0};
      return {z: s.z, x: clamp(BOARD.w * (s.cx ?? 0.5) - ((x0 + x1) / 2) * s.z, BOARD.w * (1 - s.z), 0), y: clamp(BOARD.h / 2 - ((y0 + y1) / 2) * s.z, BOARD.h * (1 - s.z), 0)};
    };
    const a = at(cam.a), b = at(cam.b), z = mix(a.z, b.z, cam.p), x = mix(a.x, b.x, cam.p), y = mix(a.y, b.y, cam.p);
    if (z > 1.0005) el.style.transform = `translate(${x.toFixed(2)}px, ${y.toFixed(2)}px) scale(${z.toFixed(5)})`;
  });
  return <div ref={view} className="rc-co-view" style={{width: BOARD.w, height: BOARD.h}}><div ref={page} className="rc-co-zoom">{children}</div></div>;
}

// ---- MICRO-TRAINING, FOUR MISSIONS SIDE BY SIDE (the user, 2026-11-20, a comment on the film: "when we go to micro-training we go to 4 mission chips with a schedule , with a
// mission having text and shown and another like a video a playing etc.. and a schedule on them showing how they repeat, and animation showing the repeatition of lessons").
// A column a mission, everything placed by the plan (`stateAt().micro.items`, lib/remotion/coachingCut.mjs `MICRO`): its card (the board's own, on its own: `Card`), under it
// its lesson as the product shows one (`MediaCard`: a text, a video that plays, a picture, a quiz that is answered), under that its schedule (a pill: how often it comes back,
// and how many times it has so far), under that a month of four weeks: the day the month is on has a yellow ring, a day the lesson came back on is lit, popping as it is.
// On the board All storyboards each is a piece of its own ----
const WEEK = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
const Repeat = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m17 2 4 4-4 4"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><path d="m7 22-4-4 4-4"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/></svg>;
export function Micro({items}) { // (exported: Micro-Training's film has the same two missions side by side, components/remotion/MicroTrainingCut.jsx)
  return items.map(it => <Fragment key={it.id}>
    {it.card.pop > 0 && <Card c={it.card} name={`Mission ${it.title}`}/>}
    {it.view.pop > 0 && <MediaCard m={it.view} name={`Lesson ${it.title}`}/>}
    {/* (`sched.k`, `grid.k`: the mobile film's, where a mission's pieces are bigger: the schedule is scaled about its middle, the month from its top left corner; none in the
        horizontal film: a scale of 1, no transform on the month, as it always was) */}
    {it.sched.pop > 0 && <span className="rc-co-sched" data-cut-part={`Schedule ${it.title}`} style={{left: it.sched.x, top: it.sched.y, opacity: clamp(it.sched.pop / 0.6).toFixed(3), transform: `translateX(-50%) scale(${(mix(0.8, 1, POP(clamp(it.sched.pop))) * (it.sched.k ?? 1)).toFixed(4)})`}}>
      <Repeat/><span>{it.sched.text}</span><b style={{opacity: it.sched.count ? 1 : 0}}>×{it.sched.count}</b></span>}
    {it.grid.op > 0.001 && <div className="rc-co-month" data-cut-part={`Month ${it.title}`} style={{left: it.grid.x, top: it.grid.y, opacity: it.grid.op.toFixed(3), ...(it.grid.k ? {transform: `scale(${it.grid.k})`, transformOrigin: '0 0'} : null)}}>
      <div className="rc-co-month-head">{WEEK.map((d, i) => <span key={i}>{d}</span>)}</div>
      <div className="rc-co-month-days">{it.grid.cells.map((p, d) => <i key={d} className={`${p > 0 ? 'is-on' : ''}${it.grid.now === d ? ' is-now' : ''}`} style={p > 0 && p < 1 ? {transform: `scale(${mix(0.6, 1, POP(p)).toFixed(4)})`} : undefined}/>)}</div>
    </div>}
  </Fragment>);
}

// ---- MICRO-TRAINING AS A LIST, WITH THE USER'S OWN ELEMENTS (the layout 'narrator-rows', Variation 5; the user, 2026-11-20, with three pictures of their design: "show the mission
// vertically on top of each other with an thumbnail of what it has, I sent you some elements please use as much as possible of those style"). Everything is placed by the plan
// (`stateAt().micro`, lib/remotion/coachingCut.mjs `ROWS`); nothing here animates by itself:
//   - THE ROWS, their list of Media missions: a wide white row, the logo and "Media" over the mission's name in bold, and at its right a thumbnail of what it has (a text's
//     first lines, a video's picture under a small play button, a picture, a quiz's options); one under the other; a row pops a little when its day comes round (`pulse`, `lit`)
//   - THE POP-UP, their opened card: "Media" and the name over a big picture with the round blue play button; it grows out of its row over the dimmed list, the button is
//     pressed, the video plays (`card`, `shade`)
//   - "REPEAT TRAINING", their frame: a purple line round the list drawn from its top left corner (`frame.p`), cut where a day or the repeat sign stands on it (an svg mask), its
//     title over it, a day at the left of each row, the repeat sign on its right side with the week under it; a light goes round it (`dot`) and the sign turns as it passes (`turn`)
// On the board All storyboards each is a piece of its own ----
const Play = () => <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.6a1.6 1.6 0 0 1 2.4-1.4l12 7.4a1.6 1.6 0 0 1 0 2.8l-12 7.4A1.6 1.6 0 0 1 7 19.4z" fill="currentColor"/></svg>;
const Tick = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>;
const DAY_GAP = {w: 70, h: 38}, SIGN_GAP = {w: 92, up: 32, down: 66}; // (the room a day and the repeat sign, with its week, take out of the frame's line)
const LILAC = [167, 139, 250]; // (#a78bfa: the purple of the frame's words on the dark; a day that is lit goes to white)
export function MicroRows({m}) { // (exported: Micro-Training's film has the same Repeat Training rows)
  const R = ROWS, F = R.frame, mid = (F.y0 + F.y1) / 2, cx = (F.x0 + F.x1) / 2, c = m.card, pop = p => POP(clamp(p));
  // the frame's line: from its top left corner down the left side (the days), along the bottom, up the right side (the repeat sign), back along the top: the way the week goes
  const d = `M${F.x0} ${F.y0 + F.r}V${F.y1 - F.r}Q${F.x0} ${F.y1} ${F.x0 + F.r} ${F.y1}H${F.x1 - F.r}Q${F.x1} ${F.y1} ${F.x1} ${F.y1 - F.r}V${F.y0 + F.r}Q${F.x1} ${F.y0} ${F.x1 - F.r} ${F.y0}H${F.x0 + F.r}Q${F.x0} ${F.y0} ${F.x0} ${F.y0 + F.r}`;
  return <>
    {m.frame.p > 0.001 && <svg className="rc-co-loop" data-cut-part="Repeat frame" viewBox={`0 0 ${BOARD.w} ${BOARD.h}`} width={BOARD.w} height={BOARD.h} fill="none" aria-hidden="true">
      <defs><mask id="rc-co-loop-gaps" maskUnits="userSpaceOnUse" x="0" y="0" width={BOARD.w} height={BOARD.h}>
        <rect width={BOARD.w} height={BOARD.h} fill="#fff"/>
        {m.rows.map(r => <rect key={r.id} x={F.x0 - DAY_GAP.w / 2} y={r.y + R.h / 2 - DAY_GAP.h / 2} width={DAY_GAP.w} height={DAY_GAP.h} fill="#000"/>)}
        <rect x={F.x1 - SIGN_GAP.w / 2} y={mid - SIGN_GAP.up} width={SIGN_GAP.w} height={SIGN_GAP.up + SIGN_GAP.down} fill="#000"/>
      </mask></defs>
      <path d={d} mask="url(#rc-co-loop-gaps)" pathLength="1" strokeDasharray="1" strokeDashoffset={(1 - m.frame.p).toFixed(4)}/>
      {m.dot && <circle cx={m.dot.x.toFixed(2)} cy={m.dot.y.toFixed(2)} r="7" opacity={clamp(m.dot.op).toFixed(3)}/>}
    </svg>}
    {m.frame.p > 0.001 && <span className="rc-co-loop-title" data-cut-part="Repeat title" style={{left: cx, top: F.y0 - 46, opacity: m.frame.p.toFixed(3)}}>Repeat Training</span>}
    {m.rows.map((r, i) => (m.frame.days[i] > 0 ? <span key={`d-${r.id}`} className="rc-co-day" data-cut-part={`Day ${r.day}`}
      style={{left: F.x0, top: r.y + R.h / 2, opacity: clamp(m.frame.days[i] / 0.6).toFixed(3), color: `rgb(${LILAC.map(v => Math.round(mix(v, 255, r.lit))).join(' ')})`,
        transform: `translate(-50%, -50%) scale(${(mix(0.7, 1, pop(m.frame.days[i])) * (1 + 0.16 * r.lit)).toFixed(4)})`}}>{r.day}</span> : null))}
    {m.frame.sign > 0 && <span className="rc-co-sign" data-cut-part="Repeat sign" style={{left: F.x1, top: mid, opacity: clamp(m.frame.sign / 0.6).toFixed(3), transform: `translate(-50%, -50%) scale(${mix(0.6, 1, pop(m.frame.sign)).toFixed(4)}) rotate(${(m.turn * 180).toFixed(2)}deg)`}}><Repeat/></span>}
    {m.week > 0 && m.frame.sign > 0 && <span className="rc-co-week" data-cut-part="Week" style={{left: F.x1, top: mid + 34, opacity: clamp(m.frame.sign / 0.6).toFixed(3)}}>Week {m.week}</span>}
    {m.rows.map(r => (r.pop > 0 ? <div key={r.id} className="rc-co-row" data-cut-part={`Mission ${r.title}`}
      style={{left: r.x, top: r.y, width: R.w, height: R.h, opacity: clamp(r.pop / 0.6).toFixed(3), transform: `translateY(${((1 - pop(r.pop)) * 22).toFixed(2)}px) scale(${(mix(0.9, 1, pop(r.pop)) * (1 + 0.035 * r.pulse)).toFixed(4)})`,
        boxShadow: r.lit > 0.01 ? `0 10px 26px rgb(0 0 0 / 42%), 0 0 0 ${(3 * r.lit).toFixed(2)}px #8b5cf6` : undefined}}>
      <div className="rc-co-row-in"><span><Img src="/mission-logo.png" alt=""/>Media</span><b>{r.title}</b></div>
      <div className={`rc-co-thumb is-${r.kind}`} style={{flexBasis: R.thumb}}>
        {r.kind === 'audio' && <p>{r.text}</p>}
        {(r.kind === 'video' || r.kind === 'image') && r.src ? <Img src={r.src} alt=""/> : null}
        {r.kind === 'video' && <i className="rc-co-play is-small"><Play/></i>}
        {r.kind === 'quiz' && <ul>{r.statements.map((q, j) => <li key={j} className={q.on ? 'is-on' : undefined}><i><Tick/></i><span>{q.text}</span></li>)}</ul>}
      </div>
    </div> : null))}
    {m.shade > 0.001 && <div className="rc-co-dim" style={{opacity: m.shade.toFixed(3)}}/>}
    {c && <div className="rc-co-popcard" data-cut-part={`Opened ${c.title}`} style={{left: c.x, top: c.y, width: R.card.w, height: R.card.h, opacity: clamp(c.p / 0.5).toFixed(3), transformOrigin: `${(c.from.x - c.x).toFixed(1)}px ${(c.from.y - c.y).toFixed(1)}px`, transform: `scale(${mix(0.3, 1, pop(c.p)).toFixed(4)})`}}>
      <header><span><Img src="/mission-logo.png" alt=""/>Media</span><b>{c.title}</b></header>
      <div className="rc-co-popcard-view">
        {c.playing ? <CutVideo src={c.src} time={c.clip} playing/> : <Img src={c.poster} alt=""/>}
        <i className={`rc-co-play${c.pressed ? ' is-pressed' : ''}`} style={{opacity: c.playing ? clamp(1 - c.clip / 0.25).toFixed(3) : 1}}><Play/></i>
      </div>
    </div>}
  </>;
}

// ---- THE MOBILE FILM'S SCENES (`MOB` at the top of this file says the layout and why; written, NOT looked at). They are drawn only in a vertical picture; the horizontal film's
// own are in `CoachingCut` below, as they always were ----
// a phone and its board (the same pieces as the horizontal film's phone: the product's phone, its Personal Board, a lesson's card says its id; `mission`: opened in it)
function MobilePhone({p, x, y, k, op, mission = null}) {
  return <Device x={x} y={y} k={k} op={op} name={`Phone ${p.name}`}>
    <PhoneShell title="Personal Board" tabs={[{label: `Open - ${p.cards.length}`, active: true}, {label: 'Claimed - 0'}, {label: 'Closed - 0'}]} overlay={mission ? <LessonMission m={mission}/> : null}>
      {p.cards.map(c => <div key={c.id} className={`es-phone-mission sec-phone-card${c.pressed ? ' is-pressed' : ''}`} data-iq-target={c.id} style={{opacity: Math.min(1, c.pop * 1.6), transform: `scale(${(0.86 + 0.14 * c.pop).toFixed(4)})`}}>
        <MissionChip kind="Media" title={c.title} points={5} date="09-23-26" time="08:00 AM" pillTime={c.pill}/>
      </div>)}
    </PhoneShell>
  </Device>;
}
// 1 to 6 · the three phones in a row, a face on each; then Anna F's alone, as tall as the stage. What the plan says of the horizontal film's move is read back from its state:
// `away` (the two others and the faces going: 1 to 0), `big` (how far Anna F's phone has grown: 0 to 1), her phone's own opacity (it goes as the dashboard comes). Here the
// three GO WHERE THEY STAND (`away`) and the tall one COMES IN THE MIDDLE as they go (1 - `away`), a little smaller at first (`big`): no phone grows out of the row, none goes
// off to the left ("scenes change in place"). The tall phone is FIRST in the layer and there from the start, unseen: what the cursor presses and what is outlined is looked for
// in the layer, and is found in it, never in the row's small copy of her phone
function MobilePhones({ph}) {
  const R = MOB.row, T = MOB.tall, anna = ph.list[0], away = ph.list[1]?.op ?? 0, big = clamp((anna.k - PHONE.k) / (BIG.k - PHONE.k)), kT = T.k * mix(T.from, 1, big);
  return <Layer id="phones">
    <MobilePhone p={anna} x={T.cx - (DEVICE.w * kT) / 2} y={T.cy - (DEVICE.h * kT) / 2} k={kT} op={(1 - away) * anna.op} mission={anna.mission}/>
    {away > 0.001 && ph.list.map((p, i) => <Fragment key={p.who}>
      <div className="sec-tr-face rc-co-face" data-cut-part={`Person ${p.name}`} style={{left: R.x(i) + (DEVICE.w * R.k - R.face) / 2, top: R.y + PHONE.island * R.k - R.face / 2, opacity: away.toFixed(3)}}><Img className="adx-avatar" src={AVATAR[p.who]} alt="" style={{width: R.face, height: R.face}}/></div>
      <MobilePhone p={p} x={R.x(i)} y={R.y} k={R.k} op={away}/>
    </Fragment>)}
  </Layer>;
}
// 7 · the Timeline: the desktop first (the page itself, whole, on a monitor), then its smaller self, by the film's clock (`age`: the film's seconds since it went to the
// dashboard). The days beside the names are the ones the film is about: the month's first days, then, half way through the unfolding of Ben R's group (the cursor's press), the
// days his lessons fall on; the days fade out and in as they change (`MOB.days.fade` s each way). Nothing is outlined, tagged or pressed at that moment (the plan's beats)
function MobileWeb({cut, t, w}) {
  const swap = cut.B.ben + M / 2, age = cut.since ? cut.since(t, cut.B.web) : t - cut.B.web;
  return <Layer id="web" op={w.op}>
    <CoachingTimeCard age={age} days={t < swap ? MOB.days.anna : MOB.days.ben} fade={clamp(Math.abs(t - swap) / MOB.days.fade)} annaP={w.annaP} benP={w.benP} lessons={{ben: BEN}}>
      <CoachingStage state={{view: 'timeline', benP: w.benP, annaP: w.annaP, lessons: {ben: BEN}}} bare={BOARD}/>
    </CoachingTimeCard>
  </Layer>;
}
// 8 · micro-training: the plan's two missions (a column each in the horizontal film) as two tiles, one under the other: where each one's card, viewer, schedule and month stand
export const mobileTiles = items => items.map((it, i) => { const L = MOB.tile, y = L.y(i);
  return {...it, card: {...it.card, x: L.x, y, k: L.k}, view: {...it.view, x: L.viewX, y, k: L.k}, sched: {...it.sched, x: L.pillX, y: y + L.pillY, k: L.k}, grid: {...it.grid, x: L.monthX, y: y + L.monthY, k: L.k}}; });

export default function CoachingCut({words = null, hide = null, layout = null}) {
  const frame = useCurrentFrame(), config = useVideoConfig(), {fps} = config, stage = useRef(null), mobile = isMobile(config); // (a portrait picture: the mobile film, lib/remotion/mobileCore.mjs)
  const cut = useMemo(() => makeCoachingCut(words ?? undefined, {layout}), [words, layout]), t = cut.planAt ? cut.planAt(frame / fps) : frame / fps;
  const s = cut.stateAt(t), ph = s.phones, w = s.web;
  return <CutFrame cut={cut} t={t} hide={hide} stage={stage} over={w.tags?.length ? <Tags tags={w.tags} stage={stage} mobile={mobile}/> : null}>
    {/* the mobile film's stage: the camera looks at that box and never moves (the user, 2026-11-23: "a view that doesn't zoom in and zoom out whatsoever"; written, NOT looked at) */}
    {mobile && <MobileBox/>}
    {/* the lesson's own audio, heard when the cursor presses its play (the English to its end, then the Spanish for a moment) */}
    <LessonAudio clips={cut.lessonAudio}/>
    {/* 1 to 6 · the phones: three people, a face over each one's phone, their lessons popping in a round at a time; then the camera goes to Anna F's (it grows and comes to the left, the
        others and the faces go) and the cursor opens Stock Shelving on it: the mission is INSIDE the phone, over its board (`overlay`), paged as the real software pages it. A phone
        (with all that is in it) and a face are pieces of their own on the board All storyboards; a lesson's card says its id (the cursor presses Anna F's first one).
        (The mobile film: `MobilePhones`: the three in the stage's width, then Anna F's alone as tall as the stage, changing in place) */}
    {ph.op > 0.001 && (mobile ? <MobilePhones ph={ph}/> : <Layer id="phones">
      {ph.list.map(p => <Fragment key={p.who}>
        {p.face.op > 0.001 && <div className="sec-tr-face rc-co-face" data-cut-part={`Person ${p.name}`} style={{left: p.face.x, top: p.face.y, opacity: p.face.op.toFixed(3)}}><Img className="adx-avatar" src={AVATAR[p.who]} alt="" style={{width: PHONE.face, height: PHONE.face}}/></div>}
        {p.op > 0.001 && <Device x={p.x} y={p.y} k={p.k} op={p.op} name={`Phone ${p.name}`}>
          <PhoneShell title="Personal Board" tabs={[{label: `Open - ${p.cards.length}`, active: true}, {label: 'Claimed - 0'}, {label: 'Closed - 0'}]} overlay={p.mission ? <LessonMission m={p.mission}/> : null}>
            {p.cards.map(c => <div key={c.id} className={`es-phone-mission sec-phone-card${c.pressed ? ' is-pressed' : ''}`} data-iq-target={c.id} style={{opacity: Math.min(1, c.pop * 1.6), transform: `scale(${(0.86 + 0.14 * c.pop).toFixed(4)})`}}>
              <MissionChip kind="Media" title={c.title} points={5} date="09-23-26" time="08:00 AM" pillTime={c.pill}/>
            </div>)}
          </PhoneShell>
        </Device>}
      </Fragment>)}
    </Layer>)}
    {/* 7 · the web Timeline over a month, edge to edge over the band (its own piece on the board All storyboards: `Board`); Ben R's group opens as Anna F's folds; his lessons are the
        film's own (`BEN`: Sexual Harassment second, four times a month, Stock Shelving twice).
        (The mobile film: `MobileWeb`: the desktop first, then the smaller Timeline with the days the film is about; never zoomed: `w.cam` is the horizontal film's) */}
    {w.op > 0.001 && (mobile ? <MobileWeb cut={cut} t={t} w={w}/> : <Layer id="web" op={w.op}>
      {w.cam
        ? <Zoomed cam={w.cam}><CoachingStage state={{view: 'timeline', benP: w.benP, annaP: w.annaP, lessons: {ben: BEN}}} bare={BOARD}/></Zoomed>
        : <CoachingStage state={{view: 'timeline', benP: w.benP, annaP: w.annaP, lessons: {ben: BEN}}} bare={BOARD}/>}
    </Layer>)}
    {/* 8 · micro-training: the dashboard has gone; four missions side by side, each with its lesson, its schedule and its month
        (the mobile film: the two missions one under the other, `mobileTiles`; the layout 'narrator-rows' keeps its own list, which is inside the stage's width as it is) */}
    {s.micro && <Layer id="micro" op={s.micro.op}>{s.micro.list ? <MicroRows m={s.micro}/> : <Micro items={mobile ? mobileTiles(s.micro.items) : s.micro.items}/>}</Layer>}
  </CutFrame>;
}
