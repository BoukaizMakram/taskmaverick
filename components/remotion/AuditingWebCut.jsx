'use client';
// Auditing Effectively, a website video: a Remotion composition (1600 x 900 drawn, scaled to the video's size) made of the product's own pieces, each set by
// lib/remotion/auditingWebCut.mjs as a function of the time (the script, the scenes, and WHOSE WAY each scene is: the top of that file). Played on the page Website videos
// (/storyboard?video=website-videos) by Remotion's Player (components/StoryboardRemotionCut.jsx), and rendered by the Remotion project D:\Documents\Saas\videos. Told exactly as
// Training Innovation and Workflow Automation are (components/remotion/MicroTrainingCut.jsx, WorkflowCut.jsx, the models). Redone on 2026-12-04 (the CEO's rules, a motion look): LOOKED AT AS STILLS in the narrator's telling, the vertical film and the motion look; NOT
// played in motion, listened to or rendered. THE MOTION LOOK (the layout 'narrator-motion', `cut.look.motion`: `mo`): its four drawn scenes are AuditingWebMotion.jsx (the
// layers `missed`, `ontime`, `geomap`, `calendar`), its screens come in and go by `layerMotion` (`move`), fade where they stand when a window or a pan follows (`fade`).
// Props (Remotion's input props): `words`, the words retyped ({key: text}, lib/remotion/cutWords.mjs), `hide`, the key of the text being retyped, `layout` ('narrator': the narrator's film),
// `captions` (what the voice says at the bottom of the picture).
// A SCENE AN OLD FILM HAS IS DRAWN WITH THAT FILM'S OWN PIECES (the user, 2026-11-30: "why you don't follow our old videos"): Increased Efficiency's board and missions
// (EfficiencyRedo `Tablet`, `Card`, as Workflow Automation has them), Training Innovation's mission opened outside the phone (`Swap`, `BoardCard`) and its people at the right of
// their cards (`Person`, `Elbow`), Dynamic Auditing's questions in the product's MissionPanel, Requesting Maintenance's ticket (`TicketPanel`), Workflow Automation's manager's
// section (`Manager`), lines (`Line`) and Knowledge Base item (`KB_ITEM`), Live Oversight's Usage Report (`UsageReport`, with this film's own rows under it: `ReportRuns`, `Statements`, and the product's calendar under its dates: `Calendar`), the Overview's board with every dashboard's pieces (BoardParts),
// Improved Quality's Business Proofs, Learning Efficiency's work mission (LearningStage), Reactive Training's audit (`AuditPanel`), the section films' cards, tabs, arrows and avatar
// (SectionParts), Automated Coaching's tags (`Tags`). What is the film's own: the geofence badge and the location stamps (no old film has geofencing: `GeoTags`, `.rc-ae-*`), and a video proof's picture with its record then play button (`Shot`: never a playing clip).
// THE MOBILE FILM (a vertical picture, the look `remotion-mobile`) is laid out in the mobile stage (`MobileBox`: the camera looks at that box and never moves; docs/storyboard.md, "Every
// film in the mobile stage"), every piece placed for it here (`MOB`), the plan unchanged: the tablet as wide as the stage; Ben R's phone as tall as the stage; once the ticket comes the
// audit's phone goes to the top, smaller, and the ticket is UNDER it, the arrow out of the Yes and down beside the phone (MobilePhoneStack `AnswerArrow`); the ticket board's three
// sections one under the other; the web pages on a monitor (the report is not a dashboard of states); the History board as the Overview's own smaller card (OverviewBoard does it in a
// mobile film); the South Building Audit's phone at the top and its two lessons under it (Reactive Training's mobile places, `reactiveMobile`), then what it raises one under the other.
// Classes of its own: .rc-ae-* (components/remotion/AuditingWebCut.css).
import {useLayoutEffect, useMemo, useRef, useState} from 'react';
import {Img, useCurrentFrame, useVideoConfig} from 'remotion';
import {CutFrame, CutVideo, MobileBox} from './CutParts';
import {Arrow, ArrowDown, Card, Device, Layer, Name, PanelScroll, Rider, Tab} from './SectionParts';
import {MotionTablet, running} from './MotionBoard';
import {BoardCard, Elbow, FULL, Person, Swap} from './MicroTrainingCut'; // (Training Innovation's: a mission's card in the phone, then the mission outside it; people at the right of cards)
import {Card as IeCard, Tablet as IeTablet} from './EfficiencyRedo';      // (Increased Efficiency's board and missions, its css with them: scene 3)
import {KB_ITEM, Line, Manager} from './WorkflowCut';                    // (Workflow Automation's Knowledge Base item, its lines, the manager's section over a ticket)
import UsageReport, {Icon as UrIcon, Media as UrMedia, Toggle as UrToggle} from '../UsageReport'; // (Live Oversight's Usage Report page, with this film's own rows under it: `ReportRuns`)
import {Tags} from './CoachingCut';                                      // (Automated Coaching's tags)
import {MotionCalendar, MotionGeofence, MotionMissed, MotionOnTime} from './AuditingWebMotion'; // (the motion look's own drawn scenes: the title, line 2, the geofence, the follow-up)
import {BoardMarks, ListScroll, RowsFold} from './BoardParts';
import {AnswerArrow} from './MobilePhoneStack';
import {PHONE_STACK, reactiveMobile} from './phoneStackMobile.mjs';
import LearningStage from '../sections/LearningStage';
import {AuditPanel as SouthPanel, REACTIVE_BASE} from '../sections/ReactiveStage';
import {TicketPanel} from '../sections/MaintenanceStage';
import {OverviewBoard} from '../sections/MonitoringStage';
import {AVATAR, MissionPanel, mission} from '../sections/parts';
import {BusinessProofs, KnowledgeBase} from '../ImprovedQualityV2Panels';
import PhoneShell from '../PhoneShell';
import {ALERT, AUDIT_AT, BOARD, BOARD_TITLE, CALENDAR, EAST_COPY, FIX, FOLLOW, HISTORY_COLUMNS, HISTORY_RANGE, LESSON, NORTH, PAN, PHONE_AT, REPORT, SECT, SEAT, SOUTH_COPY, SOUTH_TEAM, TEAM_AT, TICKET, TICKET_H, TREE, WARNING, historyRows, makeAuditingWebCut} from '@/lib/remotion/auditingWebCut.mjs';
import {DETAIL, reportTree} from '@/lib/liveOversightData.mjs'; // (the report's mission, the people who performed it and their pictures: Live Oversight's)
import {LIFT, TILE_META} from '@/lib/remotion/microTrainingCut.mjs';
import {CUT_W, M, clamp, mix, prog} from '@/lib/remotion/cutCore.mjs';
import {CARD, DEVICE, IN_PHONE, TABLET} from '@/lib/remotion/sectionCore.mjs'; // (`TABLET`: the team's tablet, whole, in the middle of the room; `FULL` here is an opened mission's place, Training Innovation's)
import {TABLET as TABLET_PX} from '@/lib/remotion/efficiencyCut.mjs'; // (the tablet as the site draws it: its box and its frame in it, for the mobile film's tablet)
import {MOBILE, isMobile} from '@/lib/remotion/mobileCore.mjs';
import {layerMotion} from '@/lib/remotion/motionCore.mjs';
import '../EfficiencyStoryDemo.css';       // (the films' shared pieces the sections' art leans on, as Training Innovation's film imports them)
import '../ImprovedQualityDemo.css';
import '../ImprovedQualityV2Demo.css';
import '../LiveOversightDemo.css';
import '../EfficiencyV2Demo.css';
import '../web/web.css';
import '../sections/sections.css';
import '../sections/sectionStyles';
import './OversightCut.css';               // .rc-lo-board, .rc-lo-page: a web page edge to edge
import './OversightOwn.css';
import './QualityCut.css';                 // .rc-iq-kb: the Knowledge Base over the tablet's board
import './CompactBoard.css';               // .mcb-*: the mobile film's monitor
import './AuditingWebCut.css';

const EXEC_STRIP = '#ffa126'; // (Increased Efficiency's orange strip behind an execution timer, as Workflow Automation passes it)
const ISLAND = DEVICE.bezel + 12 + 17.5; // (the middle of a phone's island, down from its top, in its own px: a face sits on it)
const IN_NORTH = '[data-rc-layer="north"]', IN_SOUTH = '[data-rc-layer="south"]';
const UNDER = {position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover'};
const PURPLE = '#7b3cf0'; // (the arrows of the flows)

// ---- where the mobile film puts things (the film's px, in the mobile stage `MOBILE.frame`: x 370 to 1230, y 6 to 1106) ----
const MOB = (() => {
  const F = MOBILE.frame, cx = F.x + F.w / 2;
  const tw = F.w * TABLET_PX.w / TABLET_PX.frame.w, tk = tw / TABLET_PX.w, frameH = TABLET_PX.frame.h * tk; // (the tablet's box, so that its frame is as wide as the stage)
  const tablet = {x: F.x - TABLET_PX.frame.x * tk, y: F.y + (F.h - frameH) / 2 - TABLET_PX.frame.y * tk, w: tw};
  const tk2 = 0.8, tw2 = CARD.w * tk2, th2 = CARD.ticket * tk2; // (the ticket under the audit's phone, at the stage's bottom right, under the arrow's lane)
  const sk = 1.1, sw = CARD.w * sk, stab = 38 * sk, sh = CARD.ticket * sk, sgap = 16, sbetween = 30, pitch = stab + sgap + sh + sbetween, sx = cx - sw / 2, sy = F.y + (F.h - (3 * pitch - sbetween)) / 2; // (its three sections one under the other)
  const ck = AUDIT_AT.card.k, cw = CARD.w * ck, ch = CARD.h * ck, cy = F.y + 60, team = Math.round(24 * ck + 38 * ck + 22); // (what the South Building Audit raises, one under the other)
  return {F, cx, tablet, tall: {k: 1.27, x: cx - (DEVICE.w * 1.27) / 2, y: F.y + 24}, top: PHONE_STACK.top, lane: PHONE_STACK.side.right.lanes[0],
    ticket: {x: F.x + F.w - 4 - tw2, y: F.y + F.h - 6 - th2, k: tk2},
    sect: {k: sk, x: sx, tabY: i => sy + i * pitch, cardY: v => sy + stab + sgap + v * pitch, seat: {x: sx - 96, y: sy + stab + sgap + (sh - 84) / 2, s: 84}},
    col: {k: ck, w: cw, h: ch, x: cx - cw / 2, warn: cy, fix: cy + ch + 40 + team, follow: cy + 2 * ch + 40 + team + 96, team}};
})();
const MR = reactiveMobile(); // (Training Innovation's audit in the mobile film: the two lessons under the phone, the arrow out of the Fail)

// ---- a face on a phone, over its island (as the Training films' are): `at` {x, y, k, op}, `s` its size on the picture ----
function Face({who, name, at, s}) {
  return <div className="rc-ae-face" data-cut-part={`Person ${name}`} style={{left: at.x + (DEVICE.w * at.k - s) / 2, top: at.y + ISLAND * at.k - s / 2, width: s, opacity: (at.op ?? 1) < 1 ? (at.op ?? 1).toFixed(3) : undefined}}>
    <Img src={AVATAR[who]} alt="" style={{width: s, height: s}}/>
  </div>;
}
// a mission's panel in a phone's screen, under its status bar (Dynamic Auditing's `Phone`: the product's phone, its person's face on its island)
const IN_HAND = [{label: 'Open - 0'}, {label: 'Claimed - 1', active: true}, {label: 'Closed - 0'}];
function InPhone({at, who, name, title = 'Personal Board', tabs = IN_HAND, children}) {
  return <>
    <Device x={at.x} y={at.y} k={at.k} op={at.op ?? 1} name={`Phone ${name}`}><PhoneShell title={title} tabs={tabs} overlay={children}/></Device>
    <Face who={who} name={name} at={at} s={PHONE_AT.face * at.k / PHONE_AT.k}/>
  </>;
}

// ---- 4 to 8, 13 to 15 · THE NORTH BUILDING AUDIT: Dynamic Auditing's questions in the product's MissionPanel, its proofs as Improved Quality's (a photo asked for, a video asked
// for: recorded, attached), the hazards' Yes that raises the ticket (the trigger, at the right, in the ticket's color) and asks for a recording of the issue. Its header says its
// type (`heading`). `n`: the plan's state; `place`: FULL ----
// A VIDEO PROOF IS A PICTURE, NEVER A <video> (the user, 2026-12-04, two comments on the film: "glitched video, like zoom in and stop video in last frame with a blue play
// button", "weirdly glitches, do not play it, just show a red record button, then it becomes a play button as a video"): its picture, pushed in slowly while it records
// (`push`, 0 to 1, by the clock: where it ends is where it stays), a red record button on it; attached, the button is the product's blue play button (`play`, 0 to 1)
const PLAY = <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7Z" fill="currentColor"/></svg>;
// (THE VIEWFINDER, the user, 2026-12-05, with a picture of it: "when I said record red circle I meant like this, but of course 16:9 not rectangle", "but of course improve it":
// red corner brackets, a red cross in the middle, the red record disc at the bottom in the middle. Improved: the brackets come in a little wide and settle, as a camera
// that focuses; a soft ring beats out of the disc once a second while it records; every red mark has a soft shadow so it reads on a bright picture; attached, the brackets
// and the cross go and THE DISC GLIDES UP TO THE MIDDLE AND BECOMES THE BLUE PLAY BUTTON ("then it becomes a play button as a video"). `rec`: real seconds since it began)
export function Shot({src, push = 0, play = 0, rec = 9, at = '50% 50%'}) { /* (exported, 2026-12-05: Risk Prevention's video statement is recorded in the same viewfinder) */
  const on = Math.min(1, rec / 0.3), ease = 1 - (1 - on) ** 3, beat = rec % 1, mix = (a, b) => a + (b - a) * play;
  return <span className="rc-ae-shot">
    <Img src={src} alt="" style={{transform: `scale(${(1 + 0.16 * push).toFixed(4)})`, transformOrigin: at}}/>
    {play < 0.999 && <span className="rc-ae-vf" style={{opacity: (ease * (1 - play)).toFixed(3), transform: `scale(${(1.12 - 0.12 * ease + 0.05 * play).toFixed(4)})`}}><i/><i/><i/><i/><b/></span>}
    <span className="rc-ae-shotbtn" style={{top: `${mix(VF.discY, 50).toFixed(2)}%`, opacity: Math.max(ease, play).toFixed(3), transform: `translate(-50%, -50%) scale(${mix(VF.disc / VF.play, 1).toFixed(4)})`}}>
      {play < 0.5 && <i className="is-beat" style={{opacity: (0.5 * (1 - beat) * ease * (1 - 2 * play)).toFixed(3), transform: `scale(${(1 + 0.9 * beat).toFixed(3)})`}}/>}
      <i className="is-rec" style={{opacity: (1 - play).toFixed(3)}}/>
      {play > 0.001 && <i className="is-play" style={{opacity: play.toFixed(3)}}>{PLAY}</i>}
    </span>
  </span>;
}
const VF = {disc: 34, play: 50, discY: 80}; // (the record disc's size and the play button's, px; how far down the picture the disc's middle is, %)
function NorthAudit({n, place}) {
  const F = NORTH.film, I = NORTH.issue;
  // (`bare`: the audit opened again shows a proof already attached as its blue file line only: the user, the same day, "do not show this image, just the blue title is enough")
  const videoOf = (state, m, shot, at, bare = false) => (state === 'ask' ? {kind: 'video', state: 'ask'} : state === 'rec' || state === 'done'
    ? {kind: 'video', state, poster: m.poster, file: m.file, bare: bare && state === 'done', node: <Shot src={m.poster} at={at} {...shot}/>} : null);
  const items = [
    ...NORTH.questions.map((q, i) => ({id: String(i), type: 'yesno', q, answer: n.steps > i ? 'yes' : null})),
    {id: 'shot', type: 'photo', q: NORTH.shot.q, state: n.shot, poster: NORTH.shot.src, file: NORTH.shot.file, bare: n.bare && n.shot === 'done'},
    {id: 'film', type: 'video', q: F.q, proof: videoOf(n.film, F, n.filmShot, '44% 40%', n.bare)},
    {id: 'hazard', type: 'yesno', q: NORTH.hazard, answer: n.hazard ? 'yes' : null, trigger: 'yes', flip: true, proof: videoOf(n.issue, I, n.issueShot, '50% 50%')},
  ];
  const done = n.steps + (n.shot === 'done') + (n.film === 'done') + (n.issue === 'done' ? 1 : 0);
  return <MissionPanel heading="Audit" kind="Audit" points={25} title={NORTH.title} location={NORTH.location} who={NORTH.who} date={NORTH.date} timer={n.timer} brief={{instructions: NORTH.brief}}
    groupTitle={{name: 'Checkpoints', count: `${done}/6`}} items={items} scrollMix={n.scroll} expand={1} {...place}/>;
}
// ---- 7, 8 · THE GEOFENCE (no old film has it: built from the mission's own look, nothing else): a badge at the right end of the mission's header (an opened mission has no card
// at its top: Training Innovation's rule), "Checking location" turning green, "On site"; a location stamp on each proof (the place and the time it was taken), on the picture's
// bottom left, seen only while that proof is in the mission's window. Measured each frame on the mission (it scrolls), drawn at its size, `GEO_K` times bigger (they were too
// small to read on the frames). Its parts are named for the plan's outlines: geo, stamp-<id> ----
const PIN = 'M12 21s-6.5-6.2-6.5-11.2a6.5 6.5 0 0 1 13 0C18.5 14.8 12 21 12 21zM12 12.3a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5';
const Pin = () => <svg viewBox="0 0 24 24" aria-hidden="true"><path d={PIN} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>;
const Tick = () => <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/></svg>;
const GEO_K = 1.25, STAMP_OF = {shot: 'photo-proof-shot', film: 'video-proof-film'};
function GeoTags({n}) {
  const me = useRef(null);
  useLayoutEffect(() => {
    const root = me.current, stage = root?.closest('.rc-stage'), layer = root?.closest(IN_NORTH);
    if (!root || !stage || !layer) return;
    const S = stage.getBoundingClientRect(), K = S.width / CUT_W || 1, box = el => { const r = el.getBoundingClientRect(); return {x: (r.left - S.left) / K, y: (r.top - S.top) / K, w: r.width / K, h: r.height / K}; };
    const head = layer.querySelector('.iq2-m-head'), win = layer.querySelector('.iq2-m-window');
    if (!head || !win) return;
    const H = box(head), kk = (H.w / (head.offsetWidth || 360)) * GEO_K, W = box(win), lo = W.y, hi = W.y + W.h;
    const geo = root.querySelector('[data-iq-target="geo"]');
    if (geo) Object.assign(geo.style, {left: `${(H.x + H.w - 10 * kk - geo.offsetWidth * kk).toFixed(2)}px`, top: `${(H.y + H.h / 2 - (geo.offsetHeight * kk) / 2).toFixed(2)}px`, transform: `scale(${kk.toFixed(4)})`});
    root.querySelectorAll('[data-stamp]').forEach(el => {
      const proof = layer.querySelector(`[data-iq-target="${el.dataset.stamp}"] .iq2-m-frame`);
      if (!proof) { el.style.visibility = 'hidden'; return; }
      const P = box(proof), x = P.x + 7 * kk, y = P.y + P.h - 7 * kk - el.offsetHeight * kk;
      el.style.visibility = y > lo && y + el.offsetHeight * kk < hi ? '' : 'hidden';
      Object.assign(el.style, {left: `${x.toFixed(2)}px`, top: `${y.toFixed(2)}px`, transform: `scale(${kk.toFixed(4)})`});
    });
  });
  const ok = n.geo.ok, pop = n.geo.pop;
  return <div ref={me} className="rc-ae-geofence">
    {pop > 0.001 && <span className={`rc-ae-geo${ok > 0.5 ? ' is-ok' : ''}`} data-iq-target="geo" data-cut-part="Geofence" style={{opacity: clamp(pop / 0.6).toFixed(3)}}>
      <Pin/><em>{ok > 0.5 ? <><Tick/>On site</> : 'Locating…'}</em>
    </span>}
    {n.stamps.map(s => (s.pop > 0.001 ? <span key={s.id} className="rc-ae-stamp" data-iq-target={`stamp-${s.id}`} data-stamp={STAMP_OF[s.id]} data-cut-part="Location stamp" style={{opacity: clamp(s.pop / 0.6).toFixed(3)}}>
      <Pin/>{NORTH.place} · {NORTH.stamps[s.id]}
    </span> : null))}
  </div>;
}
function North({n, at, op = 1, move}) {
  return <Layer id="north" op={n.op * op} move={move}>
    <Swap at={at} board={n.board} open={n.open} expand={n.expand} name="North Building Audit" card={<BoardCard c={n.card}/>} cardId={n.card.id} anchor plain>
      <div className="rc-sp-inphone"><NorthAudit n={n} place={FULL}/></div>
    </Swap>
    <GeoTags n={n}/>
  </Layer>;
}

// ---- 15 to 17 · THE TICKET'S TREE (Requesting Maintenance's ticket, Dynamic Auditing's tree): the ticket at the mission's right, LEVEL WITH THE HAZARD'S YES as the picture measures
// it, a straight purple arrow out of the mission's edge to it, the manager's section over it (Workflow Automation's `Manager`); the camera's pan; then the ticket board's three sections,
// the ticket under the one it is in, its responder's avatar taking it (sectionCore `boardLayout`, SectionParts `Tab`, `Rider`). The mobile film: the ticket under the phone, the arrow
// out of the Yes and down beside it (`AnswerArrow`), the sections one under the other ----
function Chain({c, mobile}) {
  const me = useRef(null), [yes, setYes] = useState(TICKET.yes);
  useLayoutEffect(() => {
    const stage = me.current?.closest('.rc-stage'), el = stage?.querySelector(`${IN_NORTH} [data-iq-target="yes-hazard"]`);
    if (mobile || !stage || !el) return;
    const S = stage.getBoundingClientRect(), K = S.width / CUT_W || 1, r = el.getBoundingClientRect(), y = Math.round(((r.top + r.bottom) / 2 - S.top) / K);
    if (r.height > 0 && y !== yes) setYes(y);
  });
  const free = mobile ? MOB.ticket : {x: TICKET.x - c.pan, y: clamp(yes - TICKET_H / 2, 150, AUDIT_AT.bottom - TICKET_H), k: TICKET.k};
  const L = mobile ? MOB.sect : null, s = c.sect, col = c.glide.claim + c.glide.close;
  const at = mobile
    ? {x: mix(free.x, L.x, s), y: mix(free.y, L.cardY(col), s), k: mix(free.k, L.k, s)}
    : {x: mix(free.x, SECT.colX(0) + SECT.pitch * col, s), y: mix(free.y, SECT.cardY, s), k: mix(free.k, SECT.k, s)};
  const T = c.ticket, mission = {kind: 'Ticket', title: ALERT.ticket, response: ALERT.problem, location: `${ALERT.area} - ${ALERT.ticketBoard}`, date: '09-23-26', time: '08:09 AM',
    pill: T.pill, tone: T.tone, who: T.who, avatar: T.who ? AVATAR.dan : null, exec: T.exec};
  const arrow = {from: [PHONE_AT.x + DEVICE.w * PHONE_AT.k + TICKET.pad - c.pan, yes], to: [free.x - TICKET.pad, yes], op: c.arrow};
  return <div ref={me} className="rc-ae-sub">
    {!mobile && c.manager.op > 0.001 && <Manager at={free} n={c.manager.n} op={c.manager.op} board={ALERT.ticketBoard}/>}
    {c.arrow > 0.001 && (mobile
      ? <AnswerArrow answer={`${IN_NORTH} [data-iq-target="yes-hazard"]`} within={`${IN_NORTH} .iq2-m-window`} lane={MOB.lane} to={[MOB.lane, MOB.ticket.y - PHONE_STACK.land]} p={c.arrow}/>
      : <Arrow a={arrow}/>)}
    {c.sections.op > 0.001 && <div className="rc-ae-sub" data-cut-group="Sections" style={{opacity: c.sections.op < 1 ? c.sections.op : undefined}}>
      {c.sections.list.map((x, i) => <Tab key={x.status} x={mobile ? L.x : x.x} y={mobile ? L.tabY(i) : SECT.tabY} k={mobile ? L.k : SECT.k} label={`${x.status} - ${x.n}`} name={`Column ${x.status}`}/>)}
    </div>}
    {/* (the card's own avatar only keeps the place: the avatar that took it sits there, `is-bare`) */}
    <div className="rc-sp-layer is-bare"><Card c={{id: 'alert', ...at, pop: T.pop, moving: c.glide.moving, mission}} name="Alert ticket"/></div>
    <Rider face={c.face} seat={mobile ? L.seat : SEAT} src={AVATAR.dan} on={'[data-rc-layer="chain"] [data-sec-chip="alert"] .chip'}/>
  </div>;
}

// ---- 9 to 11 · Live Oversight's Usage Report, edge to edge over the band (the mobile film: on a monitor in the stage, the page as it is: what the cursor presses and what is
// outlined are in it) ----
function MobileDesk({children}) {
  const F = MOBILE.frame, bezel = 14, screenW = F.w - 2 * bezel, k = screenW / BOARD.w, h = Math.round(BOARD.h * k);
  return <div className="mcb rc-ae-desk"><div className="mcb-desk" data-cut-part="Desktop" style={{left: F.x, top: F.y + (F.h - h) / 2 - 40, width: F.w}}>
    <div className="mcb-screen" style={{width: screenW, height: h, borderWidth: bezel}}><div className="mcb-page" style={{transform: `scale(${k.toFixed(5)})`}}>{children}</div></div>
    <i className="mcb-stand" aria-hidden="true"/>
  </div></div>;
}
// THE REPORT'S ROWS, GROUPED BY MISSION AS THE PRODUCT SHOWS THEM (the user's picture of the product, 2026-12-04; the plan's `REPORT`): the mission; under it each time it
// was performed, a row with who and when (a blue square to open it: filled and open on the first, the product's orange row; white and closed on the others); under the open
// one its STATEMENTS, the product's table of the mission's checkpoints (a rounded dark line round it, its header in small capitals, a line between two columns; measured on
// the picture, at this page's size); under each row its pictures, which Gallery View opens (the page's own `Media`). The first row with all that is under it says its name
// (`run-0`: one outline round the whole of it); a statement says its own (`stmt-0`: what the cursor is on; `stmt-row-0`: what is lit under it)
const RUNS = reportTree('Checkpoint').find(n => n.label === DETAIL.checkpoints[0])?.children ?? [];
// (the week picked in the calendar is the one before: its rows are that week's, each date seven days earlier)
const weekOf = (date, week) => (week ? date.replace(/^(\d\d)\/(\d\d)/, (m, mo, d) => `${mo}/${String(Number(d) - 7).padStart(2, '0')}`) : date);
function Statements({run, week}) {
  return <div className="rc-ae-stmts" data-cut-part="Statements"><div className="rc-ae-stmt-table">
    <div className="rc-ae-stmt-row is-head">{REPORT.columns.map(h => <span key={h}>{h}</span>)}</div>
    {DETAIL.checkpoints.map((q, i) => <div key={q} className="rc-ae-stmt-row" data-iq-target={`stmt-row-${i}`}>
      <span><b data-iq-target={`stmt-${i}`}>{i + 1}. {q}</b></span><span>-</span><span>{run.response}</span><span><i>Yes or No</i></span><span>{weekOf(run.date, week)}</span><span>-</span><span>-</span>
    </div>)}
  </div></div>;
}
function ReportRuns({rows, week = 0}) {
  return <>
    <div className="iq-ur-row iq-ur-mission"><span style={{paddingLeft: 14}}><UrToggle/><em>1.</em><b>{REPORT.mission}</b><small>{RUNS.length}</small></span><span>{REPORT.type}</span><span/><span/><span/><span/><span/></div>
    {RUNS.map((r, i) => <div key={r.date} className={`rc-ae-run${i ? '' : ' is-open'}`} data-iq-target={`run-${i}`}>
      <div className="iq-ur-row iq-ur-person"><span style={{paddingLeft: 46}}><i className="iq-ur-branch"/><UrToggle closed={i > 0}/><em>{i + 1}.</em><b>{r.person}</b></span><span/>
        <span className="iq-ur-chips">{r.positions.map(p => (p.startsWith('+') ? <small key={p}>({p})</small> : <i key={p}>{p}</i>))}</span><span/><span>{r.response}</span><span className="iq-ur-proof"><UrIcon name="image"/>1</span><span><time>{weekOf(r.date, week)}</time></span></div>
      {i === 0 && <Statements run={r} week={week}/>}
      <UrMedia row={{...r, indent: 76}} rows={rows}/>
    </div>)}
  </>;
}
// THE DATES' CALENDAR (the user's two pictures of the product's, 2026-12-04: "show the date open up, I attached the date ui"; the plan's `CALENDAR`): a white card under the
// dates, its right edge on theirs; the month in capitals with its small arrow, the two arrows; Mo to Su; the days, the first and the last of the range on the product's blue
// in white, the days between on its pale blue; Apply (blue) and Close. Every size is the picture's, at this page's size (the picture's dates are 251 px wide, this page's
// 218: 0.87). `p`: {open, from, to, pressed}. Its days and Apply say their names (`day-<n>`, `range-apply`: what the cursor presses)
function Calendar({p}) {
  const {lead, days, month} = CALENDAR, cells = [...Array(lead).fill(null), ...Array.from({length: days}, (_, i) => i + 1)];
  const cls = d => (d === p.from || d === p.to ? ' is-end' : p.to != null && d > p.from && d < p.to ? ' is-in' : '');
  return <span className="rc-ae-cal" data-cut-part="Calendar" style={{opacity: p.open.toFixed(3), transform: `translateY(${((1 - p.open) * -6).toFixed(2)}px) scale(${(0.97 + 0.03 * p.open).toFixed(4)})`}}>
    <span className="rc-ae-cal-head"><b>{month}<svg viewBox="0 0 10 6" aria-hidden="true"><path d="M0 0h10L5 6z" fill="currentColor"/></svg></b>
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 5-7 7 7 7" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"/></svg>
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 5 7 7-7 7" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"/></svg></span>
    <span className="rc-ae-cal-grid is-names">{['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'].map(d => <i key={d}>{d}</i>)}</span>
    <span className="rc-ae-cal-grid">{cells.map((d, i) => (d ? <i key={i} className={`rc-ae-cal-day${cls(d)}`} data-iq-target={`day-${d}`}>{d}</i> : <i key={i}/>))}</span>
    <span className="rc-ae-cal-foot"><em className={`is-apply${p.pressed === 'apply' ? ' is-pressed' : ''}`} data-iq-target="range-apply">Apply</em><em>Close</em></span>
  </span>;
}
// WHAT THE CURSOR IS ON, lit as a thing hovered is (the plan's `lit`: [[name, 0 to 1]]): a line of the Group by menu, a statement's row. Every frame sets or clears all of
// it: nothing is left from another moment
function Lit({lit}) {
  const me = useRef(null);
  useLayoutEffect(() => {
    const root = me.current?.parentElement;
    if (!root) return;
    for (const [name, v] of lit ?? []) for (const el of root.querySelectorAll(`[data-iq-target="${name}"]`)) {
      if (v > 0.001) { el.setAttribute('data-ae-lit', ''); el.style.setProperty('--ae-lit', v.toFixed(3)); } else { el.removeAttribute('data-ae-lit'); el.style.removeProperty('--ae-lit'); }
    }
  });
  return <i ref={me} hidden/>;
}
function Web({w, mobile}) {
  const page = <div className="iq2-report rc-lo-board" data-cut-part="Web report" style={{left: 0, top: 0, width: BOARD.w, height: BOARD.h}}>
    <div className="iq2-report-page rc-lo-page" style={{height: BOARD.h}}><div className="iq-ol-page rc-ae-usage">
      <UsageReport web={{gallery: w.gallery, scroll: w.scroll}} range={w.range} groupBy={w.groupBy} menu={w.menu} options={REPORT.groups} dip={0} picker={w.picker.open > 0.001 ? <Calendar p={w.picker}/> : null}><ReportRuns rows={w.rows} week={w.week}/></UsageReport>
      <Lit lit={w.lit}/>
    </div></div>
  </div>;
  return mobile ? <MobileDesk>{page}</MobileDesk> : page;
}

// ---- 18 · the Unit Ticket Board's History: the Overview's board with this film's rows (MonitoringStage `OverviewBoard`), the building the cursor opens unfolding (BoardParts
// `RowsFold`), its list where the plan has it (`ListScroll`); its columns are outlined whole by `BoardMarks` (over the art). The mobile film: the board draws its own smaller card ----
function History({h}) {
  const rows = useMemo(() => historyRows(h.opened), [h.opened]);
  return <div className="iq2-report rc-lo-board" data-cut-part="Board" style={{left: 0, top: 0, width: BOARD.w, height: BOARD.h}}>
    <div className="iq2-report-page rc-lo-page" style={{height: BOARD.h}}>
      <div className="iq-ol-page"><OverviewBoard board="Unit Ticket Board" view="History" groupBy="Unit" tools="history" columns={HISTORY_COLUMNS} rows={rows} range={HISTORY_RANGE}/></div>
      <RowsFold open={h.fold.open} rows={h.fold.rows}/>
      <ListScroll scroll={h.scroll}/>
    </div>
  </div>;
}

// ---- 19 · the team's tablet (the board scene 3 showed: the four audits in Open, the safety walk claimed, two audits closed; its timers running), its menu popping from its
// corner, the Knowledge Base over its board with Workflow Automation's item, the fire extinguisher (its list says "Company Information", as Training Innovation's: the user,
// 2026-12-03, of "Company Culture": "change company culture to a better mission that show company information") ----
const KB_LIST = {...KB_ITEM, items: KB_ITEM.items.map(x => (x[0] === 'Company Culture' ? ['Company Information', ...x.slice(1)] : x))};
const KB_BOARD = [
  ...['North', 'South', 'East', 'West'].map((d, i) => mission(`audit-${d.toLowerCase()}`, `${d} Building Audit`, 'Audit', 'open', {points: 25, ageSeconds: 5400 + (4 - i) * 2, openOrder: i, time: '08:00 AM', date: '09-23-26'})),
  mission('walk', 'Weekly Safety Walk', 'Checklist', 'claimed', {points: 15, performer: 'Carla M', performerAvatar: AVATAR.carla, executionSeconds: 5920, ageSeconds: 6710, time: '07:30 AM', date: '09-23-26'}),
  mission('parking', 'Parking Lot Audit', 'Audit', 'closed', {points: 25, performer: 'Leo T', performerAvatar: AVATAR.leo, executionSeconds: 1400, ageSeconds: 2650, time: '06:45 AM', date: '09-23-26'}),
  mission('dock', 'Loading Dock Audit', 'Audit', 'closed', {points: 25, performer: 'Dan K', performerAvatar: AVATAR.dan, executionSeconds: 1810, ageSeconds: 3100, time: '06:45 AM', date: '09-23-26'}),
];
function KbTablet({k, tab}) {
  const missions = useMemo(() => running(KB_BOARD), []);
  const overlay = k.kb ? <div className="rc-iq-kb" style={{'--rc-shade': k.kb.reveal.toFixed(3)}}><KnowledgeBase frame={{kb: k.kb}} playing speed={1} Video={CutVideo} item={KB_LIST}/></div> : null;
  return <MotionTablet tab={tab} title={BOARD_TITLE} to={missions} elapsed={k.elapsed} menuOpen={k.menu} overlay={overlay} className="rc-sp-tablet" vars={{'--rc-menu': k.menuPop.toFixed(3)}}/>;
}

// ---- 20 to 22 · the East Building Audit: first its card on his board, then, opened outside his phone (Training Innovation's `Swap`), Learning Efficiency's work mission with this
// audit's words, its page scrolled by the clock (`PanelScroll`), its step 4's training opening IN PLACE; ES turns it Spanish: a Spanish copy fading in over it, in a layer of its own
// (`east-es`) so that what is outlined in Spanish is found there (Workflow Automation's `Work`, the same state) ----
const QUIZ_SHUT = {open: 0, answers: [null, null, null], ready: false, pressed: false, choosing: -1, note: '', passed: false, noteOpen: 0};
function East({w, at}) {
  const state = {view: 'work', expand: 1, scrollTo: 'top', side: 0, place: FULL, timer: w.timer, pressed: w.pressed, tileMeta: TILE_META, copy: EAST_COPY, translating: w.translating, video: w.video, quiz: QUIZ_SHUT, fold: w.fold}; // (`fold`: its three steps done fold away as the training opens, so the page keeps its size and nothing scrolls: Training Innovation's checklist)
  const video = () => (w.video.open > 0.001 ? <CutVideo src={LIFT.src} time={w.video.clip} playing={w.video.playing}/> : null);
  return <Swap at={at} board={w.board} open={w.open} expand={w.expand} name="East Building Audit" card={<BoardCard c={w.card}/>} cardId={w.card.id} anchor plain>
    <div className="rc-sp-inphone">
      <LearningStage state={{...state, videoNode: video()}}/>
      <PanelScroll scroll={w.scroll}/>
    </div>
    {w.es > 0.001 && <div className="rc-sp-inphone" style={{opacity: w.es.toFixed(3)}}><Layer id="east-es">
      <LearningStage state={{...state, lang: 'es', videoNode: video()}}/>
      <PanelScroll scroll={w.scroll}/>
    </Layer></div>}
  </Swap>;
}

// ---- 23 to 28 · THE SOUTH BUILDING AUDIT'S TREE (Reactive Training's audit as Training Innovation's `Audit` has it since the CEO's review of 2026-12-03; Dynamic Auditing's
// camera down the same tree): the audit open, its header saying its type, its fire exits' Fail MEASURED on the picture; its photograph comes in under the Fail ONCE IT IS PRESSED
// (`s.photo`); ONE lesson level with the Fail, a straight purple arrow into it, and everyone who gets it UNDER it, a face and a name each, a small line down to them (`Team`);
// then, the camera going down and on, the written warning the same way (one card, the same people under it), the corrective mission under its team's name and Open tab, the
// follow-up audit under it with an arrow down (`Line`). ONE layer the camera moves (`cam`); the measure of the Fail has the camera's move taken off, so the tree is where the
// plan has it whatever the second. The mobile film: the phone at the top, the ONE lesson under it with its people beside it (Training Innovation's mobile places,
// `reactiveMobile`), then what the audit raises one under the other ----
const missionOf = (m, extra = {}) => ({kind: m.kind, title: m.title, points: m.points, date: '09-23-26', time: '09:05 AM', exec: null, tone: 'green', who: null, ...extra});
function TeamSection({at, n, op = 1}) { // (a team's board over its card: its name and its Open tab, as Workflow Automation's manager's section is, the name white: a team's)
  const h = 38 * at.k, y = at.y - 22 - h;
  return <div style={{opacity: op < 1 ? op : undefined}}>
    <Name x={at.x + 4 * at.k} y={y - 24 * at.k} text={FIX.team} part="Team name"/>
    <Tab x={at.x} y={y} k={at.k} label={`Open - ${n}`} name="Column Open"/>
  </div>;
}
// everyone who gets a card, UNDER it (`x`: the card's left, `y`: its bottom): a small line down from the card's middle to a bar over them, a face and a name each, side by
// side, each popping at its turn (`people`: the ones that are in, `stem`: the line's opacity)
function Team({x, y, people, stem}) {
  const A = AUDIT_AT, T = TEAM_AT, N = SOUTH_TEAM.length, x0 = x + (A.card.w - N * T.slot) / 2, fx = i => x0 + i * T.slot + (T.slot - A.face) / 2, mid = i => (fx(i) + A.face / 2).toFixed(1), fy = y + T.stem, barY = (fy - 13).toFixed(1);
  return <>
    {stem > 0.001 && <svg className="rc-wm-stem" viewBox={`0 0 ${CUT_W} 900`} width={CUT_W} height={900} fill="none" stroke={PURPLE} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{opacity: stem.toFixed(3)}}>
      <path d={`M${(x + A.card.w / 2).toFixed(1)} ${(y + 6).toFixed(1)}V${barY}M${mid(0)} ${barY}H${mid(N - 1)}${Array.from({length: N}, (_, i) => `M${mid(i)} ${barY}v7`).join('')}`}/>
    </svg>}
    {people.map(who => <Person key={who.key} who={who} x={fx(SOUTH_TEAM.findIndex(p => p.key === who.key))} y={fy} s={A.face} pop={who.pop}/>)}
  </>;
}
function South({s, mobile}) {
  const me = useRef(null), camUsed = useRef(0), [failY, setFailY] = useState(TREE.failY);
  const A = AUDIT_AT, h = TREE.h, c1 = clamp(failY - h / 2, A.top, A.bottom - TREE.span), R = TREE.rows(c1);
  const cam1 = R.warn - 110, cam2 = R.fix - TREE.team - 50, camY = mix(0, cam1, s.cam.down) + (cam2 - cam1) * s.cam.down2, camX = s.cam.x;
  useLayoutEffect(() => {
    const root = me.current, stage = root?.closest('.rc-stage'), el = root?.querySelector('[data-iq-target="hinges-fail"]');
    if (mobile || !stage || !el) return;
    const S = stage.getBoundingClientRect(), K = S.width / CUT_W || 1, r = el.getBoundingClientRect();
    if (!(r.height > 0)) return;
    const y = Math.round(((r.top + r.bottom) / 2 - S.top) / K + camUsed.current); // (in the tree's own space: the camera's move taken off)
    if (y !== failY) setFailY(y);
  });
  camUsed.current = mobile ? 0 : camY;
  const panel = <div className="rc-sp-inphone">
    <SouthPanel s={{...REACTIVE_BASE, failed: s.failed, triggered: [], expand: 1, scrollTo: 'top', run: s.run, place: FULL, who: 'Ben R', copy: SOUTH_COPY, heading: 'Audit', photo: s.photo}}/>
    <PanelScroll scroll={s.scroll}/>
  </div>;
  const swap = at => <Swap at={at} board={s.board} open={s.open} expand={s.expand} name="South Building Audit" card={<BoardCard c={s.card}/>} cardId={s.card.id} anchor plain>{panel}</Swap>;
  const L = s.lesson, lessonM = L && missionOf(LESSON, {pill: L.pill});
  const warnM = s.warn && missionOf(WARNING, {pill: s.warn.pill});
  const fixM = s.fix && missionOf(FIX, {pill: s.fix.pill, tone: s.fix.closed ? 'gray' : 'green', who: s.fix.closed ? FIX.doer : null, avatar: s.fix.closed ? AVATAR.dan : null, exec: s.fix.exec});
  const followM = s.follow && missionOf(FOLLOW, {pill: s.follow.pill, date: s.follow.date, time: FOLLOW.time});
  const lessonsOp = 1 - s.cam.down, warnOp = 1 - s.cam.down2;
  if (mobile) {
    // (the mobile film: the ONE lesson at the row's first place, under the lane its arrow comes down; everyone who gets it in the other place, two by two: Training Innovation's)
    const C = MOB.col, Y = MR.cards, pair = MR.pair, phoneOp = s.phone, G = {x: pair.x(1) + 8, w: pair.w / 2, y: Y + (pair.h - 2 * 58) / 2 + 4, h: 58};
    return <div ref={me} className="rc-ae-sub">
      {phoneOp > 0.001 && <div className="rc-ae-sub" style={{opacity: phoneOp < 1 ? phoneOp : undefined}}>{swap(MOB.top)}</div>}
      {L && lessonsOp > 0.001 && <div className="rc-ae-sub" style={{opacity: lessonsOp < 1 ? lessonsOp : undefined}}>
        <AnswerArrow answer={`${IN_SOUTH} [data-iq-target="hinges-fail"]`} within={`${IN_SOUTH} .iq2-m-window`} lane={MR.lane} to={pair.to(0)} p={L.arrow}/>
        <Card c={{id: L.id, x: pair.x(0), y: Y, k: pair.k, pop: L.pop, mission: lessonM}} name={`Lesson ${LESSON.title}`}/>
        {s.people.map((who, i) => <Person key={who.key} who={who} x={G.x + (i % 2) * G.w} y={G.y + Math.floor(i / 2) * G.h} s={MR.face.s + 6} pop={who.pop} over/>)}
      </div>}
      {s.boxed && <i className="rc-wm-box" data-iq-target="south-lessons" style={{left: pair.box.x, top: pair.box.y, width: pair.box.w, height: pair.box.h}}/>}
      {warnM && warnOp > 0.001 && <div className="rc-ae-sub" style={{opacity: warnOp < 1 ? warnOp : undefined}}>
        <Card c={{id: 'warn', x: C.x, y: C.warn, k: C.k, pop: s.warn.pop, mission: warnM}} name="Written warning"/>
        {s.warn.people.map(who => <Person key={who.key} who={who} x={C.x + SOUTH_TEAM.findIndex(p => p.key === who.key) * 120} y={C.warn - MR.face.up} s={MR.face.s} pop={who.pop} over/>)}
      </div>}
      {fixM && <><TeamSection at={{x: C.x, y: C.fix, k: C.k}} n={s.fix.closed ? 0 : 1} op={s.fix.team}/><Card c={{id: 'fix', x: C.x, y: C.fix, k: C.k, pop: s.fix.pop, mission: fixM}} name={`Mission ${FIX.title}`}/></>}
      {followM && <>
        <ArrowDown a={{from: [C.x + C.w / 2, C.fix + C.h + 12], to: [C.x + C.w / 2, C.follow - 12], op: s.follow.arrow}} s={1.2}/>
        <div className="rc-ae-follow" style={{'--rc-ae-bump': s.follow.bump.toFixed(4)}}><Card c={{id: 'follow', x: C.x, y: C.follow, k: C.k, pop: s.follow.pop, mission: followM}} name="Follow-up audit"/></div>
      </>}
    </div>;
  }
  // the lines out of the Fail: from the mission's edge, level with it, straight to the lesson; the ones the camera goes down to come down a bus (Training Innovation's `Elbow`)
  const from = A.right - DEVICE.bezel * A.k + A.pad, to = TREE.x - 8, bus = (from + to) / 2, lineY = clamp(failY, c1 + 12, c1 + h - 12), mid = y => y + h / 2;
  return <div ref={me} className="rc-ae-sub">
    <div className="rc-ae-cam" style={{transform: camX || camY ? `translate(${(-camX).toFixed(2)}px, ${(-camY).toFixed(2)}px)` : undefined}}>
      {s.phone > 0.001 && <div className="rc-ae-sub" style={{opacity: s.phone < 1 ? s.phone : undefined}}>{swap({x: A.x, y: A.y, k: A.k, op: 1})}</div>}
      {L && L.arrow > 0.001 && <div className="rc-ae-sub" style={{opacity: lessonsOp < 1 ? lessonsOp : undefined}}><Elbow from={[from, lineY]} bus={bus} to={[to, lineY]} p={L.arrow}/></div>}
      {s.warn && s.warn.arrow > 0.001 && <div className="rc-ae-sub" style={{opacity: warnOp < 1 ? warnOp : undefined}}><Elbow from={[from, lineY]} bus={bus} to={[to, mid(R.warn)]} p={s.warn.arrow}/></div>}
      {s.fix && s.fix.arrow > 0.001 && <Elbow from={[from, lineY]} bus={bus} to={[to, mid(R.fix)]} p={s.fix.arrow}/>}
      {L && lessonsOp > 0.001 && <div className="rc-ae-sub" style={{opacity: lessonsOp < 1 ? lessonsOp : undefined}}>
        <Card c={{id: L.id, x: TREE.x, y: R.lesson, k: TREE.k, pop: L.pop, mission: lessonM}} name={`Lesson ${LESSON.title}`}/>
        <Team x={TREE.x} y={R.lesson + h} people={s.people} stem={s.stem}/>
      </div>}
      {s.boxed && <i className="rc-wm-box" data-iq-target="south-lessons" style={{left: TREE.x - 4, top: R.lesson, width: A.card.w + 8, height: TREE.span}}/>}
      {warnM && warnOp > 0.001 && <div className="rc-ae-sub" style={{opacity: warnOp < 1 ? warnOp : undefined}}>
        <Card c={{id: 'warn', x: TREE.x, y: R.warn, k: TREE.k, pop: s.warn.pop, mission: warnM}} name="Written warning"/>
        <Team x={TREE.x} y={R.warn + h} people={s.warn.people} stem={s.warn.stem}/>
      </div>}
      {fixM && <>
        <TeamSection at={{x: TREE.x, y: R.fix, k: TREE.k}} n={s.fix.closed ? 0 : 1} op={s.fix.team}/>
        <Card c={{id: 'fix', x: TREE.x, y: R.fix, k: TREE.k, pop: s.fix.pop, mission: fixM}} name={`Mission ${FIX.title}`}/>
      </>}
      {followM && <>
        <Line pts={[[TREE.x + A.card.w / 2, R.fix + h + 12], [TREE.x + A.card.w / 2, R.follow - 12]]} p={s.follow.arrow}/>
        <div className="rc-ae-follow" style={{'--rc-ae-bump': s.follow.bump.toFixed(4)}}><Card c={{id: 'follow', x: TREE.x, y: R.follow, k: TREE.k, pop: s.follow.pop, mission: followM}} name="Follow-up audit"/></div>
      </>}
    </div>
  </div>;
}

export default function AuditingWebCut({words = null, hide = null, layout = null, captions = false}) {
  const frame = useCurrentFrame(), config = useVideoConfig(), {fps} = config, stage = useRef(null), mobile = isMobile(config); // (a portrait picture: the mobile film, lib/remotion/mobileCore.mjs)
  const cut = useMemo(() => makeAuditingWebCut(words ?? undefined, {layout}), [words, layout]), t = cut.planAt ? cut.planAt(frame / fps) : frame / fps;
  const s = cut.stateAt(t), B = cut.B, n = s.north;
  // Ben R's phone: big at the left of its words (the mobile film: as tall as the stage); once the ticket comes, the mobile film's goes to the top, smaller, to make room under it
  const shrink = prog(t, B.alert - 0.4, M), tallAt = mobile ? {...MOB.tall} : {x: PHONE_AT.x, y: PHONE_AT.y, k: PHONE_AT.k};
  const northAt = n && (mobile ? {x: mix(MOB.tall.x, MOB.top.x, shrink), y: mix(MOB.tall.y, MOB.top.y, shrink), k: mix(MOB.tall.k, MOB.top.k, shrink), op: 1} : {x: n.x, y: PHONE_AT.y, k: PHONE_AT.k, op: 1});
  // THE MOTION LOOK (the layout 'narrator-motion'; not the mobile film): its drawn scenes (`mo.scenes`), each layer's way in and out (`move`), what has to be gone before the
  // camera is put somewhere else (`fade`). The frame has no band there, so the board the film's own camera has gone in on is cut where the band's edge is in every other
  // telling (`rc-ae-cut`, AuditingWebCut.css)
  const mo = mobile ? null : cut.look?.motion, move = id => layerMotion(mo, id, t), fade = id => (mo?.fades?.[id] ? mo.fades[id](t) : 1);
  return <CutFrame cut={cut} t={t} hide={hide} stage={stage} captions={captions} over={<>
    {s.history ? <BoardMarks cut={cut} t={t} stage={stage} layer="history"/> : null}
    {s.tags.length ? <Tags tags={s.tags} stage={stage} mobile={mobile}/> : null}
  </>}>
    {mobile && <MobileBox/>}
    {/* the motion look · the audits that time leaves behind, round the opening title; then the audits done on time (line 2), the camera going into its disc */}
    {mo?.scenes && <Layer id="missed"><MotionMissed sc={mo.scenes.missed} t={t}/></Layer>}
    {mo?.scenes && <Layer id="ontime"><MotionOnTime sc={mo.scenes.onTime} t={t}/></Layer>}
    {/* 3 · THE TEAM'S BOARD AS INCREASED EFFICIENCY SHOWS IT (Workflow Automation's way): its own tablet and missions, the four audits alone first, landing on it, the camera closer
        on Open, their timers popping (lib/remotion/auditingWebCut.mjs `ie`) */}
    {s.ie && (() => { const ctx = cut.ie.frameCtx(t, mobile ? MOB.tablet : null); return <Layer id="ieboard" group="Team board" className={mo ? 'rc-ae-cut' : ''}><div className="rc-redo" style={{'--rc-exec-strip': EXEC_STRIP}}>
      <IeTablet cut={cut.ie} t={t} ctx={ctx}/>
      <div className="rc-cards">{cut.ie.ids.map(id => <IeCard key={id} cut={cut.ie} id={id} t={t} ctx={ctx}/>)}</div>
    </div></Layer>; })()}
    {/* 4 to 8, 13 to 15 · the North Building Audit: its card, opened outside his phone, guided, its proofs, its geofence, opened again, its issue */}
    {n && <North n={n} at={northAt} op={fade('north')} move={move(mo ? mo.northKey(t) : 'north')}/>}
    {/* the motion look · 7, 8 · the geofence on a map, at the mission's right */}
    {mo?.scenes && <Layer id="geomap"><MotionGeofence sc={mo.scenes.geo} t={t}/></Layer>}
    {/* 9 to 11 · the Usage Report, edge to edge over the band */}
    {s.web && <Layer id="web" op={s.web.op * fade('web')} move={move('web')}><Web w={s.web} mobile={mobile}/></Layer>}
    {/* 12 · Business Proofs in Ben R's phone (Improved Quality's), coming in over his board, swiped through */}
    {s.proofs && <Layer id="proofs" op={s.proofs.op} move={move('proofs')}>
      <InPhone at={tallAt} who="ben" name="Ben R" title={BOARD_TITLE} tabs={[{label: 'Open - 3', active: true}, {label: 'Claimed - 1'}, {label: 'Closed - 2'}]}>
        {s.proofs.in > 0.001 ? <div className="iq-bp-layer" style={{opacity: Math.min(1, s.proofs.in * 1.5), transform: `translateX(${(4 * (1 - s.proofs.in)).toFixed(2)}%)`}}><BusinessProofs scroll={s.proofs.scroll}/></div> : null}
      </InPhone>
    </Layer>}
    {/* 15 to 17 · the alert ticket the audit raises, the camera's pan, its sections and its responder */}
    {s.chain && <Layer id="chain" op={s.chain.op * fade('chain')}><Chain c={s.chain} mobile={mobile}/></Layer>}
    {/* 16 · the ticket opened in Dan K's phone (Requesting Maintenance's `TicketPanel`), its video played */}
    {s.tpanel && <Layer id="tpanel" op={s.tpanel.op} move={move('tpanel')}>
      <InPhone at={tallAt} who="dan" name="Dan K"><div className="rc-sp-inphone"><TicketPanel s={{place: IN_PHONE, watch: s.tpanel.watch, timer: s.tpanel.timer, tone: 'green', expand: 1}} d={ALERT}/></div></InPhone>
    </Layer>}
    {/* 18 · the Unit Ticket Board's History, edge to edge over the band */}
    {s.history && <Layer id="history" op={s.history.op} move={move('history')}><History h={s.history}/></Layer>}
    {/* 19 · the team's tablet, its menu, the Knowledge Base (one piece on the board All storyboards) */}
    {s.tablet && <Layer id="tablet" op={s.tablet.op} part="Tablet" box=".rc-device" move={move('tablet')}><KbTablet k={s.tablet} tab={mobile ? MOB.tablet : TABLET}/></Layer>}
    {/* 20 to 22 · the East Building Audit, opened outside his phone, translated, its training in place */}
    {s.east && <Layer id="east" op={s.east.op} move={move('east')}><East w={s.east} at={{...tallAt, op: 1}}/></Layer>}
    {/* 23 to 28 · the South Building Audit and what its Fail raises, one tree */}
    {s.south && <Layer id="south" op={s.south.op} move={move('south')}><South s={s.south} mobile={mobile}/></Layer>}
    {/* the motion look · 27, 28 · the follow-up audit and its grace period on a calendar, at the tree's right */}
    {mo?.scenes && <Layer id="calendar"><MotionCalendar sc={mo.scenes.cal} t={t}/></Layer>}
  </CutFrame>;
}
