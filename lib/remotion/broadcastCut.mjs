// Mass Broadcasting, the Remotion cut (the user, 2026-11-23: "now do all the rest of training, fix them same way we have the previous ones"; written, NOT run, played or rendered).
// It is the look `remotion` of lib/storyboardVariations.mjs on the board mass-broadcasting-v2: on the All videos page that board then plays THIS film in Remotion's Player
// (components/StoryboardRemotionCut.jsx), and the Remotion project D:\Documents\Saas\videos renders it to an MP4 (composition MB-Cut, MB-Cut-Narrator). The art is
// components/remotion/BroadcastCut.jsx: the product's mission cards, the product's phone with the announcement paged in it, an alert ticket, and the web app's Personal Board
// (components/sections/BroadcastStage.jsx in its `bare` way), set by THIS file as a function of the time, so a frame is the same in the Player and in a render.
//
// TOLD AS THE TRAINING FILMS ARE (what they share, the style included, is lib/remotion/sectionCore.mjs, their pieces components/remotion/SectionParts.jsx): NO TABLET, ONE thread
// (ONE announcement, New Allergen Policy, from its sender Maria L to five people), a mission's person is a FACE AT THE RIGHT OF ITS CARD, a mission that is opened is INSIDE THE
// PRODUCT'S PHONE and paged as the real software pages a Media mission (`LessonMission`: Claim, then one lesson a screen; the cursor swipes up from the screen's center), what a
// thing raises pops at its right with a purple arrow, a web page goes EDGE TO EDGE over the band and STAYS, its rows outlined up to their state's column with its title (Live
// Monitoring's way), a mission is Open, Claimed or Closed. The words slide and are never more than two lines (`SAYS`), in the band all the way.
//   1 document     · the announcement's card alone in the middle (a Media mission, from Maria L); it is SENT TO EVERYONE: it glides to the left and five copies pop at its right
//                    one after the other, each one's face and name at its card's right, a purple arrow from the one card to each. The cursor presses Carla M's copy: the tree
//                    glides to the left and HER PHONE pops at its right (an arrow from her copy to it, her face going to its island); the announcement opens in it: its three
//                    lessons and Claim. The cursor presses Claim: the screen slides to "1/3", the document (the policy's text), outlined
//   2 video        · the cursor swipes up from the screen's center: "2/3", the video; it presses play: the clip plays (until it is swiped away)
//   3 confirm      · it swipes up again: "3/3 Quiz"; it ticks the two right statements and presses Submit & Close: her copy is Closed (gray, stopped); the phone goes, her face
//                    comes back to her card; Anna F's and Leo T's copies close too (they had claimed theirs meanwhile); the three closed copies, outlined
//   4 delays       · Ben R's and Dan K's copies are still Open: their timers run fast to red (`agingOf`); a Confirmation Delay ticket pops at their right for the sender, a purple
//                    line from each of the two to it, outlined
//   5 dashboards   · the web app's Overview › Personal Board (Running, grouped by person) comes in edge to edge over the band, EVERY PERSON COLLAPSED, its timers running; the
//                    cursor opens ONE person, Anna Fischer: her nine announcements unfold, in steps of three (three Open, three Claimed, three Closed)
//   6 notReviewed  · the page STAYS: her three Open announcements, a VERTICAL block in the Open column, with its title
//   7 reviewing    · the list goes down three rows: her three Claimed ones, a block in the Claimed column at the same level
//   8 understood   · three rows again: her three Closed ones, a block in Closed At
//   (every dashboard's way, lib/remotion/boardCore.mjs: the user, 2026-11-23, "do not highlight horizontally, highlight vertically ... one person ... the others keep them
//   collapsed". It was: every person open, the list scrolled to its end, the announcements in a state outlined as ROWS up to that state's column)
//   9 conclusion   · the closing title
// Pure: no React, no Remotion (the names of the board's rows are the section's: components/sections/BroadcastStage.jsx `BROADCAST_ROWS`).
import {CUT_FPS, CUT_H, CUT_W, M, POP, POST, clamp, clock, cursorPlan, cutMaker, mix, prog, story, voiceOf} from './cutCore.mjs';
import {CARD, DEVICE, MID, TR, XF, agingOf, popped, step, tellers, tg} from './sectionCore.mjs';
import {stairsOf} from './boardCore.mjs';
import spec, {ALLERGEN_NOTICE} from '../sections/mass-broadcasting.mjs';

export {CUT_FPS, CUT_H, CUT_W};
export const BROADCAST_CUT_ID = 'MB-Cut'; // (its id in the Remotion project, and where its retyped words are kept: edits.cuts['MB-Cut'])
// WRITTEN IN THE HAND OF AUTOMATED COACHING'S WORDS, AND SIMPLE (lib/remotion/reactiveCut.mjs says the hand): the title says what should be, is there from the first frame and is
// underlined in yellow word by word with the voice; the narrator reads the title as written, then one plain sentence a scene, third person, about ten everyday words; a label
// names the benefit (or the state); the film ends on a closing title of two lines, typed in the middle, never fading.
export const TITLE_WORDS = {lines: ['Announcements Should Be Understood', 'By Every Recipient'], mark: {all: true, kind: 'underline'}};
export const BOARD = {w: CUT_W, h: 744}; // a web page, edge to edge, from the picture's top to the band of the words (its straight edge, y 744)

// ---- the announcement, its sender and the people it goes to (the section's own: components/sections/BroadcastStage.jsx; the faces: components/sections/parts.jsx `AVATAR`) ----
export const SENDER = 'Maria L';
export const PEOPLE = [
  {id: 'anna', name: 'Anna F', src: '/avatars/02.png'}, {id: 'ben', name: 'Ben R', src: '/avatars/03.png'}, {id: 'carla', name: 'Carla M', src: '/avatars/04.png'},
  {id: 'leo', name: 'Leo T', src: '/avatars/01.png'}, {id: 'dan', name: 'Dan K', src: '/avatars/05.png'},
];
const OPENER = 2;                       // who opens hers in her phone: Carla M (the middle row: the arrow from her copy to the phone is level)
export const LATE = ['ben', 'dan'];     // who has not confirmed: their copies stay Open, and raise the ticket (exported for the mobile film's own places: components/remotion/BroadcastCut.jsx)
const ANN = {kind: 'Media', points: null, title: 'New Allergen Policy', date: '10-20-26', time: '09:00 AM'};
// the mission as it is opened in the phone (SectionParts `LessonMission`): three lessons, one a screen: the document (the policy's text, read aloud as a text lesson is), a
// video (the shelving clip the site has: public/demo-quality/shelving-training.mp4), the quiz (the section's own statements: the first two are the right ones)
const VIDEO = {src: '/demo-quality/shelving-training.mp4', poster: '/demo-quality/shelving.png', length: 45, bar: 4}; // (`bar`: its play bar runs through in this many real seconds, a time-lapse of the playback)
const MISSION = {category: 'Announcements', location: 'Main Street / All Staff', date: `${ANN.date} ${ANN.time}`, description: 'Please read and watch the following carefully, in order to pass the quiz:',
  rows: [{id: 'doc', kind: 'audio', label: 'Allergen Policy', seconds: 20}, {id: 'video', kind: 'video', label: 'Storing Allergens Apart', seconds: VIDEO.length}, {id: 'quiz', kind: 'quiz', label: 'Quiz', seconds: 10}],
  question: '1. What does the new allergen policy require?', hint: '*select multiple options', options: spec.lessonTopics.allergens.statements, right: [0, 1], submit: 'Submit & Close'};
const TICKET = {kind: 'Ticket', title: 'Confirmation Delay', responses: 2, response: 'Ben R and Dan K have not confirmed the New Allergen Policy.', location: 'Main Street - Training', who: null, exec: null, tone: 'green', date: ANN.date, time: '09:30 AM'};
const mmss = n => `${String(Math.floor(n / 60)).padStart(2, '0')}:${String(Math.floor(n % 60)).padStart(2, '0')}`;

// ---- the words: {id: [label, lines]} (retyped: edits.cuts['MB-Cut'], lib/remotion/cutWords.mjs). The label two or three words, the sentence two short lines, never more ----
const SAYS = {
  document: ['Any document', ['An Announcement Can', 'Include A Document']],
  video: ['Any video', ['It Can Also', 'Include A Video']],
  confirm: ['Confirmed understanding', ['A Quiz Confirms Each', "Person's Understanding"]],
  delays: ['Delay alerts', ['Confirmation Delays', 'Alert The Sender']],
  dashboards: ['Live dashboards', ['Every Announcement', 'Is Monitored Live']],
  // (the three states are a person's ANNOUNCEMENTS now, one person opened: the words say which, as the narrator's do; they said who: the user, 2026-11-23)
  notReviewed: ['Open', ['Which Announcements', 'Are Still Open']],
  reviewing: ['Claimed', ['Which Have', 'Been Claimed']],
  understood: ['Closed', ['And Which Are', 'Closed And Understood']],
};
// the closing title, typed like the opening one; its id is `conclusion` (retyped under it, its narrator's line under 'conclusion:voice')
export const CLOSING_WORDS = ['Taskmaverick Confirms Announcements', 'Are Received And Understood'];
// What the NARRATOR says, line by line (the layout `NARRATOR`, the look `remotion-narrator`): he reads the title as written, then one plain sentence a scene. A sentence stays
// as long as he talks, and its action is played in the time his line takes (lib/remotion/cutCore.mjs `story`, `FIT`). Change a line here, or retype it on the Titles panel
// ('<id>:voice'), then make the voice again (`npm run gen:voice -- --layout narrator --video mass-broadcasting-v2`).
export const NARRATION = {
  title: "Announcements Should Be Understood By Every Recipient",
  // (three lines made longer, 2026-11-23: with the first ones, 1.7 to 3.5 s long, their scenes, which have a lot to do, were played 1.9 to 2.5 times their speed (`FIT`); a
  // scene that is rushed is fixed by its narrator's line, not by the code. The third is in the user's own words for Automated Coaching's quiz)
  document: "An announcement can be sent to everyone at once, with a document",
  video: "The same announcement can also include a video",
  confirm: "Passing a quiz can be required, to confirm receipt and understanding",
  delays: "Confirmation delays can alert the sender",
  dashboards: "Dashboards can monitor every announcement, live",
  notReviewed: "Which announcements are still open",
  reviewing: "Which have been claimed",
  understood: "And which are closed, and understood",
  conclusion: "Taskmaverick confirms announcements are received, and understood.",
};

// ---- the speeds of its own (the others: sectionCore) ----
const ROWS_IN = 0.9;    // the rows of the person that opens on the board, one after the other (all in by then)
const RATE = 2000;      // a timer that waits, fast: orange in under a second, red in under two (sectionCore `agingOf`)
const SEEN = 0.5;       // what just happened (red timers) is seen before what it raises
const PHONE_IN = 0.45;  // the phone popping in
const CLEAR = 0.42;     // the tree is this long into its glide to the left when the phone pops where it was
const PLAYS = 0.9;      // the clip is seen playing this long before the words go (it plays on until it is swiped away)
const PRESS = 0.5, TAP = 0.3; // Claim, a card or Submit & Close seen pressed; a lesson's play seen pressed

// ---- where things stand (stage px; lib/remotion/sectionCore.mjs) ----
// THE TREE: the announcement's card (first alone in the middle, `ALONE_K` times the board's; then `k` times, at the tree's left), a bus `bus` px at its right, the five copies
// (`ck` times the board's, one under the other, `pitch` apart, the third level with the announcement) and each one's face at its card's right. The tree is centered in the room
// by itself (`alone`: its left), then stands at the left (`left`) of what comes at its right: THE PHONE a copy is opened in (`phone`: the product's, as tall as the room over
// the words allows, 28 px over and under it), then the ticket the late copies raise (`ticket`), in the phone's place
const ALONE_K = 1.3, ANN_K = 1.15, COPY_K = 0.82, PITCH = 124, BUS = 56, FEED = 64, FACE = 60, FACE_GAP = 16, PAD = 12, EDGE = 5, GAP = 96, TICKET_K = 1.1;
export const TREE = (() => {
  const aw = CARD.w * ANN_K, ah = CARD.h * ANN_K, cw = CARD.w * COPY_K, ch = CARD.h * COPY_K, copy = aw + BUS + FEED, face = copy + cw + FACE_GAP, w = face + FACE;
  const pk = (BOARD.h - 56) / DEVICE.h, pw = DEVICE.w * pk, alone = Math.round(MID.x - w / 2), left = Math.round(MID.x - (w + GAP + pw) / 2), side = left + w + GAP;
  const th = CARD.ticket * TICKET_K;
  return {k: ANN_K, aw, ah, ck: COPY_K, cw, ch, bus: aw + BUS, copy, face, s: FACE, w, alone, left, pitch: PITCH, pad: PAD, edge: EDGE,
    phone: {x: side, y: 28, k: pk, w: pw, h: DEVICE.h * pk}, ticket: {x: side, y: MID.y - th / 2, k: TICKET_K, h: th}, rail: side - 44};
})();
const rowMid = i => MID.y + (i - OPENER) * PITCH; // the middle of copy `i`: where its arrow ends, what its face is centered on
// a face on a phone, over its island (as Automated Coaching's and Reactive Training's are): the island's middle, down from the phone's top, in the phone's own px; its size there
export const FACE_ON = {island: DEVICE.bezel + 12 + 17.5, size: 86};
const DROP = 12; // a face stands this much over its card's middle: its name is under it, and the two are centered on the card together

// ---- what the cursor presses and what is outlined: each layer says its name (`data-rc-layer`, SectionParts.jsx `Layer`); a card is named by its id ----
export const OPENED = 'anna'; // the one person the cursor opens on the board (declared here: `P` names her row)
const P = {
  copy: id => tg('tree', `copy-${id}`), ticket: tg('tree', 'ticket'),
  claim: tg('phone', 'claim'), docText: tg('phone', 'lesson-doc-text'), play: tg('phone', 'lesson-video-play'),
  tick: i => tg('phone', `lesson-quiz-s${i}`), submit: tg('phone', 'lesson-quiz-submit'),
  person: tg('page', `person-${OPENED}`), // the person the cursor opens on the board (the toggle is at the left of the name)
  screen: '[data-rc-layer="phone"] .rc-lsn-window', // the mission's screen in the phone, which does not move (its lessons slide in it): what the cursor swipes, from its center
};
// ---- THE FILM'S OWN PERSONAL BOARD (the rows of components/sections/MonitoringStage.jsx `OverviewBoard`, as data; the section's slides keep theirs: BroadcastStage.jsx
// `BROADCAST_ROWS`). Twelve people, one row each, EVERY ONE COLLAPSED; the cursor opens ONE, Anna Fischer (the first): her nine announcements, newest first, IN STEPS OF THREE:
// three Open (only their Open timer, green, running), three Claimed (their Claimed timer, green, running; how long they had waited, orange or red), three Closed (both stopped,
// orange or red; their Duration gray, their Closed At). The first of the Closed ones is the film's own announcement. Its "now" is 11:32 AM ----
const BOARD_PEOPLE = [['anna', 'Anna Fischer', 3, 3, 3], ['ben', 'Ben Rivera', 4, 1, 2], ['carla', 'Carla Mendes', 1, 0, 6], ['leo', 'Leo Tran', 2, 2, 3], ['dan', 'Dan Kowalski', 5, 0, 1], ['emily', 'Emily Carter', 0, 1, 6],
  ['james', 'James Miller', 2, 0, 5], ['sarah', 'Sarah Wilson', 1, 1, 5], ['michael', 'Michael Davis', 3, 0, 4], ['nina', 'Nina Patel', 0, 0, 7], ['omar', 'Omar Haddad', 2, 1, 4], ['priya', 'Priya Nair', 1, 0, 6]];
const DAY = '10/20/2026', g = t => [t, 'green'], or = t => [t, 'orange'], rd = t => [t, 'red'], o = t => [t, 'outline'], gr = t => [t, 'gray'];
// (SHORT NAMES, ONE LINE EACH: the user, 2026-11-23, with a picture of the mobile film's board where half the names were on two lines: "can you make these names smaller for one line
// on all of course". The names are the film's own, so the horizontal and the vertical film have the same ones. An announcement's name has about 17 letters of room on the mobile board
// (components/remotion/CompactBoard.jsx): keep a new one that short)
const SENT = [
  {id: 'parking', name: 'Parking Changes', state: 'Open', time: '11:20 AM', open: g('00:12:53'), duration: o('00:12:53')},
  {id: 'uniform', name: 'Uniform Policy', state: 'Open', time: '11:10 AM', open: g('00:22:53'), duration: o('00:22:53')},
  {id: 'schedule', name: 'Schedule Change', state: 'Open', time: '11:00 AM', open: g('00:32:53'), duration: o('00:32:53')},
  {id: 'closing', name: 'Closing Routine', state: 'Claimed', time: '10:40 AM', open: or('00:24:10'), claimed: g('00:28:43'), duration: o('00:52:53')},
  {id: 'menu', name: 'Menu Board Update', state: 'Claimed', time: '10:15 AM', open: or('00:38:20'), claimed: g('00:39:33'), duration: o('01:17:53')},
  {id: 'delivery', name: 'Delivery Times', state: 'Claimed', time: '09:40 AM', open: rd('01:10:05'), claimed: g('00:42:48'), duration: o('01:52:53')},
  {id: 'allergen', name: ANN.title, short: 'Allergen Policy', state: 'Closed', time: '09:00 AM', open: or('00:16:20'), claimed: or('00:21:45'), duration: gr('00:38:05'), closed: '09:38 AM'},
  {id: 'shelving', name: 'Shelving Rules', state: 'Closed', time: '08:30 AM', open: rd('00:52:10'), claimed: or('00:17:30'), duration: gr('01:09:40'), closed: '09:39 AM'},
  {id: 'hygiene', name: 'Hand Hygiene', state: 'Closed', time: '08:00 AM', open: or('00:28:05'), claimed: rd('00:49:15'), duration: gr('01:17:20'), closed: '09:17 AM'},
];
const idsOf = state => SENT.filter(a => a.state === state).map(a => a.id);
export const STEPS = {open: idsOf('Open'), claimed: idsOf('Claimed'), closed: idsOf('Closed')};
// The board's rows: every person collapsed; `opened`: Anna Fischer's announcements under her (given unfolded: the film unfolds them by the clock, BoardParts `RowsFold`)
export function broadcastRows(opened = false) {
  return BOARD_PEOPLE.flatMap(([id, label, open, claimed, closed], index) => {
    const mine = opened && id === OPENED, person = {kind: 'person', id, index, label, count: open + claimed + closed, totals: {open, claimed, closed}, open: mine};
    if (!mine) return [person];
    return [person, ...SENT.map((a, i) => ({kind: 'item', shallow: true, id: a.id, index: i, name: a.name, short: a.short, state: a.state, triggered: `${DAY} ${a.time}`, by: a.state === 'Open' ? null : label, type: 'Media', position: 'Staff',
      closed: a.closed ? `${DAY} ${a.closed}` : null, open: a.open, claimed: a.claimed, duration: a.duration, folded: false}))];
  });
}

// ---- the cut, made from its words ----
// words: {key: text}: a sentence's id, '<id>:kicker' or 'title' -> its lines ('\n'). -> the cut: its beats (`B`), its words (`captions`, `title`), its length (`seconds`, `frames`) and what
// follows the time: `stateAt` (every piece of the picture, where it is and what it shows), `boardMarksAt` (the outlines of the board's rows), `marksAt` (the others), `cursorAt`, `artAt`.
// `layout`: none, or `NARRATOR` (lib/remotion/cutCore.mjs): the same film with the narrator's voice
function build(words, {layout = null} = {}) {
  const st = story(words, {title: TITLE_WORDS, slide: true, ...voiceOf(BROADCAST_CUT_ID, layout, NARRATION)}), {B, captions, mark} = st;
  const {hand, click, swipe, leave, finish: handDone} = cursorPlan();
  const {say, next, last, acted, shown, read} = tellers(st, SAYS);
  // the title is there from the first frame, its words underlined in yellow as the narrator reads it (Automated Coaching's title)
  st.title.still = true;
  B.mark = 0.9;
  // the board's highlights, every dashboard's way (lib/remotion/boardCore.mjs): a column whole, from its title down to her last announcement, left to right, the list going
  // down three rows between two
  const stairs = stairsOf({shown, last: SENT.at(-1).id});

  // 1 · the announcement's card comes in as the title goes. Once the words are written it is SENT: it glides to the left and the five copies pop at its right, one after the
  // other; the cursor presses Carla M's: the tree glides to the left, her phone pops at its right and the announcement opens in it; the cursor presses Claim: the screen slides
  // to its first lesson, the document, outlined
  B.board = B.titleOut + 0.15;
  const doc = say('document', B.board + TR * 0.55);
  B.send = Math.max(doc.written, B.board + TR);
  B.posts = PEOPLE.map((_, i) => B.send + M + i * POST.each); // (once the card is at the tree's left)
  B.openCopy = click(B.posts.at(-1) + 0.1, P.copy(PEOPLE[OPENER].id));
  B.pops = B.openCopy + CLEAR;
  B.missionIn = B.pops + 0.3;
  B.claim = click(B.missionIn + XF, P.claim);
  leave();
  B.toDoc = B.claim + 0.12;
  B.docMark = B.toDoc + M + 0.1;
  acted(doc, B.docMark + 0.6);
  mark(B.docMark, doc.until, [P.docText], 8);
  // 2 · THE CURSOR SWIPES UP FROM THE CENTER OF THE SCREEN (the user, 2026-11-20: "always swipe up from center on all of the videos"): the video; it presses its play once
  // the swipe is done; the clip plays, and goes on playing until it is swiped away (the next sentence's swipe: `B.toQuiz`)
  const video = say('video', next(doc));
  B.toVideo = swipe(video.written, M, P.screen);
  B.play = click(B.toVideo + M, P.play);
  leave();
  acted(video, B.play + PLAYS);
  // 3 · it swipes up again: the quiz; it ticks the right statements, one after the other (Submit & Close turns blue), and presses it: her copy is Closed. The phone goes (her
  // face comes back to her card's right); Anna F's and Leo T's copies, claimed meanwhile, close one after the other; the three closed copies, outlined
  const confirm = say('confirm', next(video));
  B.toQuiz = swipe(confirm.written, M, P.screen);
  B.ticks = [];
  MISSION.right.forEach((i, n) => B.ticks.push(click(n ? B.ticks[n - 1] + 0.2 : B.toQuiz + M, P.tick(i)))); // (the first: once the swipe is done)
  B.submit = click(B.ticks.at(-1) + 0.3, P.submit);
  leave();
  B.done = B.submit + 0.4;
  B.phoneOut = B.done + 0.25;
  // (who claims and who closes, when: Carla M by the cursor; Anna F and Leo T by themselves, on their own phones, which are not shown. Not on `B`: its values are seconds)
  const claims = {carla: B.claim, anna: B.pops, leo: B.claim + 0.5}, closes = {carla: B.done, anna: B.done + 0.3, leo: B.done + 0.6};
  B.closed = closes.leo;
  B.closedMark = B.closed + 0.35;
  shown(confirm, B.closedMark);
  mark(B.closedMark, confirm.until, PEOPLE.filter(p => !LATE.includes(p.id)).map(p => P.copy(p.id)), 6);
  // 4 · Ben R's and Dan K's copies are still Open: from the last word their timers run fast to red; then the Confirmation Delay ticket pops at their right, in the phone's
  // place, a purple line from each of the two to it; outlined
  const delays = say('delays', next(confirm));
  const late = agingOf({real: st.realAt, pop: B.posts[1], tick: delays.written, rate: RATE});
  B.late = late.red;
  B.ticket = B.late + SEEN;
  shown(delays, B.ticket + M);
  mark(B.ticket + M, delays.until, [P.ticket], 6);
  // 5 · the Personal Board comes in over the tree, edge to edge, every person collapsed; once the words are written the cursor opens ONE person, Anna Fischer (the toggle at the
  // left of her name): her nine announcements unfold, the others stay collapsed
  const dashboards = say('dashboards', next(delays));
  B.web = dashboards.at;
  B.openPerson = click(Math.max(dashboards.written, B.web + XF), P.person, {x: 0.05, y: 0.5});
  leave();
  acted(dashboards, B.openPerson + Math.max(M, ROWS_IN) + 0.1);
  // 6 to 8 · THE PAGE STAYS: her three Open announcements, a vertical block in the Open column with its title; the list goes down three rows: the three Claimed ones, at the
  // same level; three rows again: the three Closed ones, in Closed At (nothing is outlined before the narrator says it: each starts with its own sentence)
  const notReviewed = say('notReviewed', next(dashboards));
  stairs.step(notReviewed, notReviewed.written, 'open', STEPS.open);
  const reviewing = say('reviewing', next(notReviewed));
  stairs.step(reviewing, reviewing.written, 'claimed', STEPS.claimed);
  const understood = say('understood', next(reviewing));
  stairs.step(understood, understood.written, 'closed', STEPS.closed);
  // 9 · THE CLOSING TITLE: the picture goes with the words before it, and the title is typed in the middle as the opening one is (`closing`); the film ends on it (`stays`)
  B.artOut = st.until(understood);
  const conclusion = st.say('conclusion', '', CLOSING_WORDS, next(understood) + 0.25);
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
  const T = TREE, opener = PEOPLE[OPENER];
  const since = (t, at) => Math.max(0, told.since(t, at)); // (REAL seconds: a timer ticks a second a second whatever the speed its scene is played at)
  const after = (t, at) => clamp((popped(t, at) - 0.4) / 0.6);      // an arrow comes after what it goes to
  const drawn = (t, at) => clamp((t - at - 0.12) / 0.5);            // a line drawn out of a card to what comes, once that has begun to pop
  const bump = (t, at) => 1 + 0.16 * (prog(t, at - 0.15, 0.3) - prog(t, at + 0.45, 0.3)); // a timer's pill pops once as its card is closed
  const during = (t, at, d = PRESS) => t >= at && t < at + d;
  // a copy's card at `t`: Open (its Timer running from its pop), Claimed (its execution timer too), Closed (gray, both stopped); the two late ones age to red. ITS PERSON IS NOT
  // ON IT: a face at its right
  const copyOf = (p, i, t) => {
    const born = B.posts[i], base = {...ANN, who: null};
    if (LATE.includes(p.id)) { const s = late.seconds(t); return {mission: {...base, exec: null, pill: clock(s), tone: late.tone(s)}, pill: late.pillPop(t)}; }
    const claimAt = claims[p.id], closeAt = closes[p.id], claimed = t >= claimAt, closed = t >= closeAt, now = closed ? closeAt : t;
    return {mission: {...base, exec: claimed ? clock(since(now, claimAt)) : null, pill: clock(since(now, born)), tone: closed ? 'gray' : 'green'}, pill: bump(t, closeAt)};
  };
  // the announcement opened in the phone, as the real software pages a Media mission (SectionParts `LessonMission`): its page of lessons with Claim, then one lesson a screen
  function missionAt(t) {
    if (t < B.missionIn) return null;
    const claimed = t >= B.claim, now = Math.min(t, B.done), rolled = since(Math.min(t, B.toQuiz), B.play), playing = t >= B.play && t < B.toQuiz;
    return {op: prog(t, B.missionIn, XF), category: MISSION.category, title: ANN.title, location: MISSION.location, date: MISSION.date, description: MISSION.description, language: 'ES',
      state: claimed ? 'claimed' : 'open', claiming: during(t, B.claim), page: prog(t, B.toDoc, M) + prog(t, B.toVideo, M) + prog(t, B.toQuiz, M),
      rows: MISSION.rows.map(r => ({id: r.id, kind: r.kind, label: r.label, meta: mmss(r.seconds)})), estimated: mmss(MISSION.rows.reduce((n, r) => n + r.seconds, 0)),
      pill: clock(since(now, B.posts[OPENER])), exec: clock(since(now, B.claim)),
      lessons: [
        {id: 'doc', kind: 'audio', title: MISSION.rows[0].label, text: ALLERGEN_NOTICE.join(' '), length: MISSION.rows[0].seconds, played: 0, playing: false},
        {id: 'video', kind: 'video', title: MISSION.rows[1].label, src: claimed ? VIDEO.src : null, poster: VIDEO.poster, length: VIDEO.length, played: clamp(rolled / VIDEO.bar) * VIDEO.length, clip: rolled,
          playing, pressed: during(t, B.play, TAP)},
        {id: 'quiz', kind: 'quiz', title: MISSION.rows[2].label, question: MISSION.question, hint: MISSION.hint, submit: MISSION.submit,
          options: MISSION.options.map((text, i) => ({text, on: MISSION.right.includes(i) && t >= B.ticks[MISSION.right.indexOf(i)]})), ready: t >= B.ticks.at(-1), pressed: during(t, B.submit, 0.3)},
      ]};
  }
  const grown = p => mix(0.9, 1, POP(p)); // (a phone that pops in: from a little smaller, about its middle)
  function stateAt(t) {
    // 1 to 4 · the tree: the announcement (alone in the middle, then at the tree's left), the copies and their faces, the lines from the one to the five; it stands in the
    // middle by itself, then at the left of the phone (and stays there for the ticket); all of it goes as the Personal Board comes
    const sent = step(t, B.send), left = step(t, B.openCopy), here = 1 - prog(t, B.web, XF), x0 = mix(T.alone, T.left, left), k = mix(ALONE_K, T.k, sent);
    const ax = mix(MID.x - (CARD.w * ALONE_K) / 2, x0, sent), ay = MID.y - (CARD.h * k) / 2;
    const out = prog(t, B.phoneOut, XF), goes = step(t, B.openCopy + 0.05) * (1 - step(t, B.phoneOut)); // (her face: to the phone's island and back)
    const pin = clamp((t - B.pops) / PHONE_IN), g = grown(pin), phoneAt = {x: T.phone.x + (T.phone.w * (1 - g)) / 2, y: T.phone.y + (T.phone.h * (1 - g)) / 2, k: T.phone.k * g};
    const onIsland = (() => { const s = FACE_ON.size * phoneAt.k; return {x: phoneAt.x + (DEVICE.w * phoneAt.k - s) / 2, y: phoneAt.y + FACE_ON.island * phoneAt.k - s / 2, s}; })();
    const copies = PEOPLE.flatMap((p, i) => (t >= B.posts[i] ? [{id: `copy-${p.id}`, name: p.name, x: x0 + T.copy, y: rowMid(i) - T.ch / 2, k: T.ck, pop: popped(t, B.posts[i]), ...copyOf(p, i, t)}] : []));
    const faces = PEOPLE.flatMap((p, i) => {
      if (t < B.posts[i]) return [];
      const at = {x: x0 + T.face, y: rowMid(i) - T.s / 2 - DROP, s: T.s}, f = i === OPENER ? goes : 0;
      return [{id: p.id, name: p.name, src: p.src, x: mix(at.x, onIsland.x, f), y: mix(at.y, onIsland.y, f), s: mix(at.s, onIsland.s, f), pop: popped(t, B.posts[i]), label: 1 - f}];
    });
    const ticketOn = t >= B.ticket;
    const tree = {
      op: here,
      from: {x: ax, y: ay - 22, text: `From ${SENDER}`},
      announcement: {id: 'announcement', x: ax, y: ay, k, mission: {...ANN, who: null, exec: null, pill: clock(since(t, B.board)), tone: 'green'}},
      // the lines from the one card to the five: out of its right edge, along the bus, into each copy's left edge, each drawn as its copy pops
      feeds: PEOPLE.map((p, i) => ({id: `to-${p.id}`, from: [x0 + T.aw + T.pad, MID.y], via: x0 + T.bus, to: [x0 + T.copy - T.pad, rowMid(i)], p: drawn(t, B.posts[i])})).filter(l => l.p > 0),
      copies, faces,
      // her copy opened in the phone: an arrow from the copy to it (her face has gone to the phone's island)
      link: {id: 'opens', from: [x0 + T.copy + T.cw + T.pad, rowMid(OPENER)], to: [T.phone.x - T.edge - T.pad, rowMid(OPENER)], op: after(t, B.pops + 0.2) * (1 - out)},
      // the late copies and the ticket they raise: a line from each one's face along a rail into the ticket's left edge
      delays: ticketOn ? PEOPLE.flatMap((p, i) => (LATE.includes(p.id) ? [{id: `late-${p.id}`, from: [x0 + T.face + T.s + T.pad, rowMid(i) - DROP], via: T.rail, to: [T.ticket.x - T.pad, MID.y], p: drawn(t, B.ticket)}] : [])).filter(l => l.p > 0) : [],
      ticket: ticketOn ? {id: 'ticket', x: T.ticket.x, y: T.ticket.y, k: T.ticket.k, pop: popped(t, B.ticket), mission: {...TICKET, pill: clock(since(t, B.ticket))}} : null,
      to: {x: T.ticket.x, y: T.ticket.y - 22, op: ticketOn ? popped(t, B.ticket) : 0, text: `To ${SENDER}`},
    };
    // 1 to 3 · the phone her copy is opened in: it pops at the tree's right, her Personal Board with the announcement on it, then the announcement opened over it; it goes once
    // the quiz is sent
    const claimed = t >= B.claim, mine = copies.find(c => c.id === `copy-${opener.id}`);
    const phone = {op: clamp(pin / 0.6) * (1 - out) * here, ...phoneAt, name: opener.name,
      tabs: [{label: `Open - ${claimed ? 0 : 1}`, active: !claimed}, {label: `Claimed - ${claimed ? 1 : 0}`, active: claimed}, {label: 'Closed - 0'}],
      card: mine ? {title: ANN.title, pill: mine.mission.pill} : null, mission: missionAt(t)};
    // 5 to 8 · the Personal Board: its timers `elapsed` s on, where its list is
    const page = {op: prog(t, B.web, XF), elapsed: Math.floor(since(t, B.web)), opened: t >= B.openPerson, fold: {open: prog(t, B.openPerson, M), rows: clamp((t - B.openPerson) / ROWS_IN)}, scroll: stairs.scrollAt(t)};
    return {tree, phone, page};
  }
  return {
    words, layout, fps: CUT_FPS, B, captions, scenes: [], marks: st.marks, hand, title: st.title, ui: st.ui, seconds: told.realAt(B.total), frames: Math.ceil(told.realAt(B.total) * CUT_FPS),
    ...told, cursorAt, stateAt, boardMarksAt: stairs.marksAt,
  };
}

// The cut made from these words (the same object for the same words: a few are kept)
export const makeBroadcastCut = cutMaker(build);
