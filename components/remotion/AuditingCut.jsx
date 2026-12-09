'use client';
// Dynamic Auditing, the Remotion cut: a Remotion composition (1600 x 900 drawn, scaled to the video's size) made of the section's own pieces, each set by lib/remotion/auditingCut.mjs as a function of
// the time (why it is told this way: the top of that file). Played on the All videos page by Remotion's Player (components/StoryboardRemotionCut.jsx) when dynamic-auditing-v2's variation is the look
// `remotion`, and rendered to an MP4 by the Remotion project D:\Documents\Saas\videos (composition DA-Cut, src/dacut/DACut.jsx).
// Props (Remotion's input props): `words`, the words retyped ({key: text}, lib/remotion/cutWords.mjs: the cut is made from them, `makeAuditingCut`), `hide`, the key of the text being retyped.
// The frame, the title, the band, the cursor and the outlines are every cut's (components/remotion/CutParts.jsx). The art is the layers the plan names, the one a click went to coming in over the
// one before (`stateAt(t).layers`): the tablet's board (the product's board in the flat black frame, as Improved Quality's), the audit, the corrective mission and the training (the section's panels,
// components/sections/AuditingStage.jsx, a 9:16 phone's panel in the middle of the picture), the cards that follow an audit (FlowPart: the card that pops fades in over the ones that stay) and the web
// report's gallery. Classes of its own: .rc-ad-* (components/remotion/AuditingCut.css).
// EVERY MISSION THAT IS OPENED IS INSIDE THE PRODUCT'S PHONE (the user, 2026-11-23: "how the new phone is looking ... apply it to operations"; written, NOT looked at or played):
// `Phone` below: SectionParts `Device` round a PhoneShell, the section's panel its `overlay` in a `.rc-sp-inphone` box, as wide as the phone's screen (`INSIDE`), its person's face
// on the phone's island. The audit in the tree (Anna F's), the corrective mission (Carla M's), the training (Ben R's), the audit with its link (Anna F's): they were bare panels.
// And the corrective mission's card is level with the audit's Yes AS THIS FILE MEASURES IT in the phone (`Tree`), so the purple arrow out of the phone is a straight line.
import {useLayoutEffect, useMemo, useRef, useState} from 'react';
import {Img, useCurrentFrame, useVideoConfig} from 'remotion';
import {CutFrame, CutVideo, MobileBox} from './CutParts';
import {MotionTablet, running} from './MotionBoard';
import {Arrow, Card, Device, Rider, Tab} from './SectionParts';
import PhoneShell from '../PhoneShell';
import {KnowledgeBase} from '../ImprovedQualityV2Panels';
import UsageReport, {ReportTree} from '../UsageReport';
import {AUDITING_BASE, AUDITS, AuditPanel, CorrectivePanel, TrainingPanel} from '../sections/AuditingStage';
import {REPORT_GROUPS, reportTree} from '@/lib/liveOversightData.mjs';
import {BOARD, INSIDE, PHONE, RANGE, SEAT, TABLET, TREE, faceOn, makeAuditingCut} from '@/lib/remotion/auditingCut.mjs';
import {CUT_W, M, clamp, clock, mix, prog} from '@/lib/remotion/cutCore.mjs';
import {CARD, DEVICE} from '@/lib/remotion/sectionCore.mjs';            // (the mobile film's places: a card's and the phone's own px)
import {TABLET as TABLET_PX} from '@/lib/remotion/qualityCut.mjs';      // (the mobile film: the tablet's frame in its picture)
import {MOBILE, isMobile} from '@/lib/remotion/mobileCore.mjs';
import {proofSrc} from '@/lib/businessProofs.mjs';                      // (the mobile film's gallery card: the report's own pictures)
import '../EfficiencyStoryDemo.css';       // (the films' shared pieces the sections' art leans on, as components/sections/SectionStage.jsx imports them)
import '../ImprovedQualityDemo.css';
import '../ImprovedQualityV2Demo.css';
import '../LiveOversightDemo.css';
import '../EfficiencyV2Demo.css';
import '../web/web.css';
import '../sections/sections.css';
import '../sections/sectionStyles';
import './QualityCut.css';                 // .rc-iq-tablet, .rc-iq-kb: the tablet's menu and the Knowledge Base over its board
import './OversightCut.css';               // .rc-lo-board, .rc-lo-page: the web page edge to edge
import './CompactBoard.css';               // .mcb-*: the mobile film's dashboard card and its desktop (the gallery's card is made of them: `MobileWeb`)
import './AuditingCut.css';

const TITLE = 'Facilities Audits';

// ---- the tablet: the product's board in the flat black frame (.rc-device); the Knowledge Base comes in over it, the menu pops from its corner ----
// (the audits pop in as they are posted, the Knowledge Base and the menu come by the clock: components/remotion/MotionBoard.jsx)
// (the timers run: an audit starts at 00:00:00 when it is posted, `running`; MissionBoard's `elapsed` goes a second a second)
// (`tab`: where the tablet stands; none: the film's own place, `TABLET`. The mobile film gives its own, `M_TABLET`: as wide as the mobile stage)
function Tablet({cut, t, board, tab = TABLET}) {
  const lists = useMemo(() => [0, 1, 2, 3, 4].map(n => running(AUDITS(n), cut.runs)), [cut]), missions = lists[board.audits], elapsed = cut.elapsedAt(t);
  const overlay = board.kb > 0.001 ? <div className="rc-iq-kb" style={{'--rc-shade': board.kb.toFixed(3)}}><KnowledgeBase frame={{kb: {reveal: board.kb, since: board.kbSince + 1, viewer: 0, video: 0}}} playing speed={1} Video={CutVideo}/></div> : null;
  return <MotionTablet tab={tab} title={TITLE} to={missions} pops={board.pops} elapsed={elapsed} menuOpen={board.menu} overlay={overlay} vars={{'--rc-menu': board.menuPop.toFixed(3)}}/>;
}

// ---- THE TREE (the user, 2026-11-16: "show answer yes on the right and the purple arrow coming from it to correct safety hazard and then move right to left to show next just like
// requesting maintenance", "instead of just popping things ... like a camera paning ... the camera should move down as if like we are paning in the same tree"): the audit's panel, still
// open, its Yes at the right (`trigger`); the corrective mission at the right of that Yes, the purple arrow from the Yes to it; the follow-up audit under the mission; the two trainings
// at the right of the follow-up audit, a line out of it branching to them (the user, the same day: "show north building audit-2 to their left like pan right to left and show those
// missions branching"). ONE layer, drawn `cam` px up and to the left: the camera pans over it (lib/remotion/auditingCut.mjs `TREE`, `treeAt`).
// The cards and the arrow are the section films' own pieces (components/remotion/SectionParts.jsx); a line is drawn as the camera goes (`p`: how far), its arrowhead once it is there ----
const FACE = {anna: '/avatars/02.png', carla: '/avatars/04.png', ben: '/avatars/03.png', leo: '/avatars/01.png'}, PURPLE = '#7b3cf0';
// ---- THE PHONE a mission is opened in (the user, 2026-11-23): the product's own, at the film's one size and height (lib/remotion/auditingCut.mjs `PHONE`), its left at `x`; what is
// opened is its `overlay` (the section's panel, given `INSIDE` as its place, in a `.rc-sp-inphone` box over an empty board); `who` {name, src}: whose phone it is, their face on its
// island. A phone, with all that is in it, and a face are pieces of their own on the board All storyboards ----
const WHO = {anna: {name: 'Anna F', src: FACE.anna}, carla: {name: 'Carla M', src: FACE.carla}, ben: {name: 'Ben R', src: FACE.ben}};
const TABS = [{label: 'Open - 0'}, {label: 'Claimed - 1', active: true}, {label: 'Closed - 0'}]; // (the board behind what is opened: never seen, the mission covers it)
function Phone({x, who, children}) {
  const f = faceOn(x);
  return <>
    <Device x={x} y={PHONE.y} k={PHONE.k} name={`Phone ${who.name}`}><PhoneShell title="Personal Board" tabs={TABS} overlay={<div className="rc-sp-inphone">{children}</div>}/></Device>
    <div className="sec-tr-face rc-ad-face" data-cut-part={`Person ${who.name}`} style={{left: f.x, top: f.y, width: f.s}}><Img className="adx-avatar" src={who.src} alt="" style={{width: f.s, height: f.s}}/></div>
  </>;
}
// (the corrective mission: open, then claimed by Carla (her name, its execution timer from 00:00:00), then closed (gray, both timers stopped); its own avatar only keeps the place: the
// avatar that took it sits there, `is-bare`)
const missionOf = c => (c.id === 'corrective'
  ? {kind: 'Task', points: 10, title: 'Correct Safety Hazard', who: c.claimed ? 'Carla M' : null, avatar: c.claimed ? FACE.carla : null, exec: c.claimed ? clock(c.exec) : null, pill: clock(c.pill), tone: c.closed ? 'gray' : 'green'}
  : c.id === 'followup' ? {kind: 'Audit', points: 25, title: 'North Building Audit-2', who: null, exec: null, pill: clock(c.since), tone: 'green'}
    : {kind: 'Media', points: 10, title: 'Safety Training', who: c.id === 'training-1' ? 'Ben R' : 'Leo T', avatar: c.id === 'training-1' ? FACE.ben : FACE.leo, exec: null, pill: clock(c.since), tone: 'green'});
const NAMES = {corrective: 'Mission Correct Safety Hazard', followup: 'Follow-up audit', 'training-1': 'Training Ben R', 'training-2': 'Training Leo T'};
function Line({l}) {
  const [x, y] = l.end, head = l.to === 'down' ? `M${x - 10} ${y - 18}L${x} ${y}L${x + 10} ${y - 18}` : `M${x - 18} ${y - 10}L${x} ${y}L${x - 18} ${y + 10}`;
  return <g data-cut-part="Arrow"><path d={l.d} pathLength="1" strokeDasharray="1" strokeDashoffset={(1 - l.p).toFixed(4)} strokeWidth="3"/>{l.p > 0.96 && <path d={head} strokeWidth="4.5" opacity={((l.p - 0.96) / 0.04).toFixed(3)}/>}</g>;
}
// THE AUDIT IS IN ANNA F'S PHONE (2026-11-23), and what it raises is LEVEL WITH ITS YES AS THE PICTURE MEASURES IT: the Yes of the hazard's question (`yes-hazard`) is measured in the
// phone each frame (its middle, in the tree's own space: the camera's move taken off), and the cards, the lines and the arrow are drawn `dy` px up or down of where the plan has
// them (`TREE.yes`: about there), so the corrective mission is level with that Yes and the arrow out of the phone's edge is a straight line. The camera then takes `dy` back off as
// it goes to the cards (`tr.lock`, 0 to 1): once it is on them everything is exactly where the plan has it (the sections' tabs, the avatar's ride), whatever was measured. The
// second render of a frame has the measured place (a state set in a layout effect is drawn before the frame is seen).
function Tree({s}) {
  const tr = s.tree, a = tr.audit, me = useRef(null), [dy, setDy] = useState(0);
  useLayoutEffect(() => {
    if (!tr.cards.length) return; // (nothing is raised yet: the audit's page is still going from one step to the next)
    const root = me.current, stage = root?.closest('.rc-stage'), el = root?.querySelector('[data-rc-ad="audit"] [data-iq-target="yes-hazard"]');
    if (!stage || !el) return;    // (the audit has gone: the camera is on the cards, `lock` 1, nothing depends on the measure)
    const S = stage.getBoundingClientRect(), K = S.width / CUT_W || 1, r = el.getBoundingClientRect();
    if (r.height < 1) return;
    const level = ((r.top + r.bottom) / 2 - S.top) / K + tr.cam.y + dy * tr.lock, next = Math.round((level - TREE.yes) * 10) / 10; // (as it is seen, the camera's move taken off)
    if (Math.abs(next - dy) > 0.2) setDy(next);
  });
  const camX = -tr.cam.x, camY = -tr.cam.y - dy * tr.lock;
  return <><div ref={me} className="rc-ad-cam" style={{transform: camX || camY ? `translate(${camX.toFixed(2)}px, ${camY.toFixed(2)}px)` : undefined}}>
    {a.op > 0.001 && <div className="rc-ad-sub" data-rc-ad="audit" style={{opacity: a.op < 1 ? a.op : undefined}}>
      <Phone x={a.x} who={WHO.anna}><AuditPanel s={{...AUDITING_BASE, ...s.audit, trigger: true, place: INSIDE}}/></Phone>
    </div>}
    <div className="rc-ad-sub" style={dy ? {transform: `translateY(${dy.toFixed(2)}px)`} : undefined}>
      {tr.lines.length > 0 && <svg className="rc-ad-lines" viewBox="0 0 1600 900" fill="none" stroke={PURPLE} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{tr.lines.map(l => <Line key={l.id} l={l}/>)}</svg>}
      {tr.arrow.op > 0.001 && <Arrow a={tr.arrow}/>}
      {tr.cards.map(c => (c.id === 'corrective'
        ? <div key={c.id} className="rc-sp-layer is-bare"><Card c={{...c, mission: missionOf(c)}} name={NAMES[c.id]}/></div>
        : <Card key={c.id} c={{...c, mission: missionOf(c)}} name={NAMES[c.id]}/>))}
    </div>
  </div>
  {/* the mission's board: its three sections, only their tabs (the picture's own space: the camera is still while it is claimed and closed) */}
  {tr.sections.op > 0.001 && <div className="rc-ad-sub" data-cut-group="Sections" style={{opacity: tr.sections.op < 1 ? tr.sections.op : undefined}}>
    {tr.sections.list.map(x => <Tab key={x.status} x={x.x} y={tr.sections.y} k={tr.sections.k} label={`${x.status} - ${x.n}`} name={`Column ${x.status}`}/>)}
  </div>}
  {/* the avatar that takes the mission to Claimed and to Closed, and stays on it (measured on the card each frame: it follows it wherever the camera goes) */}
  <Rider face={tr.face} seat={SEAT} src={FACE.carla} on={'[data-rc-ad="tree"] [data-sec-chip="corrective"] .chip'}/>
  </>;
}

// ---- the web report's gallery (Live Oversight's report page, edge to edge over the band) ----
function Web({web}) {
  const nodes = useMemo(() => reportTree('Checkpoint'), []);
  return <div className="iq2-report rc-lo-board" style={{left: 0, top: 0, width: BOARD.w, height: BOARD.h}}>
    <div className="iq2-report-page rc-lo-page" style={{height: BOARD.h}}><div className="iq-ol-page iq-lo-usage">
      <UsageReport web={{gallery: web.gallery, scroll: web.scroll}} range={RANGE} groupBy="Checkpoint" menu={0} options={REPORT_GROUPS} dip={0}><ReportTree nodes={nodes} rows={web.rows}/></UsageReport>
    </div></div>
  </div>;
}

// ================================================================================================================================================================
// THE MOBILE FILM (a vertical picture, 1080 x 1920; the user, 2026-11-23: "when you go to a different scene, it's like you zoom in on something, then you zoom out, then you
// move left ... I don't want that", "a view that doesn't zoom in and zoom out whatsoever", "use the vertical space instead of just using the horizontal one, so that if a
// mission ... is on the right in the desktop version ... move it down", "the drawer setup on top, then the tickets on the bottom"; written, NOT looked at or played).
// The whole film is laid out in THE MOBILE STAGE (`MobileBox`, components/remotion/CutParts.jsx: the camera looks at that box, `MOBILE.frame`, x 370 to 1230, y 6 to 1106 of
// the film's px, and never moves). The plan is the horizontal film's, untouched: the same seconds, words, voice, outlines and cursor stops; only where things stand, here.
// THERE IS NO CAMERA: the horizontal film's tree is one layer its camera pans over (`tree.cam`); here it is laid out TOP TO BOTTOM, a scene at a time, and a scene changes
// where it stands (a fade or a pop), nothing goes off to a side:
//   the tablet (scenes 1, 11)     as wide as the stage (its frame 836 px), in the middle of its height: `M_TABLET`
//   a mission opened (2, 3, 5,    in its person's phone, BY ITSELF, as tall as the stage allows: `M_PHONE` (517 x 1032; the horizontal film's is 345 x 688)
//     9, 10, 12)
//   what the audit raises (4)     the audit's phone makes room: it goes to the TOP of the stage, smaller (`M_AUDIT`, 369 x 736; the horizontal film's glides to the left
//                                 there, by the same beat), and the corrective mission pops UNDER it (`M_TREE.first`), the purple arrow coming OUT OF THE YES, measured in
//                                 the phone as the horizontal film measures it, then DOWN to the mission (`elbow`)
//   its evidence (5)              the phone and the arrow fade where they are; the mission stays where it is until the cursor opens it (no pan)
//   claimed and closed (6)        the three sections ONE UNDER THE OTHER (their tabs as wide as the card: `M_SECT`), the card under the one it is in: it goes DOWN from Open
//                                 to Claimed to Closed with its avatar, which pops at the left of Open
//   the follow-up, the            the tree, top to bottom, all of it in the stage (`M_TREE`): the corrected mission, an arrow DOWN to the follow-up audit under it, and
//     trainings (7, 8)            the two trainings UNDER the follow-up audit, further in, a line out of its bottom branching into each (they were at its right)
//   the gallery (13)              the web report is a dashboard: the desktop first, on a monitor, then ITS OWN CARD (`MobileWeb`: the user, "all dashboard have a smaller
//                                 version where we use vertical space more ... clean and clear", "don't scroll down in mobile in dashboard")
// Every number below is the film's px; every placement was checked by hand to be inside the stage (20 px from its edges for cards and tabs) and on nothing else.
// The horizontal film draws none of this: `Tree`, `Phone`, `Web` above are as they were. ----
const F = MOBILE.frame, MX = F.x + F.w / 2, EDGE = 20; // the stage, its middle across, the room kept at its sides
const M_ARROW = 1.7;                                    // the arrows are drawn this many times bigger (the cards are: as Live Monitoring's mobile arrow, components/remotion/MonitoringCut.jsx)
const r1 = n => Math.round(n * 10) / 10;
// the tablet: its FRAME 12 px inside the stage on each side (836 px wide, 600 tall: y 256 to 856), in the middle of the stage's height (`TABLET_PX`: the frame in the tablet's picture)
const M_TABLET = (() => { const k = (F.w - 24) / TABLET_PX.frame.w; return {x: F.x + 12 - TABLET_PX.frame.x * k, y: F.y + (F.h - TABLET_PX.frame.h * k) / 2 - TABLET_PX.frame.y * k, w: TABLET_PX.w * k}; })();
// a face on a phone, in the phone's own px (taken from the plan's `faceOn`, which says it for the film's one phone): its size, and the island's middle under the phone's top
const ON_PHONE = (() => { const f = faceOn(0); return {s: f.s / PHONE.k, island: (f.y - PHONE.y + f.s / 2) / PHONE.k}; })();
// the phone a mission is opened in, by itself: 517 x 1032, x 541 to 1059, y 30 to 1062 (its metal edge 6 px more, its face's top at y 24, its shadow ends at y 1138: the
// film's layer is seen down to 1140)
const M_PHONE = {k: 1.29, x: MX - (DEVICE.w * 1.29) / 2, y: 30};
// the audit's phone once it has made room for what it raises: 369 x 736 at the top of the stage, x 616 to 985, y 26 to 762 (its shadow ends at y 816, over the card under it)
const M_AUDIT = {k: 0.92, x: MX - (DEVICE.w * 0.92) / 2, y: 26};
// THE TREE, top to bottom: four cards 595 x 230 (1.78 times the board's), `arrow` px between the corrected mission and the follow-up audit (an arrow down), `close` px between
// the follow-up audit and each training (their line runs at the left, in the room the trainings leave by standing further in):
//   fix      the corrected mission     x 390 to 985,   y 25 to 254
//   follow   the follow-up audit       x 390 to 985,   y 350 to 580
//   train1   Ben R's training          x 615 to 1210,  y 604 to 834
//   train2   Leo T's training          x 615 to 1210,  y 858 to 1087
//   first    the corrective mission when it is raised, UNDER the audit's phone: x 503 to 1097, y 856 to 1086 (90 px under the phone's bottom edge)
//   elbow    the arrow out of the Yes: from 12 px at the right of the phone's metal edge (x 1001), `turn` px to the right, then down to `pad` px over the mission (x 1041, y 838)
//   (`pad`: an arrow stops this far from a card: its yellow outline is 6 px round the card, and the arrows are thick)
const M_TREE = (() => {
  const k = 1.78, w = CARD.w * k, h = CARD.h * k, arrow = 96, close = 24, pad = 18, y0 = F.y + (F.h - (4 * h + arrow + 2 * close)) / 2, left = F.x + EDGE, right = F.x + F.w - EDGE - w;
  const fix = {x: left, y: y0, k}, follow = {x: left, y: y0 + h + arrow, k}, train1 = {x: right, y: follow.y + h + close, k}, train2 = {x: right, y: train1.y + h + close, k};
  const first = {x: MX - w / 2, y: F.y + F.h - EDGE - h, k}, mid = c => r1(c.y + h / 2), cx = r1(left + w / 2), bus = r1((left + right) / 2), into = r1(right - pad);
  return {k, w, h, fix, follow, train1, train2, first,
    elbow: {x0: M_AUDIT.x + (DEVICE.w + 5) * M_AUDIT.k + 12, turn: 40, r: 14, y1: first.y - pad},
    lines: {
      down: {d: `M${cx} ${r1(fix.y + h + pad)}L${cx} ${r1(follow.y - pad)}`, end: [cx, r1(follow.y - pad)], to: 'down'},
      'branch-1': {d: `M${bus} ${r1(follow.y + h + pad)}L${bus} ${mid(train1)}L${into} ${mid(train1)}`, end: [into, mid(train1)], to: 'right'},
      'branch-2': {d: `M${bus} ${mid(train1)}L${bus} ${mid(train2)}L${into} ${mid(train2)}`, end: [into, mid(train2)], to: 'right'},
    }};
})();
// THE THREE SECTIONS, ONE UNDER THE OTHER: each a tab 635 x 72 (1.9 times the board's) and, 16 px under it, the room of a card (635 x 245); 30 px between two sections:
//   the tabs at y 26, 389, 753; a card under them at y 114, 478, 841 (the last one ends at y 1086); all from x 483 to 1117
//   seat     the avatar that takes the mission pops at the LEFT of the card under Open (80 px, x 391 to 471), level with its middle; on the card's right edge it reaches x 1155
const M_SECT = (() => {
  const k = 1.9, w = CARD.w * k, tab = 38 * k, card = CARD.h * k, gap = 16, between = 30, pitch = tab + gap + card + between, x = MX - w / 2, y = F.y + (F.h - (3 * pitch - between)) / 2, face = 80;
  return {k, x, tabY: i => y + i * pitch, cardY: v => y + tab + gap + v * pitch, seat: {x: x - face - 12, y: y + tab + gap + (card - face) / 2, s: face}};
})();

// the phone a mission is opened in, anywhere and at any size (`p` {x, y, k}): the same pieces as `Phone` above, its person's face on its island
function MobilePhone({p, who, children}) {
  const size = ON_PHONE.s * p.k, f = {x: p.x + (DEVICE.w * p.k - size) / 2, y: p.y + ON_PHONE.island * p.k - size / 2};
  return <>
    <Device x={p.x} y={p.y} k={p.k} name={`Phone ${who.name}`}><PhoneShell title="Personal Board" tabs={TABS} overlay={<div className="rc-sp-inphone">{children}</div>}/></Device>
    <div className="sec-tr-face rc-ad-face" data-cut-part={`Person ${who.name}`} style={{left: f.x, top: f.y, width: size}}><Img className="adx-avatar" src={who.src} alt="" style={{width: size, height: size}}/></div>
  </>;
}
// a line of the mobile tree: drawn as the plan's line is (`p`: how far), thicker as the cards are bigger, its arrowhead once it is there (down, or to the right)
function MobileLine({l}) {
  const [x, y] = l.end, a = 10 * M_ARROW, b = 18 * M_ARROW, head = l.to === 'down' ? `M${r1(x - a)} ${r1(y - b)}L${x} ${y}L${r1(x + a)} ${r1(y - b)}` : `M${r1(x - b)} ${r1(y - a)}L${x} ${y}L${r1(x - b)} ${r1(y + a)}`;
  return <g data-cut-part="Arrow"><path d={l.d} pathLength="1" strokeDasharray="1" strokeDashoffset={(1 - l.p).toFixed(4)} strokeWidth={3 * M_ARROW}/>{l.p > 0.96 && <path d={head} strokeWidth={4.5 * M_ARROW} opacity={((l.p - 0.96) / 0.04).toFixed(3)}/>}</g>;
}
// the arrow out of the Yes: from the phone's right edge at the Yes's level `y`, a short way to the right, round a corner, then down to the mission under the phone
const elbowOf = y => { const e = M_TREE.elbow, x = e.x0 + e.turn; return `M${r1(e.x0)} ${r1(y)}H${r1(x - e.r)}Q${r1(x)} ${r1(y)} ${r1(x)} ${r1(y + e.r)}V${r1(e.y1)}`; };
const ELBOW_HEAD = (() => { const e = M_TREE.elbow, x = e.x0 + e.turn, y = e.y1, a = 10 * M_ARROW, b = 18 * M_ARROW; return `M${r1(x - a)} ${r1(y - b)}L${r1(x)} ${r1(y)}L${r1(x + a)} ${r1(y - b)}`; })();

// THE TREE IN THE MOBILE FILM: the same state (`s.tree`: what is there, how much, each card's pop and timers, the lines' progress, the avatar's ride), placed in the stage
// with no camera. What the plan moves by its camera is not moved; what it moves by itself is: the audit's phone making room (`aside`, from the plan's own glide), the mission
// through its three sections (the plan's beats `claim`, `close`, at the plan's speed) and back to the tree (`unsect`).
//   - THE ARROW OUT OF THE YES STILL STARTS AT THAT ANSWER: the Yes of the hazard's question is measured in the phone each picture (its middle), as the horizontal film
//     does, and the arrow's first stretch is put level with it; before the first measure it is where the plan says the Yes is (`TREE.yes`, in the phone's own px)
//   - the corrective mission stands under the audit's phone (`first`) until the cursor has opened it; when the tree is back (it was under the mission's own phone meanwhile)
//     it is already under Open, the tabs fading in round it: nothing glides in a fade; once closed it glides back to the top of the tree (`fix`), as the plan has it glide
//     back, and the rest of the tree comes under it
function MobileTree({s, cut, t}) {
  const tr = s.tree, a = tr.audit, B = cut.B, T = M_TREE, me = useRef(null), elbow = useRef(null);
  const aside = clamp((a.x - PHONE.x) / (TREE.phoneX - PHONE.x)); // (how far the audit has made room: the plan's glide to the left, 0 to 1)
  const phone = {x: mix(M_PHONE.x, M_AUDIT.x, aside), y: mix(M_PHONE.y, M_AUDIT.y, aside), k: mix(M_PHONE.k, M_AUDIT.k, aside)};
  const sect = t < B.fold ? 0 : 1 - prog(t, B.unsect, M), down = prog(t, B.claim, M) + prog(t, B.close, M), fix = t < B.fold ? T.first : T.fix; // (in its sections; how many sections down; its place in the tree)
  const place = {corrective: {x: mix(fix.x, M_SECT.x, sect), y: mix(fix.y, M_SECT.cardY(down), sect), k: mix(fix.k, M_SECT.k, sect)}, followup: T.follow, 'training-1': T.train1, 'training-2': T.train2};
  const yes = phone.y + ((TREE.yes - PHONE.y) / PHONE.k) * phone.k; // (about where the Yes is, before it is measured)
  useLayoutEffect(() => {
    const root = me.current, path = elbow.current, stage = root?.closest('.rc-stage'), el = root?.querySelector('[data-rc-ad="audit"] [data-iq-target="yes-hazard"]');
    if (!path || !stage || !el) return;
    const S = stage.getBoundingClientRect(), K = S.width / CUT_W || 1, r = el.getBoundingClientRect();
    if (r.height < 1) return;
    path.setAttribute('d', elbowOf(((r.top + r.bottom) / 2 - S.top) / K)); // (level with the Yes as it is seen)
  });
  return <div ref={me} className="rc-ad-sub">
    {a.op > 0.001 && <div className="rc-ad-sub" data-rc-ad="audit" style={{opacity: a.op < 1 ? a.op : undefined}}>
      <MobilePhone p={phone} who={WHO.anna}><AuditPanel s={{...AUDITING_BASE, ...s.audit, trigger: true, place: INSIDE}}/></MobilePhone>
    </div>}
    <div className="rc-ad-sub">
      {(tr.lines.length > 0 || tr.arrow.op > 0.001) && <svg className="rc-ad-lines rc-ad-m-lines" viewBox="0 0 1600 900" fill="none" stroke={PURPLE} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        {tr.lines.map(l => (T.lines[l.id] ? <MobileLine key={l.id} l={{...T.lines[l.id], p: l.p}}/> : null))}
        {tr.arrow.op > 0.001 && <g data-cut-part="Arrow" opacity={tr.arrow.op.toFixed(3)}><path ref={elbow} d={elbowOf(yes)} strokeWidth={3 * M_ARROW}/><path d={ELBOW_HEAD} strokeWidth={4.5 * M_ARROW}/></g>}
      </svg>}
      {tr.cards.map(c => {
        const at = {...c, ...place[c.id], mission: missionOf(c)};
        return c.id === 'corrective' ? <div key={c.id} className="rc-sp-layer is-bare"><Card c={at} name={NAMES[c.id]}/></div> : <Card key={c.id} c={at} name={NAMES[c.id]}/>;
      })}
    </div>
    {/* the mission's three sections, one under the other: only their tabs */}
    {tr.sections.op > 0.001 && <div className="rc-ad-sub" data-cut-group="Sections" style={{opacity: tr.sections.op < 1 ? tr.sections.op : undefined}}>
      {tr.sections.list.map((x, i) => <Tab key={x.status} x={M_SECT.x} y={M_SECT.tabY(i)} k={M_SECT.k} label={`${x.status} - ${x.n}`} name={`Column ${x.status}`}/>)}
    </div>}
    {/* the avatar that takes the mission down to Claimed and to Closed, and stays on it (measured on the card each picture) */}
    <Rider face={tr.face} seat={M_SECT.seat} src={FACE.carla} on={'[data-rc-ad="tree"] [data-sec-chip="corrective"] .chip'}/>
  </div>;
}

// ---- THE GALLERY IN THE MOBILE FILM: THE DESKTOP FIRST, THEN A CARD OF ITS OWN (the user, 2026-11-23: "all dashboard have a smaller version where we use vertical space
// more ... clean and clear", "don't scroll down in mobile in dashboard since we have the vertical space", "first show a desktop with the dashboard view then morph it into
// something smaller that has what we need"; written, NOT looked at or played). In the way of the Overview's card (components/remotion/CompactBoard.jsx: its `.mcb-*`
// classes are this card's too; what is the gallery's own is `.rc-ad-m-*`, AuditingCut.css):
//   - THE CARD: white, round, 860 px wide at the stage's left and top; the logo and the page's name; a line with the report's Group by and its GALLERY VIEW box (what the
//     cursor ticks: `gallery-view`, found here first: the card is before the desktop in the page); then the table, three columns of the page's seven (Name, Proof, Date &
//     Time: what a gallery is about), rows of 72 px in the page's own font (Poppins medium, 22 px), the product's own tree (a blue square at a checkpoint, an L into each
//     answer under it, a checkpoint's row pale blue), no number before a name, a name on one line (`SHORT`: a checkpoint too long for the card says a shorter one HERE only)
//   - THE SAME DATA as the page: `reportTree('Checkpoint')` (lib/liveOversightData.mjs), the same pictures (`proofSrc`); a name changed there is changed here
//   - NEVER SCROLLED: as many rows as fit (`rows`: 12). Gallery View ticked, each answer's picture opens UNDER its row (`media` px, by the plan's clock, `web.rows`) and
//     pushes the rows after it down and out of the card: one checkpoint and its first three answers, each with its picture, are what is left. The plan's scroll is not used
//   - THE DESKTOP FIRST: the real page, whole, on a monitor (`.mcb-desk`), for the first `hold` s after the film gets to the report, then it grows and goes as the card
//     comes (`morph` s). BY THE FILM'S CLOCK (`age`: the real seconds since the plan's beat `webView`), never by when this was mounted. The card is laid out all along,
//     unseen at first, so the cursor, which sets off as the card comes, finds the box it is going to
const GALLERY = {x: F.x, y: F.y, w: F.w, row: 72, rows: 12, media: 194, pic: {w: 258, h: 172}, hold: 1.0, morph: 0.6, desk: {y: 170, bezel: 14}, tree: {at: 31, reach: 16, pad: 18}}; // (`tree`: CompactBoard's: the middle of a group's square, how far an L goes, a name cell's left padding)
const SHORT = {'Is the loading door working properly?': 'Is the loading door working?'};
const HAZARD_POSTER = '/demo-quality/damaged-hinge.png'; // (a video's picture on the report: components/UsageReport.jsx)
const DESK_WEB = {gallery: false, rows: 0, scroll: 0};  // (the desktop is only seen before the box is ticked)
const GLYPH = {group: 'M8 6h12M8 12h12M8 18h12M4 6h.5M4 12h.5M4 18h.5', photo: 'M3 5h18v14H3zM8 11a2 2 0 1 0 0-4 2 2 0 0 0 0 4M21 16l-6-6-9 9', video: 'M3 6h13v12H3zM16 10l5-3v10l-5-3'}; // (the page's own icons)
const Glyph = ({name}) => <svg viewBox="0 0 24 24" aria-hidden="true"><path d={GLYPH[name]} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"/></svg>;
function MobileWeb({web, age}) {
  const G = GALLERY, rows = useMemo(() => reportTree('Checkpoint').flatMap(g => [{group: g}, ...g.children.map(leaf => ({leaf}))]).slice(0, G.rows), []);
  const x = clamp((age - G.hold) / G.morph), q = x * x * (3 - 2 * x); // (0: the desktop; 1: the card)
  const screenW = G.w - 2 * G.desk.bezel, k = screenW / BOARD.w, open = clamp(web.rows);
  return <div className="mcb rc-ad-m-web">
    <div className="mcb-card" data-cut-part="Report card" style={{display: 'block', left: G.x, top: G.y, width: G.w, opacity: q, transform: `scale(${(0.9 + 0.1 * q).toFixed(4)})`}}>
      <header className="mcb-top"><Img src="/mission-logo.png" alt=""/><b>Usage Report</b></header>
      <div className="rc-ad-m-tools">
        <span><Glyph name="group"/>Group by: Checkpoint</span>
        <span className="rc-ad-m-check" data-iq-target="gallery-view"><i className={web.gallery ? 'is-on' : undefined}>{web.gallery && <svg viewBox="0 0 16 16" aria-hidden="true"><path d="m3.5 8.5 3 3 6-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>}</i>Gallery View</span>
      </div>
      <div className="rc-ad-m-head">{['Name', 'Proof', 'Date & Time'].map(h => <span key={h}><b>{h}</b><i aria-hidden="true">⋮</i></span>)}</div>
      <div className="rc-ad-m-rows" style={{maxHeight: G.rows * (G.row + 1) - 1}}>
        {rows.map(({group, leaf}) => (group
          ? <div key={group.label} className="rc-ad-m-row is-group">
            <div className="mcb-cell" style={{height: G.row}}><i className="mcb-stem" aria-hidden="true" style={{left: G.tree.at}}/>
              <span className="mcb-name is-group"><span className="mcb-chevron"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></span><span className="mcb-label">{SHORT[group.label] ?? group.label}</span><span className="mcb-count">{group.children.length}</span></span></div>
            <div className="mcb-cell is-center" style={{height: G.row}}/><div className="mcb-cell is-center" style={{height: G.row}}/>
          </div>
          : <div key={`${leaf.checkpoint}-${leaf.person}-${leaf.date}`}>
            <div className="rc-ad-m-row">
              <div className="mcb-cell" style={{height: G.row}}><i className="mcb-l" aria-hidden="true" style={{left: G.tree.at, width: G.tree.reach}}/>
                <span className="mcb-name is-item" style={{paddingLeft: G.tree.at + G.tree.reach + 8 - G.tree.pad}}><span className="mcb-title">{leaf.person}</span></span></div>
              <div className="mcb-cell is-center" style={{height: G.row}}><span className="rc-ad-m-proof"><Glyph name={leaf.media.kind === 'video' ? 'video' : 'photo'}/>1</span></div>
              <div className="mcb-cell is-center" style={{height: G.row}}><span className="rc-ad-m-date">{String(leaf.date).split(',')[0]}</span></div>
            </div>
            {/* its picture, under its row once Gallery View is ticked (it opens by the plan's clock) */}
            {open > 0.001 && <div className="rc-ad-m-media" style={{height: r1(G.media * open)}}><div style={{height: G.media}}>
              <small>{leaf.media.kind === 'video' ? 'Video' : 'Images'}</small>
              <span className="rc-ad-m-pic" style={{width: G.pic.w, height: G.pic.h}}><Img src={leaf.media.kind === 'video' ? HAZARD_POSTER : proofSrc(leaf.media.name)} alt=""/>{leaf.media.kind === 'video' && <i aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7Z" fill="currentColor"/></svg></i>}</span>
            </div></div>}
          </div>))}
      </div>
    </div>
    {/* the desktop: the report's own page, whole, on a monitor (after the card in the page: what the cursor looks for is found in the card) */}
    {q < 1 && <div className="mcb-desk" data-cut-part="Desktop" style={{left: G.x, top: G.desk.y, width: G.w, opacity: 1 - q, transform: `scale(${(1 + 0.45 * q).toFixed(4)})`}}>
      <div className="mcb-screen" style={{width: screenW, height: Math.round(BOARD.h * k), borderWidth: G.desk.bezel}}><div className="mcb-page" style={{transform: `scale(${k.toFixed(5)})`}}><Web web={DESK_WEB}/></div></div>
      <i className="mcb-stand" aria-hidden="true"/>
    </div>}
  </div>;
}
// ================================================================================================================================================================

// What each layer is called on the board All storyboards (scripts/capture-cuts.mjs: `data-cut-part`), and the element inside it that is what is seen (`data-cut-box`: the piece is picked at that box)
// (the tree's pieces name themselves: the audit's panel, each card, each arrow)
// (a mission's layer is its phone and its person's face: each names itself, `Phone`)
const PART = {board: ['Tablet', '.rc-device'], web: ['Web report', '.iq2-report']};

const LINKS = {...AUDITING_BASE, view: 'mission', panel: 'audit', expand: 1, steps: 0, hazard: 'none', scrollTo: 'top', link: true, place: INSIDE};

// (`mobile`: the film is the mobile one: each layer is laid out in the mobile stage, "THE MOBILE FILM" above; the same panels, the same states)
function Layer({id, s, cut, t, mobile = false}) {
  if (mobile) switch (id) {
    case 'board': return <Tablet cut={cut} t={t} board={s.board} tab={M_TABLET}/>;
    case 'tree': return <MobileTree s={s} cut={cut} t={t}/>;
    // a mission opened by itself: in its person's phone, as tall as the stage allows
    case 'audit-links': return <MobilePhone p={M_PHONE} who={WHO.anna}><AuditPanel s={LINKS}/></MobilePhone>;
    case 'corrective': return <MobilePhone p={M_PHONE} who={WHO.carla}><CorrectivePanel s={{...AUDITING_BASE, panel: 'corrective', ...s.corrective, place: INSIDE}}/></MobilePhone>;
    case 'training': return <MobilePhone p={M_PHONE} who={WHO.ben}><TrainingPanel s={{...AUDITING_BASE, panel: 'training', ...s.training, place: INSIDE}}/></MobilePhone>;
    case 'web': return <MobileWeb web={s.web} age={cut.since ? cut.since(t, cut.B.webView) : t - cut.B.webView}/>; // (`age`: the real seconds since the film got to the report)
    default: return null;
  }
  switch (id) {
    case 'board': return <Tablet cut={cut} t={t} board={s.board}/>;
    case 'tree': return <Tree s={s}/>;
    // a mission opened by itself: in its person's phone, in the middle of the picture (where the camera has brought its card)
    case 'audit-links': return <Phone x={PHONE.x} who={WHO.anna}><AuditPanel s={LINKS}/></Phone>;
    case 'corrective': return <Phone x={PHONE.x} who={WHO.carla}><CorrectivePanel s={{...AUDITING_BASE, panel: 'corrective', ...s.corrective, place: INSIDE}}/></Phone>;
    case 'training': return <Phone x={PHONE.x} who={WHO.ben}><TrainingPanel s={{...AUDITING_BASE, panel: 'training', ...s.training, place: INSIDE}}/></Phone>;
    case 'web': return <Web web={s.web}/>;
    default: return null;
  }
}

export default function AuditingCut({words = null, hide = null, layout = null, captions = false}) { // (`layout`: the variation's; 'narrator': the same film with the narrator's voice; `captions`: what the voice says, at the bottom, when the player's CC is on)
  const frame = useCurrentFrame(), config = useVideoConfig(), {fps} = config, stage = useRef(null), mobile = isMobile(config); // (a portrait picture: the mobile film, lib/remotion/mobileCore.mjs)
  const cut = useMemo(() => makeAuditingCut(words ?? undefined, {layout}), [words, layout]), t = cut.planAt ? cut.planAt(frame / fps) : frame / fps;
  const s = cut.stateAt(t);
  return <CutFrame cut={cut} t={t} hide={hide} stage={stage} captions={captions}>
    {/* THE MOBILE FILM: laid out in the mobile stage, which the camera looks at and never leaves (the user, 2026-11-23: "a view that doesn't zoom in and zoom out whatsoever";
        "THE MOBILE FILM" above says where everything stands; written, NOT looked at) */}
    {mobile && <MobileBox/>}
    {s.layers.map(l => <div key={l.id} className="rc-ad-layer" data-rc-ad={l.id} data-cut-part={PART[l.id]?.[0]} data-cut-box={PART[l.id]?.[1]} style={{opacity: l.op < 1 ? l.op : undefined}}><Layer id={l.id} s={s} cut={cut} t={t} mobile={mobile}/></div>)}
  </CutFrame>;
}
