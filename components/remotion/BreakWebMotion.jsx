'use client';
// BREAK AUTOMATION IN THE MOTION LOOK: its three scenes that are not the product (lib/remotion/motionCore.mjs; Training Innovation's Variation 7 is the model, and Auditing
// Effectively's scenes, components/remotion/AuditingWebMotion.jsx, are the nearest: the same capsules, tones and shadows).
//   1 · THE TEAM'S BREAKS, EACH IN ITS TURN, round the opening title ("Effective break management is key to business efficiency"; NO WORDS: a title alone in the middle gets a
//       drawing of what it says round it, the user's rule of 2026-12-03): the team's five faces pop over the title; as the title is read a break's badge hops from one to the
//       next, never two at once (who has it is lifted, a blue ring round the face); at "business efficiency" five bars rise under the title, one after the other, a yellow
//       arrow drawn over them
//   2 · THE MISSED BREAKS AND WHAT THEY COST ("Missing mandatory breaks can result in severe penalties, and legal liability"; every other telling types this line as a title
//       in the middle): a blue disc pops in the middle, a break's cup on it; four breaks fly out of it, each a person and the hour of the break (the film's own people and
//       hours); "breaks": each is struck in red, missed; "severe penalties": a red penalty pops under each; "legal liability": a legal notice drops under the disc and is
//       stamped in red. THE CAMERA GOES INTO THE DISC until it is the whole picture: its blue is the next scene's backdrop (the plan's camera)
//   8 · THE STAFFING LEVEL THAT HOLDS, under the closing title ("Optimal performance requires that staffing levels be properly managed and optimized"; NO WORDS): the
//       team's five faces in a row, a green mark of the staffing level under each; at "staffing levels" a break goes from one person to the next: whoever has it leaves
//       his mark empty, so four of five are always at work; at "optimized" a green check lands at the row's end
// All three are placed by the clock from the plan's beats (`look.motion.scenes`: lib/remotion/breakWebCut.mjs `motionScenes`). Classes: .rc-bam-* (BreakWebMotion.css).
import {Fragment} from 'react';
import {Img} from 'remotion';
import {clamp, mix} from '@/lib/remotion/cutCore.mjs';
import {inOut, spring} from '@/lib/remotion/motionCore.mjs';
import {HUB, PEOPLE} from '@/lib/remotion/breakWebCut.mjs';
import './BreakWebMotion.css';

const ICON = {
  // a break: a cup, its steam
  cup: <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.6 9.6h11.2v5a4.4 4.4 0 0 1-4.4 4.4H9a4.4 4.4 0 0 1-4.4-4.4z" fill="currentColor"/><path d="M15.8 10.9h1.5a2.3 2.3 0 0 1 0 4.6h-1.9" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round"/><path d="M8 3.4c-1 1.1 1 2 0 3.2M11.6 3.4c-1 1.1 1 2 0 3.2" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"/><path d="M4 21h12.4" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round"/></svg>,
  check: <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 12.5l4 4 8-9" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  cross: <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 7l10 10M17 7L7 17" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round"/></svg>,
  // a penalty: a coin
  coin: <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9.2" fill="currentColor"/><path d="M14.7 9.2c-.5-.9-1.5-1.4-2.7-1.4-1.6 0-2.8.8-2.8 2.1 0 2.9 5.8 1.3 5.8 4.2 0 1.3-1.3 2.1-3 2.1-1.4 0-2.5-.6-3-1.6M12 6.2v11.6" fill="none" stroke="#e0224e" strokeWidth="1.8" strokeLinecap="round"/></svg>,
  // the law: scales
  scales: <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.6v16.2M7.4 20h9.2M5.2 7.2h13.6" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round"/><path d="M5.2 7.4l-2.7 6.2a2.9 2.9 0 0 0 5.4 0zM18.8 7.4l-2.7 6.2a2.9 2.9 0 0 0 5.4 0z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"/></svg>,
};

// ---- 1 · the team's breaks, each in its turn (round the opening title; no words) ----
// five faces over the title; under it five bars on a line (stage px; the title itself is at about y 355 to 500, the captions under y 830)
export const RHYTHM = {who: ['ben', 'anna', 'leo', 'carla', 'dan'], xs: [480, 640, 800, 960, 1120], y: 196, s: 112, base: 736, bars: {xs: [656, 728, 800, 872, 944], w: 52, hs: [48, 74, 100, 128, 158]}};
// `sc`: {faces: [a second a face pops], hops: [a second the break's badge gets to each face], rest (the last break ends), bars: [a second a bar rises], arrow, out}
export function MotionRhythm({sc, t}) {
  if (t > sc.out + 0.35) return null;
  const R = RHYTHM, away = 1 - clamp((t - sc.out) / 0.3), HOP = 0.3;
  // the break's badge: on the first face at the first hop, then from a face to the next on a small arc; it goes as the last break ends
  const leg = sc.hops.findLastIndex(at => t >= at), hop = leg > 0 ? inOut(clamp((t - sc.hops[leg]) / HOP)) : 1;
  const bx = leg < 0 ? R.xs[0] : leg === 0 ? R.xs[0] : mix(R.xs[leg - 1], R.xs[leg], hop), lift = leg > 0 ? Math.sin(Math.PI * hop) * 46 : 0;
  const badge = leg < 0 ? 0 : spring((t - sc.hops[0]) / 0.5) * (1 - clamp((t - sc.rest) / 0.25));
  // the bars' line, and the arrow over them (drawn from its start to its end)
  const line = clamp((t - sc.bars[0] + 0.15) / 0.4), drawn = inOut(clamp((t - sc.arrow) / 0.75)), x0 = R.bars.xs[0] - 58, x1 = R.bars.xs.at(-1) + 58;
  return <div className="rc-bam-scene" data-cut-part="Breaks in turn" style={{opacity: away.toFixed(3)}}>
    {R.xs.map((x, i) => {
      const since = t - sc.faces[i];
      if (since <= 0) return null;
      // who is on break: from the badge's landing to the next hop's start
      const end = i < 4 ? sc.hops[i + 1] : sc.rest, on = clamp((t - sc.hops[i] - (i ? HOP * 0.7 : 0)) / 0.2) * (1 - clamp((t - end) / 0.2));
      return <div key={i} className="rc-bam-face" style={{left: x - R.s / 2, top: R.y - R.s / 2 - 12 * on, width: R.s, height: R.s, opacity: clamp(since / 0.12), transform: `scale(${(mix(0.4, 1, spring(since / 0.6)) * (1 + 0.06 * on)).toFixed(4)})`, '--bam-on': on.toFixed(3)}}>
        <Img src={PEOPLE[R.who[i]].src} alt=""/>
      </div>;
    })}
    {badge > 0.001 && <b className="rc-bam-badge" style={{left: bx + R.s * 0.36 - 27, top: R.y - R.s * 0.5 - 22 - lift, transform: `scale(${badge.toFixed(4)})`}}>{ICON.cup}</b>}
    {line > 0 && <i className="rc-bam-line" style={{left: x0, top: R.base, width: (x1 - x0) * line}}/>}
    {R.bars.xs.map((x, i) => {
      const up = spring((t - sc.bars[i]) / 0.6);
      return up > 0.001 ? <i key={i} className="rc-bam-bar" style={{left: x - R.bars.w / 2, top: R.base - R.bars.hs[i] * up, width: R.bars.w, height: R.bars.hs[i] * up, '--bam-n': i}}/> : null;
    })}
    {drawn > 0.001 && <svg className="rc-bam-arrow" viewBox="0 0 1600 900" aria-hidden="true">
      <path className="is-under" d="M612 662 C 716 648, 846 614, 990 544" pathLength="1" strokeDasharray="1" strokeDashoffset={(1 - drawn).toFixed(4)}/>
      <path d="M612 662 C 716 648, 846 614, 990 544" pathLength="1" strokeDasharray="1" strokeDashoffset={(1 - drawn).toFixed(4)}/>
      {drawn > 0.9 && <g transform={`translate(990 544) rotate(-26) scale(${spring((drawn - 0.9) / 0.1).toFixed(4)})`}><path className="is-head" d="M-16 -19 L20 0 L-16 19 Z"/></g>}
    </svg>}
  </div>;
}

// ---- 2 · the missed breaks and what they cost ----
// four breaks round the disc: where each lands (its middle), its angle, where its penalty hangs (stage px; the key words are under y 760)
const MISS = [
  {who: 'ben', at: '12:00 PM', x: 352, y: 190, r: -5},
  {who: 'anna', at: '12:05 PM', x: 1248, y: 184, r: 5},
  {who: 'leo', at: '12:10 PM', x: 322, y: 424, r: 4},
  {who: 'carla', at: '12:40 PM', x: 1278, y: 428, r: -4},
];
const NOTICE = {x: 800, y: 616, w: 300, h: 150};
// `sc`: {from, hub, pills: [4], missed: [4], fines: [4], doc, stamp, push, out}
export function MotionPenalties({sc, t}) {
  if (t < sc.from || t >= sc.out) return null;
  const into = clamp((t - sc.push) / 0.3), rest = 1 - clamp((t - sc.push) / 0.35), hub = spring((t - sc.hub) / 0.6);
  const down = spring((t - sc.doc) / 0.6), hit = t - sc.stamp;
  return <div className="rc-bam-scene" data-cut-part="Missed breaks">
    {MISS.map((m, i) => {
      const since = t - sc.pills[i];
      if (since <= 0) return null;
      const out = spring(since / 0.65), late = clamp((t - sc.missed[i]) / 0.3), x = mix(HUB.x, m.x, out), y = mix(HUB.y, m.y, out), fine = t - sc.fines[i];
      return <div key={m.who} className="rc-bam-miss" style={{left: x, top: y, opacity: (clamp(since / 0.12) * rest).toFixed(3), transform: `translate(-50%, -50%) rotate(${(m.r * out).toFixed(2)}deg) scale(${mix(0.4, 1, out).toFixed(4)})`, '--bam-late': late.toFixed(3)}}>
        <div className="rc-bam-pill">
          <Img src={PEOPLE[m.who].src} alt=""/>
          <span>{PEOPLE[m.who].name}</span>
          <u>{ICON.cup}{m.at}</u>
          <i style={{width: `${(late * 100).toFixed(1)}%`}}/>
        </div>
        {late > 0 && <b className="rc-bam-no" style={{transform: `scale(${spring((t - sc.missed[i]) / 0.5).toFixed(4)})`}}>{ICON.cross}</b>}
        {fine > 0 && <em className="rc-bam-fine" style={{opacity: clamp(fine / 0.12), transform: `translateX(-50%) rotate(${(-m.r * 1.4).toFixed(2)}deg) scale(${mix(0.4, 1, spring(fine / 0.55)).toFixed(4)})`}}>{ICON.coin}Penalty</em>}
      </div>;
    })}
    {t > sc.doc && <div className="rc-bam-notice" style={{left: NOTICE.x - NOTICE.w / 2, top: NOTICE.y - NOTICE.h / 2 - (1 - down) * 46, width: NOTICE.w, height: NOTICE.h, opacity: (clamp((t - sc.doc) / 0.15) * rest).toFixed(3), transform: `rotate(${mix(-7, -2.5, down).toFixed(2)}deg)`}}>
      <header>{ICON.scales}<b>Legal Notice</b></header>
      <i/><i/><i className="is-short"/>
      {hit > 0 && <strong style={{opacity: clamp(hit / 0.08), transform: `rotate(-13deg) scale(${mix(2.3, 1, spring(hit / 0.32)).toFixed(4)})`}}>!</strong>}
    </div>}
    {hub > 0.001 && <div className="rc-bam-hub" style={{left: HUB.x - HUB.r, top: HUB.y - HUB.r, width: HUB.r * 2, height: HUB.r * 2, transform: `scale(${mix(0.3, 1, hub).toFixed(4)})`, opacity: clamp((t - sc.hub) / 0.12)}}>
      <span style={{opacity: (1 - into).toFixed(3)}}>{ICON.cup}</span>
    </div>}
  </div>;
}

// ---- 8 · the staffing level that holds (under the closing title, which stands under the logo, about y 270 to 560; no words) ----
// five faces in a row, a mark of the level under each, the check at the row's end (stage px)
export const LEVEL = {who: ['ben', 'anna', 'leo', 'carla', 'dan'], xs: [476, 626, 776, 926, 1076], y: 704, s: 100, mark: {y: 776, w: 122, h: 15}, check: {x: 1196, y: 724, s: 74}};
// `sc`: {from, faces: [a second a face pops], hops: [a second the break gets to each face], check}
export function MotionLevel({sc, t}) {
  if (t < sc.from) return null;
  const L = LEVEL, HOP = 0.3;
  // the break: on the first face at the first hop, then from a face to the next on a small arc; it stays on the last one
  const leg = sc.hops.findLastIndex(at => t >= at), hop = leg > 0 ? inOut(clamp((t - sc.hops[leg]) / HOP)) : 1;
  const bx = leg <= 0 ? L.xs[0] : mix(L.xs[leg - 1], L.xs[leg], hop), lift = leg > 0 ? Math.sin(Math.PI * hop) * 36 : 0;
  const badge = leg < 0 ? 0 : spring((t - sc.hops[0]) / 0.5), ok = t - sc.check;
  return <div className="rc-bam-scene" data-cut-part="Staffing level">
    {L.xs.map((x, i) => {
      const since = t - sc.faces[i];
      if (since <= 0) return null;
      // who is on break: from the break's landing to the next hop's start (the last one keeps it)
      const end = i < sc.hops.length - 1 ? sc.hops[i + 1] : Infinity, on = clamp((t - sc.hops[i] - (i ? HOP * 0.7 : 0)) / 0.2) * (1 - clamp((t - end) / 0.2)), up = spring(since / 0.6);
      return <Fragment key={i}>
        <div className="rc-bam-face is-level" style={{left: x - L.s / 2, top: L.y - L.s / 2 - 10 * on, width: L.s, height: L.s, opacity: clamp(since / 0.12), transform: `scale(${mix(0.4, 1, up).toFixed(4)})`, '--bam-on': on.toFixed(3)}}>
          <Img src={PEOPLE[L.who[i]].src} alt=""/>
        </div>
        <i className="rc-bam-mark" style={{left: x - L.mark.w / 2, top: L.mark.y, width: L.mark.w * clamp(since / 0.35), height: L.mark.h, '--bam-on': on.toFixed(3)}}/>
      </Fragment>;
    })}
    {badge > 0.001 && <b className="rc-bam-badge is-small" style={{left: bx + L.s * 0.36 - 24, top: L.y - L.s * 0.5 - 18 - lift, transform: `scale(${badge.toFixed(4)})`}}>{ICON.cup}</b>}
    {ok > 0 && <b className="rc-bam-ok" style={{left: L.check.x - L.check.s / 2, top: L.check.y - L.check.s / 2, width: L.check.s, height: L.check.s, opacity: clamp(ok / 0.1), transform: `scale(${mix(0.3, 1, spring(ok / 0.55)).toFixed(4)})`}}>
      <i style={{opacity: (clamp(ok / 0.15) * (1 - clamp((ok - 0.15) / 0.75))).toFixed(3), transform: `scale(${(1 + clamp(ok / 0.9) * 0.9).toFixed(4)})`}}/>
      {ICON.check}
    </b>}
  </div>;
}
