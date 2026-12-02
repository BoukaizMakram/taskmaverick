'use client';
// Risk & Liability, the Remotion cut: a Remotion composition (1600 x 900 drawn, scaled to the video's size) made of the product's own pieces, each set by
// lib/remotion/riskCut.mjs as a function of the time (why it is told this way: the top of that file). Written 2026-11-24 ("now do risk and knowledge and do their mobile
// version"), NOT looked at or played; NOT REGISTERED YET (components/remotion/index.js, lib/remotion/cuts.mjs: someone else's job).
// Props (Remotion's input props): `words`, the words retyped ({key: text}, lib/remotion/cutWords.mjs: the cut is made from them, `makeRiskCut`), `hide`, the key of the text
// being retyped, `layout` ('narrator': the same film with the narrator's voice).
// The frame, the title, the words, the cursor and the outlines are every cut's (components/remotion/CutParts.jsx); the layer, the cards, the arrow, THE PHONE and the lesson
// paged in it are the section films' (components/remotion/SectionParts.jsx). The art, one layer a kind of scene:
//   cards   the Discrimination Survey posted to three people: three cards in a row, each one's person a face at its card's right (its name under it)
//   phone   the phone (`Device` round a PhoneShell), big, at the left of its words, its person's face on its island. In it the section's own panels, as wide as the phone's
//           screen (components/sections/RiskStage.jsx `RiskPanel`, in `.rc-sp-inphone` boxes, `IN_PHONE`): Ben R's survey, then the alert opened over it, then his next
//           survey over that, and the lesson of its training paged over it (`LessonMission`). At the phone's right, LEVEL WITH THE ANSWER THAT RAISED IT (this file measures
//           where that answer is: `Wide`), the Discrimination Alert's ticket, a purple arrow from the phone's edge straight into it, the responder's face at the ticket's
//           right; that face goes to the phone's island as the ticket is opened
//   web     the web report "HR Survey Records", edge to edge over the band (the section's page in its `bare` way), Ben R's row opened by the plan's numbers
// On the board All storyboards every piece is a layer of its own (`data-cut-part`). Classes of its own: .rc-rk-* (components/remotion/RiskCut.css).
// IN THE MOBILE FILM (a vertical picture, `isMobile`) the same pieces, in the same states at the same seconds, are laid out in the mobile stage, one thing under the other:
// `MOB` below; the report is then its smaller card (components/remotion/RiskRecordsCard.jsx).
import {useLayoutEffect, useMemo, useRef, useState} from 'react';
import {Img, useCurrentFrame, useVideoConfig} from 'remotion';
import {CutFrame, MobileBox} from './CutParts';
import {Arrow, Card, Device, Layer, LessonMission} from './SectionParts';
import {RiskRecordsCard} from './RiskRecordsCard'; // (the report's smaller card: the mobile film only)
import PhoneShell from '../PhoneShell';
import RiskStage, {RiskPanel} from '../sections/RiskStage';
import {ANSWERED, BOARD, IN_PHONE, PHONE, RAISED, ROW, THREAD, TRIGGER, faceOn, makeRiskCut} from '@/lib/remotion/riskCut.mjs';
import {CUT_W, POP, clamp, mix, prog} from '@/lib/remotion/cutCore.mjs';
import {CARD, DEVICE} from '@/lib/remotion/sectionCore.mjs';
import {MOBILE, isMobile} from '@/lib/remotion/mobileCore.mjs';
import '../EfficiencyStoryDemo.css';       // (the films' shared pieces the sections' art leans on, as components/sections/SectionStage.jsx imports them)
import '../ImprovedQualityDemo.css';       // .iq-ur (the web page)
import '../ImprovedQualityV2Demo.css';     // .iq2-report (the web window), .iq2-mission (a mission's panel)
import '../LiveOversightDemo.css';         // .iq-dr-* (the report's rows and a survey's answers)
import '../EfficiencyV2Demo.css';
import '../web/web.css';
import '../sections/sections.css';
import '../sections/sectionStyles';        // .sec-rk-* (the report's own), .sec-tr-face (a person's face)
import './OversightCut.css';               // .rc-lo-board, .rc-lo-page: a web page edge to edge, no border, corners or shadow
import './RiskCut.css';

const PURPLE = '#7b3cf0'; // (the arrows of the flows: components/sections/parts.jsx)
const TABS = [{label: 'Open - 0'}, {label: 'Claimed - 1', active: true}, {label: 'Closed - 0'}]; // (the person's board behind what is opened: the one mission they have claimed)
// the answer that raises the alert, and the window its page is in (the survey's panel says its name, `data-rk-panel`; components/sections/parts.jsx names the answer)
const YES = `[data-rk-panel="survey"] [data-iq-target="yes-${TRIGGER}"]`, IN = '[data-rc-layer="phone"]';

// THE MOBILE FILM (a vertical picture; the user, 2026-11-23: "a view that doesn't zoom in and zoom out whatsoever", "use the vertical space instead of just using the horizontal
// one, so that if a mission ... is on the right in the desktop version ... move it down", "the drawer setup on top, then the tickets on the bottom", "make sure arrow coming out
// of the answer not the phone"; written, the places checked as numbers, NOT looked at). The film is laid out in the mobile stage (`MobileBox`: the camera looks at that box,
// x 370 to 1230 and y 6 to 1106 of the film's px, and never moves). The plan is the horizontal film's: the same seconds, words and states; only where things stand changes,
// here (`MOB`, the film's px). A scene changes where it stands (the layers fade over each other, as the plan has them); nothing slides to a side.
//   col     1 · the three surveys ONE UNDER THE OTHER, twice the board's size (668 x 258), each one's person OVER its card, the avatar and the name in one line (`line` px kept
//           for it): x 466 to 1134, y 45 to 1067
//   top     2 · Ben R's phone at the TOP, in the middle (`k` 0.8: 321 x 640, y 14 to 654), his face on its island
//   raised  2 · what his answer raises, UNDER the phone: the alert's ticket (`k` 1.5: 501 x 348, y 744 to 1092), the responder over it in one line (y 688). THE ARROW COMES
//           OUT OF THE ANSWER (`AnswerDown`): out of the phone's right side at the Yes's own height, measured each picture, to a lane `lane` beside the phone (x 1000), down
//           to the bar under the phone (`bar`, y 678), along it to the stage's middle and down onto the ticket's top (`tip`, y 732), clear of the responder's line, which is
//           at the ticket's left. (A phone at its own size, 800 px tall, would leave the ticket 190 px: the phone is smaller so that both read)
//   solo    3, 4 · THE PHONE BY ITSELF, as tall as the stage (`k` 1.3: 521 x 1040, y 36 to 1076): from the press on the ticket, which opens in the phone, nothing is under it.
//           It gets there by a fade in place (`dip` s out, `dip` s in: it goes with the ticket, then comes back big; never two phones at once, never a phone that grows)
//   the report is its smaller card (RiskRecordsCard.jsx): the page on a monitor first, then the card, 860 x 1100, the stage itself
const MOB = (() => {
  const F = MOBILE.frame, mid = F.x + F.w / 2;
  const ck = 2, cw = CARD.w * ck, ch = CARD.h * ck, line = 60, gap = 34, top = F.y + (F.h - (3 * (line + ch) + 2 * gap)) / 2;
  const col = {k: ck, x: mid - cw / 2, face: 48, faceY: i => top + i * (line + ch + gap), y: i => top + i * (line + ch + gap) + line};
  const pk = 0.8, pw = DEVICE.w * pk, ph = DEVICE.h * pk, py = F.y + 8, phone = {k: pk, x: mid - pw / 2, y: py, w: pw, h: ph};
  const tk = 1.5, tw = CARD.w * tk, th = CARD.ticket * tk, ty = Math.round(F.y + F.h - 14 - th);
  const raised = {k: tk, x: mid - tw / 2, y: ty, face: {s: 40, x: mid - tw / 2, y: ty - 56}, tip: [mid, ty - 12], bar: py + ph + 24, lane: mid + pw / 2 + 40, out: 5 * pk + 12, level: py + 491 * pk}; // (`level`: about where the Yes is, 491 px down the phone at its own size, until the picture measures it)
  const sk = 1.3, solo = {k: sk, x: mid - (DEVICE.w * sk) / 2, y: F.y + (F.h - DEVICE.h * sk) / 2};
  return {col, top: phone, raised, solo, dip: 0.32, arrow: 1.2}; // (`arrow`: how many times thicker the arrow is drawn than the horizontal film's, as the cards are bigger)
})();

// ---- a person: the avatar's own picture, `f.s` px, its top left at x, y; it pops with what it goes with (`f.pop`). `named`: its name under it (a mission's person, at the
// right of its card; `label`: how much the name is seen); on a phone's island it has none. `over`: the MOBILE film's way, the avatar and its name side by side in one line,
// standing OVER its card at its left (`.rc-rk-face.is-over`) ----
function Face({f, op = 1, named = false, over = false, label = 1}) {
  const pop = f.pop ?? 1;
  return <div className={`sec-tr-face rc-rk-face${over ? ' is-over' : ''}`} data-cut-part={`Person ${f.name}`} style={{left: f.x, top: f.y, width: f.s, opacity: (op * clamp(pop / 0.6)).toFixed(3), transform: pop < 1 ? `scale(${mix(0.6, 1, POP(clamp(pop))).toFixed(4)})` : undefined}}>
    <Img className="adx-avatar" src={f.src} alt="" style={{width: f.s, height: f.s}}/>{named ? <b style={label < 1 ? {opacity: label.toFixed(3)} : undefined}>{f.name}</b> : null}
  </div>;
}

// ---- what is opened in the phone (the PhoneShell's `overlay`): the section's panels, each in a `.rc-sp-inphone` box as wide as the screen (`IN_PHONE`), the next one in over
// the one before (the plan's `op`); the lesson of the survey's training paged over them (`LessonMission`). A panel's box says which it is (`data-rk-panel`) ----
const screenOf = p => <>
  {p.panels.map(q => <div key={q.id} className="rc-sp-inphone" data-rk-panel={q.id} style={q.op < 1 ? {opacity: q.op.toFixed(3)} : undefined}><RiskPanel s={{...q, place: IN_PHONE}}/></div>)}
  {p.lesson ? <LessonMission m={p.lesson}/> : null}
</>;

// ---- THE HORIZONTAL FILM'S PHONE SCENES: the phone big at the left, and at its right what Ben R's answer raises. THE TICKET STANDS LEVEL WITH THAT ANSWER: where the Yes is
// (the middle of its box, in stage px) is measured here once the panel is laid out (the panel's own effects run before this one), kept only as that one number, compared before
// it is set (`level`: nothing else is kept from one picture to the next); the ticket's middle and the responder's face are put at it, as far as the room at the phone's
// right allows (`RAISED.top` to `RAISED.bottom`: over the words), and THE ARROW IS AT THE ANSWER'S OWN HEIGHT (`ay`): a straight line out of the phone's edge into the
// ticket's left edge ----
function Wide({p}) {
  const me = useRef(null), [level, setLevel] = useState(null), R = RAISED;
  useLayoutEffect(() => {
    const root = me.current, stage = root?.closest('.rc-stage'), yes = root?.querySelector(YES);
    if (!stage || !yes) return;
    const S = stage.getBoundingClientRect(), K = S.width / CUT_W || 1, r = yes.getBoundingClientRect(), next = Math.round(((r.top + r.bottom) / 2 - S.top) / K);
    if (next !== level) setLevel(next);
  });
  const lv = clamp(level ?? R.level, R.top + R.h / 2, R.bottom - R.h / 2), island = faceOn(R.x0, PHONE.y, PHONE.k), k = p.ticket, d = p.responder;
  const ay = clamp(level ?? R.level, lv - R.h / 2 + R.into, lv + R.h / 2 - R.into); // (the arrow: at the answer's own height, as long as that meets the ticket's edge away from its corners)
  // the responder: at the ticket's right, level with it (its name under it: the two are centered on the ticket's middle together), then on its way to the phone's island
  const seat = {x: R.faceX, y: lv - R.face / 2 - 10, s: R.face}, dan = d ? {x: mix(seat.x, island.x, d.goes), y: mix(seat.y, island.y, d.goes), s: mix(seat.s, island.s, d.goes)} : null;
  return <div ref={me} className="rc-rk-sub">
    <Device x={R.x0} y={PHONE.y} k={PHONE.k} name="Phone"><PhoneShell title="Personal Board" tabs={TABS} overlay={screenOf(p)}/></Device>
    {p.owner.op > 0.001 && <Face f={{...p.owner, ...island}} op={p.owner.op}/>}
    {k && k.arrow * k.op > 0.001 && <Arrow a={{from: [R.from, ay], to: [R.to, ay], op: k.arrow * k.op}}/>}
    {k && <Card c={{id: k.id, x: R.cardX, y: lv - R.h / 2, k: R.k, pop: k.pop, op: k.op, mission: k.mission}} name={k.mission.title}/>}
    {d && d.op > 0.001 && <Face f={{...d, ...dan}} op={d.op} named label={1 - d.goes}/>}
  </div>;
}

// ---- THE MOBILE FILM'S ARROW OUT OF AN ANSWER (the user, 2026-11-23: "also make sure arrow coming out of the answer not the phone", "in mobile version"; written, NOT looked
// at). It is the shared one's way (components/remotion/MobilePhoneStack.jsx `AnswerArrow`, which is made for a phone at its own size at the top of the stage: this film's phone
// is smaller there, to leave the ticket room, so the line is drawn here, the same way): it STARTS AT THE ANSWER, at that answer's own height, MEASURED on the picture each time
// it is drawn (the middle of the answer's box, kept 8 px inside its page's window `within`), `out` px outside the phone's body on the side the answer is on (the right: every
// Yes is at the right of its row), goes out to the lane, DOWN beside the phone to the bar under it, along the bar and down onto the card, its head pointing down at `to`.
// Drawn out of the answer like a trim path (`p`), its head once it is there. NOTHING IS KEPT FROM ONE PICTURE TO THE NEXT: the layout effect measures and writes the line each
// picture; what React itself draws is the estimate (`est`: where the plan's phone and its answer are taken to be), which also stands if the answer cannot be found. Put it
// AFTER the phone in the art (the phone's own effects then run before this one) ----
function AnswerDown({answer, within = null, lane, bar, to, out, est, p = 1, op = 1, s = 1}) {
  const me = useRef(null), on = p > 0.001 && op > 0.001, r = n => Math.round(n * 100) / 100;
  const line = (x, y) => `M${r(x)} ${r(y)}H${r(lane)}V${r(bar)}H${r(to[0])}V${r(to[1])}`;
  useLayoutEffect(() => {
    const svg = me.current, stage = svg?.closest('.rc-stage'), el = stage?.querySelector(answer), body = el?.closest('.ph-phone');
    if (!svg || !el || !body) return;
    const S = stage.getBoundingClientRect(), k = S.width / CUT_W || 1, a = el.getBoundingClientRect(), win = within ? stage.querySelector(within) : null;
    let y = ((a.top + a.bottom) / 2 - S.top) / k;
    if (win) { const w = win.getBoundingClientRect(), lo = (w.top - S.top) / k + 8, hi = (w.bottom - S.top) / k - 8; if (hi > lo) y = Math.min(hi, Math.max(lo, y)); }
    svg.querySelector('path')?.setAttribute('d', line((body.getBoundingClientRect().right - S.left) / k + out, y));
  });
  if (!on) return null;
  const [x2, y2] = to;
  return <svg ref={me} className="rc-rk-line" data-cut-part="Arrow" viewBox="0 0 1600 900" fill="none" stroke={PURPLE} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={op < 1 ? {opacity: op} : undefined}>
    <path d={line(est[0], est[1])} pathLength="1" strokeDasharray="1" strokeDashoffset={(1 - Math.min(1, p)).toFixed(4)} strokeWidth={3 * s}/>
    {p > 0.96 && <path d={`M${r(x2 - 10 * s)} ${r(y2 - 18 * s)}L${r(x2)} ${r(y2)}L${r(x2 + 10 * s)} ${r(y2 - 18 * s)}`} strokeWidth={4.5 * s} opacity={Math.min(1, (p - 0.96) / 0.04).toFixed(3)}/>}
  </svg>;
}

// ---- THE MOBILE FILM'S PHONE SCENES (`MOB`): the phone at the top with the ticket its answer raises UNDER it; from the press on the ticket (`cut.B.open`) the phone by
// itself, as tall as the stage. The change is a fade in place: the phone and what is under it go (`MOB.dip` s), the phone comes back big (`MOB.dip` s) with the alert open in
// it; it is there before the cursor gets to the alert's first step (more than a second after the press). The responder is over the ticket, then on the big phone's island ----
function Tall({p, cut, t}) {
  const at = cut.B.open, D = MOB.dip, solo = t >= at + D, dip = t < at ? 1 : solo ? prog(t, at + D, D) : 1 - prog(t, at, D);
  const P = solo ? MOB.solo : MOB.top, island = faceOn(P.x, P.y, P.k), k = p.ticket, d = p.responder, G = MOB.raised;
  return <div className="rc-rk-sub" style={dip < 1 ? {opacity: dip.toFixed(3)} : undefined}>
    <Device x={P.x} y={P.y} k={P.k} name="Phone"><PhoneShell title="Personal Board" tabs={TABS} overlay={screenOf(p)}/></Device>
    {p.owner.op > 0.001 && <Face f={{...p.owner, ...island}} op={p.owner.op}/>}
    {d && d.goes * d.op > 0.001 && <Face f={{...d, pop: 1, ...island}} op={d.goes * d.op}/>}
    {/* (the ticket's card stays where it stood, unseen, until the cursor has left it for the alert's first step: the plan keeps it, a place that is not drawn cannot be measured) */}
    {!solo && k && k.op > 0.001 && <AnswerDown answer={`${IN} ${YES}`} within={`${IN} [data-rk-panel="survey"] .iq2-m-window`} lane={G.lane} bar={G.bar} to={G.tip} out={G.out}
      est={[MOB.top.x + MOB.top.w + G.out, G.level]} p={k.drawn} op={k.op} s={MOB.arrow}/>}
    {k && <Card c={{id: k.id, x: G.x, y: G.y, k: G.k, pop: k.pop, op: solo ? 0 : k.op, mission: k.mission}} name={k.mission.title}/>}
    {!solo && k && k.op > 0.001 && d && <Face f={{...d, ...G.face}} op={k.op} named over/>}
  </div>;
}

export default function RiskCut({words = null, hide = null, layout = null}) { // (`layout`: the variation's; 'narrator': the same film with the narrator's voice)
  const frame = useCurrentFrame(), config = useVideoConfig(), {fps} = config, stage = useRef(null), mobile = isMobile(config); // (a portrait picture: the mobile film, lib/remotion/mobileCore.mjs)
  const cut = useMemo(() => makeRiskCut(words ?? undefined, {layout}), [words, layout]), t = cut.planAt ? cut.planAt(frame / fps) : frame / fps;
  const s = cut.stateAt(t), c = s.cards, p = s.phone, w = s.web;
  // (THE MOBILE FILM, `MOB`: the same cards in the same states, one under the other, each one's person over its card. The horizontal film: the plan's own places, `ROW`)
  const cardAt = i => (mobile ? {x: MOB.col.x, y: MOB.col.y(i), k: MOB.col.k} : {x: ROW.x(i), y: ROW.y, k: ROW.k});
  const faceAt = i => (mobile ? {x: MOB.col.x, y: MOB.col.faceY(i), s: MOB.col.face} : {x: ROW.faceX(i), y: ROW.faceY, s: ROW.face});
  return <CutFrame cut={cut} t={t} hide={hide} stage={stage}>
    {/* (the mobile film: the mobile stage, the one box the camera looks at: it never moves) */}
    {mobile && <MobileBox/>}
    {/* 1 · the Discrimination Survey posted to three people, one after the other: its card for each, each one's person at its card's right (the mobile film: over it) */}
    {c.op > 0.001 && <Layer id="cards" op={c.op}>
      {c.list.map(one => <Card key={one.id} c={{id: `survey-${one.id}`, ...cardAt(one.i), pop: one.pop, op: 1, mission: one.mission}} name={`Survey ${one.name}`}/>)}
      {c.list.map(one => <Face key={one.id} f={{...one, ...faceAt(one.i)}} named over={mobile}/>)}
    </Layer>}
    {/* 2 to 4 · the phone: Ben R's survey and the alert his answer raises; the alert opened in it; his next survey and the lesson of its training */}
    {p.op > 0.001 && <Layer id="phone" op={p.op}>{mobile ? <Tall p={p} cut={cut} t={t}/> : <Wide p={p}/>}</Layer>}
    {/* 5, 6 · the web report, edge to edge over the band: Ben R's row opened, then his survey of 09/23 (one piece on the board All storyboards: "Board") */}
    {/* (the mobile film: the page on a desktop first, then its smaller card, where the same rows open one under the other: RiskRecordsCard.jsx. Its clock is the film's: the
        real seconds since the page came, `B.web`; the page on the monitor is shut: nothing is opened before the card is there) */}
    {w.op > 0.001 && <Layer id="web" op={w.op}>
      {mobile
        ? <RiskRecordsCard open={w.open} person={THREAD} answered={ANSWERED} age={cut.since ? cut.since(t, cut.B.web) : t - cut.B.web}><RiskStage state={{view: 'report', open: [0, 0], person: THREAD, answered: ANSWERED}} bare={BOARD}/></RiskRecordsCard>
        : <RiskStage state={{view: 'report', open: w.open, person: THREAD, answered: ANSWERED}} bare={BOARD}/>}
    </Layer>}
  </CutFrame>;
}
