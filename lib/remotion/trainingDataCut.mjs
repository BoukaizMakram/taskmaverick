// Data & AI (Training), the Remotion cut (the user, 2026-11-23: "now do all the rest of training, fix them same way we have the previous ones"; written, NOT run, played or rendered).
// It is the look `remotion` of lib/storyboardVariations.mjs on the board training-data-ai-v2: on the All videos page that board then plays THIS film in Remotion's Player
// (components/StoryboardRemotionCut.jsx), and the Remotion project D:\Documents\Saas\videos renders it to an MP4 (composition TD-Cut, TD-Cut-Narrator). The art is
// components/remotion/TrainingDataCut.jsx: the web app's own pages as the section's videos draw them (components/sections/TrainingDataStage.jsx, in its `bare` way), set by THIS file
// as a function of the time, so a frame is the same in the Player and in a render.
//
// Told as Reporting & AI's and Live Monitoring's are (lib/remotion/reportingCut.mjs: one web app whose rows the cursor opens; lib/remotion/monitoringCut.mjs: a column outlined with
// its title), with the tellers and the speeds the section films share (lib/remotion/sectionCore.mjs):
//   - the CEO's rule (2026-10-20: big boards go edge to edge, the words at the bottom): ONE web app, 1600 px across the picture from its top to the band, every sentence in the band.
//     No phone, no tablet. A page a click goes to comes in OVER the one before (`XF`); nothing moves a page
//   - the words SLIDE (`story(words, {slide: true})`); never more than two lines on top of each other (`SAYS`: not the narration's, which the board's slides still say,
//     lib/sections/training-data-ai.mjs)
//   - what is done is done by the cursor (it picks the report, presses Open, opens the person, opens the course), which leaves after each scene; what is only shown is outlined in
//     yellow AFTER it is there, and never before the narrator has started the sentence it belongs to
//   - one speed (a move 0.76 s on Easy Ease 70%)
//   1 people      · the Reports page comes in edge to edge as the title goes; the cursor clicks Training Summary: its side panel slides in; the cursor presses Open: the Training
//                   Summary report comes in over the list; its ten people, outlined
//   2 trainings   · the cursor opens Anna Fischer: her ten trainings unfold, their rows coming in one after the other; outlined
//   3 lesson      · the Overview › Course board's History comes in over the report as these words come; the cursor opens Anna Fischer's Food Safety Course: each lesson she took
//                   unfolds; then how long three of them waited, a VERTICAL block of three in the Open column with its title; the list goes down three rows; how long the next
//                   three took, a block in the Claimed column at the same level (every dashboard's way, lib/remotion/boardCore.mjs: the user, 2026-11-23, with a picture of
//                   this scene's two columns outlined from their title down to the tenth lesson: "do not highlight horizontally, highlight vertically", three missions, in steps;
//                   in a column the three highlighted timers are green, the others orange or red: `TONES`)
//   4 conclusion  · the closing title
// ONE thread, one level deeper in each scene: the report, Anna Fischer, her trainings, her lessons' timers. Pure: no React, no Remotion (so the names of the art it needs are HERE:
// they are the section's, components/sections/TrainingDataStage.jsx).
import {CURSOR, CUT_FPS, CUT_H, CUT_W, M, clamp, cursorPlan, cutMaker, prog, story, voiceOf} from './cutCore.mjs';
import {EACH, TR, XF, tellers, tg} from './sectionCore.mjs';
import {stairsOf} from './boardCore.mjs';

export {CUT_FPS, CUT_H, CUT_W};
export const TRAINING_DATA_CUT_ID = 'TD-Cut'; // (its id in the Remotion project, and where its retyped words are kept: edits.cuts['TD-Cut'])
// WRITTEN IN THE HAND OF AUTOMATED COACHING'S WORDS, AND SIMPLE (the user, 2026-11-20, of the Training films: lib/remotion/certificationCut.mjs says the hand): the title says what
// should be, is there from the first frame and is underlined in yellow word by word with the voice; the narrator reads the title as written, then one plain sentence a scene,
// third person, about ten everyday words; a label names the benefit; the film ends on a closing title of two lines, typed in the middle, never fading.
export const TITLE_WORDS = {lines: ['Training Should Be Measured', 'Down To Every Lesson'], mark: {all: true, kind: 'underline'}};
export const BOARD = {w: CUT_W, h: 744}; // a page, edge to edge, from the picture's top to the band of the words (its straight edge, y 744)

// ---- the words: {id: [label, lines]} (retyped: edits.cuts['TD-Cut'], lib/remotion/cutWords.mjs). The label two or three words, the sentence two short lines, never more ----
const SAYS = {
  people: ['Per person', ['Reports Summarize', 'Training Per Person']],
  trainings: ['Per training', ['Each Person Opens', 'To Every Training']],
  lesson: ['Per lesson', ['Each Lesson Shows', 'Aging And Execution']],
};
// the closing title, typed like the opening one; its id is `conclusion` (retyped under it, its narrator's line under 'conclusion:voice')
export const CLOSING_WORDS = ['Taskmaverick Collects The Data', 'AI Needs To Improve Training'];

// ---- the speeds of its own (the others: sectionCore) ----
const ROWS = 0.9;                       // the rows of a level that opens, one after the other (all in by then)
const OPENED = Math.max(M, ROWS) + 0.1; // a level is open and its rows are in: it is outlined
const COLUMN = 1.0;                     // the list starts down to the second block this long after the first one is outlined
const LEFT = CURSOR.hold + CURSOR.fade + 0.05; // a page a click left stays under the one it went to until the cursor that pressed it has gone (what it pressed has to be there to be measured)

// ---- what the cursor presses and what is outlined (each page says its name: data-rc-layer "list", "report", "history"; the rows and their parts are named by
// components/sections/TrainingDataStage.jsx and by the Overview's board, components/sections/MonitoringStage.jsx) ----
const WIN = '[data-rc-layer="report"] .sec-scroll'; // (an outline of the report's rows is cut to its list's window)
const P = {
  report: tg('list', 'report-training'), open: tg('list', 'panel-open'),
  person: tg('report', 'toggle-person-0'), course: tg('history', 'toggle-course-food-safety'),
};
const BLOCK = {people: tg('report', 'people-block'), trainings: tg('report', 'missions-block')};
// History's lessons (components/sections/TrainingDataStage.jsx names them run-0 to run-9, newest first): the three whose wait is highlighted, then the three whose execution is
const RUN = i => `run-${i}`;
export const STEPS = {open: [0, 1, 2].map(RUN), claimed: [3, 4, 5].map(RUN)};
// The colors of History's timers in the film, a lesson a row: [its Open timer, its Claimed timer]. In a column the three highlighted ones are green, the others orange or red
// (the user, 2026-11-23: "first column first 3 green then some random ones orange/red, same for the claimed"); the slides keep them all green
export const TONES = [['green', 'orange'], ['green', 'red'], ['green', 'orange'], ['orange', 'green'], ['red', 'green'], ['orange', 'green'], ['red', 'orange'], ['orange', 'red'], ['orange', 'orange'], ['red', 'orange']];

// ---- the cut, made from its words ----
// words: {key: text}: a sentence's id, '<id>:kicker' or 'title' -> its lines ('\n'). -> the cut: its beats (`B`), its words (`captions`, `title`), its length (`seconds`, `frames`) and what
// follows the time: `stateAt` (which pages are there, how far each has come in, how far what was opened is open), `marksAt` (the outlines of single things), `boardMarksAt` (the
// outlines of History's columns), `cursorAt`, `artAt`.
// What the NARRATOR says, line by line (the layout `NARRATOR`, the look `remotion-narrator`): the screen shows the same words, the voice says these. A sentence stays as long as the
// narrator talks, and its action is played in the time his line takes (lib/remotion/cutCore.mjs `story`, `FIT`). Change a line here, or retype it on the Titles panel
// ('<id>:voice'), then make the voice again (`npm run gen:voice -- --layout narrator --video training-data-ai-v2`). Written, NOT played.
// (IN THE HAND OF AUTOMATED COACHING'S, SIMPLE: he reads the title as written, then one plain sentence a scene)
export const NARRATION = {
  title: "Training Should Be Measured Down To Every Lesson",
  people: "Reports can summarize training for each person",
  trainings: "Each person's trainings can be reviewed one by one",
  lesson: "Each lesson shows how long it waited, and how long it took",
  conclusion: "Taskmaverick collects the data AI needs, to improve training.",
};
// `layout`: none, or `NARRATOR` (lib/remotion/cutCore.mjs): the same film with the narrator's voice
function build(words, {layout = null} = {}) {
  const st = story(words, {title: TITLE_WORDS, slide: true, ...voiceOf(TRAINING_DATA_CUT_ID, layout, NARRATION)}), {B, captions, mark} = st;
  const {hand, click, leave, finish: handDone} = cursorPlan();
  const {say, next, last, shown, read} = tellers(st, SAYS);
  // the title is there from the first frame, its words underlined in yellow as the narrator reads it (Automated Coaching's title)
  st.title.still = true;
  B.mark = 0.9;
  const outline = (c, at, targets, pad = 5) => { shown(c, at, targets.length); targets.forEach((sel, i) => mark(at + i * EACH, c.until, [sel], pad, WIN)); }; // one after the other, all staying
  // History's highlights, every dashboard's way (lib/remotion/boardCore.mjs): a column whole, from its title down to her last lesson, left to right, the list going down
  // three rows between two
  const stairs = stairsOf({shown, last: RUN(9)});

  // 1 · the Reports page comes in as the title goes; the cursor clicks Training Summary (its side panel slides in), then presses Open in it: the report comes in over the list;
  // its ten people, outlined
  B.board = B.titleOut + 0.15;
  const people = say('people', B.board + TR * 0.55);
  B.pick = click(Math.max(people.written, B.board + TR), P.report, {x: 0.25, y: 0.55}); // (on the report's name: its box runs across its cell, the words are at its left)
  B.open = click(B.pick + M + 0.1, P.open);
  leave();
  outline(people, B.open + XF + 0.15, [BLOCK.people]);
  // 2 · the cursor opens the first person (Anna Fischer): her trainings unfold, then they are outlined
  const trainings = say('trainings', next(people));
  B.person = click(trainings.written, P.person);
  leave();
  outline(trainings, B.person + OPENED, [BLOCK.trainings]);
  // 3 · the Course board's History comes in over the report as these words come; the cursor opens her course: each lesson she took unfolds; the Open column (how long it
  // waited), then the Claimed column (how long it took), each outlined with its title
  const lesson = say('lesson', next(trainings));
  B.history = lesson.at;
  B.course = click(Math.max(lesson.written, B.history + XF), P.course);
  leave();
  B.aging = stairs.step(lesson, B.course + OPENED, 'open', STEPS.open);
  B.execution = stairs.step(lesson, B.aging + COLUMN, 'claimed', STEPS.claimed); // (the list goes down three rows first; the first block goes as it starts)
  // 4 · the closing words: read, then the words go
  // (THE CLOSING TITLE: the picture goes with the words before it, and the title is typed in the middle as the opening one is, `closing`; the film ends on it, `stays`)
  B.artOut = st.until(lesson);
  const conclusion = st.say('conclusion', '', CLOSING_WORDS, next(lesson) + 0.25);
  conclusion.closing = true;
  conclusion.stays = true;
  read(conclusion);
  B.end = last(conclusion);
  B.total = B.end - 0.15; // (the film's last frame is before these words would have gone)

  const told = st.finish();
  told.artAt = t => ({op: prog(t, B.board, TR) * (1 - prog(t, B.artOut, TR)), x: 0, y: 0});
  { const shade = told.shadeAt; told.shadeAt = t => shade(t) * (1 - prog(t, B.artOut, TR)); } // (no band's color under the closing title)
  const cursorAt = handDone();

  // ---- what the picture shows at `t`: the pages that are there (null: not drawn), each with how far it has come in (`op`) and what is open in it ----
  function stateAt(t) {
    return {
      // the Reports page: the side panel of the report that was picked, sliding in; it stays under the report until the cursor that pressed Open has gone
      list: t < B.open + Math.max(XF, LEFT) ? {op: 1, panel: prog(t, B.pick, M)} : null,
      // the Training Summary: over the list from the press on Open; Anna Fischer's trainings unfolding (`level`), their rows coming in one after the other (`rows`, a straight
      // 0 to 1); it stays under History until History is in
      report: t >= B.open && t < B.history + XF ? {op: prog(t, B.open, XF), level: prog(t, B.person, M), rows: clamp((t - B.person) / ROWS)} : null,
      // the Course board's History: over the report as its words come; her course's lessons unfolding (`open`), their rows coming in one after the other (`rows`)
      history: t >= B.history ? {op: prog(t, B.history, XF), open: prog(t, B.course, M), rows: clamp((t - B.course) / ROWS), scroll: stairs.scrollAt(t)} : null,
    };
  }
  return {
    words, layout, fps: CUT_FPS, B, captions, scenes: [], marks: st.marks, hand, title: st.title, ui: st.ui, seconds: told.realAt(B.total), frames: Math.ceil(told.realAt(B.total) * CUT_FPS),
    ...told, cursorAt, stateAt, boardMarksAt: stairs.marksAt,
  };
}

// The cut made from these words (the same object for the same words: a few are kept)
export const makeTrainingDataCut = cutMaker(build);
