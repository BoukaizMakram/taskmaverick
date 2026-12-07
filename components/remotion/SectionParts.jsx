'use client';
// The pieces of the cuts made of a board's sections, cards and panels (lib/remotion/sectionCore.mjs says the style they share; Requesting Maintenance's first, then Requesting Support,
// Tracking Expirations, Replenishing Inventory, Exception Management): a layer, a section's tab, a card on its own, an arrow, the avatar that takes a card, a Media mission's lessons as
// the product shows them (`MediaCard`, `Branch`; played inside the mission, under its row: `MediaInline`), THE PHONE and a Media mission paged inside it as the real software pages it
// (`Device`, `LessonMission`, `LessonAudio`), and THE TABLET for when the story needs its plus and the On-Demand list (`SectionTablet`, since 2026-11-19: the plus and the list by
// themselves, `Plus` and `DemandMenu`, are no film's any more). Everything is placed by the clock (a plan's `stateAt`, in stage px); nothing here animates by itself. Classes: .rc-sp-* (SectionParts.css).
// On the board All storyboards every piece is a layer of its own (`data-cut-part`; scripts/capture-cuts.mjs).
import {useLayoutEffect, useRef} from 'react';
import {Audio, Img, Sequence, staticFile, useVideoConfig} from 'remotion';
import {IconPlus} from '../PhoneShell';
import {DemandPanel, FlowPart} from '../sections/parts';
import {CUT_W, POP, clamp, mix} from '@/lib/remotion/cutCore.mjs';
import {CREW, DEVICE, MEDIA} from '@/lib/remotion/sectionCore.mjs';
import {CutVideo} from './CutParts';
import {MotionTablet} from './MotionBoard';
import './MotionBoard.css';  // .rc-mt-flow: a card on its own, its shadow on the dark, its timer's pill popped by the clock (--rc-pop)
import './SectionParts.css';

const CARD_W = 334, CARD_H = {mission: 129, ticket: 232}; // (a card's size in the board's own units)
const EXPAND = 'M7 3H3v4M13 3h4v4M17 3l-5 5M3 13v4h4M3 17l5-5M17 13v4h-4'; // (the board's column tab icon)
const PURPLE = '#7b3cf0'; // (the arrows of the flows: components/sections/parts.jsx)

// ---- a layer of the art: it says its name (`id`: what the cursor presses and what is outlined is found in it, sectionCore `tg`), its opacity by the clock. `part`: its name on the board All
// storyboards when the whole layer is one piece (a panel: `box` is the element in it that is seen, the piece is picked at that box); `group`: it only holds pieces ----
// (`move`: a transform of the whole layer, about the picture's middle, while it comes in or goes: the motion look's, lib/remotion/motionCore.mjs `layerMotion`; none otherwise)
export function Layer({id, op = 1, part, box, group, className = '', move, children}) {
  return <div className={`rc-sp-layer${className ? ` ${className}` : ''}`} data-rc-layer={id} data-cut-part={part} data-cut-box={box} data-cut-group={group} style={{opacity: op < 1 ? op : undefined, transform: move || undefined}}>{children}</div>;
}

// ---- an opened mission's window scrolled by the clock, ITS OWN CARD GOING UP WITH THE PAGE (the user, 2026-11-20, of Reactive Training's audit: "the mission itself should go up
// too and show only what's under, instead of things falling under mission name, claimed by etc.."; then of Dynamic Testing's test: "mission can go up like in previous video"):
// put it AFTER the panel, in the same box (a `.rc-sp-inphone`): the panel (components/sections/trainingParts.jsx `Panel`) sets its own scroll first, to its top, with its summary
// card pinned; this goes after it, being drawn after it, and takes the pin off. `scroll` {from, to, p}: the window on its way from one place to the other; a place is 'top', a
// data-iq-target (that element at the window's top) or '<target>@bottom' (just far enough for it to be seen whole at the window's bottom). The scroll it ends up at is kept on the
// content (`data-rc-scroll`, the panel's own px). Reactive Training's audit and Dynamic Testing's test use it. ----
export function PanelScroll({scroll}) {
  const me = useRef(null);
  useLayoutEffect(() => {
    const box = me.current?.parentElement?.querySelector('.sec-tr-panel'), content = box?.querySelector('.iq2-m-content'), win = box?.querySelector('.iq2-m-window'), chip = content?.querySelector('.iq2-m-summary');
    if (!content || !win || !chip) return;
    // (`scroll.fit`: NOTHING SCROLLS, the whole mission is seen on one page, its content made only as much smaller as it takes to fit its window (Training Innovation's film,
    // the user, 2026-12-01: "try to show the content of each part of mission in one page, the way we are doing it is confusing"); it grows smaller as what is in it grows)
    // (SINCE 2026-12-01, the user, with a frame of the checklist a narrow column of small type in the middle of its white box, crosses on the empty white at its left, at
    // its right and under it, arrows pointing outwards: THE PAGE FILLS ITS WINDOW, as wide as the mission's header and down to its bottom. It was scaled as one piece about
    // its middle, so it was narrower the more there was in it, and its height counted the 280 px of room the product leaves under a page to scroll in, so it was smaller
    // still and never reached the bottom. Now the page is LAID OUT `1 / f` times as wide as its window and drawn `f` times its size, so it is exactly as wide as the window
    // at any `f`; `f` is the biggest at which it is no taller than the window (searched: a picture grows with the page's width, a line of words does not), and no bigger
    // than `scroll.max` (1.15: a short page is drawn a little bigger to reach the bottom). The room to scroll in is taken off. A lesson's card that turns over
    // (LearningStage `Work`'s `.sec-le-flip`) is as tall as its sides are at each width tried, as `Work` sets it)
    if (scroll.fit) {
      const W = win.clientWidth, H = win.clientHeight, flips = [...content.querySelectorAll('.sec-le-flip')];
      const settle = () => { for (const el of flips) { const card = el.firstElementChild, [front, back] = card?.children ?? []; if (!front || !back) continue;
        const p = Number(el.dataset.flip) || 0, e = p * p * (3 - 2 * p); card.style.height = `${(front.offsetHeight + (back.offsetHeight - front.offsetHeight) * e).toFixed(2)}px`; } };
      const folds = [...content.querySelectorAll('.sec-le-done')]; // (the checklist's steps done, folding away: `Work`'s, as tall as what is left of them at each width tried)
      const fold = () => { for (const el of folds) if (el.firstElementChild) el.style.height = `${(el.firstElementChild.offsetHeight * (1 - (Number(el.dataset.fold) || 0))).toFixed(2)}px`; };
      const tall = f => { content.style.width = `${(W / f).toFixed(2)}px`; settle(); fold(); return content.offsetHeight * f; };
      content.style.paddingBottom = '14px'; content.style.transformOrigin = '0 0';
      let lo = 0.3, hi = scroll.max ?? 1.15;
      if (tall(hi) <= H) lo = hi;
      else for (let i = 0; i < 14; i++) { const mid = (lo + hi) / 2; if (tall(mid) > H) hi = mid; else lo = mid; }
      tall(lo);
      content.style.transform = `scale(${lo.toFixed(4)})`;
      chip.style.transform = 'none'; chip.style.boxShadow = 'none';
      content.dataset.rcScroll = '0'; content.dataset.rcFit = lo.toFixed(4);
      return;
    }
    const from = content.getBoundingClientRect().top, k = content.getBoundingClientRect().height / (content.offsetHeight || 1) || 1, max = Math.max(0, content.offsetHeight - win.clientHeight);
    // (a place can also be {target, y}: that element's MIDDLE at `y` of the picture, in stage px: Reactive Training's Variation 4, the user, 2026-11-20, "scroll up to show just the
    // mission on next answer": the next answer comes up level with where its one card stands. And a place can go PAST THE PAGE'S END (`scroll.fromOver` / `toOver`): the product
    // would stop there, the film goes on so that the last answer of a page can come up too)
    const place = key => {
      if (key && typeof key === 'object') {
        const el = content.querySelector(`[data-iq-target="${key.target}"]`), stage = content.closest('.rc-stage');
        if (!el || !stage) return 0;
        const S = stage.getBoundingClientRect(), K = S.width / CUT_W || 1, r = el.getBoundingClientRect();
        return ((r.top + r.bottom) / 2 - from) / k - ((key.y - (win.getBoundingClientRect().top - S.top) / K) * K) / k; // (where it is in the page, less how far under the window's top it is to be: both in the page's own px)
      }
      const [name, edge] = String(key).split('@');
      if (name === 'top') return 0;
      const el = content.querySelector(`[data-iq-target="${name}"]`);
      if (!el) return 0;
      return edge === 'bottom' ? (el.getBoundingClientRect().bottom - from) / k - win.clientHeight + 8 : (el.getBoundingClientRect().top - from) / k;
    };
    // (a place can be a LIST of places: the one that goes furthest, 2026-11-30: Training Innovation's checklist goes up to show its quiz, never back above its step 4)
    const at = (key, over) => { const v = Math.max(0, Array.isArray(key) ? Math.max(...key.map(place)) : place(key)); return over ? v : Math.min(max, v); }; // (each place kept inside the page, unless it says it can go past its end)
    const y = mix(at(scroll.from, scroll.fromOver), at(scroll.to, scroll.toOver), scroll.p);
    content.style.transform = `translateY(${(-y).toFixed(2)}px)`;
    chip.style.transform = 'none';   // (not moved back: it goes up with the page)
    chip.style.boxShadow = 'none';
    content.dataset.rcScroll = y.toFixed(3);
  });
  return <i ref={me} hidden/>;
}

// ---- a section of a board with no tablet: the board's own column tab (the same markup, 334 board units wide as a card is), placed and scaled by the clock ----
export function Tab({x, y, k, label, name}) {
  return <div className="rc-sp-tab" data-cut-part={name} data-cut-seen=".tbl-tab" style={{transform: `translate(${x}px, ${y}px) scale(${k})`}}>
    <div className="mi-interactive mi-interactive--tablet mi-reference"><div className="mi-tablet-board iq2-iso-board"><div style={{width: CARD_W}}>
      <h2 className="tbl-tab">{label}<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={EXPAND}/></svg></h2>
    </div></div></div>
  </div>;
}

// ---- a card on its own, a mission's or an alert ticket's (components/sections/parts.jsx FlowPart draws it and names it and its parts for the cursor and the outlines: <id>, <id>-exec,
// <id>-who, <id>-pill): `c` {id, x, y, k, mission, pop, op, moving}, placed and scaled by the clock; one that is posted pops in (`pop` 0 to 1: from 0.86 and a little lower, the pop curve);
// its timer's pill pops by the clock (`pill`: its scale) ----
export function Card({c, name, pill = 1}) {
  const ticket = c.mission.kind === 'Ticket', w = CARD_W * c.k, h = (ticket ? CARD_H.ticket : CARD_H.mission) * c.k, p = c.pop ?? 1, q = POP(clamp(p));
  return <div className="rc-mt-flow rc-sp-card" data-cut-part={name} data-cut-box=".chip"
    style={{opacity: (c.op ?? 1) * (p < 1 ? clamp(p / 0.6) : 1), transformOrigin: `${c.x + w / 2}px ${c.y + h / 2}px`, transform: p < 1 ? `translateY(${((1 - q) * 26).toFixed(2)}px) scale(${mix(0.86, 1, q).toFixed(4)})` : undefined,
      zIndex: c.moving ? 10 : undefined, '--rc-pop': pill}}>{/* (`moving`: over the other cards. Each card's own layer is z 9 in the art, components/sections/parts.jsx `.iq2-iso-layer`, so the one that moves needs more than 9: with 4 it went UNDER the cards it crossed) */}
    <FlowPart chips={[{id: c.id, x: c.x, y: c.y, scale: c.k, mission: c.mission}]} lines={[]} center={false}/>
  </div>;
}

// ---- a name over a section or a card (the team a request is posted to, the board a section belongs to): its left at `x`, its middle at `y`, white on the dark (the flows' label is purple
// and was made for a light plate); `tone` 'ticket': a ticket board's name, in the ticket's color as its header has it ----
export function Name({x, y, op = 1, text, part = 'Team name', tone = null}) {
  return <span className={`rc-sp-name${tone ? ` is-${tone}` : ''}`} data-cut-part={part} style={{left: x, top: y, opacity: op}}>{text}</span>;
}

// ---- an arrow from what raised a card to the card (the flows' purple arrow): `a` {from: [x, y], to: [x, y], op}, level ----
export function Arrow({a}) {
  const [x1, y] = a.from, w = Math.max(24, a.to[0] - x1), H = 28, m = H / 2;
  return <svg className="rc-sp-arrow" data-cut-part="Arrow" viewBox={`0 0 ${w} ${H}`} style={{left: x1, top: y - m, width: w, height: H, opacity: a.op}} fill="none" stroke={PURPLE} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={`M2 ${m}H${w - 5}`} strokeWidth="3"/><path d={`M${w - 21} ${m - 10}L${w - 3} ${m}L${w - 21} ${m + 10}`} strokeWidth="4.5"/>
  </svg>;
}

// ---- the same arrow going DOWN, for a mobile film, where what a card raises stands UNDER it (the user, 2026-11-23: "show it at the bottom ... the drawer setup on top, then the
// tickets on the bottom"): `a` {from: [x, y], to: [x, y], op}, straight down at `from`'s x; `s`: how many times bigger it is drawn (the cards of a mobile film are bigger) ----
export function ArrowDown({a, s = 1}) {
  const [x, y1] = a.from, h = Math.max(24 * s, a.to[1] - y1), W = 28 * s, m = W / 2;
  return <svg className="rc-sp-arrow" data-cut-part="Arrow" viewBox={`0 0 ${W} ${h}`} style={{left: x - m, top: y1, width: W, height: h, opacity: a.op}} fill="none" stroke={PURPLE} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={`M${m} ${2 * s}V${h - 5 * s}`} strokeWidth={3 * s}/><path d={`M${m - 10 * s} ${h - 21 * s}L${m} ${h - 3 * s}L${m + 10 * s} ${h - 21 * s}`} strokeWidth={4.5 * s}/>
  </svg>;
}

// ---- the plus of the board (On-Demand), by itself beside a section's tab: `p` {x, y, size}; the cursor presses it (`target`) ----
export function Plus({p, target = 'add'}) {
  return <span className="rc-sp-plus" data-iq-target={target} data-cut-part="Plus" style={{left: p.x, top: p.y, width: p.size, height: p.size}}><IconPlus/></span>;
}
// ---- the On-Demand list, out of the plus: the board's own list in a box of its own; `m` {p (how far it is open, 0 to 1), x, y, w, h, k, picked}: it grows from its corner by the plus.
// `items`: [kind, title, id?] (what the cursor presses is demand-<id>, else demand-<the title's slug>) ----
export function DemandMenu({m, department, items}) {
  if (!(m.p > 0.001)) return null;
  return <div className="rc-sp-menu" data-cut-part="On-Demand list" style={{left: m.x, top: m.y, width: m.w, height: m.h, opacity: clamp(m.p / 0.7), transform: `scale(${(m.k * mix(0.55, 1, m.p)).toFixed(4)})`}}>
    <DemandPanel department={department} picked={m.picked} items={items}/>
  </div>;
}

// ---- the avatar that takes a card (the user, 2026-11-16: "make sure to don't change the avatar to the shape it had before and make it go to the center of ticket vertically before going to
// name place and make it go to the same place as before ... the same way when moving to close", then "it shouldn't be a circle"). ONE avatar, the same to the end, its picture's own octagon:
// it pops at its `seat` {x, y, s}, goes straight to the card's right edge at the middle of its height, goes with the card to the next section, then to the name's place on it and sits there
// (the card's own avatar only keeps that place and is never seen: put `is-bare` on the cards' layer); to close, it comes out to the edge again, goes with the card and back to the name's
// place. `face`: sectionCore `rideAt`; `on`: the card's `.chip` (a selector in the stage). Placed each frame on the card, measured, so it follows it. `.rc-sp-face` is what a plan outlines ----
const SITS = 38 / 334; // (how big it sits on the card, of the card's width: Increased Efficiency's 38 board units)
export function Rider({face, seat, src, on}) {
  const me = useRef(null);
  useLayoutEffect(() => {
    const el = me.current, stage = el?.closest('.rc-stage');
    if (!el || !stage) return;
    const card = face.on ? stage.querySelector(on) : null;
    if (!card) { el.style.opacity = '0'; return; }
    const S = stage.getBoundingClientRect(), k = S.width / CUT_W || 1, box = n => { const b = n.getBoundingClientRect(); return {x: (b.left - S.left) / k, y: (b.top - S.top) / k, w: b.width / k, h: b.height / k}; };
    const c = box(card), own = card.querySelector('.chip-performer-avatar'), o = own ? box(own) : null, big = 0.2 * c.w, small = SITS * c.w;
    const edge = {x: c.x + c.w - 0.14 * c.w, y: c.y + (c.h - big) / 2, s: big}; // (at the card's right edge, the middle of its height)
    const name = o ? {x: o.x + (o.w - small) / 2, y: o.y + (o.h - small) / 2, s: small} : {x: c.x + 0.045 * c.w, y: c.y + c.h - 0.15 * c.w, s: small}; // (where the performer is on the card)
    const at = (a, z, p) => ({x: mix(a.x, z.x, p), y: mix(a.y, z.y, p), s: mix(a.s, z.s, p)});
    const r = [[edge, face.go], [name, face.spot], [edge, face.out ?? 0], [name, face.rest ?? 0]].reduce((from, [to, p]) => at(from, to, p), seat), pop = mix(0.4, 1, POP(face.pop));
    el.style.opacity = clamp(face.pop / 0.6).toFixed(3);
    el.style.width = el.style.height = `${r.s.toFixed(2)}px`;
    el.style.transform = `translate(${r.x.toFixed(2)}px, ${r.y.toFixed(2)}px) scale(${pop.toFixed(4)})`;
  });
  return <div ref={me} className="rc-sp-face" aria-hidden="true" data-cut-part="Face"><Img src={src} alt=""/></div>;
}

// ---- A TEAM AT THE LEFT OF A TABLET, EACH PERSON TAKING THE MISSION ON THEIR RIGHT (the user, 2026-12-03, of Training Innovation's Knowledge Base line and Workflow Automation's
// request: "add avatars for both, where the avatar has to grab mission from the right and move it to next section ... show a team on the left of tablet that keeps going back for
// next person to move next mission, each person moving the mission on his right like we had before in: Each person uses their code to claim, and to close missions" in Increased
// Efficiency). A column of faces at the tablet's left, one in front of each row of its board; a person goes STRAIGHT to the right edge of the mission on their row and holds it
// there while the board moves it to the next section (it is measured on the card each frame, so it goes with it).
// WHO CLAIMS A MISSION STAYS ON IT (the user, the same day, of a first version where everyone went back to the left after each move, the card keeping a small avatar of its
// own: "when someone claims a mission he shouldn't appear back to the left until closed", "the same avatar in name placement should be the one going out of mission chip to
// move to the right to close it"): the mission landed, the SAME face glides to the name's place on it and sits there, small, as in Increased Efficiency; to close it, that face
// comes out to the right edge again, goes with the mission to Closed, and lets go as it lands: it fades out there. IT IS NOT SHOWN GETTING BACK TO THE LEFT (the user, later
// the same day, of both scenes: "no need to show the avatar getting back to left side"); a turn that says `home` brings it back to its seat with a fade ("back with a fade":
// the user, 2026-11-03, "just fade in in left side don't go back with an animation"). ONE avatar a person, never two: while the film's face is with a mission, what the card itself
// shows of its performer (its own small avatar, or the name) is not seen; the name is seen again as the face leaves its place to close the mission.
// Nothing here moves a mission: the board does, by the plan's clock; the plan says when each person sets off and lets go (lib/remotion/sectionCore.mjs `crewAt`).
//   people   [{who, name, src, row, pop (0 to 1), ride: null | {card (the card's `.chip`, a selector in the stage), from ('seat' | 'name': where he sets off from), closes,
//             go (0 to 1: to the mission's edge), sit (0 to 1: from the edge to the name's place), back (0 to 1: let go), home (seen at the seat again after that)}}]
//   board    the tablet (a selector in the stage: its `.tbl-tablet` frame is what the seats are measured on, so they go with it if a camera moves it)
//   inside   the mobile film: no room at the tablet's left, the column stands on its left bezel, smaller
//   op       the team going (1 to 0, on top of its layer's own): the cards' own performers come back as the faces go, so a claimed mission is never left with nobody on it
//   on       1 to 0: the faces that are WITH a mission give their place to the card's own performer (the board is about to be dimmed or covered, a menu over it: a face of
//            the film's, drawn over the tablet, would stay bright on a dimmed board); the ones at the tablet's left stay ----
export function Crew({people, board, inside = false, op = 1, on = 1}) {
  return people.map(p => <CrewFace key={p.who} p={p} board={board} inside={inside} op={op} on={on}/>);
}
function CrewFace({p, board, inside, op, on}) {
  const me = useRef(null);
  useLayoutEffect(() => {
    const el = me.current, stage = el?.closest('.rc-stage'), frame = stage?.querySelector(`${board} .tbl-tablet`);
    if (!el || !frame) { if (el) el.style.opacity = '0'; return undefined; }
    const S = stage.getBoundingClientRect(), k = S.width / CUT_W || 1, box = n => { const b = n.getBoundingClientRect(); return {x: (b.left - S.left) / k, y: (b.top - S.top) / k, w: b.width / k, h: b.height / k}; };
    const f = box(frame), u = f.w / 1000, size = (inside ? CREW.inside : CREW.s) * u;
    const seat = {x: inside ? f.x + CREW.bezel * u : f.x - size - CREW.gap * u, y: f.y + (CREW.row0 + CREW.pitch * p.row) * u - size / 2, s: size};
    const ride = p.ride, card = ride && (ride.go > 0 || ride.from === 'name') ? stage.querySelector(ride.card) : null, back = clamp(ride?.back ?? 0), kept = [];
    let r = seat, vis = clamp(p.pop / 0.6), scale = mix(0.4, 1, POP(clamp(p.pop)));
    if (card && (back < 0.5 || !ride.home)) { // on its way to the mission, holding it by its right edge, sitting on it where the name is, or letting go of it
      const c = box(card), big = CREW.face * c.w, small = CREW.sits * c.w, edge = {x: c.x + c.w - CREW.hold * c.w, y: c.y + (c.h - big) / 2, s: big};
      const own = card.querySelector('.chip-performer-avatar'), who = card.querySelector('.chip-who'), o = own ? box(own) : who ? box(who) : null;
      const name = {x: own ? o.x + (o.w - small) / 2 : o ? o.x : c.x + 0.045 * c.w, y: Math.min(o ? o.y + (o.h - small) / 2 : Infinity, c.y + c.h - small - 0.02 * c.w), s: small}; // (where the performer is on the card, inside the card)
      const at = (a, z, q) => ({x: mix(a.x, z.x, q), y: mix(a.y, z.y, q), s: mix(a.s, z.s, q)});
      r = at(at(ride.from === 'name' ? name : seat, edge, ride.go), name, ride.sit);
      vis *= (ride.home ? 1 - back * 2 : 1 - back) * clamp(on);
      const gone = 1 - Math.min(clamp(op), clamp(on)); // (the team going, or the board about to be covered: the card's own performer comes back)
      if (own) { own.style.opacity = gone.toFixed(3); kept.push(own); }
      if (who) { who.style.opacity = Math.max(gone, ride.closes ? ride.go : 0).toFixed(3); kept.push(who); } // (the name: seen again as the face leaves its place to close the mission)
    } else if (ride && back >= 0.5) { vis *= back * 2 - 1; scale *= mix(0.86, 1, back * 2 - 1); } // (home again, fading in)
    el.style.opacity = vis.toFixed(3);
    el.style.width = el.style.height = `${r.s.toFixed(2)}px`;
    el.style.transform = `translate(${r.x.toFixed(2)}px, ${r.y.toFixed(2)}px) scale(${scale.toFixed(4)})`;
    return () => kept.forEach(n => { n.style.opacity = ''; }); // (set again a frame later if he is still there; given back when the team is gone)
  });
  return <div ref={me} className="rc-sp-face" aria-hidden="true" data-cut-part={`Face ${p.name ?? p.who}`}><Img src={p.src} alt=""/></div>;
}

// ---- a lesson of a Media mission as the product shows it (the user, 2026-11-18, with a picture of it: "for all media missions show the actual media UI not just a check mark, maybe show
// it on the right side, once u click on it then show next one as I sent it"): the viewer the mission opens on a lesson: its header (the count "1/3", the kind, the two arrows), then the
// text that is read aloud, the picture or the video, and the play bar (a quiz: its statements and Submit & Close). Placed and scaled by the clock (lib/remotion/sectionCore.mjs
// `mediaLayout`, `mediaAt`); it pops in as a card does.
//   m  {id, x, y, k, pop, op, n, of, kind: 'audio' | 'image' | 'video' | 'quiz', title (the header's word; none: the kind's), text (audio), src (a picture, or a video's file),
//       poster (a video with no file, or before it plays), length (s), played (s, by the clock), clip (s into the file), playing, statements: [{text, on}] (a quiz), submit (its button's
//       words), pressed (the button pressed)}
// What the cursor presses and what is outlined: media-<id> (the viewer), media-<id>-body, media-<id>-bar (the play bar), media-<id>-s<i> (a quiz's statement), media-<id>-submit ----
const KIND = {audio: 'Audio', image: 'Image', video: 'Video', quiz: 'Quiz'};
const PLAY = 'M6.5 4.2a1.3 1.3 0 0 1 2-1.1l12 7.8a1.3 1.3 0 0 1 0 2.2l-12 7.8a1.3 1.3 0 0 1-2-1.1z', PAUSE = 'M6 4h4.5v16H6zM13.5 4H18v16h-4.5z';
const mmss = s => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
const Turn = ({down}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={down ? {transform: 'rotate(180deg)'} : undefined}><path d="M12 20V4.5M5.5 11 12 4.5 18.5 11"/></svg>;
export function MediaCard({m, name}) {
  const p = m.pop ?? 1, q = POP(clamp(p)), length = m.length ?? 0, played = clamp(m.played ?? 0, 0, length), bar = m.kind === 'audio' || m.kind === 'video', rolling = !!m.playing || (m.clip ?? 0) > 0;
  return <div className={`rc-sp-media is-${m.kind}`} data-cut-part={name} data-iq-target={`media-${m.id}`}
    style={{left: m.x, top: m.y, width: MEDIA.w, height: MEDIA.h, transform: `scale(${m.k ?? 1})`, opacity: (m.op ?? 1) * (p < 1 ? clamp(p / 0.6) : 1)}}>
    <div className="rc-sp-media-in" style={p < 1 ? {transform: `translateY(${((1 - q) * 22).toFixed(2)}px) scale(${mix(0.86, 1, q).toFixed(4)})`} : undefined}>
      <header><span><small>{m.n}/{m.of}</small><b>{m.title ?? KIND[m.kind]}</b></span><i><Turn/></i><i><Turn down/></i></header>
      <div className="rc-sp-media-body" data-iq-target={`media-${m.id}-body`}>
        {m.kind === 'audio' && <p>{m.text}</p>}
        {m.kind === 'image' && <Img src={m.src} alt=""/>}
        {m.kind === 'video' && (m.src && (rolling || !m.poster) ? <CutVideo src={m.src} time={m.clip ?? 0} playing={!!m.playing}/> : m.poster ? <Img src={m.poster} alt=""/> : null)}
        {m.kind === 'video' && !rolling && <span className="rc-sp-media-play"><svg viewBox="0 0 24 24" aria-hidden="true"><path d={PLAY} fill="currentColor"/></svg></span>}
        {m.kind === 'quiz' && <ul>{(m.statements ?? []).map((s, i) => <li key={i} className={s.on ? 'is-on' : undefined} data-iq-target={`media-${m.id}-s${i}`}><i aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg></i><span>{s.text}</span></li>)}</ul>}
      </div>
      {bar && <footer data-iq-target={`media-${m.id}-bar`}><i data-iq-target={`media-${m.id}-play`}><svg viewBox="0 0 24 24" aria-hidden="true"><path d={m.playing ? PAUSE : PLAY} fill="currentColor"/></svg></i>
        <span className="rc-sp-media-track"><b style={{width: `${(length ? (played / length) * 100 : 0).toFixed(2)}%`}}/></span><em>{mmss(Math.max(0, Math.ceil(length - played)))}</em></footer>}
      {m.kind === 'quiz' && <footer className="is-submit"><span className={m.pressed ? 'is-pressed' : undefined} data-iq-target={`media-${m.id}-submit`}>{m.submit ?? 'Submit & Close'}</span></footer>}
    </div>
  </div>;
}

// ---- a lesson of a Media mission played INSIDE the mission, under its row (the user, 2026-11-19, comments on Automated Coaching's film: "expand and collapse video, same for audio and
// pop quiz to the right", "Finger play video, play audio and quiz"; asked where the video and the audio open: "Inside the phone"): the viewer's own body and play bar with no header (the
// row over it is its header), as wide as the mission's list, in the mission's own px. The mission unfolds it under the row and folds it again (components/sections/trainingParts.jsx
// MediaMission `bodies`, `open`); it does not play by itself: the cursor presses its play (a video: the round play over its picture, `media-<id>-start`; an audio: the bar's,
// `media-<id>-play`), and it plays by the clock from there (lib/remotion/sectionCore.mjs `mediaAt`).
//   m  {id, kind: 'audio' | 'video', text (audio), src, poster, length (s), played (s), clip (s into the file), playing, pressed (its play seen pressed)}
// What the cursor presses and what is outlined: media-<id> (the whole), media-<id>-body, media-<id>-bar, media-<id>-play (the bar's play), media-<id>-start (a video's round play) ----
export function MediaInline({m}) {
  const length = m.length ?? 0, played = clamp(m.played ?? 0, 0, length), rolling = !!m.playing || (m.clip ?? 0) > 0 || played > 0;
  return <div className={`rc-sp-inline is-${m.kind}${m.pressed ? ' is-pressed' : ''}`} data-iq-target={`media-${m.id}`}>
    <div className="rc-sp-media-body" data-iq-target={`media-${m.id}-body`}>
      {m.kind === 'audio' && <p>{m.text}</p>}
      {m.kind === 'video' && (m.src && (rolling || !m.poster) ? <CutVideo src={m.src} time={m.clip ?? 0} playing={!!m.playing}/> : m.poster ? <Img src={m.poster} alt=""/> : null)}
      {m.kind === 'video' && !rolling && <span className="rc-sp-media-play" data-iq-target={`media-${m.id}-start`}><svg viewBox="0 0 24 24" aria-hidden="true"><path d={PLAY} fill="currentColor"/></svg></span>}
    </div>
    <footer data-iq-target={`media-${m.id}-bar`}><i data-iq-target={`media-${m.id}-play`}><svg viewBox="0 0 24 24" aria-hidden="true"><path d={m.playing ? PAUSE : PLAY} fill="currentColor"/></svg></i>
      <span className="rc-sp-media-track"><b style={{width: `${(length ? (played / length) * 100 : 0).toFixed(2)}%`}}/></span><em>{mmss(Math.max(0, Math.ceil(length - played)))}</em></footer>
  </div>;
}

// ---- the purple line that branches out of the mission to a lesson's viewer, as the picture has it: out of the mission (`from`: [x, y], the trunk's height), along over the viewers, down
// into the top of its viewer (`to`: [x, y], the viewer's top middle), an arrowhead at its end. Drawn like a trim path as the viewer comes (`p` 0 to 1); the lines of several viewers
// share the trunk ----
export function Branch({b}) {
  const [x1, y1] = b.from, [x2, y2] = b.to, pad = 12, X = Math.max(30, x2 - x1), Y = Math.max(20, y2 - y1) - 3, r = Math.min(12, X / 2, Y / 2), w = X + pad, h = Y + 3 + pad, p = clamp(b.p ?? 1);
  return <svg className="rc-sp-branch" data-cut-part="Branch" viewBox={`${-pad / 2} ${-pad / 2} ${w} ${h}`} style={{left: x1 - pad / 2, top: y1 - pad / 2, width: w, height: h, opacity: b.op ?? 1}} fill="none" stroke={PURPLE} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={`M0 0H${(X - r).toFixed(2)}Q${X.toFixed(2)} 0 ${X.toFixed(2)} ${r.toFixed(2)}V${Y.toFixed(2)}`} strokeWidth="2.5" pathLength="1" strokeDasharray="1" strokeDashoffset={(1 - p).toFixed(4)}/>
    {p > 0.92 && <path d={`M${(X - 7).toFixed(2)} ${(Y - 9).toFixed(2)}L${X.toFixed(2)} ${Y.toFixed(2)}L${(X + 7).toFixed(2)} ${(Y - 9).toFixed(2)}`} strokeWidth="3"/>}
  </svg>;
}

// ---- THE TABLET, when the story needs what only it has: its plus and the On-Demand list the plus opens (the user, 2026-11-19, of the plus that stood by itself beside a section: "now fix
// this plus button when we reach it show a tablet then open knowledge base, like take those missions with the open to the tablet and then open the knowledge base"; what they call the
// knowledge base is that list). The product's board in the flat black frame (MotionBoard.jsx MotionTablet: `tab` {x, y, w}, the board it goes `to` and comes `from`, `p`, `pops`, `elapsed`:
// its cards pop and glide by the clock, its timers run), with:
//   column   how much its OWN Open column is seen: 0 while a free section's tab and cards are on their way onto it, then 1 (lib/remotion/sectionCore.mjs `tabletLanding`; `--rc-land`)
//   drawer   how far the On-Demand list is open on it (0 to 1: the board dims behind it, the list comes in from its right); `department` (its header), `items` ([kind, title, id?]: what
//            the cursor presses is demand-<id>, else demand-<the title's slug>), `picked` (the one just picked)
// What the cursor presses: sectionCore `tabletPlus(<its layer>)` (its own plus, in its header), `tabletCard(<its layer>, <mission id>)` (a card of its board), `tg(<its layer>, 'demand-…')`.
// On the board All storyboards it is one piece: put it in `<Layer part="Tablet" box=".rc-device">`. The `Plus` and `DemandMenu` above (the plus and its list by themselves) are no film's now ----
export function SectionTablet({tab, title, to, from = null, p = 1, pops = null, elapsed = 0, column = 1, drawer = 0, department = null, items = [], picked = null}) {
  const overlay = drawer > 0.001 ? <div className="rc-sp-drawer">
    <div className="rc-sp-drawer-shade" style={{opacity: clamp(drawer)}}/>
    <div className="rc-sp-drawer-list" style={{opacity: clamp(drawer / 0.7), transform: `translateX(${((1 - clamp(drawer)) * 36).toFixed(2)}px)`}}><DemandPanel department={department ?? title} picked={picked} items={items}/></div>
  </div> : null;
  return <MotionTablet tab={tab} title={title} to={to} from={from} p={p} pops={pops} elapsed={elapsed} overlay={overlay} className="rc-sp-tablet" vars={{'--rc-land': clamp(column).toFixed(3)}}/>;
}

// ---- THE PHONE: the product's own (components/PhoneShell.jsx, its bezel, its side buttons, its island), at its own size (lib/remotion/sectionCore.mjs `DEVICE`: 401 x 800, a bit
// wider for its height than the product's preview phone, its corners less round, no glass over its screen: the user, 2026-11-19; its height goes to the stylesheet as `--rc-dev-h`) and
// scaled by the clock from its top left corner, so every phone of a film has the same proportions and the same edges whatever its size (the user, 2026-11-19, comments on Automated
// Coaching's film: "make the phones ... more realistic to real iphones with realistic edges", "always keep phones same proportions with edges"). `children`: a `<PhoneShell>` (its
// board; an opened mission is its `overlay`: `LessonMission`). On the board All storyboards it is one piece, picked at its body (`name`) ----
// `bare` (Training Innovation's film, the user, 2026-11-28: "show the mission chip in a phone but on click show a mission outside phone"): the same screen at the same place and
// size, but no phone round it: no frame, no edge, no status bar, no island; a card with round corners and a shadow (.rc-sp-device.is-bare, SectionParts.css). Its content is laid
// out exactly as in the phone (an opened mission is the PhoneShell's `overlay`), so what a film measures in it holds
export function Device({x, y, k = 1, op = 1, name, bare = false, children}) {
  return <div className={`rc-sp-device ph-fit${bare ? ' is-bare' : ''}`} data-cut-part={name} data-cut-box=".ph-phone" style={{'--rc-dev-h': `${DEVICE.h}px`, transform: `translate(${x.toFixed(2)}px, ${y.toFixed(2)}px) scale(${k.toFixed(4)})`, opacity: op < 1 ? op.toFixed(3) : undefined}}>{children}</div>;
}

// ---- A MEDIA MISSION OPENED IN THE PHONE, DRAWN FROM THE REAL SOFTWARE'S OWN SCREENS (the user, 2026-11-19: "single element per screen, video, text, quiz, basically the mission
// should have claim down instead of close, then click on it and show video with realistic to real software with up and down arrow, and slide down to go to audio then quiz"; then,
// of a first try made with the site's shared mission styles, with four pictures of the product: "the phone UI is not right, fix it"). So this is its own markup and its own CSS
// (.rc-lsn-*, SectionParts.css), every size taken from those pictures (632 px wide there, 383 here: the phone's screen), and nothing of it leans on another stylesheet:
//   the header     a round Back, "Mission Details", the language as a blue square (ES), a round button (X on the page of lessons, the list of lessons on a lesson)
//   the page of lessons   the summary (the logo and Media, the timers, the folder and its category, the title, the place, the date, a line, the description), then a white card: the
//                  lessons (number, name, a tag: its kind's color and icon, its length), the Estimated Time, and CLAIM at the card's bottom
//   a lesson       a white card filling the screen: its header (the count over its name; the up and down arrows in their cells), the lesson (a text, a video seen whole, a quiz: its
//                  question, "*select multiple options", its options), and its play bar (a quiz: Submit & Close across its bottom, gray until it is answered); two dots at the right
// Nothing here plays, scrolls or keeps a state by itself: everything is set by the clock (`page` slides the screens up, one a screen). Give it to a `<PhoneShell overlay={...}>`.
// ITS CLASSES ARE `.rc-lsn-*`, A PREFIX NO OTHER FILM HAS. They were `.rc-lm-*` for an hour, which is Live Monitoring's film's (components/remotion/MonitoringCut.css): every film's
// stylesheet is on the All videos page at once, and its `.rc-lm-page { position:absolute; inset:0 }` put all the screens of this mission on top of each other at the strip's top, so
// the strip carried them out of sight: the user's two pictures of 2026-11-19 show the header, the dots, and an EMPTY screen ("still"). Before naming a class in a film, grep the
// whole of components/ for it.
// Every screen has its size in px and the strip is moved by px (`LM_SCREEN`).
// THE UI IS AS BIG AS THE BOARD'S IN THE SAME PHONE (the user, 2026-11-19: "the UI inside the phone look small compared to the scene with phones having missions keep same size"): the
// screens are laid out `LSN.w` px wide, at the sizes read off the pictures, and seen `LSN_K` times that (1.32) so that they fill the phone's 383 px screen: this header is then 58 px
// tall, as the board's own header is, the timer's pill 25, as a mission card's, and so on down. Only the scale changed: every size in `.rc-lsn-*` is still the pictures'.
// The lessons' tags have their icons drawn here (`TagIcon`): as images (the product's /mission-icons/*.svg) they would not decode in the film ("EncodingError: The source image cannot
// be decoded", three times: one a row).
//   m  {op (it comes in over the board), category, title, location, date, description, pill, exec (shown once claimed), state: 'open' (Claim) | 'claimed', claiming (Claim seen
//       pressed), language (the letters of its language button), translating (seen pressed), estimated,
//       rows: [{id, kind: 'video' | 'audio' | 'quiz' | 'illustration', label, meta}] (the page of lessons),
//       page: 0 (the page of lessons) to rows.length (the last lesson); between two: sliding,
//       lessons: [{id, kind, title, down / up (an arrow seen pressed), pressed (its play, or a quiz's button), playing, played (s), length (s),
//                  src, poster, clip (a video: s into the file), text (an audio's), question, hint, options: [{text, on}], ready (a quiz answered: its button turns blue), submit}]}
// What the cursor presses and what is outlined (in its layer): claim, translate, row-<id>, estimate, lesson-<id> (a lesson's card), lesson-<id>-up, lesson-<id>-down, lesson-<id>-bar,
// lesson-<id>-play, lesson-<id>-text (a text lesson's words), lesson-<id>-s<i> (a quiz's option), lesson-<id>-submit ----
const LSN = {w: 290, head: 44}, LSN_K = (DEVICE.w - 2 * DEVICE.bezel) / LSN.w; // (the screens' own width and their header's height; how many times bigger they are seen)
const LM_SCREEN = (DEVICE.h - 2 * DEVICE.bezel - DEVICE.status) / LSN_K - LSN.head; // a screen's height, in the screens' own px (the stylesheet says the same: `--rc-lsn-h` less the header)
export const TagIcon = ({kind}) => <svg viewBox="0 0 24 24" aria-hidden="true">{kind === 'video'
  ? <path d="M3 7.5A1.5 1.5 0 0 1 4.5 6h9A1.5 1.5 0 0 1 15 7.5v9a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 3 16.5zM16.5 10.6 21 7.6v8.8l-4.5-3z" fill="currentColor"/>
  : kind === 'audio' ? <><path d="M4 9.5h3.2L12 5.5v13l-4.8-4H4z" fill="currentColor"/><path d="M15 9a4.2 4.2 0 0 1 0 6M17.6 6.6a7.6 7.6 0 0 1 0 10.8" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"/></>
  : kind === 'quiz' ? <><path d="M7 4.5h10A1.5 1.5 0 0 1 18.5 6v13a1.5 1.5 0 0 1-1.5 1.5H7A1.5 1.5 0 0 1 5.5 19V6A1.5 1.5 0 0 1 7 4.5z" fill="none" stroke="currentColor" strokeWidth="1.7"/><path d="M9.5 3h5v3h-5z" fill="currentColor"/><path d="M8.6 11h6.8M8.6 14h6.8M8.6 17h4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></>
  : kind === 'text' ? <path d="M4 6h16M4 10h16M4 14h16M4 18h10" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
  : <><rect x="3.5" y="5" width="17" height="14" rx="1.5" fill="none" stroke="currentColor" strokeWidth="1.7"/><path d="m5.5 17 4.5-5 3.5 3.5 2.5-2.5 2.5 4z" fill="currentColor"/></>}</svg>;
const LmArrow = ({down}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" style={down ? {transform: 'rotate(180deg)'} : undefined} aria-hidden="true"><path d="M12 20V4M5 11l7-7 7 7"/></svg>;
const LmBack = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>;
const LmClose = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>;
const LmList = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="7" width="6" height="5" rx="1"/><rect x="15" y="12" width="6" height="5" rx="1"/><path d="M9 9.5h3v5h3"/></svg>;
const LmFolder = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" aria-hidden="true"><path d="M3 6.5h6.2l2 2.2H21V19H3z"/></svg>;
function LessonScreen({l, n, of}) {
  const length = l.length ?? 0, played = clamp(l.played ?? 0, 0, length), share = length ? played / length : 0, rolling = !!l.playing || (l.clip ?? 0) > 0;
  return <div className="rc-lsn-page"><div className={`rc-lsn-card rc-lsn-viewer is-${l.kind}`} data-iq-target={`lesson-${l.id}`}>
    <div className="rc-lsn-vhead"><span><small>{n}/{of}</small><b>{l.title}</b></span>
      <i className={`${n === 1 ? 'is-off' : ''}${l.up ? ' is-pressed' : ''}`} data-iq-target={`lesson-${l.id}-up`}><LmArrow/></i>
      <i className={`${n === of ? 'is-off' : ''}${l.down ? ' is-pressed' : ''}`} data-iq-target={`lesson-${l.id}-down`}><LmArrow down/></i></div>
    {l.kind === 'quiz' ? <>
      <div className="rc-lsn-stage rc-lsn-quiz">
        <b>{l.question}</b>{l.hint ? <small>{l.hint}</small> : null}
        <ul>{(l.options ?? []).map((q, i) => <li key={i} className={q.on ? 'is-on' : undefined} data-iq-target={`lesson-${l.id}-s${i}`}><i aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg></i><span>{q.text}</span></li>)}</ul>
        {/* (`note`: what the product says under a quiz that was failed, "The lesson will repeat until you pass." (components/sim/SimLayers.jsx); `noteOp`: how much of it is seen,
            by the clock. Learning Efficiency's film, 2026-11-23; what an outline goes round is lesson-<id>-note) */}
        {l.note ? <p className={`rc-lsn-note${l.passed ? ' is-pass' : ''}`} data-iq-target={`lesson-${l.id}-note`} style={{opacity: (l.noteOp ?? 1).toFixed(3)}}>{l.note}</p> : null}
      </div>
      <span className={`rc-lsn-submit${l.ready ? ' is-ready' : ''}${l.pressed ? ' is-pressed' : ''}`} data-iq-target={`lesson-${l.id}-submit`}>{l.submit ?? 'Submit & Close'}</span>
    </> : <>
      <div className="rc-lsn-stage">
        {/* (`l.lang`: the name of the language the text is in, written over it: the user, 2026-11-23, with a picture of Automated Coaching's translated lesson and a pin over
            its text: "write spanish above the spanish text"; none: the text alone, as it always was; written, NOT looked at) */}
        {/* (a TEXT lesson, `kind` 'text': its words and no play bar; Micro-Training's film, 2026-11-25. An 'audio' one is the same words with its play bar under them) */}
        {(l.kind === 'audio' || l.kind === 'text') && (l.lang
          ? <div className="rc-lsn-said"><span className="rc-lsn-said-lang">{l.lang}</span><p data-iq-target={`lesson-${l.id}-text`}>{l.text}</p></div>
          : <p data-iq-target={`lesson-${l.id}-text`}>{l.text}</p>)}
        {l.kind === 'video' && <div className="rc-lsn-clip">{l.src && (rolling || !l.poster) ? <CutVideo src={l.src} time={l.clip ?? 0} playing={!!l.playing}/> : l.poster ? <Img src={l.poster} alt=""/> : null}</div>}
        {l.kind === 'illustration' && l.src ? <div className="rc-lsn-clip"><Img src={l.src} alt=""/></div> : null}
      </div>
      {l.kind !== 'illustration' && l.kind !== 'text' && <div className="rc-lsn-bar" data-iq-target={`lesson-${l.id}-bar`}>
        <i className={l.pressed ? 'is-pressed' : undefined} data-iq-target={`lesson-${l.id}-play`}><svg viewBox="0 0 24 24" aria-hidden="true">{l.playing ? <path d="M6 4h4.5v16H6zM13.5 4H18v16h-4.5z" fill="currentColor"/> : <path d="M6 3.6a1.4 1.4 0 0 1 2.1-1.2l13 8.4a1.4 1.4 0 0 1 0 2.4l-13 8.4A1.4 1.4 0 0 1 6 20.4z" fill="currentColor"/>}</svg></i>
        <span className="rc-lsn-track"><b style={{width: `${(share * 100).toFixed(2)}%`}}/><u style={{left: `calc(8px + ${share.toFixed(4)} * (100% - 16px))`}}/></span>
        <em>{mmss(Math.max(0, Math.ceil(length - played)))}</em></div>}
    </>}
  </div></div>;
}
// ---- ALL OF A MISSION'S LESSONS ON ONE PAGE (`m.onePage`; Training Innovation's film: the user, 2026-11-27, "no text highlight text, audio then play audio, or video then play
// video, and all three all in one page", "no need to swipe up"; written, NOT looked at). Under a short summary (the mission's kind, its timers, its name, its one line), a tile a
// lesson, one under the other, all seen at once: a text is its words; an audio lesson its play bar; a video its picture and its play bar. Nothing is paged or swiped. What is
// outlined and pressed has the names a lesson's own screen has: lesson-<id> (the tile), lesson-<id>-text, lesson-<id>-bar, lesson-<id>-play. Every other film pages a lesson a
// screen, as the real software does (`LessonScreen`) ----
function LessonTile({l, n, of}) {
  const length = l.length ?? 0, played = clamp(l.played ?? 0, 0, length), share = length ? played / length : 0, rolling = !!l.playing || (l.clip ?? 0) > 0;
  return <div className={`rc-lsn-card rc-lsn-tile is-${l.kind}`} data-iq-target={`lesson-${l.id}`}>
    <div className="rc-lsn-thead"><span><small>{n}/{of}</small><b>{l.title}</b></span><span className={`rc-lsn-tag is-${l.kind}`}><i><TagIcon kind={l.kind}/></i><em>{mmss(length)}</em></span></div>
    {/* (a text, or an audio lesson that shows its words, `showText`: Training Innovation's checklist lesson, translated; `lang`, the language's name over it once translated) */}
    {(l.kind === 'text' || (l.kind === 'audio' && l.showText)) && (l.lang
      ? <div className="rc-lsn-said rc-lsn-tsaid"><span className="rc-lsn-said-lang">{l.lang}</span><p data-iq-target={`lesson-${l.id}-text`}>{l.text}</p></div>
      : <p data-iq-target={`lesson-${l.id}-text`}>{l.text}</p>)}
    {/* (a QUIZ on the page: its question and hint, its statements ticked by the clock (`on`), a note under them (`note`, `noteOp`; `passed`: the note is the green one), Submit &
        Close across the tile's bottom, blue once answered (`ready`), seen pressed (`pressed`). The same names as a quiz's own screen: lesson-<id>-s<i>, -note, -submit) */}
    {l.kind === 'quiz' && <div className="rc-lsn-tquiz"><b>{l.question}</b>{l.hint ? <small>{l.hint}</small> : null}
      <ul>{(l.options ?? []).map((q, i) => <li key={i} className={q.on ? 'is-on' : undefined} data-iq-target={`lesson-${l.id}-s${i}`}><i aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg></i><span>{q.text}</span></li>)}</ul>
      {l.note ? <p className={`rc-lsn-note${l.passed ? ' is-pass' : ''}`} data-iq-target={`lesson-${l.id}-note`} style={{opacity: (l.noteOp ?? 1).toFixed(3)}}>{l.note}</p> : null}
    </div>}
    {l.kind === 'quiz' && <span className={`rc-lsn-submit${l.ready ? ' is-ready' : ''}${l.pressed ? ' is-pressed' : ''}`} data-iq-target={`lesson-${l.id}-submit`}>{l.submit ?? 'Submit & Close'}</span>}
    {l.kind === 'video' && <div className="rc-lsn-tclip"><div className="rc-lsn-clip">{l.src && (rolling || !l.poster) ? <CutVideo src={l.src} time={l.clip ?? 0} playing={!!l.playing}/> : l.poster ? <Img src={l.poster} alt=""/> : null}</div></div>}
    {l.kind === 'illustration' && l.src ? <div className="rc-lsn-tclip"><div className="rc-lsn-clip"><Img src={l.src} alt=""/></div></div> : null}
    {(l.kind === 'audio' || l.kind === 'video') && <div className="rc-lsn-bar" data-iq-target={`lesson-${l.id}-bar`}>
      <i className={l.pressed ? 'is-pressed' : undefined} data-iq-target={`lesson-${l.id}-play`}><svg viewBox="0 0 24 24" aria-hidden="true">{l.playing ? <path d="M6 4h4.5v16H6zM13.5 4H18v16h-4.5z" fill="currentColor"/> : <path d="M6 3.6a1.4 1.4 0 0 1 2.1-1.2l13 8.4a1.4 1.4 0 0 1 0 2.4l-13 8.4A1.4 1.4 0 0 1 6 20.4z" fill="currentColor"/>}</svg></i>
      <span className="rc-lsn-track"><b style={{width: `${(share * 100).toFixed(2)}%`}}/><u style={{left: `calc(8px + ${share.toFixed(4)} * (100% - 16px))`}}/></span>
      <em>{mmss(Math.max(0, Math.ceil(length - played)))}</em></div>}
  </div>;
}
function OnePage({m, claimed}) {
  return <div className="rc-lsn-page rc-lsn-one">
    <section className="rc-lsn-sum is-compact">
      <div className="rc-lsn-top"><span><Img src="/mission-logo.png" alt=""/>Media</span><span>{claimed && m.exec ? <time>{m.exec}</time> : null}<em>{m.pill}</em></span></div>
      <h3>{m.title}</h3>
      {m.description ? <p>{m.description}</p> : null}
    </section>
    {m.lessons.map((l, i) => <LessonTile key={l.id} l={l} n={i + 1} of={m.lessons.length}/>)}
  </div>;
}
export function LessonMission({m}) {
  const at = m.onePage ? 0 : Math.round(m.page), p = clamp(m.op ?? 1), claimed = (m.state ?? 'open') !== 'open';
  // (`m.devH`: the height of the phone it is drawn for, when that is not the product's 800: its screens are then that much taller, the strip moved by their own height. A film
  // that shows the mission OUTSIDE a phone, in a box of its own, says it: Training Innovation's lesson screen, 2026-12-01. None: as it always was)
  const screen = m.devH ? (m.devH - 2 * DEVICE.bezel - DEVICE.status) / LSN_K - LSN.head : LM_SCREEN;
  return <div className="rc-lsn" style={{opacity: p < 1 ? p.toFixed(3) : undefined, transform: p < 1 ? `translateX(${((1 - p) * 26).toFixed(2)}px)` : undefined, '--rc-dev-h': m.devH ? `${m.devH}px` : undefined}}><div className="rc-lsn-in" style={{'--rc-lsn-k': LSN_K}}>
    <header className="rc-lsn-head">
      <span className="rc-lsn-round is-back"><LmBack/></span><b>{m.heading ?? 'Mission Details'}</b>{/* (`heading`: what the header says, the mission's type: Training Innovation's, 2026-12-01) */}
      {m.language ? <span className={`rc-lsn-lang${m.translating ? ' is-pressed' : ''}`} data-iq-target="translate">{m.language}</span> : null}
      <span className="rc-lsn-round is-right">{at > 0 ? <LmList/> : <LmClose/>}</span>
    </header>
    <div className="rc-lsn-window">
      {m.onePage ? <OnePage m={m} claimed={claimed}/> : <div className="rc-lsn-strip" style={{transform: `translateY(${(-m.page * screen).toFixed(2)}px)`}}>
        <div className="rc-lsn-page">
          <section className="rc-lsn-sum">
            <div className="rc-lsn-top"><span><Img src="/mission-logo.png" alt=""/>Media</span><span>{claimed && m.exec ? <time>{m.exec}</time> : null}<em>{m.pill}</em></span></div>
            {m.category ? <div className="rc-lsn-cat"><LmFolder/>{m.category}</div> : null}
            <h3>{m.title}</h3>
            {m.location ? <div className="rc-lsn-loc">{m.location}</div> : null}
            <div className="rc-lsn-date">{m.date ?? '09-23-26 08:00 AM'}</div>
            <hr/>
            <p>{m.description}</p>
          </section>
          <div className="rc-lsn-card rc-lsn-list">
            {m.rows.map((r, i) => <div className="rc-lsn-row" key={r.id} data-iq-target={`row-${r.id}`}><span>{i + 1}.</span><b>{r.label}</b>
              <span className={`rc-lsn-tag is-${r.kind}`}><i><TagIcon kind={r.kind}/></i><em>{r.meta}</em></span></div>)}
            <div className="rc-lsn-est"><span>Estimated Time ~</span><b data-iq-target="estimate">{m.estimated}</b></div>
            <span className={`rc-lsn-claim${claimed ? ' is-claimed' : ''}${m.claiming ? ' is-pressed' : ''}`} data-iq-target="claim">{claimed ? 'Close' : 'Claim'}</span>
          </div>
        </div>
        {m.lessons.map((l, i) => <LessonScreen key={l.id} l={l} n={i + 1} of={m.lessons.length}/>)}
      </div>}
      {at > 0 && <nav className="rc-lsn-dots" aria-hidden="true">{m.lessons.map((l, i) => <i key={l.id} className={at - 1 === i ? 'is-on' : undefined}/>)}</nav>}
    </div>
  </div></div>;
}

// ---- a lesson's own audio, heard in the film (a text lesson read aloud: lib/remotion/lessonAudio.mjs, scripts/generate-lesson-audio.mjs): `clips` [{id, file (under public/), from
// (the film's REAL second), seconds (how long it is heard), fade (s, at its end)}], a plan's `lessonAudio`. Put it anywhere in the film ----
export function LessonAudio({clips}) {
  const {fps} = useVideoConfig();
  return (clips ?? []).map(c => { const frames = Math.max(1, Math.ceil(c.seconds * fps)), fade = Math.round((c.fade ?? 0) * fps);
    return <Sequence key={c.id} from={Math.round(c.from * fps)} durationInFrames={frames} layout="none"><Audio src={staticFile(c.file)} volume={fade ? f => clamp((frames - f) / fade) : 1}/></Sequence>; });
}
