'use client';
// Requesting Maintenance, the Remotion cut: a Remotion composition (1600 x 900 drawn, scaled to the video's size) made of the product's own pieces, each set by lib/remotion/maintenanceCut.mjs as a
// function of the time (why it is told this way, and the user's notes it follows: the top of that file). Played on the All videos page by Remotion's Player (components/StoryboardRemotionCut.jsx)
// when requesting-maintenance-v2's variation is the look `remotion`, and rendered to an MP4 by the Remotion project D:\Documents\Saas\videos (composition RM-Cut, src/rmcut/RMCut.jsx).
// Props (Remotion's input props): `words`, the words retyped ({key: text}, lib/remotion/cutWords.mjs: the cut is made from them, `makeMaintenanceCut`), `hide`, the key of the text being retyped.
// The frame, the title, the band, the cursor and the outlines are every cut's (components/remotion/CutParts.jsx); the pieces are the section films' (components/remotion/SectionParts.jsx:
// a section's tab, a card on its own, an arrow, the tablet when the story needs its plus, the avatar that takes a card). The art has NO TABLET (the user's notes on its storyboard,
// 2026-11-16) but where the request is made (the user, 2026-11-19: "fix this plus button when we reach it show a tablet then open knowledge base, like take those missions with the open
// to the tablet and then open the knowledge base"):
//   - the Open section of the team board by itself: its tab, its missions' cards under it (no plus beside it)
//   - THE TABLET, which comes in round that section as the film reaches the plus: the tab and the cards glide into its Open column, then its own plus is pressed, the On-Demand list
//     opens on it, the request is picked and pops into Open, and is opened there (SectionParts `SectionTablet`; the boards it shows: the section's own, `missionsOf`, their timers running)
//   - the request, opened INSIDE THE PRODUCT'S PHONE (the user, 2026-11-23: the Training films' rules applied to Operations: SectionParts `Device` round a PhoneShell, the
//     section's panel, components/sections/MaintenanceStage.jsx, its `overlay` in a `.rc-sp-inphone` box, as wide as the phone's screen: `IN_PHONE`; Anna F's face on the
//     phone's island), which stays open while the alert ticket it raises pops at its right and ages
//   - ONE alert ticket for the whole story, the escalation alert it raises, and the ticket board's three sections as their tabs only
//   - the ticket opened in the responder's phone (Carla M's) with the request's video, and the responder's avatar
// Classes of its own: .rc-rm-* (components/remotion/MaintenanceCut.css).
import {useMemo, useRef} from 'react';
import {Img, useCurrentFrame, useVideoConfig} from 'remotion';
import {CutFrame, MobileBox} from './CutParts';
import {Arrow, ArrowDown, Card, Device, Layer, Rider, SectionTablet, Tab} from './SectionParts';
import {running} from './MotionBoard';
import PhoneShell from '../PhoneShell';
import {AVATAR} from '../sections/parts';
import {MAINTENANCE_BASE, RequestPanel, TicketPanel, missionsOf} from '../sections/MaintenanceStage';
import {DATA, IN_PHONE, PHONE, SEAT, TABLET, makeMaintenanceCut} from '@/lib/remotion/maintenanceCut.mjs';
import {isMobile} from '@/lib/remotion/mobileCore.mjs';
import {MOBILE_ARROW, phoneIn, requestAt, requestStage} from './requestMobile.mjs';
import '../EfficiencyStoryDemo.css';       // (the films' shared pieces the sections' art leans on, as components/sections/SectionStage.jsx imports them)
import '../ImprovedQualityDemo.css';
import '../ImprovedQualityV2Demo.css';
import '../LiveOversightDemo.css';
import '../EfficiencyV2Demo.css';
import '../web/web.css';
import '../sections/sections.css';
import '../sections/sectionStyles';
import './MaintenanceCut.css';

const d = DATA;
const DEMAND_ITEMS = [...d.demand.slice(0, 3).map(r => [r.type, r.title]), ['Survey', d.request, 'maintenance-request'], ...d.demand.slice(3).map(r => [r.type, r.title])];
const title = s => s[0].toUpperCase() + s.slice(1);
// the team board the tablet shows, before and after the request is posted (it comes at the BOTTOM of Open, as a mission that is posted does), its timers RUNNING (`running`: the request
// starts at 00:00:00 when it is posted); the same objects each frame, made for a cut once
const boardsOf = runs => ({base: running(missionsOf('base', d, {bottom: true}), runs), requested: running(missionsOf('requested', d, {bottom: true}), runs)});
// the board behind a mission that is opened in a phone (it is under the mission: only the phone's own top shows)
const TABS = [{label: 'Open - 1', active: true}, {label: 'Claimed - 0'}, {label: 'Closed - 0'}];
// ---- whose phone it is: the person's face ON the phone, over its island (as the Training films' are): `f` {x, y, s, name}, the avatar's own picture ----
function Face({f, src, op = 1}) {
  return <div className="sec-tr-face rc-rm-face" data-cut-part={`Person ${f.name}`} style={{left: f.x, top: f.y, width: f.s, opacity: op < 1 ? op.toFixed(3) : undefined}}><Img className="adx-avatar" src={src} alt="" style={{width: f.s, height: f.s}}/></div>;
}

// THE MOBILE FILM (a vertical picture; the user, 2026-11-23: "a view that doesn't zoom in and zoom out whatsoever", "use the vertical space instead of just using the horizontal
// one, so that if a mission ... is on the right in the desktop version ... move it down", "the drawer setup on top, then the tickets on the bottom"; written, the places checked
// as data in node, NOT looked at): the film is laid out in the mobile stage (`MobileBox`: the camera looks at that box and never moves), every piece in it, one thing under the
// other. Where things stand is components/remotion/requestMobile.mjs (Requesting Support's film has the same, with its own card): `STAGE`. Scene by scene:
//   1 · the Open section by itself, twice the board's size (cards 668 px wide), in the middle; the tablet comes in round it, its black frame as wide as the stage (860 px)
//   2 · the request in Anna F's phone BY ITSELF, 1040 px tall
//   3 · the alert ticket pops UNDER the phone (668 px wide, at the stage's bottom), an arrow DOWN from the phone to it; the phone, still open, has gone up to the top, smaller
//       (516 px tall: what the ticket leaves)
//   4 · the ticket turns orange, then red, there; then, where the camera panned to the right: the phone fades WHERE IT IS, the ticket goes up to the top and the escalation
//       alert pops under it, an arrow down between them
//   5 · the ticket board's three sections are STACKED (Open, Claimed, Closed: their tabs as wide as the ticket, one under the other), the ticket under Open; it is opened in
//       Carla M's phone by itself (1040 px tall), over them
//   6, 7 · the responder's avatar pops over the sections, at the right, comes straight down to the ticket's edge; claimed, the ticket goes down one tab, past the Claimed
//       tab, which goes up over it; closed, the same past the Closed tab
// The plan is the horizontal film's: the same seconds, words, timers, opacities and pops (`s`); only the places are these. Every outline and every press is measured on the
// picture, so they follow.
const STAGE = requestStage({card: 'ticket', room: 80});
function mobileOf(cut, t, s) {
  const m = requestAt(STAGE, cut.B, t), c = s.cards, op = id => c.arrows.find(a => a.id === id)?.op ?? 0;
  return {
    ...s,
    open: {...s.open, ...m.landing.tab, chips: s.open.chips.map((x, i) => ({...x, ...m.landing.slot(i)}))},
    request: phoneIn(s.request, PHONE.k, m.phone),
    ticket: phoneIn(s.ticket, PHONE.k, STAGE.alone),
    cards: {...c, ticket: {...c.ticket, ...m.card}, escalation: c.escalation && {...c.escalation, ...m.second},
      arrows: [{id: 'raised', ...STAGE.arrows.first, op: op('raised')}, {id: 'escalated', ...STAGE.arrows.second, op: op('escalated')}].filter(a => a.op > 0.001)},
    tabs: {...s.tabs, k: STAGE.k, list: s.tabs.list.map(x => ({...x, x: STAGE.x, y: m.tabs[x.status]}))},
  };
}

export default function MaintenanceCut({words = null, hide = null, layout = null}) { // (`layout`: the variation's; 'narrator': the same film with the narrator's voice)
  const frame = useCurrentFrame(), config = useVideoConfig(), {fps} = config, stage = useRef(null), mobile = isMobile(config); // (a portrait picture: the mobile film, lib/remotion/mobileCore.mjs)
  const cut = useMemo(() => makeMaintenanceCut(words ?? undefined, {layout}), [words, layout]), t = cut.planAt ? cut.planAt(frame / fps) : frame / fps, boards = useMemo(() => boardsOf(cut.runs), [cut]);
  const s0 = cut.stateAt(t), s = mobile ? mobileOf(cut, t, s0) : s0, o = s.open, b = s.tablet, r = s.request, c = s.cards, k = s.ticket, tk = c.ticket; // (the mobile film: the same state, at its places in the mobile stage)
  return <CutFrame cut={cut} t={t} hide={hide} stage={stage}>
    {mobile && <MobileBox/>}
    {/* 1, 2 · THE TABLET (the team board, whole): it comes in round the Open section as the film reaches the plus; its own plus is pressed, the On-Demand list opens on it, the request
        pops into its Open column and is opened there. Drawn first: the section's tab and cards land ON it */}
    {b.op > 0.001 && <Layer id="tablet" op={b.op} part="Tablet" box=".rc-device">
      <SectionTablet tab={mobile ? STAGE.tablet : TABLET} title={d.team} to={boards[b.to]} from={boards[b.from]} p={b.p} pops={b.pops} elapsed={b.elapsed} column={b.column} drawer={b.drawer} department={d.team} items={DEMAND_ITEMS} picked={b.picked}/>
    </Layer>}
    {/* 1 · the Open section of the team board by itself: its tab and its missions; as the tablet comes they glide and shrink into their places in its Open column, then go */}
    {o.op > 0.001 && <Layer id="open" op={o.op}>
      <Tab x={o.x} y={o.y} k={o.k} label={`Open - ${o.count}`} name="Column Open"/>
      {o.chips.map(m => <Card key={m.id} c={m} name={`Mission ${m.mission.title}`}/>)}
    </Layer>}
    {/* 2 to 4 · the request, opened in Anna F's phone (`trigger`: Yes is what raises the ticket: at the right, in the ticket's border color). The phone, with all that is in it,
        is one piece on the board All storyboards; her face on its island is another */}
    {r.op > 0.001 && <Layer id="request">
      <Device x={r.x} y={r.y} k={r.k} op={r.op} name={`Phone ${r.face.name}`}>
        <PhoneShell title="Personal Board" tabs={TABS} overlay={<div className="rc-sp-inphone"><RequestPanel s={{...MAINTENANCE_BASE, expand: r.expand, typed: r.typed, doc: r.doc, trigger: true, place: IN_PHONE}} d={d}/></div>}/>
      </Device>
      <Face f={r.face} src={AVATAR.anna} op={r.op}/>
    </Layer>}
    {/* 5 to 8 · the ticket board's three sections, their tabs only */}
    {s.tabs.op > 0.001 && <Layer id="tabs" op={s.tabs.op} group="Sections">
      {s.tabs.list.map(x => <Tab key={x.status} x={x.x} y={mobile ? x.y : s.tabs.y} k={s.tabs.k} label={`${title(x.status)} - ${x.n}`} name={`Column ${title(x.status)}`}/>)}{/* (the mobile film: the three tabs one under the other, each at its own height) */}
    </Layer>}
    {/* 3 to 8 · the one alert ticket, the escalation alert it raises and their arrows (`is-bare`: the card's own avatar keeps the performer's place and is never seen: the responder's sits there) */}
    {c.op > 0.001 && <Layer id="cards" op={c.op} className="is-bare">
      {c.arrows.map(a => (mobile ? <ArrowDown key={a.id} a={a} s={MOBILE_ARROW}/> : <Arrow key={a.id} a={a}/>))}{/* (the mobile film: what a thing raises is UNDER it, the arrow goes down) */}
      {c.escalation && <Card c={c.escalation} name="Escalation alert"/>}
      {tk.pop > 0 && <Card c={{...tk, mission: {...tk.mission, avatar: tk.mission.claimed ? AVATAR.carla : null}}} name="Alert ticket" pill={tk.pillPop}/>}
    </Layer>}
    {/* 5 · the ticket opened in the responder's phone (Carla M's), with the video the request carried */}
    {k.op > 0.001 && <Layer id="ticket">
      <Device x={k.x} y={k.y} k={k.k} op={k.op} name={`Phone ${k.face.name}`}>
        <PhoneShell title="Personal Board" tabs={TABS} overlay={<div className="rc-sp-inphone"><TicketPanel s={{...MAINTENANCE_BASE, expand: k.expand, watch: k.watch, timer: k.timer, tone: k.tone, place: IN_PHONE}} d={d}/></div>}/>
      </Device>
      <Face f={k.face} src={AVATAR.carla} op={k.op}/>
    </Layer>}
    <Rider face={s.face} seat={mobile ? STAGE.seat : SEAT} src={AVATAR.carla} on={'[data-rc-layer="cards"] [data-sec-chip="ticket"] .chip'}/>{/* (the mobile film: it pops over the sections, at the right, and comes straight down to the ticket's edge) */}
  </CutFrame>;
}
