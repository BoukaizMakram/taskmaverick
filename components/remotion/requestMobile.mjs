// THE MOBILE FILM of Requesting Maintenance and Requesting Support: where their pieces stand in the mobile stage (the user, 2026-11-23, of the vertical films: "a view that
// doesn't zoom in and zoom out whatsoever", "use the vertical space instead of just using the horizontal one, so that if a mission ... is on the right in the desktop version
// ... move it down", "the drawer setup on top, then the tickets on the bottom"; written, checked as data in node, NOT looked at or played).
// The two films are told the same way (lib/remotion/maintenanceCut.mjs is the model, lib/remotion/supportCut.mjs follows it), so their vertical layout is ONE place: this file.
// Nothing of a plan changes: the same seconds, beats, words, timers, opacities and pops; only WHERE things are. Everything is inside `MOBILE.frame` (x 370 to 1230, y 6 to 1106
// of the film's px: components/remotion/CutParts.jsx `MobileBox`, the camera looks at that box and never moves), one thing under the other:
//   1 · the Open section by itself (its tab, its two missions), `k` times the board's, in the middle of the stage; then THE TABLET, its black frame as wide as the stage, in
//       the middle: the section's tab and cards glide and shrink into its Open column (sectionCore `tabletLanding`, with these places)
//   2 · the request opened in a PHONE BY ITSELF: as tall as the stage allows (`alone`)
//   3 · what the request raises pops UNDER the phone, not at its right: the phone goes up to the top of the stage, smaller (`small`: what the card under it leaves), still open
//       as it was; the card is at the stage's bottom (`under`), an arrow DOWN from the phone to it
//   4 · the camera's pan to the right is A CHANGE IN PLACE: the phone fades where it stands (it does not go off to a side), the card goes up to the top (`pairY`) and the
//       escalation alert pops under it (`second`), an arrow down between them
//   5 · THE BOARD'S THREE SECTIONS ARE STACKED, one under the other, each as wide as the card: Open, Claimed, Closed. A section with nothing in it is only its tab; the one
//       card is under the tab of the section it is in. Claimed, it goes DOWN one tab, past the Claimed tab, which goes up over it to stand right under Open (the card is
//       over the tab while they cross); closed, the same past the Closed tab. So the card is as big as in the scenes before (three sections side by side would leave it
//       280 px wide; three stacked with room for the card under each would leave a ticket 400 px wide), and the move Open -> Claimed -> Closed is still a move
//   - the avatar that takes the card pops OVER the sections, at the right (`seat`), and comes straight down to the card's right edge (it is measured on the card: SectionParts
//     `Rider`): there is no room for it at a card's side
// Pure: no React, no Remotion, no DOM (relative imports: it is also read by node).
import {MOBILE} from '../../lib/remotion/mobileCore.mjs';
import {mix} from '../../lib/remotion/cutCore.mjs';
import {CARD, DEVICE, step, tabletLanding, tabletLayout} from '../../lib/remotion/sectionCore.mjs';
import {TABLET as TABLET_PX} from '../../lib/remotion/efficiencyCut.mjs'; // (the tablet in its own px: its flat black frame is what is seen of it)

const F = MOBILE.frame, MID = F.x + F.w / 2;
export const MOBILE_ARROW = 1.6; // how many times bigger the arrows are drawn (SectionParts `ArrowDown`'s `s`): the cards are bigger

// Where the pieces of such a film stand (the film's px). `card`: what the request raises, the one card of the story: 'ticket' (232 board units tall) or 'mission' (129);
// `room`: the room between the phone and that card under it (the arrow's; a name over the card, at its left, is in it too); `label`: the room a name takes over the card
export function requestStage({card = 'ticket', room = 80, label = 0} = {}) {
  const k = 2, w = CARD.w * k, x = MID - w / 2, mission = CARD.h * k, ticket = CARD.ticket * k, h = card === 'ticket' ? ticket : mission, tab = 38 * k, edge = 20;
  // 1 · the Open section by itself: its tab, its two missions under it, centered
  const gap = 16 * k, between = 24, openY = F.y + (F.h - (tab + gap + 2 * mission + between)) / 2;
  const free = {x, y: openY, k, slotY: i => openY + tab + gap + i * (mission + between)};
  // ... and the tablet round it: its black frame (TABLET_PX.frame) as wide as the stage, in the middle of its height; `land`: its Open column, where the section goes
  const tw = (F.w * TABLET_PX.w) / TABLET_PX.frame.w, tk = tw / TABLET_PX.w;
  const tablet = {x: F.x - TABLET_PX.frame.x * tk, y: F.y + (F.h - TABLET_PX.frame.h * tk) / 2 - TABLET_PX.frame.y * tk, w: tw};
  const land = tabletLayout({tab: tablet});
  // 2 · a phone by itself: 1.3 times its own px (1040 px tall), in the middle
  const big = 1.3, alone = {k: big, x: MID - (DEVICE.w * big) / 2, y: F.y + (F.h - DEVICE.h * big) / 2};
  // 3 · the card under the phone: the card at the stage's bottom, the phone over it, as tall as what is left
  const under = F.y + F.h - edge - h, top = F.y + edge, sk = (under - room - top) / DEVICE.h;
  const small = {k: sk, x: MID - (DEVICE.w * sk) / 2, y: top, bottom: top + DEVICE.h * sk};
  // 4 · the card and the escalation alert (a ticket) under it, the two centered (with the name over the card)
  const pairGap = 100, pairY = F.y + (F.h - (label + h + pairGap + ticket)) / 2 + label, second = pairY + h + pairGap;
  // 5 · the three sections stacked: three tabs and the card, `g` px between them, centered; `stride`: how far the card goes down at a claim and at a close
  const g = 22, stride = tab + g, y0 = F.y + (F.h - (3 * tab + 3 * g + h)) / 2;
  // the avatar's seat: over the sections, right over where it stands at the card's edge (SectionParts `Rider`: 0.2 of the card's width, 0.14 of it inside the card's right edge)
  const S = 96, seat = {x: x + 0.86 * w + (0.2 * w - S) / 2, y: y0 - 18 - S, s: S};
  return {k, w, x, h, ticket, mission, tab, free, tablet, land, alone, small, under, pairY, second, g, stride, y0, seat, mid: MID,
    // the arrows, straight down in the middle: from the phone's bottom edge (its metal edge is outside its body) to the card under it; from the card to the escalation alert
    arrows: {first: {from: [MID, small.bottom + 5 * sk + 10], to: [MID, under - 10]}, second: {from: [MID, pairY + h + 14], to: [MID, second - 14]}}};
}

// The places at the plan's second `t` (`B`: the plan's beats; the same progress values as its `stateAt`: aside, pan, sections, claim, close):
//   landing   the free section on its way onto the tablet: `.tab`, `.slot(i)` {x, y, k}
//   phone     the request's phone {x, y, k}: by itself, then at the top of the stage once the request raises its card (it does not move with the pan: it fades where it is)
//   card      the one card {x, y, k}: under the phone; at the top of the stage after the pan; under Open, then one tab down at the claim and one more at the close
//   second    the escalation alert {x, y, k}, under the card
//   tabs      the three sections' tabs, their y: {open, claimed, closed} (Claimed goes up over the card as the card is claimed, Closed as it is closed)
export function requestAt(L, B, t) {
  const aside = step(t, B.aside), pan = step(t, B.pan), sect = step(t, B.sections), claim = step(t, B.claim), close = step(t, B.close);
  return {
    landing: tabletLanding(t, B.tablet, L.free, L.land),
    phone: {x: mix(L.alone.x, L.small.x, aside), y: mix(L.alone.y, L.small.y, aside), k: mix(L.alone.k, L.small.k, aside)},
    card: {x: L.x, y: mix(mix(L.under, L.pairY, pan), L.y0 + L.stride, sect) + L.stride * (claim + close), k: L.k},
    second: {x: L.x, y: L.second, k: L.k},
    tabs: {open: L.y0, claimed: mix(L.y0 + L.stride + L.h + L.g, L.y0 + L.stride, claim), closed: mix(L.y0 + 2 * L.tab + 3 * L.g + L.h, L.y0 + 2 * L.stride, close)},
  };
}

// A phone of the plan (`r` {x, y, k, face: {x, y, s}, ...}: popped from a little smaller about its middle, `full` its scale once it is there) at a place of the mobile
// stage (`to` {x, y, k}: its top left corner and its scale once it is there): the same pop about its middle, the face still on its island
export function phoneIn(r, full, to) {
  const grown = r.k / full, k = to.k * grown, x = to.x + (DEVICE.w * to.k * (1 - grown)) / 2, y = to.y + (DEVICE.h * to.k * (1 - grown)) / 2, q = k / r.k;
  return {...r, x, y, k, face: r.face ? {...r.face, x: x + (r.face.x - r.x) * q, y: y + (r.face.y - r.y) * q, s: r.face.s * q} : r.face};
}
