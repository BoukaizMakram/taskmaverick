'use client';
// Learning Efficiency, the Remotion cut: a Remotion composition (1600 x 900 drawn, scaled to the video's size) made of the product's own pieces, each set by
// lib/remotion/learningCut.mjs as a function of the time (why it is told this way: the top of that file). Played on the All videos page by Remotion's Player
// (components/StoryboardRemotionCut.jsx) when learning-efficiency-v2's variation is a Remotion cut, and rendered to an MP4 by the Remotion project D:\Documents\Saas\videos
// (composition LE-Cut; LE-Cut-Narrator is the same film with the narrator's voice).
// Props (Remotion's input props): `words`, the words retyped ({key: text}, lib/remotion/cutWords.mjs: the cut is made from them, `makeLearningCut`), `hide`, the key of the text
// being retyped, `layout` ('narrator': the same film with the narrator's voice).
// The frame, the title, the words, the cursor and the outlines are every cut's (components/remotion/CutParts.jsx); the layer, the cards, THE PHONE and the lesson paged in it are
// the section films' (components/remotion/SectionParts.jsx); the tablet is the cuts' (components/remotion/MotionBoard.jsx). The art, one layer a kind of scene:
//   phone   Ben R's phone (`Device` round a PhoneShell), big, at the left of its words, his face on its island. In it, first the lesson, paged as the real software pages a Media
//           mission (`LessonMission`: its video's screen, its quiz's); then (its second turn) the section's work mission, as wide as the phone's screen (`IN_PHONE`, in a
//           `.rc-sp-inphone` box, its page scrolled by the clock: `PanelScroll`), and the lesson opened over it in the same phone
//   web     the web app's Overview › Course › History, edge to edge over the band (the section's page in its `bare` way), its side window sliding in
//   tree    a thing and the two missions it raises: the audit's, then the test's, in the same places (the cards, a purple line branching to each, a face at each card's right)
//   tablet  the team's tablet, its menu and the Knowledge Base over its board
//   cert    the certificate, a purple arrow down to the refresher lesson it raises, the date beside the arrow, Ben R's face at the card's right
// On the board All storyboards every piece is a layer of its own (`data-cut-part`). Classes of its own: .rc-le-* (components/remotion/LearningCut.css).
// IN THE MOBILE FILM (a vertical picture, `isMobile`) the same pieces, in the same states at the same seconds, are laid out in the mobile stage, one thing under the other: `MOB`
// below; History is then its smaller card (components/remotion/LearningBoard.jsx). The horizontal film is as it was: every such change is behind `mobile`.
import {useMemo, useRef} from 'react';
import {Img, useCurrentFrame, useVideoConfig} from 'remotion';
import {CutFrame, CutVideo, MobileBox} from './CutParts';
import {MotionTablet, running} from './MotionBoard';
import {ArrowDown, Card, Device, Layer, LessonMission, PanelScroll} from './SectionParts';
import LearningBoard from './LearningBoard'; // (the History page's smaller card: the mobile film only)
import PhoneShell from '../PhoneShell';
import {KnowledgeBase} from '../ImprovedQualityV2Panels';
import LearningStage, {LEARNING_MISSIONS} from '../sections/LearningStage';
import {Certificate} from '../sections/CertificationStage';
import {BOARD, CERT, IN_PHONE, TABLET, makeLearningCut} from '@/lib/remotion/learningCut.mjs';
import {POP, clamp, mix} from '@/lib/remotion/cutCore.mjs';
import {CARD, DEVICE} from '@/lib/remotion/sectionCore.mjs';
import {TABLET as TABLET_PX} from '@/lib/remotion/efficiencyCut.mjs'; // (the tablet as the site draws it: its box and its frame in it, for the mobile film's tablet)
import {MOBILE, isMobile} from '@/lib/remotion/mobileCore.mjs';
import '../EfficiencyStoryDemo.css';       // (the films' shared pieces the sections' art leans on, as components/sections/SectionStage.jsx imports them)
import '../ImprovedQualityDemo.css';
import '../ImprovedQualityV2Demo.css';     // .iq2-report (the web window), .iq2-mission (the work mission's panel)
import '../LiveOversightDemo.css';         // .iq-ow-*, .iq-od (the Overview and its side window)
import '../EfficiencyV2Demo.css';
import '../web/web.css';                   // .ow-* (the workspace)
import '../sections/sections.css';
import '../sections/sectionStyles';        // .sec-le-* (the History page, the work mission), .sec-ac-* (the certificate), .sec-tr-face
import './QualityCut.css';                 // .rc-iq-tablet, .rc-iq-kb: the tablet's menu and the Knowledge Base over its board
import './OversightCut.css';               // .rc-lo-board, .rc-lo-page: a web page edge to edge, no border, corners or shadow
import './LearningCut.css';

const PURPLE = '#7b3cf0'; // (the arrows of the flows: components/sections/parts.jsx)
const TABS = [{label: 'Open - 0'}, {label: 'Claimed - 1', active: true}, {label: 'Closed - 0'}]; // (Ben R's board behind what is opened: the one mission he has claimed)
const round = n => Math.round(n * 100) / 100;

// THE MOBILE FILM (a vertical picture; the user, 2026-11-23: "a view that doesn't zoom in and zoom out whatsoever", "use the vertical space instead of just using the horizontal
// one, so that if a mission ... is on the right in the desktop version ... move it down", "I want you to make sure everything looks good"; written, NOT looked at): the film is
// laid out in the mobile stage (`MobileBox`: the camera looks at that box, x 370 to 1230 and y 6 to 1106 of the film's px, and never moves). The plan is the horizontal film's:
// the same seconds, words and states; only where things stand changes, here (`MOB`, the film's px). A scene changes where it stands (the layers fade over each other, as the
// plan has them); nothing slides to a side.
//   phone   Ben R's phone by itself, as tall as the stage allows (`k` 1.3: 521 x 1040), in the stage's middle, his face on its island (the plan's `faceOn`, at this size); its
//           words are under the picture (the mobile frame's), not at its right
//   web     History is its smaller card (components/remotion/LearningBoard.jsx): the desktop on a monitor first, then the card; the lesson's side window comes up IN the card
//   tree    ONE THING UNDER THE OTHER: the source's card at the top, the two missions it raises UNDER it, further in as a tree's rows are, all `k` 2.1 times the board's
//           (701 x 271); the purple line goes DOWN out of the source and turns into each (`ForkDown`); a raised mission's person is OVER its card, avatar and name in one line
//           (`face` px, in the `row` px kept over each card), not at its right
//   tablet  the tablet as wide as the stage (its black frame 860 px), in the stage's middle
//   cert    the certificate (`k` 1.4: 784 x 442) over the refresher's card (`rk` 2.1: 701 x 271), the arrow down between them and the date beside it bigger, Ben R OVER the card
const MOB = (() => {
  const F = MOBILE.frame, mid = F.x + F.w / 2;
  const pk = 1.3, pw = DEVICE.w * pk, ph = DEVICE.h * pk, px = mid - pw / 2, py = F.y + (F.h - ph) / 2, fs = 78 * pk; // (78: a face on a phone seen at its own size, the plan's `ON_PHONE`)
  const phone = {x: px, y: py, k: pk, face: {x: px + (pw - fs) / 2, y: py + (DEVICE.bezel + 12 + 17.5) * pk - fs / 2, s: fs}}; // (the island's middle, down from the phone's top: the plan's `ISLAND`)
  const k = 2.1, w = CARD.w * k, h = CARD.h * k, pad = 12, face = 48, row = 60, gaps = [36, 24], side = 20; // (`gaps`: under the source, between the two raised; `side`: the stage's margin)
  const top = F.y + (F.h - (3 * h + gaps[0] + gaps[1] + 2 * row)) / 2, sx = F.x + side, rx = F.x + F.w - side - w;
  const ys = [top + h + gaps[0] + row, top + 2 * h + gaps[0] + gaps[1] + 2 * row];
  const tree = {k, w, h, pad, face, sx, sy: top, rx, ys, bus: (sx + rx) / 2, from: top + h + pad, faceY: i => ys[i] - row}; // (`bus`: the line's x on its way down, half way between the two left edges)
  const tw = F.w * TABLET_PX.w / TABLET_PX.frame.w, tk = tw / TABLET_PX.w; // (the tablet's box, so that its frame is as wide as the stage)
  const tablet = {x: F.x - TABLET_PX.frame.x * tk, y: F.y + (F.h - TABLET_PX.frame.h * tk) / 2 - TABLET_PX.frame.y * tk, w: tw};
  const ck = 1.4, rk = 2.1, cw = CERT.w * ck, ch = CERT.h * ck, rw = CARD.w * rk, rh = CARD.h * rk, drop = 170, gap = 14, ctop = F.y + (F.h - (ch + drop + rh)) / 2, cardY = ctop + ch + drop;
  const cert = {k: ck, rk, mid, paper: {x: mid - cw / 2, y: ctop}, from: ctop + ch + gap, to: cardY - gap, card: {x: mid - rw / 2, y: cardY},
    when: {x: mid + 44, y: ctop + ch + drop / 2, k: 1.5}, face: {x: mid - rw / 2, y: cardY - row, s: face}};
  return {phone, tree, tablet, cert, arrow: 1.7}; // (`arrow`: how many times bigger the arrows are drawn, as the cards are)
})();

// ---- a person: the avatar's own picture, `f.s` px, its top left at x, y; it pops with what it goes with (`f.pop`). `named`: its name under it (a mission's person, at the right
// of its card); on a phone's island it has none ----
// (`over`: the MOBILE film's way, the avatar and its name side by side in one line, standing OVER its card at its left: the user, 2026-11-23, "when avatars are on the right of the
// mission ... put them on top to use space"; `.rc-le-face.is-over`; written, NOT looked at)
function Face({f, op = 1, named = false, over = false}) {
  const pop = f.pop ?? 1;
  return <div className={`sec-tr-face rc-le-face${over ? ' is-over' : ''}`} data-cut-part={`Person ${f.name}`} style={{left: f.x, top: f.y, width: f.s, opacity: (op * clamp(pop / 0.6)).toFixed(3), transform: pop < 1 ? `scale(${mix(0.6, 1, POP(clamp(pop))).toFixed(4)})` : undefined}}>
    <Img className="adx-avatar" src={f.src} alt="" style={{width: f.s, height: f.s}}/>{named ? <b>{f.name}</b> : null}
  </div>;
}

// ---- the phone: the product's own, Ben R's face on its island. What is opened in it is its `overlay`: the lesson (`LessonMission`), or the section's work mission in a
// `.rc-sp-inphone` box (its page scrolled by the clock, its own card going up with it: `PanelScroll`, put after it) with the lesson opened over it ----
function Phone({p}) {
  const w = p.work;
  const overlay = w ? <>
    <div className="rc-sp-inphone">
      <LearningStage state={{view: 'work', expand: 1, scrollTo: 'top', side: 0, place: IN_PHONE, timer: w.timer, pressed: w.pressed, tileMeta: 'Training · Video · 0:45'}}/>
      <PanelScroll scroll={w.scroll}/>
    </div>
    {w.lesson ? <LessonMission m={w.lesson}/> : null}
  </> : p.lesson ? <LessonMission m={p.lesson}/> : null;
  return <>
    <Device x={p.x} y={p.y} k={p.k} op={p.op} name={`Phone ${p.face.name}`}><PhoneShell title="Personal Board" tabs={TABS} overlay={overlay}/></Device>
    <Face f={p.face} op={p.op}/>
  </>;
}

// ---- the purple line out of a thing to a mission it raises: out of the source (`l.from`), along to where the lines branch (`l.bus`: an x), up or down to the card's level, into
// the card's left edge (`l.to`); drawn like a trim path as the card comes (`l.p`), its head once it is there. Its own svg, the picture's size ----
function Fork({l}) {
  const [x1, y1] = l.from, [x2, y2] = l.to, b = l.bus;
  return <svg className="rc-le-lines" data-cut-part="Arrow" viewBox="0 0 1600 900" fill="none" stroke={PURPLE} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={`M${round(x1)} ${round(y1)}L${round(b)} ${round(y1)}L${round(b)} ${round(y2)}L${round(x2)} ${round(y2)}`} pathLength="1" strokeDasharray="1" strokeDashoffset={(1 - l.p).toFixed(4)} strokeWidth="3"/>
    {l.p > 0.96 && <path d={`M${round(x2 - 18)} ${round(y2 - 10)}L${round(x2)} ${round(y2)}L${round(x2 - 18)} ${round(y2 + 10)}`} strokeWidth="4.5" opacity={((l.p - 0.96) / 0.04).toFixed(3)}/>}
  </svg>;
}
// ---- THE MOBILE FILM's line out of a thing to a mission it raises UNDER it (the user, 2026-11-23: "if a mission ... is on the right in the desktop version ... move it down";
// written, NOT looked at): DOWN out of the source's bottom (`l.from`: [x, y]), straight down to the card's level, then into the card's left edge (`l.to`), which is further in
// than the line; drawn like a trim path as the card comes (`l.p`), its head once it is there; `s` times as thick as the horizontal film's (the cards are bigger). The same svg ----
function ForkDown({l, s = 1}) {
  const [x1, y1] = l.from, [x2, y2] = l.to;
  return <svg className="rc-le-lines" data-cut-part="Arrow" viewBox="0 0 1600 900" fill="none" stroke={PURPLE} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={`M${round(x1)} ${round(y1)}L${round(x1)} ${round(y2)}L${round(x2)} ${round(y2)}`} pathLength="1" strokeDasharray="1" strokeDashoffset={(1 - l.p).toFixed(4)} strokeWidth={3 * s}/>
    {l.p > 0.96 && <path d={`M${round(x2 - 18 * s)} ${round(y2 - 10 * s)}L${round(x2)} ${round(y2)}L${round(x2 - 18 * s)} ${round(y2 + 10 * s)}`} strokeWidth={4.5 * s} opacity={((l.p - 0.96) / 0.04).toFixed(3)}/>}
  </svg>;
}
// ---- the purple arrow DOWN from the certificate to the lesson it raises (as Automated Certification's film has it): `a` {x, from, to, op}, upright ----
function Down({a}) {
  const h = Math.max(24, a.to - a.from), W = 28, m = W / 2;
  return <svg className="rc-le-down" data-cut-part="Arrow" viewBox={`0 0 ${W} ${h}`} style={{left: a.x - m, top: a.from, width: W, height: h, opacity: a.op}} fill="none" stroke={PURPLE} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={`M${m} 2V${h - 5}`} strokeWidth="3"/><path d={`M${m - 10} ${h - 21}L${m} ${h - 3}L${m + 10} ${h - 21}`} strokeWidth="4.5"/>
  </svg>;
}

// ---- the team's tablet: the product's board in the flat black frame (.rc-device), its timers running; the menu pops from its corner and the Knowledge Base comes in over its
// board, by the clock (components/remotion/MotionBoard.jsx; as Dynamic Auditing's film draws them) ----
// (`tab`: where it stands, {x, y, w}: the plan's, or the mobile film's, as wide as the mobile stage: `MOB.tablet`)
function Tablet({k, tab = TABLET}) {
  const missions = useMemo(() => running(LEARNING_MISSIONS()), []);
  const overlay = k.kb > 0.001 ? <div className="rc-iq-kb" style={{'--rc-shade': k.kb.toFixed(3)}}><KnowledgeBase frame={{kb: {reveal: k.kb, since: k.kbSince + 1, viewer: 0, video: 0}}} playing speed={1} Video={CutVideo}/></div> : null;
  return <MotionTablet tab={tab} title="Kitchen Team" to={missions} elapsed={k.elapsed} menuOpen={k.menu} overlay={overlay} vars={{'--rc-menu': k.menuPop.toFixed(3)}}/>;
}

export default function LearningCut({words = null, hide = null, layout = null}) { // (`layout`: the variation's; 'narrator': the same film with the narrator's voice)
  const frame = useCurrentFrame(), config = useVideoConfig(), {fps} = config, stage = useRef(null), mobile = isMobile(config); // (a portrait picture: the mobile film, lib/remotion/mobileCore.mjs)
  const cut = useMemo(() => makeLearningCut(words ?? undefined, {layout}), [words, layout]), t = cut.planAt ? cut.planAt(frame / fps) : frame / fps;
  const s = cut.stateAt(t), w = s.web, tr = s.tree, tb = s.tablet, ce = s.cert;
  // (THE MOBILE FILM, `MOB`: the same pieces in the same states, where the mobile stage has them. The phone by itself in the stage's middle, his face on its island; the
  // certificate, the refresher's card under it and Ben R over that card. The horizontal film: the plan's own places, as they were)
  const p = mobile ? {...s.phone, x: MOB.phone.x, y: MOB.phone.y, k: MOB.phone.k, face: {...s.phone.face, ...MOB.phone.face}} : s.phone;
  const T = MOB.tree, C = MOB.cert;
  const paper = mobile ? {...ce.paper, x: C.paper.x, y: C.paper.y, k: C.k} : ce.paper, refresher = ce.card && mobile ? {...ce.card, x: C.card.x, y: C.card.y, k: C.rk} : ce.card, holder = mobile ? {...ce.face, ...C.face} : ce.face;
  return <CutFrame cut={cut} t={t} hide={hide} stage={stage}>
    {/* (the mobile film: the mobile stage, the one box the camera looks at: it never moves) */}
    {mobile && <MobileBox/>}
    {/* 1 to 3, 6 · Ben R's phone, big, at the left of its words: the lesson in it; then (its second turn) the work mission and the lesson opened over it */}
    {p.op > 0.001 && <Layer id="phone"><Phone p={p}/></Layer>}
    {/* 4, 5 · History, edge to edge over the band; the lesson's side window slides in (one piece on the board All storyboards: "Board") */}
    {/* (the mobile film: the page on a desktop first, then its smaller card, where the lesson's side window comes up under the lesson's row: LearningBoard.jsx. Its clock is the
        film's: the real seconds since the page came, `B.web`) */}
    {w.op > 0.001 && <Layer id="web" op={w.op}>
      {mobile
        ? <LearningBoard age={cut.since ? cut.since(t, cut.B.web) : t - cut.B.web} drawer={w.drawer}><LearningStage state={{view: 'web', drawer: 0}} bare={BOARD}/></LearningBoard>
        : <LearningStage state={{view: 'web', drawer: w.drawer}} bare={BOARD}/>}
    </Layer>}
    {/* 7, 8 · a thing and the two missions it raises: the audit's tree, then the test's in the same places (the lines, the source's card, the raised cards, their people) */}
    {/* (the mobile film: the source's card at the top, the two it raises UNDER it one under the other, the line going down out of the source and into each, each one's person
        OVER its card: `MOB.tree`; a raised card's place is its turn, the first to pop is the upper one) */}
    {tr.op > 0.001 && <Layer id="tree" op={tr.op}>
      {tr.trees.map(tree => <div key={tree.id} className="rc-le-sub" style={{opacity: tree.op < 1 ? tree.op.toFixed(3) : undefined}}>
        {mobile ? <>
          {tree.raised.map((r, i) => (r.line.p > 0.001 ? <ForkDown key={`line-${r.card.id}`} l={{from: [T.bus, T.from], to: [T.rx - T.pad, T.ys[i] + T.h / 2], p: r.line.p}} s={MOB.arrow}/> : null))}
          <Card c={{...tree.source, x: T.sx, y: T.sy, k: T.k}} name={tree.source.name}/>
          {tree.raised.map((r, i) => <Card key={r.card.id} c={{...r.card, x: T.rx, y: T.ys[i], k: T.k}} name={r.name}/>)}
          {tree.raised.map((r, i) => <Face key={`face-${r.card.id}`} f={{...r.face, x: T.rx, y: T.faceY(i), s: T.face}} named over/>)}
        </> : <>
          {tree.raised.map(r => (r.line.p > 0.001 ? <Fork key={`line-${r.card.id}`} l={r.line}/> : null))}
          <Card c={tree.source} name={tree.source.name}/>
          {tree.raised.map(r => <Card key={r.card.id} c={r.card} name={r.name}/>)}
          {tree.raised.map(r => <Face key={`face-${r.card.id}`} f={r.face} named/>)}
        </>}
      </div>)}
    </Layer>}
    {/* 9 · the team's tablet (one piece on the board All storyboards), its menu, the Knowledge Base */}
    {tb.op > 0.001 && <Layer id="tablet" op={tb.op} part="Tablet" box=".rc-device"><Tablet k={tb} tab={mobile ? MOB.tablet : TABLET}/></Layer>}
    {/* 10 · the certificate, the arrow down and the date beside it, the refresher lesson under it, Ben R's face at the card's right */}
    {/* (the mobile film: the same, bigger: the arrow down is the section films' `ArrowDown`, the date beside it bigger from its left middle, Ben R OVER the card: `MOB.cert`) */}
    {ce.op > 0.001 && <Layer id="cert" op={ce.op}>
      {ce.down.op > 0.001 && (mobile ? <ArrowDown a={{from: [C.mid, C.from], to: [C.mid, C.to], op: ce.down.op}} s={MOB.arrow}/> : <Down a={ce.down}/>)}
      <div className="rc-le-cert" data-cut-part="Certificate" style={{left: paper.x, top: paper.y, width: CERT.w, height: CERT.h, transform: `scale(${paper.k.toFixed(4)})`}}><Certificate name={paper.name} named/></div>
      {ce.when.op > 0.001 && <div className="sec-ac-label rc-le-label" data-cut-part="Date" style={mobile ? {left: C.when.x, top: C.when.y, opacity: ce.when.op, transformOrigin: '0 50%', transform: `translateY(-50%) scale(${C.when.k})`} : {left: ce.when.x, top: ce.when.y, opacity: ce.when.op}}><b>{ce.when.date}</b><small>{ce.when.note}</small></div>}
      {refresher && <Card c={refresher} name={`Lesson ${refresher.mission.title}`}/>}
      {refresher && <Face f={holder} named over={mobile}/>}
    </Layer>}
  </CutFrame>;
}
