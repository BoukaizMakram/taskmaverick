'use client';
// Break Automation, a website video: a Remotion composition (1600 x 900 drawn, scaled to the video's size) made of the product's own pieces, each set by
// lib/remotion/breakWebCut.mjs as a function of the time (the script, the scenes and whose way each is: the top of that file). Played on the page Website videos
// (/storyboard?video=website-videos) by Remotion's Player and rendered by the Remotion project D:\Documents\Saas\videos (BA-Cut ...).
// Props (Remotion's input props): `words`, the words retyped ({key: text}, lib/remotion/cutWords.mjs), `hide`, the key of the text being retyped, `layout` ('narrator',
// 'narrator-motion'), `captions` (what the voice says at the bottom of the picture).
// The frame, the titles, the band, the outlines are every cut's (CutParts.jsx). The pieces:
//   - THE TEAM'S TABLET (MotionBoard `MotionTablet`: the board's own cards, popping and gliding by the clock, every timer said by the plan), seen through the tablet's own
//     camera (`camStyle`, the plan's `tabCamAt`: Workflow Automation's);
//   - THE PEOPLE at its left, who take the missions and sit on them (SectionParts `Crew`);
//   - THE SECTION THAT IS LIT, everything else dimmed (`Spot`: Workflow Automation's `ColumnSpot`, which that film keeps to itself; here each section has its own light, so
//     two can be lit while a mission goes from one to the other, and who waits at the tablet's left is lit with Open);
//   - THE WORK SCHEDULE (`Schedule`): a drawn card, this film's own, not a screen of the product: a row a person (shift, break hour, state), a clock, the counter of who is on
//     break and of who is working;
//   - "Limit reached" at the mission that could not be taken (`Refused`, measured on the board's card);
//   - the motion look's three drawn scenes (components/remotion/BreakWebMotion.jsx).
// THE MOBILE FILM (a vertical picture) is laid out in the mobile stage (`MobileBox`: the camera looks at that box and never moves): the tablet as wide as the stage, in the
// middle while it is alone, at the top when the schedule comes UNDER it; the people on its left bezel; a section is lit by the dimming alone (no camera).
// Classes of its own: .rc-ba-* (components/remotion/BreakWebCut.css).
import {useId, useLayoutEffect, useMemo, useRef} from 'react';
import {Img, useCurrentFrame, useVideoConfig} from 'remotion';
import {CutFrame, MobileBox} from './CutParts';
import {Crew, Layer} from './SectionParts';
import {MotionTablet} from './MotionBoard';
import {MotionLevel, MotionPenalties, MotionRhythm} from './BreakWebMotion'; // (the motion look's own drawn scenes: round the opening title, line 2, round the closing title)
import {LIMIT, SCHED, TAB, TEAM, makeBreakWebCut} from '@/lib/remotion/breakWebCut.mjs';
import {ANCHOR, CUT_W, POP, clamp, mix} from '@/lib/remotion/cutCore.mjs';
import {layerMotion} from '@/lib/remotion/motionCore.mjs';
import {TABLET as TABLET_PX} from '@/lib/remotion/efficiencyCut.mjs'; // (the tablet as the site draws it: its box and its frame in it, for the mobile film's tablet)
import {MOBILE, isMobile} from '@/lib/remotion/mobileCore.mjs';
import '../EfficiencyStoryDemo.css';       // (the films' shared pieces the board leans on, as the other films import them)
import '../ImprovedQualityDemo.css';
import '../ImprovedQualityV2Demo.css';
import '../LiveOversightDemo.css';
import '../EfficiencyV2Demo.css';
import '../web/web.css';
import '../sections/sections.css';
import '../sections/sectionStyles';
import './BreakWebCut.css';

// a camera {fx, fy, z} on a layer drawn in the stage's own px: what is at (fx, fy) comes to the middle of the room (cutCore `ANCHOR`), `z` times bigger (efficiencyCut `view`)
const STILL = {fx: ANCHOR.x, fy: ANCHOR.y, z: 1};
const camStyle = c => ({position: 'absolute', inset: 0, transformOrigin: '0 0', transform: c.z === 1 && c.fx === ANCHOR.x && c.fy === ANCHOR.y ? 'none' : `translate(${(ANCHOR.x - c.fx * c.z).toFixed(2)}px, ${(ANCHOR.y - c.fy * c.z).toFixed(2)}px) scale(${c.z.toFixed(4)})`});

// ---- where the mobile film puts things (the film's px, in the mobile stage `MOBILE.frame`: x 370 to 1230, y 6 to 1106) ----
const MOB = (() => {
  const F = MOBILE.frame, full = (F.w * TABLET_PX.w) / TABLET_PX.frame.w, SMALL = 0.9, GAP = 24, TOP = 8; // (`full`: the tablet's box, so that its frame is as wide as the stage)
  const frameH = w => (TABLET_PX.frame.h * w) / TABLET_PX.w, small = full * SMALL, top = F.y + TOP, mid = F.y + (F.h - frameH(full)) / 2;
  const k = Math.min(1.5, (F.y + F.h - (top + frameH(small) + GAP)) / SCHED.h, F.w / SCHED.w);
  return {
    // the tablet: as wide as the stage, in its middle, while it is alone; at its top and a little smaller (`SMALL`) once the schedule is under it (`side`: 0 to 1)
    tab: side => { const q = clamp(side), w = mix(full, small, q), tk = w / TABLET_PX.w; return {x: F.x + (F.w - TABLET_PX.frame.w * tk) / 2 - TABLET_PX.frame.x * tk, y: mix(mid, top, q) - TABLET_PX.frame.y * tk, w}; },
    // the schedule, under the tablet, as big as the room left allows
    card: {x: F.x + (F.w - SCHED.w * k) / 2, y: top + frameH(small) + GAP, k},
  };
})();

const ICON = {
  calendar: <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.6" y="5.2" width="16.8" height="15.2" rx="2.6" fill="none" stroke="currentColor" strokeWidth="2"/><path d="M3.6 9.8h16.8M8 3.2v4M16 3.2v4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>,
  check: <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 12.5l4 4 8-9" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  lock: <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="10.4" width="14" height="10" rx="2.2" fill="currentColor"/><path d="M8.2 10.4V8a3.8 3.8 0 0 1 7.6 0v2.4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"/></svg>,
};

// ---- THE WORK SCHEDULE (a drawn card, not a screen of the product): a clock; a row a person: the face, the name over the shift, the hour of the break, its state
// (Scheduled, Posted as the mission pops on the board, On break, Waiting when the limit is reached, Back); the counter of who is on break (a place a person, `LIMIT` of
// them) and of who is working. `c`: lib/remotion/breakWebCut.mjs `scheduleAt`; `at` {x, y, k}: where it stands ----
const STATE = {scheduled: 'Scheduled', posted: 'Posted', onbreak: 'On break', waiting: 'Waiting', back: 'Back'};
function Schedule({c, at}) {
  const q = POP(clamp(c.pop)), shake = c.shake > 0 ? Math.sin(c.shake * Math.PI * 5) * 7 * c.shake : 0;
  return <div className="rc-ba-sched-at" style={{left: at.x, top: at.y, width: SCHED.w, height: SCHED.h, transform: `scale(${at.k.toFixed(4)})`, opacity: c.op}}>
    <div className={`rc-ba-sched${c.full ? ' is-full' : ''}`} data-cut-part="Work schedule" style={{transform: q < 1 ? `translateY(${((1 - q) * 18).toFixed(2)}px) scale(${mix(0.92, 1, q).toFixed(4)})` : undefined}}>
      <header><i>{ICON.calendar}</i><b>Work Schedule</b><span>Today</span><time>{c.clock}</time></header>
      <ul>{c.rows.map(r => <li key={r.who} data-ba={`row-${r.who}`} className={`is-${r.status}`} style={{'--ba-ping': r.ping.toFixed(3)}}>
        <Img src={r.src} alt=""/>
        <span><b>{r.name}</b><small>{r.shift}</small></span>
        <time><small>Break</small>{r.at}</time>
        <em>{r.status === 'back' ? ICON.check : null}{STATE[r.status]}</em>
      </li>)}</ul>
      <footer style={{transform: shake ? `translateX(${shake.toFixed(2)}px)` : undefined}}>
        <div className="rc-ba-count" data-ba="count" style={{'--ba-bump': c.bump.toFixed(3), '--ba-no': c.refused.toFixed(3)}}>
          <span>On break</span>
          <i>{Array.from({length: LIMIT}, (_, i) => <u key={i} className={c.onBreak[i] ? 'is-on' : undefined}>{c.onBreak[i] ? <Img src={c.onBreak[i].src} alt=""/> : null}</u>)}</i>
          <b>{c.n} / {LIMIT}</b>
        </div>
        <div className="rc-ba-staff">{c.refused > 0.01 ? <strong style={{opacity: c.refused.toFixed(3)}}>Limit reached</strong> : <><span>Working</span><b>{c.working} / {c.rows.length}</b></>}</div>
      </footer>
    </div>
  </div>;
}

// ---- 5 · "Limit reached", under the mission Leo T could not take: measured on the board's card each frame, so it goes with the tablet whatever camera is on it ----
function Refused({tag}) {
  const me = useRef(null);
  useLayoutEffect(() => {
    const el = me.current, stage = el?.closest('.rc-stage'), chip = stage?.querySelector(tag.card);
    if (!el || !chip) { if (el) el.style.opacity = '0'; return; }
    const S = stage.getBoundingClientRect(), k = S.width / CUT_W || 1, b = chip.getBoundingClientRect();
    el.style.opacity = clamp(tag.op).toFixed(3);
    el.style.transform = `translate(${(((b.left + b.right) / 2 - S.left) / k).toFixed(2)}px, ${((b.bottom - S.top) / k + 8).toFixed(2)}px) translateX(-50%) scale(${mix(0.5, 1, POP(clamp(tag.pop))).toFixed(4)})`;
  });
  return <div ref={me} className="rc-ba-refused" data-cut-part="Limit reached" style={{opacity: 0}}>{ICON.lock}<b>Limit reached</b><em>{LIMIT} / {LIMIT}</em></div>;
}

// ---- 6 · "who is on break, who is returning from break, and who is going next": EACH SECTION AT ITS WORD, EVERYTHING ELSE DIMMED (the user, 2026-12-03, of Workflow
// Automation: "highlight each section by diming everything else"; that film's `ColumnSpot`). One shade over the whole picture (the backdrop, the tablet, the other
// sections, the people at its left) with a hole on each section that is lit: its blue tab and its missions, measured on the tablet each frame, so it is right in every
// telling and in the vertical film. `spot.cols`: how lit Open, Claimed, Closed are (0 to 1 each): one dims as the other lights, never a hole that slides; two can be lit at
// once (a mission on its way from Claimed to Closed is in Closed's hole from its first px: the board has it there already, moved back to where it comes from).
// WHO WAITS AT THE TABLET'S LEFT IS LIT WITH OPEN (he is who is going next), in a round light of his own (`SPOT.face`: its room round the face). `spot.op`: the shade. The shade is far wider than the stage (a camera can be on it); `tabletOnly` (the vertical film): it is the tablet's own shape instead.
// `SPOT.cut`: where the motion look cuts the tablet the camera has gone in on (`.rc-ba-cut`): a hole never goes under it ----
const SPOT = {pad: 9, face: 10, r: 16, blur: 4, shade: 'rgb(6 16 32)', op: 0.64, x: -1200, y: -1200, w: 4000, h: 3300, cut: 744};
function Spot({spot, tabletOnly = false}) {
  const me = useRef(null), id = `rc-ba-spot-${useId().replace(/[^a-z0-9]/gi, '')}`;
  useLayoutEffect(() => {
    const el = me.current, root = el?.closest('.rc-stage');
    if (!el || !root) return;
    const S = root.getBoundingClientRect(), k = S.width / root.offsetWidth || 1, holes = el.querySelectorAll('[data-col]');
    const floor = root.querySelector('[data-rc-layer="tablet"].rc-ba-cut') ? SPOT.cut : Infinity;
    [...root.querySelectorAll('[data-rc-layer="tablet"] [data-mt="to"] .mi-columns > section')].forEach((sec, i) => {
      let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
      const add = b => { if (b.width < 1) return; x0 = Math.min(x0, b.left); y0 = Math.min(y0, b.top); x1 = Math.max(x1, b.right); y1 = Math.max(y1, b.bottom); };
      for (const part of sec.querySelectorAll('.tbl-tab, .mi-card-button')) add(part.getBoundingClientRect());
      const hole = holes[i];
      if (!hole || !(x1 > x0)) return;
      // (Open: who stands at the tablet's left, in front of it, is in its light: a round light of his own, so the tablet's edge between him and the section stays dim)
      if (i === 0) {
        const mine = el.querySelector('[data-face]'), face = [...root.querySelectorAll('[data-rc-layer="crew"] .rc-sp-face')].find(f => Number(f.style.opacity || 0) > 0.5 && f.getBoundingClientRect().right < x0 + 4), b = face?.getBoundingClientRect();
        if (b) { const d = b.width / k + 2 * SPOT.face; mine.setAttribute('x', ((b.left - S.left) / k - SPOT.face).toFixed(2)); mine.setAttribute('y', ((b.top - S.top) / k - SPOT.face).toFixed(2)); mine.setAttribute('width', d.toFixed(2)); mine.setAttribute('height', d.toFixed(2)); mine.setAttribute('rx', (d / 2).toFixed(2)); }
        mine.setAttribute('fill-opacity', b ? clamp(spot.cols[0] ?? 0).toFixed(3) : '0');
      }
      const top = (y0 - S.top) / k - SPOT.pad, bottom = Math.min((y1 - S.top) / k + SPOT.pad, floor);
      hole.setAttribute('x', ((x0 - S.left) / k - SPOT.pad).toFixed(2)); hole.setAttribute('y', top.toFixed(2));
      hole.setAttribute('width', ((x1 - x0) / k + 2 * SPOT.pad).toFixed(2)); hole.setAttribute('height', Math.max(0, bottom - top).toFixed(2));
      hole.setAttribute('fill-opacity', clamp(spot.cols[i] ?? 0).toFixed(3));
    });
    // (the vertical film: the shade is the tablet's own shape, so no edge of it is seen where the stage's window ends)
    const frame = tabletOnly ? root.querySelector('[data-rc-layer="tablet"] .tbl-tablet') : null, shade = el.querySelector('[data-shade]');
    if (frame && shade) {
      const b = frame.getBoundingClientRect(), r = (parseFloat(getComputedStyle(frame).borderTopLeftRadius) || 0) * (b.width / (frame.offsetWidth || b.width)) / k;
      shade.setAttribute('x', ((b.left - S.left) / k).toFixed(2)); shade.setAttribute('y', ((b.top - S.top) / k).toFixed(2));
      shade.setAttribute('width', (b.width / k).toFixed(2)); shade.setAttribute('height', (b.height / k).toFixed(2)); shade.setAttribute('rx', r.toFixed(2));
    }
    el.style.opacity = (clamp(spot.op) * SPOT.op).toFixed(3);
  });
  return <svg ref={me} className="rc-ba-spot" viewBox={`${SPOT.x} ${SPOT.y} ${SPOT.w} ${SPOT.h}`} style={{left: SPOT.x, top: SPOT.y, width: SPOT.w, height: SPOT.h, opacity: 0}}>
    <defs>
      <filter id={`${id}-soft`} x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation={SPOT.blur}/></filter>
      <mask id={id} maskUnits="userSpaceOnUse" x={SPOT.x} y={SPOT.y} width={SPOT.w} height={SPOT.h}>
        <rect x={SPOT.x} y={SPOT.y} width={SPOT.w} height={SPOT.h} fill="#fff"/>
        <g filter={`url(#${id}-soft)`}>{[0, 1, 2].map(i => <rect key={i} data-col={i} rx={SPOT.r} fill="#000" fillOpacity="0"/>)}<rect data-face="" fill="#000" fillOpacity="0"/></g>
      </mask>
    </defs>
    <rect data-shade="" x={SPOT.x} y={SPOT.y} width={SPOT.w} height={SPOT.h} fill={SPOT.shade} mask={`url(#${id})`}/>
  </svg>;
}

export default function BreakWebCut({words = null, hide = null, layout = null, captions = false}) {
  const frame = useCurrentFrame(), config = useVideoConfig(), {fps} = config, stage = useRef(null), mobile = isMobile(config); // (a portrait picture: the mobile film, lib/remotion/mobileCore.mjs)
  const cut = useMemo(() => makeBreakWebCut(words ?? undefined, {layout}), [words, layout]), t = cut.planAt ? cut.planAt(frame / fps) : frame / fps;
  const s = cut.stateAt(t), k = s.tablet;
  // THE MOTION LOOK (the layout 'narrator-motion': lib/remotion/motionCore.mjs, the plan's `motionLook`; the horizontal film only): its three drawn scenes; the tablet comes
  // tilted in space (`move`); the frame has no band there, so the board the film's own camera has gone in on is cut where the band's edge is in every other telling (`rc-ba-cut`)
  const mo = mobile ? null : cut.look?.motion, move = id => layerMotion(mo, id, t);
  return <CutFrame cut={cut} t={t} hide={hide} stage={stage} captions={captions}>
    {mobile && <MobileBox/>}
    {/* 1, 2 · the motion look: the team's breaks in turn, round the opening title; then the missed breaks and their penalties, the camera going into its disc */}
    {mo?.scenes && <Layer id="rhythm"><MotionRhythm sc={mo.scenes.rhythm} t={t}/></Layer>}
    {mo?.scenes && <Layer id="penalties"><MotionPenalties sc={mo.scenes.penalties} t={t}/></Layer>}
    {/* 3 to 7 · the team's tablet, through its own camera (the mobile film's never moves) */}
    {k && <Layer id="tablet" op={k.op} part="Tablet" box=".rc-device" className={`rc-ba-l-tablet${mo ? ' rc-ba-cut' : ''}`} move={move('tablet')}>
      <div style={camStyle(mobile ? STILL : cut.tabCamAt(t))}><MotionTablet tab={mobile ? MOB.tab(s.side) : TAB} title={TEAM} to={k.to} from={k.from} p={k.p} pops={k.pops} elapsed={k.elapsed} className="rc-ba-tablet" vars={{'--ba-now': `"${k.clock}\u00a0\u00a0 Wed Sep 23"`}}/></div>
    </Layer>}
    {/* the people: at the tablet's left in front of a row (on its left bezel in the mobile film), on a mission's right edge to the next section, sitting on it */}
    {k && s.crew && <Layer id="crew" op={k.op} group="Team" className="rc-ba-l-crew"><Crew people={s.crew} board={'[data-rc-layer="tablet"]'} inside={mobile} on={s.crewOn}/></Layer>}
    {/* 6 · each section lit at its word, everything else dimmed (after the people: their places are measured for Open's light) */}
    {k?.spot.op > 0.001 && <Layer id="baspot" className="rc-ba-l-spot"><Spot spot={k.spot} tabletOnly={mobile}/></Layer>}
    {/* 4, 5, 7 · the work schedule, at the tablet's right (the mobile film: under it, once the tablet has gone up to make room) */}
    {s.schedule && <Layer id="schedule" className="rc-ba-l-sched"><Schedule c={mobile ? {...s.schedule, op: s.schedule.op * clamp((s.side - 0.55) / 0.45)} : s.schedule} at={mobile ? MOB.card : {x: SCHED.x, y: SCHED.y, k: 1}}/></Layer>}
    {/* 5 · "Limit reached" at the mission that could not be taken */}
    {s.tag && <Layer id="batag" className="rc-ba-l-tag"><Refused tag={s.tag}/></Layer>}
    {/* 8 · the motion look: the staffing level that holds, under the closing title */}
    {mo?.scenes && <Layer id="level"><MotionLevel sc={mo.scenes.level} t={t}/></Layer>}
  </CutFrame>;
}
