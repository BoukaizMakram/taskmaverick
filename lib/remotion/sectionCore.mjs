// What the cuts made of a board's SECTIONS, cards and panels share: Requesting Maintenance's first (the user's notes on its storyboard, 2026-11-16: no tablet, one ticket for the whole story,
// the request kept open while what it raises pops at its right, a camera pan), then the films told the same way (the user, the same day: "based on all videos like requesting maintenance,
// precision planing, increased effeciency, the style and everything should be done to requesting support till reports & AI"): Requesting Support, Tracking Expirations, Replenishing
// Inventory, Exception Management. The room, the sizes, the speeds, where things stand, a timer that ages, the tellers of a plan. Their pieces are drawn by
// components/remotion/SectionParts.jsx. Pure: no React, no Remotion. What EVERY cut shares is lib/remotion/cutCore.mjs.
//
// THE STYLE (every film made with this; lib/remotion/maintenanceCut.mjs is the model):
//   - NO TABLET: a board is shown as the section concerned, by itself (its column tab over its cards: `sectionLayout`)
//   - EXCEPT when the story needs what only the tablet has, its plus and the On-Demand list the plus opens (the user, 2026-11-19, of the plus that stood by itself beside the section, with a
//     picture of Requesting Maintenance's first scene: "now fix this plus button when we reach it show a tablet then open knowledge base, like take those missions with the open to the tablet
//     and then open the knowledge base"; what they call the knowledge base is the list the plus opens): there is NO plus beside a section. When the film reaches it THE TABLET COMES IN round
//     the section (the product's board in the flat black frame, whole, in the middle of the room: `TABLET`) while the section's tab and its cards glide and shrink into their own places in
//     the tablet's Open column (`tabletLayout`, `tabletLanding`); the tablet's own column then takes over, the cursor presses the tablet's OWN plus, the On-Demand list opens on the tablet
//     (the board dims behind it), the request is picked and pops in at the bottom of Open; the cursor opens it there and the tablet goes as its panel comes (no tablet again after that).
//     components/remotion/SectionParts.jsx `SectionTablet`
//   - a mission opened is its panel in the middle (a 9:16 phone's panel, `PANEL`); it STAYS OPEN while what it raises pops at its right with an arrow (`chainLayout`); the answer that raises a
//     ticket is the trigger, at the right, in the ticket's border color (components/sections/parts.jsx `item.trigger`, `item.flip`)
//   - going on to the next thing is a CAMERA move: everything goes to the left, what is left behind fades as it goes (`pan`)
//   - ONE item for the whole story: the same card goes from one scene to the next (its timer goes on), never a board full of others
//   - a claim and a close are one avatar's (the picture's own octagon): from its seat straight to the card's right edge at the middle of its height, with the card to the next section,
//     then to the name's place; the same to close (`boardLayout`, `rideAt`)
//   - the words slide (`story(words, {slide: true})`): a label of two or three words, a sentence of two short lines, never more; the action starts as the last word is written, the words go
//     `GONE` s after it has ended; what is only shown is outlined in yellow; what is done is done by the cursor, which leaves before the screen changes; one speed (`M`), a screen change `XF`
//   - timers run a second a second; one that ages on screen runs fast between its colors (`agingOf`) and its pill pops once at each
import {CUT_H, M, SLIDE, clamp, mix, prog} from './cutCore.mjs';
import {BOARD as TABLET_BOARD, FULL, TABLET as TABLET_PX, UNIT, boardPoint} from './efficiencyCut.mjs'; // (the tablet as the site draws it, and its board in board units: one place)

// THE PRODUCT'S PHONE (components/PhoneShell.jsx: its bezel, its side buttons, its island), in its own px: a film draws it at this size and scales it by the clock
// (components/remotion/SectionParts.jsx `Device`), so every phone of a film has the same proportions and the same edges (the user, 2026-11-19, Automated Coaching: "always keep phones
// same proportions with edges")
// IT IS A BIT WIDER FOR ITS HEIGHT THAN THE PRODUCT'S PREVIEW PHONE (401 x 838), with less round corners and no glass (the user, 2026-11-19, of a first try made to the iPhone 17's
// millimetres, with a picture of one in a hand: "remove that glass effect, and make it more the proportions I sent where it's a bit wider", "it's wider and less rounded"): the same
// width, a shorter body. `h` is the one number: the stylesheet takes it from the `Device` (`--rc-dev-h`), the mission's screens are sized from it (`LessonMission`).
// `bezel`: the black round the screen; `status`: the status bar's height
export const DEVICE = {w: 401, h: 800, bezel: 9, status: 54};
// A MISSION SHOWN IN THAT PHONE, BIG AT THE LEFT, THE WORDS AT ITS RIGHT (Reactive Training's audit and survey, Dynamic Testing's test: the user, 2026-11-19 and 2026-11-20, "change the
// phone same way in reactive training", "dynamic testing fix the mobile there too"). ONE size for these films:
//   BIG_PHONE  the phone as tall as the picture allows (31 px over it and under it): seen `k` times its own px, `w` wide, its top at `y`; `edge`: its metal edge, outside its body
//   IN_PHONE   a mission's panel (the sections', 360 px wide in its own px) INSIDE that phone's screen, under its status bar: as wide as the screen, as tall as what is left. What a
//              panel takes to stand there: {left, top, scale, height} (components/sections/trainingParts.jsx `Panel`; the panel goes in a `.rc-sp-inphone` box, the PhoneShell's `overlay`)
export const BIG_PHONE = (() => { const k = (CUT_H - 62) / DEVICE.h; return {k, w: DEVICE.w * k, y: Math.round((CUT_H - DEVICE.h * k) / 2), edge: 5 * k}; })();
export const IN_PHONE = (() => {
  const w = DEVICE.w - 2 * DEVICE.bezel, h = DEVICE.h - 2 * DEVICE.bezel, scale = w / 360, height = (h - DEVICE.status) / scale;
  return {left: (w - 360) / 2, top: DEVICE.status + (h - DEVICE.status - height) / 2, scale, height};
})();
export const PANEL = {left: 620, top: 85.5, scale: 1.15}; // the mission, a 9:16 phone's panel (360 x 573) centered at x 800, y 372: over the band's straight edge (y 744) with its shadow (lib/remotion/auditingCut.mjs has it from here)
// ---- the room over the words: 1600 wide, down to y 744 (the band's straight edge); its middle is where a panel stands ----
export const MID = {x: 800, y: 372};
export const CARD = {w: 334, h: 129, ticket: 232}; // a mission's card and an alert ticket's, in the board's own units
export const PW = 360 * PANEL.scale;               // a panel as it is seen (360 x 573 drawn `PANEL.scale` times bigger about its middle)
export const panelLeft = x => x + (PW - 360) / 2;  // the `left` to give a panel for it to be SEEN from `x`
export const panelRight = left => left - (PW - 360) / 2 + PW; // the right edge of a panel given that `left`

// ---- the speeds (Increased Efficiency's) ----
export const QUICK = 1.3, TR = M / QUICK, GONE = 0.3;
export const SHOW = 1.1, EACH = 0.45;
export const XF = 0.4;      // a change of screen: the new one comes in over the old one, which goes as it comes
export const POPS = 0.34;   // a card that pops in
export const SIT = M * 0.7; // an avatar between a card's edge and the name's place on it
export const READ = lines => 0.8 + lines.join('').replace(/\s+/g, '').length / 18;
export const popped = (t, at) => clamp((t - at) / POPS);
export const step = (t, at) => prog(t, at, M);

// ---- what the cursor presses and what is outlined: each layer says its name (`data-rc-layer`, SectionParts.jsx `Layer`); a card is named by its id, its parts <id>-exec, <id>-who,
// <id>-pill, <id>-title (components/sections/parts.jsx FlowPart) ----
export const tg = (layer, key) => `[data-rc-layer="${layer}"] [data-iq-target="${key}"]`;

// ---- the tellers of a plan, over a `story` of cutCore: `says` {id: [label, lines]} ----
export function tellers(st, says) {
  const say = (id, at, opts) => st.say(id, says[id][0], says[id][1], at, opts); // (`opts`: cutCore `say`'s, {beside: {x, y}}: the words beside tall art, not in the band)
  const next = c => st.next(c);                                       // the next sentence: once these words have gone, and the titles added after them have been said (cutCore `story`)
  const last = c => st.last(c);                                       // ... after the film's last sentence: with the added titles that follow no sentence
  // (`c.done`: when the sentence's action ends, `c.reads`: it has none; a narrator's film plays the action in the time his line takes: lib/remotion/cutCore.mjs `FIT`)
  const acted = (c, end) => { c.done = end; c.until = end + GONE; return c; };       // words with an action: they go `GONE` s after it has ended
  const shown = (c, at, n = 1) => { c.done = at + (n - 1) * EACH + 0.4; c.until = at + (n - 1) * EACH + SHOW + GONE; return c; }; // words that only show something (`n` things, one after the other): it is seen `SHOW` s
  const each = (c, at, targets, pad = 6) => { shown(c, at, targets.length); targets.forEach((sel, i) => st.mark(at + i * EACH, c.until, [sel], pad)); }; // ... each outlined in turn
  const read = c => { c.reads = true; c.until = c.written + READ(c.lines); return c; }; // words with nothing under them: read
  return {say, next, last, acted, shown, each, read};
}

// ---- a section of a board with no tablet: its tab, `slots` cards under it (room is kept for all of them), centered in the room. `plus`: the board's plus at the right of the tab; with the
// On-Demand list open at the right of the plus the group is centered again (`opened`): glide between `closed` and `opened` as the list opens and closes (no film uses `plus` since
// 2026-11-19: the plus and its list are the tablet's own, which comes in round the section: `tabletLayout` below; the section's left is `closed`) ----
export function sectionLayout({k = 1.25, slots = 3, plus = false, card = 'mission'} = {}) {
  const w = CARD.w * k, tab = 38 * k, gap = 16 * k, h = (card === 'ticket' ? CARD.ticket : CARD.h) * k, between = 15, P = 46, plusGap = 22, menu = {w: 383, h: 676, k: 0.88, gap: 14};
  const y = Math.round(MID.y - (tab + gap + slots * h + (slots - 1) * between) / 2), closedW = w + (plus ? plusGap + P : 0);
  return {k, w, tab, gap, card: h, between, plus: P, plusGap, menu, y, closed: Math.round(MID.x - closedW / 2), opened: Math.round(MID.x - (closedW + menu.gap + menu.w * menu.k) / 2),
    slotY: i => y + tab + gap + i * (h + between),
    plusAt: gx => ({x: gx + w + plusGap, y: y + (tab - P) / 2, size: P}),
    menuAt: gx => ({x: gx + w + plusGap + P + menu.gap, y, w: menu.w, h: menu.h, k: menu.k})};
}

// ---- a thing and what it raises at its right, an arrow between them, centered in the room: `leftW` how wide the left thing is seen (a panel: `PW`; a card: 334 x its scale), the right one a
// card (`right`: 'ticket' | 'mission') `k` times the board's. After the camera's pan (`pan` px to the left) that card is at `after` and what IT raises at `second`. `level`: the arrows' y ----
export function chainLayout({leftW = PW, k = 1.3, right = 'ticket', gap = 120, pad = 12} = {}) {
  const w = CARD.w * k, h = (right === 'ticket' ? CARD.ticket : CARD.h) * k, x0 = MID.x - (leftW + gap + w) / 2, after = MID.x - (2 * w + gap) / 2;
  return {k, w, h, gap, pad, leftW, left: x0, right: x0 + leftW + gap, y: MID.y - h / 2, after, second: after + w + gap, pan: x0 + leftW + gap - after, level: MID.y};
}

// ---- a board's three sections with no tablet: only their tabs, and the one card under the one it is in; an avatar's seat at the left of Open, level with the card's middle ----
export function boardLayout({k = 1.2, x0 = 160, pitch = 470, card = 'ticket'} = {}) {
  const tab = 38 * k, gap = 22, h = (card === 'ticket' ? CARD.ticket : CARD.h) * k, tabY = Math.round(MID.y - (tab + gap + h) / 2), cardY = tabY + tab + gap;
  return {k, x0, pitch, tabY, cardY, w: CARD.w * k, h, colX: i => x0 + i * pitch, seat: {x: x0 - 84 - 26, y: cardY + (h - 84) / 2, s: 84}};
}

// ---- a timer that ages on screen: from 00:00:00 as its card pops (`pop`), a second a second; from `tick` it runs `rate` s a second, orange at half an hour, red at an hour, until just
// past the hour (`aged`); then a second a second again. -> when it turns (`orange`, `red`), `seconds(t, stop)` (stopped at `stop`: the card closed), its `tone`, how far its pill has popped ----
export const AGING = {rate: 900, aged: 3600 + 8};
// `real`: the film's real seconds for a plan's (a narrator's film, cutCore `FIT`: `st.realAt`): where it runs a second a second it does so whatever the speed its scene is played at
export function agingOf({pop, tick, rate = AGING.rate, aged = AGING.aged, real = null}) {
  const t0 = tick - pop, orange = tick + (1800 - t0) / rate, red = tick + (3600 - t0) / rate, done = tick + (aged - t0) / rate;
  const since = (a, b) => (real ? real(a) - real(b) : a - b);
  const seconds = (t, stop = Infinity) => { const at = Math.min(t, stop); return at < pop ? 0 : at < tick ? since(at, pop) : at < done ? t0 + (at - tick) * rate : aged + since(at, done); };
  const UP = 0.3, GROW = 0.16;
  const pillPop = t => 1 + GROW * (prog(t, orange - UP / 2, UP) - prog(t, orange + 0.45, UP)) + GROW * (prog(t, red - UP / 2, UP) - prog(t, red + 0.45, UP));
  return {orange, red, done, seconds, pillPop, tone: s => (s >= 3600 ? 'red' : s >= 1800 ? 'orange' : 'green')};
}

// ---- the avatar that takes a card (SectionParts.jsx `Rider`): popped (0 to 1), from its seat to the card's edge (`go`), from the edge to the name's place on the card (`spot`), out of there
// to the edge again to close it (`out`), back to the name's place (`rest`). `b`: when each starts {in, go, settle, out, rest} ----
export const rideAt = (t, b) => ({pop: popped(t, b.in), go: prog(t, b.go, M), spot: prog(t, b.settle, SIT), out: b.out == null ? 0 : prog(t, b.out, SIT), rest: b.rest == null ? 0 : prog(t, b.rest, SIT), on: t >= b.in});

// ---- A TEAM AT THE LEFT OF A TABLET, each person taking the mission on their right (components/remotion/SectionParts.jsx `Crew`; the user, 2026-12-03). `CREW`: a face `s`
// board units big (the tablet 1000 wide), `gap` from the tablet's frame, in front of row `r` of its board (`row0` + `pitch` * r under the frame's top: measured on the product's
// board); the mobile film's stands on the left bezel (`inside` its size, `bezel` its left edge from the frame's box, whose black edge is seen 38 in: at 6 the faces were cut
// by the vertical picture's edge). A person takes `go` s to reach the mission's right edge. WHO CLAIMS A MISSION STAYS ON IT (the user, the same day: "when someone claims a
// mission he shouldn't appear back to the left until closed", "the same avatar in name placement should be the one going out of mission chip to move to the right to close
// it"): once the mission has landed he goes to the name's place on it (`sit` s, `sits` of the card's width big: Increased Efficiency's 38 board units) and sits there; to
// close it he comes out to its right edge again (`out` s), goes with it, and lets go as it lands (`back` s): he fades out there. HE IS NOT SHOWN GETTING BACK TO THE LEFT
// (the user, later the same day, with a picture of Workflow's request: "in this scene no need to show the avatar getting back to left side same for the As teams are
// guided ... scene"), unless the turn says `home` (he then fades in at his seat, as Increased Efficiency's team does).
// `rate`: how fast the board's timers run while a team works, so a mission is seen being done (the user: "show timers speeding up for better simulation of missions"; a
// minute a second: the one exception to the timers' real time, asked for) ----
export const CREW = {s: 84, gap: 16, row0: 220, pitch: 116, inside: 60, bezel: 25, go: 0.4, sit: 0.32, out: 0.32, back: 0.3, rate: 60, face: 0.2, hold: 0.08, sits: 38 / 334}; // (`face`, `hold`, of the card's width: how big the face is on the mission's edge and how far over the card it stands: less than Increased Efficiency's 0.14, so the mission's timer, which runs fast, is not covered)
// `turns` [{who, card, go (he sets off), back (a CLOSE only: he lets go), home (a close: he is then seen at his seat again), sit (a claim: he goes to the name's place; none: once the mission has landed)}] in time order: a
// turn with no `back` is a CLAIM, he stays on that mission; the next turn of the same person is its close, and starts from the name's place. `team` [{who, name, src, row}],
// `popAt` the first face pops (the others `each` s apart) -> `Crew`'s people at `t`
export function crewAt(t, team, turns, popAt, each = 0.08) {
  return team.map((p, i) => {
    const mine = turns.filter(x => x.who === p.who), n = mine.findLastIndex(x => t >= x.go), now = n < 0 ? null : mine[n], before = n > 0 ? mine[n - 1] : null;
    const sat = !!before && before.back == null, closes = !!now && now.back != null; // (he was sitting on the mission he claimed; this turn closes one)
    return {...p, pop: popped(t, popAt + i * each), ride: now ? {card: now.card, from: sat ? 'name' : 'seat', closes, home: !!now.home, go: prog(t, now.go, sat ? CREW.out : CREW.go),
      sit: closes ? 0 : prog(t, now.sit ?? now.go + CREW.go + M + 0.04, CREW.sit), back: closes ? clamp((t - now.back) / CREW.back) : 0} : null};
  });
}
// the board's clock: REAL seconds, but the stretch [from, to] counts `rate` times (real(a, b): the real seconds from b to a). -> seconds(t, since): the board's seconds from `since` to `t`
export const fastClock = (real, from, to, rate = CREW.rate) => (t, since) => {
  const plain = Math.max(0, real(t, since)), a = Math.max(since, from), b = Math.min(t, to);
  return plain + (b > a ? (rate - 1) * Math.max(0, real(b, a)) : 0);
};

// ---- an opened Media mission and its lessons AS THE PRODUCT SHOWS THEM (the user, 2026-11-18, with a picture of the mission's card branching down to its three lessons, "1/3 Audio",
// "2/3 Image", "3/3 Video": "for all media missions show the actual media UI not just a check mark, maybe show it on the right side, once u click on it then show next one as I sent it").
// The mission's panel glides to the left and STAYS OPEN; each lesson the cursor presses pops at its right as the product's own viewer (its header with the count, the kind and the two
// arrows; the text, the picture or the video; the play bar), one beside the other in the order they are pressed, a purple line branching out of the mission to each as it comes
// (components/remotion/SectionParts.jsx `MediaCard`, `Branch`). `MEDIA`: a viewer in its own px. `mediaLayout({n})`: the panel and `n` viewers centered in the room together:
//   shift       how far the panel goes to the left of the room's middle (a panel given `left: PANEL.left - shift` is seen from `x0`)
//   x(i), mid(i), y   the left and the middle of viewer `i`, the viewers' top; `w`, `h`: a viewer as it is seen (`k` times its own px)
//   from, trunk  where the branch leaves the panel (its right edge, at the trunk's height: over the viewers)
// A film can play them INSIDE the mission instead, each under its row (Automated Coaching's, from the user's comments on it, 2026-11-19: "expand and collapse video, same for audio and
// pop quiz to the right", asked: "Inside the phone"; lib/remotion/coachingCut.mjs): SectionParts.jsx `MediaInline`, unfolded by the mission (trainingParts.jsx MediaMission `open`,
// `bodies`), played by `mediaAt` from the cursor's press on its play ----
export const MEDIA = {w: 252, h: 318};
export function mediaLayout({n = 3, k = 1, gap = 30, lead = 84, drop = 46} = {}) {
  const w = MEDIA.w * k, h = MEDIA.h * k, x0 = Math.round(MID.x - (PW + lead + n * w + (n - 1) * gap) / 2), y = Math.round(MID.y - h / 2 + drop / 2), first = x0 + PW + lead;
  return {n, k, w, h, gap, lead, drop, x0, y, trunk: y - drop, shift: Math.round(MID.x - PW / 2) - x0, from: [x0 + PW + 10, y - drop], x: i => first + i * (w + gap), mid: i => first + i * (w + gap) + w / 2};
}
// A lesson played by the clock: pressed at `at`, its viewer pops (`pop`) and its branch is drawn (`line`); it plays from `at + POPS`: its bar runs through its `length` s in `run` s (a
// time-lapse of the playback: `played` s, the time left counting down with it), a video's picture going on in real time meanwhile (`clip` s into the file); then it is `done`
export const MEDIA_RUN = 2.4;
// (`real`: the film's real seconds for a plan's, cutCore `FIT`: the clip's own second goes on a second a second while it plays, whatever the speed of its scene)
export const mediaAt = (t, at, {length = 30, run = MEDIA_RUN, real = null} = {}) => {
  const p = clamp((t - at - POPS) / run), from = at + POPS, clip = real ? clamp(real(t) - real(from), 0, real(from + run) - real(from)) : clamp(t - from, 0, run);
  return {pop: popped(t, at), line: prog(t, at, POPS + 0.2), p, played: p * length, clip, playing: p > 0 && p < 1, done: p >= 1, end: at + POPS + run};
};

// ---- THE TABLET, when the story needs what only it has: its plus and the On-Demand list (the user, 2026-11-19: "fix this plus button when we reach it show a tablet then open knowledge
// base, like take those missions with the open to the tablet and then open the knowledge base"; the STYLE at the top says when). `TABLET`: the tablet, whole, in the middle of the room
// ({x, y, w}: components/remotion/MotionBoard.jsx MotionTablet's `tab`). `tabletLayout({tab, col})`: where a section's tab and its cards are ON the tablet, in stage px (the board's own
// geometry: lib/remotion/efficiencyCut.mjs `TABLET`, `UNIT`, `BOARD`, `boardPoint`):
//   k           how big a board unit is drawn there: the scale to give a tab (334 units wide) or a card for it to be the tablet's own size
//   at          the column's tab {x, y};  slot(i)  the column's card `i` {x, y}
export const TABLET = FULL;
export function tabletLayout({tab = TABLET, col = 0} = {}) {
  const bx = TABLET_BOARD.col(col);
  return {tab, col, k: UNIT * tab.w / TABLET_PX.w, at: boardPoint(tab, bx, TABLET_BOARD.tabTop), slot: i => boardPoint(tab, bx, TABLET_BOARD.slot(i))};
}
// A free section on its way onto the tablet: it starts at `at` and takes one move (`M`); then the tablet's own column takes over (`XF`). `free`: where the section stands by itself
// ({x, y, k, slotY(i)}: a `sectionLayout`'s, with its left). -> `land` (0 to 1, Easy Ease), the section's tab and its card `i` on their way ({x, y, k}), and the opacities:
//   tablet   the tablet coming in as they go;  pieces  the free tab and cards (they go once they have landed);  column  the tablet's own Open column (seen once they have)
export const tabletBeats = at => ({tablet: at, landed: at + M, ready: at + M + XF});
export const TABLET_SET = 0.3; // the cursor sets off for the tablet's plus this long after the tablet starts to come: it presses it just as the tablet's own column has taken over
export function tabletLanding(t, at, free, L = tabletLayout()) {
  const land = prog(t, at, M), to = (a, b) => mix(a, b, land), took = prog(t, at + M, XF);
  return {land, tablet: prog(t, at, M), pieces: 1 - took, column: took,
    tab: {x: to(free.x, L.at.x), y: to(free.y, L.at.y), k: to(free.k, L.k)},
    slot: i => ({x: to(free.x, L.slot(i).x), y: to(free.slotY(i), L.slot(i).y), k: to(free.k, L.k)})};
}
// What the cursor presses on the tablet (its layer's name, `data-rc-layer`): its own plus, a card of its board, anything in it
export const on = (layer, sel) => `[data-rc-layer="${layer}"] ${sel}`;
export const tabletPlus = layer => on(layer, '.tbl-header [aria-label="Add"]');
export const tabletCard = (layer, id) => on(layer, `.mi-card-button[data-mission-id="${id}"]`);
