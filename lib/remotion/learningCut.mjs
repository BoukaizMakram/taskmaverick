// Learning Efficiency, the Remotion cut (the user, 2026-11-23: "now do all the rest of training, fix them same way we have the previous ones"; written, NOT run, played or rendered).
// It is the look `remotion` of lib/storyboardVariations.mjs on the board learning-efficiency-v2: on the All videos page that board then plays THIS film in Remotion's Player
// (components/StoryboardRemotionCut.jsx), and the Remotion project D:\Documents\Saas\videos renders it to an MP4 (composition LE-Cut, LE-Cut-Narrator). The art is
// components/remotion/LearningCut.jsx: the product's own pieces (the phone, a Media mission paged in it as the real software pages one, the web app's History, the section's work
// mission, the mission cards, the team's tablet and its Knowledge Base, the certificate), set by THIS file as a function of the time, so a frame is the same in the Player and in a render.
//
// TOLD AS THE TRAINING FILMS ARE (what they share, the style included, is lib/remotion/sectionCore.mjs, their pieces components/remotion/SectionParts.jsx): ONE person (Ben R, as the
// section has it) and ONE lesson (Stocking Shelves Safely), no tablet except for the Knowledge Base, which only the tablet has; a mission is opened INSIDE THE PRODUCT'S PHONE and a
// Media mission is paged in it; the cursor swipes from the screen's center; a web page goes edge to edge over the band; a mission's person is a face at the right of its card; the
// words slide, never more than two lines (`SAYS`: not the narration's, which the board's slides still say, lib/sections/learning-efficiency.mjs).
// THE WORDS ARE AT THE PHONE'S RIGHT, IN THE MIDDLE OF THE PICTURE'S HEIGHT, wherever the big phone is the scene by itself (1 to 3 and 6: `beside`; no band's color then), and in
// the band for the web page, the trees, the tablet and the certificate.
//   1 skip       · Ben R's phone, big, at the left: the lesson opened in it, claimed, on its video's screen; the cursor presses play, the video plays; he knows it: the cursor
//                  swipes up from the screen's center and the quiz's screen comes (the video stops where it was)
//   2 quiz       · the cursor ticks two statements (the second one is wrong) and presses Submit & Close
//   3 fail       · the quiz says "The lesson will repeat until you pass.", outlined; then the screen slides back to the video, which starts again
//   4 history    · the web app's Overview › Course › History, edge to edge over the band (the phone goes): its Duration column, outlined with its title
//   5 budget     · the page stays: the cursor clicks Stocking Shelves Safely; its side window slides in (the video skipped, the quiz passed): that response, then its duration in
//                  the row, outlined in turn
//   6 context    · the phone again: a work mission, Closing Checklist, opened in it; the cursor swipes its page up to step 4 (its own card goes up with the page) and presses the
//                  training in it: the lesson opens INSIDE the same phone, over the mission, and its video plays
//   7 audits     · an audit's card and, at its right, the two trainings it raises (a purple line branching to each, each person a face at the card's right), outlined
//   8 tests      · the same tree for a test, in the same places: its card, the two lessons its wrong answers raise, outlined
//   9 knowledge  · the team's tablet: the cursor presses Menu, then Knowledge Base: the Knowledge Base opens on the tablet
//   10 certs     · the certificate and, UNDER it, the refresher lesson it raises (a purple arrow down, the date beside it; Ben R's face at the card's right), outlined
//   11 conclusion · the closing title
// Pure: no React, no Remotion.
import {CUT_FPS, CUT_H, CUT_W, M, clamp, clock, cursorPlan, cutMaker, prog, story, voiceOf} from './cutCore.mjs';
import {BIG_PHONE, CARD, DEVICE, IN_PHONE, MID, POPS, TABLET, TR, XF, on, popped, tellers, tg} from './sectionCore.mjs';
import spec from '../sections/learning-efficiency.mjs';

export {CUT_FPS, CUT_H, CUT_W, IN_PHONE, TABLET};
export const LEARNING_CUT_ID = 'LE-Cut'; // (its id in the Remotion project, and where its retyped words are kept: edits.cuts['LE-Cut'])
// IN THE HAND OF AUTOMATED COACHING'S WORDS (the user's own there): the title says what should be, is there from the first frame and is underlined in yellow word by word with the
// voice; the narrator reads the title as written, then one plain sentence a scene, third person, about ten everyday words; a label names the benefit; the film ends on a closing
// title of two lines, typed in the middle, never fading
export const TITLE_WORDS = {lines: ['Teams Should Learn More', 'In Less Time'], mark: {all: true, kind: 'underline'}};
export const BOARD = {w: CUT_W, h: 744}; // the web page, edge to edge, from the picture's top to the band of the words (its straight edge, y 744)

// ---- the words: {id: [label, lines]} (retyped: edits.cuts['LE-Cut'], lib/remotion/cutWords.mjs). The label two or three words, the sentence two short lines, never more ----
const SAYS = {
  skip: ['Skip known lessons', ['A Known Lesson', 'Can Be Skipped']],
  quiz: ['Confirm knowledge', ['A Quiz Confirms', 'What Is Known']],
  fail: ['No shortcuts', ['Failing The Quiz', 'Repeats The Lesson']],
  history: ['Training durations', ['History Shows How Long', 'Each Lesson Took']],
  budget: ['Under budget', ['Passing Early Saves', 'Budgeted Time']],
  context: ['In context', ['Lessons Can Be Part', 'Of The Work Itself']],
  audits: ['After audits', ['Audits Can Trigger', 'The Right Lessons']],
  tests: ['After tests', ['Tests Can Trigger', 'The Right Lessons']],
  knowledge: ['Knowledge on hand', ['Knowledge Is Always', 'Within Reach']],
  certs: ['Certifications', ['Certificates Are Kept', 'With Short Lessons']],
};
// the closing title, typed like the opening one; its id is `conclusion` (retyped under it, its narrator's line under 'conclusion:voice')
export const CLOSING_WORDS = ['Taskmaverick Makes Every Minute', 'Of Training Count'];
// What the NARRATOR says, line by line (the layout `NARRATOR`, the look `remotion-narrator`): he reads the title as it is written, then one plain sentence a scene. A sentence
// stays as long as he talks, and its action is played in the time his line takes (lib/remotion/cutCore.mjs `story`, `FIT`). Change a line here, or retype it on the Titles panel
// ('<id>:voice'), then make the voice again (`npm run gen:voice -- --layout narrator --video learning-efficiency-v2`)
export const NARRATION = {
  title: "Teams Should Learn More In Less Time",
  skip: "A lesson that is already known can be skipped",
  quiz: "A quiz can be taken instead, to confirm knowledge",
  fail: "Failing the quiz repeats the lesson, until it is passed", // (made longer, 2026-11-23: at 2 s the note and the video starting again were played at nearly twice their speed)
  history: "Historical data shows how long each lesson took",
  budget: "Passing the quiz early completes a lesson under its budgeted time",
  context: "A lesson can be taken in context, as a step of the work",
  audits: "Lessons can be triggered in reaction to audits",
  tests: "Lessons can also be triggered in reaction to tests",
  knowledge: "A knowledge base can be accessed at any time, by anyone",
  certs: "Certifications can be maintained the same way, with short lessons",
  conclusion: "Taskmaverick makes every minute of training count.",
};

// ---- the people (the section's own: components/sections/parts.jsx AVATAR) ----
export const BEN = {name: 'Ben R', src: '/avatars/03.png'};
const LEO = {name: 'Leo T', src: '/avatars/01.png'}, ANNA = {name: 'Anna F', src: '/avatars/02.png'};

// ---- the lesson: Stocking Shelves Safely, a Media mission of two lessons, one a screen (SectionParts `LessonMission`): the video (the Improved Quality lesson's own clip, as
// Automated Coaching's film has it) and its quiz, the section's own statements (lib/sections/learning-efficiency.mjs `lessonTopics`): the first and the third are right; he ticks
// the first two, so the quiz is failed ----
const TOPIC = spec.lessonTopics['learning-shelves'];
const VIDEO = {src: '/demo-quality/shelving-training.mp4', poster: '/demo-quality/shelving.png', length: 45};
const QUIZ = {question: '1. Please select ALL of the correct statements.', hint: '*select the correct options', options: TOPIC.statements, ticked: [0, 1], length: 10,
  failed: 'The lesson will repeat until you pass.'}; // (the product's own words under a failed quiz: components/sim/SimLayers.jsx)
const mmss = s => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
const LESSON = {category: 'Training', title: TOPIC.title, location: 'Kitchen', date: '09-21-26 08:00 AM', description: 'Please watch the following carefully in order to pass the quiz:',
  rows: [{id: 'video', kind: 'video', label: 'Shelving Standards', meta: mmss(VIDEO.length)}, {id: 'quiz', kind: 'quiz', label: 'Quiz', meta: mmss(QUIZ.length)}], estimated: mmss(VIDEO.length + QUIZ.length)};

// ---- the speeds of its own (the others: sectionCore) ----
const WATCH = 0.6;    // the video plays this long before the cursor sets off to swipe it away
const PRESS = 0.5;    // Submit & Close, or the training's tile, seen pressed
const NOTE = 1.3;     // the failed quiz's words are seen this long before the screen slides back to the video
const STAGGER = 0.4;  // the two cards a thing raises, one after the other

// ---- where things stand (stage px; lib/remotion/sectionCore.mjs) ----
// 1 to 3, 6 · THE PHONE: the product's own, at the films' one size (`BIG_PHONE`: as tall as the picture allows), at the left of its words; the phone and its words are centered in
// the picture together (`WORDS_W`: about what two lines take), the words in the middle of the picture's height (the right side is empty). A panel in it: `IN_PHONE`
const WORDS_W = 480, WORDS_GAP = 96;
export const PHONE = {...BIG_PHONE, x: Math.round((CUT_W - (BIG_PHONE.w + WORDS_GAP + WORDS_W)) / 2)};
export const WORDS_AT = {x: Math.round(PHONE.x + PHONE.w + WORDS_GAP), mid: CUT_H / 2};
// a face on a phone, over its island (as the other Training films'): the island's middle, down from the phone's top, in the phone's own px; the face's size for a phone seen at
// its own size
const ISLAND = DEVICE.bezel + 12 + 17.5, ON_PHONE = 78;
const faceOn = (x, y, k) => { const s = ON_PHONE * k; return {x: x + (DEVICE.w * k - s) / 2, y: y + ISLAND * k - s / 2, s}; };
// 7, 8 · a thing and the two missions it raises, the same places for the audit's tree and the test's: the source's card (`sk` times the board's) at the left, level with the room's
// middle; the two raised cards (`rk`) at its right, one over and one under that level; a purple line out of the source, branching at `bus` to each; each raised mission's person
// a face (`face` px, its name under it) at the card's right. The whole is centered in the room
export const TREE = (() => {
  const sk = 1.25, rk = 1.1, gap = 200, pad = 12, face = 62, faceGap = 18, split = 40;
  const sw = CARD.w * sk, sh = CARD.h * sk, rw = CARD.w * rk, rh = CARD.h * rk, x0 = Math.round(MID.x - (sw + gap + rw + faceGap + face) / 2);
  return {sk, rk, pad, sw, sh, rw, rh, face, source: {x: x0, y: MID.y - sh / 2}, raisedX: x0 + sw + gap, ys: [MID.y - split - rh, MID.y + split], bus: x0 + sw + gap / 2, faceX: x0 + sw + gap + rw + faceGap, level: MID.y};
})();
// 10 · the certificate over the lesson it raises (as Automated Certification's film has its renewal: lib/remotion/certificationCut.mjs `CHAIN`): the certificate (`k` times its
// px) at the top, a purple arrow down (`drop` px between the two, `pad` at each end), the refresher's card (`rk`) under it, the date beside the arrow; Ben R's face at the
// card's right. Centered in the room
export const CERT = {w: 560, h: 316}; // the certificate's card, in its own px (components/sections/automated-certification.css .sec-ac-card)
export const CHAIN = (() => {
  const k = 0.75, rk = 1.25, drop = 120, pad = 12, cw = CERT.w * k, ch = CERT.h * k, rw = CARD.w * rk, rh = CARD.h * rk, top = Math.round(MID.y - (ch + drop + rh) / 2);
  return {k, rk, drop, pad, cw, ch, rw, rh, top, cardY: top + ch + drop, mid: MID.x, face: 62, faceGap: 18};
})();
const RENEWAL = {on: '08-24-2027', note: '30 days before it expires', card: '08-24-27', title: 'Food Safety Refresher'};

// ---- what the cursor presses and what is outlined: each layer says its name (`data-rc-layer`, SectionParts.jsx `Layer`); a card is named by its id ----
const P = {
  // the lesson in the phone (SectionParts `LessonMission` names them): the video's play, the quiz's options, its button, the words under a failed quiz
  play: tg('phone', 'lesson-video-play'), tick: i => tg('phone', `lesson-quiz-s${i}`), submit: tg('phone', 'lesson-quiz-submit'), note: tg('phone', 'lesson-quiz-note'),
  // what the cursor swipes, from its center (neither moves: what is in it does): the lesson's screen, the work mission's
  screen: on('phone', '.rc-lsn-window'), workScreen: on('phone', '.rc-sp-inphone'), training: tg('phone', 'play-4'),
  colDuration: tg('web', 'col-duration'), row: tg('web', 'row-stocking'), dur: tg('web', 'dur-stocking'), skipped: tg('web', 'drawer-video'),
  raised: id => tg('tree', id),
  menu: on('tablet', '.tbl-header [aria-label="Menu"]'), kb: on('tablet', '.bn-menu-item:has(img[src="/board-icons/team-book.svg"])'),
  refresher: tg('cert', 'refresher'),
};

// ---- the cut, made from its words ----
// words: {key: text}: a sentence's id, '<id>:kicker' or 'title' -> its lines ('\n'). -> the cut: its beats (`B`), its words (`captions`, `title`), its length (`seconds`, `frames`) and what
// follows the time: `stateAt` (every piece of the picture, where it is and what it shows), `marksAt`, `cursorAt`, `artAt`.
// `layout`: none, or `NARRATOR` (lib/remotion/cutCore.mjs): the same film with the narrator's voice
function build(words, {layout = null} = {}) {
  const st = story(words, {title: TITLE_WORDS, slide: true, ...voiceOf(LEARNING_CUT_ID, layout, NARRATION)}), {B, captions, mark} = st;
  const {hand, click, swipe, leave, finish: handDone} = cursorPlan();
  const {say, next, last, acted, shown, each, read} = tellers(st, SAYS);
  // the title is there from the first frame, its words underlined in yellow as the narrator reads it (Automated Coaching's title)
  st.title.still = true;
  B.mark = 0.9;
  // words at the phone's right (cutCore `BESIDE`): their left edge at `WORDS_AT.x`, in the middle of the picture's height; they follow nothing
  const beside = () => ({beside: {x: WORDS_AT.x, y: Math.round(WORDS_AT.mid), moveAt: null, follow: null}});

  // 1 · the phone is there as the title goes, the lesson claimed, on its video's screen. Once the words are written the cursor presses play: the video plays; then it swipes up
  // from the screen's center: the quiz's screen comes, the video stops where it was
  B.board = B.titleOut + 0.15;
  const skip = say('skip', B.board + TR * 0.55, beside());
  B.play = click(Math.max(skip.written, B.board + TR), P.play);
  B.toQuiz = swipe(B.play + WATCH, M, P.screen);
  leave();
  acted(skip, B.toQuiz + M + 0.2);
  // 2 · the cursor ticks two statements, one after the other (Submit & Close turns blue), then presses it
  const quiz = say('quiz', next(skip), beside());
  B.ticks = [];
  QUIZ.ticked.forEach((i, n) => B.ticks.push(click(n ? B.ticks[n - 1] + 0.2 : quiz.written, P.tick(i))));
  B.submit = click(B.ticks.at(-1) + 0.3, P.submit);
  leave();
  acted(quiz, B.submit + PRESS);
  // 3 · one was wrong: as the words are written the quiz says the lesson will repeat, outlined; then the screen slides back to the video, which starts again
  const fail = say('fail', next(quiz), beside());
  B.failed = fail.written;
  B.back = B.failed + NOTE;
  B.again = B.back + M * 0.7;
  acted(fail, B.again + 1.2);
  mark(B.failed + 0.25, B.back, [P.note], 6);
  // 4 · the web app's History comes in over the phone, edge to edge (the band's color with it): its Duration column, outlined with its title
  const history = say('history', next(fail));
  B.web = history.at;
  B.col = Math.max(history.written, B.web + XF);
  shown(history, B.col);
  mark(B.col, history.until, [P.colDuration], 5);
  // 5 · the page stays: the cursor clicks the lesson's row; its side window slides in; the video's response (skipped), then the lesson's duration in the row, outlined in turn
  const budget = say('budget', next(history));
  B.row = click(budget.written, P.row);
  leave();
  B.drawer = B.row + 0.1;
  each(budget, B.drawer + M + 0.1, [P.skipped, P.dur], 5);
  // 6 · the phone again (the page goes, the band's color with it): the work mission opened in it; the cursor swipes its page up to step 4 from the screen's center, then presses
  // the training in that step: the lesson opens in the same phone, over the mission, and its video plays
  const context = say('context', next(budget), beside());
  B.work = context.at;
  B.scroll = swipe(Math.max(context.written, B.work + XF + 0.1), M, P.workScreen);
  B.train = click(B.scroll + M + 0.05, P.training);
  leave();
  B.lesson = B.train + 0.12;
  B.plays = B.lesson + XF + 0.15;
  acted(context, B.plays + 1.6);
  // 7 · the audit's tree comes in over the phone (the band's color back): the audit's card; once the words are written the two trainings it raises pop at its right, one after
  // the other, a purple line to each, each person at its card's right; the two, outlined
  const audits = say('audits', next(context));
  B.tree = audits.at;
  const a0 = Math.max(audits.written, B.tree + XF) + 0.1;
  B.auditPops = [a0, a0 + STAGGER];
  B.auditSeen = B.auditPops[1] + POPS + 0.2;
  shown(audits, B.auditSeen);
  mark(B.auditSeen, audits.until, [P.raised('training-1'), P.raised('training-2')], 6);
  // 8 · the test's tree takes its place, in the same places: the test's card; the two lessons its wrong answers raise pop one after the other; the two, outlined
  const tests = say('tests', next(audits));
  B.tests = tests.at;
  const t0 = Math.max(tests.written, B.tests + XF) + 0.1;
  B.testPops = [t0, t0 + STAGGER];
  B.testSeen = B.testPops[1] + POPS + 0.2;
  shown(tests, B.testSeen);
  mark(B.testSeen, tests.until, [P.raised('lesson-1'), P.raised('lesson-2')], 6);
  // 9 · the team's tablet comes in over the tree; the cursor presses Menu, then Knowledge Base: the Knowledge Base opens on the tablet
  const knowledge = say('knowledge', next(tests));
  B.tablet = knowledge.at;
  B.menu = click(Math.max(knowledge.written, B.tablet + XF), P.menu);
  B.item = click(B.menu + 0.5, P.kb);
  leave();
  B.kbShown = B.item + 0.1;
  acted(knowledge, B.kbShown + M + 0.5);
  // 10 · the certificate comes in over the tablet; once the words are written the refresher lesson pops under it (the arrow down to it and the date come after it), outlined
  const certs = say('certs', next(knowledge));
  B.cert = certs.at;
  B.refresher = Math.max(certs.written, B.cert + XF) + 0.1;
  shown(certs, B.refresher + M);
  mark(B.refresher + M, certs.until, [P.refresher], 6);
  // 11 · THE CLOSING TITLE: the picture goes with the words before it, and the title is typed in the middle as the opening one is (`closing`); the film ends on it (`stays`)
  B.artOut = st.until(certs);
  const conclusion = st.say('conclusion', '', CLOSING_WORDS, next(certs) + 0.25);
  conclusion.closing = true;
  conclusion.stays = true;
  read(conclusion);
  B.end = last(conclusion);
  B.total = B.end - 0.15; // (the film's last frame is before these words would have gone)

  const told = st.finish();
  // the layers, in the order they play: the one a new sentence goes to comes in over the one before in `XF` s, the one before goes as it comes (the phone comes twice)
  const LAYERS = [{t: -Infinity, id: 'phone'}, {t: B.web, id: 'web'}, {t: B.work, id: 'phone'}, {t: B.tree, id: 'tree'}, {t: B.tablet, id: 'tablet'}, {t: B.cert, id: 'cert'}];
  const opAt = (t, n) => { // how much the `n`th of `LAYERS` is seen at `t`
    let i = 0;
    while (i + 1 < LAYERS.length && t >= LAYERS[i + 1].t) i++;
    const p = i ? prog(t, LAYERS[i].t, XF) : 1;
    return n === i ? p : n === i - 1 ? 1 - p : 0;
  };
  told.artAt = t => ({op: prog(t, B.board, TR) * (1 - prog(t, B.artOut, TR)), x: 0, y: 0});
  // the band's color: none while the big phone is there (it reaches down where the band is, its words are at its right) nor under the closing title
  told.shadeAt = t => (1 - opAt(t, 0) - opAt(t, 2)) * (1 - prog(t, B.artOut, TR));
  const cursorAt = handDone();

  // ---- what the picture shows at `t` ----
  const during = (t, at, d = PRESS) => t >= at && t < at + d;
  const since = (t, at) => Math.max(0, told.since(t, at));
  const drawn = (t, at) => clamp((t - at - 0.12) / 0.5); // (a line, drawn out of the source to a card, after the card has begun to pop)
  const after = (t, at) => clamp((popped(t, at) - 0.4) / 0.6); // (an arrow, and what is written beside it, come after what it goes to)
  // the lesson in the phone, as the real software pages a Media mission (SectionParts `LessonMission`): `page` 1 is its video's screen, 2 its quiz's (0, the page of lessons, is
  // not shown: the mission is claimed). `clip`: the video's own second, real seconds; it stops as the screen is swiped away and starts again from 0 once the quiz is failed
  const lessonOf = (page, video, quiz, timers) => ({op: 1, category: LESSON.category, title: LESSON.title, location: LESSON.location, date: LESSON.date, description: LESSON.description,
    state: 'claimed', claiming: false, page, rows: LESSON.rows, estimated: LESSON.estimated, ...timers,
    lessons: [
      {id: 'video', kind: 'video', title: LESSON.rows[0].label, src: VIDEO.src, poster: VIDEO.poster, length: VIDEO.length, played: video.clip, clip: video.clip, playing: video.playing, pressed: video.pressed},
      {id: 'quiz', kind: 'quiz', title: LESSON.rows[1].label, question: QUIZ.question, hint: QUIZ.hint, options: QUIZ.options.map((text, i) => ({text, on: quiz.on(i)})), ready: quiz.ready, pressed: quiz.pressed,
        submit: 'Submit & Close', note: QUIZ.failed, noteOp: quiz.note},
    ]});
  function lessonAt(t) {
    const again = t >= B.back;
    const video = again ? {clip: since(t, B.again), playing: t >= B.again, pressed: false}
      : {clip: clamp(since(t, B.play), 0, since(B.toQuiz, B.play)), playing: t >= B.play && t < B.toQuiz, pressed: during(t, B.play, 0.3)};
    const quiz = {on: i => QUIZ.ticked.includes(i) && t >= B.ticks[QUIZ.ticked.indexOf(i)], ready: t >= B.ticks.at(-1), pressed: during(t, B.submit), note: prog(t, B.failed, 0.3)};
    return lessonOf(1 + prog(t, B.toQuiz, M) - prog(t, B.back, M), video, quiz, {pill: clock(195 + since(t, B.board)), exec: clock(5 + since(t, B.board))});
  }
  // the work mission in the phone: how far its page has gone up to step 4, its timer, the training's tile pressed, and the lesson opened over it (its video playing)
  function workAt(t) {
    const opened = t >= B.lesson;
    return {scroll: {from: 'top', to: 'cp-4', p: prog(t, B.scroll, M)}, timer: clock(372 + since(t, B.work)), pressed: during(t, B.train),
      lesson: opened ? {...lessonOf(1, {clip: since(t, B.plays), playing: t >= B.plays, pressed: false}, {on: () => false, ready: false, pressed: false, note: 0}, {pill: clock(since(t, B.lesson)), exec: clock(since(t, B.lesson))}),
        op: prog(t, B.lesson, XF)} : null};
  }
  // a tree: the source's card, the two it raises (each pops, then its line is drawn), each one's person
  const open = (title, at, t) => ({kind: 'Media', points: 10, title, who: null, exec: null, pill: clock(since(t, at)), tone: 'green', date: '09-23-26', time: '08:00 AM'});
  const TREES = [
    {id: 'audit', pops: () => B.auditPops, source: {id: 'audit', name: 'Audit North Building Audit', mission: {kind: 'Audit', points: 25, title: 'North Building Audit', who: ANNA.name, avatar: ANNA.src, exec: '00:04:48', pill: '00:05:10', tone: 'gray', date: '09-23-26', time: '08:00 AM'}},
      raised: [{id: 'training-1', title: 'Safety Training', who: BEN}, {id: 'training-2', title: 'Safety Training', who: LEO}]},
    {id: 'test', pops: () => B.testPops, source: {id: 'test', name: 'Test Food Safety Test', mission: {kind: 'Test', points: 20, title: 'Food Safety Test', who: BEN.name, avatar: BEN.src, exec: '00:03:12', pill: '00:03:40', tone: 'gray', date: '09-23-26', time: '08:00 AM'}},
      raised: [{id: 'lesson-1', title: 'Safe Food Temperatures', who: BEN}, {id: 'lesson-2', title: 'Cross-Contamination', who: BEN}]},
  ];
  function treesAt(t) {
    const swap = prog(t, B.tests, XF);
    return TREES.map((tree, n) => {
      const pops = tree.pops(), op = n ? swap : 1 - swap;
      return {id: tree.id, op, source: {id: tree.source.id, name: tree.source.name, x: TREE.source.x, y: TREE.source.y, k: TREE.sk, pop: 1, op: 1, mission: tree.source.mission},
        raised: tree.raised.flatMap((r, j) => (t >= pops[j] ? [{
          card: {id: r.id, x: TREE.raisedX, y: TREE.ys[j], k: TREE.rk, pop: popped(t, pops[j]), op: 1, mission: open(r.title, pops[j], t)}, name: `Lesson ${r.title}`,
          line: {from: [TREE.source.x + TREE.sw + TREE.pad, TREE.level], bus: TREE.bus, to: [TREE.raisedX - TREE.pad, TREE.ys[j] + TREE.rh / 2], p: drawn(t, pops[j])},
          face: {x: TREE.faceX, y: TREE.ys[j] + TREE.rh / 2 - TREE.face / 2 - 10, s: TREE.face, name: r.who.name, src: r.who.src, pop: popped(t, pops[j])},
        }] : []))};
    }).filter(tree => tree.op > 0.001);
  }
  function stateAt(t) {
    // 1 to 3, 6 · the phone, Ben R's face on its island: the lesson in it, then (its second turn) the work mission and the lesson opened over it
    const second = t >= B.work, f = faceOn(PHONE.x, PHONE.y, PHONE.k);
    const phone = {op: opAt(t, 0) + opAt(t, 2), x: PHONE.x, y: PHONE.y, k: PHONE.k, face: {...f, name: BEN.name, src: BEN.src}, lesson: second ? null : lessonAt(t), work: second ? workAt(t) : null};
    // 4, 5 · History: how far the lesson's side window is in
    const web = {op: opAt(t, 1), drawer: prog(t, B.drawer, M)};
    // 7, 8 · the audit's tree, then the test's, in the same places
    const tree = {op: opAt(t, 3), trees: treesAt(t)};
    // 9 · the tablet: its timers (real seconds), its menu popping from its corner, the Knowledge Base coming over its board
    const tablet = {op: opAt(t, 4), elapsed: Math.floor(since(t, B.tablet)), menu: t >= B.menu && t < B.item + 0.1, menuPop: prog(t, B.menu, 0.25) * (1 - prog(t, B.item + 0.1, 0.2)), kb: prog(t, B.kbShown, M), kbSince: since(t, B.kbShown)};
    // 10 · the certificate, the arrow down and the date beside it, the refresher's card under it, Ben R's face at the card's right
    const cx = CHAIN.mid, cardX = cx - CHAIN.rw / 2, level = CHAIN.cardY + CHAIN.rh / 2;
    const cert = {op: opAt(t, 5),
      paper: {x: cx - CHAIN.cw / 2, y: CHAIN.top, k: CHAIN.k, name: BEN.name},
      down: {x: cx, from: CHAIN.top + CHAIN.ch + CHAIN.pad, to: CHAIN.cardY - CHAIN.pad, op: after(t, B.refresher)},
      when: {x: cx + 26, y: CHAIN.top + CHAIN.ch + CHAIN.drop / 2, op: after(t, B.refresher), date: RENEWAL.on, note: RENEWAL.note},
      card: t >= B.refresher ? {id: 'refresher', x: cardX, y: CHAIN.cardY, k: CHAIN.rk, pop: popped(t, B.refresher), op: 1, mission: {kind: 'Media', points: 10, title: RENEWAL.title, who: null, exec: null, pill: clock(since(t, B.refresher)), tone: 'green', date: RENEWAL.card, time: '08:00 AM'}} : null,
      face: {x: cardX + CHAIN.rw + CHAIN.faceGap, y: level - CHAIN.face / 2 - 10, s: CHAIN.face, name: BEN.name, src: BEN.src, pop: popped(t, B.refresher)}};
    return {phone, web, tree, tablet, cert};
  }

  return {
    words, layout, fps: CUT_FPS, B, captions, scenes: [], marks: st.marks, hand, title: st.title, ui: st.ui, seconds: told.realAt(B.total), frames: Math.ceil(told.realAt(B.total) * CUT_FPS),
    ...told, cursorAt, stateAt,
  };
}

// The cut made from these words (the same object for the same words: a few are kept)
export const makeLearningCut = cutMaker(build);
