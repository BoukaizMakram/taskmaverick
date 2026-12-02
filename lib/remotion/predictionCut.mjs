// Prediction & AI (Risk), the Remotion cut (the user, 2026-11-24: "now do risk and knowledge and do their mobile version"; written, NOT looked at or played; the plan was only
// built in node and its beats, outlines, cursor stops and lengths read as numbers). It is meant to be the look `remotion` (and, with the narrator, `remotion-narrator`) of
// lib/storyboardVariations.mjs on the board prediction-ai-v2, played on the All videos page by Remotion's Player (components/StoryboardRemotionCut.jsx) and rendered by the Remotion
// project D:\Documents\Saas\videos (composition PA-Cut, PA-Cut-Narrator): NOT REGISTERED YET (lib/remotion/cuts.mjs, components/remotion/index.js ... are someone else's to
// change). The art is components/remotion/PredictionCut.jsx: the web app's Risk Data report as the section's videos draw it (components/sections/PredictionStage.jsx, in its
// `bare` way), set by THIS file as a function of the time, so a frame is the same in the Player and in a render.
//
// THE SECTION (lib/sections/prediction-ai.mjs) is ONE sentence of the website's narration, "AI Models Can Be Fed / With Extensive Data / To Analyze Risk Factors / And To Predict
// Risk Exposure", over one web report open at every level, a location down to its teams, a team to its people, a person to their missions, a mission to every answer given. The
// film says that sentence once, in its order: its first half over the report (the data), "risk factors" over the answers that raised a ticket, and its end, "predict risk
// exposure", in the closing title.
// Told as Reporting & AI's and Data & AI's are (lib/remotion/reportingCut.mjs, lib/remotion/trainingDataCut.mjs: one web page whose row the cursor opens), with the tellers and
// the speeds the section films share (lib/remotion/sectionCore.mjs):
//   - the CEO's rule (2026-10-20: big boards go edge to edge, the words at the bottom): ONE page, 1600 px across the picture from its top to the band, every sentence in the band.
//     No phone, no tablet. NOTHING MOVES THE PAGE and nothing is zoomed: a mission folds open, its answers come in one after the other
//   - ONE thread, one level deeper at each step: West Location, Operations, Emily Carter, Safety Audit, its answers, the two that raised a Safety Alert
//   - the words SLIDE (`story(words, {slide: true})`); never more than two lines on top of each other (`SAYS`)
//   - what is only shown is outlined in yellow, AFTER it is there; what is done is done by the cursor (it opens the mission), which leaves after it
//   - one speed (a move 0.76 s on Easy Ease 70%)
//   title         · "Risk Exposure Should Be / Predicted By AI Models": there from the first frame, underlined in yellow word by word with the voice
//   1 fed         · the Risk Data report comes in edge to edge as the title goes: West Location open to its teams, Operations to its people, Emily Carter to her ten
//                   missions. Once the words are said the levels are outlined one under the other, each a step further in (the location, the team, the person: their names);
//                   the cursor opens the first mission, Safety Audit: its five answers unfold, their rows coming in one after the other; all of them, outlined
//   2 factors     · the page stays: the two answers that raised a ticket (a safety hazard: Yes; near misses this week: 2; each with its Safety Alert), outlined in turn, each
//                   as a whole row
//   3 conclusion  · the closing title, typed in the middle as the opening one is; the film ends on it
// THE SECTION'S OWN VIDEO SCROLLS THROUGH THE REPORT (the narration's direction: "Scroll through reports with words on screen"). THE FILM DOES NOT: the mobile film's dashboard is
// never scrolled (the user, 2026-11-23: "don't scroll down in mobile in dashboard since we have the vertical space") and the plan is one for both pictures, so what a scroll
// would show is shown by what both can do, the levels outlined down to every answer. To scroll the horizontal page after all: a place by the clock in `stateAt` and a
// `ListScroll` in the component, as Reporting & AI's has (lib/remotion/reportingCut.mjs `SCROLL`).
// Pure: no React, no Remotion (so the names of the art it needs are HERE: they are the section's, components/sections/PredictionStage.jsx).
import {CUT_FPS, CUT_H, CUT_W, M, clamp, cursorPlan, cutMaker, prog, story, voiceOf} from './cutCore.mjs';
import {GONE, SHOW, TR, tellers, tg} from './sectionCore.mjs';

export {CUT_FPS, CUT_H, CUT_W};
export const PREDICTION_CUT_ID = 'PA-Cut'; // (its id in the Remotion project, and where its retyped words are kept: edits.cuts['PA-Cut'])
// WRITTEN IN THE HAND OF AUTOMATED COACHING'S WORDS (the user's own there: lib/remotion/certificationCut.mjs says the hand): the title says what should be, is there from the
// first frame and is underlined in yellow word by word with the voice; the narrator reads the title as written, then one plain sentence a scene, third person; a label names the
// benefit in two words; the film ends on a closing title of two lines, typed in the middle, never fading. EVERY WORD OF THE SCENES AND OF THE CLOSING TITLE IS THE NARRATION'S
// OWN (the section has no title of its own: this one is made of the narration's words, in the "should be" form).
export const TITLE_WORDS = {lines: ['Risk Exposure Should Be', 'Predicted By AI Models'], mark: {all: true, kind: 'underline'}};
export const BOARD = {w: CUT_W, h: 744}; // the page, edge to edge, from the picture's top to the band of the words (its straight edge, y 744)

// ---- the words: {id: [label, lines]} (retyped: edits.cuts['PA-Cut'], lib/remotion/cutWords.mjs). The label two words, the sentence two short lines, never more ----
const SAYS = {
  fed: ['Extensive data', ['AI Models Can Be Fed', 'With Extensive Data']],
  factors: ['Risk analysis', ['To Analyze', 'Risk Factors']],
};
// the closing title, typed like the opening one; its id is `conclusion` (retyped under it, its narrator's line under 'conclusion:voice'): the narration's own closing words,
// "... To Predict Risk Exposure", said of Taskmaverick as Data & AI's closing title is (lib/remotion/trainingDataCut.mjs: "Taskmaverick Collects The Data / AI Needs To Improve
// Training")
export const CLOSING_WORDS = ['Taskmaverick Collects The Data', 'AI Needs To Predict Risk Exposure'];
// What the NARRATOR says, line by line (the layout `NARRATOR`, the look `remotion-narrator`): the screen shows the same labels, the voice says these. A sentence stays as long as
// he talks, and its action is played in the time his line takes (lib/remotion/cutCore.mjs `story`, `FIT`). Change a line here, or retype it on the Titles panel ('<id>:voice'),
// then make the voice again (`npm run gen:voice -- --layout narrator --video prediction-ai-v2`, once the film is registered). Written, NOT played.
// (THE WORDS THAT ARE THERE, WITH FILLERS ONLY: the user, 2026-11-23: he reads the title as written, then the narration's own sentence, a scene a part of it. "They can" is the
// one filler: the narration's "To Analyze Risk Factors" made a sentence of its own, since each line is said by itself)
export const NARRATION = {
  title: "Risk Exposure Should Be Predicted By AI Models",
  fed: "AI models can be fed with extensive data",
  factors: "They can analyze risk factors",
  conclusion: "Taskmaverick collects the data AI needs, to predict risk exposure.",
};

// ---- the speeds of its own (the others: sectionCore) ----
const STEP = 0.4;                       // the levels, outlined one after the other
const SET_OFF = 0.5;                    // the cursor sets off for the mission this long after the first level is outlined: it presses it once the last one is
const ROWS = 0.9;                       // the answers of the mission that opens, one after the other (all in by then)
const OPENED = Math.max(M, ROWS) + 0.1; // the mission is open and its answers are in: they are outlined
const FLAG_GAP = 0.8;                   // the two answers that raised a ticket, one after the other

// ---- what the cursor presses and what is outlined (the page says its name: data-rc-layer="page"; the rows are named by components/sections/PredictionStage.jsx: unit-0, team-0,
// person-0, mission-0, each a block whose first child is its row; the mission's answers `statements`; an answer that raised a ticket `flag-<its key>`). The mobile film's smaller
// card has the same names in the same places (components/remotion/PredictionCard.jsx) ----
const WIN = '[data-rc-layer="page"] .sec-scroll';                                   // (an outline is cut to the list's window)
const nameOf = id => `${tg('page', id)} > .iq-dr-row > span:first-child > b`;       // (the name in the row of a block: what is outlined of a level, what is pressed of a mission)
const P = {mission: nameOf('mission-0'), answers: tg('page', 'statements')};
export const LEVELS = ['unit-0', 'team-0', 'person-0'].map(nameOf);                 // the location, the team, the person: one under the other, each a step further in
export const FLAGS = ['hazards', 'near'].map(key => tg('page', `flag-${key}`));     // the answers that raised a Safety Alert (the stage's STATEMENTS with `flag`)

// ---- the cut, made from its words ----
// words: {key: text}: a sentence's id, '<id>:kicker' or 'title' -> its lines ('\n'). -> the cut: its beats (`B`), its words (`captions`, `title`), its length (`seconds`, `frames`) and what
// follows the time: `stateAt` (how far the mission is open, how far its answers have come in), `marksAt`, `cursorAt`, `artAt`.
// `layout`: none, or `NARRATOR` (lib/remotion/cutCore.mjs): the same film with the narrator's voice
function build(words, {layout = null} = {}) {
  const st = story(words, {title: TITLE_WORDS, slide: true, ...voiceOf(PREDICTION_CUT_ID, layout, NARRATION)}), {B, captions, mark} = st;
  const {hand, click, leave, finish: handDone} = cursorPlan();
  const {say, next, last, shown, read} = tellers(st, SAYS);
  // things only shown, outlined one after the other `gap` s apart, all staying: the sentence's action ends once the last one is there (`c.done`), it is seen `SHOW` s (the
  // tellers' `shown`, with a gap of its own)
  const inTurn = (c, at, targets, pad, gap) => {
    const end = at + (targets.length - 1) * gap;
    c.done = end + 0.4; c.until = end + SHOW + GONE;
    targets.forEach((sel, i) => mark(at + i * gap, c.until, [sel], pad, WIN));
    return c;
  };
  // the title is there from the first frame, its words underlined in yellow as the narrator reads it (Automated Coaching's title)
  st.title.still = true;
  B.mark = 0.9;

  // 1 · the report comes in as the title goes, open down to Emily Carter's missions. The levels are outlined one after the other (the location, the team, the person); the
  // cursor opens the first mission (its name): its answers unfold; then all of them are outlined. Everything stays outlined until the words go
  B.board = B.titleOut + 0.15;
  const fed = say('fed', B.board + TR * 0.55);
  B.levels = Math.max(fed.written, B.board + TR);
  B.open = click(B.levels + SET_OFF, P.mission);
  leave();
  B.answers = B.open + OPENED;
  shown(fed, B.answers);
  LEVELS.forEach((sel, i) => mark(B.levels + i * STEP, fed.until, [sel], 5, WIN));
  mark(B.answers, fed.until, [P.answers], 6, WIN);
  // 2 · the page stays: the two answers that raised a ticket, each a whole row (the question, the answer, the Safety Alert), outlined in turn
  const factors = say('factors', next(fed));
  B.flags = factors.written;
  inTurn(factors, B.flags, FLAGS, 4, FLAG_GAP);
  // 3 · THE CLOSING TITLE: the picture goes with the words before it, and the title is typed in the middle as the opening one is (`closing`); the film ends on it (`stays`)
  B.artOut = st.until(factors);
  const conclusion = st.say('conclusion', '', CLOSING_WORDS, next(factors) + 0.25);
  conclusion.closing = true;
  conclusion.stays = true;
  read(conclusion);
  B.end = last(conclusion);
  B.total = B.end - 0.15; // (the film's last frame is before these words would have gone)

  const told = st.finish();
  told.artAt = t => ({op: prog(t, B.board, TR) * (1 - prog(t, B.artOut, TR)), x: 0, y: 0});
  { const shade = told.shadeAt; told.shadeAt = t => shade(t) * (1 - prog(t, B.artOut, TR)); } // (no band's color under the closing title)
  const cursorAt = handDone();

  // ---- what the picture shows at `t`: how far the first mission is open to its answers (the fold, 0 to 1), how far their rows have come in, one after the other (a straight 0
  // to 1). The page never moves ----
  function stateAt(t) {
    return {open: prog(t, B.open, M), rows: clamp((t - B.open) / ROWS)};
  }

  return {
    words, layout, fps: CUT_FPS, B, captions, scenes: [], marks: st.marks, hand, title: st.title, ui: st.ui, seconds: told.realAt(B.total), frames: Math.ceil(told.realAt(B.total) * CUT_FPS),
    ...told, cursorAt, stateAt,
  };
}

// The cut made from these words (the same object for the same words: a few are kept)
export const makePredictionCut = cutMaker(build);
