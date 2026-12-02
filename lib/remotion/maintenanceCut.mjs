// Requesting Maintenance, the Remotion cut (the user, 2026-11-12, after Dynamic Auditing's and Precision Planning's: "do next request maintenance"; written, NOT played or rendered). It is the look
// `remotion` of lib/storyboardVariations.mjs on the board requesting-maintenance-v2: on the All videos page that board then plays THIS film in Remotion's Player
// (components/StoryboardRemotionCut.jsx), and the Remotion project D:\Documents\Saas\videos renders it to an MP4 (composition RM-Cut). The art is components/remotion/MaintenanceCut.jsx: the
// product's own pieces (a board's column tab, the missions' cards, the On-Demand list, a request's panel, the alert ticket's card, a ticket's panel), set by THIS file as a function of the
// time, so a frame is the same in the Player and in a render.
//
// IT IS THE MODEL of the films made of sections, cards and panels: what they share (the style, the sizes, the speeds, the layouts, the tellers) is lib/remotion/sectionCore.mjs, and their
// pieces components/remotion/SectionParts.jsx. The words slide, never more than two lines (a label, a sentence of two short lines: `SAYS`, not the narration's, which the board's slides
// still say); only what the real software has is drawn (the user, 2026-11-12: "this UI doesn't exist in real software").
//
// THE USER'S NOTES ON ITS STORYBOARD (2026-11-16, the row "Requesting Maintenance · Variation 2" of the board All storyboards; written, NOT played or rendered): NO TABLET anywhere, and ONE
// ticket for the whole story.
//   1 · "show only the open section without the tablet", "... with the on demand + icon and menu opening up from it", "show mission adding to open without tablet": the Open section of the
//       team board alone (its tab and its missions), the plus beside it; the cursor presses the plus, the On-Demand list opens out of it, the cursor picks Maintenance Request, the list closes
//       and the request is added at the bottom of Open (`OPEN`)
//   2 · the cursor opens the request: it expands, the issue is typed, Yes to document it (the trigger: at the right, in the ticket's border color), a video is added
//   3 · "show what caused the ticket to show up without closing mission keep it open as it was": the request stays OPEN as it is (its panel, with what was typed and the video); it glides to
//       the left and the alert ticket pops at its right, an arrow from the request to it, outlined (`CHAIN`)
//   4 · "here keep mission open until 16", then "pan to the right to show the escalation alert to the right, and fade the mission on left while it's going left (it's like we are moving a
//       camera)": the request stays there while the ticket turns orange, then red; then the camera pans to the right (`PAN`): the request goes off to the left, fading, the ticket takes the
//       left place and the escalation alert pops at its right, outlined
//   5-8 · "here show only maintenance alert, nothing else, keep for the whole story just one ticket and claim it then goes to next": no ticket board and no other ticket. The SAME ticket (its
//       timer goes on, red) glides under Open, the three sections of the ticket board being only their tabs (`SECT`); the cursor opens it and plays the request's video; the responder's avatar
//       takes it to Claimed and sits on it; it closes it the same way, in Closed, its time and who did it outlined; the closing words over that.
//
// THE PLUS (the user, 2026-11-19, with a picture of scene 1: the Open section, the plus by itself beside it and the cursor on it: "now fix this plus button when we reach it show a tablet
// then open knowledge base, like take those missions with the open to the tablet and then open the knowledge base"; what they call the knowledge base is the list the plus opens, the
// On-Demand list; written, NOT played or rendered). It is the one place the film has a tablet (the STYLE of lib/remotion/sectionCore.mjs says when), and it changes scene 1 of the notes:
//   1 · the Open section of the team board alone (its tab and its two missions), with NO plus beside it. When the sentence is written THE TABLET COMES IN round it (the team board, whole,
//       in the middle of the room: `TABLET`) while the tab and the missions glide and shrink into their own places in its Open column (`LAND`: sectionCore `tabletLayout`,
//       `tabletLanding`); the tablet's own column takes over, the cursor presses the tablet's OWN plus, the On-Demand list opens on the tablet (the board dims behind it), the cursor picks
//       Maintenance Request, the list closes and the request pops in at the bottom of the tablet's Open column, its timer from 00:00:00
//   2 · the cursor opens the request ON the tablet; the tablet goes as the request's panel comes in the middle. No tablet again from there.
// THE TRAINING FILMS' RULES, APPLIED HERE (the user, 2026-11-23: "u see any new rules in training, like how the new phone is looking highlighting, take it all and apply it to
// operations ... do it for all operation videos"; written, NOT run, looked at or played). The scenes, their order, the words and the speeds did not change:
//   - THE TITLE is there from the first frame, its words underlined in yellow as the narrator reads it (`TITLE_WORDS.mark`, `st.title.still`)
//   - THE FILM ENDS ON A CLOSING TITLE, typed in the middle, never fading (`CLOSING_WORDS`: the narration's own closing words; the sentence `conclusion`, `closing`, `stays`): the
//     picture goes with the words before it (`B.artOut`). It was a sentence read in the band over the closed ticket
//   - A MISSION THAT IS OPENED IS INSIDE THE PRODUCT'S PHONE (components/remotion/SectionParts.jsx `Device` round a PhoneShell, the section's panel its `overlay`, as wide as
//     the phone's screen: sectionCore `IN_PHONE`): the request, in Anna F's phone (her face on its island), where its bare 9:16 panel stood; it STAYS OPEN while the alert
//     ticket pops at its right, the arrow out of the phone's edge (`CHAIN`'s left thing is the phone now), and goes off to the left with the camera. And the ticket, opened in
//     the responder's phone, Carla M's, in the middle. The phone is as tall as the room over the band allows (`PHONE`: 0.86 of its px, 28 px over and under it); the words
//     stay in the band. THE TABLET at the plus stays a tablet: only the tablet has the plus and the On-Demand list. No panel is scrolled in this film: there is no swipe
// ONE thread: the maintenance request, and the one ticket it raises. Pure: no React, no Remotion.
import {CUT_FPS, CUT_H, CUT_W, M, POP, clamp, clock, cursorPlan, cutMaker, mix, prog, story, voiceOf} from './cutCore.mjs';
import {DEVICE, IN_PHONE, MID, SIT, TABLET, TABLET_SET, TR, XF, agingOf, boardLayout, chainLayout, popped, rideAt, sectionLayout, step, tabletBeats, tabletCard, tabletLanding, tabletLayout, tabletPlus, tellers, tg} from './sectionCore.mjs';
import {DEFAULTS} from '../sections/liveData.mjs';

export {CUT_FPS, CUT_H, CUT_W, IN_PHONE, TABLET};
export const MAINTENANCE_CUT_ID = 'RM-Cut'; // (its id in the Remotion project, and where its retyped words are kept: edits.cuts['RM-Cut'])
export const TITLE_WORDS = {lines: ['Maintenance Requests Can Be Made', 'At A Press Of A Button'], mark: {all: true, kind: 'underline'}}; // (underlined in yellow, word by word, as the narrator reads it: the Training films' title)
export const DATA = DEFAULTS['requesting-maintenance'];

// ---- the words: {id: [label, lines]} (retyped: edits.cuts['RM-Cut'], lib/remotion/cutWords.mjs). The label two or three words, the sentence two short lines, never more ----
const SAYS = {
  list: ['Request from a list', ['A Request Is Made', 'From A Simple List']],
  document: ['Document the issue', ['The Issue Is Described', 'With Text Or Video']],
  alert: ['Alert ticket', ['A Request Triggers', 'An Alert Ticket']],
  delays: ['Escalation', ['Slow Responses Turn Red', 'And Raise An Alert']],
  evidence: ['Visual evidence', ['The Video Goes', 'With The Ticket']],
  responder: ['Who responds', ['The Responder Takes', 'The Ticket']],
  tracked: ['Response time', ['Response Time Is Tracked', 'Until It Is Resolved']],
  conclusion: ['Seamless requests', ['Requests Are Made', 'While People Work']],
};
// the closing title, typed like the opening one (the narration's own closing words; the Training films' way: the user, 2026-11-23); its id is the closing sentence's,
// `conclusion` (retyped under it, its narrator's line under 'conclusion:voice'). `SAYS.conclusion` is what the band said before: kept, not shown
export const CLOSING_WORDS = ['Requests Can Be Made Seamlessly', 'From Taskmaverick While People Work'];
const TYPE = 1.3; // the issue typed in the request
const PHONE_IN = 0.45; // a phone that pops in

// ---- where things stand (stage px; lib/remotion/sectionCore.mjs) ----
// 1 · the Open section of the team board by itself: its tab, its missions under it (room for a third); then the tablet round it: where its tab and its cards land in the tablet's Open
// column (the plus and the On-Demand list are the tablet's own)
const OPEN_AGES = [1210, 980]; // (the board's two open missions have waited this long: the longer the higher; components/sections/MaintenanceStage.jsx `missionsOf` has the same)
export const OPEN = sectionLayout({slots: 3});
export const LAND = tabletLayout(); // (the tablet's Open column, in stage px)
const FREE = {x: OPEN.closed, y: OPEN.y, k: OPEN.k, slotY: OPEN.slotY}; // (where the section stands by itself)
// 2 to 5 · THE PHONE a mission is opened in: the product's own (sectionCore `DEVICE`), `k` times its px, as tall as the room over the band allows (28 px over and under it); in
// the middle of the room (`x`) it is where the bare panel stood. `edge`: its metal edge, outside its body (an arrow out of it starts past that)
const ROOM = 2 * MID.y; // (the room over the band: down to y 744)
export const PHONE = (() => { const k = (ROOM - 56) / DEVICE.h, w = DEVICE.w * k; return {k, w, h: DEVICE.h * k, x: Math.round(MID.x - w / 2), y: 28, edge: 5 * k}; })();
// a face on a phone, over its island (as the Training films'): the island's middle, down from the phone's top, in the phone's own px; the face's size for a phone seen at its own size
const FACE = {island: DEVICE.bezel + 12 + 17.5, size: 86};
const faceOn = (x, y, k) => { const size = FACE.size * k; return {x: x + (DEVICE.w * k - size) / 2, y: y + FACE.island * k - size / 2, s: size}; };
// 3, 4 · the chain: the request's PHONE, an arrow, the alert ticket; after the pan the ticket, an arrow, the escalation alert
export const CHAIN = chainLayout({leftW: PHONE.w, right: 'ticket'});
export const PAN = CHAIN.pan; // the camera's pan to the right: everything goes this far to the left
// 5 to 8 · the ticket board's three sections with no tablet: only their tabs, and the one ticket under the one it is in; the responder's avatar pops at the left of Open
export const SECT = boardLayout({card: 'ticket'});
export const SEAT = SECT.seat; // (level with the ticket's middle: it goes straight across to the ticket)

// ---- what the cursor presses and what is outlined ----
const P = {
  add: tabletPlus('tablet'), demand: tg('tablet', 'demand-maintenance-request'), req: tabletCard('tablet', 'req'), // (the tablet's own plus, its On-Demand list, the request's card on its board)
  describe: tg('request', 'field-describe'), yes: tg('request', 'yes-doc'), video: tg('request', 'add-video-doc'),
  alert: tg('cards', 'ticket'), escalation: tg('cards', 'escalation'),
  ticket: tg('cards', 'ticket'), play: tg('ticket', 'play-evidence'),
  exec: tg('cards', 'ticket-exec'), who: '.rc-sp-face', // (who did it: the responder's avatar, sitting on the ticket where its performer is)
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
  title: "Maintenance Requests Can Be Made At A Press Of A Button",
  list: "A request can be made by selecting from a list",
  document: "Issues can be documented by text, photo, or video",
  alert: "An alert ticket is triggered, to a vendor or to a manager",
  delays: "Response delays trigger escalation alerts",
  evidence: "The visual evidence is included, making it easier to respond properly",
  responder: "The person responding can be identified",
  tracked: "The response time is tracked, until a resolution is confirmed",
  conclusion: "Requests can be made seamlessly from Taskmaverick, while people work.",
};
// `layout`: none, or `NARRATOR` (lib/remotion/cutCore.mjs): the same film with the narrator's voice
function build(words, {layout = null} = {}) {
  const st = story(words, {title: TITLE_WORDS, slide: true, ...voiceOf(MAINTENANCE_CUT_ID, layout, NARRATION)}), {B, captions, mark} = st;
  const {hand, click, leave, finish: handDone} = cursorPlan();
  const {say, next, last, acted, shown, each, read} = tellers(st, SAYS);
  // the title is there from the first frame, its words underlined in yellow as the narrator reads it (the Training films' title)
  st.title.still = true;
  B.mark = 0.9;

  // 1 · the Open section comes in by itself as the title goes. Once the words are written the tablet comes in round it (the user, 2026-11-19: "when we reach it show a tablet ... take
  // those missions with the open to the tablet"): its tab and its missions glide into the tablet's Open column (`landed`), the tablet's own column takes over; the cursor, which set off
  // as the tablet came, presses the tablet's own plus: the On-Demand list opens on the tablet, the cursor picks Maintenance Request: the request is added to Open
  B.board = B.titleOut + 0.15;
  const list = say('list', B.board + TR * 0.55);
  Object.assign(B, tabletBeats(Math.max(list.written, B.board + TR))); // (`tablet`, `landed`, `ready`)
  B.add = click(B.tablet + TABLET_SET, P.add);
  B.pick = click(B.add + M + 0.4, P.demand);
  leave();
  B.posted = B.pick + 0.3; // (the list is going: the request pops in at the bottom of the tablet's Open column, as a mission that is posted does)
  acted(list, B.posted + M + 0.2);
  // 2 · the cursor opens the request on the tablet: the tablet goes as ANNA F'S PHONE pops in the middle, the request opening in it from its card; the issue is typed, Yes to
  // document it, a video is added
  const doc = say('document', next(list));
  B.openReq = click(doc.written, P.req);
  leave();
  B.unfold = B.openReq + 0.2; // (the phone has begun to pop: the request opens in it)
  B.describe = click(B.openReq + M + 0.4, P.describe);
  B.typed = B.describe + 0.2;
  B.yesDoc = click(B.typed + TYPE + 0.3, P.yes);
  B.addVideo = click(B.yesDoc + 0.9, P.video);
  leave();
  acted(doc, B.addVideo + 0.9);
  // 3 · the request raises an alert ticket: the request stays open as it is and goes to the left; the ticket pops at its right, an arrow from the request to it, outlined
  const alert = say('alert', next(doc));
  B.aside = alert.at;
  B.pop = Math.max(alert.written, B.aside + M);
  shown(alert, B.pop + M);
  mark(B.pop + M, alert.until, [P.alert], 6);
  // 4 · nobody answers: the request still open at its left, the ticket turns orange, then red (its timer goes up fast, its pill pops at each color); then the camera pans to the right, the
  // request goes off to the left, fading, and the escalation alert pops at the right of the ticket, outlined
  const delays = say('delays', next(alert));
  B.tick = delays.written;
  const age = agingOf({real: st.realAt, pop: B.pop, tick: B.tick});
  B.orange = age.orange;
  B.red = age.red;
  B.aged = age.done; // (from there it runs a second a second again)
  B.pan = B.red + 1;
  B.esc = B.pan + M * 0.55;
  shown(delays, B.esc + M);
  mark(B.esc + M, delays.until, [P.escalation], 6);
  // 5 · the one ticket, nothing else: the escalation alert goes, the ticket glides under Open (the ticket board's three sections are only their tabs); the cursor opens it, then plays the
  // video of the request
  const evidence = say('evidence', next(delays));
  B.sections = evidence.at;
  B.openTicket = click(Math.max(evidence.written, B.sections + M), P.ticket);
  leave();
  B.play = click(B.openTicket + M + 0.5, P.play);
  leave();
  B.played = B.play + 0.9;
  acted(evidence, B.played + 0.8);
  // 6 · who responds: back on the sections, the responder's avatar pops at the left of Open, goes straight to the ticket's edge at the middle of its height (the user, 2026-11-16: "make it go to
  // the center of ticket vertically before going to name place"), the ticket goes with it to Claimed, and the avatar goes to the name's place on the ticket and sits there. It is the SAME avatar
  // all along: it is never changed for the card's own ("make sure to don't change the avatar to the shape it had before")
  const responder = say('responder', next(evidence));
  B.back = responder.at;
  B.faceIn = responder.written;
  B.faceGo = B.faceIn + 0.55;
  B.claim = B.faceGo + M + 0.3;
  B.settle = B.claim + M + 0.1;
  B.settled = B.settle + SIT;
  acted(responder, B.settled + 0.2);
  // 7 · the response time: the avatar closes the ticket the way it took it ("make it go to the same place as before ... the same way when moving to close"): out of the name's place to the
  // ticket's edge, with the ticket to Closed, back to the name's place; then its execution time and who did it, outlined
  const tracked = say('tracked', next(responder));
  B.out = tracked.written;
  B.close = B.out + SIT + 0.1;
  B.rest = B.close + M + 0.1;
  B.rested = B.rest + SIT;
  each(tracked, B.rested + 0.15, [P.exec, P.who], 5);
  // 8 · THE CLOSING TITLE: the picture goes with the words before it, and the title is typed in the middle as the opening one is (`closing`); the film ends on it (`stays`)
  B.artOut = st.until(tracked);
  const conclusion = st.say('conclusion', '', CLOSING_WORDS, next(tracked) + 0.25);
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
  const [, , carla] = DATA.people, openMissions = DATA.board.slice(0, DATA.board.length - 2); // (the board's last two missions are claimed and closed: they are not in the Open section)
  const where = `${DATA.area} - ${DATA.ticketBoard}`, after = (t, at) => Math.min(1, Math.max(0, (popped(t, at) - 0.4) / 0.6)); // (an arrow comes after the card it goes to)
  const [anna] = DATA.people; // (who makes the request: it is opened in her phone)
  // a phone that pops in: from a little smaller, about its middle (`p` 0 to 1), its top left corner at x, y once it is there
  const phoneAt = (x, y, p) => { const g = mix(0.9, 1, POP(p)); return {x: x + (PHONE.w * (1 - g)) / 2, y: y + (PHONE.h * (1 - g)) / 2, k: PHONE.k * g}; };
  function stateAt(t) {
    const typed = t < B.typed ? '' : DATA.problem.slice(0, Math.round(DATA.problem.length * Math.min(1, (t - B.typed) / TYPE)));
    // 1 · the Open section by itself (its missions, their timers running), then on its way onto the tablet: its tab and its cards glide and shrink into their places in the tablet's Open
    // column (sectionCore `tabletLanding`) and go once the tablet's own column has taken over
    const landing = tabletLanding(t, B.tablet, FREE, LAND), ran = Math.max(0, told.since(t, B.board));
    const openChip = (id, i, m) => ({id, ...landing.slot(i), pop: 1, mission: {date: '09-23-26', time: '03:05 PM', tone: 'green', who: null, exec: null, points: null, ...m}});
    const open = {
      op: landing.pieces, ...landing.tab, count: openMissions.length,
      chips: openMissions.map((m, i) => openChip(m.id, i, {kind: m.type, title: m.title, pill: clock((OPEN_AGES[i] ?? 600) + ran)})),
    };
    // 1, 2 · the tablet (the team board, whole): it comes in round the section and goes as the request's panel comes; its own Open column (seen once the section has landed); how far
    // the On-Demand list is open on it (it opens at the tablet's plus and goes as the request is picked); the board it shows (`from` / `to`: the request is on it once it is posted and
    // pops in at the bottom of Open, components/remotion/MotionBoard.jsx); the seconds its timers have run (the same as the free cards')
    const tablet = {
      op: landing.tablet * (1 - prog(t, B.openReq, XF)), column: landing.column,
      from: 'base', to: t >= B.posted ? 'requested' : 'base', p: step(t, B.posted), pops: {req: popped(t, B.posted)},
      drawer: prog(t, B.add, M) * (1 - prog(t, B.pick + 0.1, 0.3)), picked: t >= B.pick ? 'maintenance-request' : null,
      elapsed: Math.floor(ran),
    };
    // 2 to 4 · the request, opened in Anna F's PHONE: it pops in the middle (her face on its island), then stands at the left of the ticket it raises (still open, as it was),
    // then goes off to the left, fading, as the camera pans to the right
    const aside = step(t, B.aside), pan = step(t, B.pan), left = mix(PHONE.x, CHAIN.left, aside) - PAN * pan, pin = clamp((t - B.openReq) / PHONE_IN), at2 = phoneAt(left, PHONE.y, pin);
    const request = {op: clamp(pin / 0.6) * (1 - pan), ...at2, face: {...faceOn(at2.x, at2.y, at2.k), name: anna}, expand: step(t, B.unfold), typed, doc: t >= B.addVideo ? 'done' : t >= B.yesDoc ? 'ask' : 'none'};
    // 3 to 8 · the one ticket: at the right of the request, then at the left of the escalation alert, then under Open, Claimed, Closed
    const seconds = age.seconds(t, B.close), sect = step(t, B.sections), claim = step(t, B.claim), close = step(t, B.close), closed = t >= B.close, claimed = t >= B.claim;
    const tk = mix(CHAIN.k, SECT.k, sect), tx = mix(CHAIN.right - PAN * pan, SECT.x0, sect) + SECT.pitch * (claim + close), ty = mix(CHAIN.y, SECT.cardY, sect);
    const ticket = {id: 'ticket', x: tx, y: ty, k: tk, pop: popped(t, B.pop), pillPop: age.pillPop(t), moving: (claim > 0 && claim < 1) || (close > 0 && close < 1),
      mission: {kind: 'Ticket', title: DATA.ticket, response: DATA.problem, location: where, date: '09-23-26', time: '10:21 AM', pill: clock(seconds),
        tone: closed ? 'gray' : age.tone(seconds), exec: claimed ? clock(told.since(Math.min(t, B.close), B.claim)) : null, who: claimed ? carla : null, claimed}};
    const gone = 1 - prog(t, B.sections, XF); // (the escalation alert and its arrow go as the ticket goes under Open)
    const escalation = t >= B.esc && gone > 0.001 ? {id: 'escalation', x: CHAIN.second, y: CHAIN.y, k: CHAIN.k, pop: popped(t, B.esc), op: gone,
      mission: {kind: 'Ticket', title: 'Escalation Alert', response: 'The ticket has not been answered in time.', location: where, date: '09-23-26', time: '11:21 AM', pill: clock(told.since(t, B.esc)), tone: 'green', who: null, exec: null}} : null;
    const arrows = [
      {id: 'raised', from: [left + PHONE.w + PHONE.edge + CHAIN.pad, MID.y], to: [tx - CHAIN.pad, MID.y], op: after(t, B.pop) * (1 - pan)}, // (out of the phone's edge)
      {id: 'escalated', from: [tx + CHAIN.w + CHAIN.pad, MID.y], to: [CHAIN.second - CHAIN.pad, MID.y], op: after(t, B.esc) * gone},
    ].filter(a => a.op > 0.001);
    // the ticket, opened in the responder's PHONE (Carla M's, her face on its island), in the middle: it is over everything while it is open: the cards and the tabs go as it
    // comes, and come back as it goes
    const panel = prog(t, B.openTicket, XF) * (1 - prog(t, B.back, XF)), at5 = phoneAt(PHONE.x, PHONE.y, clamp((t - B.openTicket) / PHONE_IN));
    const count = {open: claimed ? 0 : 1, claimed: claimed && !closed ? 1 : 0, closed: closed ? 1 : 0};
    return {
      open, tablet, request,
      cards: {op: t >= B.pop ? 1 - panel : 0, ticket, escalation, arrows},
      tabs: {op: prog(t, B.sections, XF) * (1 - panel), y: SECT.tabY, k: SECT.k, list: ['open', 'claimed', 'closed'].map((status, i) => ({status, x: SECT.colX(i), n: count[status]}))},
      ticket: {op: panel, ...at5, face: {...faceOn(at5.x, at5.y, at5.k), name: carla}, expand: step(t, B.openTicket + 0.2), watch: t >= B.played ? 4 : t >= B.play ? 2 : 0, timer: clock(seconds), tone: age.tone(seconds)},
      // the responder's avatar, the same one to the end (sectionCore `rideAt`)
      face: rideAt(t, {in: B.faceIn, go: B.faceGo, settle: B.settle, out: B.out, rest: B.rest}),
    };
  }

  // the tablet's timers (components/remotion/MotionBoard.jsx `running`): the request is posted in the film, at this second of the board's: its timer starts at 00:00:00 there
  const runs = {born: {req: Math.floor(told.since(B.posted, B.board))}};
  return {
    words, layout, fps: CUT_FPS, B, captions, scenes: [], marks: st.marks, hand, title: st.title, ui: st.ui, seconds: told.realAt(B.total), frames: Math.ceil(told.realAt(B.total) * CUT_FPS),
    ...told, cursorAt, stateAt, runs,
  };
}

// The cut made from these words (the same object for the same words: a few are kept)
export const makeMaintenanceCut = cutMaker(build);
