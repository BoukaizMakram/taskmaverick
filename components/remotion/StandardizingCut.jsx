'use client';
// Standardizing Enterprise, the Remotion cut: a Remotion composition (1600 x 900 drawn, scaled to the video's size) made of the product's own pieces, each set by
// lib/remotion/standardizingCut.mjs as a function of the time (why it is told this way: the top of that file). Once it is registered (lib/remotion/cuts.mjs,
// components/remotion/index.js: someone else's job, this file registers nothing) it is played on the All videos page by Remotion's Player
// (components/StoryboardRemotionCut.jsx) and rendered to an MP4 by the Remotion project D:\Documents\Saas\videos (composition SE-Cut; SE-Cut-Narrator is the same film with
// the narrator's voice). Written, NOT looked at or played.
// Props (Remotion's input props): `words`, the words retyped ({key: text}, lib/remotion/cutWords.mjs: the cut is made from them, `makeStandardizingCut`), `hide`, the key of
// the text being retyped, `layout` ('narrator': the same film with the narrator's voice).
// The frame, the title, the words, the cursor and the outlines are every cut's (components/remotion/CutParts.jsx); the layer, the cards, THE PHONE and the Media mission paged
// in it are the section films' (components/remotion/SectionParts.jsx); a column's outline is the dashboards' (components/remotion/BoardParts.jsx). The art, one layer a kind
// of scene (each says its name, `data-rc-layer`; every piece says its own for the board All storyboards, `data-cut-part`):
//   flow    the Operations Manual (the section's own picture) and the five missions it is converted to (the films' cards), a purple line branching to each
//   phone   the product's phone (`Device` round a PhoneShell), big, at the left of its words: its board with the same five missions (in a window of its own, so the board can
//           go up by the clock); the one the cursor presses opens INSIDE it: the product's own Mission Details of its type (components/OpenedMission.jsx, with the section's
//           own data: StandardizingStage `OPENED`), or, for the Media mission, the real software's page of lessons (`LessonMission`)
//   web     the web app's Missions › Main Library, edge to edge over the band (the section's own `LibraryPage` and `MissionSidePanel` in a window with no border: `Page`), and
//           the mission builder over it (`Builder`)
//   people  the two phones the mission is sent to, ON TOP OF THE PAGE (over the page's z-index: `.rc-se-over`), a person's face or a team's faces on each one's island
//   tree    the library's mission and its two copies (cards, a purple line branching to each, who each copy is for at its card's right, its schedule under it)
// Classes of its own: .rc-se-* (components/remotion/StandardizingCut.css).
// IN THE MOBILE FILM (a vertical picture, `isMobile`) the same pieces, in the same states at the same seconds, are laid out in the mobile stage, one thing under the other:
// `MOB` below; the library and the builder are then their smaller cards (components/remotion/StandardizingCard.jsx).
import {Fragment, useMemo, useRef} from 'react';
import {Img, useCurrentFrame, useVideoConfig} from 'remotion';
import {CutFrame, MobileBox} from './CutParts';
import {BoardMarks} from './BoardParts';
import {ArrowDown, Card, Device, Layer, LessonMission} from './SectionParts';
import {Builder, BuilderCard, LibraryCard, libraryRows} from './StandardizingCard';
import PhoneShell from '../PhoneShell';
import MissionChip from '../MissionChip';
import {OpenedMission} from '../OpenedMission';
import {Ico, LibraryPage, MissionSidePanel, OPENED, OPENING, WebChrome} from '../sections/StandardizingStage';
import {BOARD, ISLAND, LAP, LIBRARY_NAMES, MEDIA_MISSION, ON_PHONE, OVER, makeStandardizingCut} from '@/lib/remotion/standardizingCut.mjs';
import {POP, clamp, mix} from '@/lib/remotion/cutCore.mjs';
import {CARD, DEVICE} from '@/lib/remotion/sectionCore.mjs';
import {MOBILE, isMobile} from '@/lib/remotion/mobileCore.mjs';
import '../EfficiencyStoryDemo.css';       // (the films' shared pieces the sections' art leans on, as components/sections/SectionStage.jsx imports them)
import '../ImprovedQualityDemo.css';
import '../ImprovedQualityV2Demo.css';     // .iq2-report (the web window)
import '../LiveOversightDemo.css';         // .iq-ow-*, .iq-ol-page (the web app's table)
import '../EfficiencyV2Demo.css';          // .ev2-schedule (the schedule pill)
import '../web/web.css';                   // .ow-* (the workspace), .wa-* (the mission builder)
import '../sections/sections.css';
import '../sections/sectionStyles';        // .sec-se-* (the manual, the library, the side panel)
import './OversightCut.css';               // .rc-lo-board, .rc-lo-page: a web page edge to edge, no border, corners or shadow
import './StandardizingCut.css';

const PURPLE = '#7b3cf0'; // (the arrows of the flows: components/sections/parts.jsx)
const MANUAL = '/storyboard-art/operational-manual-plaques.webp'; // (the section's own picture of the Operations Manual: components/sections/StandardizingStage.jsx)
const ROWS = libraryRows(LIBRARY_NAMES); // the library's rows, the film's five missions under the film's names: the horizontal page's and the mobile card's
const BOARD_TABS = [{label: 'Open - 5', active: true}, {label: 'Claimed - 0'}, {label: 'Closed - 0'}]; // (the phone's board: the five missions, all Open)
const round = n => Math.round(n * 100) / 100;

// THE MOBILE FILM (a vertical picture; the user, 2026-11-23: "a view that doesn't zoom in and zoom out whatsoever", "use the vertical space instead of just using the
// horizontal one, so that if a mission ... is on the right in the desktop version ... move it down", "I want you to make sure everything looks good"; written, NOT looked at):
// the film is laid out in the mobile stage (`MobileBox`: the camera looks at that box, x 370 to 1230 and y 6 to 1106 of the film's px, and never moves). The plan is the
// horizontal film's: the same seconds, words and states; only where things stand changes, here (`MOB`, the film's px). A scene changes where it stands (a fade); nothing
// slides to a side: the horizontal film's camera move from the manual to the phone is a fade in place here.
//   flow    ONE THING UNDER THE OTHER: the manual at the top (540 x 360), ONE purple arrow down, and UNDER it the five missions, two a row (`k` 1.22: 407 x 157 each), the
//           fifth in the middle of the third row (831 x 500 for the five; 944 px for the whole, in the stage's middle). They pop in the plan's order
//   phone   the phone by itself, as tall as the stage allows (`k` 1.3: 521 x 1040), in the stage's middle; its words are under the picture (the mobile frame's), not at its
//           right. What the cursor presses (the board's missions) and swipes (the board's window) is in it
//   web     the library is its smaller card (StandardizingCard `LibraryCard`): the desktop on a monitor first, then the card; the mission's side panel comes UP in the card
//           as a sheet; the builder is a card in the library card's place
//   people  the two phones TAKE THE CARD'S PLACE (the card fades as they come, and comes back as they go: it has no room beside them): side by side, the product's phone at
//           its own size (`k` 1: 401 x 800 each, 18 px apart), in the middle of the stage's height, their faces on the islands
//   tree    ONE THING UNDER THE OTHER: the library's mission at the top, its two copies UNDER it, further in as a tree's rows are, all `k` 2.1 times the board's
//           (701 x 271); the purple line goes DOWN out of the source and turns into each (`ForkDown`); who a copy is for is OVER its card, faces and name in one line
//           (`row` px kept over each card), and its schedule at the right end of that line, not under the card
const MOB = (() => {
  const F = MOBILE.frame, mid = F.x + F.w / 2, pad = 12;
  const book = {w: 540, h: 360}, fk = 1.22, cw = CARD.w * fk, ch = CARD.h * fk, colGap = 16, rowGap = 14, drop = 84;
  const gridW = 2 * cw + colGap, gridH = 3 * ch + 2 * rowGap, top = F.y + (F.h - (book.h + drop + gridH)) / 2, gx = mid - gridW / 2, gy = top + book.h + drop;
  const flow = {k: fk, book: {x: mid - book.w / 2, y: top, w: book.w, h: book.h}, arrow: {from: [mid, top + book.h + pad], to: [mid, gy - pad]},
    at: i => (i < 4 ? {x: gx + (i % 2) * (cw + colGap), y: gy + Math.floor(i / 2) * (ch + rowGap)} : {x: mid - cw / 2, y: gy + 2 * (ch + rowGap)})};
  const pk = 1.3, phone = {k: pk, x: mid - (DEVICE.w * pk) / 2, y: F.y + (F.h - DEVICE.h * pk) / 2};
  const ok = 1, between = 18, ox = mid - (2 * DEVICE.w * ok + between) / 2, over = {k: ok, y: F.y + (F.h - DEVICE.h * ok) / 2, xs: [ox, ox + DEVICE.w * ok + between]};
  const k = 2.1, w = CARD.w * k, h = CARD.h * k, face = 48, row = 60, gaps = [36, 24], side = 20; // (`gaps`: under the source, between the two copies; `side`: the stage's margin)
  const ttop = F.y + (F.h - (3 * h + gaps[0] + gaps[1] + 2 * row)) / 2, sx = F.x + side, rx = F.x + F.w - side - w;
  const tree = {k, w, h, pad, face, row, sx, sy: ttop, rx, ys: [ttop + h + gaps[0] + row, ttop + 2 * h + gaps[0] + gaps[1] + 2 * row], bus: (sx + rx) / 2, from: ttop + h + pad, schedK: 1.45};
  return {flow, phone, over, tree, arrow: 1.7}; // (`arrow`: how many times bigger the arrows are drawn, as the cards are)
})();

// ---- the Operations Manual: the section's own picture, in a box of its own (`b`: where, how big) ----
const Manual = ({b}) => <div className="sec-se-book" data-cut-part="Manual" style={{left: b.x, top: b.y, width: b.w, height: b.h}}><Img src={MANUAL} alt="Operational Manual"/></div>;

// ---- the purple line out of a thing to what it becomes: out of the source (`l.from`), along to where the lines branch (`l.bus`: an x), up or down to the card's level,
// into the card's left edge (`l.to`); drawn like a trim path as the card comes (`l.p`), its head once it is there. Its own svg, the picture's size ----
function Fork({l}) {
  const [x1, y1] = l.from, [x2, y2] = l.to, b = l.bus;
  return <svg className="rc-se-lines" data-cut-part="Arrow" viewBox="0 0 1600 900" fill="none" stroke={PURPLE} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={`M${round(x1)} ${round(y1)}L${round(b)} ${round(y1)}L${round(b)} ${round(y2)}L${round(x2)} ${round(y2)}`} pathLength="1" strokeDasharray="1" strokeDashoffset={(1 - l.p).toFixed(4)} strokeWidth="3"/>
    {l.p > 0.96 && <path d={`M${round(x2 - 18)} ${round(y2 - 10)}L${round(x2)} ${round(y2)}L${round(x2 - 18)} ${round(y2 + 10)}`} strokeWidth="4.5" opacity={((l.p - 0.96) / 0.04).toFixed(3)}/>}
  </svg>;
}
// ---- THE MOBILE FILM's line out of a thing to what it becomes UNDER it (the user, 2026-11-23: "if a mission ... is on the right in the desktop version ... move it down";
// written, NOT looked at): DOWN out of the source's bottom (`l.from`: [x, y]), straight down to the card's level, then into the card's left edge (`l.to`), which is further
// in than the line; drawn like a trim path (`l.p`), its head once it is there; `s` times as thick as the horizontal film's (the cards are bigger) ----
function ForkDown({l, s = 1}) {
  const [x1, y1] = l.from, [x2, y2] = l.to;
  return <svg className="rc-se-lines" data-cut-part="Arrow" viewBox="0 0 1600 900" fill="none" stroke={PURPLE} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={`M${round(x1)} ${round(y1)}L${round(x1)} ${round(y2)}L${round(x2)} ${round(y2)}`} pathLength="1" strokeDasharray="1" strokeDashoffset={(1 - l.p).toFixed(4)} strokeWidth={3 * s}/>
    {l.p > 0.96 && <path d={`M${round(x2 - 18 * s)} ${round(y2 - 10 * s)}L${round(x2)} ${round(y2)}L${round(x2 - 18 * s)} ${round(y2 + 10 * s)}`} strokeWidth={4.5 * s} opacity={((l.p - 0.96) / 0.04).toFixed(3)}/>}
  </svg>;
}

// ---- a mission of a phone's board (the product's card; it says its id: what the cursor presses). `c.pop`: posted, it pops from its top; `c.pressed`: seen pressed ----
function BoardCard({c}) {
  const pop = c.pop ?? 1;
  return <div className={`es-phone-mission sec-phone-card rc-se-posted${c.pressed ? ' is-pressed' : ''}`} data-iq-target={c.id} style={pop < 1 ? {opacity: Math.min(1, pop * 1.6).toFixed(3), transform: `scale(${(0.86 + 0.14 * POP(clamp(pop))).toFixed(4)})`} : undefined}>
    <MissionChip kind={c.kind} points={c.points} title={c.title} date="09-23-26" time={c.time ?? '08:00 AM'} pillTime={c.pill}/>
  </div>;
}

// ---- 2 to 6 · the phone: its board (the five missions, in a window of their own: the board goes up by the clock, `p.scroll` px, under the tabs), and the mission opened
// in it (`p.opened`: which, how far it is in: it comes in from the right as the product's does): the product's own Mission Details of that type, with the section's own
// data and the film's name and timer; the Media mission: the real software's page of lessons (`LessonMission`, its first page: the lessons and Claim) ----
function TypesPhone({p, x, y, k}) {
  const o = p.opened;
  const overlay = !o ? null : o.id === 'media'
    ? <LessonMission m={{...MEDIA_MISSION, op: o.op, pill: o.pill, state: 'open', claiming: false, page: 0, lessons: []}}/>
    : <div className="rc-se-om" style={o.op < 1 ? {opacity: o.op.toFixed(3), transform: `translateX(${((1 - o.op) * 26).toFixed(2)}px)`} : undefined}>
      <OpenedMission key={o.id} mission={{...OPENED[o.id], title: o.title, pillTime: o.pill}} state="open"/>
    </div>;
  return <Device x={x} y={y} k={k} name="Phone">
    <PhoneShell title="Team Board" tabs={BOARD_TABS} overlay={overlay}>
      <div className="rc-se-list"><div className="rc-se-list-in" style={{transform: `translateY(${(-p.scroll).toFixed(2)}px)`}}>
        {p.cards.map(c => <BoardCard key={c.id} c={c}/>)}
      </div></div>
    </PhoneShell>
  </Device>;
}

// ---- faces ON a phone, over its island (`who.faces`: a person's one, a team's three, overlapping), `k`: how big the phone is seen ----
function IslandFaces({who, x, y, k}) {
  const s = ON_PHONE * k, n = who.faces.length, w = s * (n - (n - 1) * LAP);
  return <div className="rc-se-faces is-island" data-cut-part={`${n > 1 ? 'Team' : 'Person'} ${who.name}`} style={{left: x + (DEVICE.w * k - w) / 2, top: y + ISLAND * k - s / 2}}>
    {who.faces.map((src, i) => <Img key={src} className="rc-se-face-img" src={src} alt="" style={{width: s, height: s, marginLeft: i ? -s * LAP : 0}}/>)}
  </div>;
}
// ---- who a copy of the mission is for: the face (a team: its faces), the name, the board. `f`: {x, mid, w, s}: at the card's right, centered in `w`, its middle at `mid`;
// `over` (the mobile film): {x, y, h, s}: OVER the card, at its left, faces and name in one line `h` px tall ----
function Who({who, f, over = false}) {
  const n = who.faces.length;
  return <div className={`rc-se-who${over ? ' is-over' : ''}`} data-cut-part={`${n > 1 ? 'Team' : 'Person'} ${who.name}`} style={over ? {left: f.x, top: f.y, height: f.h} : {left: f.x, top: f.mid, width: f.w}}>
    <span className="rc-se-faces">{who.faces.map((src, i) => <Img key={src} className="rc-se-face-img" src={src} alt="" style={{width: f.s, height: f.s, marginLeft: i ? -f.s * LAP : 0}}/>)}</span>
    <b>{who.name}</b>{over ? null : <small>{who.sub}</small>}
  </div>;
}
// ---- a copy's schedule (Increased Efficiency's schedule pill): it pops by the clock (`p.pop`), `p.k` times its size; placed by its top left corner, or (`right`, the
// mobile film) by the middle of its right edge. It says its name for the outline: sched-<id> ----
function Sched({id, name, p, right = false}) {
  const q = POP(clamp(p.pop));
  return <span className={`ev2-schedule rc-se-sched${right ? ' is-right' : ''}`} data-iq-target={`sched-${id}`} data-cut-part={`Schedule ${name}`}
    style={{left: p.x, top: p.y, opacity: clamp(p.pop / 0.6).toFixed(3), transform: `${right ? 'translate(-100%, -50%) ' : ''}scale(${(p.k * mix(0.85, 1, q)).toFixed(4)})`}}><Ico d="calendar" className="sec-se-ic"/>{p.text}</span>;
}

// ---- a web page edge to edge over the band: the web app's window with no border, corners or shadow (.rc-lo-board), the page in it a px for a px (the section's own window,
// StandardizingStage `WebWindow`, is 1110 px wide and pans its 1600 px page: here the whole page is seen). `part`: its name on the board All storyboards; `op`: how far it
// has come in over the page before ----
function Page({part = 'Board', label, op = 1, children}) {
  return <div className="iq2-report rc-lo-board" data-cut-part={part} style={{left: 0, top: 0, width: BOARD.w, height: BOARD.h, opacity: op < 1 ? op.toFixed(3) : undefined}}>
    <div className="iq2-report-page rc-lo-page" style={{transform: 'translateX(0px)', width: BOARD.w, height: BOARD.h}}><div className="iq-ol-page">
      <div className="ow-workspace iq-ow sec-pl sec-se-web" aria-label={label}>{children}</div>
    </div></div>
  </div>;
}
// the mission's side panel (the section's own; `open`: how far it is in) and the library page with it
const panelOf = (w, open) => <MissionSidePanel mission={OPENING} tab={w.tab} people={w.assigned} teams={w.assigned} open={open}/>;
const libraryOf = (w, open) => <Page label="Taskmaverick web: Missions, Main Library"><LibraryPage rows={ROWS} pulled={w.pulled} panel={panelOf(w, open)}/></Page>;

export default function StandardizingCut({words = null, hide = null, layout = null}) { // (`layout`: the variation's; 'narrator': the same film with the narrator's voice)
  const frame = useCurrentFrame(), config = useVideoConfig(), {fps} = config, stage = useRef(null), mobile = isMobile(config); // (a portrait picture: the mobile film, lib/remotion/mobileCore.mjs)
  const cut = useMemo(() => makeStandardizingCut(words ?? undefined, {layout}), [words, layout]), t = cut.planAt ? cut.planAt(frame / fps) : frame / fps;
  const s = cut.stateAt(t), f = s.flow, p = s.phone, w = s.web, o = s.over, tr = s.tree, T = MOB.tree;
  return <CutFrame cut={cut} t={t} hide={hide} stage={stage} over={<BoardMarks cut={cut} t={t} stage={stage} layer="web"/>}>
    {/* (the mobile film: the mobile stage, the one box the camera looks at: it never moves) */}
    {mobile && <MobileBox/>}
    {/* 1 · the Operations Manual and the five missions it is converted to, a purple line branching to each; the camera's move away from them is on the whole (`f.x`) */}
    {/* (the mobile film: the manual at the top, one arrow down, the five missions under it two a row: `MOB.flow`; it fades where it stands as the phone comes) */}
    {f.op > 0.001 && <Layer id="flow" op={f.op}>
      {mobile ? <>
        {f.lines.length > 0 && f.lines[0].p > 0.001 && <ArrowDown a={{from: MOB.flow.arrow.from, to: MOB.flow.arrow.to, op: f.lines[0].p}} s={MOB.arrow}/>}
        <Manual b={MOB.flow.book}/>
        {f.cards.map((c, i) => <Card key={c.id} c={{...c, ...MOB.flow.at(i), k: MOB.flow.k}} name={`Mission ${c.mission.title}`}/>)}
      </> : <div className="rc-se-pan" style={f.x ? {transform: `translateX(${f.x.toFixed(2)}px)`} : undefined}>
        {f.lines.map(l => (l.p > 0.001 ? <Fork key={l.id} l={l}/> : null))}
        <Manual b={f.book}/>
        {f.cards.map(c => <Card key={c.id} c={c} name={`Mission ${c.mission.title}`}/>)}
      </div>}
    </Layer>}
    {/* 2 to 6 · the phone, big, at the left of its words: its board, and the mission the cursor pressed opened in it */}
    {/* (the mobile film: the phone by itself, as tall as the stage: `MOB.phone`) */}
    {p.op > 0.001 && <Layer id="phone" op={p.op}>
      <TypesPhone p={p} x={mobile ? MOB.phone.x : p.x} y={mobile ? MOB.phone.y : p.y} k={mobile ? MOB.phone.k : p.k}/>
    </Layer>}
    {/* 7 to 9 · Missions › Main Library, edge to edge over the band, the mission's side panel sliding in; then the mission builder over it, the title typed in its field */}
    {/* (the mobile film: the page on a desktop first, then its smaller card, the side panel coming up in it as a sheet; the two phones take its place and it comes back;
        then the builder's card in its place. Its clock is the film's: the real seconds since the page came, `B.web`) */}
    {w.op > 0.001 && <Layer id="web" op={w.op}>
      {mobile ? <>
        <LibraryCard age={cut.since ? cut.since(t, cut.B.web) : t - cut.B.web} op={(1 - o.op) * (1 - w.builder)} rows={ROWS} pulled={w.pulled} sheet={w.panel} panel={panelOf(w, 1)}>{libraryOf({...w, pulled: null}, 0)}</LibraryCard>
        {w.builder > 0.001 && <BuilderCard op={w.builder} title={w.title}/>}
      </> : <>
        {libraryOf(w, w.panel)}
        {w.builder > 0.001 && <Page part="Mission builder" label="Taskmaverick web: Edit Mission" op={w.builder}><WebChrome tab="Main Library"/><Builder title={w.title}/></Page>}
      </>}
    </Layer>}
    {/* 8 · the two phones the mission is sent to, ON TOP OF THE PAGE (the page dimmed under them, its side panel not): each one's board, the mission popping at the bottom of
        Open, its face or faces on its island */}
    {/* (the mobile film: the two phones side by side in the card's place, at the product's own size: `MOB.over`; no shade: the card has gone) */}
    {o.op > 0.001 && <Layer id="people" op={o.op} className="rc-se-over">
      {!mobile && <div className="rc-se-shade" style={{width: OVER.room, height: BOARD.h}}/>}
      {o.phones.map((ph, i) => { const x = mobile ? MOB.over.xs[i] : ph.x, y = mobile ? MOB.over.y : ph.y, k = mobile ? MOB.over.k : ph.k;
        return <Fragment key={ph.who.id}>
          <Device x={x} y={y} k={k} name={`Phone ${ph.who.name}`}>
            <PhoneShell title={ph.who.board} tabs={[{label: `Open - ${ph.cards.length}`, active: true}, {label: 'Claimed - 0'}, {label: 'Closed - 1'}]}>
              {ph.cards.map(c => <BoardCard key={c.id} c={c}/>)}
            </PhoneShell>
          </Device>
          <IslandFaces who={ph.who} x={x} y={y} k={k}/>
        </Fragment>; })}
    </Layer>}
    {/* 9 to 11 · the mission's tree: the library's mission, its two copies, the purple line to each, who each copy is for at its card's right, its schedule under its card */}
    {/* (the mobile film: the library's mission at the top, its copies UNDER it one under the other, the line going down out of the source and into each, who each is for
        OVER its card in one line, its schedule at the right end of that line: `MOB.tree`) */}
    {tr.op > 0.001 && <Layer id="tree" op={tr.op}>
      {mobile ? <>
        {tr.copies.map((c, i) => (c.line.p > 0.001 ? <ForkDown key={`line-${c.who.id}`} l={{from: [T.bus, T.from], to: [T.rx - T.pad, T.ys[i] + T.h / 2], p: c.line.p}} s={MOB.arrow}/> : null))}
        <span className="rc-se-label is-mobile" data-cut-part="Label" style={{left: T.sx, top: T.sy - 28}}>{tr.label.text}</span>
        <Card c={{...tr.source, x: T.sx, y: T.sy, k: T.k}} name="Library mission"/>
        {tr.copies.map((c, i) => <Card key={c.card.id} c={{...c.card, x: T.rx, y: T.ys[i], k: T.k}} name={`Copy ${c.who.name}`}/>)}
        {tr.copies.map((c, i) => <Who key={`who-${c.who.id}`} who={c.who} f={{x: T.rx, y: T.ys[i] - T.row, h: T.row, s: T.face}} over/>)}
        {tr.copies.map((c, i) => (c.sched ? <Sched key={`sched-${c.who.id}`} id={c.who.id} name={c.who.name} p={{...c.sched, x: T.rx + T.w, y: T.ys[i] - T.row / 2, k: T.schedK}} right/> : null))}
      </> : <>
        {tr.copies.map(c => (c.line.p > 0.001 ? <Fork key={`line-${c.who.id}`} l={c.line}/> : null))}
        <span className="rc-se-label" data-cut-part="Label" style={{left: tr.label.x, top: tr.label.y}}>{tr.label.text}</span>
        <Card c={tr.source} name="Library mission"/>
        {tr.copies.map(c => <Card key={c.card.id} c={c.card} name={`Copy ${c.who.name}`}/>)}
        {tr.copies.map(c => <Who key={`who-${c.who.id}`} who={c.who} f={c.face}/>)}
        {tr.copies.map(c => (c.sched ? <Sched key={`sched-${c.who.id}`} id={c.who.id} name={c.who.name} p={c.sched}/> : null))}
      </>}
    </Layer>}
  </CutFrame>;
}
