'use client';
// Meal & Rest Breaks, the Remotion cut: a Remotion composition (1600 x 900 drawn, scaled to the video's size) made of the product's own pieces, each set by
// lib/remotion/breaksCut.mjs as a function of the time (why it is told this way: the top of that file). To be played on the All videos page by Remotion's Player
// (components/StoryboardRemotionCut.jsx) once meal-rest-breaks-v2 has the look `remotion`, and rendered to an MP4 by the Remotion project D:\Documents\Saas\videos (composition
// BK-Cut; BK-Cut-Narrator is the same film with the narrator's voice). Written, NOT looked at or played.
// Props (Remotion's input props): `words`, the words retyped ({key: text}, lib/remotion/cutWords.mjs: the cut is made from them, `makeBreaksCut`), `hide`, the key of the text
// being retyped, `layout` ('narrator': the same film with the narrator's voice).
// The frame, the title, the words, the cursor and the outlines are every cut's (components/remotion/CutParts.jsx); the layer, the cards and the avatar that takes a card are the
// section films' (components/remotion/SectionParts.jsx); the tablet is the cuts' (components/remotion/MotionBoard.jsx); a web board's outlines and its rows unfolding are every
// dashboard's (components/remotion/BoardParts.jsx). The art, one layer a kind of scene, each over the one before:
//   room     the break area's photograph (a card with round corners), the break board's tablet on its wall
//   tablet   THE BREAK BOARD ON ITS TABLET (the display the story is about): on the picture's wall first, then whole; its cards glide and pop by the clock, its timers run
//   riders   the avatars that take a break to Claimed and sit on it where the name is (Anna F, then Ben R), and Anna F's closing hers
//   tree     Anna F's break on its own card and what it raises at its right, one under the other (the alert ticket, the written notice, the training), a purple line
//            branching to each, the person a mission is for a face at its card's right
//   page     the two web pages, edge to edge over the band: the Team Board (the Overview's board with the film's own rows) and the Break Compliance report (the section's
//            page in its `bare` way)
// On the board All storyboards every piece is a layer of its own (`data-cut-part`). Classes of its own: .rc-bk-* (components/remotion/BreaksCut.css).
// IN THE MOBILE FILM (a vertical picture, `isMobile`) the same pieces, in the same states at the same seconds, are laid out in the mobile stage, one thing under the other:
// `MOB` below; the Team Board is then its smaller card by itself (components/remotion/CompactBoard.jsx) and the report its own (components/remotion/BreaksReportCard.jsx).
// The horizontal film has its places from the plan: every mobile place is behind `mobile`.
import {useMemo, useRef} from 'react';
import {Img, useCurrentFrame, useVideoConfig} from 'remotion';
import {CutFrame, MobileBox} from './CutParts';
import {MotionTablet, running} from './MotionBoard';
import {Card, Layer, Rider} from './SectionParts';
import {BoardMarks, RowsFold} from './BoardParts';
import BreaksReportCard from './BreaksReportCard'; // (the report's smaller card: the mobile film only)
import BreaksStage from '../sections/BreaksStage';
import {OverviewBoard, runRows} from '../sections/MonitoringStage';
import {BOARD, BOARD_TITLE, PEOPLE, PHOTO, RIDES, ROOM, SEAT, TEAM_COLUMNS, TEAM_PAGE_W, breaksRows, makeBreaksCut, wallTabOf} from '@/lib/remotion/breaksCut.mjs';
import {POP, clamp, mix} from '@/lib/remotion/cutCore.mjs';
import {CARD, tabletLayout} from '@/lib/remotion/sectionCore.mjs';
import {TABLET as TABLET_PX} from '@/lib/remotion/efficiencyCut.mjs'; // (the tablet as the site draws it: its box and its frame in it, for the mobile film's tablet)
import {MOBILE, isMobile} from '@/lib/remotion/mobileCore.mjs';
import '../EfficiencyStoryDemo.css';       // (the films' shared pieces the sections' art leans on, as components/sections/SectionStage.jsx imports them)
import '../ImprovedQualityDemo.css';       // .iq-ur (the report's page)
import '../ImprovedQualityV2Demo.css';     // .iq2-report (the web window)
import '../LiveOversightDemo.css';         // .iq-ow-*, .iq-ol-page (the Overview), .iq-dr-* (the report's table)
import '../EfficiencyV2Demo.css';
import '../web/web.css';                   // .ow-* (the workspace)
import '../sections/sections.css';
import '../sections/sectionStyles';        // .sec-lm-* (the Overview's board), .sec-br-* (the section's own), .sec-tr-face
import './OversightCut.css';               // .rc-lo-board, .rc-lo-page: a web page edge to edge, no border, corners or shadow
import './BreaksCut.css';

const PURPLE = '#7b3cf0'; // (the arrows of the flows: components/sections/parts.jsx)
const round = n => Math.round(n * 100) / 100;

// THE MOBILE FILM (a vertical picture; the user, 2026-11-23: "a view that doesn't zoom in and zoom out whatsoever", "use the vertical space instead of just using the horizontal
// one, so that if a mission ... is on the right in the desktop version ... move it down", "I want you to make sure everything looks good"; written, the places checked as
// numbers, NOT looked at): the film is laid out in the mobile stage (`MobileBox`: the camera looks at that box, x 370 to 1230 and y 6 to 1106 of the film's px, and never
// moves). The plan is the horizontal film's: the same seconds, words and states; only where things stand changes, here (`MOB`, the film's px). A scene changes where it stands:
// the layers fade over each other; nothing is pushed in, nothing slides to a side.
//   room    the picture WHOLE, as wide as the stage (860 x 743), in the stage's middle, the tablet live on its wall; it fades as the tablet comes (no push-in)
//   tablet  the tablet as wide as the stage (its black frame 860 x 617), in the stage's middle; the avatars pop OVER it (`seat`: over the right end of its Open column) and
//           come straight down to their card
//   tree    ONE THING UNDER THE OTHER: Anna F's break at the top (`k` 2: 668 x 258), what it raises UNDER it, further in as a tree's rows are: the alert ticket (668 x 464)
//           by itself; then, as the next words come, it goes and the written notice and the training take its room, one under the other, the person each is for OVER its card,
//           avatar and name in one line (`row` px kept over each card). The purple line goes DOWN out of the break and turns into each (`ForkDown`)
//   page    the Team Board is its smaller card (CompactBoard: the desktop first, then the card; never scrolled); the report its own card (BreaksReportCard), the same way
const MOB = (() => {
  const F = MOBILE.frame;
  const rk = F.w / PHOTO.w, rh = PHOTO.h * rk, room = {x: F.x, y: F.y + (F.h - rh) / 2, k: rk, w: F.w, h: rh};
  const tw = F.w * TABLET_PX.w / TABLET_PX.frame.w, tk = tw / TABLET_PX.w, top = F.y + (F.h - TABLET_PX.frame.h * tk) / 2; // (the tablet's box, so that its frame is as wide as the stage; `top`: its frame's)
  const tablet = {x: F.x - TABLET_PX.frame.x * tk, y: top - TABLET_PX.frame.y * tk, w: tw};
  // an avatar's seat over the tablet: its middle over the place it goes to on the first card of Open (the card's right edge: components/remotion/SectionParts.jsx Rider)
  const L = tabletLayout({tab: tablet, col: 0}), s = 96, seat = {x: L.slot(0).x + 0.96 * CARD.w * L.k - s / 2, y: top - 22 - s, s};
  const k = 2, w = CARD.w * k, h = CARD.h * k, th = CARD.ticket * k, pad = 12, face = 48, row = 60, gap = 100, between = 28, side = 20;
  const sy = F.y + (F.h - (h + gap + 2 * (row + h) + between)) / 2, sx = F.x + side, rx = F.x + F.w - side - w, under = sy + h + gap;
  const tree = {k, w, h, pad, face, sx, sy, rx, bus: (sx + rx) / 2, from: sy + h + pad, ys: [under, under + row, under + 2 * row + h + between], hs: [th, h, h], row};
  return {room, wall: wallTabOf(room), tablet, seat, tree, arrow: 1.7}; // (`arrow`: how many times bigger the lines are drawn, as the cards are)
})();

// ---- the break area's photograph: a card with round corners (`box` {w, h}), the picture in it from its top left (`pic` {w, h}: its top part is what the card shows), placed and
// scaled from its top left corner (`z`: it pushes in to its tablet in the horizontal film) ----
function Room({x, y, z = 1, op = 1, box, pic}) {
  return <div className="rc-bk-room" data-cut-part="Picture" style={{width: box.w, height: box.h, transform: `translate(${x.toFixed(2)}px, ${y.toFixed(2)}px) scale(${z.toFixed(4)})`, opacity: op < 1 ? op.toFixed(3) : undefined}}>
    <Img src={PHOTO.src} alt="" style={{width: pic.w, height: pic.h}}/>
  </div>;
}

// ---- a person a card is for: the avatar's own picture, `f.s` px, its top left at x, y, its name under it; it pops with its card (`f.pop`). `over`: the MOBILE film's way,
// the avatar and its name side by side in one line, standing OVER its card at its left (`.rc-bk-face.is-over`) ----
function Face({f, over = false}) {
  const pop = f.pop ?? 1;
  return <div className={`sec-tr-face rc-bk-face${over ? ' is-over' : ''}`} data-cut-part={`Person ${f.name}`} style={{left: f.x, top: f.y, width: f.s, opacity: clamp(pop / 0.6).toFixed(3), transform: pop < 1 ? `scale(${mix(0.6, 1, POP(clamp(pop))).toFixed(4)})` : undefined}}>
    <Img className="adx-avatar" src={f.src} alt="" style={{width: f.s, height: f.s}}/><b>{f.name}</b>
  </div>;
}

// ---- the purple line out of the break to a card it raises: out of the break (`l.from`), along to where the lines branch (`l.bus`: an x), up or down to the card's level, into
// the card's left edge (`l.to`); drawn like a trim path as the card comes (`l.p`), its head once it is there. Its own svg, the picture's size ----
function Fork({l, op = 1}) {
  const [x1, y1] = l.from, [x2, y2] = l.to, b = l.bus;
  return <svg className="rc-bk-lines" data-cut-part="Arrow" viewBox="0 0 1600 900" fill="none" stroke={PURPLE} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={op < 1 ? {opacity: op.toFixed(3)} : undefined}>
    <path d={`M${round(x1)} ${round(y1)}L${round(b)} ${round(y1)}L${round(b)} ${round(y2)}L${round(x2)} ${round(y2)}`} pathLength="1" strokeDasharray="1" strokeDashoffset={(1 - l.p).toFixed(4)} strokeWidth="3"/>
    {l.p > 0.96 && <path d={`M${round(x2 - 18)} ${round(y2 - 10)}L${round(x2)} ${round(y2)}L${round(x2 - 18)} ${round(y2 + 10)}`} strokeWidth="4.5" opacity={((l.p - 0.96) / 0.04).toFixed(3)}/>}
  </svg>;
}
// ---- THE MOBILE FILM's line to a card that stands UNDER the break (the user, 2026-11-23: "if a mission ... is on the right in the desktop version ... move it down"): DOWN
// out of the break's bottom (`l.from`: [x, y]), straight down to the card's level, then into the card's left edge (`l.to`), which is further in than the line; drawn like a
// trim path as the card comes (`l.p`), its head once it is there; `s` times as thick as the horizontal film's (the cards are bigger). The same svg ----
function ForkDown({l, s = 1, op = 1}) {
  const [x1, y1] = l.from, [x2, y2] = l.to;
  return <svg className="rc-bk-lines" data-cut-part="Arrow" viewBox="0 0 1600 900" fill="none" stroke={PURPLE} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={op < 1 ? {opacity: op.toFixed(3)} : undefined}>
    <path d={`M${round(x1)} ${round(y1)}L${round(x1)} ${round(y2)}L${round(x2)} ${round(y2)}`} pathLength="1" strokeDasharray="1" strokeDashoffset={(1 - l.p).toFixed(4)} strokeWidth={3 * s}/>
    {l.p > 0.96 && <path d={`M${round(x2 - 18 * s)} ${round(y2 - 10 * s)}L${round(x2)} ${round(y2)}L${round(x2 - 18 * s)} ${round(y2 + 10 * s)}`} strokeWidth={4.5 * s} opacity={((l.p - 0.96) / 0.04).toFixed(3)}/>}
  </svg>;
}

// ---- the web app's Overview › Team Board › Running, edge to edge over the band: the Overview's own board (components/sections/MonitoringStage.jsx `OverviewBoard`: in a
// mobile film it draws its smaller card by itself) with the film's rows as they are at that second; no border, corners or shadow (.rc-lo-board). One piece on the board All
// storyboards: "Board" ----
function TeamBoard({rows}) {
  return <div className="iq2-report rc-lo-board" data-sec-part="Report" data-cut-part="Board" style={{left: 0, top: 0, width: BOARD.w, height: BOARD.h}}>
    <div className="iq2-report-page rc-lo-page" style={{height: BOARD.h, width: TEAM_PAGE_W}}>
      <div className="iq-ol-page"><OverviewBoard board="Team Board" view="Running" tools="running" groupBy="Team" columns={TEAM_COLUMNS} rows={rows}/></div>
    </div>
  </div>;
}

// the tablet's boards (lib/remotion/breaksCut.mjs `boardsOf`: each a list of missions and what makes its timers run), with their timers RUNNING (components/remotion/MotionBoard.jsx
// `running`); the same objects each frame, made for a cut once
const boardsOf = cut => Object.fromEntries(Object.entries(cut.boards).map(([name, b]) => [name, running(b.list, b.runs)]));

export default function BreaksCut({words = null, hide = null, layout = null}) { // (`layout`: the variation's; 'narrator': the same film with the narrator's voice)
  const frame = useCurrentFrame(), config = useVideoConfig(), {fps} = config, stage = useRef(null), mobile = isMobile(config); // (a portrait picture: the mobile film, lib/remotion/mobileCore.mjs)
  const cut = useMemo(() => makeBreaksCut(words ?? undefined, {layout}), [words, layout]), t = cut.planAt ? cut.planAt(frame / fps) : frame / fps, boards = useMemo(() => boardsOf(cut), [cut]);
  const s = cut.stateAt(t), rm = s.room, tb = s.tablet, rd = s.riders, tr = s.tree, w = s.web, rp = s.report, T = MOB.tree;
  // (THE MOBILE FILM, `MOB`: the same pieces in the same states, where the mobile stage has them, each coming and going by a fade where it stands. The horizontal film: the
  // plan's own places and moves)
  const roomOp = mobile ? rm.fade : rm.op, tabletOp = mobile ? tb.op * tb.grow : tb.op, ridersOp = mobile ? rd.op * tb.grow : rd.op, webOp = mobile ? w.op * (1 - w.out) : w.op;
  const src = mobile ? {...tr.src, x: T.sx, y: T.sy, k: T.k, op: tr.src.in} : tr.src;
  // the Team Board's rows at this second: they change with the whole seconds and with the team that is opened, not with every picture
  const rows = useMemo(() => runRows(breaksRows(w.opened), {elapsed: w.elapsed}), [w.elapsed, w.opened]);
  return <CutFrame cut={cut} t={t} hide={hide} stage={stage} over={<BoardMarks cut={cut} t={t} stage={stage}/>}>
    {/* (the mobile film: the mobile stage, the one box the camera looks at: it never moves) */}
    {mobile && <MobileBox/>}
    {/* 1 · the break area's photograph. The horizontal film: its card in the middle of the room, pushing in to its tablet as it goes (the tablet on its wall is the tablet of
        the next layer). The mobile film: the picture whole, as wide as the stage, with a tablet of its own on its wall, which goes with it */}
    {roomOp > 0.001 && <Layer id="room" op={mobile ? roomOp : 1} className="rc-bk-z1">
      {mobile ? <>
        <Room x={MOB.room.x} y={MOB.room.y} box={{w: MOB.room.w, h: MOB.room.h}} pic={{w: MOB.room.w, h: MOB.room.h}}/>
        <div data-bk-wall="" data-cut-part="Wall tablet" data-cut-box=".rc-device"><MotionTablet tab={MOB.wall} title={BOARD_TITLE} to={boards.base} elapsed={tb.elapsed}/></div>
      </> : <Room x={rm.x} y={rm.y} z={rm.z} op={rm.op} box={{w: ROOM.w, h: ROOM.h}} pic={{w: PHOTO.w * ROOM.k, h: PHOTO.h * ROOM.k}}/>}
    </Layer>}
    {/* 1 to 3, 7 to 9 · THE BREAK BOARD ON ITS TABLET (one piece on the board All storyboards): on the picture's wall, then whole (the horizontal film: it comes off the wall
        in one move; the mobile film: it fades in, as wide as the stage). `is-riding-*`: a card whose avatar is the film's own; `is-lifted`: Anna F's break has left the board
        for the tree (the horizontal film, where the tree's card starts on it) */}
    {tabletOp > 0.001 && <Layer id="tablet" op={tabletOp} part="Tablet" box=".rc-device" className={`rc-bk-tablet rc-bk-z2${tb.riding.lunch ? ' is-riding-lunch' : ''}${tb.riding.rest ? ' is-riding-rest' : ''}${!mobile && tb.lifted ? ' is-lifted' : ''}`}>
      <div {...(mobile ? null : {'data-bk-wall': ''})}><MotionTablet tab={mobile ? MOB.tablet : tb.tab} title={BOARD_TITLE} to={boards[tb.to]} from={boards[tb.from]} p={tb.p} pops={tb.pops ?? null} elapsed={tb.elapsed}/></div>
    </Layer>}
    {/* 2, 3, 9 · the avatars that take a break: each pops at its seat (at the tablet's left; the mobile film: over the tablet), goes straight to its card's edge, goes with
        the card to the next column and sits where the name is; Anna F's closes hers the same way. Placed each frame on its card, measured (SectionParts `Rider`), so they are
        drawn AFTER the tablet */}
    {ridersOp > 0.001 && <Layer id="riders" op={ridersOp} className="rc-bk-z3">
      <Rider face={rd.anna} seat={mobile ? MOB.seat : SEAT} src={PEOPLE.anna.src} on={RIDES.anna}/>
      <Rider face={rd.ben} seat={mobile ? MOB.seat : SEAT} src={PEOPLE.ben.src} on={RIDES.ben}/>
    </Layer>}
    {/* 4 to 6 · ONE TREE: Anna F's break on its own card (lifted out of the tablet), what it raises, the lines to them, the person each mission is for */}
    {/* (the mobile film: the break at the top, what it raises UNDER it: the alert ticket by itself, which goes as the next words come (`clear`); then the written notice and
        the training in its room, one under the other, Anna F OVER each card: `MOB.tree`) */}
    {tr.op > 0.001 && <Layer id="tree" op={tr.op} className="rc-bk-z4">
      {mobile ? <>
        {tr.raised.map((r, i) => (r.line.p > 0.001 ? <ForkDown key={`line-${r.id}`} l={{from: [T.bus, T.from], to: [T.rx - T.pad, T.ys[i] + T.hs[i] / 2], p: r.line.p}} s={MOB.arrow} op={i === 0 ? 1 - tr.clear : 1}/> : null))}
        <Card c={src} name="Mission Lunch Break 30 min"/>
        {tr.raised.map((r, i) => (i === 0 && tr.clear > 0.999 ? null : <Card key={r.id} c={{...r.card, x: T.rx, y: T.ys[i], k: T.k, op: i === 0 ? 1 - tr.clear : 1}} name={r.name}/>))}
        {tr.raised.map((r, i) => (r.face ? <Face key={`face-${r.id}`} f={{...r.face, x: T.rx, y: T.ys[i] - T.row + 4, s: T.face}} over/> : null))}
      </> : <>
        {tr.raised.map(r => (r.line.p > 0.001 ? <Fork key={`line-${r.id}`} l={r.line}/> : null))}
        <Card c={src} name="Mission Lunch Break 30 min"/>
        {tr.raised.map(r => <Card key={r.id} c={r.card} name={r.name}/>)}
        {tr.raised.map(r => (r.face ? <Face key={`face-${r.id}`} f={r.face}/> : null))}
      </>}
    </Layer>}
    {/* 10, 11 · the two web pages, edge to edge over the band, in ONE layer ("page": what the cursor presses and what is outlined on either is found in it): the Team Board,
        its opened team's rows unfolding by the clock (BoardParts `RowsFold`, put after the board, in its box); then the Break Compliance report over it, the opened person's
        breaks unfolding (the section's page in its `bare` way) */}
    {/* (the mobile film: the Team Board is its smaller card by itself, CompactBoard.jsx; the report its own card, with the page itself as its desktop, by the real seconds
        since it came: BreaksReportCard.jsx. The two cards do not cover each other: the board goes as the report comes) */}
    {(webOp > 0.001 || rp.op > 0.001) && <div className="rc-bk-web" data-rc-layer="page">
      {webOp > 0.001 && <div className="rc-bk-sheet" style={webOp < 1 ? {opacity: webOp.toFixed(3)} : undefined}>
        <TeamBoard rows={rows}/>
        <RowsFold open={w.fold.open} rows={w.fold.rows}/>
      </div>}
      {rp.op > 0.001 && <div className="rc-bk-sheet" style={rp.op < 1 ? {opacity: rp.op.toFixed(3)} : undefined}>
        {mobile
          ? <BreaksReportCard age={cut.since ? cut.since(t, cut.B.report) : t - cut.B.report} fold={rp.fold}><BreaksStage state={{view: 'report', fold: {open: rp.fold.open, p: 0}}} bare={BOARD}/></BreaksReportCard>
          : <BreaksStage state={{view: 'report', fold: rp.fold}} bare={BOARD}/>}
      </div>}
    </div>}
  </CutFrame>;
}
