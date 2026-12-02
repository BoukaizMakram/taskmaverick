// Meal & Rest Breaks, the Remotion cut (the user, 2026-11-24: "now do risk and knowledge and do their mobile version"; written, NOT looked at or played; its plan was built in
// node and its beats, outlines, cursor stops and placements checked as numbers). It is to be the look `remotion` of lib/storyboardVariations.mjs on the board
// meal-rest-breaks-v2 (registered by someone else: lib/remotion/cuts.mjs, components/remotion/index.js; composition BK-Cut, BK-Cut-Narrator). The art is
// components/remotion/BreaksCut.jsx: the product's own pieces (the break board on its tablet, the avatars that claim and close a break, a break's card and the cards it raises,
// the web app's Team Board and the Break Compliance report), set by THIS file as a function of the time, so a frame is the same in the Player and in a render.
//
// TOLD AS THE SECTION FILMS ARE (what they share, the style included, is lib/remotion/sectionCore.mjs; their pieces components/remotion/SectionParts.jsx; a dashboard's
// highlights lib/remotion/boardCore.mjs). The same things in the same order as the section's own story (lib/sections/meal-rest-breaks.mjs), ONE break followed all the way:
// Anna F's Lunch Break 30 min. The words slide and are in the band (a tablet and big pages: the words at the bottom), never more than two lines (`SAYS`).
// THE TABLET IS THERE BECAUSE THE STORY IS ABOUT IT: the break board is a display on the wall of the break area (sectionCore's style: "no tablet unless the story needs what
// only the tablet has"). The section's titles in the middle of its story ("Excessive Durations Can Trigger", "Everyone Is Constantly Informed") are the first words of the
// sentences that follow them.
//   1 display     · the break area's photograph in the middle of the room, the break board's tablet live on its wall, outlined
//   2 claim       · the picture pushes in to that tablet and goes as the tablet comes off the wall to its place, whole (one move). Anna F's avatar pops at its left, goes
//                   straight to Lunch Break 30 min, takes it to Claimed and sits on it where the name is; then Ben R's the same with Rest Break 10 min (one move at a time)
//   3 tracked     · the two execution timers, counting from the claims, outlined in turn
//   4 alerts      · Anna F's break is lifted out of the tablet, which goes: the card alone at the left. Its execution timer runs fast to 00:35:00 on a 30-minute break (the
//                   films' opt-in fast run of a timer that ages on screen), outlined; the alert ticket Break Exceeded pops at its right, a purple line to it, outlined
//   5 writeups    · the written notice pops under the ticket, Anna F's face at its right, outlined
//   6 trainings   · the corrective training pops under the notice, her face at its right, outlined (ONE tree: nothing replaces anything)
//   7 due         · the tablet again, later in the day (the same board 35 minutes on): two breaks that are due are posted in Open, one after the other; the Open column, outlined
//   8 onbreak     · the Claimed column, outlined: Leo T and Anna F, whose 30-minute break is at 35 minutes
//   9 took        · Anna F's avatar comes out of the name's place, takes her break to Closed and sits again (a claim and a close are one avatar's); the Closed column, outlined
//   10 dashboards · the web app's Overview › Team Board › Running, edge to edge over the band, every team collapsed: the cursor opens Front Desk, its nine breaks unfold (three
//                   Open, three Claimed, three Closed); the Claimed column, outlined whole from its title down (the dashboards' way: lib/remotion/boardCore.mjs), Anna F's red
//   11 records    · the Break Compliance report, edge to edge, every person folded: the cursor opens Anna F, her breaks unfold; the Closed % column, outlined whole
//   12 conclusion · the closing title
// Timers: every one runs a second a second, in REAL seconds (`told.since`), but the one fast run of scene 4. Pure: no React, no Remotion.
import {CUT_FPS, CUT_H, CUT_W, M, clamp, clock, cursorPlan, cutMaker, mix, prog, story, voiceOf} from './cutCore.mjs';
import {CARD, MID, POPS, SIT, TABLET, TR, XF, popped, rideAt, step, tabletLayout, tellers, tg} from './sectionCore.mjs';
import {TABLET as TABLET_PX} from './efficiencyCut.mjs'; // (the tablet as the site draws it: its box, 1285 x 896, and its black frame in it)
import {stairsOf} from './boardCore.mjs';

export {CUT_FPS, CUT_H, CUT_W, TABLET};
export const BREAKS_CUT_ID = 'BK-Cut'; // (its id in the Remotion project, and where its retyped words are kept: edits.cuts['BK-Cut'])
// IN THE HAND OF AUTOMATED COACHING'S WORDS (the user's own there): the title says what should be (the narration's "Missing Breaks Can Increase Costs & Liability", turned
// that way with its own words), is there from the first frame and is underlined in yellow word by word with the voice; a label names the benefit in two or three words; the
// film ends on a closing title, typed in the middle, never fading
export const TITLE_WORDS = {lines: ['Breaks Should Never Be Missed', 'To Avoid Costs & Liability'], mark: {all: true, kind: 'underline'}};
export const BOARD = {w: CUT_W, h: 744}; // a web page, edge to edge, from the picture's top to the band of the words (its straight edge, y 744)

// ---- the words: {id: [label, lines]} (retyped: edits.cuts['BK-Cut'], lib/remotion/cutWords.mjs). The label two or three words, the sentence two short lines, never more ----
const SAYS = {
  display: ['Visible Reminders', ['A Visible Display', 'Reminds About Breaks']],
  claim: ['Claimed Breaks', ['Individuals Claim', 'Their Break']],
  tracked: ['Tracked Durations', ['Each Break’s Duration', 'Is Tracked']],
  alerts: ['Manager Alerts', ['Excessive Durations Can', 'Trigger Alerts To Managers']],
  writeups: ['Written Notices', ['They Can Also Trigger', 'Write-Ups To People']],
  trainings: ['Corrective Training', ['They Can Also Trigger', 'Corrective Trainings']],
  due: ['Breaks Due', ['Everyone Is Informed', 'Of What Breaks Are Due']],
  onbreak: ['On Break Now', ['Everyone Sees', 'Who Is On Break']],
  took: ['Breaks Taken', ['Everyone Sees Who', 'Took Their Breaks']],
  dashboards: ['Live Visibility', ['Live Dashboards Provide', 'Constant Visibility']],
  records: ['Compliance Records', ['Records Are Maintained', 'To Show Compliance']],
};
// the closing title, typed like the opening one (the narration's own closing words, "Automating Breaks / Ensures Compliance / Reduces Liability / Frees-Up Management", as
// what Taskmaverick does); its id is `conclusion` (retyped under it, its narrator's line under 'conclusion:voice')
export const CLOSING_WORDS = ['Taskmaverick Automates Breaks', 'Ensuring Compliance, Reducing Liability', 'And Freeing Up Management'];
// What the NARRATOR says, line by line (the layout `NARRATOR`, the look `remotion-narrator`): he reads the title as it is written, then one plain sentence a scene: THE
// SECTION'S OWN NARRATION (each scene's words in lib/sections/meal-rest-breaks.mjs) made a spoken sentence with fillers only. The three lines of scenes 4 to 6 are one sentence
// ("Excessive durations can trigger alerts to managers, write-ups to people, and corrective trainings"), and so are those of scenes 7 to 9 ("Everyone is constantly informed
// of what breaks are due, who is on break, and who already took their breaks"). A sentence stays as long as he talks and its action is played in the time his line takes
// (lib/remotion/cutCore.mjs `story`, `FIT`): `claim` has a filler at its end ("right on the display") because two people claim one after the other under it; a scene whose
// only action is an outline (1, 8) is slowed as far as his line needs, as in every narrator's film. Change a line
// here, or retype it on the Titles panel ('<id>:voice'), then make the voice again (`npm run gen:voice -- --layout narrator --video meal-rest-breaks-v2`)
export const NARRATION = {
  title: "Breaks Should Never Be Missed To Avoid Costs & Liability",
  display: "A visible display reminds people about breaks",
  claim: "Individuals can claim their break, right on the display",
  tracked: "Each break's duration is tracked",
  alerts: "Excessive durations can trigger alerts to managers",
  writeups: "Write-ups to people",
  trainings: "And corrective trainings",
  due: "Everyone is constantly informed of what breaks are due",
  onbreak: "Who is on break",
  took: "And who already took their breaks",
  dashboards: "Live dashboards provide constant visibility",
  records: "Records are maintained to show compliance",
  conclusion: "Taskmaverick automates breaks, ensuring compliance, reducing liability, and freeing up management.",
};

// ---- the people (the section's own: components/sections/parts.jsx AVATAR) and the breaks (the section's own names: components/sections/BreaksStage.jsx; each on ONE line) ----
export const PEOPLE = {
  anna: {name: 'Anna F', src: '/avatars/02.png'}, ben: {name: 'Ben R', src: '/avatars/03.png'}, leo: {name: 'Leo T', src: '/avatars/01.png'},
  carla: {name: 'Carla M', src: '/avatars/04.png'}, dan: {name: 'Dan K', src: '/avatars/05.png'},
};
const {anna: ANNA, ben: BEN, leo: LEO, carla: CARLA, dan: DAN} = PEOPLE;
const LUNCH = 'Lunch Break 30 min', REST = 'Rest Break 10 min', MEAL = 'Meal Break 30 min';
export const BOARD_TITLE = 'Break Board';
const OVER = 35 * 60;       // what Anna F's 30-minute break runs to: 00:35:00
const AGE = {lunch: 380, rest: 285, meal: 130}; // how long each break has been due when the film opens (the section's: BreaksStage.jsx `breaksOf`)
const DUE = ['lunch-2', 'rest-2']; // the breaks that are posted in scene 7, in that order

// ---- THE BREAK BOARD THE TABLET SHOWS, at each step of the story, as the board takes its missions (components/InteractiveMissionBoard.jsx) with what makes their timers run
// (components/remotion/MotionBoard.jsx `running`: `claimedAt`, `stoppedAt`, `born`, in the seconds of the board's own clock, which starts as the picture comes: `B.board`).
// `runs` {claimA, claimB, jump, posts, close}: when Anna F and Ben R claim, how far the day has gone on by scene 7 (the fast run of scene 4: every timer is that much older),
// when each due break is posted, when Anna F closes hers.
//   base    three breaks due (the longer the timer, the higher), two taken before the film
//   one     Anna F has claimed Lunch Break 30 min       two     Ben R has claimed Rest Break 10 min (the last to move is at the top of Claimed)
//   later   the same board `jump` s on: Ben R's break is closed, Leo T is on a break; Anna F's is still claimed, past 35 minutes
//   due1    a Lunch Break 30 min is posted at the bottom of Open       due2    then a Rest Break 10 min
//   closed  Anna F has closed hers: it is at the top of Closed, its timers stopped
function boardsOf(runs) {
  const m = (id, title, status, time, rest) => ({id, title, type: 'Task', status, points: null, date: '09-23-26', time, ...rest});
  const by = who => ({performer: who.name, performerAvatar: who.src});
  const taken = [
    m('meal-d', MEAL, 'closed', '10:15 AM', {...by(DAN), ageSeconds: 1900, executionSeconds: 1760, stopped: 2}),
    m('rest-c', REST, 'closed', '09:30 AM', {...by(CARLA), ageSeconds: 870, executionSeconds: 725, stopped: 1}),
  ];
  const lunch = (status, age = AGE.lunch) => m('lunch', LUNCH, status, '11:30 AM', {ageSeconds: age, openOrder: 0, ...(status === 'open' ? null : by(ANNA))});
  const rest = status => m('rest', REST, status, '11:32 AM', {ageSeconds: AGE.rest, openOrder: 1, ...(status === 'open' ? null : by(BEN))});
  const meal = (age = AGE.meal) => m('meal', MEAL, 'open', '11:34 AM', {ageSeconds: age, openOrder: 2});
  const later = [
    meal(AGE.meal + runs.jump),
    lunch('claimed', AGE.lunch + runs.jump), m('rest-l', REST, 'claimed', '11:56 AM', {...by(LEO), ageSeconds: 590, executionSeconds: 250}),
    m('rest', REST, 'closed', '11:32 AM', {...by(BEN), ageSeconds: 880, executionSeconds: 592, stopped: 3}), ...taken,
  ];
  const posted = [m(DUE[0], LUNCH, 'open', '12:05 PM', {ageSeconds: 0, openOrder: 3}), m(DUE[1], REST, 'open', '12:06 PM', {ageSeconds: 0, openOrder: 4})];
  const on = {lunch: runs.claimA - runs.jump}; // (Anna F's execution timer goes on from where the fast run left it)
  const born = n => Object.fromEntries(DUE.slice(0, n).map((id, i) => [id, runs.posts[i]]));
  return {
    base: {list: [lunch('open'), rest('open'), meal(), ...taken], runs: {}},
    one: {list: [lunch('claimed'), rest('open'), meal(), ...taken], runs: {claimedAt: {lunch: runs.claimA}}},
    two: {list: [lunch('claimed'), rest('claimed'), meal(), ...taken], runs: {claimedAt: {lunch: runs.claimA, rest: runs.claimB}}},
    later: {list: later, runs: {claimedAt: on}},
    due1: {list: [...later, posted[0]], runs: {claimedAt: on, born: born(1)}},
    due2: {list: [...later, ...posted], runs: {claimedAt: on, born: born(2)}},
    closed: {list: [...later.map(x => (x.id === 'lunch' ? {...x, status: 'closed'} : x)), ...posted], runs: {claimedAt: on, born: born(2), stoppedAt: {lunch: runs.close}}},
  };
}

// ---- THE FILM'S OWN TEAM BOARD (the rows of components/sections/MonitoringStage.jsx `OverviewBoard`, as data: a row is named by its id): Overview › Team Board › Running,
// grouped by team, every team one row; the one the cursor opens, Front Desk (the break board's own team), has its breaks right under it IN STEPS OF THREE, newest first: three
// Open, three Claimed, three Closed (lib/remotion/boardCore.mjs). In the Claimed column the two short ones are green and Anna F's, past its 30 minutes, is red: the story; the
// closed ones under them orange or red. Its "now" is 12:06 PM. `short`: a break's name on the mobile film's smaller board (components/remotion/CompactBoard.jsx: one line) ----
export const TEAM_COLUMNS = [['name', 320], ['ref', 120], ['state', 120], ['triggered', 180], ['by', 135], ['open', 115], ['claimed', 115], ['duration', 115], ['closed', 180], ['type', 100], ['position', 130]]; // (the section's own: BreaksStage.jsx `COLUMNS`; 1630: Position runs past the page's edge, as in the product)
export const TEAM_PAGE_W = TEAM_COLUMNS.reduce((n, [, w]) => n + w, 0);
const DAY = '09/23/2026', g = t => [t, 'green'], or = t => [t, 'orange'], rd = t => [t, 'red'], o = t => [t, 'outline'], gr = t => [t, 'gray'];
const TEAMS = [['front', 'Front Desk', 3, 3, 3], ['kitchen', 'Kitchen', 2, 1, 2], ['housekeeping', 'Housekeeping', 1, 1, 3], ['dining', 'Dining Room', 2, 0, 4], ['bar', 'Bar', 0, 1, 2], ['banquets', 'Banquets', 1, 0, 1]];
export const OPENED = 'front'; // the one team the cursor opens
const SHORT = {[LUNCH]: 'Lunch 30 min', [REST]: 'Rest 10 min', [MEAL]: 'Meal 30 min'};
const FRONT = [
  {id: 'due-lunch', name: LUNCH, state: 'Open', time: '12:00 PM', open: g('00:06:10'), duration: o('00:06:10')},
  {id: 'due-rest', name: REST, state: 'Open', time: '11:58 AM', open: g('00:08:05'), duration: o('00:08:05')},
  {id: 'due-meal', name: MEAL, state: 'Open', time: '11:34 AM', open: g('00:32:20'), duration: o('00:32:20')},
  {id: 'on-rest', name: REST, state: 'Claimed', time: '11:56 AM', by: LEO.name, position: 'FD Staff', open: or('00:05:40'), claimed: g('00:04:10'), duration: o('00:09:50')},
  {id: 'on-meal', name: MEAL, state: 'Claimed', time: '11:35 AM', by: 'Nina L', position: 'FD Staff', open: rd('00:18:30'), claimed: g('00:12:30'), duration: o('00:31:00')},
  {id: 'on-lunch', name: LUNCH, state: 'Claimed', time: '11:30 AM', by: ANNA.name, position: 'FD Staff', open: or('00:06:20'), claimed: rd('00:35:40'), duration: o('00:42:00')},
  {id: 'took-rest', name: REST, state: 'Closed', time: '11:32 AM', by: BEN.name, position: 'FD Staff', open: or('00:04:45'), claimed: or('00:09:52'), duration: gr('00:14:37'), closed: '11:46 AM'},
  {id: 'took-meal', name: MEAL, state: 'Closed', time: '10:15 AM', by: DAN.name, position: 'FD Lead', open: or('00:02:20'), claimed: or('00:29:20'), duration: gr('00:31:40'), closed: '10:47 AM'},
  {id: 'took-rest-c', name: REST, state: 'Closed', time: '09:30 AM', by: CARLA.name, position: 'FD Staff', open: rd('00:02:25'), claimed: rd('00:12:05'), duration: gr('00:14:30'), closed: '09:44 AM'},
];
export const STEP = FRONT.filter(b => b.state === 'Claimed').map(b => b.id); // the breaks under way: the Claimed column's own three
// The board's rows: every team collapsed; `opened`: Front Desk's breaks under it (given unfolded: the film unfolds them by the clock, components/remotion/BoardParts.jsx `RowsFold`)
export function breaksRows(opened = false) {
  return TEAMS.flatMap(([id, label, open, claimed, closed], index) => {
    const on = opened && id === OPENED, team = {kind: 'person', id, index, label, count: open + claimed + closed, totals: {open, claimed, closed}, open: on};
    if (!on) return [team];
    return [team, ...FRONT.map((b, i) => ({kind: 'item', id: b.id, index: i, name: b.name, short: SHORT[b.name], state: b.state, triggered: `${DAY} ${b.time}`, by: b.by, type: 'Task', position: b.position,
      closed: b.closed ? `${DAY} ${b.closed}` : null, open: b.open, claimed: b.claimed, duration: b.duration, shallow: true, folded: false}))];
  });
}
export const PERSON = 'anna'; // the person the cursor opens in the report (components/sections/BreaksStage.jsx `ROSTER`: its first row), and the report's last one
const LAST_PERSON = 'tess';

// ---- the speeds of its own (the others: sectionCore, boardCore) ----
const RUN = 1.2;                              // the fast run of Anna F's execution timer, to 00:35:00
const SET = 0.3;                              // an avatar sets off this long after it has popped
const POSTS = 0.8;                            // the two breaks that are due, one after the other
const TURN = 0.9;                             // the two execution timers, outlined one after the other
const ROWS_IN = 0.9;                          // the rows of the team that opens, one after the other (all in by then)
const OPENED_IN = Math.max(M, ROWS_IN) + 0.1; // the team is open and its breaks are in: the column is outlined

// ---- where things stand (stage px; lib/remotion/sectionCore.mjs) ----
// 1 · THE BREAK AREA'S PHOTOGRAPH (public/storyboard-art/break-room.jpg, 1280 x 1104; the section draws it 1042 x 900) and the tablet on its wall, in the section's px
// (components/sections/BreaksStage.jsx `WALL`: the 860 px tablet 0.22 times its size, its middle at 520.9, 269.8; a plan cannot read a component's file, so it is said again
// here). `ROOM`: the picture's card in the horizontal film: 1160 px wide, its top 704 px seen (the clock, the tablet, the two people down to the bench), in the middle of the room
export const PHOTO = {src: '/storyboard-art/break-room.jpg', w: 1042, h: 900, wall: {x: 520.9, y: 269.8, w: 860 * 0.22}};
export const ROOM = (() => { const w = 1160, h = 704; return {x: Math.round(MID.x - w / 2), y: Math.round(MID.y - h / 2), w, h, k: w / PHOTO.w}; })();
// the tablet on the wall of a picture drawn `k` times the section's size from x, y: where the films' tablet stands to cover it ({x, y, w}: MotionBoard.jsx MotionTablet's `tab`)
export const wallTabOf = ({x, y, k}) => { const w = PHOTO.wall.w * k, h = (w * TABLET_PX.h) / TABLET_PX.w; return {x: x + PHOTO.wall.x * k - w / 2, y: y + PHOTO.wall.y * k - h / 2, w}; };
export const WALL_TAB = wallTabOf(ROOM);
// 2, 3, 7 to 9 · the tablet, whole, in the middle of the room (`TABLET`); an avatar's seat at its left, level with the first card of Open (it goes straight across to it)
const OPEN_COL = tabletLayout({col: 0}), FRAME_K = TABLET.w / TABLET_PX.w;
export const SEAT = (() => { const s = 84, p = OPEN_COL.slot(0); return {x: Math.round(TABLET.x + TABLET_PX.frame.x * FRAME_K - 26 - s), y: Math.round(p.y + (CARD.h * OPEN_COL.k) / 2 - s / 2), s}; })();
// 4 · where Anna F's break is on the tablet when it is lifted out: the second card of Claimed (Ben R's, claimed after hers, is over it), at the board's own size
const LIFT = (() => { const L = tabletLayout({col: 1}), p = L.slot(1); return {x: p.x, y: p.y, k: L.k}; })();
// 4 to 6 · ONE TREE: the break's card (`sk` times the board's) at the left, level with the room's middle; what it raises at its right, one under the other: the alert ticket,
// the written notice, the training (`rk`); a purple line out of the break, branching at `bus` to each; the person a notice or a training is for, a face (`face` px, its name
// under it) at the card's right. The whole is centered in the room
export const TREE = (() => {
  const sk = 1.3, rk = 1.1, gap = 200, pad = 12, face = 62, faceGap = 18, between = 28;
  const sw = CARD.w * sk, sh = CARD.h * sk, rw = CARD.w * rk, th = CARD.ticket * rk, rh = CARD.h * rk;
  const x0 = Math.round(MID.x - (sw + gap + rw + faceGap + face) / 2), top = MID.y - (th + 2 * rh + 2 * between) / 2;
  return {sk, rk, pad, sw, sh, rw, face, source: {x: x0, y: MID.y - sh / 2}, raisedX: x0 + sw + gap, ys: [top, top + th + between, top + th + rh + 2 * between], hs: [th, rh, rh],
    bus: x0 + sw + gap / 2, faceX: x0 + sw + gap + rw + faceGap, level: MID.y};
})();
// what the break raises, in the order it does (the section's own: BreaksStage.jsx ALERT, NOTICE, TRAINING; `at`: the beat it pops at; `who`: the person it is for)
const RAISED = [
  {id: 'alert', at: 'pop', name: 'Alert ticket', who: null,
    mission: {kind: 'Ticket', title: 'Break Exceeded', response: 'Anna F has been on a 30-min break for 35 min.', location: 'Main Street - Managers', who: null, exec: null, tone: 'green', date: '09-23-26', time: '12:05 PM'}},
  {id: 'notice', at: 'notice', name: 'Mission Break Write-Up', who: ANNA, mission: {kind: 'Media', points: null, title: 'Break Write-Up', who: null, exec: null, tone: 'green', date: '09-23-26', time: '12:05 PM'}},
  {id: 'training', at: 'training', name: 'Mission Break Training', who: ANNA, mission: {kind: 'Media', points: null, title: 'Break Training', who: null, exec: null, tone: 'green', date: '09-23-26', time: '12:05 PM'}},
];

// ---- what the cursor presses and what is outlined. The tablet is the layer "tablet" (components/remotion/MotionBoard.jsx draws the board it goes to in `[data-mt="to"]`);
// the tree's cards are named by their ids (components/sections/parts.jsx FlowPart: <id>, <id>-exec); the two web pages share the layer "page". On the report the Closed %
// column is its title and its last cell: the page has no name for them, the mobile film's card does (`data-bk-col`), and it comes first in the page: a selector list finds
// the first of the two that is there ----
const TB = '[data-rc-layer="tablet"] [data-mt="to"]', PG = '[data-rc-layer="page"]';
const P = {
  wall: '[data-bk-wall] .tbl-tablet',
  chip: id => `${TB} .mi-card-button[data-mission-id="${id}"] .chip`,
  exec: id => `${TB} .mi-card-button[data-mission-id="${id}"] .chip-exec`,
  col: status => `${TB} .mi-columns > section[aria-label="${status} missions"]`,
  srcExec: tg('tree', 'src-exec'), raised: id => tg('tree', id),
  team: id => tg('page', `person-${id}`),
  person: id => `${PG} [data-iq-target="person-${id}"] .iq-ur-toggle`,
  pctHead: `${PG} [data-bk-col="pct-head"], ${PG} .iq-dr-row.is-head > span:nth-child(5)`,
  pctLast: `${PG} [data-bk-col="pct-last"], ${PG} [data-iq-target="person-${LAST_PERSON}"] > .iq-dr-row > span:nth-child(5)`,
};
export const RIDES = {anna: P.chip('lunch'), ben: P.chip('rest')}; // the card each avatar takes (components/remotion/SectionParts.jsx `Rider`'s `on`)

// ---- the cut, made from its words ----
// words: {key: text}: a sentence's id, '<id>:kicker' or 'title' -> its lines ('\n'). -> the cut: its beats (`B`), its words (`captions`, `title`), its length (`seconds`, `frames`) and what
// follows the time: `stateAt` (every piece of the picture, where it is and what it shows), `marksAt`, `boardMarksAt` (the outlines of the two web pages), `cursorAt`, `artAt`;
// `boards`: the tablet's boards (above).
// `layout`: none, or `NARRATOR` (lib/remotion/cutCore.mjs): the same film with the narrator's voice
function build(words, {layout = null} = {}) {
  const st = story(words, {title: TITLE_WORDS, slide: true, ...voiceOf(BREAKS_CUT_ID, layout, NARRATION)}), {B, captions, mark} = st;
  const {hand, click, leave, finish: handDone} = cursorPlan();
  const {say, next, last, acted, shown, read} = tellers(st, SAYS);
  // the title is there from the first frame, its words underlined in yellow as the narrator reads it (Automated Coaching's title)
  st.title.still = true;
  B.mark = 0.9;
  // the web pages' highlights, every dashboard's way (lib/remotion/boardCore.mjs): a column whole, from its title down to the opened team's last break
  const stairs = stairsOf({shown, last: FRONT.at(-1).id});

  // 1 · the break area's picture comes in as the title goes, the break board's tablet on its wall; once the words are written the tablet is outlined
  B.board = B.titleOut + 0.15;
  const display = say('display', B.board + TR * 0.55);
  B.seen = Math.max(display.written, B.board + TR);
  shown(display, B.seen);
  mark(B.seen, display.until, [P.wall], 5);
  // 2 · as the label comes the picture pushes in to its tablet and goes while the tablet comes off the wall to its place (one move). Once the words are written Anna F's avatar
  // pops at the tablet's left, sets off, takes Lunch Break 30 min to Claimed and sits on it; only then Ben R's pops and does the same with Rest Break 10 min
  const claim = say('claim', next(display));
  B.grow = claim.at;
  B.annaIn = Math.max(claim.written, B.grow + M);
  B.annaGo = B.annaIn + SET;
  B.claimA = B.annaGo + M + 0.05;
  B.annaSettle = B.claimA + M + 0.05;
  B.benIn = B.annaSettle + SIT + 0.05;
  B.benGo = B.benIn + SET;
  B.claimB = B.benGo + M + 0.05;
  B.benSettle = B.claimB + M + 0.05;
  acted(claim, B.benSettle + SIT + 0.15);
  // 3 · each break's execution timer, counting since its claim, outlined in turn (the upper card first; `TURN` apart: longer than the films' `EACH`, so that the two fill
  // the narrator's line)
  const tracked = say('tracked', next(claim));
  B.execB = tracked.written;
  B.execA = B.execB + TURN;
  shown(tracked, B.execA);
  mark(B.execB, tracked.until, [P.exec('rest')], 5);
  mark(B.execA, tracked.until, [P.exec('lunch')], 5);
  // 4 · as the label comes Anna F's break is lifted out of the tablet, which goes: the card glides to the left of the room and grows. Once the words are written its execution
  // timer runs fast to 00:35:00 and is outlined; then the alert ticket pops at its right (the line to it after it), outlined
  const alerts = say('alerts', next(tracked));
  B.lift = alerts.at;
  B.run = Math.max(alerts.written, B.lift + M);
  B.ran = B.run + RUN;
  B.pop = B.ran + 0.45;
  acted(alerts, B.pop + POPS + 0.45);
  mark(B.ran, B.pop + 0.25, [P.srcExec], 6);
  mark(B.pop + POPS + 0.1, alerts.until, [P.raised('alert')], 6);
  // 5 · the written notice pops under the ticket, Anna F's face at its right, outlined (`clear`: the mobile film has room for one thing at a time under the break: the
  // ticket goes there as these words come)
  const writeups = say('writeups', next(alerts));
  B.clear = writeups.at;
  B.notice = writeups.written;
  acted(writeups, B.notice + POPS + 0.4);
  mark(B.notice + POPS + 0.1, writeups.until, [P.raised('notice')], 6);
  // 6 · the corrective training pops under the notice, her face at its right, outlined
  const trainings = say('trainings', next(writeups));
  B.training = trainings.written;
  acted(trainings, B.training + POPS + 0.4);
  mark(B.training + POPS + 0.1, trainings.until, [P.raised('training')], 6);
  // 7 · the tablet again, over the tree (later in the day): once the words are written two breaks that are due are posted at the bottom of Open, one after the other; the
  // Open column, outlined
  const due = say('due', next(trainings));
  B.back = due.at;
  B.post = Math.max(due.written, B.back + XF) + 0.05;
  B.post2 = B.post + POSTS;
  B.dueSeen = B.post2 + POPS + 0.15;
  shown(due, B.dueSeen);
  mark(B.dueSeen, due.until, [P.col('open')], 5);
  // 8 · the Claimed column, outlined: who is on break
  const onbreak = say('onbreak', next(due));
  shown(onbreak, onbreak.written);
  mark(onbreak.written, onbreak.until, [P.col('claimed')], 5);
  // 9 · Anna F closes her break the way she took it: her avatar comes out of the name's place to the card's edge, goes with the card to Closed, back to the name's place;
  // then the Closed column, outlined: who took their breaks
  const took = say('took', next(onbreak));
  B.out = took.written;
  B.close = B.out + SIT + 0.05;
  B.rest = B.close + M + 0.05;
  B.tookSeen = B.rest + SIT + 0.1;
  shown(took, B.tookSeen);
  mark(B.tookSeen, took.until, [P.col('closed')], 5);
  // 10 · the web app's Team Board comes in over the tablet, edge to edge, every team collapsed; the cursor opens Front Desk (the toggle at the left of its name): its breaks
  // unfold; the Claimed column, outlined whole
  const dashboards = say('dashboards', next(took));
  B.web = dashboards.at;
  B.open = click(Math.max(dashboards.written, B.web + XF), P.team(OPENED), {x: 0.08, y: 0.5}); // (the toggle: 26 px in from the left of a 320 px name, and inside the mobile card's square too)
  leave();
  stairs.step(dashboards, B.open + OPENED_IN, 'claimed', STEP);
  // 11 · the Break Compliance report comes in over the board, every person folded; the cursor opens Anna F: her breaks unfold; the Closed % column, outlined whole (its
  // title and its last cell, as one)
  const records = say('records', next(dashboards));
  B.report = records.at;
  B.person = click(Math.max(records.written, B.report + XF), P.person(PERSON));
  leave();
  B.unfolded = B.person + M + 0.1;
  stairs.union(records, B.unfolded, [P.pctHead, P.pctLast], 6);
  // 12 · THE CLOSING TITLE: the picture goes with the words before it, and the title is typed in the middle as the opening one is (`closing`); the film ends on it (`stays`)
  B.artOut = st.until(records);
  const conclusion = st.say('conclusion', '', CLOSING_WORDS, next(records) + 0.25);
  conclusion.closing = true;
  conclusion.stays = true;
  read(conclusion);
  B.end = last(conclusion);
  B.total = B.end - 0.15; // (the film's last frame is before these words would have gone)

  const told = st.finish();
  told.artAt = t => ({op: prog(t, B.board, TR) * (1 - prog(t, B.artOut, TR)), x: 0, y: 0});
  { const shade = told.shadeAt; told.shadeAt = t => shade(t) * (1 - prog(t, B.artOut, TR)); } // (no band's color under the closing title)
  const cursorAt = handDone();

  // ---- the timers (REAL seconds: a second a second whatever the speed a scene is played at) ----
  const real = (t, from) => told.since(t, from), since = (t, from) => Math.max(0, real(t, from));
  // Anna F's break: its execution timer counts from her claim, runs fast to 00:35:00 in scene 4 (`run` to `ran`), then a second a second again; its Timer is as much older
  const X0 = real(B.run, B.claimA), PILL0 = AGE.lunch + real(B.claimA, B.board);
  const lunchExec = t => (t < B.run ? since(t, B.claimA) : t < B.ran ? mix(X0, OVER, (t - B.run) / (B.ran - B.run)) : OVER + real(t, B.ran));
  // the board's own clock (whole seconds since the picture came) at each step, and how far the fast run took the day on: the tablet's boards are made from these
  const runs = {claimA: Math.floor(real(B.claimA, B.board)), claimB: Math.floor(real(B.claimB, B.board)), jump: Math.round(OVER - real(B.ran, B.claimA)),
    posts: [Math.floor(real(B.post, B.board)), Math.floor(real(B.post2, B.board))], close: Math.floor(real(B.close, B.board))};

  // ---- what the picture shows at `t` ----
  const drawn = (t, at) => clamp((t - at - 0.12) / 0.5); // (a line, drawn out of the break to a card, after the card has begun to pop)
  const mixTab = (a, b, p) => ({x: mix(a.x, b.x, p), y: mix(a.y, b.y, p), w: mix(a.w, b.w, p)});
  function stateAt(t) {
    const second = t >= B.back; // (the tablet's second turn: scenes 7 to 9)
    // 1, 2 · the picture: where it is and how big (`z` times its card) as it pushes in to its tablet, how much it is seen; `fade`: a plain cross-fade of the same beat (the
    // mobile film's: nothing is pushed in there)
    const tab = second ? TABLET : mixTab(WALL_TAB, TABLET, prog(t, B.grow, M)), z = tab.w / WALL_TAB.w;
    const room = {op: 1 - prog(t, B.grow, M * 0.7), x: tab.x - (WALL_TAB.x - ROOM.x) * z, y: tab.y - (WALL_TAB.y - ROOM.y) * z, z, fade: 1 - prog(t, B.grow, XF)};
    // 1 to 3, 7 to 9 · the tablet: where it stands (on the picture's wall, then whole), the board it shows and the one it comes from (components/remotion/MotionBoard.jsx:
    // a card that changes column glides, one that is posted pops), its clock; `grow`: how far it is in when it only fades in (the mobile film's); `riding`: the cards whose
    // own avatar is not seen, an avatar of the film sitting there; `lifted`: Anna F's card has left the board (the card of the tree is that card)
    const board = !second
      ? (t < B.claimA ? {from: 'base', to: 'base', p: 1} : t < B.claimB ? {from: 'base', to: 'one', p: step(t, B.claimA)} : {from: 'one', to: 'two', p: step(t, B.claimB)})
      : (t < B.post ? {from: 'later', to: 'later', p: 1} : t < B.close ? {from: 'later', to: t < B.post2 ? 'due1' : 'due2', p: 1, pops: {[DUE[0]]: popped(t, B.post), [DUE[1]]: popped(t, B.post2)}}
        : {from: 'due2', to: 'closed', p: step(t, B.close)});
    const tablet = {op: second ? prog(t, B.back, XF) * (1 - prog(t, B.web, XF)) : 1 - prog(t, B.lift, XF), tab, grow: second ? 1 : prog(t, B.grow, XF), ...board,
      elapsed: Math.floor(since(t, B.board)), riding: {lunch: second || t < B.lift, rest: !second && t < B.lift}, lifted: !second && t >= B.lift};
    // 2, 3, 9 · the avatars (sectionCore `rideAt`): Anna F's takes her break and, in the tablet's second turn, closes it; Ben R's takes his. They are seen with the tablet
    const riders = {op: second ? tablet.op : t < B.lift ? 1 : 0,
      anna: rideAt(t, {in: B.annaIn, go: B.annaGo, settle: B.annaSettle, out: B.out, rest: B.rest}),
      ben: {...rideAt(t, {in: B.benIn, go: B.benGo, settle: B.benSettle}), on: !second && t >= B.benIn}};
    // 4 to 6 · the tree: Anna F's break (lifted out of the tablet: from its place there to the tree's; `in`: how far it is in when it only fades in, the mobile film's), its
    // timers; what it raises (each pops, then its line is drawn; its timer from 00:00:00), the person it is for; `clear`: the mobile film's ticket going
    const lifted = step(t, B.lift), exec = lunchExec(t);
    const src = {id: 'src', x: mix(LIFT.x, TREE.source.x, lifted), y: mix(LIFT.y, TREE.source.y, lifted), k: mix(LIFT.k, TREE.sk, lifted), pop: 1, op: 1, in: prog(t, B.lift, XF),
      mission: {kind: 'Task', points: null, title: LUNCH, who: ANNA.name, avatar: ANNA.src, exec: clock(exec), pill: clock(exec + PILL0), tone: 'green', date: '09-23-26', time: '11:30 AM'}};
    const raised = RAISED.flatMap((r, i) => {
      const at = B[r.at], mid = TREE.ys[i] + TREE.hs[i] / 2;
      if (t < at) return [];
      return [{id: r.id, name: r.name, card: {id: r.id, x: TREE.raisedX, y: TREE.ys[i], k: TREE.rk, pop: popped(t, at), op: 1, mission: {...r.mission, pill: clock(since(t, at))}},
        line: {from: [TREE.source.x + TREE.sw + TREE.pad, TREE.level], bus: TREE.bus, to: [TREE.raisedX - TREE.pad, mid], p: drawn(t, at)},
        face: r.who ? {x: TREE.faceX, y: mid - TREE.face / 2 - 10, s: TREE.face, name: r.who.name, src: r.who.src, pop: popped(t, at)} : null}];
    });
    const tree = {op: t >= B.lift ? 1 - prog(t, B.back, XF) : 0, src, raised, clear: prog(t, B.clear, XF)};
    // 10 · the Team Board: its timers `elapsed` s on, whether Front Desk is opened and how far its rows have unfolded. It stays under the report until the report covers it
    // (`out`: how far the report is in: the mobile film's two cards do not cover each other, the board goes as the report comes)
    const web = {op: prog(t, B.web, XF) * (t < B.report + XF ? 1 : 0), out: prog(t, B.report, XF), elapsed: Math.floor(since(t, B.web)), opened: t >= B.open,
      fold: {open: prog(t, B.open, M), rows: clamp((t - B.open) / ROWS_IN)}};
    // 11 · the report: how far Anna F's breaks have unfolded (from the click's press)
    const report = {op: prog(t, B.report, XF), fold: {open: PERSON, p: prog(t, B.person + 0.1, M)}};
    return {room, tablet, riders, tree, web, report};
  }

  return {
    words, layout, fps: CUT_FPS, B, captions, scenes: [], marks: st.marks, hand, title: st.title, ui: st.ui, seconds: told.realAt(B.total), frames: Math.ceil(told.realAt(B.total) * CUT_FPS),
    ...told, cursorAt, stateAt, boardMarksAt: stairs.marksAt, boards: boardsOf(runs), runs,
  };
}

// The cut made from these words (the same object for the same words: a few are kept)
export const makeBreaksCut = cutMaker(build);
