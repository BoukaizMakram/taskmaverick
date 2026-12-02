// Risk & Liability, the Remotion cut (the user, 2026-11-24: "now do risk and knowledge and do their mobile version"; written, NOT looked at or played). The first film of the Risk
// group, for the board risk-liability-v2. The art is components/remotion/RiskCut.jsx: the product's own pieces (the mission cards, the phone, the section's own survey, alert and
// survey-with-training panels inside it, a Media lesson paged in it as the real software pages one, the web report "HR Survey Records"), set by THIS file as a function of the
// time, so a frame is the same in a Player and in a render. IT IS NOT REGISTERED YET (lib/remotion/cuts.mjs, components/remotion/index.js, the videos project: someone else's job).
//
// TOLD AS THE SECTION FILMS ARE (what they share, the style included, is lib/remotion/sectionCore.mjs, their pieces components/remotion/SectionParts.jsx). It shows what the
// section's own slides show, in their order (lib/sections/risk-liability.mjs, components/sections/RiskStage.jsx): a survey for each person, the answer that raises an alert, the
// steps that guide the responder, the HR training a survey starts with, the records. The rules it follows:
//   - NO TABLET. ONE THREAD, followed all the way: Ben R. He is one of the three who get the Discrimination Survey; it is his "Yes" that raises the Discrimination Alert; it is his
//     next survey that starts with the HR training; it is his row of the report that is opened, down to the answers of that very survey (the section's slides open Anna F's row,
//     whose answers are all No: the stage takes the person and the answer from the film, components/sections/RiskStage.jsx `state.person`, `state.answered`)
//   - A MISSION THAT IS OPENED IS INSIDE THE PRODUCT'S PHONE (`Device` round a PhoneShell), big at the left, THE WORDS AT ITS RIGHT (`beside`): down right of the phone while a
//     card stands at its right, in the middle of the picture's height once the right side is empty (Reactive Training's way: `WORDS_AT`, `besideAt`). The phone's person is a
//     face on its island. ONE phone body for the three missions that follow each other in it (two phones fading across each other would let the dark show through): what is in
//     it comes in over what was, and the face on its island says whose it is now
//   - WHAT AN ANSWER RAISES POPS AT THE PHONE'S RIGHT, LEVEL WITH THAT ANSWER, a purple arrow out of the phone's edge straight into it (the picture measures where the answer
//     is: components/remotion/RiskCut.jsx `Wide`); the answer is the TRIGGER, at the right of its row, in the ticket's border color. The ticket's person, the responder, is a
//     face at the ticket's right; when the ticket is opened it opens INSIDE the phone and that face goes to the phone's island
//   - A MEDIA LESSON IS PAGED INSIDE THE PHONE as the real software pages one (`LessonMission`): one lesson a screen; the cursor SWIPES UP FROM THE SCREEN'S CENTER to go on
//   - THE WEB REPORT IS THE REAL PAGE, EDGE TO EDGE OVER THE BAND, never zoomed, never scrolled; ONE person is opened by the cursor, the others stay shut. What is outlined on
//     it is a VERTICAL block, never a row across the page: the names of his surveys, the Response column of a survey's answers, the names of his trainings
//   - the words slide (`story(words, {slide: true})`): a label of two or three words that names the benefit, a sentence of two short lines; what is done is done by the cursor,
//     which leaves before the screen changes; what is only shown is outlined; one speed (`M`), a change of screen `XF`; timers run a second a second, in REAL seconds
//   1 surveys    · the Discrimination Survey is posted to three people, one after the other: three cards in a row, each one's person a face at its card's right
//   2 detect     · Ben R's survey, opened in his phone (it comes in over the cards as the words change): the cursor answers No, then Yes to "Have you witnessed any
//                  discrimination?": the Discrimination Alert pops at the phone's right, level with that Yes, an arrow from it; the responder, Dan K, at the ticket's right; outlined
//   3 responders · the cursor presses the ticket: it opens inside the phone (the ticket and its arrow go; Dan K's face goes to the island; the words go up to the middle);
//                  the cursor swipes up from the screen's center: its Resolution Steps; it answers Yes to the first three, the count going up. (No camera pan: what the
//                  answer raised opens in the phone it was raised from, as Reactive Training's lesson does, so the picture never moves and the vertical film has the same
//                  scenes in the same places)
//   4 training   · Ben R's next survey comes in over the alert (his face is back on the island): it starts with an HR training; the cursor presses it: the lesson opens in the
//                  same phone, on its text; the cursor swipes up from the screen's center: the quiz; it ticks the two right statements and presses Submit & Close: the lesson
//                  closes, the training is done
//   5 records    · the web report comes in over the phone, edge to edge (the band's color with it): every person, shut; the cursor opens Ben R: his surveys and his trainings
//   6 every      · "every survey taken": the names of his surveys, outlined; "every answer given": the cursor opens the survey of 09/23, its answers unfold, their Response
//                  column outlined (No, Yes, No); "every training completed": the names of his trainings, outlined. Each beat comes as its part of the narrator's line is said
//   7 conclusion · the closing title
// Pure: no React, no Remotion.
import {CURSOR, CUT_FPS, CUT_H, CUT_W, FIT, M, SAID, clamp, clock, cursorPlan, cutMaker, prog, story, voiceOf} from './cutCore.mjs';
import {BIG_PHONE, CARD, DEVICE, IN_PHONE, MID, POPS, TR, XF, on, popped, tellers, tg} from './sectionCore.mjs';
import {cutVoiceSeconds} from './cutVoice.mjs';
import spec from '../sections/risk-liability.mjs';

export {CUT_FPS, CUT_H, CUT_W, IN_PHONE};
export const RISK_CUT_ID = 'RK-Cut'; // (its id in the Remotion project, and where its retyped words are kept: edits.cuts['RK-Cut'])
// IN THE HAND OF AUTOMATED COACHING'S WORDS (the user's own there; lib/remotion/reactiveCut.mjs says the hand whole): the title says what should be, is there from the first
// frame and is underlined in yellow word by word with the voice; a label names the benefit in two or three words; a sentence is two short lines; the narrator reads the title as
// written, then one plain sentence a scene, third person, "can be", about ten everyday words; the film ends on a closing title of two lines, typed in the middle, never fading.
// THE WORDS ARE THE SECTION'S OWN (lib/sections/risk-liability.mjs: "There Is No Reason To Live In Fear Of Business Risk And Legal Liability", "Surveys Are Automated To
// Detect HR Risks" ...), made spoken sentences with fillers only ("can be", "it can be", "and"): nothing else is said
export const TITLE_WORDS = {lines: ['No Business Should Live In Fear', 'Of Risk And Legal Liability'], mark: {all: true, kind: 'underline'}};
export const BOARD = {w: CUT_W, h: 744}; // the web page, edge to edge, from the picture's top to the band of the words (its straight edge, y 744)

// ---- the words: {id: [label, lines]} (retyped: edits.cuts['RK-Cut'], lib/remotion/cutWords.mjs). The label two or three words, the sentence two short lines, never more ----
const SAYS = {
  surveys: ['Automated surveys', ['Surveys Are Automated', 'To Detect HR Risks']],
  detect: ['Risk alerts', ['Detecting A Risk', 'Triggers An Alert']],
  responders: ['Guided responses', ['Responders Are Guided', 'To Ensure Proper Resolutions']],
  training: ['HR training', ['Training Is Refreshed Or', 'Reinforced With Every Survey']],
  records: ['Legal defense', ['Records Are Maintained', 'Against Frivolous Claims']],
  every: ['Complete records', ['Every Survey And Answer', 'Every Training Completed']],
};
// the closing title, typed like the opening one, from the narration's own closing words ("Automated Surveys / Prevent Legal Liability ..."); its id is `conclusion` (retyped
// under it, its narrator's line under 'conclusion:voice')
export const CLOSING_WORDS = ['Taskmaverick Automates Surveys', 'To Prevent Legal Liability'];
// What the NARRATOR says, line by line (the layout `NARRATOR`, the look `remotion-narrator`): he reads the title as it is written, then one plain sentence a scene. A sentence
// stays as long as he talks, and its action is played in the time his line takes (lib/remotion/cutCore.mjs `story`, `FIT`). Change a line here, or retype it on the Titles panel
// ('<id>:voice'), then make the voice again (`npm run gen:voice -- --layout narrator --video risk-liability-v2`). NO VOICE IS MADE YET: every length is the estimate.
// (`responders` starts with "And ... then", `training` has "it can be" as well as "can be": fillers, so that the alert's swipe and its three answers, and the lesson, its
// swipe, its two ticks and its button, are not played at nearly twice their speed. `every` is the section's three "Every ..." in one breath: its three beats are placed by
// its two commas, `clauseStarts`: retype it and they move)
export const NARRATION = {
  title: "No Business Should Live In Fear Of Risk And Legal Liability",
  surveys: "Surveys can be automated to detect HR risks",
  detect: "Detecting a risk can trigger an alert",
  responders: "And responders can then be guided, to ensure proper resolutions",
  training: "HR training can be refreshed, or it can be reinforced, with every survey",
  records: "Records can be maintained, to defend against frivolous claims",
  every: "Every survey taken, every answer given, and every training completed",
  conclusion: "Taskmaverick automates surveys, to prevent legal liability.",
};

// ---- the people (the section's own: components/sections/RiskStage.jsx `PEOPLE`; the faces: components/sections/parts.jsx `AVATAR`) ----
export const PEOPLE = [{id: 'anna', name: 'Anna F', src: '/avatars/02.png'}, {id: 'ben', name: 'Ben R', src: '/avatars/03.png'}, {id: 'carla', name: 'Carla M', src: '/avatars/04.png'}];
export const THREAD = 'ben';                                                  // the one person the film follows
export const RESPONDER = {id: 'dan', name: 'Dan K', src: '/avatars/05.png'};  // who the alert goes to (the alert's own "who": RiskStage.jsx)
const BEN = PEOPLE.find(p => p.id === THREAD);

// ---- the missions' cards (the section's own words: RiskStage.jsx) ----
const SURVEY = {kind: 'Survey', points: 10, title: 'Discrimination Survey', date: '09-23-26', time: '09:00 AM'};
const ALERT = {kind: 'Ticket', title: 'Discrimination Alert', responses: 1, response: 'Have you witnessed any discrimination? Yes.', location: 'Main Street - Human Resources', date: '09-23-26', time: '09:14 AM'};
export const TRIGGER = 'q2';            // the question whose Yes raises the alert ("Have you witnessed any discrimination?": RiskStage.jsx `YES`)
export const ANSWERED = {q2: 'Yes'};    // ... as the report shows that survey's answers (the others are No)
const STEP_YES = [0, 1, 2];             // the Resolution Steps the cursor answers (of four: the section's slides answer three)
const SURVEY_RUN = 760, TRAINING_RUN = 72; // how long each survey had been open when it comes into the picture (00:12:40, 00:01:12: the section's own)

// ---- the training Ben R's next survey starts with, a Media mission of two lessons, one a screen (SectionParts `LessonMission`): its written notice (a text lesson: "Text ·
// 1 min", as the survey's tile says) and its quiz, the section's own (lib/sections/risk-liability.mjs `lessonTopics.respect`): the first two statements are right ----
const TOPIC = spec.lessonTopics.respect;
const mmss = s => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
const QUIZ = {question: '1. Please select ALL of the correct statements.', hint: '*select multiple options', options: TOPIC.statements, right: [0, 1], length: 10};
const LESSON = {category: 'Training', title: TOPIC.title, location: 'Front Desk', date: '10-23-26 09:00 AM', description: 'Please read or listen carefully to the following in order to pass the quiz:',
  notice: TOPIC.notice.join(' '), length: 60,
  rows: [{id: 'notice', kind: 'audio', label: 'Respect At Work', meta: mmss(60)}, {id: 'quiz', kind: 'quiz', label: 'Quiz', meta: mmss(QUIZ.length)}], estimated: mmss(60 + QUIZ.length)};

// ---- the speeds of its own (the others: sectionCore) ----
const STAGGER = 0.45;                  // the three surveys, one after the other
const PRESS = 0.5;                     // Submit & Close seen pressed, then the lesson closes
const ROWS_IN = 0.9;                   // a level of the report that opens
const OPENED = Math.max(M, ROWS_IN) + 0.1;
const GO = CURSOR.go + CURSOR.lead;    // from where the cursor sets off to its click

// ---- where things stand (stage px; lib/remotion/sectionCore.mjs) ----
// 1 · the three surveys in a row, level with the room's middle: each card (`k` times the board's) with its person at its right (a face `face` px, its name under it); the
// three are centered in the room together
export const ROW = (() => {
  const k = 1.15, w = CARD.w * k, h = CARD.h * k, face = 62, faceGap = 16, gap = 56, unit = w + faceGap + face;
  const x0 = Math.round(MID.x - (3 * unit + 2 * gap) / 2), y = Math.round(MID.y - h / 2);
  return {k, w, h, face, y, x: i => x0 + i * (unit + gap), faceX: i => x0 + i * (unit + gap) + w + faceGap, faceY: y + h / 2 - face / 2 - 10};
})();
// 2 to 4 · THE PHONE: the product's own, at the films' one size (`BIG_PHONE`: as tall as the picture allows). At its right, what an answer raises: the alert ticket (`k` times
// the board's), `gap` from the phone, and the ticket's person at ITS right (`face` px, its name under it); the phone, the ticket and that face are centered in the picture
// together (`x0`). The ticket stands LEVEL WITH THE ANSWER that raised it (`level`: about where that is, before the picture measures it), never over the phone's top (`top`)
// nor in the words' room (`bottom`: `clear` px over them). The arrow: from `from` (the phone's metal edge, `pad` px out) to `to` (`pad` px from the ticket), AT THE
// ANSWER'S OWN HEIGHT, a straight line; it never meets the ticket's edge nearer than `into` px to a corner (so it stays at the answer's height even where the ticket
// cannot be centered on it: by the stylesheet's numbers that Yes is about y 545, where the ticket's lowest place begins).
// THE WORDS at the phone's right: their left edge the ticket's own; down right of the phone (their bottom `WORDS_BOTTOM`, about level with the phone's, in a room
// `WORDS_ROOM` px tall) while the ticket is there, in the middle of the picture's height once the right side is empty
const WORDS_BOTTOM = 866, WORDS_ROOM = 150;
export const PHONE = BIG_PHONE;
export const RAISED = (() => {
  const k = 1.3, w = CARD.w * k, h = CARD.ticket * k, gap = 120, pad = 12, face = 66, faceGap = 18, clear = 20;
  const x0 = Math.round(MID.x - (PHONE.w + gap + w + faceGap + face) / 2), cardX = Math.round(x0 + PHONE.w + gap);
  return {k, w, h, pad, face, x0, cardX, faceX: cardX + w + faceGap, from: x0 + PHONE.w + PHONE.edge + pad, to: cardX - pad, top: PHONE.y, bottom: WORDS_BOTTOM - WORDS_ROOM - clear, level: 540, into: 34};
})();
export const WORDS_AT = {x: RAISED.cardX, bottom: WORDS_BOTTOM, mid: CUT_H / 2, down: WORDS_BOTTOM - 63};
// a face on a phone, over its island (as the Training films'): the island's middle, down from the phone's top, in the phone's own px; the face's size for a phone seen at its
// own size. `faceOn`: its top left corner and its size on a phone at x, y seen `k` times its px
export const ISLAND = DEVICE.bezel + 12 + 17.5, ON_PHONE = 78;
export const faceOn = (x, y, k) => { const s = ON_PHONE * k; return {x: x + (DEVICE.w * k - s) / 2, y: y + ISLAND * k - s / 2, s}; };

// ---- what the cursor presses and what is outlined: each layer says its name (`data-rc-layer`, SectionParts.jsx `Layer`). In the phone: the survey's answers (no-<q>, yes-<q>:
// components/sections/parts.jsx names them), the ticket's card (named by its id, `alert`), the alert's steps (yes-s<i>), the training's tile, the lesson's screen, its quiz.
// On the report: a person's row and a survey's (their name cells: RiskStage.jsx `Row`), and the three blocks the film outlines (RiskStage.jsx in its `bare` way) ----
const P = {
  no: q => tg('phone', `no-${q}`), yes: q => tg('phone', `yes-${q}`),
  ticket: tg('phone', 'alert'), step: i => tg('phone', `yes-s${i}`),
  alertScreen: on('phone', '[data-rk-panel="alert"]'), // (what the cursor swipes, from its center: the alert's screen in the phone; it does not move, what is in it does)
  tile: tg('phone', 'play-hr'), screen: on('phone', '.rc-lsn-window'), tick: i => tg('phone', `lesson-quiz-s${i}`), submit: tg('phone', 'lesson-quiz-submit'),
  person: tg('web', `person-${THREAD}`), survey: tg('web', 'survey-0'),
  surveys: tg('web', 'surveys-names'), answers: tg('web', 'answers-given'), trainings: tg('web', 'trainings-names'),
};

// Where the parts of a line start, as shares of the time it takes to say (0 to 1; the same count as the words turning white: cutCore `saidOf`, a comma is `SAID.comma`
// letters, the end of a sentence `SAID.stop`): a part ends at a comma or a full stop (lib/remotion/coachingCut.mjs has the same two; they are that film's own)
const pauseOf = w => (/[.!?]["”’)]?$/.test(w) ? SAID.stop : /[,;:]$/.test(w) ? SAID.comma : 0);
function partsOf(text) {
  const ws = String(text ?? '').split(/\s+/).filter(Boolean), total = Math.max(1, ws.reduce((n, w) => n + w.length + pauseOf(w), 0) - pauseOf(ws.at(-1) ?? '')), starts = [0];
  let n = 0;
  ws.forEach((w, i) => { n += w.length + pauseOf(w); if (pauseOf(w) && i < ws.length - 1) starts.push(n / total); });
  return starts;
}
// ... three starts: the line's first three parts; two parts: the first is cut in two; one: thirds
const clauseStarts = text => { const s = partsOf(text); return s.length >= 3 ? s.slice(0, 3) : s.length === 2 ? [0, s[1] / 2, s[1]] : [0, 1 / 3, 2 / 3]; };

// ---- the cut, made from its words ----
// words: {key: text}: a sentence's id, '<id>:kicker' or 'title' -> its lines ('\n'). -> the cut: its beats (`B`), its words (`captions`, `title`), its length (`seconds`, `frames`) and what
// follows the time: `stateAt` (every piece of the picture, where it is and what it shows), `marksAt`, `cursorAt`, `artAt`, `besideAt`.
// `layout`: none, or `NARRATOR` (lib/remotion/cutCore.mjs): the same film with the narrator's voice
function build(words, {layout = null} = {}) {
  const voicing = voiceOf(RISK_CUT_ID, layout, NARRATION), st = story(words, {title: TITLE_WORDS, slide: true, ...voicing}), {B, captions, mark} = st;
  const {hand, click, swipe, leave, finish: handDone} = cursorPlan();
  const {say, next, last, acted, shown, read} = tellers(st, SAYS);
  // the title is there from the first frame, its words underlined in yellow as the narrator reads it (Automated Coaching's title)
  st.title.still = true;
  B.mark = 0.9;
  // how long a sentence's action can take for it to be played at its own speed and end on the narrator's last word (cutCore `FIT`): his line's seconds; none: `min`
  const paceOf = (c, min) => (c.voice ? Math.max(min, cutVoiceSeconds(voicing.voice, c.id, c.voice) - FIT.early - FIT.lead) : min);
  // words at the phone's right (cutCore `BESIDE`), their left edge the ticket's: `down` (the ticket is at the phone's right: the words are down right of the phone, their
  // bottom at `WORDS_AT.bottom`) or `middle` (the right side is empty: in the middle of the picture's height). A sentence said `down` whose ticket goes while it is on says
  // when (`riseAt`): the words then go up to the middle (`besideAt`). They follow nothing
  const down = () => ({beside: {x: WORDS_AT.x, y: WORDS_AT.down, moveAt: null, follow: null, down: true, riseAt: null}});
  const middle = () => ({beside: {x: WORDS_AT.x, y: Math.round(WORDS_AT.mid), moveAt: null, follow: null}});

  // 1 · the room is empty as the title goes; once the words are written the Discrimination Survey is posted to the three people, one after the other
  B.board = B.titleOut + 0.15;
  const surveys = say('surveys', B.board + TR * 0.55);
  B.post = Math.max(surveys.written, B.board + TR);
  B.posts = PEOPLE.map((_, i) => B.post + i * STAGGER);
  shown(surveys, B.posts.at(-1) + POPS + 0.1);
  // 2 · Ben R's survey, opened in his phone, comes in over the three cards as the words change. Once they are written the cursor answers No to the first question, then Yes to
  // "Have you witnessed any discrimination?": the Discrimination Alert pops at the phone's right, level with that Yes (its arrow after it, the responder at its right); outlined
  const detect = say('detect', next(surveys), down());
  B.phone = detect.at;
  B.no = click(Math.max(detect.written, B.phone + XF), P.no('q1'));
  B.yes = click(B.no + 0.2, P.yes(TRIGGER));
  leave();
  B.alert = B.yes + 0.15;
  B.raised = B.alert + POPS + 0.2;
  shown(detect, B.raised);
  mark(B.raised, detect.until, [P.ticket], 6);
  // 3 · the cursor presses the ticket: it opens INSIDE the phone, over the survey (the ticket and its arrow go, the responder's face goes to the phone's island, the words go up
  // to the middle), on what it says to the responder. THE CURSOR SWIPES UP FROM THE SCREEN'S CENTER and the alert's page goes up to its Resolution Steps (a phone's screen
  // does not hold the brief and the four steps at once: by the stylesheet's numbers the third Yes would be cut at its bottom edge); then it answers Yes to the first three
  const responders = say('responders', next(detect), down());
  B.open = click(responders.written, P.ticket);
  responders.beside.riseAt = B.open + XF * 0.6;
  B.scroll = swipe(B.open + XF + 0.2, M, P.alertScreen);
  B.steps = [];
  STEP_YES.forEach((i, n) => B.steps.push(click(n ? B.steps[n - 1] + 0.2 : B.scroll + M, P.step(i)))); // (the first: once the swipe is done)
  leave();
  acted(responders, B.steps.at(-1) + 0.5);
  // 4 · Ben R's next survey comes in over the alert, in the same phone (his face back on its island): it starts with an HR training. Once the words are written the cursor
  // presses the training: the lesson opens in the phone, on its text; the cursor swipes up from the screen's center: the quiz; it ticks the two right statements (Submit &
  // Close turns blue), then presses it: the lesson closes and the survey's training is done
  const training = say('training', next(responders), middle());
  B.survey2 = training.at;
  B.tile = click(Math.max(training.written, B.survey2 + XF), P.tile);
  B.lesson = B.tile + 0.12;
  B.toQuiz = swipe(B.lesson + XF + 0.25, M, P.screen);
  B.ticks = [];
  QUIZ.right.forEach((i, n) => B.ticks.push(click(n ? B.ticks[n - 1] + 0.2 : B.toQuiz + M, P.tick(i)))); // (the first: once the swipe is done)
  B.submit = click(B.ticks.at(-1) + 0.3, P.submit);
  leave();
  B.closed = B.submit + PRESS;
  acted(training, B.closed + XF + 0.3);
  // 5 · the web report comes in over the phone, edge to edge (the band's color with it): every person, shut. The cursor opens Ben R as the narrator gets to the second part of
  // his line ("... to defend against frivolous claims"): his surveys and his trainings unfold; the scene takes his line's own seconds
  const records = say('records', next(training));
  B.web = records.at;
  const rOwn = paceOf(records, 2.6), second = partsOf(records.voice ?? records.lines.join(', '))[1] ?? 0.45;
  B.person = click(Math.max(records.written, B.web + XF, records.written + second * rOwn - GO), P.person, {x: 0.05, y: 0.5}); // (the toggle, at the left of his name)
  leave();
  acted(records, Math.max(records.written + rOwn, B.person + OPENED));
  // 6 · what the records hold, part by part, each beat as its part of the narrator's line starts (`clauseStarts`), the last ending with the line:
  //   every survey taken         the names of his surveys, outlined (until the cursor opens one of them)
  //   every answer given         the cursor opens the survey of 09/23: its answers unfold; their Response column, outlined
  //   every training completed   the names of his trainings, outlined
  const every = say('every', next(records));
  const eOwn = paceOf(every, 3.6);
  [B.taken, B.given, B.completed] = clauseStarts(every.voice ?? every.lines.join(', ')).map(f => every.written + f * eOwn);
  B.survey = click(Math.max(every.written + 0.3, B.given - GO), P.survey, {x: 0.3, y: 0.5}); // (its name)
  leave();
  B.answers = B.survey + M * 0.9; // (its answers are nearly open)
  B.completed = Math.max(B.completed, B.answers + 0.5);
  acted(every, Math.max(every.written + eOwn, B.completed + 0.8));
  mark(B.taken, B.survey - 0.1, [P.surveys], 5);
  mark(B.answers, every.until, [P.answers], 5);
  mark(B.completed, every.until, [P.trainings], 5);
  // 7 · THE CLOSING TITLE: the picture goes with the words before it, and the title is typed in the middle as the opening one is (`closing`); the film ends on it (`stays`)
  B.artOut = st.until(every);
  const conclusion = st.say('conclusion', '', CLOSING_WORDS, next(every) + 0.25);
  conclusion.closing = true;
  conclusion.stays = true;
  read(conclusion);
  B.end = last(conclusion);
  B.total = B.end - 0.15; // (the film's last frame is before these words would have gone)

  const told = st.finish();
  // the layers, in the order they play: the one a new sentence goes to comes in over the one before in `XF` s, the one before goes as it comes
  const LAYERS = [{t: -Infinity, id: 'cards'}, {t: B.phone, id: 'phone'}, {t: B.web, id: 'web'}];
  const opAt = (t, n) => { // how much the `n`th of `LAYERS` is seen at `t`
    let i = 0;
    while (i + 1 < LAYERS.length && t >= LAYERS[i + 1].t) i++;
    const p = i ? prog(t, LAYERS[i].t, XF) : 1;
    return n === i ? p : n === i - 1 ? 1 - p : 0;
  };
  told.artAt = t => ({op: prog(t, B.board, TR) * (1 - prog(t, B.artOut, TR)), x: 0, y: 0});
  // the band's color: none while the big phone is there (it reaches down where the band is, its words are at its right) nor under the closing title
  { const shade = told.shadeAt; told.shadeAt = t => shade(t) * (1 - opAt(t, 1)) * (1 - prog(t, B.artOut, TR)); }
  // where the words beside the phone stand at `t` (CutParts `BesideBand`): a sentence said `down` has its BOTTOM at `WORDS_AT.bottom` (the block is put by its own measured
  // height), and goes up to the middle from `riseAt`, once the right side is empty; the others (and a title added after one) stand where they were said
  told.besideAt = (c, t) => (c.beside?.down ? {bottom: WORDS_AT.bottom, y: WORDS_AT.mid, p: c.beside.riseAt == null ? 0 : prog(t, c.beside.riseAt, M)} : null);
  const cursorAt = handDone();

  // ---- what the picture shows at `t` ----
  const during = (t, at, d = PRESS) => t >= at && t < at + d;
  const since = (t, at) => Math.max(0, told.since(t, at));
  const after = (t, at) => clamp((popped(t, at) - 0.4) / 0.6); // (an arrow comes after the card it goes to)
  const drawn = (t, at) => clamp((t - at - 0.12) / 0.5);       // (... or is drawn out of the answer, like a trim path: the mobile film's)
  // the lesson opened in the phone, over the survey, as the real software pages a Media mission (SectionParts `LessonMission`): `page` 1 is its text's screen, 2 its quiz's
  // (0, the page of lessons, is not shown: the survey is claimed and its training opens on the lesson). It goes as Submit & Close has been pressed
  function lessonAt(t) {
    if (t < B.lesson || t >= B.closed + XF) return null;
    const ticked = i => QUIZ.right.includes(i) && t >= B.ticks[QUIZ.right.indexOf(i)];
    return {op: prog(t, B.lesson, XF) * (1 - prog(t, B.closed, XF)), category: LESSON.category, title: LESSON.title, location: LESSON.location, date: LESSON.date, description: LESSON.description,
      state: 'claimed', claiming: false, page: 1 + prog(t, B.toQuiz, M), rows: LESSON.rows, estimated: LESSON.estimated, pill: clock(since(t, B.lesson)), exec: clock(since(t, B.lesson)),
      lessons: [
        {id: 'notice', kind: 'audio', title: LESSON.rows[0].label, text: LESSON.notice, length: LESSON.length, played: 0, playing: false, pressed: false},
        {id: 'quiz', kind: 'quiz', title: LESSON.rows[1].label, question: QUIZ.question, hint: QUIZ.hint, options: QUIZ.options.map((text, i) => ({text, on: ticked(i)})), ready: t >= B.ticks.at(-1),
          pressed: during(t, B.submit), submit: 'Submit & Close'},
      ]};
  }
  function stateAt(t) {
    // 1 · the three surveys' cards, each from its pop: open, only its Timer, running; its person pops with it
    const cards = {op: opAt(t, 0), list: PEOPLE.flatMap((p, i) => (t >= B.posts[i] ? [{...p, i, pop: popped(t, B.posts[i]), mission: {...SURVEY, who: null, exec: null, pill: clock(since(t, B.posts[i])), tone: 'green'}}] : []))};
    // 2 to 4 · the phone. What is opened in it, each from when it comes (the next one in over the one before, which stays under it until it has come): Ben R's survey (its
    // answers, the trigger), the alert (how many of its steps are answered; its timer goes on from the ticket's), his next survey (its training done or not); the lesson
    // over it. Whose phone it is: Ben R's face on its island (`owner`), which goes as the alert is opened and is back with his next survey; the responder's (`responder`):
    // at the ticket's right from the ticket's pop, on its way to the island as the ticket is opened (`goes`), gone with the alert. The ticket: its card (`pop`, `op`: it goes
    // as it is opened), its arrow (`arrow`: how much it is seen; `drawn`: how far it is drawn, for a film that draws it out of the answer). The card stays in the picture,
    // unseen, until the cursor has got to the alert's first step: the cursor sets off from it, and a place that is no longer drawn cannot be measured
    const opened = prog(t, B.open, XF), back = prog(t, B.survey2, XF), goes = prog(t, B.open, M), panels = [];
    if (t < B.open + XF) panels.push({id: 'survey', kind: 'survey', op: 1, who: BEN.name, answers: {q1: t >= B.no ? 'no' : null, [TRIGGER]: t >= B.yes ? 'yes' : null}, trigger: TRIGGER, timer: clock(SURVEY_RUN + since(t, B.phone))});
    if (t >= B.open && t < B.survey2 + XF) panels.push({id: 'alert', kind: 'alert', op: opened, steps: B.steps.filter(at => t >= at).length, timer: clock(since(t, B.alert)),
      scroll: {from: 'top', to: 'checklist', p: prog(t, B.scroll, M)}}); // (its page: from its top to its Resolution Steps, with the cursor's swipe)
    if (t >= B.survey2) panels.push({id: 'training', kind: 'training', op: back, who: BEN.name, done: t >= B.closed + XF * 0.5, timer: clock(TRAINING_RUN + since(t, B.survey2))});
    const phone = {op: opAt(t, 1), panels, lesson: lessonAt(t),
      owner: {...BEN, op: clamp(1 - goes + back)},
      responder: t >= B.alert ? {...RESPONDER, pop: popped(t, B.alert), goes, op: 1 - back} : null,
      ticket: t >= B.alert && t < B.steps[0] ? {id: 'alert', pop: popped(t, B.alert), op: 1 - opened, arrow: after(t, B.alert), drawn: drawn(t, B.alert), mission: {...ALERT, who: null, exec: null, pill: clock(since(t, B.alert)), tone: 'green'}} : null};
    // 5, 6 · the report: how far Ben R's row is open, and his survey of 09/23
    const web = {op: opAt(t, 2), open: [prog(t, B.person, M), prog(t, B.survey, M)]};
    return {cards, phone, web};
  }

  return {
    words, layout, fps: CUT_FPS, B, captions, scenes: [], marks: st.marks, hand, title: st.title, ui: st.ui, seconds: told.realAt(B.total), frames: Math.ceil(told.realAt(B.total) * CUT_FPS),
    ...told, cursorAt, stateAt,
  };
}

// The cut made from these words (the same object for the same words: a few are kept)
export const makeRiskCut = cutMaker(build);
