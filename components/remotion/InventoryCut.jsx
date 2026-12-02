'use client';
// Replenishing Inventory, the Remotion cut: a Remotion composition (1600 x 900 drawn, scaled to the video's size) made of the product's own pieces, each set by lib/remotion/inventoryCut.mjs as a
// function of the time (why it is told this way: the top of that file). Played on the All videos page by Remotion's Player (components/StoryboardRemotionCut.jsx) when
// replenishing-inventory-v2's variation is the look `remotion`, and rendered to an MP4 by the Remotion project D:\Documents\Saas\videos (composition RI-Cut).
// Props (Remotion's input props): `words`, the words retyped ({key: text}, lib/remotion/cutWords.mjs: the cut is made from them, `makeInventoryCut`), `hide`, the key of the text being retyped.
// The frame, the title, the band, the cursor and the outlines are every cut's (components/remotion/CutParts.jsx); the pieces are the section films' (components/remotion/SectionParts.jsx:
// a section's tab, a card on its own, an arrow, THE PHONE). The art, as Requesting Maintenance's, has NO TABLET but in the one scene that is about a mobile device:
//   - the Stockroom's Open section by itself: its tab, its missions' cards under it
//   - the inventory check opened INSIDE ANNA F'S PHONE (the user, 2026-11-23: the Training films' phone, in every Operations film: `Device` round a PhoneShell, the section's panel,
//     components/sections/InventoryStage.jsx, its `overlay` in a `.rc-sp-inphone` box, as wide as the phone's screen: `IN_PHONE`; her face on its island), which stays open while the
//     mission it raises pops at its right and ages
//   - ONE mission for the whole story, Replenish Item-C, the escalation alert it raises, then that mission opened inside Ben R's phone, with the count and the photo of the shelf
//   - the tablet with Business Proofs over its board (the product's board in the flat black frame, as Dynamic Auditing's), and the web report's gallery edge to edge (as Live Oversight's)
// What this file measures from the picture: where the count below par is in the phone (`level`), so that the mission it raises stands level with it and its arrow is a straight line
// (lib/remotion/inventoryCut.mjs `cardTop`; before the first measure: `LEVEL`). Classes of its own: .rc-ri-* (components/remotion/InventoryCut.css).
// THE MOBILE FILM (a portrait picture: the same plan, laid out in the mobile stage, one thing under the other; 2026-11-23, written, NOT looked at): `MOB` below; its web report
// is a card of its own (components/remotion/InventoryWebCard.jsx). There the mission stands UNDER the phone and its arrow comes OUT OF THE COUNT again, measured each picture: out
// of the phone's side at the count's height, then down beside the phone to the mission (`AnswerArrow`, `.rc-ri-bent`).
import {useLayoutEffect, useMemo, useRef, useState} from 'react';
import {Img, useCurrentFrame, useVideoConfig} from 'remotion';
import {CutFrame, MobileBox} from './CutParts';
import {Arrow, ArrowDown, Card, Device, Layer, Tab} from './SectionParts';
import {MotionTablet, running} from './MotionBoard';
import InventoryWebCard from './InventoryWebCard'; // (the mobile film's web report: a card made for the vertical picture)
import PhoneShell from '../PhoneShell';
import {BusinessProofs} from '../ImprovedQualityV2Panels';
import UsageReport, {ReportTree} from '../UsageReport';
import {CheckPanel, INVENTORY_BASE, ReplenishPanel, missionsOf} from '../sections/InventoryStage';
import {REPORT_GROUPS, reportTree} from '@/lib/liveOversightData.mjs';
import {REPLENISH_PROOFS, REPLENISH_READY, replenishTree} from '@/lib/replenishProofs.mjs';
import {BOARD, CHAIN, CUT_W, FACE, IN_PHONE, LEVEL, PHONE, RANGE, TABLET, cardTop, makeInventoryCut} from '@/lib/remotion/inventoryCut.mjs';
import {CURSOR, M, clamp} from '@/lib/remotion/cutCore.mjs';
import {CARD, DEVICE} from '@/lib/remotion/sectionCore.mjs';
import {TABLET as TABLET_PX} from '@/lib/remotion/efficiencyCut.mjs'; // (the tablet as the site draws it: its frame in its own px)
import {MOBILE, isMobile} from '@/lib/remotion/mobileCore.mjs';
import '../EfficiencyStoryDemo.css';       // (the films' shared pieces the sections' art leans on, as components/sections/SectionStage.jsx imports them)
import '../ImprovedQualityDemo.css';
import '../ImprovedQualityV2Demo.css';
import '../LiveOversightDemo.css';
import '../EfficiencyV2Demo.css';
import '../web/web.css';
import '../sections/sections.css';
import '../sections/sectionStyles';        // (.sec-tr-face: a person's face)
import './QualityCut.css';                 // .rc-iq-tablet: the tablet's frame and the shadow of its cards
import './OversightCut.css';               // .rc-lo-board, .rc-lo-page: the web page edge to edge
import './InventoryCut.css';

const TEAM = 'Stockroom';
const TABS = [{label: 'Open - 0'}, {label: 'Claimed - 1', active: true}, {label: 'Closed - 0'}]; // (the board behind an opened mission: the one mission its person has in hand)

// THE MOBILE FILM (a vertical picture; the user, 2026-11-23: "a view that doesn't zoom in and zoom out whatsoever", "use the vertical space instead of just using the horizontal
// one, so that if a mission ... is on the right in the desktop version ... move it down", "the drawer setup on top, then the tickets on the bottom", "all dashboard have a smaller
// version where we use vertical space more"; written, NOT looked at). The film is laid out in the mobile stage (`MobileBox`, `MOBILE.frame`: x 370 to 1230, y 6 to 1106: the
// camera looks at that box and never moves), every piece centered on the stage's middle (x 800), ONE THING UNDER THE OTHER. The plan is the horizontal film's: the same
// seconds, words, beats and cursor; only where things stand is said here (`MOB`, in the film's px):
//   open    1 · the Open section: its tab over its two missions, 2.1 times the board's (701 px wide), in the middle of the stage's height
//   alone   2, 5 · a phone BY ITSELF takes the stage's height (1.3 of its px: 521 x 1040): Anna F's while she counts, Ben R's with the count and the photo
//   raised  3, 4 · a phone AT THE TOP (0.9: 361 x 720) with the mission it raises UNDER it (twice the board's: 668 px wide; the horizontal film puts the mission at the phone's
//           right, level with the count that raised it). THE ARROW COMES OUT OF THE COUNT THAT RAISED IT, as the horizontal film's does (`AnswerArrow` below: out of the phone's
//           side at the count's height, then DOWN beside the phone, `lane` px from its body: half way between the phone's side and the mission's, to `to`, 12 px over the
//           mission). It went straight down from the phone's bottom edge (`from`: where that one started, no longer drawn)
//   stack   4, 5 · the mission at the top, the escalation alert it raises UNDER it, the arrow going down (the horizontal film pans to the right)
//   tablet  6 · the tablet: its frame as wide as the stage (860), in the middle of the stage's height
//   7 · the web report: its own card (InventoryWebCard.jsx), the desktop first
// A SCENE CHANGES IN PLACE, NOTHING GLIDES OR GROWS: where the horizontal film moves something to make room (the phone to the left, the camera to the right), here what is there
// goes out and comes back where it now stands, one after the other (`CHANGE`, in shares of the plan's own move: `M` s from its beat): the phone by itself -> the phone at the
// top; the mission under the phone -> the mission at the top of the stack.
const MOB = (() => {
  const F = MOBILE.frame, mx = F.x + F.w / 2, mid = h => F.y + (F.h - h) / 2; // (`mid`: the top of something `h` tall in the middle of the stage's height)
  const ok = 2.1, tab = 38 * ok, gap = 16 * ok, oh = CARD.h * ok, between = 30, oy = mid(tab + gap + 2 * oh + between);
  const ak = 1.3, pk = 0.9, ck = 2, room = 80, cw = CARD.w * ck, ch = CARD.h * ck, ph = DEVICE.h * pk, top = mid(ph + room + ch);
  const sroom = 100, sy = mid(ch + sroom + CARD.ticket * ck);
  const tw = (F.w * TABLET_PX.w) / TABLET_PX.frame.w, tk = tw / TABLET_PX.w; // (the tablet's own width for its FRAME to be as wide as the stage)
  return {mx,
    open: {k: ok, x: mx - (CARD.w * ok) / 2, y: oy, slot: i => oy + tab + gap + i * (oh + between)},
    alone: {k: ak, x: mx - (DEVICE.w * ak) / 2, y: mid(DEVICE.h * ak)},
    raised: {phone: {k: pk, x: mx - (DEVICE.w * pk) / 2, y: top}, card: {k: ck, x: mx - cw / 2, y: top + ph + room}, from: top + ph + 12, to: top + ph + room - 12,
      lane: (cw - DEVICE.w * pk) / 4, level: top + ((LEVEL - PHONE.y) / PHONE.k) * pk}, // (`level`: about where the count below par is in this phone, before the picture measures it: the plan's `LEVEL`, brought to this phone)
    stack: {card: {k: ck, x: mx - cw / 2, y: sy}, ticket: {k: ck, x: mx - cw / 2, y: sy + ch + sroom}, from: sy + ch + 14, to: sy + ch + sroom - 14},
    tablet: {x: F.x - TABLET_PX.frame.x * tk, y: mid(TABLET_PX.frame.h * tk) - TABLET_PX.frame.y * tk, w: tw}};
})();
const CHANGE = {out: 0.45, back: 0.55, pan: 0.4, card: 0.8}; // the phone: out by `out` of its move, back from `back`; at the pan: the phone and the mission out by `pan`, the mission back at the top by `card` (the alert pops at 0.55)
const MORPH = 0.6; // 7 · the desktop becomes the card over this long (the plan's seconds), from when the cursor sets off for Gallery View
// a phone of the plan put in the mobile stage at `to` {x, y, k}: the same pop (from a little smaller, about its middle), its face on its island (as the plan's `phoneAt`)
const phoneIn = (p, to, op) => {
  const g = p.k / PHONE.k, k = to.k * g, x = to.x + (DEVICE.w * to.k * (1 - g)) / 2, y = to.y + (DEVICE.h * to.k * (1 - g)) / 2, s = FACE.size * k;
  return {...p, op, x, y, k, face: {...p.face, x: x + (DEVICE.w * k - s) / 2, y: y + FACE.island * k - s / 2, s}};
};

// ---- THE MOBILE FILM'S ARROW OUT OF THE ANSWER (the user, 2026-11-23: "also make sure arrow coming out of the answer not the phone", "in mobile version", "applies to any video
// has arrow coming out of answers in desktop"; written, NOT looked at). The horizontal film's arrow leaves the phone LEVEL WITH THE COUNT that raised the order; the mobile film's
// went straight down from the phone's bottom edge. It starts at that count again:
//   its start   the count's own box (`target` in the layer `layer`: the very element the horizontal film measures, Item-C's count), MEASURED EACH PICTURE: the middle of its
//               height, cut to the phone's window (under the mission's card pinned at the window's top, over the window's bottom: a count scrolled out keeps its arrow from the
//               window's edge) and to the straight part of the phone's side (its corners are `BENT.corner` of its px, with its metal edge)
//   its way     out of the phone through the side the count is nearer to (it is at the left of its row: the left side), from `BENT.pad` px outside the metal edge (the side
//               buttons stand 8.5 of the phone's px out: it is clear of them), level, to `lane` px from the phone's body; a rounded corner; then DOWN beside the phone
//   its end     its arrowhead pointing down at `end`: 12 px over the mission it raises, which stands under the phone and is wider than it
// Purple, `BENT.s` times the level arrow's strokes (as `ArrowDown`'s `s`: the mobile film's pieces are bigger). NOTHING IS KEPT FROM ONE PICTURE TO THE NEXT: the layout effect
// measures and writes the path each picture (after the mission's own, which scrolls its page: the phone's layer is before this one). What React itself draws is the estimate
// (`phone` {x, y, k}: where the phone stands; `level`: about where the count is), which also stands if the count cannot be found. Only the mobile film draws it ----
const PURPLE = '#7b3cf0'; // (the arrows of the flows: components/sections/parts.jsx)
const BENT = {s: 1.5, pad: 12, corner: 57, inset: 6};
// a way {side: 'left' | 'right', x, y: where it starts, lane: the x it goes down at, end: where it ends} -> its line, its arrowhead, and the box they are drawn in (stage px)
const bentOf = g => {
  const s = BENT.s, dir = g.side === 'left' ? -1 : 1, tip = g.end - 3 * s, r = Math.max(0, Math.min(14 * s, Math.abs(g.lane - g.x) / 2, (tip - g.y) / 2)), f = n => n.toFixed(1);
  return {
    line: `M${f(g.x)} ${f(g.y)}H${f(g.lane - dir * r)}Q${f(g.lane)} ${f(g.y)} ${f(g.lane)} ${f(g.y + r)}V${f(tip - 2 * s)}`,
    head: `M${f(g.lane - 10 * s)} ${f(tip - 18 * s)}L${f(g.lane)} ${f(tip)}L${f(g.lane + 10 * s)} ${f(tip - 18 * s)}`,
    x: Math.min(g.x, g.lane) - 12 * s, y: g.y - 4 * s, w: Math.abs(g.lane - g.x) + 24 * s, h: g.end - g.y + 8 * s,
  };
};
function AnswerArrow({layer, target, phone, level, lane, end, op}) {
  const me = useRef(null);
  const est = {side: 'left', x: phone.x - (5 * phone.k + BENT.pad), y: level, lane: phone.x - lane, end}, e = bentOf(est);
  useLayoutEffect(() => {
    const svg = me.current, stage = svg?.closest('.rc-stage');
    if (!svg || !stage) return;
    const S = stage.getBoundingClientRect(), k = S.width / CUT_W || 1;
    const box = n => { const b = n.getBoundingClientRect(); return {x0: (b.left - S.left) / k, y0: (b.top - S.top) / k, x1: (b.right - S.left) / k, y1: (b.bottom - S.top) / k}; };
    const answer = stage.querySelector(`[data-rc-layer="${layer}"] [data-iq-target="${target}"]`), body = answer?.closest('.ph-phone');
    let g = est;
    if (answer && body) {
      const a = box(answer), p = box(body), pk = (p.x1 - p.x0) / DEVICE.w, win = answer.closest('.iq2-m-window'), w = win ? box(win) : p, chip = win?.querySelector('.iq2-m-summary'), c = chip ? box(chip) : null;
      // (where an answer can be seen: under the mission's own card, which is pinned at the window's top once the page has gone up, and over the window's bottom)
      const lo = Math.max(w.y0, c ? Math.min(c.y1, w.y1) : w.y0, p.y0 + BENT.corner * pk) + BENT.inset, hi = Math.min(w.y1, p.y1 - BENT.corner * pk) - BENT.inset;
      const left = a.x0 + a.x1 < p.x0 + p.x1, out = 5 * pk + BENT.pad;
      g = {side: left ? 'left' : 'right', x: left ? p.x0 - out : p.x1 + out, y: lo < hi ? clamp((a.y0 + a.y1) / 2, lo, hi) : (lo + hi) / 2, lane: left ? p.x0 - lane : p.x1 + lane, end};
    }
    const r = bentOf(g), [line, head] = svg.querySelectorAll('path');
    Object.assign(svg.style, {left: `${r.x.toFixed(1)}px`, top: `${r.y.toFixed(1)}px`, width: `${r.w.toFixed(1)}px`, height: `${r.h.toFixed(1)}px`});
    svg.setAttribute('viewBox', `${r.x.toFixed(1)} ${r.y.toFixed(1)} ${r.w.toFixed(1)} ${r.h.toFixed(1)}`);
    line.setAttribute('d', r.line);
    head.setAttribute('d', r.head);
  });
  return <svg ref={me} className="rc-ri-bent" data-cut-part="Arrow" viewBox={`${e.x.toFixed(1)} ${e.y.toFixed(1)} ${e.w.toFixed(1)} ${e.h.toFixed(1)}`} style={{left: e.x, top: e.y, width: e.w, height: e.h, opacity: op}}
    fill="none" stroke={PURPLE} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={e.line} strokeWidth={3 * BENT.s}/><path d={e.head} strokeWidth={4.5 * BENT.s}/>
  </svg>;
}

// ---- THE PHONE a mission is opened in: the product's own (SectionParts `Device`: every phone of the films has the same proportions and edges), the mission its `overlay` in a
// `.rc-sp-inphone` box (it covers the board behind); whose phone it is: a face on its island. `p` {x, y, k, op, face: {x, y, s, name, src}}: by the clock ----
function Phone({p, children}) {
  const f = p.face;
  return <>
    <Device x={p.x} y={p.y} k={p.k} op={p.op} name={`Phone ${f.name}`}><PhoneShell title="Personal Board" tabs={TABS} overlay={<div className="rc-sp-inphone">{children}</div>}/></Device>
    <div className="sec-tr-face rc-ri-face" data-cut-part={`Person ${f.name}`} style={{left: f.x, top: f.y, width: f.s, opacity: p.op < 1 ? p.op.toFixed(3) : undefined}}><Img className="adx-avatar" src={f.src} alt="" style={{width: f.s, height: f.s}}/></div>
  </>;
}

// ---- 6 · the tablet: the product's board in the flat black frame (.rc-device), Business Proofs over it, scrolled by the clock (the board's timers run under it) ----
function Tablet({tablet, tab = TABLET}) { // (`tab`: where the tablet stands; the mobile film's: `MOB.tablet`; none: the plan's, as it always was)
  const missions = useMemo(() => running(missionsOf('checked'), {}), []);
  // (the proofs are the replenishments' own: the photos of the shelves restocked, lib/replenishProofs.mjs; the user, 2026-11-16: "it should show replishement photos". Until the photos
  // are there, `REPLENISH_READY`, the ones it showed before)
  return <MotionTablet tab={tab} title={TEAM} to={missions} elapsed={tablet.elapsed} overlay={<div className="iq-bp-layer"><BusinessProofs tablet scroll={tablet.scroll} proofs={REPLENISH_READY ? REPLENISH_PROOFS : undefined}/></div>}/>;
}
// ---- 7 · the web report's gallery (Live Oversight's report page, edge to edge over the band) ----
function Web({web}) {
  const nodes = useMemo(() => (REPLENISH_READY ? replenishTree() : reportTree('Checkpoint')), []); // (the replenishments' photo checkpoints and their runs: lib/replenishProofs.mjs)
  return <div className="iq2-report rc-lo-board" style={{left: 0, top: 0, width: BOARD.w, height: BOARD.h}}>
    <div className="iq2-report-page rc-lo-page" style={{height: BOARD.h}}><div className="iq-ol-page iq-lo-usage">
      <UsageReport web={{gallery: web.gallery, scroll: web.scroll}} range={RANGE} groupBy="Checkpoint" menu={0} options={REPORT_GROUPS} dip={0}><ReportTree nodes={nodes} rows={web.rows}/></UsageReport>
    </div></div>
  </div>;
}
// ---- 7 · THE MOBILE FILM'S WEB REPORT (the user, 2026-11-23: "first show a desktop with the dashboard view then morph it into something smaller that has what we need", "don't
// scroll down in mobile in dashboard since we have the vertical space"; written, NOT looked at): the page above, whole, on a monitor, then its card (InventoryWebCard.jsx), made
// from THE SAME TREE as the page (the same source: a name changed there is changed here). `q`: 0 the desktop, 1 the card (by the film's clock). The page is never scrolled ----
function MobileWeb({web, q}) {
  const nodes = useMemo(() => (REPLENISH_READY ? replenishTree() : reportTree('Checkpoint')), []);
  return <InventoryWebCard q={q} gallery={web.gallery} open={web.rows} nodes={nodes} title="Reports · Usage Report"><Web web={{...web, scroll: 0}}/></InventoryWebCard>;
}

export default function InventoryCut({words = null, hide = null, layout = null}) { // (`layout`: the variation's; 'narrator': the same film with the narrator's voice)
  const frame = useCurrentFrame(), config = useVideoConfig(), {fps} = config, stage = useRef(null), mobile = isMobile(config); // (a portrait picture: the mobile film, lib/remotion/mobileCore.mjs)
  const cut = useMemo(() => makeInventoryCut(words ?? undefined, {layout}), [words, layout]), t = cut.planAt ? cut.planAt(frame / fps) : frame / fps;
  const s = cut.stateAt(t), o = s.open, ck = s.check, c = s.cards, rp = s.replenish;
  // THE MOBILE FILM'S PLACES (`MOB`; only used when `mobile`; the horizontal film: the plan's own, untouched). `turn`, `pan`: how far the plan's two moves are, by its own seconds
  // (the phone to the left; the camera to the right): here they are CHANGES IN PLACE (`CHANGE`), nothing glides or grows:
  //   Anna F's phone: by itself, big; it goes out and comes back at the top, with room under it for the mission it raises; at the pan it goes (sooner than in the plan: the
  //   mission comes back where it stood)
  //   the mission: under the phone; at the pan it goes out and comes back at the top of the stack, the escalation alert popping under it
  //   Ben R's phone: by itself, big, over the mission (which goes as it comes, as in the plan)
  //   the web: the desktop until the cursor sets off for Gallery View, then the card (the cursor finds Gallery View on the card from the first picture of its way)
  const B = cut.B, turn = clamp((t - B.aside) / M), pan = clamp((t - B.pan) / M), up = turn >= 0.5, stacked = pan >= CHANGE.pan;
  const ckM = mobile ? phoneIn(ck, up ? MOB.raised.phone : MOB.alone, (ck.pop ?? 1) * (up ? clamp((turn - CHANGE.back) / (1 - CHANGE.back)) : 1 - clamp(turn / CHANGE.out)) * (1 - clamp(pan / CHANGE.pan))) : ck;
  const rpM = mobile ? phoneIn(rp, MOB.alone, rp.op) : rp;
  const cardM = {...c.replenish, ...(stacked ? MOB.stack.card : MOB.raised.card), op: stacked ? clamp((pan - CHANGE.pan) / (CHANGE.card - CHANGE.pan)) : 1 - clamp(pan / CHANGE.pan)};
  const morph = clamp((t - (B.gallery - CURSOR.lead - CURSOR.go)) / MORPH), webQ = morph * morph * (3 - 2 * morph);
  // WHERE THE COUNT BELOW PAR IS in the phone (its middle, in stage px), measured once the mission is open, its page swiped up to its counts and the three counts in: nothing
  // scrolls after that and the phone only moves sideways, so the level holds while the phone is there. The mission that count raises stands level with it, its arrow a straight
  // line (the plan's `cardTop`); a state set in a layout effect is drawn before the frame is seen, so a frame always has the measured level
  const [level, setLevel] = useState(null);
  useLayoutEffect(() => {
    const root = stage.current;
    if (!root || !(ck.op > 0.001) || ck.expand < 1 || ck.scrollMix.p < 1 || ck.counts < 3) return;
    const el = root.querySelector('[data-rc-layer="check"] [data-iq-target="field-item-C"]');
    if (!el) return;
    const S = root.getBoundingClientRect(), k = S.width / CUT_W || 1, r = el.getBoundingClientRect(), y = Math.round(((r.top + r.bottom) / 2 - S.top) / k);
    if (y !== level) setLevel(y);
  });
  // the card it raises: level with that count, then (the camera's pan, `c.lift`) in the middle of the room's height; the arrows are level with the middle of the card's height
  const cardY = cardTop(level ?? LEVEL, c.lift), mid = cardY + CHAIN.h / 2;
  // (each layer says its name, `Layer id`: what the cursor presses and what is outlined is found in it; on the board All storyboards every piece is a layer of its own, `data-cut-part`:
  // a phone with all that is in it, a face, the tablet and the web page picked at their own box: scripts/capture-cuts.mjs)
  return <CutFrame cut={cut} t={t} hide={hide} stage={stage}>
    {mobile && <MobileBox/>}
    {/* 1 · the Open section of the Stockroom's board, with no tablet: its tab and its missions (the Inventory Check pops in under Restock Napkins) */}
    {o.op > 0.001 && <Layer id="open" op={o.op}>
      {mobile ? <Tab x={MOB.open.x} y={MOB.open.y} k={MOB.open.k} label={`Open - ${o.count}`} name="Column Open"/> : <Tab x={o.x} y={o.y} k={o.k} label={`Open - ${o.count}`} name="Column Open"/>}
      {o.chips.map((m, i) => <Card key={m.id} c={mobile ? {...m, x: MOB.open.x, y: MOB.open.slot(i), k: MOB.open.k} : m} name={`Mission ${m.mission.title}`}/>)}
    </Layer>}
    {/* 2 to 4 · the check, opened in Anna F's phone (`trigger`: the count below par is what raises the order: in the ticket's color) */}
    {ck.op > 0.001 && <Layer id="check">
      <Phone p={ckM}>
        <CheckPanel s={{...INVENTORY_BASE, panel: 'check', expand: ck.expand, counts: ck.counts, scrollMix: ck.scrollMix, timer: ck.timer, trigger: true, place: IN_PHONE}}/>
      </Phone>
    </Layer>}
    {/* 3 to 5 · the one mission it raises (level with the count that raised it, then in the middle), the escalation alert that one raises, and their arrows
        (the mobile film: the mission UNDER the phone, then at the top with the alert UNDER it. The mission's arrow comes OUT OF THE COUNT THAT RAISED IT: out of the phone's
        side at the count's height, measured each picture, then down beside the phone to the mission: the user, 2026-11-23, "also make sure arrow coming out of the answer not
        the phone", "in mobile version", "applies to any video has arrow coming out of answers in desktop"; written, NOT looked at. The alert's arrow comes out of a card, which
        has no answer: straight DOWN from under the mission, in the stage's middle, as it was) */}
    {c.op > 0.001 && <Layer id="cards" op={c.op}>
      {c.arrows.map(a => (mobile
        ? (a.id === 'raised'
          ? <AnswerArrow key={a.id} layer="check" target="field-item-C" phone={MOB.raised.phone} level={MOB.raised.level} lane={MOB.raised.lane} end={MOB.raised.to} op={a.op}/>
          : <ArrowDown key={a.id} a={{from: [MOB.mx, MOB.stack.from], to: [MOB.mx, MOB.stack.to], op: a.op}} s={1.5}/>)
        : <Arrow key={a.id} a={{...a, from: [a.from[0], mid], to: [a.to[0], mid]}}/>))}
      {c.escalation && <Card c={mobile ? {...c.escalation, ...MOB.stack.ticket} : c.escalation} name="Escalation alert"/>}
      {c.replenish.pop > 0 && <Card c={mobile ? cardM : {...c.replenish, y: cardY}} name={`Mission ${c.replenish.mission.title}`} pill={c.replenish.pillPop}/>}
    </Layer>}
    {/* 5 · the replenishment, opened in Ben R's phone: the count, then the photo of the shelf */}
    {rp.op > 0.001 && <Layer id="replenish">
      <Phone p={rpM}>
        <ReplenishPanel s={{...INVENTORY_BASE, panel: 'replenish', expand: rp.expand, count: rp.count, photo: rp.photo, scrollMix: rp.scrollMix, timer: rp.timer, tone: rp.tone, place: IN_PHONE}}/>
      </Phone>
    </Layer>}
    {/* 6 · from a mobile device: the tablet, Business Proofs over its board (the mobile film: its frame as wide as the stage) */}
    {s.tablet.op > 0.001 && <Layer id="tablet" op={s.tablet.op} part="Tablet" box=".rc-device">{mobile ? <Tablet tablet={s.tablet} tab={MOB.tablet}/> : <Tablet tablet={s.tablet}/>}</Layer>}
    {/* 7 · or from the web: the report's gallery, edge to edge (it goes with its words, before the closing title: the plan's `artAt`); the mobile film: the desktop first, then
        its card, never scrolled */}
    {s.web.op > 0.001 && (mobile
      ? <Layer id="web" op={s.web.op}><MobileWeb web={s.web} q={webQ}/></Layer>
      : <Layer id="web" op={s.web.op} part="Web report" box=".iq2-report"><Web web={s.web}/></Layer>)}
  </CutFrame>;
}
