'use client';
// Content Adaptation, the Remotion cut: a Remotion composition (1600 x 900 drawn, scaled to the video's size) made of the section's own pieces and the films' shared ones, each
// set by lib/remotion/adaptationCut.mjs as a function of the time (why it is told this way: the top of that file). Written 2026-11-24, NOT looked at or played; it is not
// registered yet (lib/remotion/cuts.mjs, components/remotion/index.js: someone else's), so nothing plays it.
// Props (Remotion's input props): `words`, the words retyped ({key: text}, lib/remotion/cutWords.mjs: the cut is made from them, `makeAdaptationCut`), `hide`, the key of the
// text being retyped, `layout` ('narrator': the same film with the narrator's voice).
// The frame, the title, the words, the cursor and the outlines are every cut's (components/remotion/CutParts.jsx); the layer, the cards and THE PHONE are the section films'
// (components/remotion/SectionParts.jsx); a state, a schedule, the mission in a state and the Units page are the section's own (components/sections/AdaptationStage.jsx: the
// pieces it exports for this film). The art, a layer a kind of thing:
//   map        THE TREE: the library's Meal & Rest Breaks card and its name, a purple line down to each state, the two states (their outlines, white until the mission is
//              there), under each its mission's card and its schedule in its own time zone
//   phone-tx   Texas's phone (`Device` round a PhoneShell), over Texas's column of the tree: the mission opened in it (the section's Mission Details, as wide as the phone's
//   phone-ca   screen: `IN_PHONE`, in a `.rc-sp-inphone` box), its guide written rule by rule; the state, small, on its island. California's the same, over its own column
//   web        the web app's Units page, edge to edge over the band (the section's page in its `bare` way), its State, County and City columns from left to right
// On the board All storyboards every piece is a layer of its own (`data-cut-part`). Classes of its own: .rc-ca-* (components/remotion/AdaptationCut.css).
// IN THE MOBILE FILM (a vertical picture, `isMobile`) the same pieces, in the same states at the same seconds, are laid out in the mobile stage, one thing under the other:
// `MOB` below; the Units page is then its smaller card (components/remotion/AdaptationUnitsCard.jsx).
import {useMemo, useRef} from 'react';
import {Img, useCurrentFrame, useVideoConfig} from 'remotion';
import {CutFrame, MobileBox} from './CutParts';
import {Card, Device, Layer} from './SectionParts';
import AdaptationUnitsCard from './AdaptationUnitsCard'; // (the Units page's smaller card: the mobile film only)
import PhoneShell from '../PhoneShell';
import AdaptationStage, {ADAPTATION_LAND, ADAPTATION_MISSION, ADAPTATION_STATES, SchedulePill, StateShape, UnitsBoard, stateBox} from '../sections/AdaptationStage';
import {BOARD, IN_PHONE, ISLAND, UNIT_ORDER, makeAdaptationCut} from '@/lib/remotion/adaptationCut.mjs';
import {POP, clamp, mix} from '@/lib/remotion/cutCore.mjs';
import {CARD, DEVICE} from '@/lib/remotion/sectionCore.mjs';
import {MOBILE, isMobile} from '@/lib/remotion/mobileCore.mjs';
import '../EfficiencyStoryDemo.css';       // (the films' shared pieces the sections' art leans on, as components/sections/SectionStage.jsx imports them)
import '../ImprovedQualityDemo.css';
import '../ImprovedQualityV2Demo.css';     // .iq2-report (the web window), .iq2-mission (the mission's panel)
import '../LiveOversightDemo.css';         // .iq-ow-* (the web app's tables)
import '../EfficiencyV2Demo.css';          // .ev2-schedule (a schedule's pill)
import '../web/web.css';                   // .ow-* (the workspace)
import '../sections/sections.css';
import '../sections/sectionStyles';        // .sec-ca-* (the states, the schedules, the Units page), .sec-se-* (the web pages the Knowledge sections share)
import './OversightCut.css';               // .rc-lo-board, .rc-lo-page: a web page edge to edge, no border, corners or shadow
import './AdaptationCut.css';

const PURPLE = '#7b3cf0'; // (the arrows of the flows: components/sections/parts.jsx)
const TABS = [{label: 'Open - 1', active: true}, {label: 'Claimed - 0'}, {label: 'Closed - 0'}]; // (the board behind what is opened: the one mission posted, Open)
const LIBRARY = 'Missions › Main Library'; // (where the mission is kept: the web app's Missions page and its tab, as the section's art names it)
const BADGE = 92;                        // a state on its phone's island: its height, for a phone seen at its own size
const STATE = Object.fromEntries(ADAPTATION_STATES.map(st => [st.id, st])); // (the section's own: a state's name, color, schedule)
const round = n => Math.round(n * 100) / 100;
// a card's mission: the section's own Meal & Rest Breaks, Open (only its Timer, no execution timer, nobody's name), its Timer as the clock has it
const missionOf = (pill, time = '09:00 AM') => ({kind: ADAPTATION_MISSION.kind, points: ADAPTATION_MISSION.points, title: ADAPTATION_MISSION.title, who: null, exec: null, pill, tone: 'green', date: '09-23-26', time});

// THE MOBILE FILM (a vertical picture; the user, 2026-11-23: "a view that doesn't zoom in and zoom out whatsoever", "use the vertical space instead of just using the horizontal
// one, so that if a mission ... is on the right in the desktop version ... move it down", "I want you to make sure everything looks good"; written, NOT looked at): the film is
// laid out in the mobile stage (`MobileBox`: the camera looks at that box, x 370 to 1230 and y 6 to 1106 of the film's px, and never moves). The plan is the horizontal film's:
// the same seconds, words and states; only where things stand changes, here (`MOB`, the film's px). A scene changes where it stands (a fade); nothing slides to a side.
//   map     ONE THING UNDER THE OTHER: the library's card on top, at the stage's left (`sk` 1.9: 635 x 245), its name over it; the two states UNDER it, a row each (California,
//           then Texas): the state's outline at the left (`H` 260 px tall, in a room `box` px wide), its mission's card at its right (`ck` 1.38: 462 x 178) and its schedule
//           under the card (`pill` 1.45 times bigger). The purple line goes DOWN out of the library's card (`trunk`) and turns right into each state
//   phone   a state's phone takes the stage BY ITSELF, as tall as the stage allows (`k` 1.3: 521 x 1040), in the stage's middle, its state on its island; the map goes as it
//           comes and is back for the second press (the plan's `m`). Two phones side by side would each be 400 px wide: the one the sentence is about is shown, big
//   web     the Units page is its smaller card (AdaptationUnitsCard.jsx): the desktop on a monitor first, then the card: Name, State, County, City, its twelve locations
const MOB = (() => {
  const F = MOBILE.frame, mid = F.x + F.w / 2, side = 18;
  const sk = 1.9, sh = CARD.h * sk, H = 260, row = 260, box = 274; // (Texas, the wider of the two, is 273.7 px wide at that height)
  const x0 = F.x + side, trunk = x0 + 14, stateX = trunk + 62, cardX = stateX + box + 12, ck = (F.x + F.w - side - cardX) / CARD.w, cw = CARD.w * ck, ch = CARD.h * ck;
  const name = 44, gaps = [56, 40], top = F.y + (F.h - (name + sh + gaps[0] + 2 * row + gaps[1])) / 2, sourceY = top + name, first = sourceY + sh + gaps[0];
  const pk = 1.3, pw = DEVICE.w * pk, ph = DEVICE.h * pk;
  return {x0, sk, H, row, box, trunk, stateX, cardX, ck, cw, nameY: top + 16, sourceY, from: sourceY + sh + 10, rows: [first, first + row + gaps[1]], cardDy: 6, schedDy: 6 + ch + 16 + 26, pill: 1.45, arrow: 1.7,
    phone: {k: pk, x: mid - pw / 2, y: F.y + (F.h - ph) / 2}};
})();

// What the tree draws, from the plan's map (`m`): the horizontal film's places are the plan's own; the mobile film's are `MOB`'s, and every piece of it is seen whole (the
// whole map comes and goes: the layer's own opacity, the plan's `m.m`).
//   -> {name: {x, y, op, size}, source: a card, lines: [{id, pts, p, op, s}], states: [{id, x (its middle), y (the top of its room), h, op, tint, card, sched: {x, y, k, pop, op}}]}
function treeOf(m, mobile) {
  if (!mobile) return {
    name: {...m.name, size: 22}, source: m.source,
    lines: m.lines.map(l => ({id: l.id, pts: [l.from, [l.from[0], l.bus], [l.to[0], l.bus], l.to], p: l.p, op: l.op, s: 1})), // (down to the bus, along, down into the state)
    states: m.states.map(s => ({...s, sched: {...s.sched, k: 1}})),
  };
  const left = id => MOB.stateX + (MOB.box - stateBox(id, MOB.H).w) / 2; // (a state stands in the middle of its room)
  return {
    name: {x: MOB.x0, y: MOB.nameY, op: 1, size: 30}, source: {...m.source, x: MOB.x0, y: MOB.sourceY, k: MOB.sk, op: 1},
    lines: m.lines.map((l, i) => { const y = MOB.rows[i] + MOB.row / 2; return {id: l.id, pts: [[MOB.trunk, MOB.from], [MOB.trunk, y], [left(l.id) - 12, y]], p: l.p, op: 1, s: MOB.arrow}; }), // (down the trunk, right into the state)
    states: m.states.map((s, i) => ({...s, x: MOB.stateX + MOB.box / 2, y: MOB.rows[i], h: MOB.H, op: 1,
      card: s.card ? {...s.card, x: MOB.cardX, y: MOB.rows[i] + MOB.cardDy, k: MOB.ck, op: 1} : null,
      sched: {...s.sched, x: MOB.cardX + MOB.cw / 2, y: MOB.rows[i] + MOB.schedDy, k: MOB.pill, op: 1}})),
  };
}

// ---- a purple line of the tree: through `l.pts` ([[x, y], ...], square corners), drawn like a trim path as what it goes to comes (`l.p`), its head at its end once it is
// there, pointing the way its last stretch goes; `l.s` times as thick as the horizontal film's (the mobile film's pieces are bigger). Its own svg, the picture's size ----
function Line({l}) {
  const [a, b] = l.pts.slice(-2), ang = Math.atan2(b[1] - a[1], b[0] - a[0]), s = l.s ?? 1;
  const bx = b[0] - 18 * s * Math.cos(ang), by = b[1] - 18 * s * Math.sin(ang), nx = -10 * s * Math.sin(ang), ny = 10 * s * Math.cos(ang); // (the head: back from the tip, to each side)
  return <svg className="rc-ca-lines" data-cut-part="Arrow" viewBox="0 0 1600 900" fill="none" stroke={PURPLE} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{opacity: l.op < 1 ? l.op.toFixed(3) : undefined}}>
    <path d={`M${l.pts.map(([x, y]) => `${round(x)} ${round(y)}`).join('L')}`} pathLength="1" strokeDasharray="1" strokeDashoffset={(1 - l.p).toFixed(4)} strokeWidth={3 * s}/>
    {l.p > 0.96 && <path d={`M${round(bx + nx)} ${round(by + ny)}L${round(b[0])} ${round(b[1])}L${round(bx - nx)} ${round(by - ny)}`} strokeWidth={4.5 * s} opacity={((l.p - 0.96) / 0.04).toFixed(3)}/>}
  </svg>;
}

// ---- a state of the tree: its outline as the section's map draws it (the land, its color coming over it as its mission lands: `s.tint`), in the middle of its room
// (`s.x`: the room's middle; `s.y`: its top; `s.h`: its height) ----
function State({s}) {
  const b = stateBox(s.id, s.h);
  return <div className="rc-ca-state" data-cut-part={`State ${STATE[s.id].name}`} style={{left: s.x - b.w / 2, top: s.y + (s.h - b.h) / 2, width: b.w, height: b.h, opacity: s.op < 1 ? s.op.toFixed(3) : undefined}}>
    <StateShape id={s.id} tint={s.tint} h={b.h} uid="-tree"/>
  </div>;
}
// ---- a state's schedule, in its own time zone: the section's pill, its middle at `p.x`, `p.y`, `p.k` times its size; it pops in (`p.pop`) ----
function Schedule({id, p}) {
  return <SchedulePill id={id} part={`Schedule ${STATE[id].name}`}
    style={{left: p.x, top: p.y, opacity: (p.op * clamp(p.pop / 0.6)).toFixed(3), transform: `translate(-50%, -50%) scale(${(p.k * mix(0.85, 1, POP(clamp(p.pop)))).toFixed(4)})`}}/>;
}

// ---- a state's phone: the product's own, the mission opened in it (the section's Mission Details in a `.rc-sp-inphone` box, the PhoneShell's `overlay`: as wide as the
// screen, `IN_PHONE`; how far it has opened out, how many rules of its guide are written and its Timer by the clock), and the state itself, small, on its island (where the
// other films have a person's face: whose phone it is). `p` {id, x, y, k, op, expand, write, timer} ----
function Phone({p}) {
  const st = STATE[p.id], b = stateBox(p.id, BADGE), cx = p.x + (DEVICE.w * p.k) / 2, cy = p.y + ISLAND * p.k;
  return <>
    <Device x={p.x} y={p.y} k={p.k} op={p.op} name={`Phone ${st.name}`}>
      <PhoneShell title="Personal Board" tabs={TABS} overlay={<div className="rc-sp-inphone">
        <AdaptationStage state={{view: 'mission', juris: p.id, expand: p.expand, write: p.write, fade: true, timer: p.timer, place: IN_PHONE}}/>
      </div>}/>
    </Device>
    <div className="rc-ca-badge" data-cut-part={`State ${st.name}, on its phone`} style={{left: cx - b.w / 2, top: cy - b.h / 2, width: b.w, height: b.h, opacity: p.op < 1 ? p.op.toFixed(3) : undefined, transform: `scale(${p.k.toFixed(4)})`}}>
      <StateShape id={p.id} tint={1} h={b.h} uid="-phone" named={false}/>
    </div>
  </>;
}

export default function AdaptationCut({words = null, hide = null, layout = null}) { // (`layout`: the variation's; 'narrator': the same film with the narrator's voice)
  const frame = useCurrentFrame(), config = useVideoConfig(), {fps} = config, stage = useRef(null), mobile = isMobile(config); // (a portrait picture: the mobile film, lib/remotion/mobileCore.mjs)
  const cut = useMemo(() => makeAdaptationCut(words ?? undefined, {layout}), [words, layout]), t = cut.planAt ? cut.planAt(frame / fps) : frame / fps;
  const s = cut.stateAt(t), w = s.web;
  // (THE MOBILE FILM, `MOB`: the same pieces in the same states, where the mobile stage has them; the whole map is seen `s.map.m` much and a phone `p.m` much: there a phone
  // takes the stage by itself. The horizontal film: the plan's own places and opacities)
  const tree = treeOf(s.map, mobile), mapOp = mobile ? s.map.m : s.map.op;
  const phones = s.phones.map(p => (mobile ? {...p, x: MOB.phone.x, y: MOB.phone.y, k: MOB.phone.k, op: p.m} : p));
  // the Units page: the film's columns, State, County, City from left to right, each with its box for the outline (the same page in both films: the mobile one shows it on a
  // monitor first)
  const page = <UnitsBoard bare={BOARD} order={UNIT_ORDER} boxes={UNIT_ORDER}/>;
  return <CutFrame cut={cut} t={t} hide={hide} stage={stage}>
    {/* (the mobile film: the mobile stage, the one box the camera looks at: it never moves) */}
    {mobile && <MobileBox/>}
    {/* (the land the states are filled with, on the tree and on the phones: loaded before a picture is taken; the outlines' own <image> is not waited for) */}
    <Img src={ADAPTATION_LAND} alt="" style={{position: 'absolute', left: 0, top: 0, width: 1, height: 1, opacity: 0}}/>
    {/* 1 to 3 · THE TREE: the library's mission and its name, the lines down to the states, the two states, under each its mission and its schedule */}
    {/* (it is in the picture until the Units page has covered it, also while nothing of it is seen: the cursor that pressed a mission is still on that mission as it goes,
        and is placed on it each picture) */}
    {s.map.op > 0.001 && <Layer id="map" op={mapOp}>
      {tree.lines.map(l => (l.p > 0.001 && l.op > 0.001 ? <Line key={l.id} l={l}/> : null))}
      <span className="rc-sp-name rc-ca-name" data-cut-part="Library name" style={{left: tree.name.x, top: tree.name.y, fontSize: tree.name.size, opacity: tree.name.op < 1 ? tree.name.op.toFixed(3) : undefined}}>{LIBRARY}</span>
      <Card c={{...tree.source, mission: missionOf(tree.source.pill)}} name={`Mission ${ADAPTATION_MISSION.title}, in the library`}/>
      {tree.states.map(st => <State key={st.id} s={st}/>)}
      {tree.states.map(st => (st.card ? <Card key={st.card.id} c={{...st.card, mission: missionOf(st.card.pill, STATE[st.id].time)}} name={`Mission ${ADAPTATION_MISSION.title}, ${STATE[st.id].name}`}/> : null))}
      {tree.states.map(st => <Schedule key={`sched-${st.id}`} id={st.id} p={st.sched}/>)}
    </Layer>}
    {/* 2, 3 · a state's phone, over its column of the tree (the mobile film: by itself, in the stage's middle): the mission opened in it, its guide written rule by rule */}
    {phones.map(p => (p.op > 0.001 ? <Layer key={p.id} id={`phone-${p.id}`} className="rc-ca-front"><Phone p={p}/></Layer> : null))}
    {/* 4 · the Units page, edge to edge over the band (one piece on the board All storyboards: "Board") */}
    {/* (the mobile film: the page on a desktop first, then its smaller card: AdaptationUnitsCard.jsx. Its clock is the film's: the real seconds since the page came, `B.web`) */}
    {w.op > 0.001 && <Layer id="web" op={w.op} className="rc-ca-page">
      {mobile ? <AdaptationUnitsCard age={cut.since ? cut.since(t, cut.B.web) : t - cut.B.web} cols={UNIT_ORDER}>{page}</AdaptationUnitsCard> : page}
    </Layer>}
  </CutFrame>;
}
