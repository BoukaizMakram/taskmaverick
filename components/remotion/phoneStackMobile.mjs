// THE MOBILE FILM OF A MISSION OPEN IN A PHONE WHOSE ANSWERS RAISE CARDS: where things stand. Reactive Training's (components/remotion/ReactiveCut.jsx) and Dynamic Testing's
// (components/remotion/TestingCut.jsx). ONE arrangement for the two, so that they look like one hand made them (the user, 2026-11-23, of the vertical films: "a view that doesn't
// zoom in and zoom out whatsoever", "use the vertical space instead of just using the horizontal one, so that if a mission ... is on the right in the desktop version ... move it
// down", "the drawer setup on top, then the tickets on the bottom"; written, the numbers checked as data in node, NOT looked at or played).
// The horizontal films have the phone big at the LEFT and what its answers raise at its RIGHT, each card level with its answer, a purple arrow to the right. In the mobile
// stage (lib/remotion/mobileCore.mjs `MOBILE.frame`: x 370 to 1230, y 6 to 1106 of the film's px; components/remotion/CutParts.jsx `MobileBox`: the camera looks at that box
// and never moves) there is no room beside a phone whose text still reads, so:
//   - THE PHONE IS AT THE TOP, in the middle, at ITS OWN SIZE (`top`: 401 x 800, a px of it a px of the film: about the size it has in the horizontal film, 420 x 838, so the
//     questions the cursor answers read as well), and it NEVER changes size or place while a mission's answers are raising cards
//   - WHAT ITS ANSWERS RAISE IS IN ONE ROW UNDER IT (`row`: two places, left then right, in the order they are raised; a card there is 1.1 times the board's, 367 px wide,
//     60 px between the two), and a card that has popped stays where it is
//   - THE ARROWS GO DOWN, AS ONE TREE OUT OF THE PHONE'S BOTTOM (components/remotion/MobilePhoneStack.jsx `TreeArrow`): each leaves the middle of the phone's bottom edge
//     (`from`), and goes straight down to what is right under it, or down to the tree's bar (`bar`), along it, and down to its card's top (`land` px over it). They are not level
//     with the answers any more (an arrow out of an answer at the phone's side would have to go round the phone to a card under it: the user, 2026-11-20, of bent arrows, "this
//     is so hard to understand"): which answer raised which card is told by the time (the answer turns red, its arrow is drawn, its card pops) and by the order, left then right
//   - a person is OVER their card, the avatar and the name in one line at the card's left (the user, 2026-11-23: "when avatars are on the right of the mission ... put them on
//     top to use space"); the arrow comes into the card's top at its middle, clear of that line
//   - a phone BY ITSELF for a whole sentence (nothing under it) takes the stage's height (`solo`: 1.3 times, 521 x 1040); it gets there by a fade in place at the change of
//     sentence (it goes, then it comes: never two phones at once, never growing)
// Each film's own places are made here from what its plan says (`reactiveMobile`, `testingMobile`), so node can read them: nothing of a plan changes, only WHERE things are.
//
// THE ARROWS COME OUT OF THE ANSWERS, NOT OUT OF THE PHONE (the user, 2026-11-23, of these two vertical films, an hour after the lines above: "also make sure arrow coming
// out of the answer not the phone", "in mobile version", "applies to any video has arrow coming out of answers in desktop"; written, the numbers checked as data in node, NOT
// looked at or played). This REPLACES "the arrows go down, as one tree out of the phone's bottom" above (`from`, `TreeArrow`: kept, no film's any more):
//   - an arrow STARTS AT THE ANSWER THAT RAISED THE CARD, at that answer's own height, MEASURED on the picture each time it is drawn (the middle of the answer's box, kept
//     inside the page's window: an answer scrolled out of it keeps its arrow from the window's edge, as in the horizontal films). It leaves the phone through THE SIDE THE
//     ANSWER IS ON (`side`): the right for an answer in the right half (a Fail, a True); an answer as wide as the screen (one of a list) leaves through the LEFT, where its
//     mark is. It starts `out` px from the phone's body (5 px of metal edge, then 12, as the horizontal films' arrows do: the side buttons end 8.5 px out)
//   - it goes out to A LANE beside the phone (`lanes`: two a side, 40 and 66 px from the body; when two answers on one side have their arrows at once the HIGHER answer takes
//     the OUTER lane, so no line crosses another), runs DOWN it, and ends with its head on the card it raised: straight down when the card is under the lane, else along
//     the bar under the phone (`bar`, y 838) and down
//   - TWO CARDS FROM ONE ANSWER: one line out of the answer that splits at the bar: straight on down to the card under the lane, along the bar to the other
//   - so THE FIRST CARD RAISED IS AT THE ROW'S RIGHT PLACE, under the lane its arrow comes down (its line is the straight one), and the next at the LEFT place (`order`):
//     it was left then right. In Dynamic Testing no other order is free of crossings (`testingMobile`, `place`); Reactive Training's two cards per answer take the same
//     order, so that the two films are still one arrangement
// components/remotion/MobilePhoneStack.jsx `AnswerArrow` draws one (it measures, then draws: nothing is kept from one picture to the next); `answerPath` is its line.
// Pure: no React, no Remotion, no DOM (relative imports: it is also read by node).
import {MOBILE} from '../../lib/remotion/mobileCore.mjs';
import {CARD, DEVICE} from '../../lib/remotion/sectionCore.mjs';

const F = MOBILE.frame, MID = F.x + F.w / 2;
const OUT = 17, LANES = [40, 66]; // an arrow out of an answer: how far from the phone's body it starts, and its two lanes (px from the body)
export const PHONE_STACK = (() => {
  const k = 1, w = DEVICE.w * k, h = DEVICE.h * k, y = F.y + 8, bottom = y + h; // (its body ends at 814; its metal edge is 5 px outside it)
  const big = 1.3, rk = 1.1, rw = CARD.w * rk, rh = CARD.h * rk, gap = 60, left = MID - gap / 2 - rw, right = MID + gap / 2;
  return {
    mid: MID,                                                                   // the stage's middle, x 800: the phone's, the tree's trunk
    top: {k, x: MID - w / 2, y, w, h, bottom},                                  // the phone at the top: x 599.5 to 1000.5, y 14 to 814
    solo: {k: big, x: MID - (DEVICE.w * big) / 2, y: F.y + (F.h - DEVICE.h * big) / 2, w: DEVICE.w * big, h: DEVICE.h * big}, // the phone by itself: x 539.35 to 1060.65, y 36 to 1076
    from: bottom + 10,                                                          // 824: where the tree leaves the phone
    bar: bottom + 24,                                                           // 838: the tree's bar
    land: 12,                                                                   // an arrow's tip is this far over what it goes to (an outline round a card has 6 px of room)
    row: {k: rk, w: rw, h: rh, gap, x: [left, right], mid: [left + rw / 2, right + rw / 2]}, // the two places under the phone: x 402.6 and 830, their middles 586.3 and 1013.7
    arrow: 1.2,                                                                 // how many times bigger the arrows are drawn than the horizontal films' (3 px lines)
    dip: 0.32,                                                                  // a phone that goes and comes at another size: each half of that fade, s
    floor: F.y + F.h - 14,                                                      // 1092: nothing is under this
    // (THE ARROWS OUT OF THE ANSWERS, 2026-11-23: added, nothing above changed)
    side: {                                                                     // where an arrow leaves the phone at the top, and the lanes it can run down, inner then outer
      right: {x: MID + w / 2 + OUT, lanes: LANES.map(d => MID + w / 2 + d)},    // x 1017.5; lanes x 1040.5 and 1066.5 (both over the row's right place: x 830 to 1197.4)
      left: {x: MID - w / 2 - OUT, lanes: LANES.map(d => MID - w / 2 - d)},     // x 582.5; lanes x 559.5 and 533.5 (both over the row's left place: x 402.6 to 770)
    },
    order: [1, 0],                                                              // the row's place of the 1st and of the 2nd card an answer raises: the right one first
  };
})();
// The line of an arrow out of an answer (the film's px): from the phone's side at the answer's height `y`, out to its lane, down; then straight on to `to` [x, y] when that
// is under the lane, else along the bar and down to it. Its head points down at `to` (MobilePhoneStack.jsx `AnswerArrow`)
export function answerPath(y, {side = 'right', lane, to, bar = PHONE_STACK.bar}) {
  const r = n => Math.round(n * 100) / 100, [ex, ey] = to;
  return `M${r(PHONE_STACK.side[side].x)} ${r(y)}H${r(lane)}${Math.abs(ex - lane) < 1 ? '' : `V${r(bar)}H${r(ex)}`}V${r(ey)}`;
}
// A face on a phone's island (the island's middle is `island` px under the phone's top, in the phone's own px), `s` px there: its top left corner on a phone at `at` {x, y, k}
export const onIsland = (at, island, s) => ({x: at.x + (DEVICE.w / 2) * at.k - s / 2, y: at.y + island * at.k - s / 2, s});

// ---- REACTIVE TRAINING. `pile`: how far each card of a pile is down and to the right of the one before (the plan's `TREE.pile`) ----
//   cards      the top of every card under the phone (y 924): the people's line is over it, the arrows' tips `land` px over it
//   trio       the first Fail's THREE cards, each complete, side by side across the stage (0.79 times the board's, 264 px wide: three do not fit any bigger, and the user asked
//              to SEE three missions, 2026-11-20: "show three missions per answer ... show a mission at a time"), a person over each; `x(i)`: their lefts. As the film goes on to
//              the second Fail they fold into a pile at the row's LEFT place (`pileX`: the top card's middle on that place's middle), their three avatars side by side over it
//              (`faces` px apart, the names gone: there is no room for three names over one card). `box`: what the three are outlined by (the people's line included)
//   small, face  a person over a card: the avatar's size and how far over the card's top its line starts (the trio's are smaller, as their cards are)
//   fire       the second Fail's ONE card, at the row's RIGHT place (`alone`: in the middle, when the three have gone: the layout 'narrator-alone')
//   inform     the survey's one card, right under its phone, as wide as the phone (1.2 times the board's, 401 px)
// TWO CARDS PER FAIL, SINCE 2026-11-23 (the user, two pins on the film: "show two missions per answer", "show two missions here too"; written, the numbers checked in node,
// NOT looked at or played): `trio` and `fire` are no longer the film's (kept: nothing above changed). Each Fail's two cards take THE ROW'S TWO PLACES, at the row's own size
// (1.1 times the board's, 367 x 142: bigger than the three were), a person over each (`face`); at the second Fail the first two fade where they stand and the second two
// take the same two places (no pile, nothing slides):
//   pair       a Fail's two cards: `x(i)`: the left of the i-th (the first at the row's RIGHT place, under the lane its arrow comes down: `PHONE_STACK.order`), `to(i)`: where
//              its arrow ends (the first: under the lane, straight down; the second: over its middle, along the bar), `box`: what the two and their people are outlined by
//   lane       the lane the audit's arrows run down: the inner one at the phone's right (a Fail is in the right half of its row)
//   arrow      the survey's: its answer is as wide as the screen, so it leaves through the left; `to`: the middle of its card's top, along the bar
export function reactiveMobile({pile = 10} = {}) {
  const S = PHONE_STACK, cards = S.top.bottom + 110;
  const k3 = 0.79, w3 = CARD.w * k3, h3 = CARD.h * k3, gap3 = 14, x3 = MID - (3 * w3 + 2 * gap3) / 2;
  const small = {s: 34, up: 50}, face = {s: 40, up: 56}, one = 1.2, oneW = CARD.w * one;
  const lane = S.side.right.lanes[0], tip = cards - S.land;
  return {cards, tip, small, face,
    trio: {k: k3, w: w3, h: h3, gap: gap3, x: i => x3 + i * (w3 + gap3), pile, pileX: S.row.mid[0] - w3 / 2, faces: 38, box: {x: x3, y: cards - small.up - 4, w: 3 * w3 + 2 * gap3, h: small.up + 4 + h3}},
    fire: {k: S.row.k, w: S.row.w, h: S.row.h, x: S.row.x[1], alone: MID - S.row.w / 2},
    inform: {k: one, w: oneW, h: CARD.h * one, x: MID - oneW / 2},
    lane,
    pair: {k: S.row.k, w: S.row.w, h: S.row.h, x: i => S.row.x[S.order[i]], to: i => (S.order[i] === 1 ? [lane, tip] : [S.row.mid[S.order[i]], tip]),
      box: {x: S.row.x[0], y: cards - face.up - 4, w: 2 * S.row.w + S.row.gap, h: face.up + 4 + S.row.h}},
    arrow: {side: 'left', lane: S.side.left.lanes[0], to: [MID, tip]}};
}

// ---- DYNAMIC TESTING. `people`: the plan's `PEOPLE` ([{id, lessons: [...]}]) ----
//   cards      the top of the two lessons' cards, at the row's two places (y 890: no people's line over them)
//   none       "No Training Needed": its middle, under the row, in the stage's middle (`size`: its letters); its arrow comes straight down between the two cards (`tip`)
//   people     the three people, ONE UNDER THE OTHER, each a line (the avatar, the name, the score; the count of lessons at the line's right end) OVER their lessons, the
//              product's cards one over the other as in the horizontal film, 1.6 times the board's (534 px wide; they were 0.9 times, at the right of the face with an arrow to
//              them: in the mobile film the person is over their deck, so there is no arrow). `at[id]`: {x (the line's and the deck's left), line (the line's top), mid (its
//              middle), deck (the deck's top), right (the counts' right edge: the widest deck's)}; `card[<card id>]`: {x, y}
// THE ARROWS OUT OF THE ANSWERS (2026-11-23, the top of this file; written, the numbers checked in node, NOT looked at or played):
//   links      one a link of the plan, by its `i` (question 1, question 2, question 3): {side, lane, to}
//                question 1's True is in the right half: the right side, the OUTER lane (it is the higher of the two answers on that side), straight down into the card under it
//                question 2's 120°F is as wide as the screen: the left side, straight down into the card under it
//                question 3's True is in the right half: the right side, the INNER lane, along the bar to the stage's middle and down between the two cards to the label
//   place      so each lesson's card is UNDER ITS OWN ARROW: the row's place of each (`lesson-1`, question 1's, at the RIGHT place; `lesson-2`, question 2's, at the LEFT).
//              They were left then right. With the lines out of the answers that order cannot be drawn without two lines crossing: three lines down the right side reach the
//              places under the phone from right to left in the order of their answers from the top, and question 2's, down the left side, would have to cross question 1's
//              under the phone. This is the one thing of the film, beside the arrows, that moved; to put the cards back: `place: {'lesson-1': 0, 'lesson-2': 1}` (the lines cross)
export function testingMobile(people = []) {
  const S = PHONE_STACK, cards = S.top.bottom + 76, size = 26, noneY = cards + S.row.h + 38;
  const R = S.side.right.lanes, L = S.side.left.lanes, tip = cards - S.land, noneTip = noneY - size / 2 - 14;
  const links = [{side: 'right', lane: R[1], to: [R[1], tip]}, {side: 'left', lane: L[0], to: [L[0], tip]}, {side: 'right', lane: R[0], to: [MID, noneTip]}];
  const place = {'lesson-1': 1, 'lesson-2': 0};
  const k = 1.6, w = CARD.w * k, h = CARD.h * k, step = {x: 28, y: 22}, line = 56, toDeck = 12, gap = 44;
  const decks = people.map(p => h + (p.lessons.length - 1) * step.y), total = decks.reduce((a, b) => a + b, 0) + people.length * (line + toDeck) + Math.max(0, people.length - 1) * gap;
  const widest = w + (Math.max(1, ...people.map(p => p.lessons.length)) - 1) * step.x, x = MID - widest / 2, at = {}, card = {};
  let y = F.y + (F.h - total) / 2;
  people.forEach((p, i) => {
    at[p.id] = {x, line: y, mid: y + line / 2, deck: y + line + toDeck, right: x + widest, bottom: y + line + toDeck + decks[i]};
    p.lessons.forEach((_, j) => { card[`${p.id}-lesson-${j + 1}`] = {x: x + j * step.x, y: y + line + toDeck + j * step.y}; });
    y += line + toDeck + decks[i] + gap;
  });
  return {cards, tip, none: {y: noneY, size, tip: noneTip}, links, place, people: {k, w, h, step, face: line, count: 26, at, card}};
}
