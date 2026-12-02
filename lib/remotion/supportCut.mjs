// Requesting Support, the Remotion cut (the user, 2026-11-16: "based on all videos like requesting maintenance, precision planing, increased effeciency, the style and everything should be
// done to requesting support till reports & AI ... make it with remotion"; written, NOT played or rendered). It is the look `remotion` of lib/storyboardVariations.mjs on the board
// requesting-support-v2: on the All videos page that board then plays THIS film in Remotion's Player (components/StoryboardRemotionCut.jsx), and the Remotion project
// D:\Documents\Saas\videos renders it to an MP4 (composition RS-Cut). The art is components/remotion/SupportCut.jsx: the product's own pieces, set by THIS file as a function of the time.
//
// TOLD AS REQUESTING MAINTENANCE'S IS (lib/remotion/maintenanceCut.mjs is the model; what the films of sections, cards and panels share, the style included, is
// lib/remotion/sectionCore.mjs, and their pieces components/remotion/SectionParts.jsx): NO TABLET, ONE request for the whole story, the request kept open while what it raises pops at its
// right, a camera pan, one avatar that takes and closes it. The words slide, a label and a sentence of two short lines (`SAYS`: not the narration's, which the board's slides still say,
// lib/sections/requesting-support.mjs); only what the real software has is drawn.
//   1 template   · the Front Desk's Open section alone (its tab, its missions), with NO plus beside it (the user, 2026-11-19, of that plus in Requesting Maintenance's film: "now fix this
//                  plus button when we reach it show a tablet then open knowledge base, like take those missions with the open to the tablet and then open the knowledge base"; what they
//                  call the knowledge base is the list the plus opens, the On-Demand list; written, NOT played or rendered). When the sentence is written THE TABLET COMES IN round the
//                  section (the Front Desk's board, whole, in the middle of the room: `TABLET`) while its tab and its missions glide and shrink into the tablet's Open column (`LAND`:
//                  sectionCore `tabletLayout`, `tabletLanding`); the tablet's own column takes over, the cursor presses the tablet's OWN plus, the On-Demand list opens on the tablet,
//                  the cursor picks Clean Room, the list closes and the request pops in at the bottom of the tablet's Open column. The film's one tablet (the STYLE of sectionCore.mjs)
//   2 describe   · the cursor opens the request ON the tablet; the tablet goes as Anna F's PHONE pops in the middle (no tablet again), the request opening in it: the request
//                  is typed, Yes to record it, a video is added
//   3 posted     · the request STAYS OPEN and glides to the left; at its right the same request pops as the card posted to the team that answers it, that team's name over it, an arrow
//                  from the request to it, outlined (`CHAIN`)
//   4 delays     · the request still open at the left while the posted card turns orange, then red; then the camera pans to the right (`PAN`): the request goes off to the left, fading,
//                  the card takes the left place and the escalation alert pops at its right, outlined
//   5 responder  · the escalation alert goes; the SAME card (its timer goes on, red) glides under Open, Housekeeping's three sections being only their tabs (`SECT`); the responder's avatar
//                  pops at the left of Open, goes straight to the card's edge at the middle of its height, takes it to Claimed and sits at the name's place
//   6 tracked    · the avatar closes it the same way, in Closed (gray, its timers stopped); its execution time and who did it, outlined
//   7 qr         · outsiders: the request's QR card by itself, its code outlined
//   8 placed     · the sign and the package that carry it (two photographs), each outlined in turn
//   9 scan       · a phone (the product's, the same as the request's; an outsider's: no face on it): its camera on the code (outlined), then the form opens
//   10 dashboards · the web Overview, edge to edge over the band, going down its list
//   11 conclusion · the closing title, typed in the middle (the dashboard has gone with the words before it)
// ONE thread: the Clean Room request. Pure: no React, no Remotion (so the names and the words of the art are HERE, `DATA`: they are the section's, components/sections/SupportStage.jsx).
//
// THE TRAINING FILMS' RULES, APPLIED HERE (the user, 2026-11-23: "u see any new rules in training, like how the new phone is looking highlighting, take it all and apply it to
// operations ... do it for all operation videos"; written, NOT run, looked at or played). No word on the screen changed but the closing title's:
//   - THE TITLE is there from the first frame and is underlined in yellow as the narrator reads it (`TITLE_WORDS.mark`, `st.title.still`), as the Training films' is
//   - THE FILM ENDS ON A CLOSING TITLE, typed in the middle, never fading (`CLOSING_WORDS`, the narration's own closing words; the sentence `conclusion`, `closing`, `stays`): the
//     dashboard and the band's color go with the words before it (`B.artOut`). It was a sentence read over the dashboard
//   - A MISSION THAT IS OPENED IS INSIDE THE PRODUCT'S PHONE (components/remotion/SectionParts.jsx `Device` round a PhoneShell: the Training films' phone, a bit wider than the
//     preview's, its metal edge, no glass), as tall as the room over the band allows (`PHONE`), the words still in the band:
//       2 to 4 · the request is opened in ANNA F'S PHONE (she makes it: her face on the phone's island), the section's panel as wide as the phone's screen (`IN_PHONE`); the phone
//                STAYS OPEN while the card it is posted as pops at its right, and goes off to the left with the camera. It was a bare 9:16 panel
//       9      · the outsider's phone that scans the code is that same phone (nobody's face on it: an outsider's)
//     Nothing scrolls in either (the request's page is all in the phone's screen), so there is no swipe
//   - THE DASHBOARD (10) is left as it is: the Overview only goes down its list, nothing on it is outlined by state, so the way of lib/remotion/boardCore.mjs has nothing to do here
//   - its timers are in REAL seconds (the Overview's too: it took the plan's)
import {CUT_FPS, CUT_H, CUT_W, M, POP, clamp, clock, cursorPlan, cutMaker, mix, prog, story, voiceOf} from './cutCore.mjs';
import {CARD, DEVICE, IN_PHONE, MID, SIT, TABLET, TABLET_SET, TR, XF, agingOf, boardLayout, chainLayout, popped, rideAt, sectionLayout, step, tabletBeats, tabletCard, tabletLanding, tabletLayout, tabletPlus, tellers, tg} from './sectionCore.mjs';

export {CUT_FPS, CUT_H, CUT_W, IN_PHONE, TABLET};
export const SUPPORT_CUT_ID = 'RS-Cut'; // (its id in the Remotion project, and where its retyped words are kept: edits.cuts['RS-Cut'])
// (the title is there from the first frame, its words underlined in yellow as the narrator reads it: the Training films' way, the user, 2026-11-23; its words did not change)
export const TITLE_WORDS = {lines: ['Requesting Any Type Of Support', 'Is As Easy As Pressing A Button'], mark: {all: true, kind: 'underline'}};
// The section's own names (components/sections/SupportStage.jsx): the team that asks and its open missions (how long each has waited: the longer the higher), its On-Demand list, the
// request, the team that answers and who responds
export const DATA = {
  team: 'Front Desk', answers: 'Housekeeping', request: 'Clean Room', responder: 'Carla M',
  problem: 'Room 12 needs to be cleaned before the next guests arrive.',
  open: [{id: 'check-in', title: 'Greet Guests', type: 'Task', age: 840}, {id: 'keys', title: 'Count Room Keys', type: 'Checklist', age: 640}],
  demand: [['Task', '10-Min Break AM'], ['Survey', 'All Cheese Crepe Waste'], ['Task', 'Clean Room', 'clean-room'], ['Checklist', 'Business Card Inventory'], ['Checklist', 'Chef Coat Inventory']],
};

// ---- the words: {id: [label, lines]} (retyped: edits.cuts['RS-Cut'], lib/remotion/cutWords.mjs). The label two or three words, the sentence two short lines, never more ----
const SAYS = {
  template: ['Pick a template', ['A Request Is Made', 'By Selecting A Template']],
  describe: ['Text, photo, video', ['A Request Can Carry', 'Text, Photo Or Video']],
  posted: ['The right team', ['The Request Is Posted', 'To The Appropriate Team']],
  delays: ['Escalation', ['Response Delays Trigger', 'Escalation Alerts']],
  responder: ['Who responds', ['The Person Responding', 'Can Be Identified']],
  tracked: ['Response time', ['Response Time Is Tracked', 'Until It Is Fulfilled']],
  qr: ['Outside requests', ['Outsiders Make Requests', 'Via QR Code']],
  placed: ['Signs and packages', ['QR Codes Go On', 'Signs Or Packages']],
  scan: ['Scan to request', ['Scanning The Code', 'Opens A Request Form']],
  dashboards: ['Live dashboards', ['Requests And Resolutions', 'Are Tracked Live']],
  conclusion: ['Seamless requests', ['Requests Are Made And', 'Traced For Assurance']],
};
// the closing title, typed like the opening one (the narration's own closing words: lib/sections/requesting-support.mjs); its id is the closing sentence's, `conclusion`
// (retyped under it, its narrator's line under 'conclusion:voice'). The entry of `SAYS` above is what that sentence said when it was read over the dashboard
export const CLOSING_WORDS = ['Requests Are Seamlessly Made', 'And Traced To Provide Assurance'];
const TYPE = 1.5;   // the request typed in its panel
const PHONE_IN = 0.45; // the request's phone popping in as the tablet goes
const AIM = 0.7;    // the phone's camera on the code before the form opens
const FORM = 0.5;   // the form coming in over the camera
const SCROLL = 1.6; // the dashboard going down its list (Live Oversight's)

// ---- where things stand (stage px; lib/remotion/sectionCore.mjs) ----
// 1 · the Front Desk's Open section by itself: its tab, its two missions (room for a third); then the tablet round it: where its tab and its cards land in the tablet's Open column
// (the plus and the On-Demand list are the tablet's own)
export const OPEN = sectionLayout({slots: 3});
export const LAND = tabletLayout(); // (the tablet's Open column, in stage px)
const FREE = {x: OPEN.closed, y: OPEN.y, k: OPEN.k, slotY: OPEN.slotY}; // (where the section stands by itself)
// 2 to 4, 9 · THE PHONE a mission is opened in: the product's own (sectionCore `DEVICE`, 401 x 800 in its own px), seen `k` times that: as tall as the room over the band allows,
// 28 px over it and under it, so its middle is the room's (the arrows' level); `x`: its left when it stands in the middle of the room; `edge`: its metal edge, outside its body
const PK = (744 - 56) / DEVICE.h;
export const PHONE = {k: PK, w: DEVICE.w * PK, h: DEVICE.h * PK, x: Math.round(MID.x - (DEVICE.w * PK) / 2), y: 28, edge: 5 * PK};
// a face on a phone, over its island (as the Training films' are): the island's middle, down from the phone's top, in the phone's own px; the face's size for a phone seen at its
// own size. Anna F makes the request: it is her phone
export const FACE = {island: DEVICE.bezel + 12 + 17.5, size: 86, name: 'Anna F', src: '/avatars/02.png'};
const faceOn = (x, y, k) => { const s = FACE.size * k; return {x: x + (DEVICE.w * k - s) / 2, y: y + FACE.island * k - s / 2, s, name: FACE.name, src: FACE.src}; };
// 3, 4 · the chain: the request's phone, an arrow, the card posted to the team that answers (a mission's card); after the pan that card, an arrow, the escalation alert (a ticket: taller, its
// middle level with the card's). (`leftW`: the phone's width: it was the bare panel's, 414)
export const CHAIN = chainLayout({leftW: PHONE.w, right: 'mission'});
export const PAN = CHAIN.pan;
const ESC_Y = MID.y - (CARD.ticket * CHAIN.k) / 2, LABEL_UP = 30; // (the team's name stands this far over its card)
// 5, 6 · Housekeeping's three sections with no tablet: only their tabs, and the one card under the one it is in; the responder's avatar pops at the left of Open
export const SECT = boardLayout({card: 'mission'});
export const SEAT = SECT.seat;
// 7 to 9 · the QR card (940 x 660), the sign and the package (they stand in a box of 960 x 600: the two pictures take x 40 to 940, y 10 to 530 of it), each in the middle of the
// room; the phone that scans the code is `PHONE` above, in the middle of the room too (it was the site's preview phone, 330 px wide)
const QR_K = 0.9, PLACED_K = 1.1;
export const QR = {left: MID.x - (940 * QR_K) / 2, top: MID.y - (660 * QR_K) / 2, scale: QR_K};
export const PLACED = {left: MID.x - 490 * PLACED_K, top: MID.y - 270 * PLACED_K, scale: PLACED_K};
// 10 · the web page, edge to edge, from the picture's top to the band of the words (its straight edge, y 744)
export const BOARD = {w: CUT_W, h: 744};

// ---- what the cursor presses and what is outlined ----
const P = {
  add: tabletPlus('tablet'), demand: tg('tablet', 'demand-clean-room'), req: tabletCard('tablet', 'req'), // (the tablet's own plus, its On-Demand list, the request's card on its board)
  describe: tg('request', 'field-describe'), yes: tg('request', 'yes-record'), video: tg('request', 'add-video-record'),
  post: tg('cards', 'post'), escalation: tg('cards', 'escalation'),
  exec: tg('cards', 'post-exec'), who: '.rc-sp-face', // (who did it: the responder's avatar, sitting on the card where its performer is)
  qr: tg('qr', 'qr'), sign: tg('placed', 'sign'), package: tg('placed', 'package'), camera: tg('phone', 'camera'),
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
  title: "Requesting Any Type Of Support Is As Easy As Pressing A Button",
  template: "A request can be made by selecting a template",
  describe: "A request can also be made by text, photo, or video",
  posted: "The request is posted to the appropriate team",
  delays: "Response delays trigger escalation alerts",
  responder: "The person responding can be identified",
  tracked: "The response time is tracked, until the request is fulfilled",
  qr: "Outsiders can make requests via QR code",
  placed: "QR codes can be placed on signs, or on packages",
  scan: "Scanning the QR code opens a request, or a survey form",
  dashboards: "All requests and resolutions can be tracked live on dashboards",
  conclusion: "Requests are seamlessly made, and traced to provide assurance.",
};
// `layout`: none, or `NARRATOR` (lib/remotion/cutCore.mjs): the same film with the narrator's voice
function build(words, {layout = null} = {}) {
  const st = story(words, {title: TITLE_WORDS, slide: true, ...voiceOf(SUPPORT_CUT_ID, layout, NARRATION)}), {B, captions, mark} = st;
  const {hand, click, leave, finish: handDone} = cursorPlan();
  const {say, next, last, acted, shown, each, read} = tellers(st, SAYS);
  // the title is there from the first frame, its words underlined in yellow as the narrator reads it (the Training films' title)
  st.title.still = true;
  B.mark = 0.9;

  // 1 · the Open section comes in by itself as the title goes. Once the words are written the tablet comes in round it (the user, 2026-11-19: "when we reach it show a tablet ... take
  // those missions with the open to the tablet"): its tab and its missions glide into the tablet's Open column (`landed`), the tablet's own column takes over; the cursor, which set off
  // as the tablet came, presses the tablet's own plus: the On-Demand list opens on the tablet, the cursor picks Clean Room: the request is added to Open
  B.board = B.titleOut + 0.15;
  const template = say('template', B.board + TR * 0.55);
  Object.assign(B, tabletBeats(Math.max(template.written, B.board + TR))); // (`tablet`, `landed`, `ready`)
  B.add = click(B.tablet + TABLET_SET, P.add);
  B.pick = click(B.add + M + 0.4, P.demand);
  leave();
  B.posted = B.pick + 0.3; // (the list is going: the request pops in at the bottom of the tablet's Open column, as a mission that is posted does)
  acted(template, B.posted + M + 0.2);
  // 2 · the cursor opens the request on the tablet: the tablet goes as ANNA F'S PHONE pops in the middle, the request opening in it from its card; the request is typed, Yes to
  // record it, a video is added (all of it is in the phone's screen: nothing scrolls)
  const describe = say('describe', next(template));
  B.openReq = click(describe.written, P.req);
  leave();
  B.describe = click(B.openReq + M + 0.4, P.describe);
  B.typed = B.describe + 0.2;
  B.yes = click(B.typed + TYPE + 0.3, P.yes);
  B.addVideo = click(B.yes + 0.9, P.video);
  leave();
  acted(describe, B.addVideo + 0.9);
  // 3 · the request is posted to the team that answers: it stays open as it is and goes to the left; the card pops at its right under that team's name, an arrow from the request, outlined
  const posted = say('posted', next(describe));
  B.aside = posted.at;
  B.pop = Math.max(posted.written, B.aside + M);
  shown(posted, B.pop + M);
  mark(B.pop + M, posted.until, [P.post], 6);
  // 4 · nobody answers: the request still open at its left, the card turns orange, then red (its timer goes up fast, its pill pops at each color); then the camera pans to the right, the
  // request goes off to the left, fading, and the escalation alert pops at the right of the card, outlined
  const delays = say('delays', next(posted));
  B.tick = delays.written;
  const age = agingOf({real: st.realAt, pop: B.pop, tick: B.tick});
  B.orange = age.orange;
  B.red = age.red;
  B.aged = age.done; // (from there it runs a second a second again)
  B.pan = B.red + 1;
  B.esc = B.pan + M * 0.55;
  shown(delays, B.esc + M);
  mark(B.esc + M, delays.until, [P.escalation], 6);
  // 5 · who responds: the escalation alert goes, the card glides under Open (Housekeeping's three sections are only their tabs); the responder's avatar pops at the left of Open, goes straight
  // to the card's edge at the middle of its height, the card goes with it to Claimed, and the avatar goes to the name's place on the card and sits there (the same avatar to the end)
  const responder = say('responder', next(delays));
  B.sections = responder.at;
  B.faceIn = Math.max(responder.written, B.sections + M);
  B.faceGo = B.faceIn + 0.55;
  B.claim = B.faceGo + M + 0.3;
  B.settle = B.claim + M + 0.1;
  B.settled = B.settle + SIT;
  acted(responder, B.settled + 0.2);
  // 6 · the response time: the avatar closes the card the way it took it (out of the name's place to the card's edge, with the card to Closed, back to the name's place); then its execution
  // time and who did it, outlined
  const tracked = say('tracked', next(responder));
  B.out = tracked.written;
  B.close = B.out + SIT + 0.1;
  B.rest = B.close + M + 0.1;
  B.rested = B.rest + SIT;
  each(tracked, B.rested + 0.15, [P.exec, P.who], 5);
  // 7 · outsiders: the board goes, the request's QR card comes in by itself; its code outlined
  const qr = say('qr', next(tracked));
  B.qr = qr.at;
  B.code = Math.max(qr.written, B.qr + XF);
  shown(qr, B.code);
  mark(B.code, qr.until, [P.qr], 8);
  // 8 · the sign and the package that carry the code, each outlined in turn
  const placed = say('placed', next(qr));
  B.placed = placed.at;
  each(placed, Math.max(placed.written, B.placed + XF), [P.sign, P.package], 4);
  // 9 · a phone scans it: its camera on the code (outlined), then the form opens over the camera
  const scan = say('scan', next(placed));
  B.phone = scan.at;
  B.aim = Math.max(scan.written, B.phone + XF);
  B.form = B.aim + AIM;
  mark(B.aim, B.form + 0.1, [P.camera], 8);
  shown(scan, B.form + FORM);
  // 10 · every request and resolution is tracked live: the web Overview comes in over the phone, edge to edge, and goes down its list
  const dashboards = say('dashboards', next(scan));
  B.web = dashboards.at;
  B.scroll = Math.max(dashboards.written, B.web + XF);
  acted(dashboards, B.scroll + SCROLL + 0.5);
  // 11 · THE CLOSING TITLE (the Training films' way: the user, 2026-11-23): the dashboard goes with the words before it, and the title is typed in the middle as the opening one
  // is (`closing`); the film ends on it (`stays`). It was a sentence read over the dashboard
  B.artOut = st.until(dashboards);
  const conclusion = st.say('conclusion', '', CLOSING_WORDS, next(dashboards) + 0.25);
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
  const after = (t, at) => Math.min(1, Math.max(0, (popped(t, at) - 0.4) / 0.6)); // (an arrow, or a card's label, comes after the card it goes to)
  function stateAt(t) {
    const typed = t < B.typed ? '' : DATA.problem.slice(0, Math.round(DATA.problem.length * Math.min(1, (t - B.typed) / TYPE)));
    // 1 · the Open section by itself (its missions, their timers running), then on its way onto the tablet: its tab and its cards glide and shrink into their places in the tablet's Open
    // column (sectionCore `tabletLanding`) and go once the tablet's own column has taken over
    const landing = tabletLanding(t, B.tablet, FREE, LAND), ran = Math.max(0, told.since(t, B.board));
    const openChip = (id, i, m) => ({id, ...landing.slot(i), pop: 1, mission: {date: '09-23-26', time: '01:50 PM', tone: 'green', who: null, exec: null, points: null, ...m}});
    const open = {
      op: landing.pieces, ...landing.tab, count: DATA.open.length,
      chips: DATA.open.map((m, i) => openChip(m.id, i, {kind: m.type, title: m.title, pill: clock(m.age + ran)})),
    };
    // 1, 2 · the tablet (the Front Desk's board, whole): it comes in round the section and goes as the request's panel comes; its own Open column (seen once the section has landed); how
    // far the On-Demand list is open on it (it opens at the tablet's plus and goes as the request is picked); the board it shows (`from` / `to`: the request is on it once it is posted
    // and pops in at the bottom of Open, components/remotion/MotionBoard.jsx); the seconds its timers have run (the same as the free cards')
    const tablet = {
      op: landing.tablet * (1 - prog(t, B.openReq, XF)), column: landing.column,
      from: 'base', to: t >= B.posted ? 'requested' : 'base', p: step(t, B.posted), pops: {req: popped(t, B.posted)},
      drawer: prog(t, B.add, M) * (1 - prog(t, B.pick + 0.1, 0.3)), picked: t >= B.pick ? 'clean-room' : null,
      elapsed: Math.floor(ran),
    };
    // 2 to 4 · the request, opened in Anna F's phone: the phone pops in the middle as the tablet goes (from a little smaller, about its middle), then stands at the left of the
    // card the request is posted as (still open, as it was), then goes off to the left, fading, as the camera pans to the right. `left`: the phone's body's left edge; her
    // face on its island
    const aside = step(t, B.aside), pan = step(t, B.pan), left = mix(PHONE.x, CHAIN.left, aside) - PAN * pan;
    const grown = mix(0.9, 1, POP(clamp((t - B.openReq) / PHONE_IN))), px = left + (PHONE.w * (1 - grown)) / 2, py = PHONE.y + (PHONE.h * (1 - grown)) / 2, pk = PHONE.k * grown;
    const request = {op: prog(t, B.openReq, XF) * (1 - pan), x: px, y: py, k: pk, face: faceOn(px, py, pk), expand: step(t, B.openReq), typed, doc: t >= B.addVideo ? 'done' : t >= B.yes ? 'ask' : 'none',
      timer: clock(Math.max(0, told.since(t, B.posted)))};
    // 3 to 6 · the one card, posted to the team that answers: at the right of the request, then at the left of the escalation alert, then under Open, Claimed, Closed
    const seconds = age.seconds(t, B.close), sect = step(t, B.sections), claim = step(t, B.claim), close = step(t, B.close), closed = t >= B.close, claimed = t >= B.claim;
    const k = mix(CHAIN.k, SECT.k, sect), x = mix(CHAIN.right - PAN * pan, SECT.x0, sect) + SECT.pitch * (claim + close), y = mix(CHAIN.y, SECT.cardY, sect);
    const post = {id: 'post', x, y, k, pop: popped(t, B.pop), pillPop: age.pillPop(t), moving: (claim > 0 && claim < 1) || (close > 0 && close < 1),
      mission: {kind: 'Task', title: DATA.request, points: null, date: '09-23-26', time: '02:12 PM', pill: clock(seconds), tone: closed ? 'gray' : age.tone(seconds),
        exec: claimed ? clock(told.since(Math.min(t, B.close), B.claim)) : null, who: claimed ? DATA.responder : null, claimed}};
    const gone = 1 - prog(t, B.sections, XF); // (the escalation alert, its arrow and the team's name go as the card goes under Open)
    const escalation = t >= B.esc && gone > 0.001 ? {id: 'escalation', x: CHAIN.second, y: ESC_Y, k: CHAIN.k, pop: popped(t, B.esc), op: gone,
      mission: {kind: 'Ticket', title: 'Escalation Alert', response: 'The request has not been answered in time.', location: `${DATA.answers} - Support`, date: '09-23-26', time: '03:12 PM', pill: clock(told.since(t, B.esc)), tone: 'green', who: null, exec: null}} : null;
    const arrows = [
      {id: 'posted', from: [left + PHONE.w + PHONE.edge + CHAIN.pad, MID.y], to: [x - CHAIN.pad, MID.y], op: after(t, B.pop) * (1 - pan)}, // (out of the phone's edge, level with its middle)
      {id: 'escalated', from: [x + CHAIN.w + CHAIN.pad, MID.y], to: [CHAIN.second - CHAIN.pad, MID.y], op: after(t, B.esc) * gone},
    ].filter(a => a.op > 0.001);
    // 7 to 10 · what comes after the board, each in over the one before
    const toQr = prog(t, B.qr, XF), toPlaced = prog(t, B.placed, XF), toPhone = prog(t, B.phone, XF), toWeb = prog(t, B.web, XF);
    const count = {open: claimed ? 0 : 1, claimed: claimed && !closed ? 1 : 0, closed: closed ? 1 : 0};
    return {
      open, tablet, request,
      cards: {op: t >= B.pop ? 1 - toQr : 0, post, escalation, arrows, label: {text: DATA.answers, x, y: y - LABEL_UP, op: after(t, B.pop) * gone}},
      tabs: {op: prog(t, B.sections, XF) * (1 - toQr), y: SECT.tabY, k: SECT.k, list: ['open', 'claimed', 'closed'].map((status, i) => ({status, x: SECT.colX(i), n: count[status]}))},
      // the responder's avatar, the same one to the end (sectionCore `rideAt`); it goes with the board
      face: rideAt(t, {in: B.faceIn, go: B.faceGo, settle: B.settle, out: B.out, rest: B.rest}), rider: 1 - toQr,
      qr: {op: toQr * (1 - toPlaced)},
      placed: {op: toPlaced * (1 - toPhone)},
      // the outsider's phone (the same phone, in the middle of the room): its camera, then the form coming in over it
      phone: {op: toPhone * (1 - toWeb), x: PHONE.x, y: PHONE.y, k: PHONE.k, scan: t < B.form ? 0 : Math.min(1, prog(t, B.form, FORM))},
      // the Overview's frame (components/OverviewScene.jsx): Running, how far down its list it is, its timers running (REAL seconds), nothing open
      web: {op: toWeb, overview: {view: 'Running', historyDip: 0, scroll: prog(t, B.scroll, SCROLL), time: Math.floor(Math.max(0, told.since(t, B.web))), drawer: 0,
        viewer: {kind: 'photo', in: 0, live: 0, index: 0}, menu: null, filter: null, group: 'Unit', groupMenu: false}},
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
export const makeSupportCut = cutMaker(build);
