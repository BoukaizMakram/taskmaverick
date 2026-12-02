'use client';
// The introduction to Taskmaverick, the Remotion film: a Remotion composition (1600 x 900 drawn, scaled to the video's size) made of the product's own pieces, each set by
// lib/remotion/introCut.mjs as a function of the time (why it is told this way: the top of that file). It is the first video of the landing page (components/LandingFilm.jsx:
// Remotion's Player) and is rendered to an MP4 by the Remotion project D:\Documents\Saas\videos (composition TM-Intro, TM-Intro-Narrator, TM-Intro-Narrator-Mobile).
// Props (Remotion's input props): `words`, the words retyped ({key: text}, lib/remotion/cutWords.mjs: the cut is made from them, `makeIntroCut`), `hide`, the key of a text being
// retyped, `layout` ('narrator': the same film with the narrator's voice).
// The frame, the title, the band, the cursor and the outlines are every cut's (components/remotion/CutParts.jsx); the pieces are the section films'
// (components/remotion/SectionParts.jsx: the product's phone and a Media mission paged inside it, a section's tab, a card on its own, an arrow, the avatar that takes a card) and
// the dashboards' (components/remotion/BoardParts.jsx, the Overview's board of components/sections/MonitoringStage.jsx with Live Oversight's rows). No piece is its own.
// Classes of its own: .rc-intro-* (components/remotion/IntroCut.css).
import {useMemo, useRef} from 'react';
import {Img, useCurrentFrame, useVideoConfig} from 'remotion';
import {CutFrame, MobileBox} from './CutParts';
import {Arrow, ArrowDown, Card, Device, Layer, LessonMission, Rider, Tab} from './SectionParts';
import {BoardMarks} from './BoardParts';
import PhoneShell from '../PhoneShell';
import MissionChip from '../MissionChip';
import {AVATAR} from '../sections/parts';
import {OverviewBoard, runRows} from '../sections/MonitoringStage'; // (the Overview's board given its rows as data, and its rows as they are `elapsed` s later)
import {ALERT, BOARD, CHAIN, JOBS, OPEN, PAN, PERSON, PHONE, SECT, WORKER, faceOn, makeIntroCut, phoneAt} from '@/lib/remotion/introCut.mjs';
import {BOARD_COLUMNS, oversightRows} from '@/lib/remotion/oversightCut.mjs'; // (Live Oversight's own Team Board: one location opened, its missions in steps of three)
import {mix} from '@/lib/remotion/cutCore.mjs';
import {CARD, DEVICE, MID} from '@/lib/remotion/sectionCore.mjs';
import {MOBILE, isMobile} from '@/lib/remotion/mobileCore.mjs';
import '../EfficiencyStoryDemo.css';       // (the films' shared pieces the sections' art leans on, as components/sections/SectionStage.jsx imports them)
import '../ImprovedQualityDemo.css';
import '../ImprovedQualityV2Demo.css';     // .iq2-report (the web window)
import '../LiveOversightDemo.css';         // .iq-ow-*, .iq-ol-page (the Overview)
import '../EfficiencyV2Demo.css';
import '../web/web.css';                   // .ow-* (the workspace)
import '../sections/sections.css';
import '../sections/sectionStyles';        // .sec-tr-face (a face on a phone), .sec-lm-* (the board's rows)
import './OversightCut.css';               // .rc-lo-board, .rc-lo-page: the page edge to edge, no border, corners or shadow
import './IntroCut.css';

const title = s => s[0].toUpperCase() + s.slice(1);

// ---- WHERE THINGS STAND. The horizontal film: the plan's own places (lib/remotion/introCut.mjs). THE MOBILE FILM (a vertical picture; the user's rule for every mobile film,
// 2026-11-23: "a view that doesn't zoom in and zoom out whatsoever", "use the vertical space ... if a mission is on the right in the desktop version, move it down"): the film is
// laid out in the mobile stage (`MobileBox`: the camera looks at that box and never moves), one thing under the other, scenes changing in place. The plan is the same: the same
// seconds, words, timers, opacities and pops; only the places are these (`WIDE`, `TALL`: the same shape) ----
const F = MOBILE.frame, centered = w => F.x + (F.w - w) / 2;
// a thing and what it raises: side by side with an arrow between them (the horizontal film), or one under the other with the arrow going down (the mobile film)
const stackOf = under => { const k = 2.1, gap = 104, w = CARD.w * k, top = CARD.h * k, x = centered(w), y = F.y + (F.h - (top + gap + under * k)) / 2; return {k, x, y, under: y + top + gap, mid: x + w / 2, from: y + top + 14, to: y + top + gap - 14}; };
const sideOf = L => ({k: L.k, x: L.left, y: MID.y - (CARD.h * L.k) / 2, rx: L.right, ry: L.y, from: [L.left + L.leftW + L.pad, MID.y], to: [L.right - L.pad, MID.y]});
const WIDE = {
  phone: {x: PHONE.x, y: PHONE.y, k: PHONE.k},
  chain: sideOf(CHAIN), alert: sideOf(ALERT),
  open: {x: OPEN.closed, y: OPEN.y, k: OPEN.k, slotY: OPEN.slotY},
  // the board's three sections: their tabs side by side, the one mission under the one it is in (`col`: how many sections it has crossed, 0 to 2)
  tabs: {k: SECT.k, at: i => ({x: SECT.colX(i), y: SECT.tabY}), card: col => ({x: SECT.x0 + SECT.pitch * col, y: SECT.cardY}), seat: SECT.seat},
};
const TALL = (() => {
  const phoneK = 1040 / DEVICE.h;                               // the phone by itself, 1040 px tall
  const k = 2, w = CARD.w * k, tab = 38 * k, gap = 16 * k, card = CARD.h * k, between = 24, top = F.y + (F.h - (tab + gap + JOBS.length * card + (JOBS.length - 1) * between)) / 2;
  // the three sections one under the other, each tab with room for the mission under it: the mission goes DOWN from one to the next
  const sk = 1.7, sw = CARD.w * sk, stab = 38 * sk, sgap = 14, scard = CARD.h * sk, room = 40, block = stab + sgap + scard, sy = F.y + (F.h - (3 * block + 2 * room)) / 2, sx = centered(sw);
  const a = stackOf(CARD.h), b = stackOf(CARD.ticket);
  return {
    phone: {x: centered(DEVICE.w * phoneK), y: F.y + (F.h - 1040) / 2, k: phoneK},
    chain: {k: a.k, x: a.x, y: a.y, rx: a.x, ry: a.under, down: a}, alert: {k: b.k, x: b.x, y: b.y, rx: b.x, ry: b.under, down: b},
    open: {x: centered(w), y: top, k, slotY: i => top + tab + gap + i * (card + between)},
    tabs: {k: sk, at: i => ({x: sx, y: sy + i * (block + room)}), card: col => ({x: sx, y: sy + stab + sgap + col * (block + room)}), seat: {x: sx - 84 - 26, y: sy + stab + sgap + (scard - 84) / 2, s: 84}},
  };
})();

// ---- whose phone it is: the person's face ON the phone, over its island (as the films with a phone have it): `f` {x, y, s}, the avatar's own picture ----
function Face({f, name, src, op = 1}) {
  return <div className="sec-tr-face rc-intro-face" data-cut-part={`Person ${name}`} style={{left: f.x, top: f.y, width: f.s, opacity: op < 1 ? op.toFixed(3) : undefined}}><Img className="adx-avatar" src={src} alt="" style={{width: f.s, height: f.s}}/></div>;
}
// ---- a thing and what it raises (scene 3: the failed audit and its lesson; scene 6: the late mission and its alert ticket): `left` and `right`, the plan's cards; `arrow`, how
// much of the arrow is seen; `at`, where they stand (`WIDE` / `TALL`); `shift`, px to the right (the left card comes in with the camera) ----
function Raise({id, op, left, right, arrow, at, shift = 0, pill = 1}) {
  const place = (c, x, y) => ({...c, x, y, k: at.k});
  return <Layer id={id} op={op}>
    {arrow > 0.001 && (at.down ? <ArrowDown a={{from: [at.down.mid, at.down.from], to: [at.down.mid, at.down.to], op: arrow}} s={1.7}/> : <Arrow a={{from: at.from, to: at.to, op: arrow}}/>)}
    <Card c={place(left, at.x + shift, at.y)} name={`Mission ${left.mission.title}`} pill={pill}/>
    {right && <Card c={place(right, at.rx, at.ry)} name={right.mission.kind === 'Ticket' ? 'Alert ticket' : `Mission ${right.mission.title}`}/>}
  </Layer>;
}

export default function IntroCut({words = null, hide = null, layout = null}) { // (`layout`: 'narrator': the same film with the narrator's voice)
  const frame = useCurrentFrame(), config = useVideoConfig(), {fps} = config, stage = useRef(null), mobile = isMobile(config), W = mobile ? TALL : WIDE; // (a portrait picture: the mobile film, lib/remotion/mobileCore.mjs)
  const cut = useMemo(() => makeIntroCut(words ?? undefined, {layout}), [words, layout]), t = cut.planAt ? cut.planAt(frame / fps) : frame / fps;
  const s = cut.stateAt(t), ph = s.phone, o = s.open, j = s.job, b = s.board;
  // 1 to 3 · the phone: where it is (the horizontal film: it goes off to the left with the camera; the mobile film: it fades where it is)
  const at = phoneAt({...W.phone, x: W.phone.x - (mobile ? 0 : PAN * ph.pan)}, ph.pin);
  // 4, 5 · the first mission: from its place in the Open section to the board's, then from one section to the next
  const jobAt = j && (() => { const a = {x: W.open.x, y: W.open.slotY(0)}, z = W.tabs.card(j.col); return {...j, x: mix(a.x, z.x, j.sect), y: mix(a.y, z.y, j.sect), k: mix(W.open.k, W.tabs.k, j.sect)}; })();
  // 7 · the dashboard's rows at this second: they change with the whole seconds, not with every picture
  const rows = useMemo(() => runRows(oversightRows(true), {elapsed: b.elapsed}), [b.elapsed]);
  return <CutFrame cut={cut} t={t} hide={hide} stage={stage} over={<BoardMarks cut={cut} t={t} stage={stage} layer="board"/>}>
    {mobile && <MobileBox/>}
    {/* 1 to 3 · Anna F's phone (her face on its island): her lessons posted on her Personal Board; the first one opened INSIDE the phone, over the board (`overlay`), paged as
        the real software pages a Media mission. The phone, with all that is in it, is one piece on a storyboard; her face is another */}
    {ph.op > 0.001 && <Layer id="phone" className="rc-intro-phone">
      <Device x={at.x} y={at.y} k={at.k} op={ph.op} name={`Phone ${PERSON.name}`}>
        <PhoneShell title="Personal Board" tabs={ph.tabs} overlay={ph.mission ? <LessonMission m={ph.mission}/> : null}>
          {ph.cards.map(c => <div key={c.id} className={`es-phone-mission sec-phone-card${c.pressed ? ' is-pressed' : ''}`} data-iq-target={c.id} style={{opacity: Math.min(1, c.pop * 1.6), transform: `scale(${(0.86 + 0.14 * c.pop).toFixed(4)})`}}>
            <MissionChip kind="Media" title={c.title} points={5} date="09-23-26" time="08:00 AM" pillTime={c.pill}/>
          </div>)}
        </PhoneShell>
      </Device>
      <Face f={faceOn(at)} name={PERSON.name} src={AVATAR[PERSON.who]} op={ph.op}/>
    </Layer>}
    {/* 3 · the failed audit (Ben R's, its own avatar on it) and the lesson it triggers at its right, the purple arrow between them */}
    {s.chain.op > 0.001 && <Raise id="chain" op={s.chain.op} at={W.chain} shift={mobile ? 0 : PAN * s.chain.come} arrow={s.chain.arrow}
      left={{...s.chain.audit, mission: {...s.chain.audit.mission, avatar: AVATAR[WORKER.who]}}} right={s.chain.raised}/>}
    {/* 4 · the Open section of the team board by itself: its tab, and the missions that stay behind when the board's three sections come */}
    {o.op > 0.001 && <Layer id="open" op={o.op}>
      <Tab x={W.open.x} y={W.open.y} k={W.open.k} label={`Open - ${o.count}`} name="Column Open"/>
      {o.chips.map(c => <Card key={c.id} c={{...c, x: W.open.x, y: W.open.slotY(c.slot), k: W.open.k}} name={`Mission ${c.mission.title}`}/>)}
    </Layer>}
    {/* 5 · the board's three sections, their tabs only (the mobile film: one under the other) */}
    {s.tabs.op > 0.001 && <Layer id="tabs" op={s.tabs.op} group="Sections">
      {s.tabs.list.map((x, i) => <Tab key={x.status} {...W.tabs.at(i)} k={W.tabs.k} label={`${title(x.status)} - ${x.n}`} name={`Column ${title(x.status)}`}/>)}
    </Layer>}
    {/* 4, 5 · the first mission, posted in Open, then claimed and closed (`is-bare`: the card's own avatar keeps the performer's place and is never seen: Ben R's sits there) */}
    {jobAt && s.cards.op > 0.001 && <Layer id="cards" op={s.cards.op} className="is-bare">
      <Card c={{...jobAt, mission: {...jobAt.mission, avatar: jobAt.mission.claimed ? AVATAR[WORKER.who] : null}}} name={`Mission ${jobAt.mission.title}`}/>
    </Layer>}
    <Rider face={s.face} seat={W.tabs.seat} src={AVATAR[WORKER.who]} on={'[data-rc-layer="cards"] [data-sec-chip="job"] .chip'}/>
    {/* 6 · the mission nobody took (its timer orange, then red) and the alert ticket it raises */}
    {s.late.op > 0.001 && <Raise id="late" op={s.late.op} at={W.alert} arrow={s.late.arrow} left={s.late.card} right={s.late.ticket} pill={s.late.card.pillPop}/>}
    {/* 7 · the web dashboard, edge to edge over the band: Live Oversight's Team Board, one location opened, its timers running (in a mobile film the board draws its smaller
        card by itself: components/remotion/CompactBoard.jsx). It says its name for `BoardMarks` (`data-rc-layer`) */}
    {b.op > 0.001 && <div className="iq2-report rc-lo-board" data-cut-part="Board" style={{left: 0, top: 0, width: BOARD.w, height: BOARD.h, opacity: b.op < 1 ? b.op : undefined}}>
      <div className="iq2-report-page rc-lo-page" data-rc-layer="board" style={{height: BOARD.h, width: 1620}}>
        <div className="iq-ol-page"><OverviewBoard board="Team Board" view="Running" groupBy="Unit" tools="running" columns={BOARD_COLUMNS} rows={rows}/></div>
      </div>
    </div>}
  </CutFrame>;
}
