'use client';
// Certification Tracking, a website video: a Remotion composition (1600 x 900 drawn, scaled to the video's size) made of the product's own pieces, each set by
// lib/remotion/certTrackingCut.mjs as a function of the time (the script, the scenes and why: the top of that file). Told EXACTLY as Training Innovation is (the user, 2026-11-30;
// components/remotion/MicroTrainingCut.jsx is its model). Written, NOT played, rendered or looked at: its plan was walked as data in node only.
// Props (Remotion's input props): `words`, the words retyped ({key: text}, lib/remotion/cutWords.mjs), `hide`, the key of the text being retyped, `layout` ('narrator': the narrator's
// film), `captions` (what the voice says at the bottom of the picture, as every film takes it).
// The frame, the title, the band, the cursor, the outlines are every cut's (CutParts.jsx). The pieces:
//   - a DRAWN clipboard (not the product: a manager's list by hand), ticked, circled, grayed and struck (`SheetArt`)
//   - the web app's Certifications page edge to edge (components/sections/CertificationStage.jsx, its `bare` way, with this film's rows and certificate: `s.rows`, `s.courses`,
//     `s.panel`, `s.cols`, additive props): Ben R's certificate opening to its courses, Course A to its lessons, his CPR card and his fire drill coming into it
//   - BEN R'S PHONE ON TOP OF THE PAGE at its right (Automated Certification's `OVER`), and every mission first its CARD on his board with its type outlined, then opened OUTSIDE
//     the phone (Training Innovation's `Swap`): the upload of his CPR card (CertificationStage's Mission Details), the fire drill (trainingParts `Panel`, `Question`), the renewal
//   - after the camera's move, the phone big at the left and what it raises at its right: the product's ticket card (SectionParts `Card`) and the manager; his three
//     certificates (the product's certificate card, CertificationStage `Certificate`), an arrow out of the renewed card branching to each
// THE MOBILE FILM (a vertical picture, `isMobile(useVideoConfig())`) is laid out HERE in the mobile stage (`MobileBox`: the camera looks at that box and never moves), one thing under
// the other; the plan is the same. The page is its smaller card (CertificationCompact.jsx `Compact`, `CertsCard`: the desktop first, then the card; additive props `list`,
// `courses`, `short`, `fold`, `named`, `marks`, `over`), and while a phone is there the card keeps three rows (the certificate and the row the scene is about: the others fold away,
// `foldOf`) and the phone stands UNDER it (`UNDER`), the arrow down; after the camera's move the phone is at the top of the stage (`TOP`) and what it raises is under it: the ticket,
// then the three certificates one under the other on a line coming down at their left (`MOB`). Classes of its own: .rc-ct-* (CertTrackingCut.css).
// THE MOTION LOOK (the layout 'narrator-motion', a cut that says `look.motion`: the user, 2026-12-02, "make the second video same style as first video variation of motion";
// the horizontal film only): the frame is CutParts' `MotionFrame` (flat backdrops, the camera, the page a window, the key words); here the clipboard gives way to the
// certificates tracked by hand (CertTrackingMotion.jsx `MotionNotes`), his phone rises each time it comes (`move`), and the three certificates stand higher (`certYOf`).
import {useLayoutEffect, useMemo, useRef, useState} from 'react';
import {Img, useCurrentFrame, useVideoConfig} from 'remotion';
import {CutFrame, Marks, MobileBox} from './CutParts';
import {Arrow, ArrowDown, Card, Device, Layer} from './SectionParts';
import {FULL, Face, Swap} from './MicroTrainingCut'; // (a mission opened from his phone: the clicked card grows into it, outside the phone; his face on the phone's island)
import {CEM, CertsCard, Compact, cardBottom} from './CertificationCompact'; // (the mobile film's smaller Certifications page)
import PhoneShell from '../PhoneShell';
import MissionChip from '../MissionChip';
import CertificationStage, {Certificate} from '../sections/CertificationStage';
import {Panel, Question} from '../sections/trainingParts';
import {BOARD, CERT, DRILL, ISSUED, MANAGER, OVER, PANEL_COPY, PERSON, PH, RENEWAL, RIGHT, SHEET, SHORT, UPLOAD, certBoxOf, makeCertTrackingCut} from '@/lib/remotion/certTrackingCut.mjs';
import {CUT_W, M, POP, clamp, mix, prog} from '@/lib/remotion/cutCore.mjs';
import {DEVICE, XF} from '@/lib/remotion/sectionCore.mjs';
import {MOBILE, isMobile} from '@/lib/remotion/mobileCore.mjs';
import {layerMotion} from '@/lib/remotion/motionCore.mjs'; // (the motion look: how a layer comes in and goes)
import {MotionNotes} from './CertTrackingMotion';           // (the motion look's own scene: the certificates tracked by hand)
import '../EfficiencyStoryDemo.css';       // (the films' shared pieces the sections' art leans on, as Training Innovation's film imports them)
import '../ImprovedQualityDemo.css';
import '../ImprovedQualityV2Demo.css';    // .iq2-report (the web window), .iq2-mission (a mission's panel)
import '../LiveOversightDemo.css';
import '../EfficiencyV2Demo.css';
import '../web/web.css';
import '../sections/sections.css';
import '../sections/sectionStyles';       // .sec-ac-* (the certificate, the Certifications page), .sec-tr-* (a checklist's steps, a face)
import './OversightCut.css';              // .rc-lo-board, .rc-lo-page: a web page edge to edge
import './CertTrackingCut.css';

const PURPLE = '#7b3cf0'; // (the arrows of the flows: components/sections/parts.jsx)
const r2 = n => Math.round(n * 100) / 100;

// ---- where the mobile film puts things (the film's px, in the mobile stage `MOBILE.frame`: x 370 to 1230, y 6 to 1106) ----
const F = MOBILE.frame, MX = F.x + F.w / 2;
const FACE = {island: DEVICE.bezel + 12 + 17.5, size: 78 / 1.0475}; // (the face on a phone's island, as Training Innovation's `Face` puts it: its size for a phone seen at its own size)
const faceTop = (y, k) => y + FACE.island * k - (FACE.size * k) / 2;
// while a phone is there: the card keeps three rows and the phone stands UNDER it, as tall as what is left of the stage (Automated Certification's mobile film); `from`, `to`: the
// arrow down from under the card to over the face on the phone's island
const UNDER = (() => {
  const rows = 3, end = cardBottom(rows), y = end + 88, k = (F.y + F.h - 6 - y) / DEVICE.h;
  return {rows, k, x: MX - (DEVICE.w * k) / 2, y, from: end + 12, to: faceTop(y, k) - 8};
})();
// after the camera's move: the phone at the top of the stage (`TOP`), the ticket under it (its manager at its right), then the three certificates one under the other, a line
// coming down at their left with a branch into each (`certs`)
const TOP = (() => { const k = 0.62; return {k, x: MX - (DEVICE.w * k) / 2, y: F.y + 8, bottom: F.y + 8 + DEVICE.h * k}; })();
const MOB = (() => {
  const tk = 1, tw = 334 * tk, th = 232 * tk, ck = 0.55, cw = CERT.w * ck, ch = CERT.h * ck, gap = 14, top = TOP.bottom + 38, x = MX - cw / 2 + 24;
  return {ticket: {k: tk, w: tw, h: th, x: MX - tw / 2, y: TOP.bottom + 44}, face: 62,
    cert: {k: ck, w: cw, h: ch, x, y: i => top + i * (ch + gap), trunk: x - 26}};
})();
// a phone at `to` {x, y, k}, popping about its middle (`g`: 0.9 to 1)
const AHEAD = 0.35; // the mobile card folds to its three rows this long before a phone comes under it
const grownAt = (to, g = 1) => ({x: to.x + (DEVICE.w * to.k * (1 - g)) / 2, y: to.y + (DEVICE.h * to.k * (1 - g)) / 2, k: to.k * g});

// ---- 2 · THE DRAWN CLIPBOARD (not the product's UI: a manager's own list, written by hand; the user's films draw such art in code, as Training Innovation's week). A board with a
// metal clip, a sheet on it: its title, a row a person (name, certificate, the date it expires), a box a row. By the plan's clock (`s.sheet`): a pen ticks the boxes one after the
// other, a date that has passed is circled in red, then the whole grays and a red line strikes it. Its own px (`SHEET_BOX`), placed and scaled: over the band in the horizontal
// film, bigger in the middle of the mobile stage ----
const SHEET_BOX = {w: 640, h: 500, rowY: i => 156 + i * 52, checkX: 560}; // (a row's middle: the paper's top 34, its padding 16, its title 46, its head 34, then 52 a row; the boxes' middle x)
const SHEET_AT = {desk: {x: 800 - 320, y: 372 - 250, k: 1}, mobile: {x: MX - 320, y: F.y + F.h / 2 - 250, k: 1.25}};
function SheetArt({sh, mobile}) {
  const at = mobile ? SHEET_AT.mobile : SHEET_AT.desk, q = POP(clamp(sh.in)), pen = sh.pen;
  return <div className="rc-ct-sheet" data-cut-part="Clipboard" style={{left: at.x, top: at.y, width: SHEET_BOX.w, height: SHEET_BOX.h, opacity: (sh.op * clamp(sh.in * 1.6)).toFixed(3),
    transform: `translateY(${((1 - q) * 22).toFixed(2)}px) scale(${(at.k * mix(0.94, 1, q)).toFixed(4)}) rotate(-1.5deg)`}}>
    <div className="rc-ct-board" style={{filter: sh.gray > 0.001 ? `grayscale(${sh.gray.toFixed(3)}) brightness(${mix(1, 0.78, sh.gray).toFixed(3)})` : undefined}}>
      <i className="rc-ct-clip" aria-hidden="true"/>
      <div className="rc-ct-paper">
        <h4>Certificates to check</h4>
        <div className="rc-ct-shead"><span>Name</span><span>Certificate</span><span>Expires</span><span>Done</span></div>
        {SHEET.rows.map(([name, cert, date], i) => <div key={name} className="rc-ct-srow">
          <span>{name}</span><span>{cert}</span>
          <span className="rc-ct-date">{date}{i === SHEET.late && <svg className="rc-ct-ring" viewBox="0 0 120 44" aria-hidden="true"><ellipse cx="60" cy="22" rx="56" ry="19" pathLength="1" strokeDasharray="1" strokeDashoffset={(1 - sh.circle).toFixed(4)}/></svg>}</span>
          <span className="rc-ct-tick"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5" pathLength="1" strokeDasharray="1" strokeDashoffset={(1 - sh.ticks[i]).toFixed(4)}/></svg></span>
        </div>)}
      </div>
    </div>
    {/* the manager's pen, its tip at the box it ticks */}
    <svg className="rc-ct-pen" viewBox="0 0 40 120" aria-hidden="true" style={{left: SHEET_BOX.checkX - 6, top: SHEET_BOX.rowY(pen.row) - 112, opacity: pen.op.toFixed(3)}}>
      <path d="M8 112 4 96l20-86 8 2-20 86z" fill="#2b4c9b"/><path d="M4 96l4 16 4-14z" fill="#e8d3a0"/><path d="M6 108l2 4 1.6-4z" fill="#111"/><path d="M24 10l8 2 2-8-8-2z" fill="#c9ced2"/>
    </svg>
    {sh.strike > 0.001 && <i className="rc-ct-strike" data-cut-part="Strike" style={{transform: `rotate(-24deg) scaleX(${sh.strike.toFixed(4)})`}}/>}
  </div>;
}

// ---- a mission card on his board (the product's card; the class `rc-wm-card` is Training Innovation's, what its `Swap` keeps seen while the phone fades out under it): it pops
// in as it is posted; its pill pops as it changes color (`--rc-pop`) ----
// `c.leave` (0 to 1): a lesson that is completed LEAVES the Open list (2026-12-03, the user: "it should show in closed not in open"): it slides towards Closed and fades, then
// its room closes up (the list's gap with it)
// `c.check` (0 to 1) + `c.ring` (0 to 1): A LESSON THAT IS COMPLETED GETS A CHECK (the user, 2026-12-06: "once person completes a mission show a checkmark in same style of
// video on each mission done"): the film's own check (the seal's of its first scene: a green disc, a white check) pops on the card's right, between its timer and its date, a ring beating out of it once;
// it stays on the card as it leaves, and on the cards listed under Closed
const DONE_CHECK = <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 12.5l4 4 8-9" fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round"/></svg>;
function DoneCheck({c}) {
  const k = clamp(c.check ?? 0), r = clamp(c.ring ?? 1);
  if (k <= 0) return null;
  return <b className="rc-ct-done" data-cut-part="Check" style={{opacity: clamp(k * 3).toFixed(3), transform: `scale(${mix(0.3, 1, POP(k)).toFixed(4)})`}}>
    {r > 0 && r < 1 && <i style={{opacity: ((1 - r) * 0.7).toFixed(3), transform: `scale(${mix(1, 2.1, r).toFixed(4)})`}}/>}{DONE_CHECK}
  </b>;
}
function PostCard({c}) {
  const p = c.pop ?? 1, q = POP(clamp(p)), e = c.leave ?? 0, go = clamp(e / 0.6), shut = clamp((e - 0.45) / 0.55);
  const gone = e > 0 ? {opacity: (1 - go).toFixed(3), transform: `translateX(${(go * 46).toFixed(2)}px) scale(${mix(1, 0.96, go).toFixed(4)})`,
    ...(shut > 0 ? {maxHeight: `${((1 - shut) * 150).toFixed(1)}px`, marginBottom: `${(-12 * shut).toFixed(1)}px`, overflow: 'hidden'} : null)} : null;
  return <div className={`es-phone-mission sec-phone-card rc-wm-card rc-ct-post${c.pressed ? ' is-pressed' : ''}`} data-iq-target={c.id}
    style={{opacity: p < 1 ? clamp(p * 1.6).toFixed(3) : undefined, transform: p < 1 ? `translateY(${((1 - q) * 14).toFixed(2)}px) scale(${mix(0.9, 1, q).toFixed(4)})` : undefined, '--rc-pop': c.pillPop ?? 1, ...gone}}>
    <MissionChip kind={c.kind} points={c.points} title={c.title} who={c.who ?? undefined} avatar={c.avatar ?? undefined} date={c.date} time={c.time} showExec={c.exec != null} execTime={c.exec ?? undefined} pillTime={c.pill} pillClass={`chip--${c.tone ?? 'green'}`}/>
    <DoneCheck c={c}/>
  </div>;
}
// ---- 6, 7 · his phone over the page with the lessons of his two courses, closed one after the other ----
function LessonsPhone({ph, at}) {
  return <>
    <Face at={at} size={78}/>
    <Device x={at.x} y={at.y} k={at.k} op={at.op} name={`Phone ${PERSON.name}`}>
      <PhoneShell title="Personal Board" tabs={ph.tabs}>{ph.cards.map(c => <PostCard key={c.id} c={{...c, pillPop: c.bump}}/>)}</PhoneShell>
    </Device>
  </>;
}

// ---- 7 · THE CERTIFICATE HE IS ISSUED (2026-12-03): the product's own card, big, popping over the page at the left of his phone, the page a little darker under it. The
// mobile film: over his phone, in the middle of the stage ----
function IssuedCard({c, mobile}) {
  const at = mobile ? {cx: MX, cy: UNDER.y + 300, k: 1.4} : ISSUED, q = POP(clamp(c.pop));
  return <>
    <div className="rc-ct-cert rc-ct-issued" data-cut-part="Certificate issued" style={{left: at.cx - CERT.w / 2, top: at.cy - CERT.h / 2, width: CERT.w, height: CERT.h, opacity: (clamp(c.pop * 1.6) * c.op).toFixed(3),
      transform: `translateY(${((1 - q) * 26).toFixed(2)}px) scale(${(at.k * mix(0.9, 1, q)).toFixed(4)})`}}>
      <Certificate name={PERSON.name} {...ISSUED.cert} prefix="ic" named/>
    </div>
  </>;
}

// ---- the middle of an element on the picture, measured each frame (stage px; `fallback` before it is there): what the arrows and the ticket are put level with ----
function useMiddle(ref, sel, fallback, on = true) {
  const [y, setY] = useState(null);
  useLayoutEffect(() => {
    if (!on) return;
    const stage = ref.current?.closest('.rc-stage'), el = stage?.querySelector(sel);
    if (!el) return;
    const S = stage.getBoundingClientRect(), k = S.width / CUT_W || 1, r = el.getBoundingClientRect(), v = Math.round(((r.top + r.bottom) / 2 - S.top) / k);
    if (v !== y) setY(v);
  });
  return y ?? fallback;
}
// ---- 13 · the purple arrow from the CPR card's Notification Period on the page to the phone over it: it starts at the right of that cell, MEASURED each frame, and ends at the
// phone's left edge (`a.to`: an x) (Automated Certification's `RowArrow`) ----
function RowArrow({a}) {
  const me = useRef(null);
  useLayoutEffect(() => {
    const svg = me.current, stage = svg?.closest('.rc-stage'), el = stage?.querySelector(a.target);
    if (!svg) return;
    if (!el) { svg.style.display = 'none'; return; }
    const S = stage.getBoundingClientRect(), k = S.width / CUT_W || 1, r = el.getBoundingClientRect();
    const x = (r.right - S.left) / k + 20, y = ((r.top + r.bottom) / 2 - S.top) / k, w = Math.max(24, a.to - x), H = 28, m = H / 2;
    svg.style.display = '';
    Object.assign(svg.style, {left: `${x.toFixed(1)}px`, top: `${(y - m).toFixed(1)}px`, width: `${w.toFixed(1)}px`, height: `${H}px`});
    svg.setAttribute('viewBox', `0 0 ${w.toFixed(1)} ${H}`);
    const [line, head] = svg.querySelectorAll('path');
    line.setAttribute('d', `M2 ${m}H${(w - 5).toFixed(1)}`);
    head.setAttribute('d', `M${(w - 21).toFixed(1)} ${m - 10}L${(w - 3).toFixed(1)} ${m}L${(w - 21).toFixed(1)} ${m + 10}`);
  });
  return <svg ref={me} className="rc-sp-arrow" data-cut-part="Arrow" fill="none" stroke={PURPLE} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{opacity: a.op}}><path strokeWidth="3"/><path strokeWidth="4.5"/></svg>;
}
// ---- a purple line from `from` to `to` ([x, y]): straight when the two are level, else along to `bus` (an x), up or down to the card's level, into its left edge; drawn like a
// trim path (`p`), its head once it is there (Training Innovation's `Elbow`). The mobile film's line coming down at the left of the certificates is the same with `bus` at `from`'s
// x: down, then right into the card. `s`: how much bigger it is drawn ----
function Elbow({from, bus, to, p = 1, s = 1}) {
  const [x1, y1] = from, [x2, y2] = to;
  const d = Math.abs(y1 - y2) < 1 ? `M${r2(x1)} ${r2(y1)}L${r2(x2)} ${r2(y2)}` : `M${r2(x1)} ${r2(y1)}L${r2(bus)} ${r2(y1)}L${r2(bus)} ${r2(y2)}L${r2(x2)} ${r2(y2)}`;
  const head = `M${r2(x2 - 18 * s)} ${r2(y2 - 10 * s)}L${r2(x2)} ${r2(y2)}L${r2(x2 - 18 * s)} ${r2(y2 + 10 * s)}`;
  return <svg className="rc-ct-lines" data-cut-part="Arrow" viewBox="0 0 1600 1200" fill="none" stroke={PURPLE} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={d} pathLength="1" strokeDasharray="1" strokeDashoffset={(1 - clamp(p)).toFixed(4)} strokeWidth={3 * s}/>
    {p > 0.96 && <path d={head} strokeWidth={4.5 * s} opacity={((p - 0.96) / 0.04).toFixed(3)}/>}
  </svg>;
}
// ---- a person by what they are given (the manager at the ticket's right): the avatar, the name under it, what they are under that ----
function Person({who, x, y, s, pop = 1, note = null}) {
  return <div className="sec-tr-face rc-ct-person" data-cut-part={`Person ${who.name}`} style={{left: x, top: y, width: s, opacity: clamp(pop / 0.6).toFixed(3), transform: pop < 1 ? `scale(${mix(0.6, 1, POP(clamp(pop))).toFixed(4)})` : undefined}}>
    <Img className="adx-avatar" src={who.avatar} alt="" style={{width: s, height: s}}/><b>{who.name}</b>{note ? <small>{note}</small> : null}
  </div>;
}

// ---- 15 · the ticket the late renewal raises, at the phone's right LEVEL WITH THE MISSION'S CARD (measured on the picture), a straight arrow to it, the manager at its right.
// The mobile film: under the phone, the arrow down, the manager at its right ----
function Raised({r, mobile}) {
  const me = useRef(null), T = RIGHT.ticket, cardY = useMiddle(me, '[data-rc-layer="renew"] [data-iq-target="renew-card"]', PH.y + 250 * PH.k, !mobile);
  const box = mobile ? {x: MOB.ticket.x, y: MOB.ticket.y, k: MOB.ticket.k, w: MOB.ticket.w, h: MOB.ticket.h} : {x: RIGHT.x, y: Math.max(24, cardY - T.h / 2), k: T.k, w: T.w, h: T.h};
  const fx = box.x + box.w + RIGHT.faceGap, fy = box.y + (box.h - RIGHT.face) / 2 - 12;
  return <div ref={me} className="rc-ct-sub">
    {r.arrow > 0.001 && (mobile ? <ArrowDown a={{from: [MX, TOP.bottom + 8], to: [MX, box.y - 6], op: r.arrow}} s={1.2}/>
      : <Arrow a={{from: [PH.right + PH.edge + RIGHT.pad, box.y + box.h / 2], to: [box.x - RIGHT.pad, box.y + box.h / 2], op: r.arrow}}/>)}
    <Card c={{id: 'ticket', x: box.x, y: box.y, k: box.k, pop: r.pop, mission: r.mission}} name="Ticket Renewal Delay"/>
    <Person who={MANAGER} x={fx} y={fy} s={mobile ? MOB.face : RIGHT.face} pop={r.face} note="Manager"/>
  </div>;
}

// ---- 17, 18 · his three certificates (the product's card), one under the other, an arrow out of the renewed card in the mission branching to each (measured: the attached
// card's middle); each one's Expires turning to the new date with a small pop (`--rc-bump`). The mobile film: under the phone, a line coming down at their left ----
function Certs({c, mobile, tight = false}) {
  const me = useRef(null), docY = useMiddle(me, '[data-rc-layer="renew"] [data-iq-target="pdf-license"]', PH.y + 0.55 * DEVICE.h * PH.k, !mobile);
  const C = mobile ? MOB.cert : certBoxOf(tight), certY = C.y, at = i => (mobile ? {x: C.x, y: C.y(i)} : {x: RIGHT.x, y: certY(i)});
  const from = mobile ? null : [PH.right + RIGHT.pad, docY], bus = mobile ? null : (PH.right + RIGHT.pad + RIGHT.x - 8) / 2;
  return <div ref={me} className="rc-ct-sub">
    {c.cards.map((x, i) => (x.arrow > 0.001 ? (mobile
      ? <Elbow key={`a-${x.id}`} from={[C.trunk, TOP.bottom + 10]} bus={C.trunk} to={[C.x - 6, at(i).y + C.h / 2]} p={x.arrow} s={0.9}/>
      : <Elbow key={`a-${x.id}`} from={from} bus={bus} to={[RIGHT.x - 8, certY(i) + C.h / 2]} p={x.arrow}/>) : null))}
    {c.cards.map((x, i) => { const q = POP(clamp(x.pop)), a = at(i);
      return x.pop > 0.001 ? <div key={x.id} className="rc-ct-cert" data-cut-part={`Certificate ${x.title}`} style={{left: a.x, top: a.y, width: CERT.w, height: CERT.h, opacity: clamp(x.pop * 1.6).toFixed(3),
        transform: `translateY(${((1 - q) * 20).toFixed(2)}px) scale(${C.k.toFixed(4)})`, '--rc-bump': x.bump.toFixed(4)}}>
        <Certificate name={PERSON.name} title={x.title} term={x.term} issued={x.issued} expires={x.expires.date} daysLeft={x.expires.left} prefix={x.id} named/>
      </div> : null; })}
    {c.box && <i className="rc-ct-box" data-iq-target="certs-box" style={{left: at(0).x, top: at(0).y, width: C.w, height: at(2).y + C.h - at(0).y}}/>}
  </div>;
}

// ---- the mobile film's card: how far each row is folded away while a phone stands under it (the certificate and the row the scene is about stay: `B` is the plan's), the
// three lessons' block and the Status column for the outlines (the page's own names, found in the card first) ----
function foldOf(B, t, u) {
  // (each folds as the scene that does not need it starts, and comes back once the last phone has gone, `B.drillOut + XF`, as the card grows again)
  const off = (a, b) => prog(t, a, M) * (1 - prog(t, b, M)), back = B.drillOut + XF, courses = Math.max(off(B.up, back), prog(t, B.phone3 - AHEAD, M));
  return {a1: u, a2: u, a3: u, a: courses, b: courses, cpr: off(B.task, back), drill: prog(t, B.phone3 - AHEAD, M)};
}
const CARD_MARKS = <i className="rc-ct-mblock" data-iq-target="missions-a" aria-hidden="true" style={{top: 2 * CEM.row + 4, height: 3 * CEM.row - 8}}/>;
const CARD_OVER = <i className="rc-cem-col" data-iq-target="col-status" aria-hidden="true" style={{left: 400 + 5, width: 140 - 10}}/>;

export default function CertTrackingCut({words = null, hide = null, layout = null, captions = false}) {
  const frame = useCurrentFrame(), config = useVideoConfig(), {fps} = config, stage = useRef(null), mobile = isMobile(config); // (a portrait picture: the mobile film, lib/remotion/mobileCore.mjs)
  const cut = useMemo(() => makeCertTrackingCut(words ?? undefined, {layout}), [words, layout]), t = cut.planAt ? cut.planAt(frame / fps) : frame / fps;
  const s = cut.stateAt(t), w = s.web, B = cut.B;
  const mo = mobile ? null : cut.look?.motion, move = id => layerMotion(mo, id, t); /* (the motion look, the horizontal film's: lib/remotion/motionCore.mjs) */
  // where his phone is: over the page at its right (the mobile film: under the page's card); the renewal's, after the camera's move, at the left (the mobile film: at the top)
  const over = mobile ? UNDER : {x: OVER.x, y: OVER.y, k: OVER.k};
  const renewAt = s.renew ? (mobile ? (() => { const a = grownAt(UNDER, s.renew.grow); return {x: mix(a.x, TOP.x, s.cam), y: mix(a.y, TOP.y, s.cam), k: mix(a.k, TOP.k, s.cam)}; })() : {x: s.renew.x, y: s.renew.y, k: s.renew.k}) : null;
  const pageState = {view: 'certs', level: w.level, openB: 0, live: w.live, rows: w.rows, courses: w.items, panel: PANEL_COPY, cols: ['status']};
  // (how much a phone is there over the page; the mobile card keeps three rows then: it folds JUST BEFORE a phone comes (`AHEAD` s), so the phone never stands on its rows, and
  // unfolds once the last one has gone; it stays folded through the camera's move, the card going with the page)
  const under = mobile ? Math.max(prog(t, B.phone1 - AHEAD, AHEAD) * (1 - prog(t, B.drillOut + XF, M)), prog(t, B.phone3 - AHEAD, AHEAD)) : s.phoneOver;
  return <CutFrame cut={cut} t={t} hide={hide} stage={stage} captions={captions}>
    {mobile && <MobileBox/>}
    {/* 2 · THE DRAWN CLIPBOARD: over the band, the words in the band; it goes as the page comes */}
    {mo?.scenes ? <Layer id="notes"><MotionNotes sc={mo.scenes.notes} t={t}/></Layer> : s.sheet && <Layer id="art"><SheetArt sh={s.sheet} mobile={mobile}/></Layer>}
    {/* 3 to 14 · the Certifications page edge to edge over the band; it goes off to the left as the camera moves on. The mobile film: its card, the desktop first */}
    {w.op > 0.001 && <Layer id="web" op={w.op} move={move('web')}><div className="rc-ct-cam" style={w.x ? {transform: `translateX(${w.x.toFixed(2)}px)`} : undefined}>
      {mobile ? <Compact age={w.since} intro={{hold: 0.9, morph: 0.6}} desk={<CertificationStage state={pageState} bare={BOARD}/>}>
        {q => <CertsCard q={q} level={w.level} live={w.live} list={w.rows} courses={w.items} short={SHORT} fold={foldOf(B, t, under)} named rowsH={mix(CEM.full, UNDER.rows * CEM.row, under)} marks={CARD_MARKS} over={CARD_OVER}/>}
      </Compact> : <CertificationStage state={pageState} bare={BOARD}/>}
    </div></Layer>}
    {/* 6 to 14 · HIS PHONE ON TOP OF THE PAGE, IN THE MIDDLE OF THE PICTURE (`OVER`; the user, 2026-12-03: "put them center"; the page a little darker under it): his lessons, then each mission first its card, opened outside the phone. A
        layer over the page (`.rc-ct-over`: the page is z-index 4 in the art) */}
    {/* the outlines that belong to the page (a mark `on: 'page'`): over the page, UNDER the shade and the phone that stand over it (`.rc-ct-pagemarks`): a row's outline goes under
        the phone and comes out at its other side, up to the page's details panel */}
    {!mobile && <Layer id="pagemarks" className="rc-ct-pagemarks"><div className="rc-ct-pageclip"><Marks cut={cut} t={t} stage={stage} on="page"/></div></Layer>}{/* (no cut at the phone's middle any more: the phone is in the MIDDLE of the picture, 2026-12-03, and a row's outline passes under it and goes on at its other side, up to the page's details panel, which covers the row: `.rc-ct-pageclip`) */}
    {s.shade > 0.001 && !mobile && <Layer id="shade" className="rc-ct-over"><i className="rc-ct-shade" data-cut-part="Phone shade" style={{opacity: s.shade.toFixed(3)}}/></Layer>}
    {s.lessonsPhone && <Layer id="lessons" className="rc-ct-over" move={move('lessons')}><LessonsPhone ph={s.lessonsPhone} at={{...grownAt(over, s.lessonsPhone.grow), op: s.lessonsPhone.op * (mobile && s.issuedCard ? 1 - 0.7 * s.issuedCard.dim : 1)}}/></Layer>}
    {/* 7 · the certificate he is issued, over the page at the left of his phone */}
    {s.issuedCard && <Layer id="issuedcard" className="rc-ct-over"><IssuedCard c={s.issuedCard} mobile={mobile}/></Layer>}
    {s.upload && <Layer id="upload" op={s.upload.op} className="rc-ct-over" move={move('upload')}>
      <Swap at={{...over, op: 1}} board={s.upload.board} open={s.upload.open} expand={s.upload.expand} name="Upload CPR Card" card={<PostCard c={s.upload.card}/>} cardId={s.upload.card.id}>
        <div className="rc-sp-inphone"><CertificationStage state={{view: 'phone', cut: true, doc: s.upload.doc, expand: 1, timer: s.upload.timer, place: FULL, mission: UPLOAD}}/></div>
      </Swap>
    </Layer>}
    {s.drill && <Layer id="drill" op={s.drill.op} className="rc-ct-over" move={move('drill')}>
      <Swap at={{...over, op: 1}} board={s.drill.board} open={s.drill.open} expand={s.drill.expand} name="Fire Drill Walkthrough" card={<PostCard c={s.drill.card}/>} cardId={s.drill.card.id}>
        <div className="rc-sp-inphone"><Panel kind="Checklist" points={15} title={DRILL.title} location={DRILL.location} who={PERSON.name} date={DRILL.date} exec={s.drill.exec} timer={s.drill.timer}
          scale={FULL.scale} height={FULL.height} left={FULL.left} top={FULL.top} expand={1}>
          {DRILL.steps.map(([id, q], i) => <Question key={id} id={id} n={i + 1} q={q} options={['Yes', 'No']} answer={i < s.drill.answered ? 0 : null}/>)}
        </Panel></div>
      </Swap>
    </Layer>}
    {/* 13 · the arrow from the CPR card's Notification Period to his phone (the mobile film: down from under the card to the phone) */}
    {s.rowArrow.op > 0.001 && mobile && <Layer id="rowarrow" className="rc-ct-over"><ArrowDown a={{from: [MX, UNDER.from], to: [MX, UNDER.to], op: s.rowArrow.op}} s={1.5}/></Layer>}
    {/* 13 to 18 · the renewal's phone: over the page, then at the left (the mobile film: at the top), its card late, opened outside the phone, the renewed card attached */}
    {s.renew && renewAt && <Layer id="renew" op={s.renew.op} className="rc-ct-over" move={move('renew')}>
      <Swap at={{...renewAt, op: 1}} board={s.renew.board} open={s.renew.open} expand={s.renew.expand} name="Renew CPR Card" tabs={s.renew.tabs} card={s.renew.card ? <PostCard c={s.renew.card}/> : null} cardId={s.renew.card?.id ?? 'renew-card'}>
        <div className="rc-sp-inphone"><CertificationStage state={{view: 'phone', cut: true, doc: s.renew.doc, expand: 1, timer: s.renew.timer, place: FULL, mission: RENEWAL}}/></div>
      </Swap>
    </Layer>}
    {/* 15 · the ticket and the manager */}
    {s.raised && <Layer id="raised" op={s.raised.op} className="rc-ct-over"><Raised r={s.raised} mobile={mobile}/></Layer>}
    {/* 17, 18 · his three certificates */}
    {s.certs && <Layer id="certs" op={s.certs.op} className="rc-ct-over"><Certs c={s.certs} mobile={mobile} tight={!!mo}/></Layer>}
  </CutFrame>;
}

