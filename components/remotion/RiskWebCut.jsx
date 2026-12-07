'use client';
// Risk Prevention, a website video: a Remotion composition (1600 x 900 drawn, scaled to the video's size) made of the product's own pieces, each set by
// lib/remotion/riskWebCut.mjs as a function of the time (the script, the scenes and WHOSE WAY each one is: the top of that file). Written with its four tellings from the
// start (the user, 2026-12-05: "do all the videos from Risk Prevention to Knowledge Continuity, and put them in website").
// Props (Remotion's input props): `words`, the words retyped ({key: text}, lib/remotion/cutWords.mjs), `hide`, the key of the text being retyped, `layout` ('narrator': the
// narrator's film; 'narrator-motion': the motion look), `captions` (what the voice says at the bottom of the picture, as every film takes it).
// The frame, the titles, the band, the cursor, the outlines are every cut's (CutParts.jsx). The pieces:
//   3, 4 · the four missions alone (SectionParts `Card`: the board's own card) round Taskmaverick's mark and its ring (`Scan`, this film's); the survey's card alone, the
//          people it is assigned to under it (Training Innovation's `Person`, the stem of Auditing Effectively's `Team`), its months (`Months`, this film's)
//   5, 6 · Risk & Liability's survey (components/sections/RiskStage.jsx `RiskPanel`) open outside a phone, its header saying its type; the alert Ticket level with the Yes
//          that raised it (measured), a straight arrow (SectionParts `Arrow`), the manager's section over it (Workflow Automation's `Manager`); the camera's pan; the
//          escalation at the ticket's right
//   7, 8 · the ticket's resolution, the product's `MissionPanel` (Auditing Effectively's North audit): it grows out of the ticket's card; its steps, its notes, its photo,
//          its video statement recorded in the viewfinder (Auditing Effectively's `Shot`: a video proof never plays)
//   9 to 13 · Risk & Liability's report (components/sections/RiskStage.jsx, its `bare` way), the alert's resolution under the survey's answers (`Record`, in the report's
//          additive slot `state.after`), the list going up by whole rows so that the record is seen whole
// THE MOBILE FILM (a vertical picture, `isMobile(useVideoConfig())`) is laid out HERE in the mobile stage (`MobileBox`: the camera looks at that box and never moves), one
// thing under the other (`MOB`); the plan is the same. The missions are one column under the mark; the survey is at the top and the ticket UNDER it, the arrow out of the
// Yes and down beside it (`AnswerArrow`, the mobile films' rule); the ticket then goes to the top and its escalation comes UNDER it; the resolution is alone, as tall as the
// stage; the report is its smaller card (RiskWebRecordsCard.jsx). Classes of its own: .rc-rp-* (RiskWebCut.css).
// THE MOTION LOOK (the layout 'narrator-motion', a cut that says `look.motion`; the horizontal film only): the frame is CutParts' `MotionFrame`; here are its four drawn
// scenes (RiskWebMotion.jsx) and each layer's way in and out (`move`).
import {useLayoutEffect, useMemo, useRef, useState} from 'react';
import {Img, useCurrentFrame, useVideoConfig} from 'remotion';
import {CutFrame, MobileBox} from './CutParts';
import {Arrow, ArrowDown, Card, Layer} from './SectionParts';
import {FULL, Person} from './MicroTrainingCut';   // (Training Innovation's: an opened mission's place in a box as big as the phone; a person at a card's side)
import {Manager} from './WorkflowCut';              // (Workflow Automation's: the manager's section over a ticket)
import {Shot} from './AuditingWebCut';              // (Auditing Effectively's viewfinder: a video proof is a picture, never a clip that plays)
import {PHONE_STACK} from './phoneStackMobile.mjs';
import {MotionEarly, MotionRecords, MotionRisks, MotionShield} from './RiskWebMotion'; // (the motion look's own drawn scenes)
import {RiskWebRecordsCard} from './RiskWebRecordsCard';                               // (the report's smaller card: the mobile film only)
import RiskStage, {RiskPanel} from '../sections/RiskStage';
import {MissionPanel} from '../sections/parts';
import {A, ALERT, ANSWERED, BOARD, ESC, EVIDENCE, FACE_AT, HUB, LIST_ROW, MANAGER, MONTHS, ONE, PERSON, RECORD, RES, SCAN, SCAN_CARDS, SURVEY_BOX, TEAM, TK, makeRiskWebCut} from '@/lib/remotion/riskWebCut.mjs';
import {CUT_W, POP, clamp, mix} from '@/lib/remotion/cutCore.mjs';
import {CARD, DEVICE} from '@/lib/remotion/sectionCore.mjs';
import {MOBILE, isMobile} from '@/lib/remotion/mobileCore.mjs';
import {layerMotion} from '@/lib/remotion/motionCore.mjs'; // (the motion look: how a layer comes in and goes)
import '../EfficiencyStoryDemo.css';       // (the films' shared pieces the sections' art leans on, as Training Innovation's film imports them)
import '../ImprovedQualityDemo.css';
import '../ImprovedQualityV2Demo.css';    // .iq2-report (the web window), .iq2-mission (a mission's panel)
import '../LiveOversightDemo.css';        // .iq-ur, .iq-dr: the report's page
import '../EfficiencyV2Demo.css';
import '../web/web.css';
import '../sections/sections.css';
import '../sections/sectionStyles';       // .sec-rk-* (Risk & Liability's stage)
import './OversightCut.css';              // .rc-lo-board, .rc-lo-page: a web page edge to edge
import './RiskWebCut.css';

const PURPLE = '#7b3cf0'; // (the arrows of the flows: components/sections/parts.jsx)
const IN_SURVEY = '[data-rc-layer="survey"]';
const pop = p => `scale(${mix(0.6, 1, POP(clamp(p))).toFixed(4)})`;

// ---- where the mobile film puts things (the film's px, in the mobile stage `MOBILE.frame`: x 370 to 1230, y 6 to 1106) ----
const F = MOBILE.frame, MX = F.x + F.w / 2;
const MOB = (() => {
  const sk = 1.42, sw = CARD.w * sk, sh = CARD.h * sk, ok = 1.85, ow = CARD.w * ok, oh = CARD.h * ok;
  const tk = 1.3, tw = CARD.w * tk, th = CARD.ticket * tk, lane = F.x + F.w - 120, bk = 1.3, bw = CARD.w * bk, bh = CARD.ticket * bk; // (`lane`: x 1110, the way the arrow comes down, at the survey's right)
  // the column the four missions stand in under the mark: the HR ones first
  const order = [...SCAN_CARDS].sort((a, b) => Number(b.hr) - Number(a.hr) || a.turn - b.turn).map(c => c.id);
  return {
    scan: {x: MX, y: 112, r: 72, k: sk, cardX: MX - sw / 2, cardY: id => 218 + order.indexOf(id) * (sh + 24)},
    one: {k: ok, w: ow, h: oh, x: MX - ow / 2, y: 70, face: 112, slot: 196, stem: 64, monthsY: 650, monthsK: 1.45},
    survey: {x: PHONE_STACK.top.x, y: 130, k: 1},                                 // the survey at the top, at its own size (the mobile films' phone at the top; it is short: lower, so the two stand in the stage's middle)
    ticket: {x: lane - 70 - tw, y: 730, k: tk, w: tw, h: th, lane},                // the ticket UNDER it, at the lane's left: the arrow comes INTO ITS RIGHT SIDE, so its section can stand over it
    top: {x: MX - bw / 2, y: 150, k: bk, w: bw, h: bh},                           // the ticket once the survey has gone: at the top, bigger
    esc: {x: MX - bw / 2, y: 680, k: bk},                                         // its escalation UNDER it
    res: PHONE_STACK.solo,                                                        // the resolution alone: as tall as the stage
  };
})();
// the survey's panel in its box (the box's own px are the phone's): scaled about its middle, as `FULL` has it, but only as tall as its three questions
const SURVEY_PLACE = (() => { const height = SURVEY_BOX.h / FULL.scale; return {left: FULL.left, top: (SURVEY_BOX.h - height) / 2, scale: FULL.scale, height, heading: 'Survey', expand: 1}; })();

// ---- 3 · TASKMAVERICK'S MARK, SCANNING (this film's own: no old film has it): a white disc with the product's mark, a ring turning round it (`turn`: degrees, by the
// clock), a line out to each mission it has found (`found`: 0 to 1 each; the horizontal film: the missions are at its sides) ----
function Scan({s, at, lines}) {
  const R = at.r + 34;
  return <div className="rc-rp-scan" data-cut-part="Taskmaverick scanning" style={{opacity: s.op < 1 ? s.op.toFixed(3) : undefined}}>
    {lines && <svg className="rc-rp-scan-lines" viewBox={`0 0 ${CUT_W} 900`} aria-hidden="true">
      {lines.map((l, i) => (s.found[l.turn] > 0.001 ? <path key={i} d={`M${l.from[0].toFixed(1)} ${l.from[1].toFixed(1)}L${l.to[0].toFixed(1)} ${l.to[1].toFixed(1)}`} pathLength="1" strokeDasharray="1" strokeDashoffset={(1 - s.found[l.turn]).toFixed(3)}/> : null))}
    </svg>}
    <i className="rc-rp-scan-sweep" style={{left: at.x - R, top: at.y - R, width: 2 * R, height: 2 * R, transform: `rotate(${(s.turn % 360).toFixed(2)}deg) scale(${mix(0.5, 1, POP(clamp(s.pop))).toFixed(4)})`}}/>
    <i className="rc-rp-scan-ring" style={{left: at.x - R, top: at.y - R, width: 2 * R, height: 2 * R, transform: pop(s.pop)}}/>
    <div className="rc-rp-scan-disc" style={{left: at.x - at.r, top: at.y - at.r, width: 2 * at.r, height: 2 * at.r, transform: pop(s.pop)}}><Img src="/mission-logo.png" alt=""/></div>
  </div>;
}
// the lines from the ring to the inner corner of each mission (the horizontal film)
const SCAN_LINES = SCAN_CARDS.map(c => {
  const left = c.x < SCAN.x, tx = left ? c.x + SCAN.w + 8 : c.x - 8, ty = c.y + SCAN.h / 2, a = Math.atan2(ty - SCAN.y, tx - SCAN.x), r = SCAN.r + 40;
  return {turn: c.turn, from: [SCAN.x + Math.cos(a) * r, SCAN.y + Math.sin(a) * r], to: [tx, ty]};
});

// ---- 4 · ONE CARD, MANY PEOPLE (the CEO, 2026-12-03): everyone the survey is assigned to, UNDER its card: a small line down from the card's middle to a bar over them, a
// face and a name each (Auditing Effectively's `Team`, Training Innovation's `Person`); then how often it comes back: a purple pill, and its months lighting one after the
// other (this film's own). `at`: the card's box and the sizes under it (`ONE`, or the mobile film's) ----
const REPEAT = <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17 2.6l3.4 3.4L17 9.4M3.6 11V9.6A3.6 3.6 0 0 1 7.2 6h13M7 21.4L3.6 18 7 14.6M20.4 13v1.4a3.6 3.6 0 0 1-3.6 3.6h-13" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round"/></svg>;
const TICK = <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 12.5l4 4 8-9" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round"/></svg>;
function Assigned({one, at, mobile}) {
  const N = TEAM.length, x0 = at.x + (at.w - N * at.slot) / 2, fx = i => x0 + i * at.slot + (at.slot - at.face) / 2, mid = i => (fx(i) + at.face / 2).toFixed(1), fy = at.y + at.h + at.stem, barY = (fy - 15).toFixed(1);
  const k = at.monthsK ?? 1;
  return <div className="rc-rp-sub" style={{opacity: one.op < 1 ? one.op.toFixed(3) : undefined}}>
    {one.stem > 0.001 && <svg className="rc-wm-stem" viewBox={`0 0 ${CUT_W} 900`} width={CUT_W} height={900} fill="none" stroke={PURPLE} strokeWidth={mobile ? 4 : 3} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{opacity: one.stem.toFixed(3)}}>
      <path d={`M${(at.x + at.w / 2).toFixed(1)} ${(at.y + at.h + 8).toFixed(1)}V${barY}M${mid(0)} ${barY}H${mid(N - 1)}${Array.from({length: N}, (_, i) => `M${mid(i)} ${barY}v8`).join('')}`}/>
    </svg>}
    <div className={at.face >= 110 ? 'rc-rp-people is-big' : 'rc-rp-people'}>{one.people.map((who, i) => (who.pop > 0.001 ? <Person key={who.key} who={who} x={fx(i)} y={fy} s={at.face} pop={who.pop}/> : null))}</div>
    {one.period > 0.001 && <div className={`rc-rp-months${mobile ? ' is-stacked' : ''}`} data-cut-part="Every month" style={{top: at.monthsY, transform: k !== 1 ? `scale(${k})` : undefined}}>
      <span className="rc-rp-every" style={{opacity: clamp(one.period / 0.6).toFixed(3), transform: pop(one.period)}}>{REPEAT}Every Month</span>
      <span className="rc-rp-chips">{MONTHS.map((m, i) => <span key={m} className={`rc-rp-month${one.months[i] > 0.001 ? ' is-lit' : ''}`} style={{opacity: clamp(one.period / 0.6).toFixed(3), transform: one.months[i] > 0.001 && one.months[i] < 1 ? pop(one.months[i]) : undefined}}>
        <i>{one.months[i] > 0.001 ? TICK : null}</i>{m}</span>)}</span>
    </div>}
  </div>;
}

// ---- 7, 8 · THE TICKET'S RESOLUTION: a guided mission in the product's own panel (Auditing Effectively's North audit: the same `MissionPanel`, its proofs the same way):
// its header says Ticket; its instructions; three steps answered one by one; the interview's notes, typed; a photo; a video statement recorded in the viewfinder, then
// the blue play button. `r`: the plan's state; `place`: `FULL` ----
function Resolution({r, place}) {
  const noted = r.note.length >= RES.note.text.length;
  const items = [
    ...RES.steps.map(([id, q], i) => ({id, type: 'yesno', q, answer: r.steps > i ? 'yes' : null, flip: true})),
    {id: RES.note.id, type: 'text', q: RES.note.q, value: r.note, placeholder: 'Type here'},
    {id: RES.photo.id, type: 'photo', q: RES.photo.q, state: r.photo, poster: EVIDENCE.photo, file: RES.photo.file},
    {id: RES.video.id, type: 'video', q: RES.video.q, proof: r.video === 'ask' ? {kind: 'video', state: 'ask'} : {kind: 'video', state: r.video, poster: EVIDENCE.video, file: RES.video.file, node: <Shot src={EVIDENCE.video} {...r.shot}/>}},
  ];
  const done = r.steps + (noted ? 1 : 0) + (r.photo === 'done' ? 1 : 0) + (r.video === 'done' ? 1 : 0);
  return <MissionPanel heading="Ticket" kind="Ticket" points={null} title={RES.title} location={RES.location} who={RES.who} date={RES.date} timer="00:07:12" brief={{instructions: RES.brief}}
    groupTitle={{name: 'Resolution Steps', count: `${done}/6`}} items={items} scrollMix={r.scroll} expand={1} name="Ticket resolution" {...place}/>;
}

// the mobile film's arrow out of the Yes (this film's own: the mobile films' `AnswerArrow` lands on a card's TOP, where this ticket's section stands from "management" on):
// out of the survey's right side at the answer's height, down a lane, then INTO THE TICKET'S RIGHT SIDE, its head pointing left; drawn like a trim path (`p`)
function SideArrow({from, lane, to, p, s = PHONE_STACK.arrow}) {
  const [x1, y1] = from, [x2, y2] = to, r = 16, f = n => n.toFixed(1);
  return <svg data-cut-part="Arrow" viewBox="0 0 1600 900" fill="none" stroke={PURPLE} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{position: 'absolute', left: 0, top: 0, zIndex: 4, width: 1600, height: 900, overflow: 'visible'}}>
    <path d={`M${f(x1)} ${f(y1)}H${f(lane - r)}Q${f(lane)} ${f(y1)} ${f(lane)} ${f(y1 + r)}V${f(y2 - r)}Q${f(lane)} ${f(y2)} ${f(lane - r)} ${f(y2)}H${f(x2)}`} pathLength="1" strokeDasharray="1" strokeDashoffset={(1 - Math.min(1, p)).toFixed(4)} strokeWidth={3 * s}/>
    {p > 0.96 && <path d={`M${f(x2 + 18 * s)} ${f(y2 - 10 * s)}L${f(x2)} ${f(y2)}L${f(x2 + 18 * s)} ${f(y2 + 10 * s)}`} strokeWidth={4.5 * s} opacity={Math.min(1, (p - 0.96) / 0.04).toFixed(3)}/>}
  </svg>;
}

// ---- 5 to 8 · THE CASE: Ben R's survey, the alert it raises, its escalation, its resolution by Dan K. One component: the ticket stands LEVEL WITH THE YES THAT RAISED IT
// as the picture measures it (the survey stays in the page, unseen, for as long as the ticket needs its place), and the resolution grows out of the ticket's own box ----
function Case({s, mobile, move}) {
  const me = useRef(null), [yes, setYes] = useState(mobile ? MOB.survey.y + 250 : TK.yes), sv = s.survey, c = s.chain, r = s.res;
  useLayoutEffect(() => {
    const stage = me.current?.closest('.rc-stage'), el = stage?.querySelector(`${IN_SURVEY} [data-iq-target="yes-q2"]`);
    if (!stage || !el) return;
    const S = stage.getBoundingClientRect(), K = S.width / CUT_W || 1, b = el.getBoundingClientRect(), y = Math.round(((b.top + b.bottom) / 2 - S.top) / K);
    if (b.height > 0 && y !== yes) setYes(y);
  });
  if (!sv && !c && !r) return null;
  // (the mobile film has no pan: the survey and its arrow go FIRST, in the first third of the move, then the ticket goes up to the top by itself)
  const cam = mobile ? clamp((s.cam - 0.34) / 0.66) : s.cam, gone = mobile ? 1 - clamp(s.cam / 0.3) : 1;
  // the survey's box; the ticket (level with the Yes; the mobile film: under the survey, then at the top); its escalation; the resolution's box
  const box = mobile ? MOB.survey : {x: A.x + (sv?.x ?? 0), y: SURVEY_BOX.y, k: A.k};
  const ty = clamp(yes - TK.h / 2, TK.min, A.bottom - TK.h);
  const tAt = mobile ? {x: mix(MOB.ticket.x, MOB.top.x, cam), y: mix(MOB.ticket.y, MOB.top.y, cam), k: mix(MOB.ticket.k, MOB.top.k, cam)} : {x: TK.x + (c?.x ?? 0), y: ty, k: TK.k};
  const tw = CARD.w * tAt.k, th = CARD.ticket * tAt.k;
  const eAt = mobile ? MOB.esc : {x: TK.x + TK.x - A.x + (c?.x ?? 0), y: ty, k: TK.k};
  const rAt = mobile ? MOB.res : {x: A.x, y: A.y, k: A.k};
  const ticketM = c && {kind: 'Ticket', title: ALERT.title, responses: ALERT.responses, response: ALERT.response, location: ALERT.location, date: ALERT.date, time: ALERT.time, pill: c.ticket.pill, tone: c.ticket.tone, who: null, exec: null};
  const escM = c?.esc && {kind: 'Ticket', title: ESC.title, responses: ESC.responses, response: ESC.response, location: ESC.location, date: ESC.date, time: ESC.time, pill: c.esc.pill, tone: 'green', who: null, exec: null};
  // the resolution grows out of the ticket's box (the horizontal film): clipped to it at first, the clip opening to the whole mission; its header starts where the card's top is
  const g = r ? (mobile ? 1 : r.grow) : 1, e = g * g * (3 - 2 * g), fromTop = (ty - rAt.y) / rAt.k, fromBottom = (rAt.y + DEVICE.h * rAt.k - (ty + TK.h)) / rAt.k;
  const clip = e < 1 ? `inset(${(Math.max(0, fromTop) * (1 - e)).toFixed(2)}px 0 ${(Math.max(0, fromBottom) * (1 - e)).toFixed(2)}px 0 round ${mix(10, 20, e).toFixed(2)}px)` : undefined;
  const faceOf = at => ({x: at.x + FACE_AT.dx, y: at.y + FACE_AT.dy, s: FACE_AT.s});
  return <div ref={me} className="rc-rp-sub">
    {/* 5 · the survey, open, its header saying its type; whose it is at its top left corner */}
    {sv && <Layer id="survey" op={sv.op * gone} move={move('survey')}>
      <div className="rc-wm-full is-plain rc-rp-open" data-cut-part="Discrimination Survey" style={{width: DEVICE.w, height: SURVEY_BOX.h, transform: `translate(${box.x.toFixed(2)}px, ${box.y.toFixed(2)}px) scale(${box.k.toFixed(4)})`}}>
        <div className="rc-sp-inphone"><RiskPanel s={{kind: 'survey', place: SURVEY_PLACE, who: PERSON.name, answers: sv.answers, trigger: 'q2', timer: sv.timer}}/></div>
      </div>
      <div className="rc-rp-people">{(() => { const f = faceOf(box); return <Person who={PERSON} x={f.x} y={f.y} s={f.s} pop={1}/>; })()}</div>
    </Layer>}
    {/* 5, 6 · the alert ticket, the arrow out of the Yes, the manager's section; the camera's pan; the escalation at its right (the mobile film: under it) */}
    {c && <Layer id="chain" move={move('chain')}>
      {mobile
        ? (c.arrow * gone > 0.001 ? <div className="rc-rp-sub" style={{opacity: gone < 1 ? gone.toFixed(3) : undefined}}><SideArrow from={[PHONE_STACK.side.right.x, yes]} lane={MOB.ticket.lane} to={[MOB.ticket.x + MOB.ticket.w + 12, MOB.ticket.y + MOB.ticket.h / 2]} p={c.arrow}/></div> : null)
        : (c.arrow > 0.001 ? <Arrow a={{from: [A.right + TK.pad + c.x, yes], to: [tAt.x - TK.pad, yes], op: c.arrow}}/> : null)}
      {c.manager > 0.001 && <Manager at={tAt} n={1} op={c.manager * c.ticket.op} board={ALERT.board}/>}
      <div className="rc-sp-layer is-bare"><Card c={{id: 'alert', ...tAt, pop: c.ticket.pop, op: c.ticket.op, moving: cam > 0 && cam < 1, mission: ticketM}} name="Alert ticket" pill={c.ticket.pillPop}/></div>
      {c.esc && <div className="rc-rp-sub" style={{opacity: c.esc.op < 1 ? c.esc.op.toFixed(3) : undefined}}>
        {c.esc.arrow > 0.001 && (mobile
          ? <ArrowDown a={{from: [MX, tAt.y + th + 12], to: [MX, eAt.y - 128], op: c.esc.arrow}} s={1.2}/>
          : <Arrow a={{from: [tAt.x + tw + TK.pad, ty + TK.h / 2], to: [eAt.x - TK.pad, ty + TK.h / 2], op: c.esc.arrow}}/>)}
        {c.esc.manager > 0.001 && <Manager at={eAt} n={1} op={c.esc.manager} board={ESC.board}/>}
        <div className="rc-sp-layer is-bare"><Card c={{id: 'escalation', ...eAt, pop: c.esc.pop, mission: escM}} name="Escalation alert"/></div>
      </div>}
    </Layer>}
    {/* 7, 8 · the ticket's resolution, in a box as big as the films' opened missions, the manager who resolves it at its top left corner */}
    {r && <Layer id="res" op={r.op * (mobile ? r.grow : 1)} move={move('res')}>
      <div className="rc-wm-full is-plain rc-rp-res" data-cut-part="Ticket resolution" style={{width: DEVICE.w, height: DEVICE.h, transform: `translate(${rAt.x.toFixed(2)}px, ${rAt.y.toFixed(2)}px) scale(${rAt.k.toFixed(4)})`, clipPath: clip}}>
        <div className="rc-sp-inphone" style={e < 1 ? {transform: `translateY(${(Math.max(0, fromTop) * (1 - e)).toFixed(2)}px)`} : undefined}><Resolution r={r} place={FULL}/></div>
      </div>
      {r.face > 0.001 && <div className="rc-rp-people">{(() => { const f = faceOf(rAt); return <Person who={MANAGER} x={f.x} y={f.y} s={f.s} pop={r.face}/>; })()}</div>}
    </Layer>}
  </div>;
}

// ---- 9 · THE RESOLUTION'S RECORD, under the survey's answers in the report (the report's additive slot, `state.after`): the alert Ticket the answer raised, who closed
// it and when; then its statements, the Data Board's own table (the survey's answers over it are the same table): each step, the notes, the evidence, and when each was
// performed. Named for the plan's outlines: `record` (all of it), `record-times` (the Performed At column), `record-evidence` (the notes and the files) ----
const FILE = <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 2.8h6.4l3.6 3.6v10.8H5z" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round"/><path d="M11.2 3v3.6h3.6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round"/></svg>;
function Record() {
  return <div className="rc-rp-rec" data-iq-target="record">
    <div className="rc-rp-rec-ticket"><i aria-hidden="true"/><b>{RECORD.ticket}</b><span className="iq-dr-chip">{RECORD.type}</span><em>Closed by {RECORD.by}</em><time>{RECORD.closed}</time></div>
    <div className="iq-dr-statements sec-rk-st rc-rp-rec-st">
      <div className="iq-dr-st-head">{['Statement', 'Response', 'Question Type', 'Performed At'].map(h => <span key={h}>{h}</span>)}</div>
      <div className="rc-rp-rec-rows">
        {RECORD.rows.map(([q, answer, type, at]) => <div className="iq-dr-st-row" key={q}>
          <span className="iq-dr-st-text">{q}</span>
          <span className={answer ? 'is-center' : 'rc-rp-rec-files'}>{answer ? <b>{answer}</b> : <>{[RES.photo.file, RES.video.file].map(f => <u key={f}>{FILE}{f.replace(/ \d.*(\.\w+)$/, '$1')}</u>)}</>}</span>
          <span className="is-center"><i className="iq-dr-chip">{type}</i></span><span className="is-center"><em>{at}</em></span>
        </div>)}
        <i aria-hidden="true" className="rc-rp-rec-pick is-proof" data-iq-target="record-evidence"/>
        <i aria-hidden="true" className="rc-rp-rec-pick is-times" data-iq-target="record-times"/>
      </div>
    </div>
  </div>;
}
// ---- 9 to 13 · Risk & Liability's report, edge to edge over the band; the mobile film: the page on a monitor, then its smaller card ----
function Web({w, mobile}) {
  const me = useRef(null);
  // the list goes up by whole rows, as many as it takes for the record under the survey's answers to be seen whole at its full height (`w.up`: how far of that, 0 to 1)
  useLayoutEffect(() => {
    const body = me.current?.querySelector('.sec-rk-scroll .iq-dr-body'), win = body?.parentElement, rec = body?.querySelector('[data-iq-target="record"]'), reveal = rec?.closest('.iq2-reveal'), inner = reveal?.firstElementChild;
    if (!body || !win) return;
    body.style.transform = '';
    if (mobile || !inner || !(w.up > 0.001)) return;
    const K = win.getBoundingClientRect().height / (win.offsetHeight || 1) || 1, top = (reveal.getBoundingClientRect().top - win.getBoundingClientRect().top) / K;
    const need = top + inner.scrollHeight + 2 - win.clientHeight, rows = Math.ceil(Math.max(0, need) / LIST_ROW) * LIST_ROW;
    if (rows > 0) body.style.transform = `translateY(${(-rows * w.up).toFixed(2)}px)`;
  });
  const page = open => <RiskStage state={{view: 'report', open, person: PERSON.key, answered: ANSWERED, after: mobile ? null : <Record/>}} bare={BOARD}/>;
  return <div ref={me} className="rc-rp-sub">
    {mobile ? <RiskWebRecordsCard open={w.open} person={PERSON.key} answered={ANSWERED} age={w.age}>{page([0, 0])}</RiskWebRecordsCard> : page(w.open)}
  </div>;
}

export default function RiskWebCut({words = null, hide = null, layout = null, captions = false}) {
  const frame = useCurrentFrame(), config = useVideoConfig(), {fps} = config, stage = useRef(null), mobile = isMobile(config); // (a portrait picture: the mobile film, lib/remotion/mobileCore.mjs)
  const cut = useMemo(() => makeRiskWebCut(words ?? undefined, {layout}), [words, layout]), t = cut.planAt ? cut.planAt(frame / fps) : frame / fps;
  const s = cut.stateAt(t);
  // THE MOTION LOOK (the layout 'narrator-motion'; not the mobile film): its drawn scenes (`mo.scenes`), each layer's way in and out (`move`)
  const mo = mobile ? null : cut.look?.motion, move = id => layerMotion(mo, id, t);
  const one = mobile ? MOB.one : ONE;
  return <CutFrame cut={cut} t={t} hide={hide} stage={stage} captions={captions}>
    {mobile && <MobileBox/>}
    {/* the motion look · the risks round the opening title; then the risks found and resolved early (line 2), the camera going into its lens */}
    {mo?.scenes && <Layer id="risks"><MotionRisks sc={mo.scenes.risks} t={t}/></Layer>}
    {mo?.scenes && <Layer id="early"><MotionEarly sc={mo.scenes.early} t={t}/></Layer>}
    {/* 3 · Taskmaverick's mark, scanning; the four missions it finds */}
    {s.scan && <Layer id="scan"><Scan s={s.scan} at={mobile ? MOB.scan : SCAN} lines={mobile ? null : SCAN_LINES}/></Layer>}
    {/* 3, 4 · the missions alone; then the survey's card by itself, bigger, the people it is assigned to under it, its months */}
    {(s.cards.length > 0 || s.one) && <Layer id="cards" group="Missions" move={move('cards')}>
      {s.cards.map(c => {
        const from = mobile ? {x: MOB.scan.cardX, y: MOB.scan.cardY(c.id), k: MOB.scan.k} : null, at = mobile ? {x: mix(from.x, one.x, c.g), y: mix(from.y, one.y, c.g), k: mix(from.k, one.k, c.g)} : {x: c.x, y: c.y, k: c.k};
        return <Card key={c.id} c={{id: c.id, ...at, pop: c.pop, op: c.op, moving: c.moving, mission: c.mission}} name={`Mission ${c.mission.title}`}/>;
      })}
      {s.one && <Assigned one={s.one} at={one} mobile={mobile}/>}
    </Layer>}
    {/* 5 to 8 · the case: the survey, the alert, the escalation, the resolution */}
    <Case s={s} mobile={mobile} move={move}/>
    {/* 9 to 13 · the report, edge to edge over the band */}
    {s.web && <Layer id="web" op={s.web.op} move={move('web')}><Web w={s.web} mobile={mobile}/></Layer>}
    {/* the motion look · 10, 11 · the records kept; 13 · the protection */}
    {mo?.scenes && <Layer id="kept"><MotionRecords sc={mo.scenes.records} t={t}/></Layer>}
    {mo?.scenes && <Layer id="shield"><MotionShield sc={mo.scenes.shield} t={t}/></Layer>}
  </CutFrame>;
}
