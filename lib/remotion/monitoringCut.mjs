// Live Monitoring, the Remotion cut (the user, 2026-11-18: "make the dynamic testing and live monitoring videos using remotion"; written, NOT played or rendered). It is the look `remotion`
// of lib/storyboardVariations.mjs on the board live-monitoring-v2: on the All videos page that board then plays THIS film in Remotion's Player (components/StoryboardRemotionCut.jsx), and the
// Remotion project D:\Documents\Saas\videos renders it to an MP4 (composition LM-Cut, LM-Cut-Narrator). The art is components/remotion/MonitoringCut.jsx: the web app's Overview › Personal
// Board as the section's videos draw it (components/sections/MonitoringStage.jsx, in its `bare` way), then the lesson's own card and the alert ticket it raises, set by THIS file as a
// function of the time, so a frame is the same in the Player and in a render.
//
// THE BOARD IS THE PERSONAL BOARD (the user, 2026-11-20: "in live monitoring, we should show the personal board, it's the one that has the lessons not courses"): Overview ›
// Personal Board › Running, grouped by person, a person's lessons under their group "Organization Missions".
// ONE PERSON OPENED, THE COLUMNS HIGHLIGHTED IN STEPS (the user, 2026-11-23, with a picture of this film's one lesson outlined ACROSS the board: "do not highlight horizontally,
// highlight vertically, and also for live monitoring highlight only missions in one person not showing the others so one person one location that you should expand, the others
// keep them collapsed when saying Managers can see who is currently training then open one person for the next sentence don't make it confusing"; written, NOT looked at or
// played). The way is every dashboard's now (lib/remotion/boardCore.mjs says it whole):
//   - EVERY PERSON IS COLLAPSED at first: eleven people, one row each, their counts of Open and Claimed lessons. "Who is training": the three who have a lesson claimed, their
//     names outlined together, one under the other
//   - then THE CURSOR OPENS ONE PERSON (Anna Fischer, the first): her group and its ten lessons unfold; the others stay collapsed to the end
//   - her lessons are IN STEPS OF THREE (`ROWS`, the film's own board; the section's slides keep theirs): three Open, three Claimed, three Closed, newest first, and under them
//     the one that has waited too long. Each state is a VERTICAL block of three in its column, with the column's title: Open; the list goes down three rows; Claimed, at the
//     same level; three rows again; Closed At; then, the list still, the Duration of those three
//   - THE HIGHLIGHT IS THE WHOLE COLUMN, one outline from its title down to her last lesson, not only the three of its step (the user, the same day, drawing it in red on a
//     picture of the first version: "highlight the whole thing not just three missions same for others"); "a block" below means that column
//   - in a column the three timers of its step are green, the ones under them orange or red (how long a claimed or a closed lesson had waited, how long a closed one took)
// It was: the list scrolled to Ben Rivera's rows, every person open, the lessons in a state outlined as ROWS up to that state's column (the CEO's way of 2026-10-20), a lesson
// closed while it was shown. Nothing was clicked: there was no cursor.
// Told with the tellers, the speeds and the cards the section films share (lib/remotion/sectionCore.mjs, components/remotion/SectionParts.jsx):
//   - the words SLIDE (`story(words, {slide: true})`); NEVER MORE THAN TWO LINES of words on top of each other (`SAYS`: not the narration's, which the board's slides still say,
//     lib/sections/live-monitoring.mjs)
//   - the CEO's rule (2026-10-20: big boards go edge to edge, the words at the bottom): ONE page, 1600 px across the picture from its top to the band, every sentence in the band
//   - THINGS WORK: every timer on the board runs a second a second by the timer rules (an Open lesson's Open timer, a Claimed lesson's Claimed timer, their Duration)
//   - one speed (a move 0.76 s on Easy Ease 70%)
//   1 who        · the board comes in edge to edge as the title goes, every person collapsed: the three who are training (a lesson claimed), outlined together
//   2 pending    · the cursor opens Anna Fischer: her lessons unfold; the three Open ones, a block in the Open column, with its title
//   3 process    · the list goes down three rows; the three Claimed ones, a block in the Claimed column at the same level, with its title
//   4 completed  · three rows again; the three Closed ones, a block in Closed At, with its title
//   5 duration   · the list still: their Duration, a block in that column, with its title
//   6 alert      · Cash Drawer Setup, right under them, has waited too long: its Open timer, red, outlined on the board; then the camera goes on (the board goes off to the left,
//                  fading): that lesson's own card (its timer red, going on) at the left and the Performance Delays ticket popping at its right, a purple arrow from the lesson to
//                  it, outlined (`CHAIN`)
//   7 conclusion · the closing title
// ONE thread: Anna Fischer's lessons, and the one that waits too long, Cash Drawer Setup. Pure: no React, no Remotion.
import {CUT_FPS, CUT_H, CUT_W, M, clamp, clock, cursorPlan, cutMaker, prog, story, voiceOf} from './cutCore.mjs';
import {CARD, MID, SHOW, TR, chainLayout, popped, step, tellers, tg} from './sectionCore.mjs';
import {stairsOf} from './boardCore.mjs';

export {CUT_FPS, CUT_H, CUT_W};
export const MONITORING_CUT_ID = 'LM-Cut'; // (its id in the Remotion project, and where its retyped words are kept: edits.cuts['LM-Cut'])
// WRITTEN IN THE HAND OF AUTOMATED COACHING'S WORDS, AND SIMPLE (the user, 2026-11-20, once Reactive Training had been rewritten that way: "do the same for all three next
// videos"; checked as data in node, NOT looked at or played): the title says what should be, is there from the first frame and is underlined in yellow word by word with the
// voice; the narrator reads the title as written, then one plain sentence a scene, third person, what the software can do, about ten everyday words (never "you", no
// question, no full stop but the closing title's); a label names the benefit; the film ends on a closing title of two lines, typed in the middle, never fading.
export const TITLE_WORDS = {lines: ['Training Should Be Monitored', 'Live, From Anywhere'], mark: {all: true, kind: 'underline'}};
export const BOARD = {w: CUT_W, h: 744}; // the page, edge to edge, from the picture's top to the band of the words (its straight edge, y 744)

// ---- THE FILM'S OWN BOARD (the rows of components/sections/MonitoringStage.jsx `OverviewBoard`, as data: a row is named by its id). Its "now" is 08:36 AM ----
// Eleven people, one row each; the first three have a lesson claimed: they are training
const PEOPLE = [['anna', 'Anna Fischer', 3, 3], ['ben', 'Ben Rivera', 1, 1], ['carla', 'Carla Mendes', 2, 1], ['leo', 'Leo Tran', 2, 0], ['dan', 'Dan Kowalski', 0, 0], ['emily', 'Emily Carter', 1, 0],
  ['james', 'James Miller', 0, 0], ['sarah', 'Sarah Wilson', 3, 0], ['michael', 'Michael Davis', 0, 0], ['nina', 'Nina Patel', 1, 0], ['omar', 'Omar Haddad', 0, 0]];
export const OPENED = 'anna';                    // the one person the cursor opens
export const TRAINING = ['anna', 'ben', 'carla']; // who is training right now (a lesson claimed), one under the other at the top of the list
const DAY = '10/20/2026', g = t => [t, 'green'], or = t => [t, 'orange'], rd = t => [t, 'red'], o = t => [t, 'outline'], gr = t => [t, 'gray'];
// Her lessons, newest first (Triggered at, going down), IN STEPS OF THREE: Open (only their Open timer, green, running), Claimed (their Claimed timer, green, running; how long
// they had waited, orange or red), Closed (both stopped, orange or red; their Duration gray, their Closed At); then the one still Open since 06:10 AM, red
// (SHORT NAMES, ONE LINE EACH: the user, 2026-11-23, with a picture of the mobile film's board where half the names were on two lines: "can you make these names smaller for one line
// on all of course". The names are the film's own, so the horizontal and the vertical film have the same ones. A lesson's name has about 15 letters of room on the mobile board
// (components/remotion/CompactBoard.jsx): keep a new one that short)
const LESSONS = [
  {id: 'knife', name: 'Knife Safety', state: 'Open', time: '08:33 AM', type: 'Media', open: g('00:03:25'), duration: o('00:03:25')},
  {id: 'lifting', name: 'Lifting Safely', state: 'Open', time: '08:31 AM', type: 'Media', open: g('00:05:12'), duration: o('00:05:12')},
  {id: 'fire-exits', name: 'Fire Exit Drill', state: 'Open', time: '08:28 AM', type: 'Task', open: g('00:08:40'), duration: o('00:08:40')},
  {id: 'allergens', name: 'Allergens', state: 'Claimed', time: '08:05 AM', type: 'Media', open: or('00:22:10'), claimed: g('00:08:21'), duration: o('00:30:31')},
  {id: 'upselling', name: 'Upselling', state: 'Claimed', time: '07:45 AM', type: 'Test', open: or('00:31:45'), claimed: g('00:18:50'), duration: o('00:50:35')},
  {id: 'storage', name: 'Food Storage', state: 'Claimed', time: '07:20 AM', type: 'Test', open: rd('01:04:30'), claimed: g('00:11:02'), duration: o('01:15:32')},
  {id: 'greeting', name: 'Greeting Guests', state: 'Closed', time: '07:10 AM', type: 'Media', open: or('00:36:05'), claimed: or('00:41:44'), duration: gr('01:17:49'), closed: '08:27 AM'},
  {id: 'complaints', name: 'Complaints', state: 'Closed', time: '06:40 AM', type: 'Media', open: rd('01:12:20'), claimed: or('00:21:02'), duration: gr('01:33:22'), closed: '08:13 AM'},
  {id: 'handwashing', name: 'Handwashing', state: 'Closed', time: '06:30 AM', type: 'Media', open: or('00:34:12'), claimed: rd('01:09:30'), duration: gr('01:43:42'), closed: '08:13 AM'},
  // (THE LAST MISSION IS CLAIMED AND CLOSED: the user, 2026-11-23, of the board in both films, where it was still Open, a dash under Claimed and under Closed At in the last row of
  // the columns that are outlined: "the last mission should be claimed and closed on both H AND V". It waited 01:32:40 before anyone claimed it, its Open timer red: still the
  // alert's cause; then 00:41:05 claimed, closed at 08:24 AM. It was Open since 06:10 AM, 02:26:15 and running. `openTarget`: what the film outlines; it also keeps it out of the
  // step of the three Closed ones)
  {id: 'cash-drawer', name: 'Drawer Setup', state: 'Closed', time: '06:10 AM', type: 'Test', open: rd('01:32:40'), claimed: or('00:41:05'), duration: gr('02:13:45'), closed: '08:24 AM', openTarget: 'aged-timer'},
];
const idsOf = state => LESSONS.filter(l => l.state === state && !l.openTarget).map(l => l.id);
export const STEPS = {open: idsOf('Open'), claimed: idsOf('Claimed'), closed: idsOf('Closed')};
// The board's rows: every person collapsed; `opened`: Anna Fischer's group and her lessons under her (given unfolded: the film unfolds them by the clock, BoardParts `RowsFold`)
export function monitoringRows(opened = false) {
  return PEOPLE.flatMap(([id, label, open, claimed], index) => {
    const person = {kind: 'person', id, index, label, count: 1, totals: {open, claimed}, open: opened && id === OPENED};
    if (!(opened && id === OPENED)) return [person];
    return [person, {kind: 'course', id: 'missions', index: 0, label: 'Organization Missions', short: 'Missions', count: LESSONS.length, plain: true, totals: {open, claimed}, folded: false},
      ...LESSONS.map((l, i) => ({kind: 'item', id: l.id, index: i, name: l.name, state: l.state, triggered: `${DAY} ${l.time}`, type: l.type, position: 'Staff', closed: l.closed ? `${DAY} ${l.closed}` : null,
        open: l.open, claimed: l.claimed, duration: l.duration, openTarget: l.openTarget, folded: false}))];
  });
}
// The lesson that has waited too long (its Open timer on the board: 01:32:40, red) on its own card, as it was when the alert was raised, and the ticket it raises (the section's own cards: MonitoringStage.jsx `Alert`)
const AGED = 1 * 3600 + 32 * 60 + 40;
export const LESSON_CARD = {kind: 'Test', points: null, title: 'Drawer Setup', who: null, exec: null, tone: 'red', date: '10-20-26', time: '06:10 AM'};
export const TICKET = {kind: 'Ticket', title: 'Performance Delays', response: 'Drawer Setup has been open for too long.', location: 'Main Street - Training', who: null, exec: null, tone: 'green', date: '10-20-26', time: '08:36 AM'};

// ---- the words: {id: [label, lines]} (retyped: edits.cuts['LM-Cut'], lib/remotion/cutWords.mjs). The label two or three words, the sentence two short lines, never more ----
// (A LESSON IS OPEN, CLAIMED OR CLOSED, the product's three states: the user, 2026-11-20, "there is no pending, it's either open, claimed or closed". The words said pending, in
// process, completed; the sentences' ids still do, as keys)
const SAYS = {
  who: ['Live progress', ['See Who Is Training', 'Right Now']],
  pending: ['Open lessons', ['See Which Lessons', 'Are Still Open']],
  process: ['Claimed lessons', ['See Which Lessons', 'Are Claimed']],
  completed: ['Closed lessons', ['See Which Lessons', 'Are Closed']],
  duration: ['Measured time', ['The Duration Of Each', 'Lesson Is Measured']],
  alert: ['Delay alerts', ['Managers Are Alerted', 'About Long Delays']],
};
// the closing title, typed like the opening one; its id is the old closing sentence's, `conclusion` (retyped under it, its narrator's line under 'conclusion:voice')
export const CLOSING_WORDS = ['Taskmaverick Shows Managers', 'If Training Is Working'];

// ---- the speeds of its own (the others: sectionCore, boardCore) ----
const ROWS_IN = 0.9;                       // the rows of the person that opens, one after the other (all in by then)
const OPENED_IN = Math.max(M, ROWS_IN) + 0.1; // the person is open and her lessons are in: the first block is outlined

// ---- where things stand (stage px; lib/remotion/sectionCore.mjs) ----
// 6 · the chain: the lesson's card, an arrow, the alert ticket, centered in the room over the words
const K = 1.3;
export const CHAIN = chainLayout({leftW: CARD.w * K, k: K, right: 'ticket'});
export const PAN = 520; // the camera's move to the alert: the board goes this far to the left, fading, the lesson's card comes in from that far at the right

// ---- what the cursor presses and what is outlined (the page says its name: data-rc-layer="page"; the cards' layer: "cards", a card named by its id) ----
const P = {
  person: id => tg('page', `person-${id}`), aged: tg('page', 'aged-timer'),
  ticket: tg('cards', 'ticket'),
};

// ---- the cut, made from its words ----
// words: {key: text}: a sentence's id, '<id>:kicker' or 'title' -> its lines ('\n'). -> the cut: its beats (`B`), its words (`captions`, `title`), its length (`seconds`, `frames`) and what
// follows the time: `stateAt` (the board: its timers, who is opened, how far her rows have unfolded, where its list is; the cards), `boardMarksAt` (the outlines on the board),
// `marksAt` (the others), `cursorAt`, `artAt`.
// What the NARRATOR says, line by line (the layout `NARRATOR`, the look `remotion-narrator`; the user, 2026-11-16: "for all videos add a narrator style voice over variation ... the same
// video just with a narrator behind it instead of reading what's on screen", as Increased Efficiency's Variation 10): the screen shows the same words, the voice talks to the viewer about
// what is shown. A sentence stays as long as the narrator talks (the voice sets the pace: lib/remotion/cutCore.mjs `story`). Change a line here, or retype it on the
// Titles panel ('<id>:voice'), then make the voice again (`npm run gen:voice -- --layout narrator`). Written, NOT played.
// (IN THE HAND OF AUTOMATED COACHING'S, SIMPLE: he reads the title as written, then one plain sentence a scene: the user, 2026-11-20)
export const NARRATION = {
  title: "Training Should Be Monitored Live, From Anywhere",
  who: "Managers can see who is training right now",
  pending: "They can see which lessons are still open",
  process: "Which lessons have been claimed",
  completed: "And which lessons are closed",
  duration: "The time spent on each lesson is measured",
  alert: "Managers can be alerted when a lesson takes too long",
  conclusion: "Taskmaverick shows managers if training is working.",
};
// `layout`: none, or `NARRATOR` (lib/remotion/cutCore.mjs): the same film with the narrator's voice
function build(words, {layout = null} = {}) {
  const st = story(words, {title: TITLE_WORDS, slide: true, ...voiceOf(MONITORING_CUT_ID, layout, NARRATION)}), {B, captions, mark} = st;
  const {hand, click, leave, finish: handDone} = cursorPlan();
  const {say, next, last, shown, read} = tellers(st, SAYS);
  // the title is there from the first frame, its words underlined in yellow as the narrator reads it (Automated Coaching's title)
  st.title.still = true;
  B.mark = 0.9;
  // the board's highlights, every dashboard's way (lib/remotion/boardCore.mjs): a column whole, from its title down to her last lesson, left to right, the list going down
  // three rows between two
  const stairs = stairsOf({shown, last: LESSONS.at(-1).id});

  // 1 · the board comes in as the title goes, every person collapsed; who is training right now: the three who have a lesson claimed, outlined together
  B.board = B.titleOut + 0.15;
  const who = say('who', B.board + TR * 0.55);
  stairs.union(who, Math.max(who.written, B.board + TR), TRAINING.map(P.person), 6);
  // 2 · the cursor opens ONE person, Anna Fischer (the toggle at the left of her name): her group and her lessons unfold, the others stay collapsed; her three Open lessons, a
  // block in the Open column
  const pending = say('pending', next(who));
  B.open = click(pending.written, P.person(OPENED), {x: 0.05, y: 0.5});
  leave();
  stairs.step(pending, B.open + OPENED_IN, 'open', STEPS.open);
  // 3 · the list goes down three rows; her three Claimed lessons, a block in the Claimed column, at the same level
  const process = say('process', next(pending));
  stairs.step(process, process.written, 'claimed', STEPS.claimed);
  // 4 · three rows again; her three Closed lessons, a block in Closed At
  const completed = say('completed', next(process));
  stairs.step(completed, completed.written, 'closed', STEPS.closed);
  // 5 · how long each of them took: their Duration, the list still
  const duration = say('duration', next(completed));
  stairs.step(duration, duration.written, 'duration', STEPS.closed, {scroll: false});
  // 6 · the lesson that has waited too long, right under them: its red timer outlined on the board; then the camera goes on: the board goes off to the left, fading, the lesson's
  // own card comes in and the Performance Delays ticket pops at its right, an arrow from the lesson to it, outlined
  const alert = say('alert', next(duration));
  B.aged = alert.written;
  B.pan = B.aged + SHOW;
  B.pop = B.pan + M * 0.8; // (the lesson's card is nearly there)
  mark(B.aged, B.pan - 0.15, [P.aged], 5);
  shown(alert, B.pop + M);
  mark(B.pop + M, alert.until, [P.ticket], 6);
  // 7 · the closing words, over the lesson and its ticket: read, then the words go, then the picture
  // (THE CLOSING TITLE: the picture goes with the words before it, and the title is typed in the middle as the opening one is, `closing`; the film ends on it, `stays`)
  B.artOut = st.until(alert);
  const conclusion = st.say('conclusion', '', CLOSING_WORDS, next(alert) + 0.25);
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
  const cardY = MID.y - (CARD.h * K) / 2; // (the lesson's card, its middle level with the ticket's)
  function stateAt(t) {
    const ran = Math.max(0, told.since(t, B.board)), cam = step(t, B.pan);
    // the board: its timers `elapsed` s on, whether Anna Fischer is opened and how far her rows have unfolded, where its list is, and the camera's move away from it
    const board = {
      op: 1 - cam, x: -PAN * cam, elapsed: Math.floor(ran), opened: t >= B.open,
      fold: {open: prog(t, B.open, M), rows: clamp((t - B.open) / ROWS_IN)},
      scroll: stairs.scrollAt(t),
    };
    // the lesson's own card (its timer goes on from the board's, red) and the ticket it raises (its timer from 00:00:00 as it pops), the arrow between them
    const cards = {
      op: cam,
      lesson: {id: 'lesson-card', x: CHAIN.left + PAN * (1 - cam), y: cardY, k: K, mission: {...LESSON_CARD, pill: clock(AGED + ran)}},
      ticket: t >= B.pop ? {id: 'ticket', x: CHAIN.right, y: CHAIN.y, k: K, pop: popped(t, B.pop), mission: {...TICKET, pill: clock(told.since(t, B.pop))}} : null,
      arrows: [{id: 'raised', from: [CHAIN.left + CHAIN.leftW + CHAIN.pad, MID.y], to: [CHAIN.right - CHAIN.pad, MID.y], op: after(t, B.pop)}].filter(a => a.op > 0.001),
    };
    return {board, cards};
  }

  return {
    words, layout, fps: CUT_FPS, B, captions, scenes: [], marks: st.marks, hand, title: st.title, ui: st.ui, seconds: told.realAt(B.total), frames: Math.ceil(told.realAt(B.total) * CUT_FPS),
    ...told, cursorAt, stateAt, boardMarksAt: stairs.marksAt,
  };
}

// The cut made from these words (the same object for the same words: a few are kept)
export const makeMonitoringCut = cutMaker(build);
