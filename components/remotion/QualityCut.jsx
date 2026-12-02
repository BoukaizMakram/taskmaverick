'use client';
// Improved Quality, the Remotion cut: a Remotion composition (1600 x 900 drawn, scaled to the video's size) made of the product's own pieces, each placed and set by lib/remotion/qualityCut.mjs as a
// function of the time (why it is told this way: the top of that file). Played on the All videos page by Remotion's Player (components/StoryboardRemotionCut.jsx) when improved-quality-v2's variation is
// the look `remotion`, and rendered to an MP4 by the Remotion project D:\Documents\Saas\videos (composition IQ-Cut, src/iqcut/IQCut.jsx).
// Props (Remotion's input props): `words`, the words retyped ({key: text}, lib/remotion/cutWords.mjs: the cut is made from them, `makeQualityCut`), `layout` (its variation's: null, the mission's words
// beside the big 9:16 phone; 'under', the phone smaller and its words in the band: the look `remotion-under`; 'ie', told as Increased Efficiency is: the look `remotion-like-ie`, where the plan
// says how and this file only draws the art over the band `cut.artDy` px lower), `hide`, the key of the text being retyped on the page.
// The frame, the title, the band and the outlines are every cut's (components/remotion/CutParts.jsx); the pieces here are the Improved Quality demo's own (components/ImprovedQualityV2Panels.jsx: the
// Knowledge Base, the mission "Mission Details", the closed mission with its ratings, Business Proofs; components/UsageReport.jsx, the web report), given the state the plan says, their clips played by the
// cut's clock (CutVideo). Classes of its own: .rc-iq-* (components/remotion/QualityCut.css).
// THE PHONES OF THE LAYOUTS THAT PLAY ('ie' and the narrator's: `cut.device`; the user, 2026-11-23: "how the new phone is looking ... apply it to operations"; written, NOT looked at or
// played) are the product's own, the Training films': `Device` round a PhoneShell (components/remotion/SectionParts.jsx). The mission is INSIDE one (its panel, the demo's, is the
// phone's overlay in a `.rc-sp-inphone` box: `Mission`, when the plan gives it a `phone`), Anna F's face on its island; the phone beside the tablet is one too (`Proofs`). The
// layouts none and 'under' draw the bare panel and the old phone, as they did.
// THE MOBILE FILM (a vertical picture, 1080 x 1920; the user, 2026-11-23: "when you go to a different scene, it's like you zoom in on something, then you zoom out, then you move left
// ... I don't want that ... a view that doesn't zoom in and zoom out whatsoever", "use the vertical space instead of just using the horizontal one, so that if a mission ... is on the
// right in the desktop version ... move it down", "all dashboard have a smaller version where we use vertical space more ... clean and clear", "don't scroll down in mobile in dashboard
// since we have the vertical space", "first show a desktop with the dashboard view then morph it into something smaller that has what we need"; written, NOT looked at): the film is laid
// out in the mobile stage (`MobileBox`, components/remotion/CutParts.jsx: the camera looks at that box, x 370 to 1230, y 6 to 1106, and never moves). The plan is the horizontal film's,
// untouched: the same seconds, words, voice, outlines and cursor; only where things stand changes, here (`MOB`), and only while the picture is a portrait one (`mobile`):
//   1 · the Knowledge Base: the tablet's frame as wide as the stage, in the middle of its height
//   2 to 5 · the mission: its phone as tall as the stage, in its middle (the words beside it are under the picture there: the films' mobile frame draws them)
//   6 · the ratings: the closed mission on top, Anna's rating UNDER it, the two peers' ratings UNDER hers, side by side (they were at the mission's right); one size from the first to
//       the last, the group gliding up as it grows; the purple lines go straight down (`placeLinesDown`)
//   7 · Business Proofs: the same tablet; the phone that joins it does not stand at its right: the tablet fades where it is and the phone comes in ITS place, as tall as the stage
//   8 · the web report: the real page, whole, on a monitor for a moment, then ITS CARD (`ReportCard`): the same missions, performers, dates and photos, never scrolled
// The layouts none and 'under' are not laid out for it (they do not play): they keep the camera that follows.
import {Fragment, useLayoutEffect, useMemo, useRef} from 'react';
import {Img, useCurrentFrame, useVideoConfig} from 'remotion';
import {CutFrame, CutVideo, MobileBox, boxOn} from './CutParts';
import {Device} from './SectionParts';
import InteractiveMissionBoard from '../InteractiveMissionBoard';
import PhoneShell from '../PhoneShell';
import UsageReport from '../UsageReport';
import {BusinessProofs, IsoMission, KnowledgeBase, StoryMission} from '../ImprovedQualityV2Panels';
import {BOARD_MISSIONS, FULL, ISO, MISSION, MISSION_PHONE, PHONE, PROOF_PHONE, RATED, REPORT, STEP_SPOT, TABLET, TEAM_A, makeQualityCut} from '@/lib/remotion/qualityCut.mjs';
import {M, clamp, mix, prog} from '@/lib/remotion/cutCore.mjs';
import {DEVICE} from '@/lib/remotion/sectionCore.mjs';
import {MOBILE, isMobile} from '@/lib/remotion/mobileCore.mjs';
import {BUSINESS_PROOFS, proofSrc} from '@/lib/businessProofs.mjs'; // (the web report's own missions: components/UsageReport.jsx lists these; the mobile film's card lists the same)
import '../ImprovedQualityDemo.css';   // .iq-* (the Knowledge Base, Business Proofs, the web report, the checkboxes)
import '../ImprovedQualityV2Demo.css'; // .iq2-* (the mission, the ratings, the report's box)
import './CompactBoard.css';           // .mcb-* (the mobile film's dashboard card and its monitor: the approved look, reused by the web report's card below)
import './QualityCut.css';

const TOP = {from: 'top', to: 'top', p: 1};

// ---- THE MOBILE FILM: where things stand in the mobile stage (the film's px; `MOBILE.frame`: x 370 to 1230, y 6 to 1106, its middle 800, 556). Written, NOT looked at. ----
//   tablet   a tablet ({x, y, w}: `Tablet`'s `tab`): its black frame exactly as wide as the stage (860; the whole graphic 930 wide from x 336), in the middle of the stage's height
//            (the frame from y 248 to 864)
//   phone    the product's phone (`Device`), `k` 1.28 times its own px: 513 x 1024 from (543, 44), so 38 px are left over it and under it (the cursor that points at its bottom
//            right corner hangs 64 px under its fingertip and the film's layer is seen down to y 1140); `face`: Anna F's face on its island. BOTH phones of the film are this one
//   iso      the closed mission and its ratings, in the board's own units (the card 334 wide): the card `chip` tall with its Rate row, `rated` with the raters' faces on it; a rating
//            (`card` tall, `cardW` wide) starts `drop` under what it hangs from. The whole tree (the card, Anna's rating under it, the peers' two under hers, side by side) is 668
//            units tall and 484 wide: seen `iso.k` times bigger it takes the stage's height less 20 px over it and under it -> the card is 530 px wide, a rating 359 x 260. ONE
//            size for the three sentences (nothing zooms); the group is in the middle of the height each time: `alone`, `self`, `peer` are the card's top then (442, 234, 26).
//            (The same numbers are in components/remotion/QualityCut.css `.rc-iq-iso.is-stack`: change both.)
const RATE = {chip: 144, rated: 184, drop: 78, card: 164, cardW: 226, gap: 32};
const MOB = (() => {
  const F = MOBILE.frame, cx = F.x + F.w / 2, cy = F.y + F.h / 2;
  const tk = F.w / TABLET.frame.w, tablet = {x: F.x - TABLET.frame.x * tk, y: cy - (TABLET.frame.h / 2 + TABLET.frame.y) * tk, w: TABLET.w * tk};
  const pk = 1.28, pw = DEVICE.w * pk, ph = DEVICE.h * pk, face = 78 * pk;
  const phone = {x: cx - pw / 2, y: cy - ph / 2, k: pk, w: pw, h: ph, who: MISSION_PHONE.who,
    face: {x: cx - face / 2, y: cy - ph / 2 + (DEVICE.bezel + 12 + 17.5) * pk - face / 2, s: face, src: MISSION_PHONE.face.src}};
  const all = RATE.rated + 2 * (RATE.drop + RATE.card), ik = (F.h - 40) / all, iw = ISO.card * ik, top = h => cy - (h * ik) / 2;
  const iso = {k: ik, w: iw, x: cx - iw / 2, alone: top(RATE.chip), self: top((RATE.chip + RATE.rated) / 2 + RATE.drop + RATE.card), peer: top(all)};
  return {tablet, phone, iso};
})();

// ---- a tablet: the product's board in the flat black frame (.rc-device), `tab` {x, y, w}; `overlay`: drawn over its board (the Knowledge Base, Business Proofs); `menu`: its menu open (the cursor
// opened it), `menuPop` how much it is seen (it pops from its corner, the board dims behind it; it stays open, unseen, while the cursor sets off from one of its items) ----
// (`op`: the mobile film's, where a tablet fades where it stands: given only there; not given, the tablet is drawn exactly as it always was)
function Tablet({tab, name, missions, title, elapsed, overlay, menu = false, menuPop = 0, op = 1}) {
  const demo = useMemo(() => ({missions, elapsed, selected: null, menuOpen: menu, boardTitle: title, businessMediaLabel: 'Business Media'}), [missions, elapsed, title, menu]);
  return <div className="rc-device rc-iq-tablet" data-rc-iq={name} data-cut-part="Tablet" data-cut-lift="" style={{transform: `translate(${tab.x}px, ${tab.y}px) scale(${tab.w / 1000})`, '--rc-menu': menuPop.toFixed(3), ...(op < 1 ? {opacity: op.toFixed(3)} : null)}}>
    <InteractiveMissionBoard device="tablet" referenceLayout initialScreen="board" initialMissions={missions} demoState={demo} demoOverlay={overlay}/>
  </div>;
}

// ---- 1 · the Team Board, the Knowledge Base coming in over it (the board dimmed as it comes) ----
// (THE MOBILE FILM: the tablet's frame is as wide as the stage and stands in the middle of its height, `MOB.tablet`; everything on it is where it is on the tablet: written, NOT looked at)
function Knowledge({cut, t, mobile = false}) {
  const k = cut.kbAt(t);
  if (!k) return null;
  const overlay = k.kb.reveal > 0.001 ? <div className="rc-iq-kb" style={{'--rc-shade': k.kb.reveal.toFixed(3)}}><KnowledgeBase frame={{kb: k.kb}} playing speed={1} Video={CutVideo}/></div> : null;
  return <Tablet tab={mobile ? MOB.tablet : FULL} name="kb-tablet" missions={BOARD_MISSIONS} title="Team Board" elapsed={k.elapsed} overlay={overlay} menu={k.menu} menuPop={k.menuPop}/>;
}

// ---- 2-5 · the mission by itself: the demo's panel, opening from its summary card (`expand`), its window scrolled so the checkpoint the plan names sits under the pinned summary (the demo's own
// placing: ImprovedQualityV2Demo); in Spanish, a second panel comes over it and goes (`es`). Measured and placed each frame. ----
function placeMission(box, m) {
  if (!box) return;
  const clip = box.querySelector('.rc-iq-clip'), layers = [...box.querySelectorAll('.rc-iq-layer')];
  const first = layers[0], win0 = first?.querySelector('.iq2-m-window'), card0 = first?.querySelector('.iq2-m-summary');
  if (!clip || !win0 || !card0) return;
  // opening: only its summary card is seen, centered, then the whole panel (the demo's clip)
  const e = m.expand, H = box.offsetHeight, top = card0.offsetTop + win0.offsetTop, bottom = top + card0.offsetHeight;
  clip.style.transform = e < 1 ? `translateY(${((H / 2 - (top + bottom) / 2) * (1 - e)).toFixed(2)}px)` : '';
  clip.style.clipPath = e < 1 ? `inset(${(top * (1 - e)).toFixed(2)}px 0 ${((H - bottom) * (1 - e)).toFixed(2)}px 0 round ${(14 + 4 * e).toFixed(2)}px)` : '';
  // the scroll, in each panel (their words are not as long in Spanish)
  for (const layer of layers) {
    const content = layer.querySelector('.iq2-m-content'), win = layer.querySelector('.iq2-m-window'), chip = content?.querySelector('.iq2-m-summary');
    if (!content || !win || !chip) continue;
    const at = key => { if (key === 'top') return 0; const el = content.querySelector(`[data-iq-target="${key}"]`); return el ? el.getBoundingClientRect().top - content.getBoundingClientRect().top : 0; };
    const k = content.getBoundingClientRect().height / content.offsetHeight || 1, max = Math.max(0, content.offsetHeight - win.clientHeight), pinned = chip.offsetHeight;
    const place = key => (key === 'top' ? 0 : at(key) / k - pinned - (key.startsWith('yes-') ? STEP_SPOT : 8));
    const {from, to, p} = m.scroll, y = Math.min(max, Math.max(0, mix(place(from), place(to), p)));
    content.style.transform = `translateY(${(-y).toFixed(2)}px)`;
    chip.style.transform = `translateY(${y.toFixed(2)}px)`;
    chip.style.boxShadow = y > 2 ? '0 10px 14px -10px rgb(21 39 54 / 30%)' : 'none';
  }
}
// IN ITS PHONE (`m.phone`: the plan's `MISSION_PHONE`, the layouts that play): the same panel, as wide as the phone's screen and as tall as what is left under its status bar (`m.x`,
// `m.y`, `m.s`, `m.h` are then its place in that screen), is the overlay of the product's phone (`Device` round a PhoneShell, her board behind it: the one mission she has claimed), her
// face on the phone's island. What the plan presses and outlines is found as before (`data-rc-iq` is on the panel); the phone, with all that is in it, is one piece on the board All
// storyboards, the face another.
const IN_HAND = [{label: 'Open - 0'}, {label: 'Claimed - 1', active: true}, {label: 'Closed - 0'}];
function Mission({m, name, under = false}) {
  const box = useRef(null);
  useLayoutEffect(() => { if (m) placeMission(box.current, m); });
  if (!m) return null;
  const es = m.es ?? 0, ph = m.phone ?? null;
  const panel = <div ref={box} className={`rc-iq-mission${under ? ' is-under' : ''}${ph ? ' is-inphone' : ''}`} data-rc-iq={name} data-cut-part={ph ? undefined : 'Mission'} data-cut-lift={ph ? undefined : ''} style={{left: m.x, top: m.y, width: MISSION.w, height: m.h ?? MISSION.h, transform: `scale(${m.s})`}}>
    <div className="rc-iq-clip">
      <div className="rc-iq-layer"><StoryMission frame={m.frame} playing speed={1} Video={CutVideo}/></div>
      {es > 0.001 && <div className="rc-iq-layer" style={{opacity: es}}><StoryMission frame={{...m.frame, mission: {...m.frame.mission, translated: true}}} playing speed={1} Video={CutVideo}/></div>}
    </div>
  </div>;
  if (!ph) return panel;
  return <>
    <Device x={ph.x} y={ph.y} k={ph.k} name={`Phone ${ph.who}`}><PhoneShell title="Personal Board" tabs={IN_HAND} overlay={<div className="rc-sp-inphone">{panel}</div>}/></Device>
    <div className="rc-iq-face" data-cut-part={`Person ${ph.who}`} style={{left: ph.face.x, top: ph.face.y, width: ph.face.s, height: ph.face.s}}><Img src={ph.face.src} alt=""/></div>
  </>;
}

// ---- 6 · the closed mission out of its board, with Anna's rating under it and the peers' at its right (the demo's IsoMission), placed so all of it stays in the middle. Its purple lines are the cut's own
// (the user, 2026-11-05: "clean the purple lines too sometimes they feel disconnected": the panel's own are pieces placed by fixed offsets, apart from the cards while they come in): ONE path from the
// card to each rating, measured on the cards each frame so it always starts on the card and ends on the rating, with round corners, drawn out of the card like a trim path as the rating comes ----
function placeLines(layer, svg, lines) {
  if (!layer || !svg || !lines) return;
  const S = svg.getBoundingClientRect(), k = S.width / 1600 || 1, paths = svg.querySelectorAll('path'); // (measured from the lines' own layer, 1600 x 900 at the art's origin: right wherever the art is drawn, `artDy`)
  const chip = layer.querySelector('.iq2-iso-stack > .chip') ?? layer.querySelector('.chip'), self = layer.querySelector('.iq2-rating--self .iq2-rate-card'), peers = [...layer.querySelectorAll('.iq2-peer-slot .iq2-rate-card')];
  const draw = (path, d, p) => { if (!d || p <= 0.001) { path.style.visibility = 'hidden'; return; } path.style.visibility = ''; path.setAttribute('d', d); path.style.strokeDashoffset = (1 - p).toFixed(4); };
  if (!chip) { paths.forEach(path => draw(path, null, 0)); return; }
  const c = boxOn(chip, S, k), u = c.w / ISO.card, R = 12 * u, f = n => n.toFixed(2);
  // Anna's: straight down from the card, under its left, into the top of her rating (each end tucked under its card)
  if (self) { const s = boxOn(self, S, k), x = s.x + 36 * u; draw(paths[0], `M ${f(x)} ${f(c.y + c.h - 6)} V ${f(s.y + 6)}`, lines.self); } else draw(paths[0], null, 0);
  // each peer's: out of the card's right, along to the bracket, down to the rating's middle, into its left
  const y0 = c.y + c.h - 36 * u, bx = c.x + c.w + 29 * u;
  [0, 1].forEach(i => {
    const card = peers[i];
    if (!card) { draw(paths[1 + i], null, 0); return; }
    const p = boxOn(card, S, k), y1 = p.y + p.h / 2, r = Math.min(R, Math.abs(y1 - y0) / 2);
    draw(paths[1 + i], `M ${f(c.x + c.w - 6)} ${f(y0)} H ${f(bx - r)} Q ${f(bx)} ${f(y0)} ${f(bx)} ${f(y0 + r)} V ${f(y1 - r)} Q ${f(bx)} ${f(y1)} ${f(bx + r)} ${f(y1)} H ${f(p.x + 6)}`, lines.peers[i] ?? 0);
  });
}
// THE MOBILE FILM (the user, 2026-11-23: "use the vertical space instead of just using the horizontal one, so that if a mission ... is on the right in the desktop version ... move
// it down"; written, NOT looked at): the peers' ratings are not at the mission's right but UNDER Anna's, side by side (components/remotion/QualityCut.css `.rc-iq-iso.is-stack`), so
// the three purple lines all go STRAIGHT DOWN from the card: Anna's as it was (36 units in from her rating's left), each peer's from 20 units inside the card's left and right edges,
// down the side of Anna's rating, into the top of its own (each end tucked under its card). Measured on the cards each frame and drawn like a trim path, as `placeLines` does
function placeLinesDown(layer, svg, lines) {
  if (!layer || !svg || !lines) return;
  const S = svg.getBoundingClientRect(), k = S.width / 1600 || 1, paths = svg.querySelectorAll('path');
  const chip = layer.querySelector('.iq2-iso-stack > .chip') ?? layer.querySelector('.chip'), self = layer.querySelector('.iq2-rating--self .iq2-rate-card'), peers = [...layer.querySelectorAll('.iq2-peer-slot .iq2-rate-card')];
  const draw = (path, d, p) => { if (!d || p <= 0.001) { path.style.visibility = 'hidden'; return; } path.style.visibility = ''; path.setAttribute('d', d); path.style.strokeDashoffset = (1 - p).toFixed(4); };
  if (!chip) { paths.forEach(path => draw(path, null, 0)); return; }
  const c = boxOn(chip, S, k), u = c.w / ISO.card, f = n => n.toFixed(2);
  const down = (path, card, xOf, p) => { if (!card) { draw(path, null, 0); return; } const b = boxOn(card, S, k); draw(path, `M ${f(xOf(b))} ${f(c.y + c.h - 6)} V ${f(b.y + 6)}`, p); };
  down(paths[0], self, b => b.x + 36 * u, lines.self);
  down(paths[1], peers[0], () => c.x + 20 * u, lines.peers[0] ?? 0);
  down(paths[2], peers[1], () => c.x + c.w - 20 * u, lines.peers[1] ?? 0);
}
// (THE MOBILE FILM: the card is `MOB.iso.w` wide from the first sentence to the last, in the middle of the stage's width; it glides UP as its ratings come under it, at the plan's own
// beats and speed (`B.toSelf`, `B.toPeer`: where the horizontal film moves it up, then to the left), so the group is in the middle of the stage's height each time)
function Ratings({cut, t, mobile = false}) {
  const r = cut.isoAt(t), layer = useRef(null), svg = useRef(null);
  useLayoutEffect(() => { if (r) (mobile ? placeLinesDown : placeLines)(layer.current, svg.current, r.lines); });
  if (!r) return null;
  const at = mobile ? {x: MOB.iso.x, y: mix(mix(MOB.iso.alone, MOB.iso.self, prog(t, cut.B.toSelf, M)), MOB.iso.peer, prog(t, cut.B.toPeer, M)), w: MOB.iso.w} : r;
  return <>
    <svg ref={svg} className="rc-iq-lines" viewBox="0 0 1600 900" aria-hidden="true" data-cut-part="Rating lines" data-cut-lift="">{[0, 1, 2].map(i => <path key={i} pathLength="1"/>)}</svg>
    <div ref={layer} className={`iq2-iso-layer rc-iq-iso${mobile ? ' is-stack' : ''}`} data-rc-iq="iso" data-cut-part="Ratings" data-cut-lift="" style={{transform: `translate(${at.x.toFixed(2)}px, ${at.y.toFixed(2)}px) scale(${(at.w / ISO.card).toFixed(4)})`}}>
      <IsoMission mission={{...RATED, ratings: r.ratings}} frame={{rating: r.rating}} width={ISO.card}/>
    </div>
  </>;
}

// ---- 7 · Team A's tablet with Business Proofs, then a phone beside it with the same proofs, both scrolled through them ----
// THE MOBILE FILM (the user, 2026-11-23: "a view that doesn't zoom in and zoom out whatsoever ... use the vertical space"; written, NOT looked at): the tablet's frame is as wide as
// the stage and stays where it is (`MOB.tablet`: it does not get smaller, it does not go to the left). A tablet that wide and a phone under it do not both fit at a size a phone can
// be read at (the phone would be 230 px wide), so the phone does not join it: from `B.split` the tablet FADES WHERE IT STANDS (half a second) and the phone comes in ITS place, in
// the middle of the stage, as tall as the stage (`MOB.phone`: the mission's phone, the same size), with the same Business Proofs, which the cursor then swipes through. The tablet
// stays in the page unseen: the cursor sets off from its list to the phone
function Proofs({cut, t, mobile = false}) {
  const p = cut.proofsAt(t);
  if (!p) return null;
  const pin = p.proofs.in, overlay = pin > 0.001 ? <div className="iq-bp-layer" style={{opacity: Math.min(1, pin * 1.5), transform: `translateX(${(4 * (1 - pin)).toFixed(2)}%)`}}><BusinessProofs tablet scroll={p.proofs.scroll}/></div> : null;
  return <>
    <Tablet tab={mobile ? MOB.tablet : p.tab} name="tablet" missions={TEAM_A} title="Team A" elapsed={p.elapsed} overlay={overlay} menu={p.menu} menuPop={p.menuPop} op={mobile ? 1 - prog(t, cut.B.split, 0.5) : 1}/>
    {/* (`cut.device`, the layouts that play: the phone is the product's own, `Device`, in the same box: as wide, a little shorter, centered where the old one is; it pops and fades by
        its box, as the old one does) */}
    {p.phone && !cut.device && <div className="rc-iq-phone" data-rc-iq="phone" data-cut-part="Phone" data-cut-lift="" style={{left: p.phone.x, top: p.phone.y, width: PHONE.w, opacity: p.phone.op, transform: `scale(${p.phone.pop.toFixed(4)})`}}>
      <div className="ph-fit"><PhoneShell title="Team A" tabs={[{label: 'Open - 3', active: true}, {label: 'Claimed - 2'}, {label: 'Closed - 4'}]} overlay={<div className="iq-bp-layer"><BusinessProofs scroll={p.proofs.scroll}/></div>}/></div>
    </div>}
    {p.phone && cut.device && <div className="rc-iq-phone is-device" data-rc-iq="phone" data-cut-part="Phone" data-cut-lift="" style={mobile
      ? {left: MOB.phone.x, top: MOB.phone.y, width: MOB.phone.w, height: MOB.phone.h, opacity: p.phone.op, transform: `scale(${p.phone.pop.toFixed(4)})`}
      : {left: p.phone.x, top: p.phone.y + PROOF_PHONE.dy, width: PHONE.w, height: PROOF_PHONE.h, opacity: p.phone.op, transform: `scale(${p.phone.pop.toFixed(4)})`}}>
      <Device x={0} y={0} k={mobile ? MOB.phone.k : PROOF_PHONE.k}><PhoneShell title="Team A" tabs={[{label: 'Open - 3', active: true}, {label: 'Claimed - 2'}, {label: 'Closed - 4'}]} overlay={<div className="iq-bp-layer"><BusinessProofs scroll={p.proofs.scroll}/></div>}/></Device>
    </div>}
  </>;
}

// ---- 8, THE MOBILE FILM · the web Usage Report: THE DESKTOP FIRST, THEN ITS CARD (the user, 2026-11-23: "all dashboard have a smaller version where we use vertical space more ...
// clean and clear", "changing a name in horizontal version should change the vertical only the space usage is different", "don't scroll down in mobile in dashboard since we have the
// vertical space", "first show a desktop with the dashboard view then morph it into something smaller that has what we need"; written, NOT looked at). The approved card is the
// Overview's (components/remotion/CompactBoard.jsx); the Usage Report is another page, so it has a card of its own here, made the same way, with that card's own look (its classes,
// .mcb-*: white, round, the logo and the page's name, a bold header with the blue line, rows of 72 px, the page's own Poppins medium at 22 px, the product's blue toggle squares and
// gray L lines, pale blue group rows) and a few classes of its own (.rc-iqm-*, QualityCut.css):
//   - THE SAME DATA: the missions the page lists (lib/businessProofs.mjs, what components/UsageReport.jsx draws when it is given no rows): each mission's row, then who performed it
//     with how many proofs and its date and time, then its photos once Gallery View is ticked (`web.gallery`, `web.rows`: the page's own frame). Only what the film is about: the
//     columns Name, Proof, Date & Time; no number before a name, every name on one line
//   - NEVER SCROLLED: the four missions with their photos open are 1084 px, the stage's height; `web.scroll` is not used. (So the swipe the cursor makes on the page does nothing
//     here, and the hand is not seen while it makes it: `mobileCursor`, at the bottom of this file.)
//   - what the plan outlines and presses is found in it, under `data-rc-iq="report"`: Gallery View (`gallery-view`), the rows' window (`.iq-ur-window`: the class is only there to
//     be found), each performer's name in a span of its own (`web-name-<i>`), each date (`web-date-<i>`). The desktop copy is not under that name, so nothing is looked for in it
//   - THE DESKTOP FIRST: the real page, whole (the horizontal film's 1600 x 700), on a flat black monitor (.mcb-desk) for `CARD.hold` s, then it grows and goes as the card comes
//     (`CARD.morph` s): BY THE FILM'S CLOCK, the real seconds since the web scene's art starts to come (`B.web`), so a picture is the same however it is reached. The cursor's
//     click on Gallery View is 1.56 s after `B.web`: the card is whole 0.3 s before it. The card is laid out from the first picture (unseen), so the cursor finds its way to it
const CARD = {hold: 0.75, morph: 0.5, desk: 170, bezel: 14, row: 72, strip: 86, cols: [['Name', 430], ['Proof', 130], ['Date & Time', 300]], stem: 31, reach: 16, inset: 37};
// (`hold`, `morph`: the desktop's seconds; `desk`, `bezel`: the monitor's top and its frame, the approved card's; `row`: a row's height; `strip`: a row of photos, open; `cols`: the
// card's columns and their widths, 860 in all; `stem`, `reach`, `inset`: the tree's line under a mission's blue square, how far the L goes, where a performer's name starts)
// '09-23-26 08:29 PM' -> '09/23/2026, 08:29 PM' (the web app's format: components/UsageReport.jsx has the same, not exported)
const webDate = d => { const [date, ...time] = d.split(' '); const [m, day, y] = date.split('-'); return `${m}/${day}/20${y}, ${time.join(' ')}`; };
function ReportCard({cut, t, web}) {
  const F = MOBILE.frame, age = cut.since ? cut.since(t, cut.B.web) : t - cut.B.web;
  const x = clamp((age - CARD.hold) / CARD.morph), q = x * x * (3 - 2 * x); // (0: the desktop; 1: the card)
  const screenW = F.w - 2 * CARD.bezel, k = screenW / REPORT.page, open = clamp(web.rows);
  const group = <colgroup>{CARD.cols.map(([name, w]) => <col key={name} style={{width: w}}/>)}</colgroup>;
  return <div className="mcb rc-iqm">
    <div className="mcb-card rc-iqm-card" data-rc-iq="report" data-cut-part="Web report" style={{display: 'block', left: F.x, top: F.y, width: F.w, opacity: q.toFixed(3), transform: `scale(${(0.9 + 0.1 * q).toFixed(4)})`}}>
      <header className="mcb-top"><Img src="/mission-logo.png" alt=""/><b>Usage Report</b>
        <span className="rc-iqm-gallery" data-iq-target="gallery-view"><i className={`rc-iqm-check${web.gallery ? ' is-checked' : ''}`}>{web.gallery && <svg viewBox="0 0 16 16" aria-hidden="true"><path d="m3.5 8.5 3 3 6-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>}</i>Gallery View</span>
      </header>
      <table className="mcb-table mcb-head">{group}
        <thead><tr>{CARD.cols.map(([name], i) => <th key={name} className={i ? undefined : 'is-name'}><div><span>{name}</span><i aria-hidden="true">⋮</i></div></th>)}</tr></thead>
      </table>
      <div className="iq-ur-window rc-iqm-window"><table className="mcb-table">{group}
        <tbody>{BUSINESS_PROOFS.map((m, i) => <Fragment key={m.id}>
          {/* the mission: a group's row (pale blue, the blue square, the line going down to who performed it) */}
          <tr className="mcb-row is-person">
            <td className="is-name"><div className="mcb-cell" style={{height: CARD.row}}><i className="mcb-stem" aria-hidden="true" style={{left: CARD.stem}}/>
              <span className="mcb-name is-group"><span className="mcb-chevron"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></span><span className="mcb-label">{m.title}</span><span className="mcb-count">1</span></span>
            </div></td>
            <td><div className="mcb-cell is-center" style={{height: CARD.row}}/></td>
            <td><div className="mcb-cell is-center" style={{height: CARD.row}}/></td>
          </tr>
          {/* who performed it (the L from the mission's line), how many proofs, its date and time */}
          <tr className="mcb-row is-item">
            <td className="is-name"><div className="mcb-cell" style={{height: CARD.row}}><i className="mcb-l" aria-hidden="true" style={{left: CARD.stem, width: CARD.reach}}/>
              <span className="mcb-name is-item" style={{paddingLeft: CARD.inset}}><span className="rc-iqm-who"><b data-iq-target={`web-name-${i}`}>{m.performer}</b></span></span>
            </div></td>
            <td><div className="mcb-cell is-center" style={{height: CARD.row}}><span className="rc-iqm-proof"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 5h18v14H3zM8 11a2 2 0 1 0 0-4 2 2 0 0 0 0 4M21 16l-6-6-9 9" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"/></svg>{m.photos.length + (m.more || 0)}</span></div></td>
            <td><div className="mcb-cell is-center" style={{height: CARD.row}}><time className="rc-iqm-when" data-iq-target={`web-date-${i}`}>{webDate(m.date)}</time></div></td>
          </tr>
          {/* its photos: the row opens as Gallery View is ticked (`web.rows`, 0 to 1) */}
          <tr className="rc-iqm-photos"><td colSpan={CARD.cols.length} style={{borderBottomWidth: open > 0.02 ? 1 : 0}}><div className="rc-iqm-strip" style={{height: CARD.strip * open}}>
            <div className="rc-iqm-shots" style={{height: CARD.strip, opacity: Math.min(1, open * 1.4)}}>{m.photos.map((p, j) => <span key={p.name} role="img" aria-label={p.alt} style={{backgroundImage: `url('${proofSrc(p.name)}')`}}>{m.more && j === m.photos.length - 1 ? <em>+{m.more}</em> : null}</span>)}</div>
          </div></td></tr>
        </Fragment>)}</tbody>
      </table></div>
    </div>
    {/* the desktop: the page itself, whole, on a monitor (not under the report's name: what the plan looks for is in the card) */}
    {q < 1 && <div className="mcb-desk" data-cut-part="Desktop" style={{left: F.x, top: CARD.desk, width: F.w, opacity: (1 - q).toFixed(3), transform: `scale(${(1 + 0.45 * q).toFixed(4)})`}}>
      <div className="mcb-screen" style={{width: screenW, height: Math.round(REPORT.h * k), borderWidth: CARD.bezel}}><div className="mcb-page" style={{height: REPORT.h, transform: `scale(${k.toFixed(5)})`}}><div className="iq2-report-page"><UsageReport web={web}/></div></div></div>
      <i className="mcb-stand" aria-hidden="true"/>
    </div>}
  </div>;
}

// ---- 8 · the web Usage Report, nearly edge to edge ----
function Report({cut, t, mobile = false}) {
  const w = cut.webAt(t);
  if (!w) return null;
  if (mobile) return <ReportCard cut={cut} t={t} web={w}/>; // (the mobile film: the desktop for a moment, then the page's card)
  return <div className="iq2-report rc-iq-report" data-rc-iq="report" data-cut-part="Web report" data-cut-lift="" style={{left: REPORT.x, top: REPORT.y, width: REPORT.page, height: REPORT.h, transform: `scale(${REPORT.s})`}}>
    <div className="iq2-report-page"><UsageReport web={w}/></div>
  </div>;
}

// ---- 9 · the closing words: the mission, done (the guidance), beside the tablet with its proofs (the oversight) ----
function End({cut, t}) {
  const e = cut.endAt(t);
  if (!e) return null;
  return <div className="rc-iq-end" style={{opacity: e.op}}>
    <Mission m={{...e.mission, expand: 1, scroll: TOP, es: 0}} name="end-mission"/>
    <Tablet tab={e.tablet} name="end-tablet" missions={TEAM_A} title="Team A" elapsed={e.elapsed} overlay={<div className="iq-bp-layer"><BusinessProofs tablet scroll={0}/></div>}/>
  </div>;
}

// THE MOBILE FILM, the cursor (written, NOT looked at). The plan is not touched: its stops, their seconds and what they press are the horizontal film's. The films' frame is given
// the same cut with a cursor that is the plan's own (`mobileCursor`), but for two things that only the vertical picture has:
//   - WHERE IT COMES IN FROM. In the horizontal film the hand comes in from the left of the words. In the mobile picture the words are under the window, not in the film's layer,
//     so the frame's cursor falls back on a fixed point, (560, 790): with the mobile stage that point is in the middle of the art (on the phone's screen, on the tablet). Here it
//     comes in from the stage's bottom left instead, under the art, where the words are: `HAND_IN` (an unseen mark in the art; the frame measures it like any other stop)
//   - THE SWIPE ON THE WEB REPORT. The report's card is never scrolled ("don't scroll down in mobile in dashboard since we have the vertical space"), so the swipe the plan's
//     cursor makes on that page (`B.remote`, 2.4 s) would be a hand rubbing a still card. The hand is NOT SEEN for that one stop: it fades where it stands, on Gallery View, as it
//     would set off for the swipe, and comes in again (from `HAND_IN`, as at the start of a run) to point at who performed. Every other stop is as it is: the swipes on the
//     tablet's and the phone's Business Proofs do scroll
// To have the plan's cursor as it is after all: give the frame `cut` (QualityCut, below).
const HAND_IN = {x: 450, y: 1090, name: 'hand-in'}; // (the film's px: under the phone, the tablet and the cards, at the left; the film's layer is seen down to y 1140)
const mobileCursor = cut => {
  const entry = {kind: 'click', target: `[data-rc-iq="${HAND_IN.name}"]`, anchor: {x: 0.5, y: 0.5}, pad: null, within: null, q: 0};
  const dead = s => s?.kind === 'swipe' && String(s.target ?? '').startsWith('[data-rc-iq="report"]');
  return Object.assign(function cursorAt(t) {
    const c = cut.cursorAt(t);
    if (!c) return c;
    const from = c.from?.entry ? entry : c.from;
    if (dead(c.to)) return {...c, from, to: from, p: 1, press: 0, ripple: null, op: c.op * (1 - clamp(c.p / 0.5))}; // (`c.p`: how far it would be on its way to the swipe: it stays, and fades)
    if (dead(c.from)) return {...c, from: entry, op: c.op * clamp(c.p / 0.3)};                                   // (after it: in again from the stage's bottom left)
    return from === c.from ? c : {...c, from};
  }, {stops: cut.cursorAt.stops});
};

export default function QualityCut({words = null, layout = null, hide = null}) {
  const frame = useCurrentFrame(), config = useVideoConfig(), {fps} = config, stage = useRef(null);
  const cut = useMemo(() => makeQualityCut(words ?? undefined, {layout}), [words, layout]), t = cut.planAt ? cut.planAt(frame / fps) : frame / fps;
  // THE MOBILE FILM (a portrait picture: lib/remotion/mobileCore.mjs; the top of this file says how it is laid out; written, NOT looked at). Only the layouts that play are laid out
  // for it (`cut.device`: 'ie' and the narrator's, the mission in its phone); the others keep the mobile frame's camera that follows, as before
  const mobile = isMobile(config) && !!cut.device;
  const film = useMemo(() => (mobile && cut.cursorAt ? {...cut, cursorAt: mobileCursor(cut)} : cut), [cut, mobile]); // (the horizontal film: the cut itself)
  const mission = cut.missionAt(t);
  return <CutFrame cut={film} t={t} hide={hide} stage={stage}>
    {/* (the mobile stage: the camera looks at this box and at nothing else, so it never moves; and the unseen mark the cursor comes in from, `HAND_IN`) */}
    {mobile && <MobileBox/>}
    {mobile && <i aria-hidden="true" data-rc-iq={HAND_IN.name} style={{position: 'absolute', left: HAND_IN.x, top: HAND_IN.y, width: 1, height: 1, pointerEvents: 'none'}}/>}
    {/* the art that has the words under it, in the band: drawn `cut.artDy` px lower when the cut says so (the layout 'ie': as much room over it as between it and the words, Increased
        Efficiency's way; .rc-iq-ie: what that layout changes in its look). The mission has no words under it and stays where it is; it is over these (z 9) as it always was
        (the mobile film: not lower, there is no band in its picture: `MOB`'s places are the stage's own) */}
    <div className={`rc-iq-art${cut.artDy ? ' rc-iq-ie' : ''}`} style={cut.artDy ? {transform: `translateY(${mobile ? 0 : cut.artDy}px)`} : undefined}>
      <Knowledge cut={cut} t={t} mobile={mobile}/>
      <Ratings cut={cut} t={t} mobile={mobile}/>
      <Proofs cut={cut} t={t} mobile={mobile}/>
      <Report cut={cut} t={t} mobile={mobile}/>
      <End cut={cut} t={t}/>
    </div>
    {/* (the mobile film: the mission's phone as tall as the stage, in its middle, her face on its island: `MOB.phone`; the panel in its screen is placed by the phone) */}
    <Mission m={mobile && mission?.phone ? {...mission, phone: MOB.phone} : mission} name="mission" under={layout === 'under'}/>
  </CutFrame>;
}
