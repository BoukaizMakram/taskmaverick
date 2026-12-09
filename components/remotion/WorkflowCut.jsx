'use client';
// Workflow Automation, a website video: a Remotion composition (1600 x 900 drawn, scaled to the video's size) made of the product's own pieces, each set by lib/remotion/workflowCut.mjs as a
// function of the time (the script, the scenes and why: the top of that file). Played on the page Website videos (/storyboard?video=website-videos) by Remotion's Player
// (components/StoryboardRemotionCut.jsx), and rendered by the Remotion project D:\Documents\Saas\videos. Told exactly as Training Innovation is (components/remotion/MicroTrainingCut.jsx,
// the model). Written, NOT played, rendered or looked at.
// Props (Remotion's input props): `words`, the words retyped ({key: text}, lib/remotion/cutWords.mjs), `hide`, the key of the text being retyped, `layout` ('narrator': the narrator's film),
// `captions` (what the voice says at the bottom of the picture).
// The frame, the title, the band, the cursor, the outlines are every cut's (CutParts.jsx); the pieces are the films': three phones of the product (SectionParts `Device` round a PhoneShell)
// with a face on each island, the team's tablet (MotionBoard `MotionTablet`: its cards pop and glide by the clock, its timers said by the plan) with its menu, the Knowledge Base
// (Improved Quality's) and the On-Demand list, a card on its own and the alert ticket it raises (SectionParts `Card`, `Arrow`), the avatar that takes a mission (SectionParts `Rider`),
// Ben R's checklist opened outside his phone (Training Innovation's `Swap`, Learning Efficiency's `Work` with its training in place), the planning dashboard (Precision Planning's page,
// this film's own names), the QR card and the visitor's phone (Requesting Support's), a process as one tree of cards, and drawn art at the end, three people's day (`ShiftArt`).
// THE MOBILE FILM (a vertical picture, the look `remotion-mobile`) is laid out in the mobile stage (`MobileBox`: the camera looks at that box and never moves; docs/storyboard.md, "Every film in
// the mobile stage"), every piece placed for it here (`MOB`), the plan unchanged: the three phones smaller in a row; the tablet as wide as the stage; the lifted mission at the top and its
// ticket UNDER it, an arrow down; Ben R's phone as tall as the stage; the planning page as Precision Planning's smaller card (`PlanningCard`, the desktop first); the mission and the one it
// triggers one under the other; the QR card over the phone; the process's mission over the three it posts, then the sequence and the condition as two columns, the arrows down; the day of
// the three people with narrower tracks.
// Classes of its own: .rc-wa-* (components/remotion/WorkflowCut.css).
import {useId, useLayoutEffect, useMemo, useRef} from 'react';
import {Img, useCurrentFrame, useVideoConfig} from 'remotion';
import {CutFrame, CutVideo, MobileBox} from './CutParts';
import {Arrow, ArrowDown, Card, Crew, Device, Layer, Name, PanelScroll, Rider, Tab} from './SectionParts';
import {MotionTablet} from './MotionBoard';
import {BoardCard, FULL, Swap} from './MicroTrainingCut'; // (Training Innovation's: a mission's card in the phone, then the mission outside it; the panel's place in it)
import {Card as IeCard, Tablet as IeTablet} from './EfficiencyRedo'; // (Increased Efficiency's board and missions, its css with them: scenes 5 to 14)
import {PlanningCard} from './PlanningCard';
import {MotionDay, MotionDial, MotionFlow, MotionInitiative, MotionMeasure, MotionNudges, MotionPost, MotionRise, MotionScore} from './WorkflowMotion'; // (the motion look's own drawn scenes: lines 2, 3 and 33)
import PlanningStage from '../sections/PlanningStage';
import LearningStage from '../sections/LearningStage';
import {SUPPORT_BASE, QrCard, ScanScreens} from '../sections/SupportStage';
import {AVATAR, DemandPanel} from '../sections/parts';
import {KnowledgeBase} from '../ImprovedQualityV2Panels';
import PhoneShell from '../PhoneShell';
import MissionChip from '../MissionChip';
import {ALONE, BOARD, CHAIN, COND, DEMAND, LAND, NODE_K, PEOPLE, PHONES, PHONE_AT, PLAN_DATA, PROCESS, QR_AT, ROW, SEAT, SHIFT, SHIFTS, TAB, TEAM, TREE, TRIG, makeWorkflowCut} from '@/lib/remotion/workflowCut.mjs';
import {LIFT, TILE_META, WORK_COPY} from '@/lib/remotion/microTrainingCut.mjs';
import {ANCHOR, POP, clamp, mix} from '@/lib/remotion/cutCore.mjs';
import {layerMotion} from '@/lib/remotion/motionCore.mjs';
import {CARD, DEVICE, MID, tabletLayout} from '@/lib/remotion/sectionCore.mjs';
import {TABLET as TABLET_PX} from '@/lib/remotion/efficiencyCut.mjs'; // (the tablet as the site draws it: its box and its frame in it, for the mobile film's tablet)
import {MOBILE, isMobile} from '@/lib/remotion/mobileCore.mjs';
import '../EfficiencyStoryDemo.css';       // (the films' shared pieces the sections' art leans on, as Training Innovation's film imports them)
import '../ImprovedQualityDemo.css';
import '../ImprovedQualityV2Demo.css';
import '../LiveOversightDemo.css';
import '../EfficiencyV2Demo.css';
import '../web/web.css';
import '../sections/sections.css';         // .sec-qrcard, .sec-cam, .sec-form (the QR card, the phone's camera and form)
import '../sections/sectionStyles';
import './OversightCut.css';               // .rc-lo-board: a web page edge to edge
import './QualityCut.css';                 // .rc-iq-kb, .rc-iq-tablet: the tablet's menu and the Knowledge Base over its board
import './PlanningCut.css';                // .rc-pl-page: the planning page edge to edge
import './WorkflowCut.css';

const PURPLE = '#7b3cf0'; // (the arrows of the flows: components/sections/parts.jsx)
const round = n => Math.round(n * 100) / 100;
// the strip behind an execution timer: ORANGE, the names' stays yellow (Increased Efficiency's Variation 7, `EXEC_STRIP`; the user, 2026-11-30: "change color of timers to orange instead
// of yellow like the old videos")
const EXEC_STRIP = '#ffa126';
// a camera {fx, fy, z} on a layer drawn in the stage's own px: what is at (fx, fy) comes to the middle of the room (cutCore `ANCHOR`), `z` times bigger (efficiencyCut `view`)
const camStyle = c => ({position: 'absolute', inset: 0, transformOrigin: '0 0', transform: c.z === 1 && c.fx === ANCHOR.x && c.fy === ANCHOR.y ? 'none' : `translate(${(ANCHOR.x - c.fx * c.z).toFixed(2)}px, ${(ANCHOR.y - c.fy * c.z).toFixed(2)}px) scale(${c.z.toFixed(4)})`});
const ISLAND = DEVICE.bezel + 12 + 17.5; // (the middle of a phone's island, down from its top, in its own px: a face sits on it)
const NODE = {w: CARD.w * NODE_K, h: CARD.h * NODE_K};

// ---- where the mobile film puts things (the film's px, in the mobile stage `MOBILE.frame`: x 370 to 1230, y 6 to 1106) ----
const MOB = (() => {
  const F = MOBILE.frame, cx = F.x + F.w / 2;
  const tw = F.w * TABLET_PX.w / TABLET_PX.frame.w, tk = tw / TABLET_PX.w, frameH = TABLET_PX.frame.h * tk; // (the tablet's box, so that its frame is as wide as the stage)
  const tab = {x: F.x - TABLET_PX.frame.x * tk, y: F.y + (F.h - frameH) / 2 - TABLET_PX.frame.y * tk, w: tw}, frameTop = F.y + (F.h - frameH) / 2;
  const pk = 0.66, pw = DEVICE.w * pk, pgap = (F.w - 3 * pw) / 2; // (three phones in a row, as wide as the stage)
  const ck = 1.6, cw = CARD.w * ck, ch = CARD.h * ck, th = CARD.ticket * ck, gap = 120; // (a card on its own, 1.6 times the board's: what it raises under it)
  // (a ticket has the manager's section over it, Exception Management's: the board's name and its Open tab, so its chain has room for them: `room` under the card for the arrow, then the
  // name, the tab, 22 px, the ticket; Exception Management's mobile stack)
  const room = 70, cgap = room + 24 * ck + 38 * ck + 22;
  const chainTop = F.y + (F.h - (ch + cgap + th)) / 2, trigTop = F.y + (F.h - (2 * ch + gap)) / 2;
  const qk = 0.62, qw = 940 * qk, qh = 660 * qk, qpk = 0.7; // (the QR card over the visitor's phone)
  const rk = 1.3, rw = CARD.w * rk, rh = CARD.h * rk, kk = 0.8, kw = CARD.w * kk, kh = CARD.h * kk, kgap = (F.w - 3 * kw) / 2, rootY = F.y + (F.h - (rh + 170 + kh)) / 2, kidsY = rootY + rh + 170; // (the mission over the three it posts, centered in the stage)
  const sk = 0.95, sw = CARD.w * sk, sh = CARD.h * sk, sgap = 70, seqTop = F.y + (F.h - (3 * sh + 2 * sgap)) / 2;
  return {F, cx, tab, land: tabletLayout({tab}), seat: {x: F.x + 30, y: frameTop - 110, s: 84},
    phones: {k: pk, x: i => F.x + i * (pw + pgap), y: F.y + (F.h - DEVICE.h * pk) / 2, face: 52},
    alone: {x: cx - cw / 2, y: chainTop, k: ck}, ticket: {x: cx - cw / 2, y: chainTop + ch + cgap, k: ck}, arrow: {from: [cx, chainTop + ch + 10], to: [cx, chainTop + ch + room - 6]},
    trig: {prior: {x: cx - cw / 2, y: trigTop, k: ck}, after: {x: cx - cw / 2, y: trigTop + ch + gap, k: ck}, arrow: {from: [cx, trigTop + ch + 12], to: [cx, trigTop + ch + gap - 12]}},
    tall: {k: 1.27, x: cx - (DEVICE.w * 1.27) / 2, y: F.y + 24},
    qr: {card: {left: cx - qw / 2, top: F.y + 40, scale: qk}, phone: {x: cx - (DEVICE.w * qpk) / 2, y: F.y + 40 + qh + 50, k: qpk}},
    tree: {root: {x: cx - rw / 2, y: rootY, k: rk, w: rw, h: rh}, kids: [0, 1, 2].map(i => ({x: F.x + i * (kw + kgap), y: kidsY, k: kk, w: kw, h: kh})), bus: rootY + rh + 85,
      seq: [0, 1, 2].map(i => ({x: F.x + 40, y: seqTop + i * (sh + sgap), k: sk, w: sw, h: sh})), cond: [{x: F.x + F.w - 40 - sw, y: seqTop, k: sk, w: sw, h: sh}, {x: F.x + F.w - 40 - sw, y: seqTop + sh + 130, k: sk, w: sw, h: sh}]},
    shifts: {x: F.x + 110, w: F.w - 120, y: i => F.y + 250 + i * 240, h: 84, face: {x: F.x + 8, s: 76}},
  };
})();

// ---- a face on a phone, over its island (as the Training films' are): `at` {x, y, k, op}, `s` its size on the picture ----
function Face({who, name, at, s}) {
  return <div className="rc-wa-face" data-cut-part={`Person ${name}`} style={{left: at.x + (DEVICE.w * at.k - s) / 2, top: at.y + ISLAND * at.k - s / 2, width: s, opacity: (at.op ?? 1) < 1 ? (at.op ?? 1).toFixed(3) : undefined}}>
    <Img src={AVATAR[who]} alt="" style={{width: s, height: s}}/>
  </div>;
}
// ---- a mission's card on a phone's board: it pops in (`pop`) ----
function PhoneCard({c}) {
  const q = POP(clamp(c.pop));
  return <div className="es-phone-mission sec-phone-card rc-wa-card" data-iq-target={c.id} style={{opacity: clamp(c.pop * 1.6).toFixed(3), transform: `scale(${(0.86 + 0.14 * q).toFixed(4)})`}}>
    <MissionChip kind={c.kind} title={c.title} points={c.points} date={c.date} time={c.time} pillTime={c.pill} pillClass="chip--green"/>
  </div>;
}
// ---- 4 · the three phones: each one's Personal Board, its missions as they are posted; its face on its island ----
function Phones({ph, mobile}) {
  return ph.list.map((p, i) => {
    const at = mobile ? {x: MOB.phones.x(i), y: MOB.phones.y, k: MOB.phones.k} : {x: p.x, y: p.y, k: p.k}, s = mobile ? MOB.phones.face : PHONES.face;
    return <div key={p.who} className="rc-wa-phone" data-rc-phone={p.who}>
      <Device x={at.x} y={at.y} k={at.k} name={`Phone ${p.name}`}>
        <PhoneShell title="Personal Board" tabs={[{label: `Open - ${p.cards.length}`, active: true}, {label: 'Claimed - 0'}, {label: 'Closed - 0'}]}>{p.cards.map(c => <PhoneCard key={c.id} c={c}/>)}</PhoneShell>
      </Device>
      <Face who={p.who} name={p.name} at={at} s={s}/>
    </div>;
  });
}

// ---- the team's tablet: the product's board in the flat black frame, its cards popping and gliding by the clock (MotionBoard `MotionTablet`), every timer said by the plan; its menu
// popping from its corner, the Knowledge Base coming in over its board (Improved Quality's), the On-Demand list (the section films' drawer: SectionParts `SectionTablet` draws the same).
// `--rc-wa-name`, `--rc-wa-stamp`: Ben R's name on the mission he claims, hidden while his avatar sits there, then stamped (WorkflowCut.css) ----
// (the Knowledge Base's item: Workplace Safety, "Using A Fire Extinguisher", the fire drill of real photographs (public/storyboard-art/mt-fire-drill.mp4: the extinguisher on its wall
// beside its P.A.S.S. poster, the pin pulled, aimed at a fire); it was Onboarding's badging video. The user, 2026-11-30: "replace this video with a better image and better knowledge
// every industry will relate to". Third in the list, where the cursor opens it, as Onboarding was)
export const KB_ITEM = {opened: 2, title: 'Using A Fire Extinguisher', src: '/storyboard-art/mt-fire-drill.mp4', poster: '/storyboard-art/mt-fire-drill.jpg', clip: 7.1,
  items: [['Punctuality', '08-28-26', '09:13 PM'], ['Company Culture', '05-02-26', '12:44 AM'], ['Workplace Safety', '07-31-26', '08:47 PM'], ['Customer Service', '07-08-26', '07:41 PM'],
    ['Procedures', '04-14-26', '02:03 AM'], ['Timesheet Filing', '03-27-26', '12:15 AM'], ['Onboarding', '08-20-26', '11:54 PM']]};
function Tablet({k, tab}) {
  const overlay = k.kb ? <div className="rc-iq-kb" style={{'--rc-shade': k.kb.reveal.toFixed(3)}}><KnowledgeBase frame={{kb: k.kb}} playing speed={1} Video={CutVideo} item={KB_ITEM}/></div>
    : k.drawer > 0.001 ? <div className="rc-sp-drawer">
      <div className="rc-sp-drawer-shade" style={{opacity: clamp(k.drawer)}}/>
      <div className="rc-sp-drawer-list" style={{opacity: clamp(k.drawer / 0.7), transform: `translateX(${((1 - clamp(k.drawer)) * 36).toFixed(2)}px)`}}><DemandPanel department={TEAM} picked={k.picked} items={DEMAND}/></div>
    </div> : null;
  return <MotionTablet tab={tab} title={TEAM} to={k.to} from={k.from} p={k.p} pops={k.pops} elapsed={k.elapsed} menuOpen={k.menu} overlay={overlay} className="rc-sp-tablet rc-wa-tablet"
    vars={{'--rc-menu': k.menuPop.toFixed(3), '--rc-wa-name': k.stamp.op.toFixed(3), '--rc-wa-stamp': k.stamp.scale.toFixed(4)}}/>;
}

// ---- 31 · "what was done, what is being done, and what remains due": EACH SECTION IN ITS TURN, EVERYTHING ELSE DIMMED (the user, 2026-12-03: "highlight each section by diming
// everything else, except for the section we are highlighting like the open blue button and mission and background and tablet etc.."). One shade over the whole picture (the
// backdrop, the tablet, the other sections) with a hole on the section named: its blue tab and its missions, measured on the tablet each frame, so it is right in every telling
// and in the vertical film. `spot.col`: 2 Closed, 1 Claimed, 0 Open; between two, the one dims as the other lights (a hole that slid from one to the other cut the missions in
// half on its way: seen on the frame of 151.4 s). `spot.op`: the shade. The words are over it. The shade is far wider than the stage: the vertical film sees under it.
// `SPOT.cut`: where the motion look cuts the tablet the camera has gone in on (`.rc-wa-cut`, WorkflowCut.css: 156 px from the stage's bottom): a hole never goes under it,
// or it would light a patch of the backdrop under the tablet while the camera goes from one section to the next (seen on the frame of 151.45 s) ----
const SPOT = {pad: 9, r: 16, blur: 4, shade: 'rgb(6 16 32)', op: 0.64, x: -1200, y: -1200, w: 4000, h: 3300, cut: 900 - 156};
function ColumnSpot({spot}) {
  const me = useRef(null), id = `rc-wa-spot-${useId().replace(/[^a-z0-9]/gi, '')}`;
  useLayoutEffect(() => {
    const el = me.current, root = el?.closest('.rc-stage');
    if (!el || !root) return;
    const S = root.getBoundingClientRect(), k = S.width / root.offsetWidth || 1, holes = el.querySelectorAll('[data-col]');
    const floor = root.querySelector('[data-rc-layer="tablet"].rc-wa-cut') ? SPOT.cut : Infinity;
    [...root.querySelectorAll('[data-rc-layer="tablet"] [data-mt="to"] .mi-columns > section')].forEach((sec, i) => {
      let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
      for (const part of sec.querySelectorAll('.tbl-tab, .mi-card-button')) { const b = part.getBoundingClientRect(); if (b.width < 1) continue; x0 = Math.min(x0, b.left); y0 = Math.min(y0, b.top); x1 = Math.max(x1, b.right); y1 = Math.max(y1, b.bottom); }
      const hole = holes[i];
      if (!hole || !(x1 > x0)) return;
      const top = (y0 - S.top) / k - SPOT.pad, bottom = Math.min((y1 - S.top) / k + SPOT.pad, floor);
      hole.setAttribute('x', ((x0 - S.left) / k - SPOT.pad).toFixed(2)); hole.setAttribute('y', top.toFixed(2));
      hole.setAttribute('width', ((x1 - x0) / k + 2 * SPOT.pad).toFixed(2)); hole.setAttribute('height', Math.max(0, bottom - top).toFixed(2));
      hole.setAttribute('fill-opacity', clamp(1 - Math.abs(spot.col - i)).toFixed(3));
    });
    el.style.opacity = (clamp(spot.op) * SPOT.op).toFixed(3);
  });
  return <svg ref={me} className="rc-wa-spot" viewBox={`${SPOT.x} ${SPOT.y} ${SPOT.w} ${SPOT.h}`} style={{left: SPOT.x, top: SPOT.y, width: SPOT.w, height: SPOT.h, opacity: 0}}>
    <defs>
      <filter id={`${id}-soft`} x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation={SPOT.blur}/></filter>
      <mask id={id} maskUnits="userSpaceOnUse" x={SPOT.x} y={SPOT.y} width={SPOT.w} height={SPOT.h}>
        <rect x={SPOT.x} y={SPOT.y} width={SPOT.w} height={SPOT.h} fill="#fff"/>
        <g filter={`url(#${id}-soft)`}>{[0, 1, 2].map(i => <rect key={i} data-col={i} rx={SPOT.r} fill="#000" fillOpacity="0"/>)}</g>
      </mask>
    </defs>
    <rect x={SPOT.x} y={SPOT.y} width={SPOT.w} height={SPOT.h} fill={SPOT.shade} mask={`url(#${id})`}/>
  </svg>;
}

// ---- THE MANAGER'S SECTION over a ticket, as Exception Management has it: the board's name in the ticket's color, its Open tab counting the tickets raised (`n`), the ticket
// popping under it (components/remotion/ExceptionsCut.jsx `TAB`: 22 px between the tab and the ticket, the name 24 board units over the tab) ----
export function Manager({at, n, op = 1, board = 'Operations'}) { // (exported, 2026-11-30: Auditing Effectively's ticket has the same manager's section; `board`: its name, none: this film's)
  const h = 38 * at.k, y = at.y - 22 - h;
  return <div style={{opacity: op < 1 ? op : undefined}}>
    <Name x={at.x + 4 * at.k} y={y - 24 * at.k} text={board} part="Board name" tone="ticket"/>
    <Tab x={at.x} y={y} k={at.k} label={`Open - ${n}`} name="Column Open"/>
  </div>;
}

// ---- 7 · the mission lifted out of the tablet, alone, its timer running fast between its colors, and the alert ticket at its right (the mobile film: under it), an arrow out of it ----
function Chain({c, mobile}) {
  const land = mobile ? MOB.land : LAND, from = {x: land.slot(0).x, y: land.slot(0).y, k: land.k}, to = mobile ? MOB.alone : ALONE, p = c.lift;
  const card = {...c.card, x: mix(from.x, to.x, p), y: mix(from.y, to.y, p), k: mix(from.k, to.k, p), moving: p > 0 && p < 1};
  const t = c.ticket, at = mobile ? MOB.ticket : {x: CHAIN.right, y: CHAIN.y, k: CHAIN.k};
  const arrow = mobile ? {...MOB.arrow, op: c.arrow} : {from: [ALONE.x + CARD.w * ALONE.k + CHAIN.pad, MID.y], to: [CHAIN.right - CHAIN.pad, MID.y], op: c.arrow};
  return <>
    {c.tab.op > 0.001 && <Manager at={at} n={c.tab.n} op={c.tab.op}/>}
    {c.arrow > 0.001 && (mobile ? <ArrowDown a={arrow} s={1.4}/> : <Arrow a={arrow}/>)}
    {t && <Card c={{...t, ...at}} name="Alert ticket"/>}
    <Card c={card} name="Mission Restock Shelves" pill={c.card.pillPop}/>
  </>;
}

// ---- 11, 12 · a mission that raises a concern, as Exception Management shows one ("Quality Concern"): out of the tablet, alone at the left (the short one glides there from its place;
// the mobile film: it is there), its execution time outlined; the ticket at its right (the mobile film: under it), an arrow out of it ----
// (SINCE the user's "keep tablet, just move it to the left then show the ticket raised, by an arrow from the mission that raised it": the horizontal film draws no copy of the
// mission; the tablet stays, moved to the left, and the ticket and its arrow are where the plan says, `c.board`, out of the mission on the tablet. The mobile film keeps the copy)
function Concern({c, mobile}) {
  if (!mobile && c.board) {
    const b = c.board;
    return <>
      {c.manager > 0.001 && <Manager at={b.at} n={c.tab.n} op={c.manager}/>}
      {c.arrow > 0.001 && <Arrow a={{from: b.arrow.from, to: b.arrow.to, op: c.arrow * c.op}}/>}
      {c.ticket && <Card c={{...c.ticket, ...b.at, op: c.op}} name="Alert ticket"/>}
    </>;
  }
  const to = mobile ? MOB.alone : ALONE, from = !mobile && c.from ? c.from : to, p = c.lift;
  const card = {id: c.id, mission: c.mission, x: mix(from.x, to.x, p), y: mix(from.y, to.y, p), k: mix(from.k, to.k, p), op: c.op, pop: c.pop, moving: p > 0 && p < 1};
  const at = mobile ? MOB.ticket : {x: CHAIN.right, y: CHAIN.y, k: CHAIN.k};
  const arrow = mobile ? {...MOB.arrow, op: c.arrow} : {from: [ALONE.x + CARD.w * ALONE.k + CHAIN.pad, MID.y], to: [CHAIN.right - CHAIN.pad, MID.y], op: c.arrow};
  return <>
    <Manager at={at} n={c.tab.n} op={c.op}/>
    {c.arrow > 0.001 && (mobile ? <ArrowDown a={arrow} s={1.4}/> : <Arrow a={arrow}/>)}
    {c.ticket && <Card c={{...c.ticket, ...at, op: c.op}} name="Alert ticket"/>}
    <Card c={card} name={`Mission ${c.mission.title}`}/>
  </>;
}

// ---- 16 to 18 · Ben R's Closing Checklist: first its card on his board, then, opened outside his phone (Training Innovation's `Swap`), Learning Efficiency's work mission as wide as the
// phone's screen, its page scrolled by the clock (`PanelScroll`), its step 4's training opening IN PLACE (the video expanding under the tile); ES turns it Spanish: a Spanish copy fading
// in over it, in a layer of its own (`work-es`), so that what is outlined in Spanish is found there (Training Innovation's `Work`, the same state) ----
const QUIZ_SHUT = {open: 0, answers: [null, null, null], ready: false, pressed: false, choosing: -1, note: '', passed: false, noteOpen: 0};
function Work({w, at}) {
  const state = {view: 'work', expand: 1, scrollTo: 'top', side: 0, place: FULL, timer: w.timer, pressed: w.pressed, tileMeta: TILE_META, copy: WORK_COPY, translating: w.translating, video: w.video, quiz: QUIZ_SHUT};
  const video = () => (w.video.open > 0.001 ? <CutVideo src={LIFT.src} time={w.video.clip} playing={w.video.playing}/> : null);
  return <Swap at={at} board={w.board} open={w.open} expand={w.expand} name="Ben R checklist" card={<BoardCard c={w.card}/>} cardId={w.card.id}>
    <div className="rc-sp-inphone">
      <LearningStage state={{...state, videoNode: video()}}/>
      <PanelScroll scroll={w.scroll}/>
    </div>
    {w.es > 0.001 && <div className="rc-sp-inphone" style={{opacity: w.es.toFixed(3)}}><Layer id="work-es">
      <LearningStage state={{...state, lang: 'es', videoNode: video()}}/>
      <PanelScroll scroll={w.scroll}/>
    </Layer></div>}
  </Swap>;
}

// ---- 19 to 22 · the planning page's list scrolled by the clock, and its rows coming in as a location or a team opens (Precision Planning's film's own pieces, components/remotion/PlanningCut.jsx:
// the same, for this film's page). Drawn after the page, before the outlines and the cursor (CutFrame draws them after its children), so the list is where it is going to be when they are measured ----
function ListScroll({scroll}) {
  const me = useRef(null);
  useLayoutEffect(() => {
    const root = me.current?.parentElement, win = root?.querySelector('.sec-scroll'), body = root?.querySelector('.sec-pl-body');
    if (!win || !body) return;
    const k = body.getBoundingClientRect().width / (body.offsetWidth || 1) || 1;
    const place = key => { if (key === 'top') return 0; const el = body.querySelector(`[data-iq-target="${key}"]`); return el ? (el.getBoundingClientRect().top - body.getBoundingClientRect().top) / k - 4 : 0; };
    const max = Math.max(0, body.offsetHeight - win.clientHeight), {from, to, p} = scroll;
    win.scrollTop = Math.min(max, Math.max(0, mix(place(from), place(to), p)));
  });
  return <i ref={me} hidden/>;
}
function RowPop({open}) {
  const me = useRef(null);
  useLayoutEffect(() => {
    const root = me.current?.parentElement;
    if (!root) return;
    for (const [key, p] of [['teams-block', open.unit], ['missions-ops', open.ops]]) {
      const box = root.querySelector(`[data-iq-target="${key}"]`);
      if (!box) continue;
      // (EVERY row is there, solid, once its group is open: the rows came in 0.12 of the way apart whatever their number, so a sixth row stayed at 72 % for good, seen by the
      // user on Workflow Automation's six teams, 2026-12-03: "sometimes some section are fade out, they should look 100% solid when expanded!")
      const rows = [...box.children].map(block => block.querySelector(':scope > .sec-pl-row')).filter(Boolean), gap = Math.min(0.12, 0.4 / Math.max(1, rows.length - 1));
      rows.forEach((row, i) => {
        const q = clamp((p - 0.04 - i * gap) / 0.5), pop = clamp((p - 0.2 - i * gap) / 0.4);
        row.style.opacity = q < 1 ? q.toFixed(3) : '';
        row.style.transform = q < 1 ? `translateY(${((1 - q) * 12).toFixed(2)}px)` : '';
        row.querySelectorAll('.sec-pl-hours > i > b').forEach(b => { b.style.display = 'inline-block'; b.style.transform = pop < 1 ? `scale(${mix(0.4, 1, POP(pop)).toFixed(4)})` : ''; });
      });
    }
  });
  return <i ref={me} hidden/>;
}
// 22 · THE TIMES OF ONE MISSION, HOVERED (the user, 2026-12-03: "show scheduling by hovering over the different times of one mission, do not randomly highlight and jump between
// highlights"): the plan's `hover` {id, row, cells: [{h, lit, on}]}: the mission's row is tinted while the cursor is on it; the count in each hour it gets to pops and stays lit
// on the product's yellow, and so does that hour in the header (WorkflowCut.css, `[data-wa-lit]`, `[data-wa-row]`). The page's and the vertical card's cells say their hour
// (`data-hour`). Every frame sets or clears all of it: nothing is left on a cell from another moment
function HourHover({hover}) {
  const me = useRef(null);
  useLayoutEffect(() => {
    const root = me.current?.parentElement;
    if (!root || !hover) return;
    const set = (el, name, v) => { if (!el) return; if (v > 0.001) { el.setAttribute(`data-wa-${name}`, ''); el.style.setProperty(`--wa-${name}`, v.toFixed(3)); } else { el.removeAttribute(`data-wa-${name}`); el.style.removeProperty(`--wa-${name}`); } };
    for (const row of root.querySelectorAll(`[data-iq-target="mission-${hover.id}"]`)) {
      set(row, 'row', hover.row);
      for (const c of hover.cells) { const cell = row.querySelector(`[data-hour="${c.h}"]`); set(cell, 'lit', c.lit); set(cell, 'on', c.on); }
    }
    for (const head of root.querySelectorAll('[data-iq-target="hours-head"]')) for (const c of hover.cells) set(head.querySelector(`[data-hour="${c.h}"]`), 'lit', c.lit);
  });
  return <i ref={me} hidden/>;
}
// (the hours the mobile film's card shows: the morning to the evening, where this film's missions are; Precision Planning's `HOURS_SHOWN`)
const HOURS_SHOWN = [{at: -Infinity, hours: [8, 9, 10, 11, 12, 13, 14, 15]}];
function Plan({pl, t, mobile}) {
  const page = <PlanningStage state={{unit: pl.unit, ops: pl.ops, kitchen: pl.kitchen}} data={PLAN_DATA} bare={BOARD}/>;
  return <div className="rc-pl-page" data-cut-part="Page">
    {mobile ? <PlanningCard state={pl} t={t} age={pl.since} shows={HOURS_SHOWN} data={PLAN_DATA}>{page}</PlanningCard> : page}
    {!mobile && <RowPop open={pl}/>}
    <HourHover hover={pl.hover}/>
    {!mobile && <ListScroll scroll={pl.scroll}/>}
  </div>;
}

// ---- 23 · a mission and the one it triggers (the mobile film: under it), an arrow out of the first ----
function Trig({g, mobile}) {
  const prior = mobile ? MOB.trig.prior : {x: TRIG.left, y: Math.round(MID.y - (CARD.h * TRIG.k) / 2), k: TRIG.k}, after = mobile ? MOB.trig.after : {x: TRIG.right, y: TRIG.y, k: TRIG.k};
  const arrow = mobile ? {...MOB.trig.arrow, op: g.arrow} : {from: [TRIG.left + CARD.w * TRIG.k + TRIG.pad, MID.y], to: [TRIG.right - TRIG.pad, MID.y], op: g.arrow};
  return <>
    {g.arrow > 0.001 && (mobile ? <ArrowDown a={arrow} s={1.4}/> : <Arrow a={arrow}/>)}
    <Card c={{...g.prior, ...prior}} name={`Mission ${g.prior.mission.title}`}/>
    {g.after && <Card c={{...g.after, ...after}} name={`Mission ${g.after.mission.title}`}/>}
  </>;
}

// ---- a purple line through points, drawn like a trim path (`p`), its head once it is there; its own svg, the stage's size (the mobile stage reaches past 900) ----
export function Line({pts, p = 1, op = 1, name = 'Arrow'}) { // (exported, 2026-11-30: Auditing Effectively's tree draws the same lines)
  if (!(p > 0.001) || !(op > 0.001)) return null;
  const d = pts.map(([x, y], i) => `${i ? 'L' : 'M'}${round(x)} ${round(y)}`).join('');
  const [x2, y2] = pts.at(-1), [x1, y1] = pts.at(-2), a = Math.atan2(y2 - y1, x2 - x1), turn = (dx, dy) => [round(x2 + dx * Math.cos(a) - dy * Math.sin(a)), round(y2 + dx * Math.sin(a) + dy * Math.cos(a))];
  const [ax, ay] = turn(-18, -10), [bx, by] = turn(-18, 10);
  return <svg className="rc-wa-lines" data-cut-part={name} viewBox="0 0 1600 1200" fill="none" stroke={PURPLE} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{opacity: op < 1 ? op.toFixed(3) : undefined}}>
    <path d={d} pathLength="1" strokeDasharray="1" strokeDashoffset={(1 - clamp(p)).toFixed(4)} strokeWidth="3"/>
    {p > 0.96 && <path d={`M${ax} ${ay}L${round(x2)} ${round(y2)}L${bx} ${by}`} strokeWidth="4.5" opacity={((p - 0.96) / 0.04).toFixed(3)}/>}
  </svg>;
}
// ---- 28, 29 · THE PROCESS, one tree of cards: the mission that starts it, the three it posts at once (purple lines branching out of it), then, the camera having moved on, a sequence of
// three and a delivery whose answer posts a return. Every card a mission of the product (SectionParts `Card`); `all-three` is the box the plan outlines round the three; `cond` the answer ----
const nodeMission = (m, extra) => ({kind: m.kind, title: m.title, points: m.points, date: '09-23-26', time: '07:30 AM', tone: 'green', who: null, exec: null, ...extra});
function Tree({tr, mobile}) {
  const pad = TREE.pad, shift = mobile ? 0 : -SHIFT * tr.pan, enter = mobile ? 0 : SHIFT * (1 - tr.pan), fade = tr.first;
  // the first part: where things stand
  const R = mobile ? MOB.tree.root : {...TREE.root, k: NODE_K, w: NODE.w, h: NODE.h}, K = mobile ? MOB.tree.kids : TREE.kids.map(k => ({...k, k: NODE_K, w: NODE.w, h: NODE.h}));
  const box = mobile ? {x: MOB.F.x - 10, y: K[0].y - 12, w: MOB.F.w + 20, h: K[0].h + 24} : TREE.box;
  const branch = mobile
    ? K.map(k => [[R.x + R.w / 2, R.y + R.h + pad], [R.x + R.w / 2, MOB.tree.bus], [k.x + k.w / 2, MOB.tree.bus], [k.x + k.w / 2, k.y - pad]])
    : K.map(k => [[R.x + R.w + pad, R.y + R.h / 2], [TREE.bus, R.y + R.h / 2], [TREE.bus, k.y + k.h / 2], [k.x - pad, k.y + k.h / 2]]).map(pts => (Math.abs(pts[0][1] - pts[3][1]) < 1 ? [pts[0], pts[3]] : pts));
  const sx = p => ({...p, x: p.x + shift}); // (the camera's move: the first part goes to the left)
  // the second part: the sequence (a row; the mobile film: a column), the condition under it (the mobile film: a column at the right), the answer on the line between its two cards
  const S = mobile ? MOB.tree.seq : [0, 1, 2].map(i => ({x: ROW.x(i) + enter, y: ROW.y, k: ROW.k, w: ROW.w, h: ROW.h}));
  const C = mobile ? MOB.tree.cond : [0, 2].map(i => ({x: ROW.x(i) + enter, y: COND.y, k: ROW.k, w: ROW.w, h: ROW.h}));
  const seqLines = mobile ? [0, 1].map(i => [[S[i].x + S[i].w / 2, S[i].y + S[i].h + pad], [S[i + 1].x + S[i + 1].w / 2, S[i + 1].y - pad]]) : [0, 1].map(i => [[S[i].x + S[i].w + pad, S[i].y + S[i].h / 2], [S[i + 1].x - pad, S[i + 1].y + S[i + 1].h / 2]]);
  const condLine = mobile ? [[C[0].x + C[0].w / 2, C[0].y + C[0].h + pad], [C[1].x + C[1].w / 2, C[1].y - pad]] : [[C[0].x + C[0].w + pad, C[0].y + C[0].h / 2], [C[1].x - pad, C[1].y + C[1].h / 2]];
  const label = mobile ? {x: C[0].x + C[0].w / 2, y: (C[0].y + C[0].h + C[1].y) / 2} : {x: (C[0].x + C[0].w + C[1].x) / 2, y: C[0].y + C[0].h / 2};
  const second = 1 - fade; // (the mobile film has no move: the first part fades, the second comes in where it was)
  const node = (m, at, extra, name) => <Card key={m.id} c={{id: m.id, x: at.x, y: at.y, k: at.k, pop: extra.pop ?? 1, op: extra.op ?? 1, mission: nodeMission(m, extra.mission)}} name={name ?? `Mission ${m.title}`}/>;
  const done = (s, who) => ({tone: 'gray', who, pill: s.pill, exec: s.exec});
  return <>
    {fade > 0.001 && <>
      {branch.map((pts, i) => <Line key={`b${i}`} pts={pts.map(([x, y]) => [x + shift, y])} p={tr.branch} op={fade}/>)}
      {node(PROCESS.root, sx(R), {op: fade, mission: tr.root.done ? done({pill: '00:42:10', exec: '00:12:35'}, PROCESS.root.who) : {who: PROCESS.root.who, exec: '00:12:35', pill: '00:42:10'}})}
      {PROCESS.kids.map((m, i) => (tr.kids[i].pop > 0 ? node(m, sx(K[i]), {pop: tr.kids[i].pop, op: fade, mission: {pill: clockOf(tr.kids[i].since)}}) : null))}
      {tr.boxed && <i className="rc-wa-box" data-iq-target="all-three" style={{left: box.x + shift, top: box.y, width: box.w, height: box.h, opacity: fade}}/>}
    </>}
    {second > 0.001 && tr.pan > 0.001 && <>
      {seqLines.map((pts, i) => <Line key={`s${i}`} pts={pts} p={tr.rowLines[i]} op={second}/>)}
      {PROCESS.row.map((m, i) => (tr.row[i].pop > 0 ? node(m, S[i], {pop: tr.row[i].pop, op: second, mission: i === 0 ? done({pill: '00:25:40', exec: '00:18:05'}, m.who)
        : i === 1 && tr.row[2].pop > 0 ? done({pill: '00:14:12', exec: '00:09:30'}, 'Leo T') : {pill: clockOf(tr.row[i].since)}}) : null))}
      <Line pts={condLine} p={tr.condLine} op={second}/>
      {PROCESS.cond.map((m, i) => (tr.cond[i].pop > 0 ? node(m, C[i], {pop: tr.cond[i].pop, op: second, mission: i === 0 && tr.answer > 0 ? done({pill: '00:31:20', exec: '00:07:45'}, m.who) : {pill: clockOf(tr.cond[i].since)}}) : null))}
      {tr.answer > 0.001 && <span className="rc-wa-cond" data-iq-target="cond" data-cut-part="Answer" style={{left: label.x, top: label.y, opacity: (clamp(tr.answer / 0.6) * second).toFixed(3), transform: `translate(-50%, -50%) scale(${mix(0.7, 1, POP(clamp(tr.answer))).toFixed(4)})`}}>{PROCESS.answer}</span>}
    </>}
  </>;
}
const clockOf = s => { const n = Math.max(0, Math.floor(s)); return [n / 3600, (n / 60) % 60, n % 60].map(v => String(Math.floor(v)).padStart(2, '0')).join(':'); };
// a piece of a section stood where the film wants it, drawn `scale` times from its corner (Requesting Support's film's `placed`; never a `scale` style of its own)
const placed = p => ({left: p.left, top: p.top, transform: `scale(${p.scale})`, transformOrigin: '0 0'});

// ---- 33 · THE DAY OF THREE PEOPLE (drawn art, not the product's UI; Training Innovation's drawn week is the model): a row each, the person's face at its left, a track of the day, their
// tasks one after the other as slate blocks with the idle time between them (hatched, "Idle"); as the idle gaps close (`close`) the tasks slide together, and the time saved at the end
// gets more tasks (`more`: the yellow ones popping in). Everything by the plan's clock ----
const DAY = 7.6; // (the day's length, in the tasks' units: the track's width)
const GAP_LEFT = 0.08; // (what is left of an idle gap once closed)
function ShiftArt({sh, mobile}) {
  const G = mobile ? MOB.shifts : {x: 300, w: 1130, y: i => 150 + i * 172, h: 86, face: {x: 176, s: 84}};
  const u = G.w / DAY, e = sh.close;
  return <div className="rc-wa-day" data-cut-part="Day" style={{opacity: sh.op < 1 ? sh.op.toFixed(3) : undefined}}>
    {SHIFTS.map((r, i) => {
      const y = G.y(i), rin = sh.rows[i].in;
      let x = 0;
      const blocks = [];
      r.tasks.forEach(([len, shade], j) => {
        blocks.push(<i key={`t${j}`} className={`rc-wa-task is-t${shade}`} style={{left: x * u, width: len * u - 4}}/>);
        x += len;
        if (j < r.gaps.length) { const g = mix(r.gaps[j], GAP_LEFT, e); if (g > GAP_LEFT + 0.02) blocks.push(<i key={`g${j}`} className="rc-wa-idle" style={{left: x * u, width: g * u - 4, opacity: clamp((g - GAP_LEFT) / 0.25).toFixed(3)}}>{g * u > 54 ? <b>Idle</b> : null}</i>); x += g; }
      });
      r.more.forEach(([len, shade], j) => { const p = sh.more[j]; if (p > 0) blocks.push(<i key={`m${j}`} className={`rc-wa-task is-more is-t${shade}`} style={{left: x * u, width: len * u - 4, opacity: clamp(p / 0.6).toFixed(3), transform: `scale(${mix(0.86, 1, POP(clamp(p))).toFixed(4)})`}}/>); x += len; });
      return <div key={r.who} className="rc-wa-row" data-cut-part={`Day ${r.name}`} style={{top: y, opacity: rin.toFixed(3), transform: `translateY(${((1 - rin) * 18).toFixed(2)}px)`}}>
        <span className="rc-wa-who" style={{left: G.face.x, width: G.face.s}}><Img src={AVATAR[r.who]} alt="" style={{width: G.face.s, height: G.face.s}}/><b>{r.name}</b></span>
        <div className="rc-wa-track" style={{left: G.x, width: G.w, height: G.h}}>{blocks}</div>
      </div>;
    })}
  </div>;
}

export default function WorkflowCut({words = null, hide = null, layout = null, captions = false, only = null}) { // (`only`: [from, to] real seconds, the film shown as a clip or as a stretch of one of its shorter videos: only that part's voice, CutParts `CutVoice`)
  const frame = useCurrentFrame(), config = useVideoConfig(), {fps} = config, stage = useRef(null), mobile = isMobile(config); // (a portrait picture: the mobile film, lib/remotion/mobileCore.mjs)
  const cut = useMemo(() => makeWorkflowCut(words ?? undefined, {layout}), [words, layout]), t = cut.planAt ? cut.planAt(frame / fps) : frame / fps;
  const s = cut.stateAt(t), k = s.tablet;
  // THE MOTION LOOK (the layout 'narrator-motion': lib/remotion/motionCore.mjs, the plan's `motionLook`; the horizontal film only): what comes in springs in (`move`: a
  // layer's transform while it comes or goes; the tablet has one for each time it comes back, `tabKey`); lines 2, 3 and 33 are its own drawn scenes (WorkflowMotion.jsx);
  // the frame has no band there, so the board the film's own camera has gone in on is cut where the band's edge is in every other telling (`rc-wa-cut`, WorkflowCut.css)
  const mo = mobile ? null : cut.look?.motion, move = id => layerMotion(mo, id, t), cutAt = mo ? 'rc-wa-cut' : '';
  const tabKey = !mo || t < cut.B.dem - 0.2 ? 'tablet' : t < cut.B.inf - 0.2 ? 'tablet2' : 'tablet3';
  const workAt = mobile ? {...MOB.tall, op: 1} : {x: PHONE_AT.x, y: PHONE_AT.y, k: PHONE_AT.k, op: 1};
  return <CutFrame cut={cut} t={t} hide={hide} stage={stage} captions={captions} only={only}>
    {mobile && <MobileBox/>}
    {/* 2, 3 · the motion look: the manager's reminders round his megaphone, then Taskmaverick's dial (titles in the middle in every other telling) */}
    {mo?.scenes && <Layer id="nudges"><MotionNudges sc={mo.scenes.nudges} t={t}/></Layer>}
    {mo?.scenes && <Layer id="dial"><MotionDial sc={mo.scenes.dial} t={t}/></Layer>}
    {/* 27, 30 · the motion look: a drawing round each of the two titles in the middle (a process that builds itself; the team taking the lead) */}
    {mo?.scenes?.flow && <Layer id="flow"><MotionFlow sc={mo.scenes.flow} t={t}/></Layer>}
    {mo?.scenes?.rise && <Layer id="rise"><MotionRise sc={mo.scenes.rise} t={t}/></Layer>}
    {/* (the three shorter videos, the layout 'narrator-motion-split': the drawings round the titles the second and the third open on) */}
    {mo?.scenes?.initiative && <Layer id="title-initiative"><MotionInitiative sc={mo.scenes.initiative} t={t}/></Layer>}
    {mo?.scenes?.measure && <Layer id="title-measure"><MotionMeasure sc={mo.scenes.measure} t={t}/></Layer>}
    {mo?.scenes?.post && <Layer id="title-post"><MotionPost sc={mo.scenes.post} t={t}/></Layer>}
    {/* 4 · the three phones, their Personal Boards getting their missions */}
    {s.phones && <Layer id="phones" op={s.phones.op} group="Phones" move={move('phones')}><Phones ph={s.phones} mobile={mobile}/></Layer>}
    {/* 5 to 14 · THE TEAM'S BOARD AS INCREASED EFFICIENCY SHOWS IT (the user, 2026-11-30: "by doing what we did in increased effeciency exactly"): its own tablet and missions,
        the four alone first, landing on it, the camera closer on what is talked about, the names and timers popping onto their strips (lib/remotion/workflowCut.mjs `ie`) */}
    {s.ie && (() => { const ctx = cut.ie.frameCtx(t, mobile ? MOB.tab : null); return <Layer id="ieboard" group="Team board" className={cutAt}><div className="rc-redo" style={{'--rc-exec-strip': EXEC_STRIP}}>
      <IeTablet cut={cut.ie} t={t} ctx={ctx}/>
      <div className="rc-cards">{cut.ie.ids.map(id => <IeCard key={id} cut={cut.ie} id={id} t={t} ctx={ctx}/>)}</div>
    </div></Layer>; })()}
    {/* 14 · the motion look: the team's scoreboard at the right of the tablet, the points of the missions done flying to who did them */}
    {mo?.scenes?.score && <Layer id="score"><MotionScore sc={mo.scenes.score} t={t}/></Layer>}
    {/* 15, 24, 25, 31, 32 · the team's tablet (one piece on the board All storyboards) */}
    {/* (its camera, the plan's `tabCamAt`: closer on what is talked about, Increased Efficiency's way; the mobile film's never moves) */}
    {k && <Layer id="tablet" op={k.op} part="Tablet" box=".rc-device" className={cutAt} move={move(tabKey)}><div style={camStyle(mobile ? {fx: ANCHOR.x, fy: ANCHOR.y, z: 1} : cut.tabCamAt(t))}><Tablet k={k} tab={mobile ? MOB.tab : TAB}/></div></Layer>}
    {/* 31 · each section lit in its turn, everything else dimmed (every telling: it is measured on the tablet) */}
    {k?.spot.op > 0.001 && <Layer id="spot"><ColumnSpot spot={k.spot}/></Layer>}
    {/* 25 · Leo T takes the request: his face at the tablet's left in front of its row (on the left bezel in the mobile film), on the request's right edge to Claimed and to Closed */}
    {k && s.reqCrew && <Layer id="crew" op={k.op} group="Team"><Crew people={s.reqCrew.map(p => ({...p, src: AVATAR[p.who]}))} board={'[data-rc-layer="tablet"]'} inside={mobile}/></Layer>}
    {/* 32 · the team's circle: each closes the mission they are doing, is back at the tablet's left, takes the next (the plan's `circle`; the faces come on the names) */}
    {k && s.circle && <Layer id="circle" op={k.op * s.circle.op} group="Team"><Crew people={s.circle.people.map(p => ({...p, src: AVATAR[p.who]}))} board={'[data-rc-layer="tablet"]'} inside={mobile} op={s.circle.op}/></Layer>}
    {/* 8 · Ben R's avatar taking the mission to Claimed (it is measured on the tablet's card each frame, so it goes with it) */}
    {s.rider.op > 0.001 && s.rider.face.on && <Layer id="rider" op={s.rider.op}><Rider face={s.rider.face} seat={mobile ? MOB.seat : SEAT} src={AVATAR.ben} on={'[data-rc-layer="ieboard"] [data-rc-card="restock"] .chip'}/></Layer>}
    {/* 11, 12 · the mission that raises a concern and its ticket (Exception Management's) */}
    {s.concern && <Layer id="concern"><Concern c={s.concern} mobile={mobile}/></Layer>}
    {/* 7 · the mission lifted out of the tablet and the alert ticket it raises */}
    {s.chain && <Layer id="chain"><Chain c={s.chain} mobile={mobile}/></Layer>}
    {/* 16 to 18 · Ben R's checklist, opened outside his phone, translated, its training in place */}
    {s.work && <Layer id="work" op={s.work.op * (mo?.fades ? mo.fades.work(t) : 1)} move={move('work')}><Work w={s.work} at={workAt}/></Layer>}
    {/* 19 to 22 · the planning dashboard, edge to edge over the band (the mobile film: its smaller card, the desktop first) */}
    {s.plan && <Layer id="plan" op={s.plan.op}><Plan pl={s.plan} t={t} mobile={mobile}/></Layer>}
    {/* 23 · a mission and the one it triggers */}
    {s.trig && <Layer id="trig" op={s.trig.op}><Trig g={s.trig} mobile={mobile}/></Layer>}
    {/* 26 · the QR card and the visitor's phone (an outsider's: no face on it), its camera, then the survey */}
    {s.qr && <>
      <Layer id="qrcard" op={s.qr.op} part="QR card" box=".sec-qrcard" move={move('qrcard')}><QrCard place={placed(mobile ? MOB.qr.card : QR_AT.card)}/></Layer>
      <Layer id="qrphone" op={s.qr.op} move={move('qrphone')}>
        <Device x={(mobile ? MOB.qr.phone : QR_AT.phone).x} y={(mobile ? MOB.qr.phone : QR_AT.phone).y} k={(mobile ? MOB.qr.phone : QR_AT.phone).k} name="Phone"><PhoneShell title="Scan" tabs={[]} overlay={<ScanScreens s={{...SUPPORT_BASE, scan: s.qr.scan}}/>}/></Device>
      </Layer>
    </>}
    {/* 28, 29 · the process, one tree of cards */}
    {s.tree && <Layer id="tree" op={s.tree.op} group="Process"><Tree tr={s.tree} mobile={mobile}/></Layer>}
    {/* 33 · the day of three people, its idle gaps closing */}
    {s.shifts && <Layer id="day" op={s.shifts.op}>{mo ? <MotionDay sh={s.shifts}/> : <ShiftArt sh={s.shifts} mobile={mobile}/>}</Layer>}
  </CutFrame>;
}
