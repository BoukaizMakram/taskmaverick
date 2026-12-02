// Dynamic Testing, the Remotion cut (the user, 2026-11-17: "do the first 3 videos in training same way look and feel as operations with a narator variation"; written, NOT played or rendered).
// It is the look `remotion` of lib/storyboardVariations.mjs on the board dynamic-testing-v2: on the All videos page that board then plays THIS film in Remotion's Player
// (components/StoryboardRemotionCut.jsx), and the Remotion project D:\Documents\Saas\videos renders it to an MP4 (composition DT-Cut, and DT-Cut-Narrator for the narrator's variation). The art is
// components/remotion/TestingCut.jsx: the product's own pieces (components/sections/trainingParts.jsx: the test's panel and its questions; the mission cards), set by THIS file as a function of
// the time, so a frame is the same in the Player and in a render.
//
// TOLD AS THE OPERATIONS FILMS ARE (lib/remotion/maintenanceCut.mjs is the model; the style they share is lib/remotion/sectionCore.mjs, their pieces components/remotion/SectionParts.jsx):
// NO TABLET, ONE test for the whole story, the test's panel STAYS OPEN while what an answer raises pops at its right with a purple arrow out of that answer, the camera pans to what comes next. The
// words slide, never more than two lines on top of each other (a label of two or three words, a sentence of two short lines: `SAYS`, not the narration's, which the board's slides still say,
// lib/sections/dynamic-testing.mjs); the action starts as the last word is written, the words go `GONE` s after it has ended; what is only shown is outlined in yellow, what is done is done by the
// cursor (words first, comes out of the left of the words, clicks, leaves); one speed (`M`).
//   1 wrong    · the Food Safety Test (Anna F) opens in her phone, at the left; its page scrolls up to question 1 (its own card goes up with it); the cursor answers question 1
//                "True" (wrong): the test STAYS OPEN; the lesson that goes with that answer pops at the phone's right, LEVEL WITH THE ANSWER, a straight purple arrow out of the
//                answer to it (the answer that raises it is at the right: its two options are False, True), outlined
//   2 again    · the cursor picks 120°F on question 2 (wrong): a second lesson pops under the first, its own arrow, outlined (the same tree: nothing is a new screen)
//   3 right    · the cursor answers question 3 "True" (right): its arrow goes to a plain "No Training Needed", nothing is triggered, outlined
//   4 levels   · the camera pans to the right (everything goes to the left, fading): three people, their test scores and the lessons each gets (5, 1, 3), one person after the other; each
//                count outlined in turn
//   5 conclusion · the closing words, read over the people
// ONE thread: the Food Safety Test. Pure: no React, no Remotion. (Where each answer stands in the panel is MEASURED by the picture, components/remotion/TestingCut.jsx, so each card
// is level with the answer that raised it and its arrow is straight; before the first measure they are put about there: `LEVEL`, `placesOf`.)
// THE PHONE, AS IN REACTIVE TRAINING'S AND AUTOMATED COACHING'S FILMS (the user, 2026-11-20: "dynamic testing fix the mobile there too"; written, NOT looked at or played):
//   - the test is INSIDE THE PRODUCT'S PHONE (components/remotion/SectionParts.jsx `Device` round a PhoneShell, the test's panel its `overlay`: the same phone, a bit wider than the
//     preview's, its metal edge, no glass), Anna F's, as tall as the picture allows (sectionCore `BIG_PHONE`), at the left FROM THE START: it was a bare panel in the picture's middle
//     that glided to the left at the first answer
//   - THE WORDS ARE AT ITS RIGHT while the phone is there (scenes 1 to 3: `beside`), not in a band under it, DOWN RIGHT of the phone since 2026-11-20 (see `TREE`); the band comes
//     back with the camera's pan, for the people and the closing words (no phone there: the people stand over the band as before)
//   - the lessons' cards are 1.3 times the board's, each level with the answer that raised it (the test scrolled up for that: see `TREE`), the arrows straight out of the phone's edge
// The sentences, the labels and the narrator's lines did not change (no voice to make).
import {CUT_FPS, CUT_H, CUT_W, M, clamp, clock, cursorPlan, cutMaker, prog, story, voiceOf} from './cutCore.mjs';
import {BIG_PHONE, CARD, IN_PHONE, MID, TR, popped, step, tellers, tg} from './sectionCore.mjs';

export {CUT_FPS, CUT_H, CUT_W};
export const TESTING_CUT_ID = 'DT-Cut'; // (its id in the Remotion project, and where its retyped words are kept: edits.cuts['DT-Cut'])
// WRITTEN IN THE HAND OF AUTOMATED COACHING'S WORDS, AND SIMPLE (the user, 2026-11-20, once Reactive Training had been rewritten that way: "do the same for all three next
// videos"; checked as data in node, NOT looked at or played): the title says what should be, is there from the first frame and is underlined in yellow word by word with the
// voice; the narrator reads the title as written, then one plain sentence a scene, third person, what the software can do, about ten everyday words (never "you", no
// question, no full stop but the closing title's); a label names the benefit; the film ends on a closing title of two lines, typed in the middle, never fading.
export const TITLE_WORDS = {lines: ['Teams Should Only Be Trained', 'On What They Do Not Know'], mark: {all: true, kind: 'underline'}};

// ---- the words: {id: [label, lines]} (retyped: edits.cuts['DT-Cut'], lib/remotion/cutWords.mjs). The label two or three words, the sentence two short lines, never more ----
const SAYS = {
  wrong: ['Wrong answers', ['A Wrong Answer Triggers', 'The Matching Lesson']],
  again: ['Every mistake', ['Each Mistake Gets', 'Its Own Lesson']],
  right: ['Right answers', ['A Right Answer', 'Triggers Nothing']],
  levels: ['Personalized training', ['Training Fits Each', 'Competency Level']],
};
// the closing title, typed like the opening one; its id is the old closing sentence's, `conclusion` (retyped under it, its narrator's line under 'conclusion:voice')
export const CLOSING_WORDS = ['Taskmaverick Fills Knowledge Gaps', 'Without Wasting Time'];
// What the NARRATOR says, line by line (the layout `NARRATOR`, the look `remotion-narrator`; the user, 2026-11-16: "for all videos add a narrator style voice over variation ... the same video just
// with a narrator behind it instead of reading what's on screen"): the screen shows the same words, the voice talks to the viewer about what is shown, in the second person. A sentence stays as
// long as the narrator talks (the voice sets the pace). Change a line here, or retype it on the Titles panel ('<id>:voice'), then make the voice again
// (`npm run gen:voice -- --layout narrator`). Written, NOT played.
// (IN THE HAND OF AUTOMATED COACHING'S, SIMPLE: he reads the title as written, then one plain sentence a scene: the user, 2026-11-20)
export const NARRATION = {
  title: "Teams Should Only Be Trained On What They Do Not Know",
  wrong: "A wrong test answer can automatically trigger a micro-lesson",
  again: "Each wrong answer can trigger its own micro-lesson",
  right: "A right answer triggers no training at all",
  levels: "Each person is only assigned the lessons they need",
  conclusion: "Taskmaverick fills knowledge gaps, without wasting time.",
};

// ---- where things stand (stage px; lib/remotion/sectionCore.mjs) ----
// THE PHONE the test is in: the product's own, at the films' one size (sectionCore `BIG_PHONE`: as tall as the picture allows), and the test's panel inside its screen, under its
// status bar (`IN_PHONE`: as wide as the screen, as tall as what is left: about 684 px of its own, so its three questions are all in view, before and after its scroll)
export const PHONE = BIG_PHONE, INSIDE = IN_PHONE;
// The lessons its answers raise: a mission's card 1.3 times the board's (Reactive Training's), `gap` at the right of the phone.
// AS REACTIVE TRAINING'S FILM IS NOW (the user, 2026-11-20: "same thing for dynamic testing, where the title is in the bottom right corner, missions go up scrolling same as the
// previous video"; checked as data in node, NOT looked at or played):
//   - THE WORDS ARE DOWN RIGHT OF THE PHONE while it is there (scenes 1 to 3): their bottom `WORDS_BOTTOM` (about level with the phone's, y 869), in a room `WORDS_ROOM` px tall (a
//     label and a sentence of two lines; the block is put by its own measured height, `besideAt`). They were over the cards, at the top
//   - THE TEST SCROLLS UP AND EVERY ARROW IS STRAIGHT (the user, the same day, of a picture of the three arrows going up to their cards with bends, their upright parts on one
//     line: "this is so hard to understand, scroll up to be a straight arrow, mission can go up like in previous video"; checked as data in node, NOT looked at or played): once the
//     first sentence is written the test's page goes up until question 1 is at the top of its window (`SCROLL`); its own card (kind, timers, name, who) goes up WITH the page and
//     out under the "Mission Details" bar, as the audit's does in Reactive Training's film (SectionParts `PanelScroll`). The three questions then stand high enough for each lesson
//     to be LEVEL WITH THE ANSWER THAT RAISED IT and still over the words: the arrows are straight lines, none crosses another. Where the answers are is MEASURED by the picture
//     (`placesOf(q)`; `LEVEL`: about where they are after the scroll, before the first measure). A card is never over the phone's top nor on the one before; "No Training Needed"
//     is never in the words' room (`bottom`): only then would an arrow have a bend. (A first try the same day put the cards in the middle of the room, away from their answers,
//     with no scroll: that is the picture the user called hard to understand.)
const K = 1.3, CW = CARD.w * K, CH = CARD.h * K, GAP = 120, PAD = 12, BETWEEN = 26, NONE_H = 22;
const WORDS_BOTTOM = 866, WORDS_ROOM = 150, CLEAR = 20;
const X0 = Math.round(800 - (PHONE.w + GAP + CW) / 2);
export const TREE = {k: K, w: CW, h: CH, pad: PAD, gap: GAP, x0: X0, right: X0 + PHONE.w + PHONE.edge, cardX: Math.round(X0 + PHONE.w + GAP), between: BETWEEN, top: PHONE.y, bottom: WORDS_BOTTOM - WORDS_ROOM - CLEAR};
// the test's scroll: from its top to question 1 at the top of its window (the keys of SectionParts `PanelScroll`: 'top', a data-iq-target)
export const SCROLL = {from: 'top', to: 'cp-q1'};
// about where the three answers are once the test has scrolled (the middle of each, stage px; read off a picture of the film: 382, 630 and 823 before the scroll, which is about 149)
export const LEVEL = [233, 481, 674];
// where the two lessons' cards and "No Training Needed" stand, given where the three answers are (`q`: the middle of each, stage px; measured by the picture, `LEVEL` before that):
// each level with its answer -> {y: [the cards' tops], none: the label's middle}
export function placesOf(q = LEVEL) {
  const first = Math.max(TREE.top, q[0] - CH / 2), second = Math.max(first + CH + BETWEEN, q[1] - CH / 2), low = second + CH + NONE_H / 2 + 12;
  return {y: [first, second], none: Math.max(low, Math.min(TREE.bottom - NONE_H / 2, q[2]))};
}
// the words, at the right of the phone while it is there: their left edge the cards' own, their bottom at `bottom`; `down`: about their middle (before the picture measures them)
export const WORDS_AT = {x: TREE.cardX, bottom: WORDS_BOTTOM, down: WORDS_BOTTOM - 63};
export const PAN_X = 1000; // the camera's pan to the right: everything goes this far to the left
// The lessons each person gets (the section's own, components/sections/TestingStage.jsx): three people, their scores and the lessons, the product's mission cards one over the other
export const PEOPLE = [
  {id: 'anna', name: 'Anna F', src: '/avatars/02.png', score: 'Score 50%', lessons: ['Storing Raw Meat', 'Hot Holding Temperatures', 'Cross-Contamination', 'Cleaning Surfaces', 'Allergen Awareness']},
  {id: 'ben', name: 'Ben R', src: '/avatars/03.png', score: 'Score 90%', lessons: ['Cooling Leftovers']},
  {id: 'carla', name: 'Carla M', src: '/avatars/04.png', score: 'Score 70%', lessons: ['Storing Raw Meat', 'Hand Washing', 'Thawing Food Safely']},
];
export const FACE = 92, CHIP = 0.9;
const PCW = 334 * CHIP, PCH = 129 * CHIP, STEP = {x: 16, y: 14}, DECK_X = 190, PGAP = 40, COUNT_W = 130;
// where each person stands, in the tree's own space (the camera at rest): the group is centered at the middle of the room after the camera has gone
const PEOPLE_AT = (() => {
  const deckH = n => PCH + STEP.y * (n - 1), blocks = PEOPLE.map(p => Math.max(FACE + 60, deckH(p.lessons.length)));
  const total = blocks.reduce((a, b) => a + b, 0) + PGAP * (blocks.length - 1), width = DECK_X + STEP.x * 4 + PCW + 22 + COUNT_W, gx = Math.round(MID.x + PAN_X - width / 2);
  let y = MID.y - total / 2;
  return PEOPLE.map((p, i) => {
    const mid = y + blocks[i] / 2, n = p.lessons.length, top = mid - deckH(n) / 2;
    y += blocks[i] + PGAP;
    return {id: p.id, face: {x: gx, y: mid - (FACE + 60) / 2}, arrow: {from: [gx + FACE + 40, mid], to: [gx + DECK_X - 14, mid]},
      cards: p.lessons.map((title, j) => ({id: `${p.id}-lesson-${j + 1}`, title, x: gx + DECK_X + j * STEP.x, y: top + j * STEP.y})), count: {x: gx + DECK_X + (n - 1) * STEP.x + PCW + 22, y: mid, text: `${n} ${n === 1 ? 'Lesson' : 'Lessons'}`}};
  });
})();

// ---- what the cursor presses and what is outlined (each layer says its name: data-rc-layer) ----
const P = {
  answer1: tg('test', 'q1-true'), answer2: tg('test', 'q2-120-f'), answer3: tg('test', 'q3-true'),
  lesson1: tg('lessons', 'lesson-1'), lesson2: tg('lessons', 'lesson-2'), none: tg('lessons', 'no-training'),
  count: i => tg('people', `count-${PEOPLE[i].id}`),
  screen: '[data-rc-layer="test"] .rc-sp-inphone', // the test's screen in its phone (it does not move: its page does): what the cursor swipes, from its center
};
// the lessons the answers raise (Media missions: the section's own)
const LESSONS = [{id: 'lesson-1', title: 'Storing Raw Meat'}, {id: 'lesson-2', title: 'Hot Holding Temperatures'}];

// ---- the cut, made from its words ----
// words: {key: text}: a sentence's id, '<id>:kicker' or 'title' -> its lines ('\n'). -> the cut: its beats (`B`), its words (`captions`, `title`), its length (`seconds`, `frames`) and what
// follows the time: `stateAt` (every piece of the picture, where it is and what it shows), `marksAt`, `cursorAt`, `artAt`.
// `layout`: none, or `NARRATOR` (lib/remotion/cutCore.mjs): the same film with the narrator's voice
function build(words, {layout = null} = {}) {
  const st = story(words, {title: TITLE_WORDS, slide: true, ...voiceOf(TESTING_CUT_ID, layout, NARRATION)}), {B, captions, mark} = st;
  const {hand, click, swipe, leave, finish: handDone} = cursorPlan();
  const {say, next, last, shown, each, read} = tellers(st, SAYS);
  // the title is there from the first frame, its words underlined in yellow as the narrator reads it (Automated Coaching's title)
  st.title.still = true;
  B.mark = 0.9;
  // words at the phone's right (cutCore `BESIDE`): their left edge the cards', DOWN RIGHT of the phone, the cards over them (`besideAt` puts their bottom at `WORDS_AT.bottom`)
  const beside = () => ({beside: {x: WORDS_AT.x, y: WORDS_AT.down, moveAt: null, follow: null, down: true}});

  // 1 · the test opens in the phone, at the left, as the title goes (the words are at its right from the first sentence); the cursor answers question 1 (wrong): the test stays
  // open, the lesson pops at the phone's right, outlined
  B.board = B.titleOut + 0.15;
  const wrong = say('wrong', B.board + TR * 0.55, beside());
  // (the test's page goes up first, its own card with it, to question 1: the lessons can then stand level with their answers, over the words)
  // THE CURSOR SWIPES IT UP, FROM THE CENTER OF THE SCREEN (the user, 2026-11-20, a comment on Automated Coaching's film: "always swipe up from center on all of the videos even
  // reactive training etc.."; the page went up by itself), then goes on to the answer
  B.scroll = swipe(Math.max(wrong.written, B.board + TR), M, P.screen);
  B.a1 = click(B.scroll + M + 0.05, P.answer1);
  leave();
  B.pop1 = B.a1 + 0.3;
  shown(wrong, B.pop1 + M);
  mark(B.pop1 + M, wrong.until, [P.lesson1], 6);
  // 2 · question 2, answered wrong too: a second lesson pops under the first, its arrow out of the answer, outlined
  const again = say('again', next(wrong), beside());
  B.a2 = click(again.written, P.answer2);
  leave();
  B.pop2 = B.a2 + 0.3;
  shown(again, B.pop2 + M);
  mark(B.pop2 + M, again.until, [P.lesson2], 6);
  // 3 · question 3, answered right: the arrow goes to "No Training Needed", nothing is triggered, outlined
  const right = say('right', next(again), beside());
  B.a3 = click(right.written, P.answer3);
  leave();
  B.popNone = B.a3 + 0.3;
  shown(right, B.popNone + M);
  mark(B.popNone + M, right.until, [P.none], 8);
  // 4 · the camera pans to the right as the words come in (in the band from here: no phone any more): the phone and its lessons go to the left, fading; the three people come one
  // after the other; each count is outlined in turn
  const levels = say('levels', next(right));
  B.pan = levels.at;
  B.person = [0, 1, 2].map(i => Math.max(levels.written, B.pan + M) + 0.15 + i * 1.1);
  each(levels, B.person[2] + 0.9, [0, 1, 2].map(P.count), 6);
  // 5 · the closing words, over the people: read, then the words go, then the picture
  // (THE CLOSING TITLE: the picture goes with the words before it, and the title is typed in the middle as the opening one is, `closing`; the film ends on it, `stays`)
  B.artOut = st.until(levels);
  const conclusion = st.say('conclusion', '', CLOSING_WORDS, next(levels) + 0.25);
  conclusion.closing = true;
  conclusion.stays = true;
  read(conclusion);
  B.end = last(conclusion);
  B.total = B.end - 0.15; // (the film's last frame is before these words would have gone)

  const told = st.finish();
  told.artAt = t => ({op: prog(t, B.board, TR) * (1 - prog(t, B.artOut, TR)), x: 0, y: 0});
  // the band's shade: none while the phone is there (it reaches down where the band is, the words are at its right); it comes in with the camera's pan, once the phone has faded
  told.shadeAt = t => prog(t, B.pan + M * 0.45, M * 0.55) * (1 - prog(t, B.artOut, TR)); // (and none under the closing title)
  // where the words beside the phone stand (CutParts `BesideBand`): their BOTTOM at `WORDS_AT.bottom`, the block put by its own measured height; they follow nothing
  told.besideAt = c => (c.beside?.down ? {bottom: WORDS_AT.bottom} : null);
  const cursorAt = handDone();

  // ---- what the picture shows at `t` (every x here is where it is SEEN: the camera's pan taken off; a card's y is where it stands before the picture has measured the answers:
  // components/remotion/TestingCut.jsx puts it level with its answer, `placesOf`) ----
  const AT = placesOf();
  const after = (t, at) => clamp((popped(t, at) - 0.4) / 0.6); // an arrow comes after the card it goes to
  const lesson = (i, at, cam, op, t) => {
    const since = Math.max(0, told.since(t, at));
    return {id: LESSONS[i].id, name: `Lesson ${LESSONS[i].title}`, x: TREE.cardX - cam, y: AT.y[i], k: TREE.k, pop: popped(t, at), op,
      mission: {kind: 'Media', points: 5, title: LESSONS[i].title, who: 'Anna F', avatar: '/avatars/02.png', exec: null, pill: clock(since), tone: 'green', date: '09-23-26', time: '10:05 AM'}};
  };
  function stateAt(t) {
    const open = prog(t, B.board, TR), pan = step(t, B.pan), cam = PAN_X * pan, fade = 1 - clamp(pan * 1.6), art = 1 - prog(t, B.artOut, TR), here = open * fade * art, ran = Math.max(0, told.since(t, B.board));
    const answers = [t >= B.a1 ? 1 : null, t >= B.a2 ? 2 : null, t >= B.a3 ? 1 : null]; // (question 1 and 3 are True / False in the order False, True; question 2's 120°F is the third of four)
    // the test, in Anna F's phone: at the left from the start (still open while its answers raise the lessons), then off to the left with the camera; its timers run a second a second
    const test = {op: here, x: TREE.x0 - cam, y: PHONE.y, k: PHONE.k, expand: step(t, B.board), answers, timer: clock(90 + ran), exec: clock(72 + ran), scroll: {...SCROLL, p: prog(t, B.scroll, M)}};
    const lessons = [t >= B.pop1 ? lesson(0, B.pop1, cam, here, t) : null, t >= B.pop2 ? lesson(1, B.pop2, cam, here, t) : null].filter(Boolean);
    const none = t >= B.popNone ? {x: TREE.cardX - cam, y: AT.none, op: clamp((t - B.popNone) / 0.4) * here} : null;
    // the arrows: out of the phone's edge level with the answer `q` (the picture measures it), straight to the card's left edge (`to`: its y is the picture's too; `i`: which of `placesOf` it goes to)
    const links = [
      {id: 'link-1', q: 'q1-true', i: 0, to: [TREE.cardX - cam - PAD, AT.y[0] + TREE.h / 2], op: after(t, B.pop1) * here, pad: PAD},
      {id: 'link-2', q: 'q2-120-f', i: 1, to: [TREE.cardX - cam - PAD, AT.y[1] + TREE.h / 2], op: after(t, B.pop2) * here, pad: PAD},
      {id: 'link-3', q: 'q3-true', i: 2, to: [TREE.cardX - cam - PAD, AT.none], op: after(t, B.popNone) * here, pad: PAD},
    ].filter(l => l.op > 0.001);
    // the people: come in as the camera goes by, one after the other (the face and its score, the arrow, the lessons one over the other, the count)
    const pe = prog(t, B.pan + 0.1, M) * art, people = {op: pe, faces: [], arrows: [], cards: [], counts: []};
    PEOPLE_AT.forEach((a, i) => {
      const at = B.person[i], p = PEOPLE[i], face = popped(t, at);
      if (face > 0) people.faces.push({id: `face-${p.id}`, name: p.name, note: p.score, src: p.src, x: a.face.x - cam, y: a.face.y, size: FACE, pop: face});
      const arrow = after(t, at + 0.1);
      if (arrow > 0.001) people.arrows.push({id: `arrow-${p.id}`, from: [a.arrow.from[0] - cam, a.arrow.from[1]], to: [a.arrow.to[0] - cam, a.arrow.to[1]], op: arrow});
      a.cards.forEach((c, j) => {
        const born = at + 0.3 + j * 0.1, pop = popped(t, born);
        if (pop > 0) people.cards.push({id: c.id, name: `${p.name} lesson ${j + 1}`, x: c.x - cam, y: c.y, k: CHIP, pop, op: 1,
          mission: {kind: 'Media', points: 5, title: c.title, who: p.name, avatar: p.src, exec: null, pill: clock(Math.max(0, told.since(t, born))), tone: 'green', date: '09-23-26', time: '10:05 AM'}});
      });
      const count = clamp((t - (at + 0.35 + (a.cards.length - 1) * 0.1)) / 0.4);
      if (count > 0) people.counts.push({id: `count-${p.id}`, name: `Count ${p.name}`, x: a.count.x - cam, y: a.count.y, text: a.count.text, op: count});
    });
    return {op: open * art, test, lessons, none, links, people};
  }

  return {
    words, layout, fps: CUT_FPS, B, captions, scenes: [], marks: st.marks, hand, title: st.title, ui: st.ui, seconds: told.realAt(B.total), frames: Math.ceil(told.realAt(B.total) * CUT_FPS),
    ...told, cursorAt, stateAt,
  };
}

// The cut made from these words (the same object for the same words: a few are kept)
export const makeTestingCut = cutMaker(build);
