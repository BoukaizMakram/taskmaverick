'use client';
// Exception Management, the Remotion cut: a Remotion composition (1600 x 900 drawn, scaled to the video's size) made of the section's own pieces, each set by lib/remotion/exceptionsCut.mjs as a
// function of the time (why it is told this way: the top of that file). Played on the All videos page by Remotion's Player (components/StoryboardRemotionCut.jsx) when
// exception-management-v2's variation is the look `remotion`, and rendered to an MP4 by the Remotion project D:\Documents\Saas\videos (composition EM-Cut).
// Props (Remotion's input props): `words`, the words retyped ({key: text}, lib/remotion/cutWords.mjs: the cut is made from them, `makeExceptionsCut`), `hide`, the key of the text being retyped.
// The frame, the title, the band and the outlines are every cut's (components/remotion/CutParts.jsx); the pieces are the section films' (components/remotion/SectionParts.jsx: a layer, a
// section's tab, a card on its own, an arrow, THE PHONE). The art has NO TABLET and no board of tickets:
//   - the manager's section: the Open tab of the Operations ticket board, by itself, counting the tickets raised
//   - a cause: the mission it is in, OPENED INSIDE THE PRODUCT'S PHONE (the user, 2026-11-23: the Training films' rules applied to the Operations films; `Device` round a
//     PhoneShell, the section's panel, components/sections/ExceptionsStage.jsx `CausePanel`, its `overlay` in a `.rc-sp-inphone` box, as wide as the phone's screen: `IN_PHONE`;
//     the answer that raises the alert in the ticket's border color; its person's face on the phone's island), or the card it is on (the delayed mission, the one done too fast,
//     the one rated poorly)
//   - the alert ticket it raises, an arrow from the cause to it: out of a card's edge, level; out of a PHONE's edge level with the answer that raised it, which this file measures
//     on the picture (`Links`)
// Classes of its own: .rc-em-* (components/remotion/ExceptionsCut.css).
// THE MOBILE FILM (a portrait picture: the same plan, laid out in the mobile stage, the cause over the manager's section; 2026-11-23, written, NOT looked at): `STACK` below.
// There the alert ticket stands UNDER the cause, and the arrow of a cause in a PHONE comes OUT OF THE ANSWER again, measured each picture: out of the phone's side at the
// answer's height, down beside the phone, into the ticket's side (`Bends`, `.rc-em-bent`); a cause on a card has no answer: its arrow goes straight down from under the card.
import {useLayoutEffect, useMemo, useRef} from 'react';
import {Img, useCurrentFrame, useVideoConfig} from 'remotion';
import {CutFrame, MobileBox} from './CutParts';
import {Arrow, ArrowDown, Card, Device, Layer, Name, Tab} from './SectionParts';
import PhoneShell from '../PhoneShell';
import {ALERTS, CAUSES, CausePanel, EXCEPTIONS_BASE, alertMission} from '../sections/ExceptionsStage';
import {IN_PHONE, SOURCE, TAB, makeExceptionsCut} from '@/lib/remotion/exceptionsCut.mjs';
import {CUT_W, clamp, mix} from '@/lib/remotion/cutCore.mjs';
import {CARD, DEVICE} from '@/lib/remotion/sectionCore.mjs';
import {MOBILE, isMobile} from '@/lib/remotion/mobileCore.mjs';
import '../EfficiencyStoryDemo.css';       // (the films' shared pieces the sections' art leans on, as components/sections/SectionStage.jsx imports them)
import '../ImprovedQualityDemo.css';
import '../ImprovedQualityV2Demo.css';
import '../LiveOversightDemo.css';
import '../EfficiencyV2Demo.css';
import '../web/web.css';
import '../sections/sections.css';
import '../sections/sectionStyles';        // .sec-tr-face (a person's face)
import './ExceptionsCut.css';

const PURPLE = '#7b3cf0'; // (the arrows of the flows: components/sections/parts.jsx)
// THE MOBILE FILM (a vertical picture; the user, 2026-11-23: "a view that doesn't zoom in and zoom out whatsoever", "use the vertical space instead of just using the horizontal
// one, so that if a mission ... is on the right in the desktop version ... move it down", "the drawer setup on top, then the tickets on the bottom"; written, NOT looked at). The
// film is laid out in the mobile stage (`MobileBox`, `MOBILE.frame`: x 370 to 1230, y 6 to 1106: the camera looks at that box and never moves), ONE THING UNDER THE OTHER, every
// piece centered on the stage's middle (x 800) and in the SAME PLACE in all six causes, so a cause changes where it stands (the plan's own fades) and nothing else moves:
//   the cause, at the top      a mission in its person's PHONE (`phone`: 0.745 of its px, 299 x 596, y 25 to 621), or the CARD it is on (`source`: twice the board's, 668 px wide),
//                              which ENDS where the phone ends (a card with its ratings is taller: it starts higher)
//   the arrow, going DOWN      a cause on a CARD: from under the card to the manager's section, straight, in the stage's middle (a card has no answer). A cause in a PHONE: OUT
//                              OF THE ANSWER that raised the ticket, as in the horizontal film (the user, 2026-11-23: "also make sure arrow coming out of the answer not the
//                              phone", "in mobile version"; written, NOT looked at): out of the phone's side at the answer's height, down beside the phone, past the board's
//                              name and its tab, into the side of the ticket (`Bends` below). It was the card's arrow for every cause, from under the phone
//   the manager's section      the board's name, its Open tab (counting) and, under the tab, the alert ticket that pops (`k` 1.25: 418 px wide, the ticket down to y 1087)
// Scene 1, the tab alone: in the middle of the stage's height; it glides DOWN to its place as the first cause comes (the plan's own move, which went to the right).
// The plan is the horizontal film's: the same seconds, words and beats.
const STACK = (() => {
  const F = MOBILE.frame, mx = F.x + F.w / 2, k = 1.25, pk = 0.745, room = 58, name = 40 * k, tab = 38 * k, under = 16 * k, ph = DEVICE.h * pk, w = CARD.w * k;
  const y = F.y + (F.h - (ph + room + name + tab + under + CARD.ticket * k)) / 2, end = y + ph, tabY = end + room + name;
  return {mx, k, phone: {k: pk, x: mx - (DEVICE.w * pk) / 2, y}, end, source: 2, tab: {x: mx - w / 2, y: tabY, alone: F.y + (F.h - tab) / 2}, ticket: {x: mx - w / 2, y: tabY + tab + under, k}, from: end + 10, to: end + room - 6};
})();
const TABS = [{label: 'Open - 0'}, {label: 'Claimed - 1', active: true}, {label: 'Closed - 0'}]; // (the person's board behind the mission that is opened: the one mission they have claimed)

// a ticket as its card (`c.kind`: the cause that raised it; `c.pill`: its timer, by the clock), and the card a cause is on (`c.pill`: the delayed mission's timer, which goes on)
const ticket = c => ({...c, mission: alertMission(ALERTS[c.kind], c.pill)});
const source = c => ({...c, mission: c.pill ? {...CAUSES[c.id], pill: c.pill} : CAUSES[c.id]});

// ---- whose phone it is: the person's face ON the phone, over its island (as the Training films' are): `f` {x, y, s, name, src} ----
function Face({f, op = 1}) {
  return <div className="sec-tr-face rc-em-face" data-cut-part={`Person ${f.name}`} style={{left: f.x, top: f.y, width: f.s, opacity: op < 1 ? op.toFixed(3) : undefined}}><Img className="adx-avatar" src={f.src} alt="" style={{width: f.s, height: f.s}}/></div>;
}

// ---- the purple arrows out of a PHONE to the alert ticket its mission raises: each starts at the phone's right edge (its metal edge, `l.edge` outside its body) LEVEL WITH THE
// ANSWER that raised the ticket (`l.trigger`: the mission's own name for it, in the mission `l.id`; MEASURED each frame) and goes straight into the ticket's left edge (`l.to`: an
// x); it meets that edge between `l.span` (a short bend only if the answer is not level with the ticket at all). Before it can be measured it is not drawn. Each is a piece of
// its own, sized to its line (as Dynamic Testing's `Links`) ----
function Links({links}) {
  const root = useRef(null);
  useLayoutEffect(() => {
    const el = root.current, stage = el?.closest('.rc-stage');
    if (!el || !stage) return;
    const S = stage.getBoundingClientRect(), k = S.width / CUT_W || 1;
    for (const l of links) {
      const svg = el.querySelector(`[data-link="${l.id}"]`), box = stage.querySelector(`[data-em-cause="${l.id}"]`), answer = box?.querySelector(`[data-iq-target="${l.trigger}"]`), phone = box?.closest('.ph-phone');
      if (!svg) continue;
      if (!answer || !phone) { svg.style.display = 'none'; continue; }
      svg.style.display = '';
      const a = answer.getBoundingClientRect(), pr = phone.getBoundingClientRect();
      const sx = (pr.right - S.left) / k + l.edge + l.pad, sy = ((a.top + a.bottom) / 2 - S.top) / k, ex = l.to, ey = Math.min(l.span[1], Math.max(l.span[0], sy)), bx = (sx + ex) / 2;
      const d = Math.abs(sy - ey) < 2 ? `M${sx.toFixed(1)} ${sy.toFixed(1)}H${ex.toFixed(1)}` : `M${sx.toFixed(1)} ${sy.toFixed(1)}H${bx.toFixed(1)}V${ey.toFixed(1)}H${ex.toFixed(1)}`;
      const x0 = Math.min(sx, ex) - 4, y0 = Math.min(sy, ey) - 16, w = Math.max(24, Math.abs(ex - sx) + 8), h = Math.abs(ey - sy) + 32;
      Object.assign(svg.style, {left: `${x0.toFixed(1)}px`, top: `${y0.toFixed(1)}px`, width: `${w.toFixed(1)}px`, height: `${h.toFixed(1)}px`});
      svg.setAttribute('viewBox', `${x0.toFixed(1)} ${y0.toFixed(1)} ${w.toFixed(1)} ${h.toFixed(1)}`);
      const [line, head] = svg.querySelectorAll('path');
      line.setAttribute('d', d);
      head.setAttribute('d', `M${(ex - 18).toFixed(1)} ${(ey - 10).toFixed(1)}L${ex.toFixed(1)} ${ey.toFixed(1)}L${(ex - 18).toFixed(1)} ${(ey + 10).toFixed(1)}`);
    }
  });
  return <div ref={root} style={{display: 'contents'}}>
    {links.map(l => <svg key={l.id} className="rc-em-link" data-link={l.id} data-cut-part="Arrow" fill="none" stroke={PURPLE} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{opacity: l.op}}>
      <path strokeWidth="3"/><path strokeWidth="4.5"/>
    </svg>)}
  </div>;
}

// ---- THE MOBILE FILM'S ARROWS OUT OF AN ANSWER (the user, 2026-11-23: "also make sure arrow coming out of the answer not the phone", "in mobile version", "applies to any video
// has arrow coming out of answers in desktop"; written, NOT looked at). `Links` above, for the vertical picture, where the ticket stands UNDER the phone (`STACK`). Each arrow:
//   starts   at the ANSWER that raised the ticket (`l.trigger` in the mission `l.id`: the very element `Links` measures), MEASURED EACH PICTURE: the middle of its height, cut to
//            the phone's window (under the mission's own card, over the window's bottom: an answer scrolled out keeps its arrow from the window's edge) and to the straight part
//            of the phone's side (its corners are `BEND.corner` of its px, with its metal edge)
//   goes     out of the phone through the side the answer is nearer to (a reading's field is at the left of its row, a Yes at the right), from `BEND.pad` px outside the metal
//            edge (the side buttons stand 8.5 of the phone's px out: it is clear of them), level, to `BEND.out` px past the ticket's side; a rounded corner; DOWN beside the
//            phone, then beside the board's name and its tab; a rounded corner; back in, level
//   ends     its arrowhead pointing INTO THE TICKET'S SIDE at the middle of the ticket's height, `BEND.pad` px from it, as the horizontal film's goes into the ticket's side (the
//            tab stands right over the ticket and is as wide as it: an arrow that came down on the ticket would cross the tab)
// Purple, `BEND.s` times the level arrow's strokes (as the cards' `ArrowDown` here). NOTHING IS KEPT FROM ONE PICTURE TO THE NEXT: the layout effect measures and writes each
// path each picture. What React itself draws is the estimate (the answer taken to be at the middle of the phone's height, on the side its name says), which also stands if the
// answer cannot be found. Only the mobile film draws them ----
const BEND = {s: 1.2, pad: 12, out: 70, corner: 57, inset: 6};
// a start {side: 'left' | 'right', x, y} -> the way from there to the ticket: its line, its arrowhead, and the box they are drawn in (stage px)
const bendOf = g => {
  const s = BEND.s, dir = g.side === 'left' ? -1 : 1, T = STACK.ticket, edge = dir < 0 ? T.x : T.x + CARD.w * T.k, f = n => n.toFixed(1);
  const lane = edge + dir * BEND.out, tip = edge + dir * (BEND.pad + 3 * s), ey = T.y + (CARD.ticket * T.k) / 2, fall = Math.max(0, ey - g.y);
  const r1 = Math.min(14 * s, Math.abs(lane - g.x) / 2, fall / 2), r2 = Math.min(14 * s, Math.abs(lane - tip) / 2, fall / 2);
  const x0 = Math.min(g.x, lane, tip) - 6 * s, x1 = Math.max(g.x, lane, tip) + 6 * s;
  return {
    line: `M${f(g.x)} ${f(g.y)}H${f(lane - dir * r1)}Q${f(lane)} ${f(g.y)} ${f(lane)} ${f(g.y + r1)}V${f(ey - r2)}Q${f(lane)} ${f(ey)} ${f(lane - dir * r2)} ${f(ey)}H${f(tip + dir * 2 * s)}`,
    head: `M${f(tip + dir * 18 * s)} ${f(ey - 10 * s)}L${f(tip)} ${f(ey)}L${f(tip + dir * 18 * s)} ${f(ey + 10 * s)}`,
    x: x0, y: g.y - 6 * s, w: x1 - x0, h: ey - g.y + 18 * s,
  };
};
function Bends({links}) {
  const root = useRef(null), P = STACK.phone;
  // (the estimate: where the plan's phone stands; every Yes is at the right of its row, a field at its left)
  const estOf = l => { const left = !String(l.trigger).startsWith('yes-'), out = 5 * P.k + BEND.pad; return {side: left ? 'left' : 'right', x: left ? P.x - out : P.x + DEVICE.w * P.k + out, y: P.y + (DEVICE.h * P.k) / 2}; };
  useLayoutEffect(() => {
    const el = root.current, stage = el?.closest('.rc-stage');
    if (!el || !stage) return;
    const S = stage.getBoundingClientRect(), k = S.width / CUT_W || 1;
    const box = n => { const b = n.getBoundingClientRect(); return {x0: (b.left - S.left) / k, y0: (b.top - S.top) / k, x1: (b.right - S.left) / k, y1: (b.bottom - S.top) / k}; };
    for (const l of links) {
      const svg = el.querySelector(`[data-bend="${l.id}"]`), cause = stage.querySelector(`[data-em-cause="${l.id}"]`), answer = cause?.querySelector(`[data-iq-target="${l.trigger}"]`), body = cause?.closest('.ph-phone');
      if (!svg) continue;
      let g = estOf(l);
      if (answer && body) {
        const a = box(answer), p = box(body), pk = (p.x1 - p.x0) / DEVICE.w, win = answer.closest('.iq2-m-window'), w = win ? box(win) : p, chip = win?.querySelector('.iq2-m-summary'), c = chip ? box(chip) : null;
        // (where an answer can be seen: under the mission's own card, which is pinned at the window's top once a page has gone up, and over the window's bottom)
        const lo = Math.max(w.y0, c ? Math.min(c.y1, w.y1) : w.y0, p.y0 + BEND.corner * pk) + BEND.inset, hi = Math.min(w.y1, p.y1 - BEND.corner * pk) - BEND.inset;
        const left = a.x0 + a.x1 < p.x0 + p.x1, out = 5 * pk + BEND.pad;
        g = {side: left ? 'left' : 'right', x: left ? p.x0 - out : p.x1 + out, y: lo < hi ? clamp((a.y0 + a.y1) / 2, lo, hi) : (lo + hi) / 2};
      }
      const r = bendOf(g), [line, head] = svg.querySelectorAll('path');
      Object.assign(svg.style, {left: `${r.x.toFixed(1)}px`, top: `${r.y.toFixed(1)}px`, width: `${r.w.toFixed(1)}px`, height: `${r.h.toFixed(1)}px`});
      svg.setAttribute('viewBox', `${r.x.toFixed(1)} ${r.y.toFixed(1)} ${r.w.toFixed(1)} ${r.h.toFixed(1)}`);
      line.setAttribute('d', r.line);
      head.setAttribute('d', r.head);
    }
  });
  return <div ref={root} style={{display: 'contents'}}>
    {links.map(l => {
      const e = bendOf(estOf(l));
      return <svg key={l.id} className="rc-em-bent" data-bend={l.id} data-cut-part="Arrow" viewBox={`${e.x.toFixed(1)} ${e.y.toFixed(1)} ${e.w.toFixed(1)} ${e.h.toFixed(1)}`} style={{left: e.x, top: e.y, width: e.w, height: e.h, opacity: l.op}}
        fill="none" stroke={PURPLE} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d={e.line} strokeWidth={3 * BEND.s}/><path d={e.head} strokeWidth={4.5 * BEND.s}/>
      </svg>;
    })}
  </div>;
}

export default function ExceptionsCut({words = null, hide = null, layout = null}) { // (`layout`: the variation's; 'narrator': the same film with the narrator's voice)
  const frame = useCurrentFrame(), config = useVideoConfig(), {fps} = config, stage = useRef(null), mobile = isMobile(config); // (a portrait picture: the mobile film, lib/remotion/mobileCore.mjs)
  const cut = useMemo(() => makeExceptionsCut(words ?? undefined, {layout}), [words, layout]), t = cut.planAt ? cut.planAt(frame / fps) : frame / fps;
  const s = cut.stateAt(t);
  // THE MOBILE FILM'S PLACES (`STACK`; the horizontal film: the plan's own, untouched):
  //   the tab: alone in the middle of the stage's height, then down at its place over the tickets (how far it has gone is the plan's: its own way from the middle to its place)
  //   a phone: at the top of the stage, its face on its island (the island's place and the face's size are read off the plan's phone, so they stay the plan's)
  //   a cause's card: twice the board's, ending where the phone ends (one that the plan stands higher, half of what its ratings add, is that much taller)
  const tab = mobile ? {...s.tab, x: STACK.tab.x, y: mix(STACK.tab.alone, STACK.tab.y, (s.tab.y - TAB.alone.y) / (TAB.y - TAB.alone.y)), k: STACK.k} : s.tab;
  const phoneOf = ph => {
    const to = STACK.phone, size = (ph.face.s / ph.k) * to.k, island = (ph.face.y + ph.face.s / 2 - ph.y) / ph.k;
    return {...ph, ...to, face: {...ph.face, x: to.x + (DEVICE.w * to.k - size) / 2, y: to.y + island * to.k - size / 2, s: size}};
  };
  const sourceOf = c => ({...c, k: STACK.source, x: STACK.mx - (CARD.w * STACK.source) / 2, y: STACK.end - (CARD.h + (2 * (SOURCE.y - c.y)) / SOURCE.k) * STACK.source});
  const phones = mobile ? s.phones.map(phoneOf) : s.phones;
  return <CutFrame cut={cut} t={t} hide={hide} stage={stage}>
    {mobile && <MobileBox/>}
    {/* the manager's section: the Open tab of the Operations ticket board, counting the tickets raised */}
    {/* (over it the board's name, in the ticket's color as a ticket board's header has it: the tab by itself said nothing about whose it is) */}
    <Layer id="tab">
      <Name x={tab.x + 4 * tab.k} y={tab.y - 24 * tab.k} text="Operations" part="Board name" tone="ticket"/>
      <Tab x={tab.x} y={tab.y} k={tab.k} label={`Open - ${tab.n}`} name="Column Open"/>
    </Layer>
    {/* a cause in a mission: the mission OPENED IN ITS PERSON'S PHONE (the product's phone, the section's panel inside its screen; `trigger`: the answer that raises the alert is
        in the ticket's border color, every Yes at the right), the person's face on the phone's island. A phone that goes on to its person's next mission stays: that mission
        comes in over the one before, inside it. A phone, with all that is in it, is one piece on the board All storyboards */}
    {phones.map(ph => <Layer key={ph.id} id={ph.id}>
      <Device x={ph.x} y={ph.y} k={ph.k} op={ph.op} name={`Phone ${ph.face.name}`}>
        <PhoneShell title="Personal Board" tabs={TABS} overlay={<>
          {ph.panels.map(p => <div key={p.id} className="rc-sp-inphone" data-em-cause={p.id} style={p.op < 1 ? {opacity: p.op.toFixed(3)} : undefined}>
            <CausePanel s={{...EXCEPTIONS_BASE, view: 'panel', kind: p.id, step: p.step, timer: p.timer, trigger: true, place: IN_PHONE}}/>
          </div>)}
        </>}/>
      </Device>
      <Face f={ph.face} op={ph.op}/>
    </Layer>)}
    {/* a cause on a card, every alert ticket and the arrows: out of a card (level) or out of a phone (level with the answer that raised the ticket); a card is named by its
        cause, its ticket alert-<cause>: what the plan outlines */}
    {/* (the mobile film: nothing is at a cause's right there, the ticket is UNDER it. A card's arrow goes straight DOWN from under the card to the manager's section, as it
        was. A phone's comes OUT OF THE ANSWER that raised the ticket, measured each picture: out of the phone's side at the answer's height, down beside the phone, into the
        ticket's side (`Bends`): the user, 2026-11-23, "also make sure arrow coming out of the answer not the phone", "in mobile version", "applies to any video has arrow
        coming out of answers in desktop"; written, NOT looked at. It was the card's arrow, from under the phone) */}
    <Layer id="cards">
      {mobile && s.arrows.map(a => <ArrowDown key={a.id} a={{from: [STACK.mx, STACK.from], to: [STACK.mx, STACK.to], op: a.op}} s={1.2}/>)}
      {mobile && s.links.length > 0 && <Bends links={s.links}/>}
      {!mobile && s.arrows.map(a => <Arrow key={a.id} a={a}/>)}
      {!mobile && s.links.length > 0 && <Links links={s.links}/>}
      {s.sources.map(c => <Card key={c.id} c={source(mobile ? sourceOf(c) : c)} name={`Mission ${CAUSES[c.id].title}`}/>)}
      {s.tickets.map(c => <Card key={c.id} c={ticket(mobile ? {...c, ...STACK.ticket} : c)} name={ALERTS[c.kind]}/>)}
    </Layer>
  </CutFrame>;
}
