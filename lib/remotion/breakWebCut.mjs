// BREAK AUTOMATION, a website video (the user, 2026-12-05: "do all the videos from Risk Prevention to Knowledge Continuity, and put them in website", with the narration
// "Website Narration (November 25, 2026) (4)", its section "Break Automation"). The board `website-break`, a film only (no slides): the page Website videos
// (/storyboard?video=website-videos) plays it in Remotion's Player, the Remotion project D:\Documents\Saas\videos renders it (BA-Cut, BA-Cut-Narrator, BA-Cut-Narrator-Mobile,
// BA-Cut-Narrator-Motion). The art is components/remotion/BreakWebCut.jsx, the motion look's drawn scenes components/remotion/BreakWebMotion.jsx. Its models: Certification
// Tracking's plan (lib/remotion/certTrackingCut.mjs: the skeleton) and Auditing Effectively's (lib/remotion/auditingWebCut.mjs: the rules).
//
// THE SCRIPT IS THE USER'S, WORD FOR WORD (`NARRATION`): eight lines, a scene a line, in the document's order; its first bold line is the opening title, its second scene 2,
// its last the closing title. NO STEP LINE: every picture is said by the script's own line (`STEP_LINES` is empty). The labels and short sentences of the film told WITHOUT the
// narrator are mine (`SAYS`). Every beat is placed at the word of the narrator's line it is about (`saidAt`); a narrator's film plays each scene's action in the time his
// line takes (cutCore `FIT`).
//
// ONE BOARD FOR THE WHOLE STORY: the Operations Team's board on its tablet (Workflow Automation's `TEAM`), and five people any business has: Ben R, Anna F, Leo T, Carla M,
// Dan K. A break is a MISSION of that board, "Lunch Break - <person>", posted for its person at its hour; two people can be on break at once (`LIMIT`).
// WHOSE WAY each scene is:
//   1 title      · the title there from the first frame, its yellow line travelling under it with the voice (every film's). The motion look draws round it, with no words
//                  (`rhythm`, mine): the team's five faces over it, a break's badge hopping from one to the next, never two at once; under it bars that rise
//   2 penalties  · every telling but the motion look: a title typed in the middle (Workflow Automation's `INTRO_TITLES` way). The motion look: A DRAWN SCENE, mine
//                  (`penalties`): who missed which break (the film's own names and hours) round a blue disc, each struck in red at "breaks", a penalty on each at "severe
//                  penalties", a legal notice stamped at "legal liability"; the camera then goes INTO the disc, whose blue is the next backdrop (Certification Tracking's seal)
//   3 boards     · THE TEAM'S TABLET (MotionBoard `MotionTablet`, the board's own cards): work is on it (one mission open, one being done by Carla M, who SITS on it, one
//                  done). "mandatory breaks": the camera goes closer on Open and Claimed (Increased Efficiency's way: the camera, never an outline, on a board) and Ben R's
//                  break is posted under the work mission; "incorporated": Ben R, at the tablet's left in front of its row, takes it STRAIGHT to Claimed and sits on it
//                  (sectionCore `crewAt`, SectionParts `Crew`: Increased Efficiency's Variation 7, Workflow Automation's request); "Team Boards": the camera back on the whole board
//   4 posted     · the tablet glides to the left and THE WORK SCHEDULE comes at its right (a drawn card, mine: a row a person, shift, break hour, state; a clock; the counter
//                  "On break 1 / 2"). The clock runs (a break's minutes are a time that is captured: the board's timers run fast with it, `RUNS`): at 12:05 Anna F's break
//                  is posted, at 12:10 Leo T's, each row lighting as its mission pops on the board. Carla M closes her work mission meanwhile (straight to the top of Closed)
//   5 limit      · "adequate staffing": the counter outlined; "a limited number": Anna F takes her break, straight to Claimed under Ben R's: "2 / 2"; "simultaneously":
//                  Leo T goes to his, is REFUSED ("Limit reached" under the mission, the counter red), and STAYS at its right edge, its name clear, until the schedule goes
//   6 see        · the schedule goes; EACH SECTION AT ITS WORD, THE CAMERA IN ON IT AND EVERYTHING ELSE DIMMED (Workflow Automation's `ColumnSpot` way, a copy of it here):
//                  "who is on break" = CLAIMED (Ben R, Anna F, their break timers running fast); "who is returning from break" = CLOSED (Ben R comes out of his mission and
//                  takes it straight to the top of Closed, just under thirty minutes); "who is going next" = OPEN (Leo T's break, Leo T popping in front of it as the camera gets
//                  there: nobody stands at the tablet's left while Claimed and Closed are lit, a face is never cut by the picture)
//   7 informed   · the tablet at the left again, the schedule back: "staffing levels fluctuate": Leo T takes his break (2 / 2 again); "team members": Anna F returns
//                  (1 / 2, the staffing back up); "to prepare accordingly": at 12:40 Carla M's break is posted and she comes to stand in front of it
//   8 conclusion · THE CLOSING TITLE (the script's last line), typed in the middle, never fading; under the logo in the motion look
//                  (which draws under it, with no words, `level`, mine: the team over the marks of its staffing level, a break going from one to the next, four of
//                  five always at work, a green check at "optimized")
// Every claim and close is a straight line (Open's second row to Claimed's second row, Claimed's first row to Closed's first row: the board is set for it, `lane`); who claims
// sits on the mission and the same face closes it; a mission that closes lands at the top of Closed. Written 2026-12-05.
import {ANCHOR, CUT_FPS, CUT_H, CUT_W, FIT, M, SAID, TIGHT, WORDS, clamp, cursorPlan, cutMaker, keyed, prog, story, voiceOf} from './cutCore.mjs';
import {cutVoiceMeasured, cutVoiceSeconds} from './cutVoice.mjs';
import {voiceClock} from './efficiencyVoice.mjs';
import {CREW, POPS, TR, XF, crewAt, on, popped, tellers} from './sectionCore.mjs';
import {BOARD as TB, CARD as TCARD, FULL, TABLET as TPX, boardPoint} from './efficiencyCut.mjs';
import {WHOLE as FULL_VIEW, about} from './motionCore.mjs'; // (the motion look's camera: `motionLook`)

export {CUT_FPS, CUT_H, CUT_W};
export const BREAK_WEB_BOARD = 'website-break'; // the board it is kept under (its variations, comments, retyped words: content/storyboard/website-break.json)
export const BREAK_WEB_CUT_ID = 'BA-Cut';       // its id in the Remotion project, and where its retyped words are kept: edits.cuts['BA-Cut']

// the opening title (the script's first line), two lines as equal as its words allow
export const TITLE_WORDS = {lines: ['Effective Break Management Is', 'Key To Business Efficiency'], mark: {all: true, kind: 'underline'}};
// 2 · a line that introduces what follows is a title in the middle (every telling but the motion look, which draws it)
export const INTRO_TITLES = {penalties: ['Missing Mandatory Breaks', 'Can Result In Severe Penalties', 'And Legal Liability']};
// ---- the words of the film told without the narrator: {id: [label, lines]}, a label of two or three words, a sentence of two short lines (retyped: edits.cuts['BA-Cut']) ----
export const SAYS = {
  boards: ['On the team board', ['Mandatory Breaks Are', 'Part Of The Team Board']],
  posted: ['Posted automatically', ['Each Break Is Posted', 'From The Work Schedule']],
  limit: ['Adequate staffing', ['Only A Few People', 'On Break At Once']],
  see: ['Seen by everyone', ['On Break, Returning,', 'And Going Next']],
  informed: ['Always informed', ['The Team Prepares', 'As Staffing Changes']],
};
// the closing title (the script's last line), typed like the opening one; its id is `conclusion`
export const CLOSING_WORDS = ['Optimal Performance Requires', 'That Staffing Levels Be Properly', 'Managed And Optimized'];
// WHAT THE NARRATOR SAYS: THE USER'S SCRIPT, WORD FOR WORD (the narration's section "Break Automation"). Change a line here or in the script box over the video on the page
// ('<id>:voice'), then make its voice (`npm run gen:voice -- --video website-break --layout narrator`)
export const NARRATION = {
  title: 'Effective break management is key to business efficiency',
  penalties: 'Missing mandatory breaks can result in severe penalties, and legal liability',
  boards: 'To optimize break management, mandatory breaks can be incorporated into Team Boards',
  posted: 'Each person\'s break can be automatically posted, based on their work schedule',
  limit: 'To maintain adequate staffing, a limited number of people can take breaks simultaneously',
  see: 'Everyone can see who is on break, who is returning from break, and who is going next',
  informed: 'As staffing levels fluctuate, team members are seamlessly informed to prepare accordingly',
  conclusion: 'Optimal performance requires that staffing levels be properly managed and optimized',
};
// (no step line of mine in this film: eight lines, each with its own picture)
export const STEP_LINES = {};

// ---- THE MOTION LOOK's words (`MOTION_LAYOUT`): each sentence's KEY WORDS, the part that matters between two `*`. THEY ARE THE WORDS BEING SAID (the CEO, 2026-12-02): a
// part of the narrator's line, in his words and their order; a line's words CHANGE as he goes on (`steps` in `motionLook`). Under the tablet: one line of at most 46 letters ----
export const MOTION_LAYOUT = 'narrator-motion';
const MOTION_WORDS = {
  penalties: ['Missing *Mandatory Breaks*'],
  boards: ['*Mandatory Breaks* Can Be Incorporated'],
  posted: ['Each Person’s Break', 'Can Be *Automatically Posted*'],
  limit: ['To Maintain *Adequate Staffing*'],
  see: ['Everyone Can See *Who Is On Break*'],
  informed: ['As *Staffing Levels* Fluctuate'],
};
const MOTION_EM = {title: ['Break', 'Management', 'Efficiency'], conclusion: ['Optimal', 'Performance', 'Managed', 'Optimized']};

// ---- the team (public/avatars; components/sections/parts.jsx `AVATAR` has the same) ----
export const PEOPLE = {
  ben: {name: 'Ben R', src: '/avatars/03.png'}, anna: {name: 'Anna F', src: '/avatars/02.png'}, leo: {name: 'Leo T', src: '/avatars/01.png'},
  carla: {name: 'Carla M', src: '/avatars/04.png'}, dan: {name: 'Dan K', src: '/avatars/05.png'},
};
export const TEAM = 'Operations Team'; // the board's name (Workflow Automation's)
export const LIMIT = 2;                // how many people can be on break at once
// the work on the board when the film starts (seconds when the first break is posted, 12:00:00): one mission open, one being done, one done
const WORK = {
  x0: {title: 'Restock Shelves', type: 'Task', points: 10, time: '11:40 AM', age: 1200},
  w2: {title: 'Check The Storage Room', type: 'Checklist', points: 15, time: '11:25 AM', age: 2100, exec: 840, who: 'carla'},
  dl: {title: 'Receive The Delivery', type: 'Task', points: 10, time: '10:45 AM', age: 1650, exec: 1145, who: 'dan'},
};
// the work schedule (the card at the tablet's right): each person's shift and the hour of their break; the breaks' missions are named after them
export const SCHEDULE = [
  {who: 'ben', shift: '8:00 AM - 4:30 PM', at: '12:00 PM', id: 'bb'}, {who: 'anna', shift: '8:00 AM - 4:30 PM', at: '12:05 PM', id: 'ba'},
  {who: 'leo', shift: '8:30 AM - 5:00 PM', at: '12:10 PM', id: 'bl'}, {who: 'carla', shift: '9:00 AM - 5:30 PM', at: '12:40 PM', id: 'bc'},
  {who: 'dan', shift: '9:30 AM - 6:00 PM', at: '1:10 PM', id: null},
];
export const breakTitle = who => `Lunch Break - ${PEOPLE[who].name}`;
// how long Ben R's and Anna F's breaks are when they come back (a thirty-minute break: just under it), and the hour Carla M's is posted (seconds after 12:00:00)
const BREAK_LEN = {ben: 29 * 60 + 45, anna: 29 * 60 + 38}, CARLA_AT = 40 * 60;

// ---- where things are (the stage's px; the room over the words ends at y 744) ----
export const TAB = FULL; // the tablet, whole, in the middle of the room (efficiencyCut `FULL`: Workflow Automation's `TAB`)
const frameX = FULL.x + (TPX.frame.x * FULL.w) / TPX.w, frameW = (TPX.frame.w * FULL.w) / TPX.w; // the tablet's frame on the stage, before any camera
// the camera of the tablet (inside the art: efficiencyCut `view`: what is at (fx, fy) comes to the middle of the room, `z` times bigger)
const WHOLE_CAM = {fx: ANCHOR.x, fy: ANCHOR.y, z: 1};
// the tablet at the left, a little smaller, the schedule at its right: its frame from x `left`, the people's places at its left still in the picture
const SIDE = {z: 0.88, left: 157};
export const SIDE_CAM = {fx: frameX + (ANCHOR.x - SIDE.left) / SIDE.z, fy: ANCHOR.y, z: SIDE.z};
const sideRight = SIDE.left + frameW * SIDE.z; // (where the tablet's frame ends then)
// the schedule (its own px: components/remotion/BreakWebCut.jsx `Schedule`; 66 + 5 x 60 + 86)
export const SCHED = {w: 560, h: 452, x: Math.round(sideRight + 32), y: Math.round(ANCHOR.y - 226)};
// a camera on the board's columns `a` to `b` and their first `n` missions (Workflow Automation's `COL_CAM`): the tabs and those missions in the room over the words
const colMid = c => boardPoint(FULL, TB.col(c) + TCARD.w / 2, 0).x;
const colsCam = (a, b, n, zMax = 1.5) => { const top = boardPoint(FULL, 0, TB.tabTop).y, bottom = boardPoint(FULL, 0, TB.slot(n - 1) + TCARD.h).y; return {fx: (colMid(a) + colMid(b)) / 2, fy: (top + bottom) / 2, z: Math.min(zMax, 686 / (bottom - top))}; };
const POST_CAM = colsCam(0, 1, 2, 1.3);  // 3 · Open and Claimed, a break posted and taken (the people's places at the tablet's left still seen)
const seatLeft = FULL.x - ((CREW.s + CREW.gap) * FULL.w) / 1000; // where a person stands at the tablet's left (SectionParts `CrewFace`: the tablet's box is 1000 of its units wide)
// 6 · Claimed: who is on break (nobody stands at the tablet's left then: who waits is gone while Claimed and Closed are lit, a face is never cut by the picture: `crewOf`)
const ON_CAM = colsCam(1, 1, 2);
const BACK_CAM = colsCam(1, 2, 3);       // 6 · Claimed and Closed: who is returning
// 6 · Open and who waits in front of it at the tablet's left: who is going next (the two in the middle of the picture, a little closer: Open is the board's first section)
const NEXT_CAM = (() => { const right = boardPoint(FULL, TB.col(0) + TCARD.w, 0).x; return {...colsCam(0, 0, 2, 1.75), fx: (seatLeft + right) / 2}; })();
// the motion look's disc of scene 2 (the camera goes into it: its blue is the next backdrop), in the middle of the room
export const HUB = {x: 800, y: 392, r: 96};

const RUN = 0.9; // a stretch of the clock running fast (the plan's seconds)
const T = 'tablet';
const P = {
  card: id => on(T, `[data-mt="to"] .mi-card-button[data-mission-id="${id}"] .chip`), // (a mission of the board: what a person holds)
  count: '[data-rc-layer="schedule"] [data-ba="count"]', row: who => `[data-rc-layer="schedule"] [data-ba="row-${who}"]`,
};

// where the narrator gets to a word of his line, as a share of the `seconds` the line takes (Training Innovation's `saidShare`: lib/remotion/efficiencyVoice.mjs `voiceClock`); no line,
// or no such word: `or`
function saidShare(c, word, or = 0.5, seconds = 0, measured = null, nth = 1) {
  if (!c.voice) return or;
  const said = voiceClock(c.voice, seconds, {comma: SAID.comma, stop: SAID.stop, measured}), x = said.items.filter(i => i.w && i.w.toLowerCase().replace(/[^a-z-]/g, '').startsWith(word))[nth - 1];
  return x ? x.from / said.seconds : or;
}

// ---- the cut, made from its words ----
// words: {key: text} (lib/remotion/cutWords.mjs). `layout`: none (the film told with its own words), 'narrator' (the narrator says the user's script), 'narrator-motion' (the
// motion look). -> the cut: its beats (`B`), its words, its length, and what follows the time (`stateAt`, `tabCamAt`, `marksAt`, `artAt` ...)
function build(words, {layout = null} = {}) {
  // (NO LULL BETWEEN TWO STATEMENTS in the motion look, the CEO's review of 2026-12-03: cutCore `TIGHT`)
  const voicing = voiceOf(BREAK_WEB_CUT_ID, layout, NARRATION), st = story(words, {title: TITLE_WORDS, slide: true, ...voicing, tight: layout === MOTION_LAYOUT ? TIGHT : null}), {B} = st;
  const {hand, finish: handDone} = cursorPlan(); // (no cursor in this film: the people act)
  const {say, next, last, acted, read} = tellers(st, SAYS);
  const motion = layout === MOTION_LAYOUT; // (the motion look: `motionLook`, at the end)
  // how long a sentence's action can take for it to be played at its own speed and end on the narrator's last word (cutCore `FIT`): his line's seconds; none: `min`
  const paceOf = (c, min) => (c.voice ? Math.max(min, cutVoiceSeconds(voicing.voice, c.id, c.voice) - FIT.early - FIT.lead) : min);
  const lineOf = c => (c.voice ? cutVoiceSeconds(voicing.voice, c.id, c.voice) : 0), foundIn = c => (c.voice ? cutVoiceMeasured(voicing.voice, c.id, c.voice) : null);
  // the second the narrator gets to `word` in sentence `c` whose action takes `own` s (none said: `or` of the way; `nth`: the word's nth time in the line)
  const saidAt = (c, own, word, or, nth = 1) => c.written + saidShare(c, word, or, lineOf(c), foundIn(c), nth) * own;
  // ... of a line that is only read (no fit there: the plan's seconds are the film's, and his line starts at `c.white`)
  const heard = (c, word, or, nth = 1) => c.white + saidShare(c, word, or, lineOf(c), foundIn(c), nth) * lineOf(c);
  // a line that introduces what follows: a title in the middle, nothing under it
  const titled = (id, at) => { const c = st.say(id, '', INTRO_TITLES[id], at); c.closing = true; read(c); return c; };
  // the title is there from the first frame, its words underlined as the narrator reads it
  st.title.still = true;
  B.mark = 0.9;

  // 2 · "Missing mandatory breaks can result in severe penalties, and legal liability": a title in the middle; the motion look draws it (`motionScenes`)
  const penalties = titled('penalties', B.titleOut + 0.25);
  if (motion) penalties.closing = false; // (not a title there: a drawn scene with its key words under it)

  // 3 · "To optimize break management, mandatory breaks can be incorporated into Team Boards": the team's tablet comes in, at work. "mandatory breaks": the camera goes closer
  // on Open and Claimed and Ben R's break is posted, under the work mission; "incorporated": Ben R, in front of its row, takes it straight to Claimed and sits on it;
  // "Team Boards": the camera is back on the whole board
  const boards = say('boards', next(penalties));
  B.tab0 = boards.at; // (the tablet's clock: every timer on it goes on from here)
  // (NO SECOND OF EMPTY PICTURE: the tablet comes as the title before it has gone, `WORDS.out` after its `until`, so it is there as this sentence's label slides in)
  B.tabIn = motion ? B.tab0 : Math.min(B.tab0, penalties.until + WORDS.out + 0.02);
  const b0 = paceOf(boards, 4.4), settle = motion ? 0.9 : TR; // (`settle`: the tablet is there: tilted in space and settling in the motion look)
  B.post0 = Math.max(boards.written, B.tab0 + settle + 0.5, saidAt(boards, b0, 'mandatory', 0.38) - 0.1);
  B.camIn = B.post0 - TR * 0.8; // (the camera gets there as the break pops, never before it)
  B.benIn = B.post0 + POPS + 0.1;
  B.benGo = Math.max(B.benIn + 0.4, saidAt(boards, b0, 'incorporated', 0.6) - CREW.go);
  B.benClaim = B.benGo + CREW.go;
  B.benSat = B.benClaim + M + 0.04 + CREW.sit;
  B.camBack = Math.max(B.benSat + 0.1, saidAt(boards, b0, 'team', 0.85) - TR * 0.6);
  acted(boards, Math.max(boards.written + b0, B.camBack + TR + 0.2));

  // 4 · "Each person's break can be automatically posted, based on their work schedule": the tablet glides to the left, the work schedule comes at its right. The clock runs:
  // "posted": 12:05, Anna F's break pops on the board, her row lit; "work schedule": 12:10, Leo T's. Carla M closes her work mission while the first minutes pass
  const posted = say('posted', next(boards));
  const p0 = paceOf(posted, 4.2), RUN1 = CREW.out + M + 0.12; // (the first run is as long as Carla M's close: the break is posted as her mission has landed)
  B.sched = posted.at;
  const r1 = Math.max(posted.written, B.sched + M + 0.1, saidAt(posted, p0, 'posted', 0.5) - RUN1);
  B.run1 = [r1, r1 + RUN1];
  B.wOut = r1; B.wClose = B.wOut + CREW.out; B.wBack = B.wClose + M + 0.04; // (Carla M comes out of her mission, takes it to Closed, lets go)
  B.post1 = B.run1[1];
  const r2 = Math.max(B.post1 + POPS + 0.25, saidAt(posted, p0, 'based', 0.62) - 0.1);
  B.run2 = [r2, r2 + RUN];
  B.post2 = B.run2[1];
  acted(posted, Math.max(posted.written + p0, B.post2 + POPS + 0.5));
  st.mark(B.post1 + 0.1, B.run2[0] + 0.3, [P.row('anna')], 5);
  st.mark(B.post2 + 0.1, posted.until, [P.row('leo')], 5);

  // 5 · "To maintain adequate staffing, a limited number of people can take breaks simultaneously": "adequate staffing": the counter outlined (one of two on break);
  // "a limited number": Anna F takes her break, straight to Claimed under Ben R's: two of two; "simultaneously": Leo T goes to his and is refused: he waits at its edge
  const limit = say('limit', next(posted));
  const l0 = paceOf(limit, 4.6);
  B.count = Math.max(limit.written, saidAt(limit, l0, 'adequate', 0.18) - 0.15);
  B.annaIn = Math.max(limit.written, B.count + 0.1);
  B.annaGo = Math.max(B.annaIn + 0.4, saidAt(limit, l0, 'limited', 0.4) - CREW.go - 0.1);
  B.annaClaim = B.annaGo + CREW.go;
  B.annaSat = B.annaClaim + M + 0.04 + CREW.sit;
  B.leoIn = B.annaSat - 0.1; // (his face in front of his break once she has sat: one person at a time)
  B.leoTry = Math.max(B.leoIn + 0.4, saidAt(limit, l0, 'simultaneously', 0.8) - CREW.go - 0.15);
  B.refused = B.leoTry + CREW.go; // (he is at his mission's right edge, where a mission is taken from: refused. He STAYS there, his break's name clear under the pill, and goes with the schedule)
  acted(limit, Math.max(limit.written + l0, B.refused + 0.9));
  st.mark(B.count, limit.until, [P.count], 6);

  // 6 · "Everyone can see who is on break, who is returning from break, and who is going next": the schedule goes; each section at its word, the camera in on it and
  // everything else dimmed. "who is on break": Claimed, the breaks' minutes passing; "who is returning": Ben R takes his mission to Closed; "who is going next": Open
  const see = say('see', next(limit));
  const s0 = paceOf(see, 5.4);
  B.cardOut = see.at;
  B.cols = [Math.max(see.written, B.cardOut + TR * 0.6 + 0.1, saidAt(see, s0, 'who', 0.2) - 0.15)];
  B.benOut = Math.max(B.cols[0] + 1.3, saidAt(see, s0, 'returning', 0.5) - 0.2); // (he comes out of his mission)
  B.benClose = B.benOut + CREW.out; B.benBack = B.benClose + M + 0.04;
  B.run3 = [B.cols[0] + 0.35, B.benClose]; // (twenty minutes pass while Claimed is lit)
  B.cols.push(B.benOut - 0.25);            // (Closed lit with Claimed, the camera between the two)
  B.onDim = B.benBack + 0.1;               // (Claimed dims once he has landed)
  B.cols.push(Math.max(B.benBack + 0.7, saidAt(see, s0, 'going', 0.84) - 0.15));
  B.leoOff = B.cardOut + 0.3;  // (Leo T has gone, where he stood at his mission's edge, as the camera leaves for Claimed: no face at the picture's edge while a section is lit)
  B.leoNext = B.cols[2] - 0.12; // (he pops whole at his place in front of Open as the camera gets there: who is going next)
  acted(see, Math.max(see.written + s0, B.cols[2] + TR + 0.7));
  B.spotOut = st.until(see);

  // 7 · "As staffing levels fluctuate, team members are seamlessly informed to prepare accordingly": the tablet at the left again, the schedule back. "staffing levels":
  // Leo T takes his break (two of two); "team members": Anna F returns (one of two); "prepare": 12:40, Carla M's break is posted and she comes to stand in front of it
  const informed = say('informed', next(see));
  const i0 = paceOf(informed, 4.8);
  B.back2 = informed.at;
  B.leoGo = Math.max(informed.written, B.back2 + M + 0.1, saidAt(informed, i0, 'staffing', 0.1) - CREW.go);
  B.leoClaim = B.leoGo + CREW.go;
  B.leoSat = B.leoClaim + M + 0.04 + CREW.sit;
  B.annaOut = Math.max(B.leoSat + 0.75, saidAt(informed, i0, 'team', 0.42) - CREW.out);
  B.annaClose = B.annaOut + CREW.out; B.annaBack = B.annaClose + M + 0.04;
  B.run4 = [B.leoSat + 0.05, B.annaClose]; // (ten minutes: Anna F's break ends just under thirty)
  B.post3 = Math.max(B.annaBack + 0.35, saidAt(informed, i0, 'prepare', 0.8) - 0.35);
  B.run5 = [B.annaBack + 0.02, B.post3];   // (to 12:40 exactly, as Carla M's break is posted)
  B.carlaIn = B.post3 + POPS * 0.6;
  acted(informed, Math.max(informed.written + i0, B.carlaIn + 0.7));
  st.mark(B.post3 + 0.1, informed.until, [P.row('carla')], 5);

  // 8 · THE CLOSING TITLE (the script's last line): the picture goes with the words before it, and the title is typed in the middle as the opening one is; the film ends on it
  B.artOut = st.until(informed);
  B.artGone = B.artOut + (motion ? 0.3 : TR); // (the art has gone: in the motion look with the key words, 0.3 s after `until`, and only then does the title's backdrop come)
  const conclusion = st.say('conclusion', '', CLOSING_WORDS, next(informed) + 0.25);
  conclusion.closing = true;
  conclusion.stays = true;
  read(conclusion);
  B.end = last(conclusion); // (with the titles added after the film's last sentence)
  B.total = B.end - 0.15;   // (the film's last frame is before these words would have gone)
  // (the motion look: every sentence's key words, the ones retyped, else the film's: `MOTION_WORDS`)
  if (motion) for (const c of st.captions) if (MOTION_WORDS[c.id]) { c.original.key = MOTION_WORDS[c.id]; c.key = c.key ?? MOTION_WORDS[c.id]; }

  const told = st.finish();
  // (the motion look's art is there from the first frame: the drawing round the title; every other telling's comes with the tablet)
  told.artAt = () => ({op: 1, x: 0, y: 0}); // (the tablet, the people and the schedule come and go by themselves: `stateAt`, `tabIn`, `artOut`; the motion look then draws round the closing title)
  // the band's color: under the words while the tablet is on; none under a title in the middle
  told.shadeAt = t => prog(t, B.tabIn, M) * (1 - prog(t, B.artOut, M));
  const cursorAt = handDone();

  // THE TABLET'S OWN CAMERA (inside the art; the mobile film's never moves): closer on Open and Claimed as the first break is posted and taken; the tablet at the left
  // while the schedule is at its right; in on each section as it is named; at the left again
  const tabCamAt = t => keyed([{t: 0, v: WHOLE_CAM}, {t: B.camIn, v: POST_CAM, dur: TR}, {t: B.camBack, v: WHOLE_CAM, dur: TR}, {t: B.sched, v: SIDE_CAM, dur: M},
    {t: B.cardOut + 0.1, v: ON_CAM, dur: Math.max(TR, B.cols[0] - B.cardOut)}, {t: B.cols[1] - TR * 0.3, v: BACK_CAM, dur: TR}, {t: B.cols[2] - TR, v: NEXT_CAM, dur: TR}, {t: B.back2, v: SIDE_CAM, dur: M}], t);
  told.tabCamAt = tabCamAt;

  // ---- THE BOARD'S CLOCK: real seconds (`told.since`), plus the stretches where a break's minutes pass, the clock running fast (the user's rule of 2026-12-05: where a time
  // is captured its timers run fast). `S(t)`: the board's seconds from the tablet's first second. Each run adds what is needed for the clock to read the hour its story needs
  // at its end: 12:05 and 12:10 as Anna F's and Leo T's breaks are posted, Ben R's and Anna F's breaks just under thirty minutes as they return, 12:40 for Carla M's ----
  const real = (a, b) => told.since(a, b);
  const RUNS = [];
  const S = t => real(t, B.tab0) + RUNS.reduce((n, r) => n + r.jump * clamp(real(t, r.from) / Math.max(1e-6, real(r.to, r.from))), 0);
  const day = t => S(t) - S(B.post0); // (seconds after 12:00:00, the second Ben R's break is posted)
  const runTo = ([from, to], need) => RUNS.push({from, to, jump: Math.max(0, need())});
  runTo(B.run1, () => 300 - day(B.post1));
  runTo(B.run2, () => 600 - day(B.post2));
  runTo(B.run3, () => BREAK_LEN.ben - (S(B.benClose) - S(B.benClaim)));
  runTo(B.run4, () => BREAK_LEN.anna - (S(B.annaClose) - S(B.annaClaim)));
  runTo(B.run5, () => CARLA_AT - day(B.post3));
  const hourOf = s => { const d = 12 * 3600 + Math.max(0, s), h = Math.floor(d / 3600) % 24, m = Math.floor(d / 60) % 60; return `${((h + 11) % 12) + 1}:${String(m).padStart(2, '0')} ${h < 12 ? 'AM' : 'PM'}`; };

  // ---- the board at a step of the story: 0 at work, 1 Ben R's break posted, 2 he has taken it, 3 Carla M has closed her work, 4 Anna F's posted, 5 Leo T's posted, 6 Anna F
  // has taken hers, 7 Ben R is back, 8 Leo T has taken his, 9 Anna F is back, 10 Carla M's posted. Every timer is said here, in the board's seconds (`S`). The order in a
  // column: Open by `openOrder` (the work first, it is older); Claimed by `lane` (who came later is UNDER: a claim lands on its own row); Closed, the last one on top ----
  const STEPS = [[B.post0, 1, 'pop'], [B.benClaim, 2], [B.wClose, 3], [B.post1, 4, 'pop'], [B.post2, 5, 'pop'], [B.annaClaim, 6], [B.benClose, 7], [B.leoClaim, 8], [B.annaClose, 9], [B.post3, 10, 'pop']];
  const stepAt = t => STEPS.reduce((n, [at, s]) => (t >= at ? s : n), 0);
  const secs = (t, from, stop = Infinity) => Math.floor(Math.max(0, S(Math.min(t, stop)) - S(from)));
  function missionsAt(s, t) {
    const base = (id, m, rest) => ({id, title: m.title, type: m.type, points: m.points ?? null, date: '09-23-26', time: m.time, ...rest});
    const wDone = s >= 3, wStop = wDone ? B.wClose : t, list = [
      base('x0', WORK.x0, {status: 'open', openOrder: 0, ageSeconds: Math.floor(WORK.x0.age + day(t))}),
      base('w2', WORK.w2, {status: wDone ? 'closed' : 'claimed', ...(wDone ? {stopped: 2} : {lane: 0, started: 1}), performer: PEOPLE.carla.name,
        ageSeconds: Math.floor(WORK.w2.age + day(Math.min(t, wStop))), executionSeconds: Math.floor(WORK.w2.exec + day(Math.min(t, wStop)))}),
      base('dl', WORK.dl, {status: 'closed', stopped: 1, performer: PEOPLE.dan.name, ageSeconds: WORK.dl.age, executionSeconds: WORK.dl.exec}),
    ];
    // a break: posted at step `post`, taken at `claim`, closed at `close` (none: not in the film); `n`: its place in Open and its lane in Claimed; `done`: its turn in Closed
    const brk = (id, who, at, n, post, postAt, claim, claimAt, close, closeAt, done) => {
      if (s < post) return;
      const status = close != null && s >= close ? 'closed' : claim != null && s >= claim ? 'claimed' : 'open', stop = status === 'closed' ? closeAt : Infinity;
      list.push(base(id, {title: breakTitle(who), type: 'Task', points: null, time: at}, {status, openOrder: n, ...(status === 'claimed' ? {lane: n, started: n} : status === 'closed' ? {stopped: done} : null),
        performer: status === 'open' ? undefined : PEOPLE[who].name, ageSeconds: secs(t, postAt, stop), executionSeconds: status === 'open' ? undefined : secs(t, claimAt, stop)}));
    };
    brk('bb', 'ben', '12:00 PM', 1, 1, B.post0, 2, B.benClaim, 7, B.benClose, 3);
    brk('ba', 'anna', '12:05 PM', 2, 4, B.post1, 6, B.annaClaim, 9, B.annaClose, 4);
    brk('bl', 'leo', '12:10 PM', 3, 5, B.post2, 8, B.leoClaim, null, null, null);
    brk('bc', 'carla', '12:40 PM', 4, 10, B.post3, null, null, null, null, null);
    return list;
  }
  // the board it shows and the one it comes from while a mission moves (components/remotion/MotionBoard.jsx glides each card from where it was to where it is); `pops`: how
  // far each break has popped in
  function boardAt(t) {
    const s = stepAt(t), move = STEPS.find(([at, k, kind]) => k === s && kind !== 'pop' && t < at + M);
    return {to: missionsAt(s, t), from: move ? missionsAt(s - 1, t) : null, p: move ? prog(t, move[0], M) : 1, step: s,
      pops: {bb: popped(t, B.post0), ba: popped(t, B.post1), bl: popped(t, B.post2), bc: popped(t, B.post3)}};
  }

  // ---- THE PEOPLE (sectionCore `crewAt`, SectionParts `Crew`): each at the tablet's left in front of the SECOND row, where a break is taken from, one at a time; who claims
  // sits on the mission, the same face comes out to close it and is gone. Carla M sits on her work mission from the first frame (a claim long before the film); she is seen
  // again in front of her own break at the end (`carla2`: a second face of hers, the first has gone with her work) ----
  const FACES = [{who: 'carla', row: 0}, {who: 'ben', row: 1}, {who: 'anna', row: 1}, {who: 'leo', row: 1}, {who: 'carla2', row: 1}];
  const TURNS = [
    {who: 'carla', card: P.card('w2'), go: -100},
    {who: 'ben', card: P.card('bb'), go: B.benGo},
    {who: 'carla', card: P.card('w2'), go: B.wOut, back: B.wBack},
    {who: 'anna', card: P.card('ba'), go: B.annaGo},
    {who: 'ben', card: P.card('bb'), go: B.benOut, back: B.benBack},
    {who: 'leo', card: P.card('bl'), go: B.leoGo},
    {who: 'anna', card: P.card('ba'), go: B.annaOut, back: B.annaBack},
  ];
  const facePop = {carla: () => 1, ben: t => popped(t, B.benIn), anna: t => popped(t, B.annaIn), leo: t => (t < B.leoNext ? popped(t, B.leoIn) * (1 - prog(t, B.cardOut, 0.3)) : popped(t, B.leoNext)), carla2: t => popped(t, B.carlaIn)};
  function crewOf(t) {
    return crewAt(t, FACES, TURNS, 0).map(p => {
      const who = p.who === 'carla2' ? 'carla' : p.who, me = {...p, name: PEOPLE[who].name, src: PEOPLE[who].src, pop: facePop[p.who](t)};
      // 5 · Leo T's try: to his mission's right edge, and he stays there (no mission moves: he is refused) until he goes with the schedule (`leoOff`); he is back at his place,
      // popping in front of Open, at `leoNext`
      if (p.who === 'leo' && t >= B.leoTry && t < B.leoOff + 0.05) me.ride = {card: P.card('bl'), from: 'seat', closes: false, home: false, go: prog(t, B.leoTry, CREW.go), sit: 0, back: 0};
      return me;
    });
  }

  // ---- THE WORK SCHEDULE at `t`: the clock, each person's state, who is on break, the counter ----
  const bump = (t, at, d = 0.7) => { const x = (t - at) / d; return x > 0 && x < 1 ? Math.sin(Math.PI * x) : 0; }; // (a row or a number pops once as it changes)
  const HALF = M * 0.5; // (a state changes as its mission is half way)
  function scheduleAt(t) {
    const state = {
      ben: t >= B.benClose + HALF ? 'back' : t >= B.benClaim + HALF ? 'onbreak' : t >= B.post0 ? 'posted' : 'scheduled',
      anna: t >= B.annaClose + HALF ? 'back' : t >= B.annaClaim + HALF ? 'onbreak' : t >= B.post1 ? 'posted' : 'scheduled',
      leo: t >= B.leoClaim + HALF ? 'onbreak' : t >= B.refused ? 'waiting' : t >= B.post2 ? 'posted' : 'scheduled',
      carla: t >= B.post3 ? 'posted' : 'scheduled', dan: 'scheduled',
    };
    const changes = {ben: [B.benClose + HALF], anna: [B.post1, B.annaClaim + HALF, B.annaClose + HALF], leo: [B.post2, B.refused, B.leoClaim + HALF], carla: [B.post3], dan: []};
    const out = ['ben', 'anna', 'leo'].filter(who => state[who] === 'onbreak'), n = out.length;
    return {
      clock: hourOf(day(t)), rows: SCHEDULE.map(r => ({...r, name: PEOPLE[r.who].name, src: PEOPLE[r.who].src, status: state[r.who], ping: Math.max(0, ...changes[r.who].map(at => bump(t, at)))})),
      onBreak: out.map(who => ({who, src: PEOPLE[who].src})), n, full: n >= LIMIT, working: SCHEDULE.length - n,
      bump: Math.max(bump(t, B.annaClaim + HALF, 0.5), bump(t, B.benClose + HALF, 0.5), bump(t, B.leoClaim + HALF, 0.5), bump(t, B.annaClose + HALF, 0.5)),
      refused: t >= B.refused && t < B.leoClaim ? 1 - prog(t, B.refused + 1.3, 0.4) : 0, shake: bump(t, B.refused, 0.6),
    };
  }

  // ---- what the picture shows at `t` ----
  function stateAt(t) {
    // (`gone`: the art goes before the closing title. The motion look: in the 0.4 s BEFORE the title's pale backdrop comes, `artGone`: never a pale veil over a standing tablet)
    const gone = motion ? 1 - prog(t, B.artGone - 0.4, 0.4) : 1 - prog(t, B.artOut, TR), tabOp = prog(t, B.tabIn, motion ? 0.25 : XF) * gone;
    if (tabOp <= 0.001) return {tablet: null, crew: null, schedule: null, tag: null, side: 0};
    // how far the schedule is at the tablet's right (the mobile film: the tablet at the top, the schedule under it)
    const side = prog(t, B.sched, M) * (1 - prog(t, B.cardOut, M)) + prog(t, B.back2, M);
    const cardIn = M * 0.8, cardOp = (prog(t, B.sched + cardIn, XF) * (1 - prog(t, B.cardOut, 0.3)) + prog(t, B.back2 + cardIn, XF)) * gone; // (it comes once the tablet has left its place: never one over the other)
    // 6 · the section that is lit while everything else is dimmed: Claimed, then Closed with it, then Closed alone, then Open
    const closedLit = prog(t, B.cols[1], 0.4) * (1 - prog(t, B.cols[2] - 0.2, 0.4));
    const spot = {op: prog(t, B.cols[0] - 0.1, 0.4) * (1 - prog(t, B.spotOut, 0.4)), cols: [prog(t, B.cols[2] - 0.2, 0.4), 1 - prog(t, B.onDim, 0.4), closedLit]};
    return {
      tablet: {op: tabOp, elapsed: Math.floor(Math.max(0, S(t))), clock: hourOf(day(t)), ...boardAt(t), spot},
      // (the faces that are WITH a mission come once the tablet has settled: until then the card says its performer itself: SectionParts `Crew`'s `on`)
      crew: crewOf(t), crewOn: prog(t, (motion ? B.tab0 + settle : B.tabIn + XF) - 0.1, 0.3),
      schedule: cardOp > 0.001 ? {op: cardOp, pop: t < B.cardOut + 0.4 ? clamp((t - B.sched - cardIn) / 0.5) : clamp((t - B.back2 - cardIn) / 0.5), ...scheduleAt(t)} : null,
      // 5 · "Limit reached", at the mission Leo T could not take
      tag: t >= B.refused && t < B.refused + 1.7 ? {op: 1 - prog(t, B.refused + 1.3, 0.35), pop: popped(t, B.refused), card: P.card('bl')} : null,
      side,
    };
  }
  const drawn = motion ? motionScenes() : null;
  return {
    words, layout, fps: CUT_FPS, B, captions: st.captions, scenes: [], marks: st.marks, hand, title: st.title, ui: st.ui, seconds: told.realAt(B.total), frames: Math.ceil(told.realAt(B.total) * CUT_FPS),
    ...told, cursorAt, stateAt,
    // (the motion look: no band, the sentences' key words drawn its way, captions for the voice, and what it needs: `motionLook`)
    look: motion ? {keywords: true, captions: true, motion: motionLook(drawn)} : null,
    // THE DRAWN SCENES OF THIS FILM, each a clip of its own on the page (lib/storyboardIllustrations.mjs): the plan's seconds it is on
    illustrations: motion ? [{id: 'rhythm', from: 0, to: B.titleOut + 0.3}, {id: 'penalties', from: drawn.penalties.from, to: drawn.penalties.out}, {id: 'schedule', from: B.sched - 0.2, to: B.cardOut + XF}, {id: 'level', from: drawn.level.from, to: B.total}]
      : [{id: 'schedule', from: B.sched - 0.2, to: B.cardOut + XF}],
  };

  // ---- THE MOTION LOOK OF THIS FILM (`MOTION_LAYOUT`; lib/remotion/motionCore.mjs; Certification Tracking's and Auditing Effectively's `motionLook` are its models) ----
  // the beats of its two drawn scenes (components/remotion/BreakWebMotion.jsx), each at the narrator's own words:
  //   rhythm     round the opening title, NO WORDS: the team's five faces pop over it (`faces`); as the title is read a break's badge hops from one to the next, one at a
  //              time (`hops`); at "business efficiency" five bars rise under it, one after the other, an arrow drawn over them (`bars`, `arrow`). It goes with the title
  //   penalties  "Missing mandatory breaks can result in severe penalties, and legal liability": a blue disc pops in the middle (`hub`); four breaks, each with its person
  //              and its hour, pop round it (`pills`); "breaks": each is struck in red, missed (`missed`); "severe penalties": a penalty pops on each (`fines`); "legal
  //              liability": a legal notice drops under the disc (`doc`) and is stamped (`stamp`); the camera goes into the disc (`push`), whose blue is the next backdrop
  //   level      round the closing title, NO WORDS: the team's five faces pop under it, each over a green mark of the staffing level (`faces`); at "staffing levels" a break
  //              goes from one person to the next (`hops`): whoever has it leaves his mark empty, so four of five are always at work; at "optimized" a green check (`check`)
  function motionScenes() {
    const pushAt = boards.at - 0.5;
    const ts = told.titleSaid, word = (i, or) => (ts ? ts.from + (ts.starts?.[i] ?? or * ts.seconds) : or * B.titleOut); // (the second the narrator says the title's word `i`)
    const go = Math.max(0.75, word(1, 0.14) - 0.1), end = Math.min(B.titleOut - 0.9, Math.max(go + 1.6, word(5, 0.6)));
    const hops = [0, 1, 2, 3, 4].map(i => go + (i * (end - go)) / 4), bars0 = Math.min(B.titleOut - 0.95, Math.max(hops[2], word(6, 0.72) - 0.2));
    const rhythm = {from: 0, faces: [0, 1, 2, 3, 4].map(i => 0.2 + i * 0.09), hops, rest: hops[4] + (end - go) / 4, bars: [0, 1, 2, 3, 4].map(i => bars0 + i * 0.1), arrow: bars0 + 0.35, out: B.titleOut};
    const hub = penalties.at + 0.05, first = Math.max(hub + 0.25, heard(penalties, 'missing', 0.02) + 0.1), pills = [0, 1, 2, 3].map(i => first + i * 0.13);
    const missAt = Math.max(pills.at(-1) + 0.3, heard(penalties, 'breaks', 0.3) - 0.1), missed = pills.map((_, i) => missAt + i * 0.1);
    const fineAt = Math.max(missed.at(-1) + 0.3, heard(penalties, 'severe', 0.55) - 0.2), fines = pills.map((_, i) => fineAt + i * 0.11);
    const doc = Math.min(pushAt - 1.1, Math.max(fines.at(-1) + 0.3, heard(penalties, 'legal', 0.8) - 0.25));
    // round the closing title: the team pops under it once the backdrop is pale; "staffing levels": a break goes from one person to the next; "optimized": the check
    const lv0 = Math.max(conclusion.at + 0.3, B.artGone + 0.5), lgo = Math.max(lv0 + 0.8, heard(conclusion, 'staffing', 0.42) - 0.1), lend = Math.max(lgo + 1.6, heard(conclusion, 'optimized', 0.88) - 0.45);
    const level = {from: lv0 - 0.05, faces: [0, 1, 2, 3, 4].map(i => lv0 + i * 0.09), hops: [0, 1, 2, 3, 4].map(i => lgo + (i * (lend - lgo)) / 4), check: Math.max(lend + 0.4, heard(conclusion, 'optimized', 0.88) + 0.1)};
    return {pushAt, rhythm, level, penalties: {from: penalties.at - 0.1, hub, pills, missed, fines, doc, stamp: doc + 0.5, push: pushAt, out: pushAt + 0.5}};
  }
  //   tones   pale for the title and the missed breaks (drawn for it); BLUE from the disc on (the tablet has its border, the schedule is a bare white card: the user's rule of
  //           2026-12-03, bare white UI is always on the blue); pale for the closing title under the logo
  //   cams    THE CAMERA (motionCore `camAt`) on the whole stage: a slow push through the title and the missed breaks, INTO the disc; a very slow push about the middle
  //           (the people at the picture's left and the schedule at its right both stay clear of its edges), while the schedule is at the tablet's right. NOTHING while the tablet's own camera moves inside the art (`tabCamAt`)
  //   steps   a line's words change as he goes on, each part his own words
  //   enters  the tablet comes tilted in space and settles flat
  function motionLook(sc) {
    const mid = {x: CUT_W / 2, y: 400}, {pushAt} = sc;
    const line = (at, pose, until) => ({at, pose, dur: Math.max(1.5, until - at), ease: 'line'});
    // a step of a sentence's words: `lead` s before the narrator gets to `word` (never in the sentence's first second)
    const step = (c, own, word, or, key, lead = 0.35, nth = 1) => ({at: Math.max(c.at + 0.9, saidAt(c, own, word, or, nth) - lead), key, plain: true});
    const cams = [
      line(0.2, about(1.06, HUB.x, HUB.y), pushAt),
      {at: pushAt, pose: about(16, HUB.x, HUB.y), dur: 0.5, ease: 'in'},
      {at: pushAt + 0.5, pose: FULL_VIEW, dur: 0},
      line(B.sched + M + 0.3, about(1.015, CUT_W / 2, 366), B.cardOut - 0.35), {at: B.cardOut - 0.3, pose: FULL_VIEW, dur: 0.3},
      line(B.back2 + M + 0.3, about(1.015, CUT_W / 2, 366), B.artGone), {at: B.artGone, pose: FULL_VIEW, dur: 0},
    ].filter(k => Number.isFinite(k.at)).sort((a, b) => a.at - b.at);
    return {
      tones: [
        {at: 0, tone: 'pale'},
        {at: pushAt + 0.4, tone: 'blue', dur: 0.05, x: HUB.x, y: HUB.y}, // (the disc the camera has gone into IS the blue backdrop)
        {at: B.artGone, tone: 'pale', dur: 0.45, ...mid},                // (the closing title, under the logo: once the art has gone, and there before its first word)
      ],
      scenes: {rhythm: sc.rhythm, penalties: sc.penalties, level: sc.level},
      steps: {
        penalties: [{at: heard(penalties, 'result', 0.42) - 0.3, key: ['Can Result In *Severe Penalties*'], plain: true}, {at: heard(penalties, 'legal', 0.8) - 0.3, key: ['And *Legal Liability*'], plain: true}],
        boards: [step(boards, b0, 'team', 0.85, ['Into *Team Boards*'], 0.45)],
        posted: [step(posted, p0, 'based', 0.62, ['Based On Their *Work Schedule*'], 0.3)],
        limit: [step(limit, l0, 'limited', 0.4, ['A *Limited Number* Of People'], 0.35), step(limit, l0, 'take', 0.68, ['Can Take Breaks *Simultaneously*'], 0.3)],
        see: [step(see, s0, 'who', 0.42, ['Who Is *Returning From Break*'], 0.3, 2), step(see, s0, 'who', 0.76, ['And Who Is *Going Next*'], 0.4, 3)],
        informed: [step(informed, i0, 'team', 0.42, ['Team Members Are *Seamlessly Informed*'], 0.3), step(informed, i0, 'prepare', 0.8, ['To *Prepare Accordingly*'], 0.45)],
      },
      cams,
      enters: {tablet: [B.tab0, 'tilt']},
      exits: {},
      em: MOTION_EM, logo: 'conclusion',
    };
  }
}
// The cut made from these words (the same object for the same words: a few are kept)
export const makeBreakWebCut = cutMaker(build);
