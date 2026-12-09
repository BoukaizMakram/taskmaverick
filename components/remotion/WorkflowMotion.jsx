'use client';
// WORKFLOW AUTOMATION IN THE MOTION LOOK: its three scenes that are not the product (the user, 2026-12-03: "do next video", after Certification Tracking's Variation 5;
// Training Innovation's Variation 7 is the model, lib/remotion/motionCore.mjs; of that look's first version, the film on new backdrops, the user had said "I want this
// variation to be different totally like the video I sent", so the scenes are its own here too, in the pile's language: components/remotion/MicroTrainingMotion.jsx).
//   1 · THE MANAGER'S REMINDERS ("There is no need for managers to constantly guide them, and remind them"; every other telling types this line as a title in the middle): a
//       blue disc with a megaphone pops in the middle, waves going out of it; "managers ... constantly guide them": what a manager keeps saying flies out of it, pill after
//       pill, each at its own angle; "remind them": three reminders, a bell ringing on each; then all of them gray, are struck through and fall out of the picture, and the
//       megaphone itself is struck: no need. THE CAMERA GOES INTO THE DISC until it is the whole picture: its blue is the next scene's backdrop (the plan's camera)
//   2 · TASKMAVERICK'S DIAL ("Taskmaverick automatically guides and reminds teams, to ensure timely executions."; a title in the middle elsewhere): on that blue the logo
//       pops; "automatically": it gives way to the product's mark in the middle of a clock's dial; "guides": a mission for each person pops round the dial, with the person's
//       face and its hour; "reminds": a bell rings on each; "to ensure timely executions": the hand goes round the dial once, and each mission gets its green check as the
//       hand passes it. It all goes into its middle as the three phones come
//   3 · THE DAY OF THREE PEOPLE ("Constantly engaging teams increases efficiency, by reducing downtime between tasks"; the other tellings' `ShiftArt`, drawn for the dark):
//       three people, a white track each, their tasks as capsules with the idle time between them (dashed, "Idle"); "reducing": the idle gaps close; "between tasks": more
//       tasks fit in the time saved (the product's yellow). From the plan's own state (`stateAt().shifts`), as `ShiftArt` is
// THREE MORE, for the scenes that had little to look at (the user, 2026-12-03: "there is some scenes in workflow that would need some more illustrations or some more animation"):
//   4 · THE TEAM'S SCOREBOARD ("Reward points can be added to missions, to increase team motivation with gamification"; the points only popped on the tablet's missions):
//       at "to increase" the tablet glides to the left (the plan's `LEFT_CAM`) and a scoreboard pops at its right, the team in the order of their points; the points of the
//       three missions done fly from their cards to who did them, the totals count up; the best performer of the line before goes up to the first place and gets a star
//   5 · A PROCESS THAT BUILDS ITSELF ("Complex processes can be built in Taskmaverick to address a variety of conditions": a title alone on the blue): round the title,
//       missions and the lines between them, one drawn after the other: one mission, three at once, one, another, a condition, its two outcomes (one taken, one not). No words
//   6 · THE TEAM TAKES THE LEAD ("Taskmaverick empowers bottom-up leadership, by eliminating the need for micro-management": a title alone too): the megaphone of scene 1
//       over the title; "bottom-up": the team pops under it, yellow arrows rising from each of them; "eliminating": the megaphone is struck and grays, each of them is checked
// 1, 2, 4, 5 and 6 are placed by the clock from the plan's beats (`look.motion.scenes`: lib/remotion/workflowCut.mjs `motionScenes`). Classes: .rc-wam-* (WorkflowMotion.css).
import {Fragment} from 'react';
import {Img} from 'remotion';
import {clamp, mix} from '@/lib/remotion/cutCore.mjs';
import {inOut, spring} from '@/lib/remotion/motionCore.mjs';
import {HUB, SCORE, SHIFTS} from '@/lib/remotion/workflowCut.mjs';
import {AVATAR} from '../sections/parts';
import './WorkflowMotion.css';

const ICON = {
  megaphone: <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3.4 9.9v4.2h2.7l1.5 5h2.5l-1.3-4.9 8.6 3.6V6.2L8.4 9.9z" fill="currentColor"/><path d="M19.6 9.4a3.6 3.6 0 0 1 0 5.2" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"/></svg>,
  say: <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.5 5.5h15v10.2h-8.3L7 19.2v-3.5H4.5z" fill="currentColor"/></svg>,
  bell: <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.4a5.3 5.3 0 0 0-5.3 5.3v3.7L4.9 15.7v1.1h14.2v-1.1l-1.8-3.3V8.7A5.3 5.3 0 0 0 12 3.4zM9.8 18.4a2.2 2.2 0 0 0 4.4 0z" fill="currentColor"/></svg>,
  check: <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 12.5l4 4 8-9" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  trophy: <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7.2 3.6h9.6v4.2a4.8 4.8 0 0 1-9.6 0zM10.9 12.4h2.2v3.6h-2.2zM8 16.6h8v2.6H8z" fill="currentColor"/><path d="M7.2 5.2H4.4v1.3a3.4 3.4 0 0 0 3.3 3.4M16.8 5.2h2.8v1.3a3.4 3.4 0 0 1-3.3 3.4" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"/></svg>,
  star: <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.8l2.75 5.9 6.45.75-4.78 4.4 1.28 6.37L12 17.05l-5.7 3.17 1.28-6.37L2.8 9.45l6.45-.75z" fill="currentColor"/></svg>,
  split: <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H12M12 12L6.5 6.5M12 12l-5.5 5.5" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  up: <svg viewBox="0 0 24 14" aria-hidden="true"><path d="M3 11.5l9-8.5 9 8.5" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/></svg>,
};

// ---- 1 · the manager's reminders ----
// what a manager keeps saying: [its words, its middle (stage px), its turn (degrees), its tone, a reminder (a bell)], in the order they fly out: four ways of guiding, then
// three reminders. Clear of the disc in the middle and of the words under
export const NUDGES = [
  ['Did You Restock?', 352, 190, -7, 'navy', false], ['Any Update?', 1232, 176, 6, 'white', false], ['Start With The Windows', 1236, 404, -5, 'soft', false], ['Who Is On Inventory?', 338, 414, 5, 'white', false],
  ['Reminder: Safety Check', 432, 632, 6, 'navy', true], ['Second Reminder', 1168, 624, -4, 'white', true], ['Is It Done Yet?', 800, 112, 2, 'soft', true],
];
// `sc`: {from, hub, pops: [a second a pill], gone, push, out} (the plan's seconds)
export function MotionNudges({sc, t}) {
  if (t < sc.from || t > sc.out) return null;
  const into = clamp((t - sc.push) / 0.3);                 // (the camera goes into the disc: what is drawn on it goes)
  const hub = spring((t - sc.hub) / 0.7), still = clamp((t - sc.gone) / 0.3), slash = clamp((t - sc.gone - 0.2) / 0.3);
  return <div className="rc-wam-scene" data-cut-part="The manager's reminders">
    {/* the megaphone's waves: three rings growing out of the disc, one after the other, for as long as it talks */}
    {[0, 1, 2].map(i => {
      const on = clamp((t - sc.hub - 0.35) / 0.3) * (1 - still), ph = ((((t - sc.hub) * 0.7 + i / 3) % 1) + 1) % 1, r = HUB.r + 10 + ph * 150;
      return on > 0.001 ? <i key={i} className="rc-wam-wave" style={{left: HUB.x - r, top: HUB.y - r, width: 2 * r, height: 2 * r, opacity: (on * (1 - ph) * 0.6).toFixed(3)}}/> : null;
    })}
    {NUDGES.map(([text, x, y, turn, tone, bell], i) => {
      const since = t - (sc.pops[i] ?? sc.pops.at(-1));
      if (since <= 0) return null;
      // it flies out of the megaphone to its place, turning (a spring); a reminder's bell rings; then gray, struck, falling (one after the other)
      const p = spring(since / 0.6), k = 0.3 + 0.7 * p, ring = bell && since < 0.9 ? Math.sin(since * 26) * 18 * (1 - since / 0.9) : 0;
      const gray = clamp((t - sc.gone - i * 0.03) / 0.22), strike = clamp((t - sc.gone - 0.04 - i * 0.03) / 0.22), fall = clamp((t - sc.gone - 0.3 - i * 0.03) / 0.42), drop = fall * fall;
      if (fall >= 1) return null;
      return <div key={text} className="rc-wam-nudge" data-cut-part={`Reminder ${text}`} style={{left: mix(HUB.x, x, k), top: mix(HUB.y, y, k) + drop * 230, opacity: clamp(since / 0.12) * (1 - clamp((fall - 0.35) / 0.6)),
        transform: `translate(-50%, -50%) rotate(${(turn + (1 - p) * 14 + drop * (i % 2 ? -20 : 20)).toFixed(2)}deg) scale(${mix(0.4, 1, p).toFixed(4)})`}}>
        <div className={`rc-wam-pill is-${tone}${bell ? ' is-bell' : ''}`} style={{'--wam-gray': gray.toFixed(3)}}>
          <em style={ring ? {transform: `rotate(${ring.toFixed(2)}deg)`} : undefined}>{bell ? ICON.bell : ICON.say}</em><span>{text}</span>
        </div>
        {strike > 0.001 ? <i className="rc-wam-strike" style={{transform: `scaleX(${strike.toFixed(3)})`}}/> : null}
      </div>;
    })}
    {/* the megaphone: a flat disc of the brand's blue; struck once the reminders have gone; the camera goes into it and its blue is the next backdrop */}
    <div className="rc-wam-hub" data-cut-part="Megaphone" style={{left: HUB.x - HUB.r, top: HUB.y - HUB.r, width: 2 * HUB.r, height: 2 * HUB.r, opacity: clamp((t - sc.hub) / 0.12), transform: `scale(${mix(0.3, 1, hub).toFixed(4)})`}}>
      <span style={{opacity: 1 - into, transform: `rotate(${(-8 + Math.sin((t - sc.hub) * 9) * 4 * (1 - still)).toFixed(2)}deg)`}}>{ICON.megaphone}</span>
      {slash > 0.001 ? <svg className="rc-wam-slash" viewBox="0 0 100 100" aria-hidden="true" style={{opacity: 1 - into}}><path d="M24 24L76 76" pathLength="1" strokeDasharray="1" strokeDashoffset={(1 - slash).toFixed(4)}/></svg> : null}
    </div>
  </div>;
}

// ---- 2 · Taskmaverick's dial ----
// the missions it gives: [who, the mission, its hour, the pill's middle (stage px), where it is on the dial (degrees from 12 o'clock, clockwise)], in the order they pop
export const DIAL = {r: 214, hand: [124, 186],
  list: [['ben', 'Open The Store', '8:00', 1150, 142, 35], ['anna', 'Restock Shelves', '9:30', 1272, 372, 90], ['leo', 'Safety Check', '11:00', 1140, 604, 145],
    ['carla', 'Count Inventory', '1:00', 462, 604, 215], ['dan', 'Clean The Windows', '3:00', 326, 372, 270], ['ben', 'Check The Lights', '5:30', 446, 142, 325]]};
// `sc`: {from, logo, disc, pills: [a second a mission], bells: [the same], sweep: [from, to], out}
export function MotionDial({sc, t}) {
  if (t < sc.from || t > sc.out + 0.05) return null;
  const out = clamp((t - (sc.out - 0.4)) / 0.4), away = 1 - out * out;                        // (all of it goes into its middle as the phones come)
  const logo = spring((t - sc.logo) / 0.7), toDisc = clamp((t - sc.disc) / 0.35), disc = spring((t - sc.disc - 0.1) / 0.7), dial = clamp((t - sc.disc - 0.15) / 0.5);
  const swept = clamp((t - sc.sweep[0]) / (sc.sweep[1] - sc.sweep[0])), angle = inOut(swept) * 360, hand = clamp((t - sc.disc - 0.35) / 0.3);
  // (the second the hand passes a mission: where its angle is on the eased sweep)
  const passes = deg => { let lo = 0, hi = 1; for (let i = 0; i < 18; i++) { const m = (lo + hi) / 2; if (inOut(m) * 360 < deg) lo = m; else hi = m; } return sc.sweep[0] + lo * (sc.sweep[1] - sc.sweep[0]); };
  return <div className="rc-wam-scene" data-cut-part="Taskmaverick's dial" style={{opacity: 1 - out, transform: `scale(${mix(0.6, 1, away).toFixed(4)})`, transformOrigin: `${HUB.x}px ${HUB.y}px`}}>
    {/* the logo, white on the blue: it pops, then gives way to the disc where it stands, smaller as it goes */}
    <div className="rc-wam-logo" style={{left: HUB.x, top: HUB.y, opacity: clamp((t - sc.logo) / 0.15) * (1 - toDisc), transform: `translate(-50%, -50%) scale(${(mix(0.6, 1, logo) * mix(1, 0.55, toDisc)).toFixed(4)})`}}><Img src="/logo-light.svg" alt=""/></div>
    {/* the dial: a ring, twelve marks, a hand */}
    {dial > 0.001 ? <svg className="rc-wam-dial" viewBox="0 0 1600 900" aria-hidden="true" style={{opacity: dial, transform: `scale(${mix(0.7, 1, spring(dial)).toFixed(4)})`, transformOrigin: `${HUB.x}px ${HUB.y}px`}}>
      <circle cx={HUB.x} cy={HUB.y} r={DIAL.r}/>
      {Array.from({length: 12}, (_, i) => { const a = (i * 30 - 90) * Math.PI / 180, r0 = DIAL.r - (i % 3 ? 14 : 24), r1 = DIAL.r - 6; return <path key={i} className={i % 3 ? undefined : 'is-big'} d={`M${(HUB.x + r0 * Math.cos(a)).toFixed(1)} ${(HUB.y + r0 * Math.sin(a)).toFixed(1)}L${(HUB.x + r1 * Math.cos(a)).toFixed(1)} ${(HUB.y + r1 * Math.sin(a)).toFixed(1)}`}/>; })}
      {hand > 0.001 ? <g opacity={hand} transform={`rotate(${angle.toFixed(2)} ${HUB.x} ${HUB.y})`}><path className="is-hand" d={`M${HUB.x} ${HUB.y - DIAL.hand[0]}L${HUB.x} ${HUB.y - DIAL.hand[1]}`}/><circle className="is-tip" cx={HUB.x} cy={HUB.y - DIAL.hand[1]} r="9"/></g> : null}
    </svg> : null}
    <div className="rc-wam-disc" style={{left: HUB.x - HUB.r, top: HUB.y - HUB.r, width: 2 * HUB.r, height: 2 * HUB.r, opacity: clamp((t - sc.disc - 0.1) / 0.12), transform: `scale(${mix(0.3, 1, disc).toFixed(4)})`}}><Img src="/mission-logo.png" alt=""/></div>
    {DIAL.list.map(([who, text, hour, x, y, deg], i) => {
      const since = t - sc.pills[i];
      if (since <= 0) return null;
      // it flies out of the middle to its place (a spring); its bell pops and rings; the hand passes: a green check in the bell's place
      const p = spring(since / 0.6), k = 0.3 + 0.7 * p, rung = t - sc.bells[i], bell = spring(rung / 0.45), ring = rung > 0 && rung < 0.8 ? Math.sin(rung * 28) * 20 * (1 - rung / 0.8) : 0;
      const done = t - passes(deg), check = spring(done / 0.5);
      return <div key={text} className="rc-wam-task" data-cut-part={`Mission ${text}`} style={{left: mix(HUB.x, x, k), top: mix(HUB.y, y, k), opacity: clamp(since / 0.12), transform: `translate(-50%, -50%) scale(${mix(0.3, 1, p).toFixed(4)})`}}>
        <Img src={AVATAR[who]} alt=""/><span>{text}</span><u>{hour}</u>
        {rung > 0 && done < 0.2 ? <b className="is-bell" style={{opacity: 1 - clamp(done / 0.2), transform: `scale(${bell.toFixed(4)}) rotate(${ring.toFixed(2)}deg)`}}>{ICON.bell}</b> : null}
        {done > 0 ? <b className="is-check" style={{transform: `scale(${check.toFixed(4)})`}}>{ICON.check}</b> : null}
      </div>;
    })}
  </div>;
}

// ---- 3 · the day of three people ----
const DAY = 7.6;        // (the day's length, in the tasks' units: the track's width; components/remotion/WorkflowCut.jsx `ShiftArt`, the same day)
const GAP_LEFT = 0.08;  // (what is left of an idle gap once closed)
const TRACK = {x: 330, w: 1090, y: i => 152 + i * 182, h: 96, face: {x: 186, s: 92}};
// `sh`: the plan's `shifts` {op, rows: [{in}], close (how far the idle gaps have closed, 0 to 1), more: [how far each added task has come]}
export function MotionDay({sh}) {
  const u = TRACK.w / DAY, e = inOut(sh.close);
  return <div className="rc-wam-scene" data-cut-part="Day">
    {SHIFTS.map((r, i) => {
      const rin = sh.rows[i].in, came = spring(rin), n = r.tasks.length;
      let x = 0;
      const blocks = [];
      r.tasks.forEach(([len, shade], j) => {
        // (the tasks pop along the day, one after the other, as the row comes)
        const p = spring(clamp(rin * (n + 1.5) - j * 0.8) / 1);
        blocks.push(<i key={`t${j}`} className={`rc-wam-do is-t${shade}`} style={{left: x * u, width: len * u - 6, opacity: clamp(rin * (n + 1.5) - j * 0.8), transform: `scale(${mix(0.6, 1, p).toFixed(4)})`}}/>);
        x += len;
        if (j < r.gaps.length) {
          const g = mix(r.gaps[j], GAP_LEFT, e);
          if (g > GAP_LEFT + 0.02) blocks.push(<i key={`g${j}`} className="rc-wam-idle" style={{left: x * u, width: g * u - 6, opacity: (clamp((g - GAP_LEFT) / 0.25) * clamp(rin * 2 - 1)).toFixed(3)}}>{g * u > 62 ? <b>Idle</b> : null}</i>);
          x += g;
        }
      });
      r.more.forEach(([len], j) => { const p = sh.more[j]; x += GAP_LEFT; if (p > 0) blocks.push(<i key={`m${j}`} className="rc-wam-do is-more" style={{left: x * u, width: len * u - 6, opacity: clamp(p / 0.4).toFixed(3), transform: `scale(${mix(0.5, 1, spring(clamp(p))).toFixed(4)})`}}/>); x += len; });
      return <div key={r.who} className="rc-wam-row" data-cut-part={`Day ${r.name}`} style={{top: TRACK.y(i), opacity: clamp(rin * 2.5).toFixed(3), transform: `translateY(${((1 - came) * 40).toFixed(2)}px)`}}>
        <span className="rc-wam-who" style={{left: TRACK.face.x, width: TRACK.face.s}}><Img src={AVATAR[r.who]} alt="" style={{width: TRACK.face.s, height: TRACK.face.s}}/><b>{r.name}</b></span>
        <div className="rc-wam-track" style={{left: TRACK.x, width: TRACK.w, height: TRACK.h}}>{blocks}</div>
      </div>;
    })}
  </div>;
}

// ---- 4 · the team's scoreboard ----
// the card at the tablet's right (stage px; the tablet is moved to the left by the plan's `LEFT_CAM`), a row a person; `sum`: where a row's total is, from the card's left
const BOARD = {x: 1108, y: 152, w: 440, top: 56, row: 68, pitch: 76, sum: 376};
// `sc`: {from, on, gains: [{id, who, pts, at, dur}], top, win, end, out, startOf(id, t)} (the plan's seconds; `startOf`: where a mission's points are on the tablet)
export function MotionScore({sc, t}) {
  if (t < sc.from || t > sc.out) return null;
  const on = spring((t - sc.on) / 0.7), out = clamp((t - sc.end) / (sc.out - sc.end)), swap = inOut(clamp((t - sc.top) / 0.45)), won = spring((t - sc.win) / 0.6);
  const gainOf = who => sc.gains.find(g => g.who === who), landed = g => clamp((t - g.at - g.dur) / 0.28);
  // the places once the points are counted (more points, higher; the same: as they were)
  const final = SCORE.map(([who, , had]) => had + (gainOf(who)?.pts ?? 0)), placeOf = i => final.filter((p, j) => p > final[i] || (p === final[i] && j < i)).length;
  const yOf = place => BOARD.top + place * BOARD.pitch;
  return <div className="rc-wam-scene" data-cut-part="Scoreboard">
    <div className="rc-wam-score" style={{left: BOARD.x, top: BOARD.y, width: BOARD.w, height: BOARD.top + SCORE.length * BOARD.pitch + 14, opacity: clamp((t - sc.on) / 0.15) * (1 - out),
      transform: `translateX(${((1 - on) * 70).toFixed(2)}px) scale(${(mix(0.82, 1, on) * mix(1, 0.92, out)).toFixed(4)})`}}>
      <b className="rc-wam-cup" style={{transform: `translate(-50%, -50%) scale(${spring((t - sc.on - 0.15) / 0.6).toFixed(4)}) rotate(${((1 - on) * -18).toFixed(2)}deg)`}}>{ICON.trophy}</b>
      {SCORE.map(([who, name, had], i) => {
        const g = gainOf(who), got = g ? landed(g) : 0, place = mix(i, placeOf(i), swap), first = placeOf(i) === 0, lift = placeOf(i) < i ? Math.sin(Math.PI * swap) : 0;
        const came = spring((t - sc.on - 0.12 - i * 0.06) / 0.5), bump = g ? Math.sin(Math.PI * clamp((t - g.at - g.dur) / 0.4)) : 0, star = first ? won : 0;
        return <div key={who} className="rc-wam-rank" data-cut-part={`Score ${name}`} style={{top: yOf(place), height: BOARD.row, zIndex: lift > 0.01 ? 3 : 1, opacity: clamp((t - sc.on - 0.12 - i * 0.06) / 0.15),
          '--wam-won': star.toFixed(3), transform: `translateX(${((1 - came) * 40).toFixed(2)}px) scale(${(1 + lift * 0.05 + star * 0.03).toFixed(4)})`}}>
          <i>{star > 0.5 ? <em style={{transform: `scale(${star.toFixed(4)}) rotate(${((1 - star) * -70).toFixed(2)}deg)`}}>{ICON.star}</em> : Math.round(place) + 1}</i>
          <Img src={AVATAR[who]} alt=""/><span>{name}</span>
          <u style={{transform: `scale(${(1 + bump * 0.28).toFixed(4)})`}}>{Math.round(had + (g ? g.pts * got : 0))}</u>
        </div>;
      })}
    </div>
    {/* a mission's points fly from its card on the tablet to the total of who did it: out of the badge, over an arc, into the total */}
    {sc.gains.map(g => {
      const p = clamp((t - g.at) / g.dur), i = SCORE.findIndex(r => r[0] === g.who), from = sc.startOf(g.id, t);
      if (p <= 0 || p >= 1 || !from) return null;
      const e = inOut(p), to = {x: BOARD.x + BOARD.sum, y: BOARD.y + yOf(mix(i, placeOf(i), swap)) + BOARD.row / 2};
      return <b key={g.id} className="rc-wam-gain" data-cut-part={`Points ${g.pts}`} style={{left: mix(from.x, to.x, e), top: mix(from.y, to.y, e) - Math.sin(Math.PI * p) * 70, opacity: clamp(p / 0.1) * clamp((1 - p) / 0.12),
        transform: `translate(-50%, -50%) scale(${mix(0.45, 1, clamp(p / 0.25)).toFixed(4)})`}}>+{g.pts}</b>;
    })}
  </div>;
}

// ---- 5 · a process that builds itself ----
// its missions [id, the middle (stage px), when it pops (0 to 1 of the build), how it ends: 'done' (checked), 'off' (the outcome not taken), a 'cond' is the condition's
// diamond], clear of the title in the middle; its lines [the path, drawn from .. to (0 to 1 of the build), 'off': to the outcome not taken]
const NODE = {w: 172, h: 62};
const FLOW = {
  nodes: [['a', 236, 158, 0], ['b1', 540, 84, 0.17], ['b2', 540, 158, 0.19], ['b3', 540, 232, 0.21], ['c', 850, 158, 0.36], ['d', 1150, 158, 0.47], ['e', 1150, 722, 0.68],
    ['f', 860, 722, 0.77, 'cond'], ['g1', 560, 668, 0.88, 'done'], ['g2', 560, 776, 0.9, 'off'], ['h', 262, 668, 0.99]],
  lines: [['M322 158C388 158 388 84 454 84', 0.06, 0.17], ['M322 158H454', 0.06, 0.17], ['M322 158C388 158 388 232 454 232', 0.06, 0.17],
    ['M626 84C695 84 695 158 764 158', 0.25, 0.36], ['M626 158H764', 0.25, 0.36], ['M626 232C695 232 695 158 764 158', 0.25, 0.36],
    ['M936 158H1064', 0.4, 0.47], ['M1236 158H1418A42 42 0 0 1 1460 200V680A42 42 0 0 1 1418 722H1236', 0.5, 0.68], ['M1064 722H916', 0.71, 0.77],
    ['M804 722C739 722 711 668 646 668', 0.8, 0.88], ['M804 722C739 722 711 776 646 776', 0.8, 0.9, 'off'], ['M474 668H348', 0.93, 0.99]],
};
// `sc`: {from, at, built, out, gone} (the plan's seconds: the build runs from `at` to `built`, then it stays alive until the title goes)
export function MotionFlow({sc, t}) {
  if (t < sc.from || t > sc.gone) return null;
  const f = clamp((t - sc.at) / (sc.built - sc.at)), len = sc.built - sc.at, out = clamp((t - sc.out) / (sc.gone - sc.out)), drift = 1 + 0.03 * clamp((t - sc.from) / (sc.gone - sc.from));
  const since = at => t - (sc.at + at * len);  // (seconds since a moment of the build)
  return <div className="rc-wam-scene" data-cut-part="Process" style={{opacity: 1 - out, transform: `scale(${drift.toFixed(4)})`, transformOrigin: '800px 450px'}}>
    <svg className="rc-wam-flow" viewBox="0 0 1600 900" aria-hidden="true">
      {FLOW.lines.map(([d, a, b, off], i) => {
        const p = clamp((f - a) / (b - a));
        if (p <= 0) return null;
        // the line is drawn, then yellow dots run along it for as long as the process is alive (not to the outcome that is not taken)
        return <g key={i} className={off ? 'is-off' : undefined}>
          <path d={d} pathLength="1" strokeDasharray="1" strokeDashoffset={(1 - inOut(p)).toFixed(4)}/>
          {!off && p >= 1 ? <path className="is-dots" d={d} strokeDasharray="0.1 30" strokeDashoffset={(-((t - sc.at) * 70) % 30.1).toFixed(2)} opacity={clamp(since(b) / 0.3).toFixed(3)}/> : null}
        </g>;
      })}
    </svg>
    {FLOW.nodes.map(([id, x, y, at, kind]) => {
      const s0 = since(at);
      if (s0 <= 0) return null;
      const p = spring(s0 / 0.55), end = since(0.93), done = kind === 'done' ? spring(end / 0.5) : 0, off = kind === 'off' ? clamp(end / 0.3) : 0;
      if (kind === 'cond') return <div key={id} className="rc-wam-cond" data-cut-part="Condition" style={{left: x, top: y, opacity: clamp(s0 / 0.12), transform: `translate(-50%, -50%) rotate(45deg) scale(${mix(0.3, 1, p).toFixed(4)})`}}><em>{ICON.split}</em></div>;
      return <div key={id} className="rc-wam-node" data-cut-part="Mission of the process" style={{left: x, top: y, width: NODE.w, height: NODE.h, opacity: clamp(s0 / 0.12) * (1 - off * 0.55), transform: `translate(-50%, -50%) scale(${mix(0.3, 1, p).toFixed(4)})`}}>
        <Img src="/mission-logo.png" alt=""/><span><i/><i/></span>
        {done > 0 ? <b style={{transform: `scale(${done.toFixed(4)})`}}>{ICON.check}</b> : null}
      </div>;
    })}
  </div>;
}

// ---- 6 · the team takes the lead ----
const LEAD = {boss: {x: 800, y: 162, r: 66}, y: 738, s: 100, xs: [400, 600, 800, 1000, 1200], who: ['carla', 'ben', 'anna', 'dan', 'leo'], ups: [662, 634, 606]};
// `sc`: {from, boss, up, no, lead, out, gone} (the plan's seconds)
export function MotionRise({sc, t}) {
  if (t < sc.from || t > sc.gone) return null;
  const out = clamp((t - sc.out) / (sc.gone - sc.out)), drift = 1 + 0.03 * clamp((t - sc.from) / (sc.gone - sc.from));
  const boss = spring((t - sc.boss) / 0.7), no = clamp((t - sc.no) / 0.3), slash = clamp((t - sc.no - 0.05) / 0.3), {x: bx, y: by, r} = LEAD.boss;
  return <div className="rc-wam-scene" data-cut-part="The team takes the lead" style={{opacity: 1 - out, transform: `scale(${drift.toFixed(4)})`, transformOrigin: '800px 450px'}}>
    {/* the megaphone's waves, for as long as it talks */}
    {[0, 1, 2].map(i => {
      const on = clamp((t - sc.boss - 0.35) / 0.3) * (1 - no), ph = ((((t - sc.boss) * 0.7 + i / 3) % 1) + 1) % 1, w = r + 8 + ph * 84;
      return on > 0.001 ? <i key={i} className="rc-wam-wave is-light" style={{left: bx - w, top: by - w, width: 2 * w, height: 2 * w, opacity: (on * (1 - ph) * 0.7).toFixed(3)}}/> : null;
    })}
    <div className="rc-wam-boss" data-cut-part="Megaphone" style={{left: bx - r, top: by - r, width: 2 * r, height: 2 * r, opacity: clamp((t - sc.boss) / 0.12), '--wam-gray': no.toFixed(3),
      transform: `translateY(${(no * -10).toFixed(2)}px) scale(${(mix(0.3, 1, boss) * mix(1, 0.86, no)).toFixed(4)})`}}>
      <span style={{transform: `rotate(${(-8 + Math.sin((t - sc.boss) * 9) * 4 * (1 - no)).toFixed(2)}deg)`}}>{ICON.megaphone}</span>
      {slash > 0.001 ? <svg className="rc-wam-slash is-light" viewBox="0 0 100 100" aria-hidden="true"><path d="M20 20L80 80" pathLength="1" strokeDasharray="1" strokeDashoffset={(1 - slash).toFixed(4)}/></svg> : null}
    </div>
    {LEAD.xs.map((x, i) => {
      const s0 = t - sc.up - i * 0.09;
      if (s0 <= 0) return null;
      // each of them pops up from under; yellow arrows rise from them, a wave going up; once the megaphone is struck they stand a little higher, checked
      const p = spring(s0 / 0.6), led = t - sc.lead - i * 0.07, up = spring(led / 0.5);
      return <div key={i} className="rc-wam-lead" data-cut-part={`Team ${LEAD.who[i]}`} style={{left: x, top: LEAD.y - up * 14 + (1 - p) * 80, opacity: clamp(s0 / 0.12)}}>
        {LEAD.ups.map((y, k) => {
          const a = clamp((s0 - 0.3 - k * 0.1) / 0.2), wave = 0.5 + 0.5 * Math.sin(2 * Math.PI * ((t - sc.up) * 1.1 - k * 0.24 - i * 0.08));
          return a > 0.001 ? <em key={k} style={{top: y - LEAD.y, opacity: (a * mix(mix(0.28, 1, wave), 1, clamp(led / 0.3))).toFixed(3)}}>{ICON.up}</em> : null;
        })}
        <Img src={AVATAR[LEAD.who[i]]} alt="" style={{width: LEAD.s, height: LEAD.s, transform: `translate(-50%, -50%) scale(${mix(0.4, 1, p).toFixed(4)})`}}/>
        {led > 0 ? <b style={{transform: `scale(${up.toFixed(4)})`}}>{ICON.check}</b> : null}
      </div>;
    })}
  </div>;
}
// ---- THE THREE SHORTER VIDEOS' TWO TITLES (the user, 2026-12-09: "do the same to workflow, split it to three", then "yes sure" to a title card on the second and the
// third; the layout 'narrator-motion-split', lib/remotion/workflowCut.mjs `SPLIT_TITLES`, `motionScenes`). A drawing round each, in the room over and under the title,
// NO WORDS, as `MotionFlow` and `MotionRise` are ----
// 7 · EVERY CONTRIBUTION, MEASURED AND RECOGNIZED: three missions over the title, who did each under it; "measured": the product's green timer pops on each mission and
//     counts (real seconds); "recognized": a yellow star on each person, a ring going out of it
const MEAS = {xs: [380, 800, 1220], y: 146, ty: 232, fy: 676, s: 108, who: ['ben', 'anna', 'carla'], base: [252, 167, 365]};
const two = n => String(n).padStart(2, '0'), clockOf = s => `00:${two(Math.floor(s / 60))}:${two(s % 60)}`;
// `sc`: {from, nodes, faces, timers, stars, out, gone} (the plan's seconds)
export function MotionMeasure({sc, t}) {
  if (t < sc.from || t > sc.gone) return null;
  const out = clamp((t - sc.out) / Math.max(0.05, sc.gone - sc.out)), drift = 1 + 0.03 * clamp((t - sc.from) / (sc.gone - sc.from));
  return <div className="rc-wam-scene" data-cut-part="Every contribution, measured and recognized" style={{opacity: 1 - out, transform: `scale(${drift.toFixed(4)})`, transformOrigin: '800px 450px'}}>
    {MEAS.xs.map((x, i) => {
      const n = t - sc.nodes - i * 0.1, f = t - sc.faces - i * 0.1, tm = t - sc.timers - i * 0.12, star = t - sc.stars - i * 0.14, p = spring(f / 0.6), ring = clamp(star / 0.7), r = MEAS.s / 2 + 4 + ring * 34;
      return <Fragment key={i}>
        {n > 0 ? <div className="rc-wam-node" data-cut-part="Mission" style={{left: x, top: MEAS.y, width: NODE.w, height: NODE.h, opacity: clamp(n / 0.12), transform: `translate(-50%, -50%) scale(${mix(0.3, 1, spring(n / 0.55)).toFixed(4)})`}}>
          <Img src="/mission-logo.png" alt=""/><span><i/><i/></span>
        </div> : null}
        {tm > 0 ? <div className="rc-wam-timer" data-cut-part="Timer" style={{left: x, top: MEAS.ty, opacity: clamp(tm / 0.12), transform: `translate(-50%, -50%) scale(${mix(0.4, 1, spring(tm / 0.5)).toFixed(4)})`}}>{clockOf(MEAS.base[i] + Math.floor(tm))}</div> : null}
        {f > 0 ? <div className="rc-wam-lead" data-cut-part={`Team ${MEAS.who[i]}`} style={{left: x, top: MEAS.fy + (1 - p) * 70, opacity: clamp(f / 0.12)}}>
          {star > 0 && ring < 1 ? <i className="rc-wam-ring" style={{left: -r, top: -r, width: 2 * r, height: 2 * r, opacity: (1 - ring).toFixed(3)}}/> : null}
          <Img src={AVATAR[MEAS.who[i]]} alt="" style={{width: MEAS.s, height: MEAS.s, transform: `translate(-50%, -50%) scale(${mix(0.4, 1, p).toFixed(4)})`}}/>
          {star > 0 ? <b className="is-star" style={{transform: `scale(${spring(star / 0.5).toFixed(4)})`}}>{ICON.star}</b> : null}
        </div> : null}
      </Fragment>;
    })}
  </div>;
}

// 8 · WORK PLANNED, THEN POSTED BY ITSELF: over the title a day as a white track with its hours ticked; "planned": a block of work lands in each part of the day; "posted":
//     under the title a line is drawn from left to right and a mission pops on it under each block, one after the other, the block over it beating once; yellow dots
//     run along the line for as long as it stays
const PLANNED = {xs: [350, 650, 950, 1250], track: {x: 200, y: 108, w: 1200, h: 84}, tones: ['navy', 'blue', 'soft', 'navy'], widths: [236, 190, 250, 208], y: 690, line: 'M170 690H1430'};
// `sc`: {from, strip, slots, posts, out, gone} (the plan's seconds)
export function MotionPost({sc, t}) {
  if (t < sc.from || t > sc.gone) return null;
  const P = PLANNED, T = P.track, out = clamp((t - sc.out) / Math.max(0.05, sc.gone - sc.out)), drift = 1 + 0.03 * clamp((t - sc.from) / (sc.gone - sc.from));
  const strip = spring((t - sc.strip) / 0.6), line = inOut(clamp((t - sc.posts) / 0.9)), run = t - sc.posts - 0.9;
  return <div className="rc-wam-scene" data-cut-part="Work planned, then posted by itself" style={{opacity: 1 - out, transform: `scale(${drift.toFixed(4)})`, transformOrigin: '800px 450px'}}>
    {t > sc.strip ? <div className="rc-wam-plan" data-cut-part="The day" style={{left: T.x, top: T.y, width: T.w, height: T.h, opacity: clamp((t - sc.strip) / 0.12), transform: `scaleX(${mix(0.5, 1, strip).toFixed(4)})`}}>
      {[0, 1, 2, 3, 4, 5, 6, 7, 8].map(k => <u key={k} style={{left: 50 + (k * (T.w - 100)) / 8}}/>)}
      {P.xs.map((x, i) => {
        const s0 = t - sc.slots - i * 0.14;
        if (s0 <= 0) return null;
        const beat = clamp((t - sc.posts - 0.2 - i * 0.2) / 0.45), w = P.widths[i];
        return <i key={i} className={`is-${P.tones[i]}`} style={{left: x - T.x - w / 2, width: w, opacity: clamp(s0 / 0.1), transform: `translateY(${((1 - spring(s0 / 0.5)) * -46).toFixed(2)}px) scale(${(1 + 0.1 * Math.sin(Math.PI * beat)).toFixed(4)})`}}/>;
      })}
    </div> : null}
    <svg className="rc-wam-flow" viewBox="0 0 1600 900" aria-hidden="true">
      {line > 0 ? <path d={P.line} pathLength="1" strokeDasharray="1" strokeDashoffset={(1 - line).toFixed(4)}/> : null}
      {run > 0 ? <path className="is-dots" d={P.line} strokeDasharray="0.1 30" strokeDashoffset={(-((t - sc.posts) * 70) % 30.1).toFixed(2)} opacity={clamp(run / 0.3).toFixed(3)}/> : null}
    </svg>
    {P.xs.map((x, i) => {
      const s0 = t - sc.posts - 0.2 - i * 0.2;
      return s0 > 0 ? <div key={i} className="rc-wam-node" data-cut-part="Mission posted" style={{left: x, top: P.y, width: NODE.w, height: NODE.h, opacity: clamp(s0 / 0.12), transform: `translate(-50%, -50%) scale(${mix(0.3, 1, spring(s0 / 0.55)).toFixed(4)})`}}>
        <Img src="/mission-logo.png" alt=""/><span><i/><i/></span>
      </div> : null;
    })}
  </div>;
}
// 9 · THE TEAM TAKES ITS MISSIONS BY ITSELF, round the film's OPENING title in the first of the three shorter videos ("Success Is Optimized When Teams Take Initiatives On
//     Their Own"; the user, 2026-12-09: "add illustration to first title in first video: self-guided teams"; on the pale, in the split layout only: the film's own opening is
//     as it was). Under the title four missions wait in a row; at "teams" the team pops as a group between the title and them; at "take initiatives" each of them goes to a
//     mission BY ITSELF, one after the other, in a hop, and stands at its left end, clear of its logo; the mission is checked. Over the title four bars stand empty; each fills as its mission is
//     checked, each taller than the one before, and a star pops on the last: success. No words
const INIT = {xs: [350, 650, 950, 1250], y: 708, who: ['ben', 'anna', 'carla', 'leo'], from: [710, 770, 830, 890], fy: 596, s: [70, 58],
  bars: {xs: [716, 772, 828, 884], w: 40, base: 288, hs: [56, 92, 128, 168]}};
// `sc`: {from, nodes, bars, team, hops: [a second a person], hop, star, out, gone} (the plan's seconds)
export function MotionInitiative({sc, t}) {
  if (t < sc.from || t > sc.gone) return null;
  const I = INIT, Bz = I.bars, out = clamp((t - sc.out) / Math.max(0.05, sc.gone - sc.out)), ghost = clamp((t - sc.bars) / 0.3), star = t - sc.star;
  return <div className="rc-wam-scene" data-cut-part="The team takes its missions by itself" style={{opacity: 1 - out}}>
    <i className="rc-wam-base" style={{left: Bz.xs[0] - Bz.w / 2 - 16, top: Bz.base + 5, width: Bz.xs.at(-1) - Bz.xs[0] + Bz.w + 32, opacity: ghost.toFixed(3)}}/>
    {Bz.xs.map((x, i) => {
      const fill = inOut(clamp((t - sc.hops[i] - sc.hop - 0.08) / 0.45)), h = Bz.hs[i];
      return <div key={i} className="rc-wam-bar" style={{left: x - Bz.w / 2, top: Bz.base - h, width: Bz.w, height: h, opacity: ghost.toFixed(3)}}><i style={{transform: `scaleY(${fill.toFixed(4)})`}}/></div>;
    })}
    {star > 0 ? <b className="rc-wam-gold" style={{left: Bz.xs.at(-1), top: Bz.base - Bz.hs.at(-1) - 34, transform: `translate(-50%, -50%) scale(${spring(star / 0.5).toFixed(4)})`}}>{ICON.star}</b> : null}
    {I.xs.map((x, i) => {
      const n = t - sc.nodes - i * 0.08, done = t - sc.hops[i] - sc.hop - 0.05;
      return n > 0 ? <div key={i} className="rc-wam-node is-pale" data-cut-part="Mission" style={{left: x, top: I.y, width: NODE.w, height: NODE.h, opacity: clamp(n / 0.12), transform: `translate(-50%, -50%) scale(${(mix(0.3, 1, spring(n / 0.55)) * (1 + 0.06 * Math.sin(Math.PI * clamp(done / 0.35)))).toFixed(4)})`}}>
        <Img src="/mission-logo.png" alt=""/><span><i/><i/></span>
        {done > 0 ? <b style={{transform: `scale(${spring(done / 0.5).toFixed(4)})`}}>{ICON.check}</b> : null}
      </div> : null;
    })}
    {I.who.map((who, i) => {
      const f = t - sc.team - i * 0.07;
      if (f <= 0) return null;
      // (from the group to its mission: a hop, the face a little smaller once it stands at the mission's left end)
      const p = inOut(clamp((t - sc.hops[i]) / sc.hop)), x = mix(I.from[i], I.xs[i] - NODE.w / 2 - 20, p), y = mix(I.fy, I.y - 2, p) - Math.sin(Math.PI * p) * 46, s = mix(I.s[0], I.s[1], p);
      return <div key={who} className="rc-wam-lead" data-cut-part={`Team ${who}`} style={{left: x, top: y, zIndex: 3, opacity: clamp(f / 0.12)}}>
        <Img src={AVATAR[who]} alt="" style={{width: s, height: s, transform: `translate(-50%, -50%) scale(${mix(0.4, 1, spring(f / 0.55)).toFixed(4)})`}}/>
      </div>;
    })}
  </div>;
}
