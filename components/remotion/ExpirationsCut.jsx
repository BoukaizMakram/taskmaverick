'use client';
// Tracking Expirations, the Remotion cut: a Remotion composition (1600 x 900 drawn, scaled to the video's size) made of the product's own pieces, each set by lib/remotion/expirationsCut.mjs as a
// function of the time (why it is told this way: the top of that file). Played on the All videos page by Remotion's Player (components/StoryboardRemotionCut.jsx) when
// tracking-expirations-v2's variation is the look `remotion`, and rendered to an MP4 by the Remotion project D:\Documents\Saas\videos (composition TE-Cut).
// Props (Remotion's input props): `words`, the words retyped ({key: text}, lib/remotion/cutWords.mjs: the cut is made from them, `makeExpirationsCut`), `hide`, the key of the text being retyped.
// The frame, the title, the band and the outlines are every cut's (components/remotion/CutParts.jsx; this film has no cursor: nothing is pressed); the pieces are the section films'
// (components/remotion/SectionParts.jsx: a section's tab, a card on its own, an arrow). The art has NO TABLET (the user, 2026-11-16, of Requesting Maintenance's: "show only the open section
// without the tablet"):
//   - the Open section of the board "Food Freshness" by itself: its tab over the five items' cards, each with its running timer; Product E's turns orange, then red, and the card rises
//   - the alert ticket the expired item raises, at its right, an arrow from the item to it
// Classes of its own: .rc-ex-* (components/remotion/ExpirationsCut.css).
// THE MOBILE FILM (a portrait picture: the same plan, laid out in the mobile stage, one thing under the other; 2026-11-23, written, NOT looked at): `COLUMN`, `STACK` below.
import {useMemo, useRef} from 'react';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import {CutFrame, MobileBox} from './CutParts';
import {Arrow, ArrowDown, Card, Layer, Tab} from './SectionParts';
import {OPEN, makeExpirationsCut} from '@/lib/remotion/expirationsCut.mjs';
import {M, clamp} from '@/lib/remotion/cutCore.mjs';
import {CARD} from '@/lib/remotion/sectionCore.mjs';
import {MOBILE, isMobile} from '@/lib/remotion/mobileCore.mjs';
import '../EfficiencyStoryDemo.css';       // (the films' shared pieces the sections' art leans on, as components/sections/SectionStage.jsx imports them)
import '../ImprovedQualityDemo.css';
import '../ImprovedQualityV2Demo.css';
import '../LiveOversightDemo.css';
import '../EfficiencyV2Demo.css';
import '../web/web.css';
import '../sections/sections.css';
import '../sections/sectionStyles';
import './ExpirationsCut.css';

// THE MOBILE FILM (a vertical picture; the user, 2026-11-23: "a view that doesn't zoom in and zoom out whatsoever", "use the vertical space instead of just using the horizontal
// one, so that if a mission ... is on the right in the desktop version ... move it down", "the drawer setup on top, then the tickets on the bottom"; written, NOT looked at). The
// film is laid out in the mobile stage (`MobileBox`, `MOBILE.frame`: x 370 to 1230, y 6 to 1106: the camera looks at that box and never moves). The plan is the horizontal film's:
// the same seconds, words and beats; only where things stand is said here.
//   COLUMN  scenes 1 to 5: the Open section as ONE column in the middle of the stage, its tab over the five items, as big as the stage's HEIGHT has room for (`k` times the board's:
//           461 px wide, the five cards from y 108 to 1078). An item rises in it as in the horizontal film (its place in the list is the plan's)
//   STACK   scene 6, the alert: nothing goes to the left. A CHANGE IN PLACE: the section fades where it is and the expired item comes back by itself, big, at the top of the
//           stage; the alert ticket it raises pops UNDER it, the arrow going DOWN (Live Monitoring's stack, the same sizes: cards 701 px wide). No card is seen growing: it is
//           out (`CHANGE.out` of the plan's move) before it is in again (`CHANGE.back`)
const COLUMN = (() => {
  const k = 1.38, between = 20, F = MOBILE.frame, w = CARD.w * k, tab = 38 * k, gap = 16 * k, h = CARD.h * k;
  const y = F.y + (F.h - (tab + gap + 5 * h + 4 * between)) / 2;
  return {k, x: F.x + (F.w - w) / 2, y, slotY: n => y + tab + gap + n * (h + between)};
})();
const STACK = (() => {
  const k = 2.1, gap = 104, w = CARD.w * k, top = CARD.h * k, under = CARD.ticket * k, F = MOBILE.frame;
  const x = F.x + (F.w - w) / 2, y = F.y + (F.h - (top + gap + under)) / 2;
  return {k, x, y, under: y + top + gap, mid: x + w / 2, from: y + top + 14, to: y + top + gap - 14};
})();
const CHANGE = {out: 0.45, back: 0.55}; // the change of scene 6, in shares of the plan's move (`M` s from `B.aside`): the section is out by `out`, the item alone comes in from `back`

export default function ExpirationsCut({words = null, hide = null, layout = null}) { // (`layout`: the variation's; 'narrator': the same film with the narrator's voice)
  const frame = useCurrentFrame(), config = useVideoConfig(), {fps} = config, stage = useRef(null), mobile = isMobile(config); // (a portrait picture: the mobile film, lib/remotion/mobileCore.mjs)
  const cut = useMemo(() => makeExpirationsCut(words ?? undefined, {layout}), [words, layout]), t = cut.planAt ? cut.planAt(frame / fps) : frame / fps;
  const s = cut.stateAt(t), o = s.open, c = s.cards;
  // THE MOBILE FILM'S PLACES (only used when `mobile`): how far the change of scene 6 is (the plan's move to the left, by its own seconds), the section's opacity, the item alone's,
  // and each item where it stands: in the column (its place in the list is the plan's: `m.y` in the plan's own section), or, once the section is out, the top one by itself
  const turn = clamp((t - cut.B.aside) / M), fade = 1 - clamp(turn / CHANGE.out), back = clamp((turn - CHANGE.back) / (1 - CHANGE.back)), alone = turn >= 0.5;
  const top = o.chips.reduce((a, m) => (!a || m.y < a.y ? m : a), null); // (the item at the top of the list: the expired one, by the time the alert comes)
  const placed = m => (alone
    ? {...m, x: STACK.x, y: STACK.y, k: STACK.k, op: back}
    : {...m, x: COLUMN.x, y: COLUMN.slotY((m.y - OPEN.slotY(0)) / (OPEN.card + OPEN.between)), k: COLUMN.k, op: fade});
  const chips = mobile ? o.chips.filter(m => !alone || m === top).map(placed) : o.chips;
  return <CutFrame cut={cut} t={t} hide={hide} stage={stage}>
    {mobile && <MobileBox/>}
    {/* the Open section of the board, with no tablet: its tab, then its items, each posted at the bottom. An item is in a box of its own only so that the one that rises has a lifted card's
        shadow (`is-up`); it is the last of the list, so it is drawn over the ones it passes (a card's own z-index would put it under them: every card's layer has one) */}
    {o.op > 0.001 && <Layer id="open" op={o.op}>
      {mobile
        ? (fade > 0.001 && <div className="rc-ex-item" style={fade < 1 ? {opacity: fade} : undefined}><Tab x={COLUMN.x} y={COLUMN.y} k={COLUMN.k} label={`Open - ${o.count}`} name="Column Open"/></div>)
        : <Tab x={o.x} y={o.y} k={o.k} label={`Open - ${o.count}`} name="Column Open"/>}
      {chips.map(m => <div key={m.id} className={`rc-ex-item${m.up ? ' is-up' : ''}`}><Card c={m} name={`Mission ${m.mission.title}`} pill={m.pillPop}/></div>)}
    </Layer>}
    {/* the alert ticket the expired item raises, and the arrow from the item to it (the mobile film: the ticket UNDER the item, the arrow going down) */}
    {c.op > 0.001 && <Layer id="cards" op={c.op}>
      {c.arrows.map(a => (mobile ? <ArrowDown key={a.id} a={{from: [STACK.mid, STACK.from], to: [STACK.mid, STACK.to], op: a.op}} s={1.7}/> : <Arrow key={a.id} a={a}/>))}
      {c.ticket && <Card c={mobile ? {...c.ticket, x: STACK.x, y: STACK.under, k: STACK.k} : c.ticket} name="Alert ticket"/>}
    </Layer>}
  </CutFrame>;
}
