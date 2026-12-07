'use client';
// THE ILLUSTRATIONS OF THE LANDING VIDEOS' THUMBNAILS (the user, 2026-12-07, of a first set that took a drawn scene out of each film: "u took a screen from the videos, I want
// you to recreate them, look artistic and clean and perfect and not childish and unique not just in video"). EIGHT ORIGINAL PIECES, one a section, drawn here and nowhere
// in a film. One hand for the eight (LandingThumbArt.css, `.la-*`):
//   - a HALO of hairlines behind (rings, ticks, a dial): precise, quiet;
//   - ONE HERO OBJECT that says the title, crafted (a card of the product's own making: its logo, its type, its timers' pills), set in space with a slight tilt and a long
//     soft shadow, what is further away smaller and a little out of focus;
//   - two or three satellites, tied to it by hairlines;
//   - ONE yellow accent.
// A MISSION IS THE PRODUCT'S OWN CHIP, never a card drawn to look like one (the user, the same day, of the board's cards drawn here: "I would love to see realistic UI to us
// when we make something, so keep it same just change the missions UI to be same as ours and accurate, like timers, fonts etc.."; of the phone's rows: "here also make sure
// the timers looks like ours"): `Chip` below is components/MissionChip.jsx with the stylesheets the films draw it with, its timers by the product's rules (Open: the Timer
// alone; Claimed: the execution timer and the performer; Closed: both stopped, the pill gray, the performer's name), and every timer's pill is the chip's own (`.la-pill`).
// No slanted pills, no stars, no cartoon marks. Each piece is drawn in a box of 900 x 640 px (`ART`) and may run a little out of it (its halo); the thumbnail places and
// scales the box (components/remotion/LandingThumb.jsx). `tone`: the backdrop it stands on, 'pale' or 'blue'.
import {useLayoutEffect, useRef, useState} from 'react';
import {Img} from 'remotion';

import {octagon} from '@/lib/remotion/motionCore.mjs';
import MissionChip from '../MissionChip';
import '../ReferenceBoard.css';          // the chip as the team's board has it (its sizes, its type, its timers)
import '../ImprovedQualityV2Demo.css';   // .iq2-iso-*: a chip out of its board
import '../sections/sections.css';       // .sec-chip
import './LandingThumbArt.css';

export const ART = {w: 900, h: 640};
const rad = d => (d * Math.PI) / 180, at = (cx, cy, r, deg) => [cx + r * Math.cos(rad(deg)), cy + r * Math.sin(rad(deg))];
const arc = (cx, cy, r, a0, a1) => { const [x0, y0] = at(cx, cy, r, a0), [x1, y1] = at(cx, cy, r, a1); return `M ${x0.toFixed(2)} ${y0.toFixed(2)} A ${r} ${r} 0 ${Math.abs(a1 - a0) > 180 ? 1 : 0} ${a1 > a0 ? 1 : 0} ${x1.toFixed(2)} ${y1.toFixed(2)}`; };

// ---- the shared pieces ----
const Logo = ({size = 18}) => <Img className="la-logo" src="/mission-logo.png" alt="" style={{width: size, height: size}}/>;
const Face = ({n, size = 44, style}) => <Img className="la-face" src={`/avatars/${n}.png`} alt="" style={{width: size, height: size, ...style}}/>;
const Pill = ({children, tone = 'green', style}) => <b className={`la-pill is-${tone}`} style={style}>{children}</b>; // (the product's Timer pill, at the size its font-size says)
// THE PRODUCT'S MISSION CHIP, as the films draw one out of its board (components/sections/parts.jsx `FlowPart`: the same wrappers, so the same styles): 334 x 129 board units,
// seen `k` times that. `m` {kind, points, title, pill (the Timer), tone ('green' | 'orange' | 'red' | 'gray'), exec (the execution timer: a claimed or closed mission),
// avatar (who is doing it), who (who did it: a name), date, time}
const CHIP = {w: 334, h: 129};
function Chip({m, k = 1, style, className = '', innerRef}) {
  return <div ref={innerRef} className={`la-chip ${className}`} style={{...style, width: CHIP.w * k, height: CHIP.h * k}}>
    <div className="iq2-iso-layer" style={{transform: `scale(${k})`}}>
      <div className="mi-interactive mi-interactive--tablet mi-reference iq2-iso sec-chip"><div className="mi-tablet-board iq2-iso-board"><div className="iq2-iso-stack" style={{width: CHIP.w}}>
        <MissionChip kind={m.kind ?? 'Task'} points={m.points ?? 10} title={m.title} who={m.who} avatar={m.avatar} date={m.date ?? '09-23-26'} time={m.time ?? '09:00 AM'}
          showExec={m.exec != null} execTime={m.exec} pillTime={m.pill ?? '00:00:00'} pillClass={`chip--${m.tone ?? 'green'}`}/>
      </div></div></div>
    </div>
  </div>;
}
const Bar = ({w, h = 8, tone = '', style}) => <i className={`la-bar ${tone}`} style={{width: w, height: h, ...style}}/>;
// a full-box drawing layer (hairlines, paths); it may draw out of the box
const Lines = ({children, className = '', style}) => <svg className={`la-lines ${className}`} viewBox={`0 0 ${ART.w} ${ART.h}`} style={style} aria-hidden="true">{children}</svg>;
// the halo: hairline rings round a point, the middle one with a dial's ticks
function Halo({cx = 450, cy = 320, radii = [200, 290, 385], ticks = 1, n = 60}) {
  return <Lines className="la-halo">
    {radii.map((r, i) => <circle key={r} cx={cx} cy={cy} r={r} className={i === 1 ? 'is-dash' : ''}/>)}
    {ticks != null ? Array.from({length: n}, (_, i) => { const a = (i * 360) / n - 90, big = i % 5 === 0, [x0, y0] = at(cx, cy, radii[ticks] + 10, a), [x1, y1] = at(cx, cy, radii[ticks] + (big ? 24 : 16), a); return <line key={i} x1={x0} y1={y0} x2={x1} y2={y1} className={big ? 'is-big' : ''}/>; }) : null}
  </Lines>;
}
// WHAT IS SET IN SPACE IS MEASURED ON THE PICTURE: a hairline that ties two things of a piece starts and ends where they are SEEN (a tilted calendar's day, a layer's corner),
// not where the layout puts them. `mark(i)`: the ref of the i-th thing; `spots[i]`: its box and its middle, in the art's own px (none on the first draw)
function useSpots(n) {
  const root = useRef(null), marks = useRef([]), [spots, setSpots] = useState(null);
  useLayoutEffect(() => {
    const measure = () => {
      const r = root.current?.getBoundingClientRect();
      if (!r?.width) return;
      const k = r.width / ART.w;
      setSpots(Array.from({length: n}, (_, i) => { const el = marks.current[i]; if (!el) return null; const b = el.getBoundingClientRect(); return {l: (b.left - r.left) / k, t: (b.top - r.top) / k, r: (b.right - r.left) / k, b: (b.bottom - r.top) / k, x: (b.left + b.width / 2 - r.left) / k, y: (b.top + b.height / 2 - r.top) / k}; }));
    };
    measure();
    document.fonts?.ready?.then(measure).catch(() => {});
  }, [n]);
  return [root, i => el => { marks.current[i] = el; }, spots];
}
const Check = ({size = 12}) => <svg width={size} height={size} viewBox="0 0 12 12" aria-hidden="true"><path d="M2.4 6.3l2.4 2.4 4.8-5.2" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"/></svg>;

// ================= 1. TRAINING INNOVATION: lessons, one after the other, rising =================
// Small lesson cards come from far off along a rising line, each a little nearer and bigger; the nearest is a lesson ready to play. Constant, small, upward.
const LESSONS = [
  {x: 78, y: 548, k: 0.30, r: -9, blur: 2.2, op: 0.5, kind: 'text'},
  {x: 168, y: 512, k: 0.40, r: -7, blur: 1.5, op: 0.64, kind: 'audio'},
  {x: 282, y: 462, k: 0.52, r: -5, blur: 0.8, op: 0.8, kind: 'video'},
  {x: 424, y: 392, k: 0.68, r: -3, blur: 0.2, op: 0.94, kind: 'text'},
];
function LessonThumb({kind}) {
  if (kind === 'text') return <div className="la-thumb is-text"><Bar w="78%" h={12}/><Bar w="92%" h={12}/><Bar w="60%" h={12}/></div>;
  if (kind === 'audio') return <div className="la-thumb is-audio">{[18, 34, 52, 30, 62, 44, 70, 38, 56, 26, 46, 20].map((h, i) => <i key={i} style={{height: h}}/>)}</div>;
  return <div className="la-thumb is-video"><span className="la-playdisc"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6.2v11.6c0 .8.9 1.3 1.6.8l8.4-5.8a1 1 0 000-1.6l-8.4-5.8c-.7-.5-1.6 0-1.6.8z" fill="currentColor"/></svg></span></div>;
}
function Training() {
  return <div className="la-art la-training">
    <Halo cx={610} cy={280} radii={[215, 300, 395]}/>
    <Lines>
      <path className="la-rise-glow" d="M 30 600 C 240 596 410 520 560 372 C 668 272 760 150 880 44"/>
      <path className="la-rise" d="M 30 600 C 240 596 410 520 560 372 C 668 272 760 150 880 44"/>
      <path className="la-rise-head" d="M 856 40 L 884 38 L 880 66"/>
    </Lines>
    <div className="la-space">
      {LESSONS.map((c, i) => <div key={i} className="la-card la-lesson" style={{left: c.x - 165, top: c.y - 95, transform: `scale(${c.k}) rotate(${c.r}deg)`, opacity: c.op, filter: c.blur ? `blur(${c.blur}px)` : undefined}}>
        <LessonThumb kind={c.kind}/>
        <div className="la-lesson-row"><Logo size={20}/><Bar w={120} h={11}/></div>
      </div>)}
      <div className="la-card la-lesson is-hero" style={{left: 452, top: 128}}>
        <div className="la-thumb is-video"><span className="la-playdisc"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6.2v11.6c0 .8.9 1.3 1.6.8l8.4-5.8a1 1 0 000-1.6l-8.4-5.8c-.7-.5-1.6 0-1.6.8z" fill="currentColor"/></svg></span><em>0:45</em></div>
        <div className="la-lesson-row"><Logo size={22}/><span className="la-kind">Media</span><span className="la-step">Lesson 3 of 5</span></div>
        <div className="la-lesson-title">Fire Safety</div>
        <div className="la-progress"><i style={{width: '58%'}}/></div>
      </div>
    </div>
  </div>;
}

// ================= 2. CERTIFICATION TRACKING: a certificate inside the dial that tracks it =================
function Seal() {
  return <svg className="la-seal" viewBox="-50 -50 100 100" aria-hidden="true">
    {Array.from({length: 32}, (_, i) => { const [x0, y0] = at(0, 0, 30, i * 11.25), [x1, y1] = at(0, 0, 41, i * 11.25); return <line key={i} x1={x0} y1={y0} x2={x1} y2={y1}/>; })}
    <polygon className="is-out" points={octagon(0, 0, 46, 0)}/>
    <polygon className="is-out" points={octagon(0, 0, 46, 22.5)}/>
    <polygon className="is-in" points={octagon(0, 0, 25, 0)}/>
    <path className="is-mark" d="M -9 0.5 L -2.6 7 L 9.5 -6.5"/>
  </svg>;
}
function Certification() {
  const cx = 450, cy = 322, R = 292, end = 196; // (the arc: from 12 o'clock, clockwise, to `end` degrees past it)
  const [kx, ky] = at(cx, cy, R, end - 90);
  return <div className="la-art la-certification">
    <Halo cx={cx} cy={cy} radii={[236, R, 352]} ticks={1}/>
    <Lines>
      <path className="la-valid" d={arc(cx, cy, R, -90, end - 90)}/>
      <path className="la-renew" d={arc(cx, cy, R, end - 82, 262)}/>
      <path className="la-renew-head" d={(() => { const [x, y] = at(cx, cy, R, 264), [a, b] = at(cx, cy, R - 13, 254), [c, d] = at(cx, cy, R + 13, 254); return `M ${a} ${b} L ${x} ${y} L ${c} ${d}`; })()}/>
      <circle className="la-knob" cx={kx} cy={ky} r="11"/>
    </Lines>
    <div className="la-space">
      <div className="la-card la-cert is-ghost" style={{transform: 'translate(-34px, -30px) rotate(-8deg)', opacity: 0.5}}/>
      <div className="la-card la-cert is-ghost" style={{transform: 'translate(-16px, -14px) rotate(-4deg)', opacity: 0.78}}/>
      <div className="la-card la-cert">
        <div className="la-cert-top"><Logo size={22}/><span className="la-caps">Certificate</span><span className="la-status"><i/>Active</span></div>
        <div className="la-cert-title">Workplace Safety</div>
        <div className="la-cert-who"><Face n="03" size={34}/><span><small>Issued to</small>Ben R</span></div>
        <Seal/>
        <div className="la-cert-strip">
          <span><small>Term</small>365 Days</span>
          <span><small>Issued</small>03-22-26</span>
          <span className="is-key"><small>Expires</small>03-22-27</span>
        </div>
      </div>
    </div>
  </div>;
}

// ================= 3. WORKFLOW AUTOMATION: a mission taken, on its way across the board =================
// (the board: a lane `pitch` apart, a chip `k` its size, `x(lane)` / `y(row)` its place on the board)
const WF = {k: 0.72, pitch: 282, x: lane => 14 + lane * 282, y: row => 70 + row * 106};
function Workflow() {
  return <div className="la-art la-workflow">
    <Halo cx={450} cy={320} radii={[250, 330, 410]} ticks={null}/>
    <div className="la-space">
      <div className="la-board">
        {[['Open', 2], ['Claimed', 2], ['Closed', 2]].map(([name, n], i) => <div key={name} className="la-lane" style={{left: i * WF.pitch}}><div className="la-lane-head">{name}<b>{n}</b></div></div>)}
        {/* a mission is taken in a STRAIGHT line, as on the product: the place it leaves in Open is level with the one it takes in Claimed. The timers by the product's rules:
            Open has the Timer alone, the longest on top; Claimed the execution timer and who does it; Closed both stopped, the pill gray, who did it */}
        <div className="la-slot" style={{left: WF.x(0), top: WF.y(0), width: CHIP.w * WF.k, height: CHIP.h * WF.k}}/>
        <Chip k={WF.k} m={{title: 'Restock Shelves', pill: '00:30:12', time: '08:30 AM'}} style={{left: WF.x(0), top: WF.y(1)}}/>
        <Chip k={WF.k} m={{title: 'Check The Lights', pill: '00:08:40', time: '08:50 AM'}} style={{left: WF.x(0), top: WF.y(2)}}/>
        <Chip k={WF.k} m={{title: 'Clean The Windows', pill: '00:19:46', exec: '00:12:04', avatar: '/avatars/01.png', time: '08:40 AM'}} style={{left: WF.x(1), top: WF.y(1)}}/>
        <Chip k={WF.k} m={{title: 'Open The Store', pill: '00:41:07', tone: 'gray', exec: '00:21:40', who: 'Anna F', time: '07:45 AM'}} style={{left: WF.x(2), top: WF.y(0)}}/>
        <Chip k={WF.k} m={{title: 'Safety Check', pill: '00:18:52', tone: 'gray', exec: '00:09:12', who: 'Dan K', time: '08:05 AM'}} style={{left: WF.x(2), top: WF.y(1)}}/>
        <i className="la-cast" style={{left: WF.x(1) + 16, top: WF.y(0) + 30, width: CHIP.w * WF.k, height: CHIP.h * WF.k}}/>
        <Lines className="la-flow" style={{left: 0, top: 0}}>
          <path d={`M ${WF.x(0) + (CHIP.w * WF.k) / 2} ${WF.y(0) + (CHIP.h * WF.k) / 2} H ${WF.x(1) - 6}`}/>
        </Lines>
        <div className="la-lift" style={{left: WF.x(1), top: WF.y(0), width: CHIP.w * WF.k, height: CHIP.h * WF.k}}>
          <Chip k={WF.k} m={{title: 'Count Inventory', pill: '00:34:15', time: '08:25 AM'}} className="is-taken" style={{left: 0, top: 0}}/>
          <Face n="03" size={62} style={{position: 'absolute', right: -50, top: (CHIP.h * WF.k - 62) / 2 + 4}}/>
        </div>
      </div>
    </div>
  </div>;
}

// ================= 4. AUDITING EFFECTIVELY: the day an audit is due, and the audit that lands on it =================
const AUDIT_DAYS = {done: [2, 9, 12, 16], due: 18};
function Auditing() {
  const [root, mark, spots] = useSpots(2), day = spots?.[0], card = spots?.[1];
  // the hairline: up from the due day, then across to the audit's edge
  const ty = card ? Math.min(card.b - 40, card.y + 60) : 0, drop = day && card ? `M ${day.x.toFixed(1)} ${day.y.toFixed(1)} V ${(ty + 22).toFixed(1)} Q ${day.x.toFixed(1)} ${ty.toFixed(1)} ${(day.x + 22).toFixed(1)} ${ty.toFixed(1)} H ${(card.l + 6).toFixed(1)}` : null;
  return <div className="la-art la-auditing" ref={root}>
    <Halo cx={640} cy={190} radii={[150, 215, 290]} ticks={1} n={48}/>
    <div className="la-space">
      <div className="la-month">
        <div className="la-month-head">{['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => <span key={i}>{d}</span>)}</div>
        <div className="la-month-grid">{Array.from({length: 35}, (_, i) => { const done = AUDIT_DAYS.done.includes(i), due = i === AUDIT_DAYS.due;
          return <div key={i} ref={due ? mark(0) : undefined} className={`la-day${done ? ' is-done' : ''}${due ? ' is-due' : ''}${i > 29 ? ' is-out' : ''}`}><small>{i < 30 ? i + 1 : i - 29}</small>{done ? <span className="la-day-mark"><Check size={11}/></span> : null}{due ? <span className="la-day-ring"/> : null}</div>; })}</div>
      </div>
    </div>
    {drop ? <Lines><path className="la-drop" d={drop}/><circle className="la-drop-dot" cx={day.x} cy={day.y} r="7"/></Lines> : null}
    <div className="la-space is-front">
      <Chip innerRef={mark(1)} className="la-audit" k={1.1} m={{kind: 'Audit', points: 25, title: 'Fire Safety Audit', pill: '00:00:00', date: '09-19-26', time: '09:00 AM'}}/>
    </div>
  </div>;
}

// ================= 5. RISK PREVENTION: what is found early, on a radar round the law's scales =================
// (`r`, `a`: where its blip is on the radar; its label stands straight over or under the blip, a plumb line between the two: `ay` the label's middle,
// `ax` the end of the label nearest the radar's middle, `left`: the label runs to the left of that end)
const RISKS = [
  {label: 'Harassment', r: 250, a: 205, ax: 252, ay: 96, left: true},
  {label: 'Retaliation', r: 300, a: -38, ax: 656, ay: 52},
  {label: 'Wage Dispute', r: 268, a: 33, ax: 645, ay: 560},
  {label: 'Unsafe Conditions', r: 290, a: 150, ax: 262, ay: 568, left: true},
];
function Risk() {
  const cx = 450, cy = 320;
  return <div className="la-art la-risk">
    <div className="la-sweep" style={{left: cx - 356, top: cy - 356}}/>
    <Lines className="la-radar">
      {[146, 214, 284, 356].map(r => <circle key={r} cx={cx} cy={cy} r={r}/>)}
      <path d={`M ${cx - 386} ${cy} H ${cx + 386} M ${cx} ${cy - 386} V ${cy + 386}`} className="is-cross"/>
      {(() => { const [x, y] = at(cx, cy, 356, -62); return <line className="is-edge" x1={cx} y1={cy} x2={x} y2={y}/>; })()}
      {RISKS.map(k => { const [x, y] = at(cx, cy, k.r, k.a);
        return <g key={k.label}><path className="is-call" d={`M ${x.toFixed(1)} ${y.toFixed(1)} V ${k.ay < y ? k.ay + 23 : k.ay - 23}`}/><circle className="is-blip-ring" cx={x} cy={y} r="13"/><circle className="is-blip" cx={x} cy={y} r="6"/></g>; })}
      {[[180, 300], [240, 96], [250, -128]].map(([r, a], i) => { const [x, y] = at(cx, cy, r, a); return <circle key={i} className="is-quiet" cx={x} cy={y} r="4.5"/>; })}
    </Lines>
    <div className="la-space">
      <svg className="la-shield" viewBox="-130 -130 260 260" aria-hidden="true">
        <polygon className="is-rim" points={octagon(0, 0, 124, 0)}/>
        <polygon className="is-plate" points={octagon(0, 0, 104, 0)}/>
        <g className="is-scales">
          <path d="M 0 -50 V 46 M -26 50 H 26 M -46 -34 H 46"/>
          <path d="M -46 -34 L -62 6 M -46 -34 L -30 6 M 46 -34 L 30 6 M 46 -34 L 62 6"/>
          <path d="M -66 6 H -26 A 20 14 0 0 1 -66 6 Z M 26 6 H 66 A 20 14 0 0 1 26 6 Z" className="is-pan"/>
          <circle cx="0" cy="-52" r="6" className="is-pivot"/>
        </g>
      </svg>
      {RISKS.map(k => <div key={k.label} className="la-call" style={k.left ? {right: ART.w - k.ax, top: k.ay - 23} : {left: k.ax, top: k.ay - 23}}><i/>{k.label}</div>)}
    </div>
  </div>;
}

// ================= 6. BREAK AUTOMATION: a shift's breaks, one after the other, never two at once =================
const SHIFT = [
  {n: '03', from: 0, to: 8, at: 3.0},
  {n: '02', from: 0, to: 8, at: 3.5},
  {n: '01', from: 0.5, to: 8, at: 4.0},
  {n: '04', from: 1, to: 8, at: 4.5},
  {n: '05', from: 0.5, to: 7.5, at: 5.0},
];
function Break() {
  const X = 112, H = 62, NOW = 3.25; // (the track starts `X` px in; an hour is `H` px; `NOW`: hours after 9)
  return <div className="la-art la-break">
    <Halo cx={450} cy={320} radii={[262, 340, 420]} ticks={null}/>
    <div className="la-space">
      <div className="la-card la-shift">
        <div className="la-shift-top"><b>Break Schedule</b><span>Today</span><em>12:15 PM</em></div>
        <div className="la-ruler" style={{left: X}}>{['9', '10', '11', '12', '1', '2', '3', '4', '5'].map((h, i) => <span key={i} style={{left: i * H}}>{h}</span>)}</div>
        {SHIFT.map((p, i) => <div key={i} className="la-shift-row" style={{top: 104 + i * 58}}>
          <Face n={p.n} size={42}/>
          <div className="la-track" style={{left: X + p.from * H, width: (p.to - p.from) * H}}>
            <i className="la-worked" style={{width: Math.max(0, NOW - p.from) * H}}/>
            <i className={`la-pause${NOW >= p.at && NOW < p.at + 0.5 ? ' is-now' : ''}`} style={{left: (p.at - p.from) * H, width: H / 2}}/>
          </div>
        </div>)}
        <div className="la-now" style={{left: X + NOW * H}}><i/></div>
      </div>
      <div className="la-card la-onbreak">
        <svg viewBox="0 0 44 44" aria-hidden="true"><circle cx="22" cy="22" r="17" className="is-track"/><path d={arc(22, 22, 17, -90, 90)} className="is-on"/></svg>
        <span><small>On Break</small>1 <i>/</i> 2</span>
      </div>
    </div>
  </div>;
}

// ================= 7. MONITORING LIVE: the business's pulse, from anywhere, on one phone =================
const PLACES = [[142, 214], [246, 438], [86, 372], [318, 152]];
function Monitoring() {
  const gx = 250, gy = 318, R = 246;
  return <div className="la-art la-monitoring">
    <Lines className="la-globe">
      <circle cx={gx} cy={gy} r={R}/>
      {[70, 150, 216].map(rx => <ellipse key={rx} cx={gx} cy={gy} rx={rx} ry={R}/>)}
      {[-150, -76, 0, 76, 150].map(dy => { const w = Math.sqrt(R * R - dy * dy); return <ellipse key={dy} cx={gx} cy={gy + dy} rx={w} ry={w * 0.16}/>; })}
      {PLACES.map(([x, y], i) => <path key={i} className="is-link" d={`M ${x} ${y} C ${x + 170} ${y - 30} ${520 - i * 6} ${150 + i * 96} 600 ${170 + i * 86}`}/>)}
      {PLACES.map(([x, y], i) => <g key={i}><circle className="is-ring" cx={x} cy={y} r="14"/><circle className="is-place" cx={x} cy={y} r="6"/></g>)}
    </Lines>
    <Lines>
      <path className="la-pulse-glow" d="M -40 560 H 150 l 20 -22 l 22 44 l 30 -150 l 34 210 l 26 -112 l 18 30 H 470 l 16 -18 l 18 36 l 22 -70 l 24 86 l 16 -34 H 960"/>
      <path className="la-pulse" d="M -40 560 H 150 l 20 -22 l 22 44 l 30 -150 l 34 210 l 26 -112 l 18 30 H 470 l 16 -18 l 18 36 l 22 -70 l 24 86 l 16 -34 H 960"/>
    </Lines>
    <div className="la-space">
      <div className="la-phone">
        <div className="la-screen">
          <span className="la-island"/>
          <div className="la-screen-top"><b>Overview</b><span><i/>Live</span></div>
          <svg className="la-chart" viewBox="0 0 220 104" aria-hidden="true">
            <defs><linearGradient id="la-chart-fill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1271b7" stopOpacity="0.30"/><stop offset="1" stopColor="#1271b7" stopOpacity="0"/></linearGradient></defs>
            {[26, 52, 78].map(y => <line key={y} x1="0" x2="220" y1={y} y2={y}/>)}
            <path className="is-fill" d="M 0 78 C 22 70 30 86 52 66 S 86 30 110 50 S 148 76 168 40 S 204 22 220 18 V 104 H 0 Z" fill="url(#la-chart-fill)"/>
            <path className="is-line" d="M 0 78 C 22 70 30 86 52 66 S 86 30 110 50 S 148 76 168 40 S 204 22 220 18"/>
            <circle cx="220" cy="18" r="5"/>
          </svg>
          {[['00:04:12', 'green', 96], ['00:12:08', 'green', 78], ['00:31:40', 'orange', 110], ['00:02:51', 'green', 88]].map(([time, tone, w], i) => <div key={i} className="la-live-row"><Logo size={17}/><Bar w={w} h={9}/><Pill tone={tone}>{time}</Pill></div>)}
        </div>
      </div>
    </div>
  </div>;
}

// ================= 8. KNOWLEDGE CONTINUITY: what the business knows, kept in layers, handed to its people =================
const TEAM = [{n: '03', x: 596, y: 64}, {n: '02', x: 640, y: 236}, {n: '04', x: 604, y: 408}];
function Knowledge() {
  const [root, mark, spots] = useSpots(6);
  return <div className="la-art la-knowledge" ref={root}>
    <Halo cx={300} cy={330} radii={[236, 318, 400]} ticks={null}/>
    <div className="la-space">
      <div className="la-stack">
        {[0, 1, 2, 3].map(i => <div key={i} className={`la-layer is-${i}`} style={{transform: `translateZ(${i * 62}px)`}}>
          {i === 3 ? <><div className="la-layer-top"><Logo size={26}/><Bar w={128} h={12}/></div><Bar w="86%" h={10}/><Bar w="70%" h={10}/><Bar w="78%" h={10}/><div className="la-layer-tags"><i/><i/><i/></div>
            {[0, 1, 2].map(k => <u key={k} ref={mark(k)} className="la-layer-out" style={{top: 34 + k * 44}}/>)}</> : null}
          {i < 3 ? <>{[0, 1, 2, 3].map(k => <div key={k} className="la-layer-check"><span className="la-box is-on"><Check size={11}/></span><Bar w={[190, 150, 172, 130][k]} h={10}/></div>)}</> : null}
        </div>)}
      </div>
    </div>
    {spots?.[0] ? <Lines>
      {TEAM.map((p, i) => { const a = spots[i], f = spots[3 + i]; return a && f ? <path key={i} className="la-hand" d={`M ${a.x.toFixed(1)} ${a.y.toFixed(1)} C ${(a.x + 90).toFixed(1)} ${(a.y - 6).toFixed(1)} ${(f.l - 100).toFixed(1)} ${f.y.toFixed(1)} ${(f.l - 8).toFixed(1)} ${f.y.toFixed(1)}`}/> : null; })}
      {TEAM.map((p, i) => (spots[i] ? <circle key={i} className="la-hand-dot" cx={spots[i].x} cy={spots[i].y} r="5.5"/> : null))}
      {spots[1] && spots[4] ? <circle className="la-hand-go" cx={(spots[1].x + spots[4].l) / 2 + 6} cy={(spots[1].y + spots[4].y) / 2 - 2} r="7"/> : null}
    </Lines> : null}
    <div className="la-space is-front">
      {TEAM.map((p, i) => <div key={i} className="la-person" style={{left: p.x, top: p.y}}>
        <span ref={mark(3 + i)} className="la-person-face"><Face n={p.n} size={88}/></span>
        <div className="la-card la-note"><Logo size={16}/><span><Bar w={74} h={8}/><Bar w={52} h={8}/></span></div>
      </div>)}
    </div>
  </div>;
}

export const ARTS = {training: Training, certification: Certification, workflow: Workflow, auditing: Auditing, risk: Risk, break: Break, monitoring: Monitoring, knowledge: Knowledge};
