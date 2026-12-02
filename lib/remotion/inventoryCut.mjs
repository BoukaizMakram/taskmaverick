// Replenishing Inventory, the Remotion cut (the user, 2026-11-16: "based on all videos like requesting maintenance, precision planing, increased effeciency, the style and everything should
// be done to requesting support till reports & AI ... make it with remotion"; written, NOT played or rendered). It is the look `remotion` of lib/storyboardVariations.mjs on the board
// replenishing-inventory-v2: on the All videos page that board then plays THIS film in Remotion's Player (components/StoryboardRemotionCut.jsx), and the Remotion project
// D:\Documents\Saas\videos renders it to an MP4 (composition RI-Cut). The art is components/remotion/InventoryCut.jsx: the product's own pieces (a board's column tab, the missions' cards,
// the inventory check's panel, the replenishment's panel, the escalation alert's card, the Business Proofs on a tablet, the web report's gallery), set by THIS file as a function of the
// time, so a frame is the same in the Player and in a render.
//
// Told as Requesting Maintenance's is (lib/remotion/maintenanceCut.mjs is the model; what these films share, the style, the sizes, the speeds, the layouts, the tellers:
// lib/remotion/sectionCore.mjs; their pieces: components/remotion/SectionParts.jsx). The words slide, never more than two lines (a label, a sentence of two short lines: `SAYS`, not
// the narration's, which the board's slides still say: lib/sections/replenishing-inventory.mjs); the title is two lines (the narration's has three).
//   1 · posted: NO TABLET: the Stockroom's Open section by itself (its tab, Restock Napkins); the Inventory Check is posted by itself (no cursor): it pops in at the bottom of Open, outlined
//   2 · data: the cursor opens the check: it opens INSIDE ANNA F'S PHONE, in the middle (the phone pops, the mission opens in it from its card); the cursor swipes its page up from
//       the screen's center, to the counts, then presses each one, which comes (Item-A 15, Item-B 22, Item-C 5); Item-C is below par: flagged, and it is the TRIGGER (in the
//       ticket's pink), outlined
//   3 · order: the phone STAYS OPEN and glides to the left; the mission it raises, Replenish Item-C, pops at its right LEVEL WITH THE COUNT THAT RAISED IT, a straight arrow out of
//       the phone's edge to it, outlined (`CHAIN`)
//   4 · delays: the phone still open at its left, the Replenish card turns orange, then red (its timer goes up fast, its pill pops at each color); then the camera pans to the right
//       (`PAN`): the phone goes off to the left, fading, the card takes the left place (and the middle of the room's height) and the escalation alert pops at its right, outlined
//   5 · evidence: the escalation alert goes, the card comes to the middle; the cursor opens it: it opens INSIDE BEN R'S PHONE (its timer goes on, red); the cursor swipes its page up
//       to the count, presses it (30 comes), then Add photo: the photo of the shelf comes, under the count
//   6 · tablet: "from a mobile device": the device is the point, so this ONE scene has the flat black tablet, Business Proofs over its board, scrolled by the clock
//   7 · web: the web report, edge to edge: the cursor ticks Gallery View, every proof opens as a picture, the page scrolls
//   8 · the closing title (the picture goes with the words before it).
// ONE thread: Item-C, from the count below par to the photo of the full shelf. Pure: no React, no Remotion.
//
// THE TRAINING FILMS' RULES, APPLIED HERE (the user, 2026-11-23: "u see any new rules in training, like how the new phone is looking highlighting, take it all and apply it to
// operations ... do it for all operation videos"; written, NOT run, looked at or played). No word changed:
//   - THE TITLE is there from the first frame, its words underlined in yellow as the narrator reads it (`TITLE_WORDS.mark`, `st.title.still`)
//   - THE FILM ENDS ON A CLOSING TITLE, the narration's own conclusion, typed in the middle, never fading (`CLOSING_WORDS`; the sentence `conclusion`, `closing`, `stays`)
//   - A MISSION THAT IS OPENED IS INSIDE THE PRODUCT'S PHONE (components/remotion/SectionParts.jsx `Device` round a PhoneShell, the section's panel its `overlay` in a
//     `.rc-sp-inphone` box, as wide as the phone's screen: sectionCore `IN_PHONE`), the phone as tall as the room over the band allows (`PHONE`: 0.86 of its px, 28 px over and under
//     it, as Automated Certification's), where the bare 9:16 panel stood, the words still in the band; whose phone it is: a face on its island (Anna F's for the check, Ben R's for
//     the replenishment). They were bare panels
//   - THE CURSOR SWIPES UP FROM THE CENTER OF THE SCREEN where a mission's page goes up (once in each phone: to the counts; to the count and the photo under it); the page went down
//     by itself as each count was pressed. A click after a swipe sets off once the swipe is done
//   - AN ARROW OUT OF AN ANSWER IS STRAIGHT: the Replenish card stands level with the count that raised it (measured by the picture: `LEVEL` before that, `cardTop`), and comes to
//     the middle of the room's height with the camera's pan
import {CUT_FPS, CUT_H, CUT_W, M, POP, clamp, clock, cursorPlan, cutMaker, mix, prog, story, voiceOf} from './cutCore.mjs';
import {CARD, DEVICE, IN_PHONE, MID, PANEL, TR, XF, agingOf, chainLayout, popped, sectionLayout, step, tellers, tg} from './sectionCore.mjs';
import {BOARD, RANGE, TABLET} from './auditingCut.mjs';

export {CUT_FPS, CUT_H, CUT_W, PANEL, IN_PHONE, BOARD, RANGE, TABLET};
export const INVENTORY_CUT_ID = 'RI-Cut'; // (its id in the Remotion project, and where its retyped words are kept: edits.cuts['RI-Cut'])
// (the title is there from the first frame, its words underlined in yellow as the narrator reads it: the Training films' title, the user, 2026-11-23; its words are as they were)
export const TITLE_WORDS = {lines: ['Inventory Audits Automatically', 'Trigger Replenishment'], mark: {all: true, kind: 'underline'}};

// ---- the words: {id: [label, lines]} (retyped: edits.cuts['RI-Cut'], lib/remotion/cutWords.mjs). The label two or three words, the sentence two short lines, never more ----
const SAYS = {
  posted: ['Scheduled audits', ['Inventory Audits Are', 'Automatically Posted']],
  data: ['Collected data', ['Data Is Collected', 'On Available Items']],
  order: ['Automatic orders', ['Counts Below Par', 'Trigger Orders']],
  delays: ['Escalation', ['Ordering Delays Trigger', 'Escalation Alerts']],
  evidence: ['Visual evidence', ['Photos Prove', 'The Replenishment']],
  tablet: ['On any device', ['Inspect Visually From', 'A Mobile Device']],
  web: ['Or the web', ['Or Inspect', 'From The Web']],
  conclusion: ['Stocked displays', ['Timely Replenishment', 'Prevents Losses']],
};
// the closing title, typed like the opening one (the narration's own conclusion: lib/sections/replenishing-inventory.mjs); its id is the old closing sentence's, `conclusion`
// (retyped under it, its narrator's line under 'conclusion:voice')
export const CLOSING_WORDS = ['Timely Replenishments Prevent Losses', 'Due To Poorly-Stocked Displays'];
const SEEN = 1.1;                 // how long the count below par is outlined once it is in
const PHONE_IN = 0.45;            // a phone that pops in
const UNFOLD = 0.15;              // the mission opens in its phone this long after the phone starts to pop
const SWIPE = 0.45;               // the cursor sets off for the phone's screen this long after pressing the card it opens (the mission is open when it gets there)
const TOUR = 2.4, WEB_TOUR = 1.6; // the proofs scrolled on the tablet, the gallery scrolled on the web

// ---- the art's own words (the section's: components/sections/InventoryStage.jsx) ----
export const NAPKINS = {id: 'napkins', kind: 'Task', title: 'Restock Napkins', age: 920};                // the Stockroom's open mission: it has waited this long
export const CHECK = {id: 'check', kind: 'Checklist', points: 25, title: 'Inventory Check', time: '07:00 AM'};
export const REPLENISH = {id: 'replenish', kind: 'Task', points: 10, title: 'Replenish Item-C', time: '07:06 AM'};
const ESCALATION = {kind: 'Ticket', title: 'Escalation Alert', response: 'Item-C has not been ordered in time.', location: 'Stockroom - Purchasing', date: '09-23-26', time: '08:06 AM'};

// ---- where things stand (stage px; lib/remotion/sectionCore.mjs) ----
// 1 · the Open section of the Stockroom's board, with no tablet: its tab, Restock Napkins, room for the check under it
export const OPEN = sectionLayout({slots: 2});
// 2 to 5 · THE PHONE a mission is opened in: the product's own (SectionParts `Device`), `k` times its px: as tall as the room over the band allows (28 px over and under it), in the
// middle of the room, where the bare panel stood; `edge`: its metal edge, outside its body. A face on its island says whose it is (`FACE`: the island's middle, down from the
// phone's top, in the phone's own px; the face's size for a phone seen at its own size: Automated Certification's)
const PK = (BOARD.h - 56) / DEVICE.h;
export const PHONE = {k: PK, w: DEVICE.w * PK, h: DEVICE.h * PK, x: Math.round(MID.x - (DEVICE.w * PK) / 2), y: 28, edge: 5 * PK};
export const FACE = {island: DEVICE.bezel + 12 + 17.5, size: 86};
export const PEOPLE = {check: {name: 'Anna F', src: '/avatars/02.png'}, replenish: {name: 'Ben R', src: '/avatars/03.png'}}; // (who each mission is: components/sections/InventoryStage.jsx)
// 3, 4 · the chain: the check's phone, an arrow, the Replenish mission's card; after the pan the card, an arrow, the escalation alert (a ticket: taller, its middle level with the card's)
export const CHAIN = chainLayout({leftW: PHONE.w, right: 'mission'});
export const PAN = CHAIN.pan; // the camera's pan to the right: everything goes this far to the left
const ALERT_Y = MID.y - (CARD.ticket * CHAIN.k) / 2, ALONE_X = MID.x - CHAIN.w / 2; // (5 · the card by itself, in the middle: its phone pops there)
// THE CARD IS LEVEL WITH THE COUNT THAT RAISED IT (an arrow out of an answer is a straight line): `level` is the middle of Item-C's count in the phone, in stage px, MEASURED by
// the picture (components/remotion/InventoryCut.jsx; `LEVEL`: about where it is, before the first measure: the page swiped up to its counts); the card is never over the room's top
// nor in the band. `lift` 0 to 1: the camera's pan, which brings the card to the middle of the room's height (`CHAIN.y`), level with the escalation alert
export const LEVEL = 560;
const ROOM = {top: 20, bottom: BOARD.h - 20};
export const cardTop = (level = LEVEL, lift = 0) => mix(clamp(level - CHAIN.h / 2, ROOM.top, ROOM.bottom - CHAIN.h), CHAIN.y, lift);

// ---- what the cursor presses and what is outlined ----
const P = {
  check: tg('open', 'check'),
  fieldA: tg('check', 'field-item-A'), fieldB: tg('check', 'field-item-B'), fieldC: tg('check', 'field-item-C'), itemC: tg('check', 'cp-item-C'), window: '[data-rc-layer="check"] .iq2-m-window',
  // a mission's screen in its phone (it does not move: its page does): what the cursor swipes, from its center
  checkScreen: '[data-rc-layer="check"] .rc-sp-inphone', replenishScreen: '[data-rc-layer="replenish"] .rc-sp-inphone',
  replenish: tg('cards', 'replenish'), escalation: tg('cards', 'escalation'),
  count: tg('replenish', 'field-count'), addPhoto: tg('replenish', 'add-photo-shelf'),
  gallery: tg('web', 'gallery-view'),
};

// ---- the cut, made from its words ----
// words: {key: text}: a sentence's id, '<id>:kicker' or 'title' -> its lines ('\n'). -> the cut: its beats (`B`), its words (`captions`, `title`), its length (`seconds`, `frames`) and what
// follows the time: `stateAt` (every piece of the picture, where it is and what it shows), `marksAt`, `cursorAt`, `artAt`.
// What the NARRATOR says, line by line (the layout `NARRATOR`, the look `remotion-narrator`; the user, 2026-11-16: "for all videos add a narrator style voice over variation ... the same
// video just with a narrator behind it instead of reading what's on screen", as Increased Efficiency's Variation 10): the screen shows the same words, the voice talks to the viewer about
// what is shown, in the second person. A sentence stays as long as the narrator talks (the voice sets the pace: lib/remotion/cutCore.mjs `story`). Change a line here, or retype it on the
// Titles panel ('<id>:voice'), then make the voice again (`npm run gen:voice -- --layout narrator`). Written, NOT played.
// (THE WORDS THAT ARE THERE, WITH FILLERS ONLY: the user, 2026-11-23, "apply it to operations, with new voiceover without changing the words there maybe adding fillers": each
// line is its scene's own words in the website's narration (where the film added a scene: its on-screen sentence), made a spoken sentence with small words ("Managers can",
// "They can", "And", "Or"), as the user retyped Live Monitoring's; the title is read as written. It was a casual second-person script of mine.)
export const NARRATION = {
  title: "Inventory audits automatically trigger follow-up actions for replenishment",
  posted: "Inventory audits can be automatically posted",
  data: "Data is then collected, item by item, on all of the available items",
  order: "When counts are below par, orders are automatically triggered",
  delays: "Delays in ordering trigger escalation alerts",
  evidence: "Visual evidence is collected, to prove the replenishment",
  tablet: "Managers can remotely perform visual inspections from a mobile device",
  web: "Or they can do so from the web",
  conclusion: "Timely replenishments prevent losses due to poorly-stocked displays.",
};
// `layout`: none, or `NARRATOR` (lib/remotion/cutCore.mjs): the same film with the narrator's voice
function build(words, {layout = null} = {}) {
  const st = story(words, {title: TITLE_WORDS, slide: true, ...voiceOf(INVENTORY_CUT_ID, layout, NARRATION)}), {B, captions, mark} = st;
  const {hand, click, swipe, leave, finish: handDone} = cursorPlan();
  const {say, next, last, acted, shown, read} = tellers(st, SAYS);
  // the title is there from the first frame, its words underlined in yellow as the narrator reads it (Automated Coaching's title)
  st.title.still = true;
  B.mark = 0.9;

  // 1 · the Open section comes in as the title goes; the Inventory Check is posted by itself: it pops in at the bottom of Open, outlined
  B.board = B.titleOut + 0.15;
  const posted = say('posted', B.board + TR * 0.55);
  B.posted = Math.max(posted.written, B.board + TR);
  shown(posted, B.posted + M);
  mark(B.posted + M, posted.until, [P.check], 6);
  // 2 · the cursor opens the check: Anna F's phone pops in the middle and the mission opens in it; THE CURSOR SWIPES ITS PAGE UP FROM THE CENTER OF THE SCREEN (the user, 2026-11-20:
  // "always swipe up from center on all of the videos"; the window went down by itself as each count was pressed): its three counts come up under its card; the cursor presses each
  // one, which comes (the first once the swipe is done); Item-C is below par: the trigger, outlined
  const data = say('data', next(posted));
  B.openCheck = click(data.written, P.check);
  leave();
  B.toCounts = swipe(B.openCheck + SWIPE, M, P.checkScreen);
  B.countA = click(B.toCounts + M + 0.05, P.fieldA);
  B.countB = click(B.countA + 0.35, P.fieldB);
  B.countC = click(B.countB + 0.35, P.fieldC);
  leave();
  B.below = B.countC + 0.4;
  mark(B.below, B.below + SEEN, [P.itemC], 5, P.window);
  acted(data, B.below + SEEN);
  // 3 · the count below par raises an order: the phone stays open as it is and goes to the left; Replenish Item-C pops at its right, level with that count, a straight arrow out of
  // the phone's edge to it, outlined
  const order = say('order', next(data));
  B.aside = order.at;
  B.pop = Math.max(order.written, B.aside + M);
  shown(order, B.pop + M);
  mark(B.pop + M, order.until, [P.replenish], 6);
  // 4 · nobody orders: the check still open at its left, the card turns orange, then red (its timer goes up fast, its pill pops at each color); then the camera pans to the right, the check
  // goes off to the left, fading, and the escalation alert pops at the right of the card, outlined
  const delays = say('delays', next(order));
  B.tick = delays.written;
  const age = agingOf({real: st.realAt, pop: B.pop, tick: B.tick});
  B.orange = age.orange;
  B.red = age.red;
  B.aged = age.done; // (from there it runs a second a second again)
  B.pan = B.red + 1;
  B.esc = B.pan + M * 0.55;
  shown(delays, B.esc + M);
  mark(B.esc + M, delays.until, [P.escalation], 6);
  // 5 · the replenishment and its proof: the escalation alert goes, the card comes to the middle; the cursor opens it: Ben R's phone pops there and the mission opens in it; the
  // cursor swipes its page up from the center of the screen, to the count (the photo's checkpoint is then under it, whole); it presses the count (30), then Add photo (the photo of
  // the shelf comes)
  const evidence = say('evidence', next(delays));
  B.alone = evidence.at;
  B.openRep = click(Math.max(evidence.written, B.alone + M), P.replenish);
  leave();
  B.toCount = swipe(B.openRep + SWIPE, M, P.replenishScreen);
  B.count = click(B.toCount + M + 0.05, P.count);
  B.photo = click(B.count + 0.6, P.addPhoto);
  leave();
  acted(evidence, B.photo + M + 1);
  // 6 · from a mobile device: the tablet, Business Proofs over its board, scrolled through
  const tablet = say('tablet', next(evidence));
  B.tabletView = tablet.at;
  B.tour = tablet.written;
  acted(tablet, B.tour + TOUR + 0.2);
  // 7 · or from the web: the web report edge to edge; the cursor ticks Gallery View, every proof opens as a picture, the page scrolls
  const web = say('web', next(tablet));
  B.webView = web.at;
  B.gallery = click(Math.max(web.written, B.webView + XF), P.gallery);
  leave();
  B.rows = B.gallery + 0.25;
  B.webTour = B.rows + M + 0.3;
  acted(web, B.webTour + WEB_TOUR);
  // 8 · THE CLOSING TITLE: the picture goes with the words before it, and the title is typed in the middle as the opening one is (`closing`); the film ends on it (`stays`)
  B.artOut = st.until(web);
  const conclusion = st.say('conclusion', '', CLOSING_WORDS, next(web) + 0.25);
  conclusion.closing = true;
  conclusion.stays = true;
  read(conclusion);
  B.end = last(conclusion);
  B.total = B.end - 0.15; // (the film's last frame is before these words would have gone)

  const told = st.finish();
  told.artAt = t => ({op: prog(t, B.board, TR) * (1 - prog(t, B.artOut, TR)), x: 0, y: 0});
  { const shade = told.shadeAt; told.shadeAt = t => shade(t) * (1 - prog(t, B.artOut, TR)); } // (no band's color under the closing title)
  const cursorAt = handDone();

  // ---- what the picture shows at `t` ----
  const after = (t, at) => Math.min(1, Math.max(0, (popped(t, at) - 0.4) / 0.6)); // (an arrow comes after the card it goes to)
  // a phone at `t`: it pops in from `at` (from a little smaller, about its middle), its left at `x`; where its face is, on its island; how far the mission has opened in it
  const phoneAt = (t, at, x, who) => {
    const pin = clamp((t - at) / PHONE_IN), g = mix(0.9, 1, POP(pin)), k = PHONE.k * g, px = x + (PHONE.w * (1 - g)) / 2, py = PHONE.y + (PHONE.h * (1 - g)) / 2, fs = FACE.size * k;
    return {pop: clamp(pin / 0.6), x: px, y: py, k, expand: prog(t, at + UNFOLD, M), face: {...PEOPLE[who], x: px + (DEVICE.w * k - fs) / 2, y: py + FACE.island * k - fs / 2, s: fs}};
  };
  const chip = (m, i, pill, pop = 1) => ({id: m.id, x: OPEN.closed, y: OPEN.slotY(i), k: OPEN.k, pop,
    mission: {kind: m.kind, title: m.title, points: m.points ?? null, date: '09-23-26', time: m.time ?? '06:45 AM', tone: 'green', who: null, exec: null, pill}});
  function stateAt(t) {
    const ran = Math.max(0, told.since(t, B.board)), isPosted = t >= B.posted;
    // 1 · the Open section: Restock Napkins (its timer runs), then the Inventory Check under it (the new one comes at the bottom; its timer starts at 00:00:00)
    const open = {op: 1 - prog(t, B.openCheck, XF), x: OPEN.closed, y: OPEN.y, k: OPEN.k, count: 1 + (isPosted ? 1 : 0),
      chips: [chip(NAPKINS, 0, clock(NAPKINS.age + ran)), ...(isPosted ? [chip(CHECK, 1, clock(told.since(t, B.posted)), popped(t, B.posted))] : [])]};
    // 2 to 4 · the check, in Anna F's phone: in the middle, then at the left of the mission it raises (still open, as it was), then off to the left, fading, as the camera pans to
    // the right. Its page goes up to its counts as the cursor swipes (`checklist`: the counts' title, under the mission's own card), and its counts come one after the other
    const aside = step(t, B.aside), pan = step(t, B.pan), left = mix(PHONE.x, CHAIN.left, aside) - PAN * pan, ph = phoneAt(t, B.openCheck, left, 'check');
    const check = {...ph, op: ph.pop * (1 - pan), timer: clock(told.since(t, B.posted)),
      counts: t >= B.countC ? 3 : t >= B.countB ? 2 : t >= B.countA ? 1 : 0,
      scrollMix: {from: 'top', to: 'checklist', p: prog(t, B.toCounts, M)}};
    // 3 to 5 · the Replenish mission's card: at the right of the phone, level with the count that raised it (`lift` 0: the picture measures that count and puts the card there,
    // `cardTop`); then at the left of the escalation alert, in the middle of the room's height (`lift` 1, with the camera's pan); then by itself in the middle, where its phone pops
    const seconds = age.seconds(t), alone = step(t, B.alone), rx = mix(CHAIN.right - PAN * pan, ALONE_X, alone), tone = age.tone(seconds);
    const replenish = {id: REPLENISH.id, x: rx, y: cardTop(LEVEL, pan), k: CHAIN.k, pop: popped(t, B.pop), pillPop: age.pillPop(t), moving: (alone > 0 && alone < 1) || (pan > 0 && pan < 1),
      mission: {kind: REPLENISH.kind, points: REPLENISH.points, title: REPLENISH.title, date: '09-23-26', time: REPLENISH.time, pill: clock(seconds), tone, who: null, exec: null}};
    const gone = 1 - prog(t, B.alone, XF); // (the escalation alert and its arrow go as the card comes to the middle)
    const escalation = t >= B.esc && gone > 0.001 ? {id: 'escalation', x: CHAIN.second, y: ALERT_Y, k: CHAIN.k, pop: popped(t, B.esc), op: gone,
      mission: {...ESCALATION, pill: clock(told.since(t, B.esc)), tone: 'green', who: null, exec: null}} : null;
    // (the arrows are level, at the middle of the card's height: the picture puts them there, with the card. The first one starts at the phone's metal edge and goes as the pan starts)
    const arrows = [
      {id: 'raised', from: [left + PHONE.w + PHONE.edge + CHAIN.pad, MID.y], to: [rx - CHAIN.pad, MID.y], op: after(t, B.pop) * (1 - prog(t, B.pan, 0.25))},
      {id: 'escalated', from: [rx + CHAIN.w + CHAIN.pad, MID.y], to: [CHAIN.second - CHAIN.pad, MID.y], op: after(t, B.esc) * gone},
    ].filter(a => a.op > 0.001);
    // 5 · the replenishment, in Ben R's phone: it pops in the middle over the card (which goes as it comes); its page goes up to the count as the cursor swipes (the photo's
    // checkpoint is then under it, whole); the count, then the photo of the shelf; it goes as the tablet comes
    const panel = prog(t, B.openRep, XF), rp = phoneAt(t, B.openRep, PHONE.x, 'replenish');
    const replenishment = {...rp, op: rp.pop * (1 - prog(t, B.tabletView, XF)), count: t >= B.count ? 30 : null, photo: t >= B.photo ? 'done' : 'none',
      scrollMix: {from: 'top', to: 'cp-count', p: prog(t, B.toCount, M)}, timer: clock(seconds), tone};
    return {
      open, check,
      cards: {op: t >= B.pop ? 1 - panel : 0, lift: pan, replenish, escalation, arrows},
      replenish: replenishment,
      // 6 · the tablet: how far the proofs are scrolled; the seconds its board has run
      tablet: {op: prog(t, B.tabletView, XF) * (1 - prog(t, B.webView, XF)), scroll: prog(t, B.tour, TOUR), elapsed: Math.floor(ran)},
      // 7, 8 · the web report: Gallery View ticked, how far the pictures' rows are open, how far the page is scrolled
      web: {op: prog(t, B.webView, XF), gallery: t >= B.gallery, rows: prog(t, B.rows, M), scroll: prog(t, B.webTour, WEB_TOUR)},
    };
  }

  return {
    words, layout, fps: CUT_FPS, B, captions, scenes: [], marks: st.marks, hand, title: st.title, ui: st.ui, seconds: told.realAt(B.total), frames: Math.ceil(told.realAt(B.total) * CUT_FPS),
    ...told, cursorAt, stateAt,
  };
}

// The cut made from these words (the same object for the same words: a few are kept)
export const makeInventoryCut = cutMaker(build);
