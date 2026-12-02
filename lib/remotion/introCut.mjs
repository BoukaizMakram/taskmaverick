// The introduction to Taskmaverick, a Remotion film (the user, 2026-11-23: "make an introduction video to taskmaverick just one 1-2 mins video talks about taskmaverick intro
// starting the talk about how taskmaverick helps in training and everything else, stay on the same video style and tone as we have already and talk like to the viewer's problems
// and our solution, make it using remotion of course"; the plan builds in node, NOT looked at, played or rendered). It is the first video of the landing page
// (components/LandingFilm.jsx plays it in Remotion's Player) and the Remotion project D:\Documents\Saas\videos renders it to an MP4 (composition TM-Intro, TM-Intro-Narrator,
// TM-Intro-Narrator-Mobile). The art is components/remotion/IntroCut.jsx: the product's own pieces, set by THIS file as a function of the time, so a frame is the same in the
// Player and in a render.
//
// IT IS TOLD AS THE SECTION FILMS ARE (lib/remotion/sectionCore.mjs says the style, lib/remotion/cutCore.mjs what every cut shares): the title there from the first frame with
// the yellow line travelling under it, the words sliding (a label of two or three words, a sentence of two short lines), the action starting as the words are written, one speed,
// what is done done by the cursor, what is shown outlined in yellow, timers a second a second, a closing title "Taskmaverick ...".
//
// ITS VOICE TALKS TO THE VIEWER (the request; the other films' narrator says what the software can do, in the third person, and never "you"). The two are kept together this way:
//   - the title says what should be, and the narrator reads it as written: the hand of every film
//   - each scene's line is TWO short sentences: the viewer's problem in the second person ("Your team waits to be told what to do."), then the answer in the films' own hand,
//     third person, "can be", about ten everyday words ("Work can be posted for everyone to see, exactly when it is due")
//   - the label still names the benefit in two or three words; the closing title is "Taskmaverick <does this>, so you can ..."
// So only the first half of a line is new to the hand; the look, the titles and the pace are the films'.
//
// TRAINING FIRST, THEN OPERATIONS, one scene for each film of the landing page that has an idea a newcomer needs:
//   1 lessons  · Anna F's phone comes in as the title goes (her face on its island): four Media lessons are posted on her Personal Board, one after the other
//   2 confirm  · the cursor opens the first one: the mission is INSIDE the phone, paged as the real software pages a Media mission: Claim, a swipe from the center to its text,
//                another to its quiz, two options ticked, Submit & Close; the mission closes and her board is back, one lesson less
//   3 correct  · the camera goes on (the phone off to the left, fading): a failed audit's card, and the lesson it triggers popping at its right, a purple arrow between them
//   4 guided   · the Open section of the team board by itself: its tab, three missions posted one after the other, their timers running
//   5 owned    · the board's three sections as their tabs; the first mission under Open; Ben R's avatar takes it to Claimed and sits on it, then closes it; its time and who
//                did it are outlined
//   6 alerts   · the mission nobody took, on its own card: its timer runs orange, then red; the alert ticket it raises pops at its right with an arrow
//   7 live     · the web dashboard, edge to edge over the band: one location opened, its missions' timers running, the Open column outlined whole (the dashboards' way:
//                lib/remotion/boardCore.mjs; the board is Live Oversight's own, lib/remotion/oversightCut.mjs)
//   8 conclusion · the closing title
// Pure: no React, no Remotion.
import {CUT_FPS, CUT_H, CUT_W, M, POP, clamp, clock, cursorPlan, cutMaker, mix, prog, story, voiceOf} from './cutCore.mjs';
import {CARD, DEVICE, MID, POPS, SIT, TR, XF, agingOf, boardLayout, chainLayout, on, popped, rideAt, sectionLayout, step, tellers, tg} from './sectionCore.mjs';
import {stairsOf} from './boardCore.mjs';
import {STEPS as BOARD_STEPS} from './oversightCut.mjs';

export {CUT_FPS, CUT_H, CUT_W};
export const INTRO_CUT_ID = 'TM-Intro'; // (its id in the Remotion project, and the key its voice is kept under: public/tts/cuts/TM-Intro, TM-Intro-Narrator)
export const TITLE_WORDS = {lines: ['Teams Should Be Trained And Guided', 'By A System, Not By Reminders'], mark: {all: true, kind: 'underline'}}; // (underlined in yellow, word by word, as the narrator reads it)
export const BOARD = {w: CUT_W, h: 744}; // the web page, edge to edge, from the picture's top to the band of the words

// ---- the words: {id: [label, lines]}. The label two or three words, the sentence two short lines, never more ----
const SAYS = {
  lessons: ['Daily micro-training', ['Short Lessons Reach', 'Every Phone, Every Day']],
  confirm: ['Confirmed learning', ['A Short Quiz Confirms', 'What Was Learned']],
  correct: ['Automatic correction', ['A Failed Check Triggers', 'The Right Lesson']],
  guided: ['Self-guided teams', ['Work Is Posted', 'Exactly When It Is Due']],
  owned: ['Clear ownership', ['Each Mission Is Claimed', 'And Closed By Name']],
  alerts: ['Instant alerts', ['A Delay Raises', 'An Alert Ticket']],
  live: ['Live oversight', ['Every Team Is Seen Live', 'From Anywhere']],
};
// the closing title, typed like the opening one; its id is `conclusion` (its narrator's line: 'conclusion:voice')
export const CLOSING_WORDS = ['Taskmaverick Trains And Guides Teams', 'So You Can Run Your Business'];
// What the NARRATOR says, line by line (the layout `NARRATOR`): the title as written, then for each scene the viewer's problem and our answer (the top of this file says how
// that sits with the films' hand). A scene lasts as long as its line (lib/remotion/cutCore.mjs `FIT`). Change a line here, then make the voice again:
// `npm run gen:voice -- --video taskmaverick-intro --layout narrator`.
export const NARRATION = {
  title: 'Teams Should Be Trained And Guided By A System, Not By Reminders',
  lessons: 'Long training sessions take your team away from work. Short lessons can be sent to each phone instead, a few minutes a day',
  confirm: 'You cannot tell if a lesson was understood. A short quiz can be required, to confirm it lesson by lesson',
  correct: 'The same mistakes keep coming back. A failed audit item can trigger the right lesson, automatically',
  guided: 'Your team waits to be told what to do. Work can be posted for everyone to see, exactly when it is due',
  owned: 'You never know who did what. Each mission can be claimed and closed by name, and its time is measured',
  alerts: 'Problems reach you when it is too late. A delay can raise an alert ticket, the moment it happens',
  live: 'You cannot be in every location at once. Live dashboards can show every team at work, from anywhere',
  conclusion: 'Taskmaverick trains and guides your team, so you can run your business.',
};

// ---- the film's own data (short names, one line each on a card) ----
// 1, 2 · Anna F's lessons, in the order they are posted; the first is the one she opens
export const LESSONS = [{id: 'shelving', title: 'Stock Shelving'}, {id: 'knife', title: 'Knife Safety'}, {id: 'fire', title: 'Fire Safety'}, {id: 'greeting', title: 'Greeting Guests'}];
export const PERSON = {who: 'anna', name: 'Anna F'};
// the lesson opened in her phone: a text that is read aloud, then its quiz (two of its three statements are right)
const LESSON = {
  category: 'Training', location: 'Kitchen', description: 'Please read or listen carefully to the following in order to pass the quiz:',
  rows: [{id: 'text', kind: 'audio', label: 'Storage Rules', meta: '00:20'}, {id: 'quiz', kind: 'quiz', label: 'Quiz', meta: '00:10'}], estimated: '00:30',
  text: 'Store heavy items on the lower shelves. Keep every label facing out. Use the oldest stock first. Never leave boxes on the floor.', length: 20,
  question: 'Which of these are storage rules?', hint: '*select multiple options', options: ['Heavy items go on the lower shelves', 'The oldest stock is used first', 'Boxes can be left on the floor'], right: 2,
};
// 3 · the audit that failed and the lesson it triggers
const AUDIT = {kind: 'Audit', title: 'Opening Audit', who: 'Ben R', date: '09-23-26', time: '07:30 AM'};
const RAISED = {kind: 'Media', title: 'Fire Safety', points: 5, date: '09-23-26', time: '07:42 AM'};
// 4 to 6 · the team's missions, in the order they are posted (the longer the Timer, the higher): the first is claimed and closed by Ben R, the second is the one nobody takes
export const JOBS = [{id: 'job', kind: 'Checklist', title: 'Opening Quality Check'}, {id: 'late', kind: 'Task', title: 'Restock The Display'}, {id: 'restroom', kind: 'Checklist', title: 'Restroom Check'}];
export const WORKER = {who: 'ben', name: 'Ben R'};
const TICKET = {kind: 'Ticket', title: 'Performance Delays', response: 'Restock The Display has been open for too long.', location: 'Main Street - Operations', date: '09-23-26', time: '09:05 AM'};

// ---- the speeds of its own (the others: cutCore, sectionCore) ----
const PHONE_IN = 0.45;  // the phone pops in
const EACH_POST = 0.45; // a lesson or a mission posted, one after the other: slow enough for each to be seen
const PRESS = 0.3;      // something seen pressed

// ---- where things stand (stage px; lib/remotion/sectionCore.mjs) ----
// 1, 2 · THE PHONE, the product's own, as tall as the room over the band allows (28 px over and under it), in the middle; the words stay in the band (the Operations films' way)
const ROOM = 2 * MID.y; // (the room over the band: down to y 744)
export const PHONE = (() => { const k = (ROOM - 56) / DEVICE.h, w = DEVICE.w * k; return {k, w, h: DEVICE.h * k, x: Math.round(MID.x - w / 2), y: 28}; })();
// a face on a phone, over its island: the island's middle, down from the phone's top, in the phone's own px; the face's size for a phone seen at its own size
export const FACE = {island: DEVICE.bezel + 12 + 17.5, size: 86};
// the phone at `p` of its pop (from a little smaller, about its middle), its top left corner at `at` once it is there; `at`: {x, y, k}, the film's or the mobile film's place
export const phoneAt = (at, p) => { const g = mix(0.9, 1, POP(clamp(p))), w = DEVICE.w * at.k, h = DEVICE.h * at.k; return {x: at.x + (w * (1 - g)) / 2, y: at.y + (h * (1 - g)) / 2, k: at.k * g}; };
export const faceOn = ({x, y, k}) => { const s = FACE.size * k; return {x: x + (DEVICE.w * k - s) / 2, y: y + FACE.island * k - s / 2, s}; };
export const PAN = 520; // a camera's move: what is left behind goes this far to the left, fading; what comes comes in from that far at the right
// 3 · the audit's card, an arrow, the lesson it triggers; 6 · the late mission's card, an arrow, the alert ticket
const K = 1.3;
export const CHAIN = chainLayout({leftW: CARD.w * K, k: K, right: 'mission'});
export const ALERT = chainLayout({leftW: CARD.w * K, k: K, right: 'ticket'});
const CARD_Y = MID.y - (CARD.h * K) / 2; // (a mission's card at the left of a chain, its middle level with what it raises)
// 4 · the Open section of the team board by itself: its tab, three missions under it
export const OPEN = sectionLayout({slots: JOBS.length});
// 5 · the board's three sections with no tablet: only their tabs, and the one mission under the one it is in; Ben R's avatar pops at the left of Open
export const SECT = boardLayout({card: 'mission'});

// ---- what the cursor presses and what is outlined (each layer says its name: `data-rc-layer`) ----
const P = {
  lesson: tg('phone', LESSONS[0].id), claim: tg('phone', 'claim'), screen: on('phone', '.rc-lsn-window'), // (the mission's screen in the phone, which does not move: what is swiped, from its center)
  option: i => tg('phone', `lesson-quiz-s${i}`), submit: tg('phone', 'lesson-quiz-submit'),
  raised: tg('chain', 'raised'),
  exec: tg('cards', 'job-exec'), who: '.rc-sp-face', // (who did it: Ben R's avatar, sitting on the mission where its performer is)
  ticket: tg('late', 'ticket'),
};

// ---- the cut, made from its words ----
// words: {key: text}: a sentence's id, '<id>:kicker', '<id>:voice' or 'title' -> its lines ('\n'). -> the cut: its beats (`B`), its words (`captions`, `title`), its length
// (`seconds`, `frames`) and what follows the time: `stateAt` (every piece of the picture, where it is and what it shows), `boardMarksAt` (the dashboard's column), `marksAt`
// (the other outlines), `cursorAt`, `artAt`. `layout`: none, or `NARRATOR` (lib/remotion/cutCore.mjs): the same film with the narrator's voice
function build(words, {layout = null} = {}) {
  const st = story(words, {title: TITLE_WORDS, slide: true, ...voiceOf(INTRO_CUT_ID, layout, NARRATION)}), {B, captions, mark} = st;
  const {hand, click, swipe, leave, finish: handDone} = cursorPlan();
  const {say, next, last, acted, shown, each, read} = tellers(st, SAYS);
  // the title is there from the first frame, its words underlined in yellow as the narrator reads it (the Training films' title)
  st.title.still = true;
  B.mark = 0.9;
  // A LINE IS THE VIEWER'S PROBLEM, THEN OUR ANSWER: in the narrator's film a SHORT action waits for the answer. A scene's stretch (from its words to the end of its action)
  // is played in the time the line takes (cutCore `FIT`), so an action `length` s long that starts `length x s / (1 - s)` s in starts when the narrator gets to his second
  // sentence (`s`: the share of the line's letters the first one has); the film told without the narrator starts it at once, as every film does. The long actions (the quiz,
  // the claim and the close, the timer that ages) start at once in both: their second half is the answer already
  const share = text => { const i = String(text ?? '').search(/[.!?]\s/), n = v => v.replace(/\s+/g, '').length; return i < 0 ? 0 : n(text.slice(0, i)) / Math.max(1, n(text)); };
  const answerAt = (c, length) => { const s = share(c.voice); return c.written + (s > 0 ? Math.min(4, (length * s) / (1 - s)) : 0); };
  // the dashboard's highlight, every dashboard's way: a column whole, from its title down to the opened location's last mission
  const stairs = stairsOf({shown, last: BOARD_STEPS.closed.at(-1)});

  // 1 · Anna F's phone comes in as the title goes; once the words are written her lessons are posted, one after the other
  B.phone = B.titleOut + 0.15;
  const lessons = say('lessons', B.phone + TR * 0.55);
  B.post = Math.max(answerAt(lessons, (LESSONS.length - 1) * EACH_POST + POPS + 0.4), B.phone + TR);
  B.posts = LESSONS.map((_, i) => B.post + i * EACH_POST);
  acted(lessons, B.posts.at(-1) + POPS + 0.4);
  // 2 · the cursor opens the first lesson: the mission comes over her board, inside the phone; Claim; a swipe up from the center to its text, another to its quiz; two options
  // ticked, Submit & Close: the mission closes
  const confirm = say('confirm', next(lessons));
  B.openLesson = click(confirm.written, P.lesson);
  B.claim = click(B.openLesson + XF + 0.25, P.claim);
  B.toText = swipe(B.claim + 0.3, M, P.screen);
  B.toQuiz = swipe(B.toText + M + 0.45, M, P.screen); // (the text is seen a moment)
  B.ticks = [click(B.toQuiz + M, P.option(0))];
  B.ticks.push(click(B.ticks[0] + 0.1, P.option(1)));
  B.submit = click(B.ticks[1] + 0.15, P.submit);
  leave();
  B.passed = B.submit + PRESS; // (the mission starts to close)
  acted(confirm, B.passed + XF + 0.2);
  // 3 · the camera goes on: the phone goes off to the left, fading; a failed audit's card comes in and the lesson it triggers pops at its right, an arrow between them, outlined
  const correct = say('correct', next(confirm));
  B.pan = correct.at;
  B.raise = Math.max(answerAt(correct, M + 0.4), B.pan + M);
  shown(correct, B.raise + M);
  mark(B.raise + M, correct.until, [P.raised], 6);
  // 4 · operations: those cards go, the Open section of the team board comes in by itself; its missions are posted one after the other
  const guided = say('guided', next(correct));
  B.section = guided.at;
  B.job = Math.max(answerAt(guided, (JOBS.length - 1) * EACH_POST + POPS + 0.4), B.section + XF);
  B.jobs = JOBS.map((_, i) => B.job + i * EACH_POST);
  acted(guided, B.jobs.at(-1) + POPS + 0.4);
  // 5 · the board's three sections as their tabs: the first mission glides under Open, the two others go. Ben R's avatar pops at the left of Open, goes straight to the
  // mission's edge, takes it to Claimed and sits on it; then closes it the same way; its execution time and who did it are outlined
  const owned = say('owned', next(guided));
  B.board = owned.at;
  B.faceIn = Math.max(owned.written, B.board + M);
  B.faceGo = B.faceIn + 0.55;
  B.claimed = B.faceGo + M + 0.3;
  B.settle = B.claimed + M + 0.1;
  B.out = B.settle + SIT + 0.4;
  B.closed = B.out + SIT + 0.1;
  B.rest = B.closed + M + 0.1;
  B.rested = B.rest + SIT;
  each(owned, B.rested + 0.15, [P.exec, P.who], 5);
  // 6 · the mission nobody took, on its own card: its timer runs fast to orange, then red (its pill pops at each color); the alert ticket pops at its right, an arrow from
  // the mission to it, outlined
  const alerts = say('alerts', next(owned));
  B.late = alerts.at;
  B.lateIn = B.late + XF; // (the sections have gone)
  B.tick = Math.max(alerts.written, B.lateIn + POPS);
  const age = agingOf({real: st.realAt, pop: B.jobs[1], tick: B.tick});
  B.red = age.red;
  B.alert = B.red + 0.5;
  shown(alerts, B.alert + M);
  mark(B.alert + M, alerts.until, [P.ticket], 6);
  // 7 · the web dashboard comes in edge to edge as those cards go: one location opened, its missions' timers running; its Open column outlined whole
  const live = say('live', next(alerts));
  B.web = live.at;
  stairs.step(live, Math.max(answerAt(live, 0.4), B.web + TR), 'open', BOARD_STEPS.open);
  // 8 · THE CLOSING TITLE: the picture goes with the words before it, and the title is typed in the middle as the opening one is (`closing`); the film ends on it (`stays`)
  B.artOut = st.until(live);
  const conclusion = st.say('conclusion', '', CLOSING_WORDS, next(live) + 0.25);
  conclusion.closing = true;
  conclusion.stays = true;
  read(conclusion);
  B.end = last(conclusion);
  B.total = B.end - 0.15; // (the film's last frame is before these words would have gone)

  const told = st.finish();
  told.artAt = t => ({op: prog(t, B.phone, TR) * (1 - prog(t, B.artOut, TR)), x: 0, y: 0});
  { const shade = told.shadeAt; told.shadeAt = t => shade(t) * (1 - prog(t, B.artOut, TR)); } // (no band's color under the closing title)
  const cursorAt = handDone();

  // ---- what the picture shows at `t` ----
  const during = (t, at, d = PRESS) => t >= at && t < at + d;
  const after = (t, at) => Math.min(1, Math.max(0, (popped(t, at) - 0.4) / 0.6)); // (an arrow comes after the card it goes to)
  function stateAt(t) {
    // 1 to 3 · Anna F's phone: how far it has popped (`pin`) and gone with the camera (`pan`); her board's lessons (the one she opens is under the mission from then on,
    // and closed once it is submitted); the mission inside the phone (`page`: 0, its page of lessons; 1, its text; 2, its quiz)
    const pan = step(t, B.pan), taken = t >= B.openLesson + XF, done = t >= B.passed, claimed = t >= B.claim;
    const cards = LESSONS.flatMap((l, i) => (t >= B.posts[i] && !(i === 0 && taken)
      ? [{id: l.id, title: l.title, pop: popped(t, B.posts[i]), pill: clock(told.since(t, B.posts[i])), pressed: i === 0 && during(t, B.openLesson)}] : []));
    const seen = prog(t, B.openLesson, XF) * (1 - prog(t, B.passed, XF));
    const mission = t < B.openLesson || seen <= 0.001 ? null : {
      op: seen, category: LESSON.category, title: LESSONS[0].title, location: LESSON.location, description: LESSON.description, language: 'ES',
      state: claimed ? 'claimed' : 'open', claiming: during(t, B.claim), page: prog(t, B.toText, M) + prog(t, B.toQuiz, M),
      rows: LESSON.rows, estimated: LESSON.estimated, pill: clock(told.since(t, B.posts[0])), exec: clock(Math.max(0, told.since(t, B.claim))),
      lessons: [
        {id: 'text', kind: 'audio', title: LESSON.rows[0].label, text: LESSON.text, length: LESSON.length, played: 0, playing: false},
        {id: 'quiz', kind: 'quiz', title: LESSON.rows[1].label, question: LESSON.question, hint: LESSON.hint, options: LESSON.options.map((text, i) => ({text, on: i < B.ticks.length && t >= B.ticks[i]})),
          ready: t >= B.ticks.at(-1), pressed: during(t, B.submit)},
      ]};
    const phone = {
      op: clamp((t - B.phone) / PHONE_IN / 0.6) * (1 - pan), pin: clamp((t - B.phone) / PHONE_IN), pan, cards, mission,
      tabs: [{label: `Open - ${cards.length}`, active: true}, {label: `Claimed - ${claimed && !done ? 1 : 0}`}, {label: `Closed - ${done ? 1 : 0}`}],
    };
    // 3 · the failed audit and the lesson it triggers: they come as the camera goes on and go as the Open section comes
    const chain = {
      op: pan * (1 - prog(t, B.section, XF)), come: 1 - pan, // (`come`: how far the camera still has to go: the audit's card comes in from that far at the right)
      audit: {id: 'audit', x: CHAIN.left, y: CARD_Y, k: K, mission: {...AUDIT, points: null, tone: 'green', pill: clock(725 + told.since(t, B.pan)), exec: clock(445 + told.since(t, B.pan)), claimed: true}},
      raised: t >= B.raise ? {id: 'raised', x: CHAIN.right, y: CHAIN.y, k: K, pop: popped(t, B.raise), mission: {...RAISED, who: null, exec: null, tone: 'green', pill: clock(told.since(t, B.raise))}} : null,
      arrow: after(t, B.raise),
    };
    // 4 · the Open section by itself: its tab (it goes as the three sections' tabs come) and the two missions that stay behind
    const posted = JOBS.filter((_, i) => t >= B.jobs[i]).length, sect = step(t, B.board), claim = step(t, B.claimed), close = step(t, B.closed), isClaimed = t >= B.claimed, isClosed = t >= B.closed;
    const open = {
      op: prog(t, B.section, XF) * (1 - prog(t, B.board, XF)), count: posted,
      chips: JOBS.slice(1).flatMap((j, n) => { const i = n + 1; return t >= B.jobs[i] ? [{id: j.id, slot: i, pop: popped(t, B.jobs[i]),
        mission: {kind: j.kind, title: j.title, points: null, date: '09-23-26', time: '08:00 AM', who: null, exec: null, tone: 'green', pill: clock(told.since(t, B.jobs[i]))}}] : []; }),
    };
    // 4, 5 · the first mission: posted in the Open section, then under Open, Claimed, Closed of the board (`sect`: on its way there; `col`: how many sections it has crossed)
    const job = t < B.jobs[0] ? null : {
      id: 'job', slot: 0, sect, col: claim + close, pop: popped(t, B.jobs[0]), moving: (claim > 0 && claim < 1) || (close > 0 && close < 1),
      mission: {kind: JOBS[0].kind, title: JOBS[0].title, points: null, date: '09-23-26', time: '08:00 AM', tone: isClosed ? 'gray' : 'green',
        pill: clock(told.since(Math.min(t, B.closed), B.jobs[0])), exec: isClaimed ? clock(told.since(Math.min(t, B.closed), B.claimed)) : null, who: isClaimed ? WORKER.name : null, claimed: isClaimed}};
    const count = {open: isClaimed ? 0 : 1, claimed: isClaimed && !isClosed ? 1 : 0, closed: isClosed ? 1 : 0};
    const ride = rideAt(t, {in: B.faceIn, go: B.faceGo, settle: B.settle, out: B.out, rest: B.rest});
    // 6 · the mission nobody took (its timer has run since it was posted, then fast to red) and the alert ticket it raises
    const seconds = age.seconds(t);
    const late = {
      op: prog(t, B.lateIn, XF) * (1 - prog(t, B.web, XF)),
      card: {id: 'late', x: ALERT.left, y: CARD_Y, k: K, pop: popped(t, B.lateIn), pillPop: age.pillPop(t),
        mission: {kind: JOBS[1].kind, title: JOBS[1].title, points: null, date: '09-23-26', time: '08:00 AM', who: null, exec: null, tone: age.tone(seconds), pill: clock(seconds)}},
      ticket: t >= B.alert ? {id: 'ticket', x: ALERT.right, y: ALERT.y, k: K, pop: popped(t, B.alert), mission: {...TICKET, who: null, exec: null, tone: 'green', pill: clock(told.since(t, B.alert))}} : null,
      arrow: after(t, B.alert),
    };
    return {
      phone, chain, open, job,
      cards: {op: t >= B.jobs[0] ? 1 - prog(t, B.late, XF) : 0},
      tabs: {op: prog(t, B.board, XF) * (1 - prog(t, B.late, XF)), list: ['open', 'claimed', 'closed'].map(status => ({status, n: count[status]}))},
      // Ben R's avatar, the same one from the claim to the close (sectionCore `rideAt`); it goes with the sections (`pop` is what the avatar's opacity and size are made of)
      face: {...ride, pop: ride.pop * (1 - prog(t, B.late, XF)), on: ride.on && t < B.late + XF},
      late,
      // 7 · the dashboard: how much it is seen, the seconds its timers have run
      board: {op: prog(t, B.web, TR), elapsed: Math.floor(Math.max(0, told.since(t, B.web)))},
    };
  }

  return {
    words, layout, fps: CUT_FPS, B, captions, scenes: [], marks: st.marks, hand, title: st.title, ui: st.ui, seconds: told.realAt(B.total), frames: Math.ceil(told.realAt(B.total) * CUT_FPS),
    ...told, cursorAt, stateAt, boardMarksAt: stairs.marksAt,
  };
}

// The cut made from these words (the same object for the same words: a few are kept)
export const makeIntroCut = cutMaker(build);
