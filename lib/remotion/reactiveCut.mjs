// Reactive Training, the Remotion cut (the user, 2026-11-17: "do the first 3 videos in training same way look and feel as operations with a narrator variation"; written, NOT played or
// rendered). It is the look `remotion` of lib/storyboardVariations.mjs on the board reactive-training-v2: on the All videos page that board then plays THIS film in Remotion's Player
// (components/StoryboardRemotionCut.jsx), and the Remotion project D:\Documents\Saas\videos renders it to an MP4 (composition RT-Cut, and RT-Cut-Narrator for the narrator's variation). The art
// is components/remotion/ReactiveCut.jsx: the section's own pieces (components/sections/ReactiveStage.jsx: the audit, the survey, the lesson, the product's own screens), set by THIS file as a
// function of the time, so a frame is the same in the Player and in a render.
//
// TOLD AS THE OPERATIONS FILMS ARE (lib/remotion/maintenanceCut.mjs and auditingCut.mjs are the models; the style, the speeds, the layouts and the tellers are lib/remotion/sectionCore.mjs):
// NO TABLET, ONE thread, the panel kept OPEN while what it raises pops at its right with a purple arrow, and what a thing raises is not a new screen: it is in the same tree and the CAMERA goes
// to it. The words SLIDE, a label of two or three words and a sentence of two short lines (`SAYS`: not the narration's, which the board's slides still say, lib/sections/reactive-training.mjs);
// the action starts as the last word is written, the words go `GONE` s after it ends; what is only shown is outlined in yellow; what is done is done by the cursor, which leaves before the
// screen changes; one speed (`M`).
//   1 audit    · the Kitchen Safety Audit in its phone; the cursor swipes up from the screen's center (the audit's page goes up to the door hinges) and presses that Fail: the
//                lesson it triggers (Workplace Safety) is posted to TWO people (Ben R, Carla M), a card each, one at a time, one under the other at the phone's right, each
//                one's face at its card's right, a purple arrow out of that Fail to them (straight to the first), outlined as one
//   2 again    · the two cards fold into a pile (their faces in a row at its right); the cursor presses Fail on the extinguishers: its lesson (Fire Safety) is posted to TWO
//                people too (Leo T, Dan K), a card each, one at a time, under the pile, each one's face at its right, the arrow out of that Fail forking to the two, outlined
//                as one. (The layout 'narrator-alone': no pile; the first two fade out, the audit scrolls up to the extinguishers, and the two stand there, the first level
//                with that Fail)
//   3 notice   · the cursor presses Leo T's card: it opens INSIDE the phone, over the audit (Leo T's face goes to the phone's island: it is his phone now; the other card and
//                the pile go): Mission Details, Claim; the screen slides down to the written notice AND THE HAND GOES WITH IT, LANDING ON THAT TEXT, which is then outlined
//   4 quiz     · the cursor swipes up from the screen's center: the quiz's screen; it ticks the two right options and presses Submit & Close
//   5 survey   · the camera pans to the right (the phone goes off to the left, fading): the Weekly Check-In survey in Dan K's phone; the cursor ticks Stressful and presses Close;
//                the lesson it gives pops at the phone's right with an arrow from that answer, Dan K's face at its right, outlined
//   6 closing  · the picture goes with the survey's words, and the closing title is typed in the middle, as the opening one is; the film ends on it
// THE COMMENTS OF 2026-11-23 (one pin still open on Variation 3, two on Variation 4; the plan checked as data in node, written, NOT looked at or played) made it this, in EVERY
// layout (the film, 'narrator', 'narrator-alone') and in both pictures (the horizontal film and the vertical one, components/remotion/ReactiveCut.jsx `Tree`, `MobileTree`):
//   - "show two missions per answer" (Variation 4, as the first Fail's lessons pop), "show two missions here too" (at the second Fail): EVERY FAIL OF THE AUDIT RAISES TWO
//     LESSONS, each for one person, a card each, one at a time: the first Fail Ben R's and Carla M's (`TEAM`: it was three, with Leo T), the second Fail Leo T's and Dan K's
//     (`TEAM2`: it was Leo T's alone). The one that is opened in the phone is still Leo T's Fire Safety; Dan K's goes with the rest as it opens. This replaces "3 then maybe 1"
//     of 2026-11-20 below. The survey's answer still raises ONE lesson: nobody asked otherwise
//   - "LAND on the text" (Variation 3, in the notice's scene: the hand had pressed Claim and stayed where Claim was while the screen slid to the written notice): once it has
//     pressed Claim the hand goes to the written notice's text and lands on it (a `point` stop: its fingertip at the bottom right corner of the text's outline) as the screen
//     stops, the outline coming 0.1 s later; it stays there while the text is outlined and goes with the outline (`B.land`)
// The sentences, the labels, the narrator's lines and every id are as they were: no voice to make.
// THE USER'S COMMENTS ON THE FILM (four pins on the narrator's variation, 2026-11-20; `node scripts/storyboard.mjs vcomments --video reactive-training-v2`; written, checked as
// data in node, NOT looked at or played) made it this:
//   - "move written notice/quiz here before survey", "this written notice should be before in the last mission before the survey": the written notice and the quiz come BEFORE
//     the survey, and the lesson that is opened is the audit's LAST mission, the second Fail's. The survey is the last scene; its lesson is only posted
//   - "show three missions per answer and each one has three avatars, show a mission at a time, so 3 then maybe 1 and that 1 will go to the phone to show a written notice"
//     (asked how many faces a mission: "3 missions, 1 avatar each"): the first Fail posts its lesson to three people (`TEAM`), three cards popping one at a time; the second
//     Fail posts one, and that one is opened in the phone
//   - "put avatar on the right of the missions for this and before": a mission's person is a face AT THE RIGHT OF ITS CARD (it was on the card), on every card of the film
//   - (a comment on Automated Coaching's film, the same day) "always swipe up from center on all of the videos even reactive training etc..": the audit's page is scrolled by
//     the cursor's swipe from the screen's center, and the lesson goes from its notice to its quiz the same way (it pressed the notice's down arrow)
// WRITTEN AS AUTOMATED COACHING'S FILM IS (the user, 2026-11-20: "in terms of how automated coaching is written, how the title is written and how narrator narrates, please
// change reactive training to be exactly the same way, just like one person wrote them both"; checked as data in node, NOT looked at or played). Automated Coaching's words are
// the user's own, retyped on the page (content/storyboard/automated-coaching-v2.json, `cuts['AC-Cut'].words`); this film's are written in that hand:
//   - THE TITLE says what should be ("Teams Should Be Trained Efficiently / Without Disrupting Their Work" there; "Teams Should Be Trained Automatically / When Something
//     Goes Wrong" here), is there from the first frame, and every word of it is underlined in yellow as the narrator gets to it (`TITLE_WORDS.mark`, `title.still`)
//   - THE NARRATOR READS THE TITLE as it is written, then says one plain sentence a scene in the third person: what the software can do, with "can be", never "you", no
//     question, no "say ...", no full stop but the closing title's (`NARRATION`; they were casual lines to the viewer)
//   - A LABEL names the benefit in two or three words ("Automated Assignments", "Confirm Learning" there; `SAYS` here)
//   - THE FILM ENDS ON A CLOSING TITLE, three lines, "Taskmaverick <does this>, <by that>, <when>", typed in the middle and never fading (`CLOSING_WORDS`, `closing`, `stays`)
// THE PHONE, AS IN AUTOMATED COACHING'S FILM (the user, 2026-11-19: "change the phone same way in reactive training"; checked as data, NOT looked at or played). What that film's
// comments settled is done here too:
//   - the audit, the survey and the lesson are each INSIDE THE PRODUCT'S PHONE (components/remotion/SectionParts.jsx `Device`: the same phone, a bit wider than the preview's, its
//     metal edge, no glass), big at the left, as tall as the picture allows; they were bare panels over the band
//   - THE WORDS ARE AT THE RIGHT, not in a band under the phone (`beside`), DOWN RIGHT OF THE PHONE wherever a lesson's card is at its right, clear of the cards, and in the
//     MIDDLE of the picture's height once the right side is empty (the user, 2026-11-20: "put the titles down right of the phone in all phone scenes and make sure it doesn't
//     overlap with missions, unless the right side is empty then center it"; written, NOT looked at or played): down wherever a card is at the phone's right (their bottom
//     level with the phone's, the cards in the room over them): the audit's two scenes, the notice's until its card is opened (they then go up to the middle), the survey's;
//     in the middle for the quiz. They follow nothing (`WORDS_AT`, `besideAt`). They were over the cards and level with the lesson
//   - the lesson that is opened opens INSIDE the phone, over the audit, and is paged as the real software pages a Media mission (`LessonMission`): its page of lessons with
//     Claim, the cursor presses Claim, the screen slides down to "1/2" (the written notice, outlined), then a swipe up to "2/2 Quiz" (its question, its options, Submit &
//     Close). The two viewers that popped at the mission's right (2026-11-18) are gone.
// ONE thread, from the audit to the survey. Pure: no React, no Remotion.
import {CURSOR, CUT_FPS, CUT_H, CUT_W, M, clamp, clock as clockOf, cursorPlan, cutMaker, prog, story, voiceOf} from './cutCore.mjs';
import {BIG_PHONE, CARD, IN_PHONE, PANEL, POPS, TR, XF, popped, step, tellers} from './sectionCore.mjs';

export {CUT_FPS, CUT_H, CUT_W, PANEL};
// THE LAYOUT 'narrator-alone' (the look `remotion-narrator-alone`, Variation 4; the user, 2026-11-20, with a picture of scene 2, the three cards in a pile over the second
// Fail's card: "here give me another variation where u fade out the first three then scroll up to show just the mission on next answer"; checked as data in node, NOT looked at
// or played): the narrator's film, the same words, voice and length, where the first Fail's three cards do NOT fold into a pile. As the words change they FADE OUT (their faces
// and their arrows with them); then the cursor swipes up from the screen's center and the audit's page goes up until the extinguishers' Fail is level with the middle of the
// room at the phone's right (past the page's end if it takes that: `over`); the cursor presses that Fail and its ONE card pops there, alone, its arrow straight. From there the
// film is the same. Variation 3 (the pile) is untouched, with its comments.
// (SINCE 2026-11-23, "show two missions per answer", "show two missions here too", the user's two pins on this very variation: the first Fail's cards are TWO, and the second
// Fail's are TWO as well: once the first two have faded and the page has come up (as far as it did), the two pop there one at a time, one under the other, the first level
// with that Fail where the one card was, its arrow straight, the second new under it, its arrow branching down: `TREE.two`. Written, NOT looked at or played.)
export const ALONE_LAYOUT = 'narrator-alone';
export const REACTIVE_CUT_ID = 'RT-Cut'; // (its id in the Remotion project, and where its retyped words are kept: edits.cuts['RT-Cut'])
// (ALL the title's words are underlined in yellow, each as the narrator gets to it, as Automated Coaching's are)
export const TITLE_WORDS = {lines: ['Teams Should Be Trained Automatically', 'When Something Goes Wrong'], mark: {all: true, kind: 'underline'}};

// ---- where things stand (stage px, in the tree's own space: the camera has gone `cam` px to the right of it) ----
// THE PHONE: the product's own (sectionCore `DEVICE`), as tall as the picture allows (31 px over it and under it): seen `k` times its own px
// (the size is the films' one size for it: sectionCore `BIG_PHONE`, shared with Dynamic Testing's film since 2026-11-20; the same numbers as before)
export const PHONE = BIG_PHONE;
// a mission's panel (the section's, 360 px wide in its own px) INSIDE the phone's screen, under its status bar: as wide as the screen, as tall as what is left (`place` of the panels,
// components/sections/ReactiveStage.jsx: where it stands in the screen, how big, how tall in its own px): sectionCore `IN_PHONE`
export const INSIDE = IN_PHONE;
// the phone stands at x0 from the start (the words are at its right from the first sentence: it cannot come in at the picture's middle, where they are), a lesson's card `gap` at
// its right; after the camera's pan the survey's phone stands there, `pan` px further, the same way.
// THE WORDS DOWN RIGHT OF THE PHONE: their bottom `WORDS_BOTTOM` (about level with the phone's, y 869), in a room `WORDS_ROOM` px tall (a label of two lines and a sentence of two is
// 152 px: CutParts.css; the block is put by its measured height, `besideAt`)
// THE ROOM AT THE PHONE'S RIGHT goes from the phone's top (`top`) down to `clear` px over the words (`bottom`). What was settled about it on 2026-11-20, before the comments
// below: "push up the mission ... basically fill up spaces" (the cards stand in that room, never in the words'), then "scroll up more to show a straight line on the first
// mission arrow, and make sure it scrolls up from the begining" (the audit scrolls up to the door hinges in scene 1 and the first card is level with that Fail, its arrow straight).
// A MISSION'S PERSON IS AT THE RIGHT OF ITS CARD (the user, 2026-11-20: "put avatar on the right of the missions for this and before"): a face `face` px, `faceGap` from the
// card (its name under it); the phone, the card and the face are centered in the picture together (`x0`).
// THE FIRST FAIL'S LESSON GOES TO THREE PEOPLE (`TEAM`; the user: "show three missions per answer ... show a mission at a time, so 3 then maybe 1"): three smaller cards (`k3`),
// ONE UNDER THE OTHER (`list` px apart), the first level with its Fail as the picture measures it (its arrow straight, the two others' branching down from it), each one's face
// (`face3`) at its right. As the film goes on to the second Fail they FOLD INTO A PILE (each `pile` px down and to the right of the one before, the first on top), their faces
// in a row at its right (`row` px apart), which leaves the room under them to the second Fail's one card: that one is level with ITS Fail (`k`, the big one), and is the one
// that is opened. `first`: about where the first of the three stands, before the first measure. `one`: the survey's one card, in the middle of the room.
// TWO PER FAIL, SINCE 2026-11-23 (the user, two pins on Variation 4: "show two missions per answer", "show two missions here too"; written, NOT looked at or played). What the
// lines above say of three cards and then one is now TWO AND TWO, all four the smaller size (`k3`, 367 x 142), a face (`face3`) at the right of each:
//   - the first Fail's two (`TEAM`): one under the other (`list` apart), the first level with its Fail (a straight arrow, the second's branching down from it); `span2`: what
//     the two take. As the film goes on they fold into a pile of two, their two faces in a row at its right (the film, 'narrator'), or fade out ('narrator-alone')
//   - the second Fail's two (`TEAM2`): one under the other the same way. Under the pile (`under` px under it, over the words) there is no room to have one of them level with
//     that Fail and the other under it (the Fail is about 170 px over the words' room, a card and its gap take 156 more), so the two stand ROUND that Fail's level, as near as
//     the room allows, and its arrow FORKS to them (up to the first, down to the second). With no pile ('narrator-alone') the page comes up until that Fail is level with the
//     first of the two: a straight arrow, the second's branching down, as the first Fail's. `two`: their top: the first has its middle where the ONE card had its own (y 364),
//     so the page comes up exactly as far as it did when the user looked at that variation, and the second card is new under it (293 to 435, 449 to 591; the words from 716)
//   WHO: Ben R and Carla M get the door hinges' lesson (Workplace Safety: Ben R is the section's own person for it, components/sections/ReactiveStage.jsx `LESSONS`; Carla M
//   was already one of its three). Leo T and Dan K get the extinguishers' (Fire Safety: Leo T is the section's own person for it and the one whose lesson is opened, so he is
//   the FIRST of the two; Dan K is the film's fifth person, the survey's, so that the four cards have four different faces: nobody is on the picture twice)
const WORDS_BOTTOM = 866, WORDS_ROOM = 150;
export const TEAM = [{who: 'ben', name: 'Ben R'}, {who: 'carla', name: 'Carla M'}];   // the first Fail's two
export const TEAM2 = [{who: 'leo', name: 'Leo T'}, {who: 'dan', name: 'Dan K'}];       // the second Fail's two: the first is the one whose lesson is opened in the phone
export const TREE = (() => {
  const k = 1.3, w = CARD.w * k, h = CARD.h * k, gap = 120, pad = 12, clear = 20, between = 26, pan = 1100, face = 66, faceGap = 18;
  const x0 = Math.round(800 - (PHONE.w + gap + w + faceGap + face) / 2);
  const top = PHONE.y, bottom = WORDS_BOTTOM - WORDS_ROOM - clear, middle = n => Math.round(top + (bottom - top - (n * h + (n - 1) * between)) / 2);
  const k3 = 1.1, w3 = CARD.w * k3, h3 = CARD.h * k3, list = 14, pile = 10, face3 = 58, span2 = 2 * h3 + list;
  return {k, w, h, gap, pad, pan, x0, cardX: Math.round(x0 + PHONE.w + gap), between, top, bottom, one: middle(1), face, faceGap, k3, w3, h3, list, pile, face3, row: face3 + 18,
    span2, two: Math.round(middle(1) + (h - h3) / 2), under: 14, first: 152};
})();
// the words, at the right of the phone: their left edge the cards' own. `bottom`: where their bottom is when they are down right of the phone (a card at its right: scenes 1 to 3,
// and 4 until its card is opened); `mid`: their middle when the right side is empty (4 once the lesson is in the phone, 5 and the closing words); `down`: about their middle when
// they are down (before the picture measures them, and for a title added after such a sentence)
export const WORDS_AT = {x: TREE.cardX, bottom: WORDS_BOTTOM, mid: CUT_H / 2, down: WORDS_BOTTOM - 63};
// the lesson that is opened, a Media mission of two lessons: the written notice (read aloud: 00:20) and its quiz. It is THE SECOND FAIL'S ("Fire extinguishers are in place."),
// Fire Safety, for Leo T (the user, 2026-11-20: "this written notice should be before in the last mission before the survey"; it was the survey's, How To Inform Management).
// Its text and its quiz are written for this film (`notice`, `options`: the first two are right)
const LESSON = {category: 'Training', title: 'Fire Safety', row: 'Fire Extinguishers', location: 'Kitchen', date: '09-23-26 09:05 AM', description: 'Please read or listen carefully to the following in order to pass the quiz:',
  length: 20, quiz: 10, question: '1. How are fire extinguishers kept ready?', hint: '*select multiple options',
  notice: ['A fire extinguisher is kept at every marked station.', 'The path to it is always clear.', 'Its gauge stays in the green zone.', 'A missing or damaged extinguisher is reported right away.'],
  options: ['Every marked station has its extinguisher.', 'The path to an extinguisher is kept clear.', 'A missing extinguisher can wait until the next audit.']};
const mmss = n => `${String(Math.floor(n / 60)).padStart(2, '0')}:${String(Math.floor(n % 60)).padStart(2, '0')}`;
const QUIZ_RIGHT = [0, 1]; // the options that are right: the ones the cursor ticks
const GO = CURSOR.go + CURSOR.lead; // from where the cursor sets off to its click
const ONE_BY_ONE = 0.32;               // a Fail's two cards, one after the other (a card pops in 0.34 s: the next starts as it lands)

// ---- the words: {id: [label, lines]} (retyped: edits.cuts['RT-Cut'], lib/remotion/cutWords.mjs). The label two or three words, the sentence two short lines, never more ----
// (a label names the benefit, as Automated Coaching's do: "Automated Assignments", "Instant Translation", "Confirm Learning")
const SAYS = {
  audit: ['Audit lessons', ['A Failed Audit Item', 'Can Trigger A Lesson']],
  again: ['Every failure', ['Each Failure Can Trigger', 'A Different Lesson']],
  survey: ['Survey lessons', ['Survey Answers Can', 'Trigger Training']],
  notice: ['Written notice', ['A Text Lesson Serves', 'As A Written Notice']],
  quiz: ['Confirm understanding', ['A Quiz Can Confirm', 'Receipt And Understanding']],
};
// the closing title, typed like the opening one (Automated Coaching's: "Taskmaverick Ensures Learning / Without Burdening Teams / Or Disrupting Their Work"); its id is the old
// closing sentence's, `conclusion` (retyped under it, its narrator's line under 'conclusion:voice')
// (SHORT: the user, 2026-11-20, of three lines of it, "also conclusion is too long": two lines, eight words)
export const CLOSING_WORDS = ['Taskmaverick Trains People', 'The Moment They Need It'];
// What the NARRATOR says, line by line (the layout `NARRATOR`, the look `remotion-narrator`), IN THE HAND OF AUTOMATED COACHING'S (the user's own lines there: "Training materials
// can be converted to micro-lessons, and automatically assigned to each person based on a custom schedule", "Passing a Quiz can be required after any micro-lesson, in order
// to confirm learning"): he reads the title as it is written, then one plain sentence a scene, in the third person, saying what the software can do. A sentence stays as long
// as the narrator talks (lib/remotion/cutCore.mjs `story`). Change a line here, or retype it on the Titles panel ('<id>:voice'), then make the voice again
// (`npm run gen:voice -- --layout narrator --video reactive-training-v2`).
// SIMPLE, AS THAT FILM'S ARE (the user, 2026-11-20, of a first rewrite in that hand whose lines were twice as long, with "corrective", "the person responsible", "dually
// serves": "still sounds too complicated that the previous video, it needs to be simpler"): ONE idea a line, about ten everyday words, one clause (two at most), nothing a
// listener has to work out. Count the words against Automated Coaching's ("Each micro-lesson can be completed in mere seconds") before keeping a line.
export const NARRATION = {
  title: "Teams Should Be Trained Automatically When Something Goes Wrong",
  audit: "A failed audit item can automatically trigger a micro-lesson",
  again: "Each failure can trigger its own micro-lesson",
  survey: "A survey answer can also trigger a micro-lesson",
  notice: "A text lesson can also serve as a written notice",
  quiz: "Passing a Quiz can be required, in order to confirm understanding",
  conclusion: "Taskmaverick trains people, the moment they need it.",
};

// what the cursor presses and what is outlined: the one layer says its name (`data-rc-layer`, SectionParts `Layer`); the audit and the survey are each a `data-rc-rt` of it
const sub = (layer, name, key) => `[data-rc-layer="${layer}"] [data-rc-rt="${name}"] [data-iq-target="${key}"]`, tg = (layer, key) => `[data-rc-layer="${layer}"] [data-iq-target="${key}"]`;
const P = {
  hinges: sub('tree', 'audit', 'hinges-fail'), extinguishers: sub('tree', 'audit', 'extinguishers-fail'),
  stressful: sub('tree', 'survey', 'mood-stressful'), close: sub('tree', 'survey', 'close'),
  // the first Fail's two cards as one (the box round them, components/remotion/ReactiveCut.jsx), the second Fail's two as one (their box), the one of them the cursor
  // presses and that is opened (the first of `TEAM2`: Leo T's card), the survey's
  team: tg('tree', 'lessons-hinges'), pair: tg('tree', 'lessons-extinguishers'), fire: tg('tree', `lesson-extinguishers-${TEAM2[0].who}`), inform: tg('tree', 'lesson-inform'),
  // the lesson opened in the phone (SectionParts `LessonMission` names them): Claim, the notice's text, the quiz's options and its button
  claim: tg('tree', 'claim'), noticeText: tg('tree', 'lesson-notice-text'),
  right: QUIZ_RIGHT.map(i => tg('tree', `lesson-quiz-s${i}`)), submit: tg('tree', 'lesson-quiz-submit'),
  // what the cursor swipes, from its center: the audit's screen in its phone, and the opened lesson's screen (neither moves: what is in it does)
  auditScreen: '[data-rc-layer="tree"] [data-rc-rt="audit"] .rc-sp-inphone', screen: '[data-rc-layer="tree"] .rc-lsn-window',
};

// A scroll between places: [{t, key}] in order -> {from, to, p} at `t` (the window goes from the key before to the one a click named, in a move)
function scrollAt(list, t) {
  let i = 0;
  while (i + 1 < list.length && t >= list[i + 1].t) i++;
  const here = list[i], before = list[i - 1] ?? here;
  return {from: before.key, to: here.key, p: i ? prog(t, here.t, M) : 1, fromOver: !!before.over, toOver: !!here.over}; // (`over`: a place past the page's end, SectionParts `PanelScroll`)
}

// ---- the cut, made from its words ----
// words: {key: text}: a sentence's id, '<id>:kicker' or 'title' -> its lines ('\n'). -> the cut: its beats (`B`), its words (`captions`, `title`), its length (`seconds`, `frames`) and what
// follows the time: `stateAt` (every piece of the picture), `marksAt`, `cursorAt`, `artAt`. `layout`: none, or `NARRATOR` (lib/remotion/cutCore.mjs): the same film with the narrator's voice
function build(words, {layout = null} = {}) {
  const st = story(words, {title: TITLE_WORDS, slide: true, ...voiceOf(REACTIVE_CUT_ID, layout, NARRATION)}), {B, captions, mark} = st;
  const {hand, click, point, swipe, leave, finish: handDone} = cursorPlan();
  const {say, next, last, acted, shown, read} = tellers(st, SAYS);
  const T = TREE, alone = layout === ALONE_LAYOUT; // (`alone`: the three cards fade out and the page scrolls up to the next answer: `ALONE_LAYOUT`)
  // the title is there from the first frame, its words underlined in yellow as the narrator reads it (Automated Coaching's title: the user, 2026-11-19, "start with this no
  // fade in, and highlight with yellow")
  st.title.still = true;
  B.mark = 0.9;
  // words at the phone's right (cutCore `BESIDE`), their left edge the cards': `down` (a lesson's card is at the phone's right: the words are down right of the phone, their
  // bottom at `WORDS_AT.bottom`, the cards over them) or `middle` (the right side is empty: in the middle of the picture's height). A sentence said `down` whose card goes while
  // it is on says when (`riseAt`): the words then go up to the middle (`besideAt`)
  const down = () => ({beside: {x: WORDS_AT.x, y: WORDS_AT.down, moveAt: null, follow: null, down: true, riseAt: null}});
  const middle = () => ({beside: {x: WORDS_AT.x, y: Math.round(WORDS_AT.mid), moveAt: null, follow: null}});

  // 1 · the audit is in its phone as the title goes. Once the first sentence is written THE CURSOR SWIPES UP FROM THE CENTER OF THE SCREEN (the user, 2026-11-20: "always swipe
  // up from center on all of the videos even reactive training"; the page went up by itself) and the audit's page goes up with it to the door hinges (`AUDIT_SCROLL`), its own
  // card and question 1 gone up with the page; then the cursor presses Fail on the door hinges. THE LESSON IS POSTED TO TWO PEOPLE, a card each, ONE AT A TIME (`TEAM`: the
  // user, 2026-11-23, "show two missions per answer"; they were three), one under the other at the phone's right, the first level with that Fail (its arrow a straight line:
  // the picture puts it there), each one's face at its card's right; once the two are there they are outlined as one
  B.board = B.titleOut + 0.15;
  const audit = say('audit', B.board + TR * 0.55, down());
  B.scroll = swipe(Math.max(audit.written, B.board + TR), M, P.auditScreen);
  B.fail1 = click(B.scroll + M + 0.05, P.hinges);
  leave();
  B.pops1 = TEAM.map((_, i) => B.fail1 + 0.35 + i * ONE_BY_ONE);
  B.pop1 = B.pops1[0];
  B.team = B.pops1.at(-1) + POPS + 0.1;
  shown(audit, B.team);
  mark(B.team, audit.until, [P.team], 8);
  // 2 · the two cards fold into a pile as the words change (room for the next two under them); the cursor presses Fail on the extinguishers: ITS LESSON IS POSTED TO TWO
  // PEOPLE TOO, a card each, one at a time (`TEAM2`: the user, 2026-11-23, "show two missions here too"; it was one, Leo T's), the arrow out of that Fail going to the two,
  // each one's person at its right; once the two are there they are outlined as one. The first of them, Leo T's, is the one that is opened
  // (the same seconds as the one card had: the second pops 0.32 s after the first, and the outline comes 0.76 s after the first pop, as it did)
  const again = say('again', next(audit), down());
  B.fold = again.at;
  if (alone) {
    // (the layout 'narrator-alone': the first two have faded out by the time the words are written; the cursor swipes the audit up to the extinguishers, then presses that Fail)
    B.scroll2 = swipe(Math.max(again.written, B.fold + XF), M, P.auditScreen);
    B.fail2 = click(B.scroll2 + M + 0.05, P.extinguishers);
  } else B.fail2 = click(Math.max(again.written, B.fold + M - GO), P.extinguishers);
  leave();
  B.pops2 = TEAM2.map((_, i) => B.fail2 + 0.35 + i * ONE_BY_ONE);
  B.pop2 = B.pops2[0];
  B.team2 = B.pops2.at(-1) + POPS + 0.1;
  shown(again, B.team2);
  mark(B.team2, again.until, [P.pair], 8);
  // 3 · THE WRITTEN NOTICE COMES HERE, BEFORE THE SURVEY, IN THE AUDIT'S LAST MISSION (the user, 2026-11-20: "move written notice/quiz here before survey", "this written notice
  // should be before in the last mission before the survey"): the cursor presses the second Fail's FIRST card, Leo T's: it opens INSIDE the phone, over the audit (the two
  // cards, their arrows and the pile go; Leo T's face goes to the phone's island): Mission Details, its two lessons, Claim. The cursor presses Claim: the screen slides down to
  // "1/2 Fire Extinguishers"; its text is the written notice: outlined
  // (its words are down right of the phone while the cards are still at its right, and go up to the middle as they go: the right side is empty from there)
  const notice = say('notice', next(again), down());
  B.openLesson = click(notice.written, P.fire);
  notice.beside.riseAt = B.openLesson + XF * 0.6;
  B.claim = click(B.openLesson + XF + 0.35, P.claim);
  B.toNotice = B.claim + 0.12;
  // THE HAND LANDS ON THE TEXT (the user, 2026-11-23, a pin on Variation 3 in this scene: "LAND on the text"; written, NOT looked at or played). It pressed Claim, stayed where
  // Claim had been while the screen slid away under it, and faded there. Now it sets off as the screen starts to slide and goes WITH it to the written notice's text: it is
  // there as the screen stops (one move of the cursor is as long as the slide, and the two are on the same curve, so on the picture it goes in a straight line from where
  // Claim was to where the text ends up), its fingertip at the bottom right corner of the text's outline (a `point`, the outline's own room, 8), 0.1 s before the outline
  // comes. It STAYS there while the text is outlined and goes as the outline does (`landed.until`, set below: a point otherwise leaves 0.45 s after it arrives). The swipe to
  // the quiz is as it was: the hand comes for it once the quiz's words are said.
  // (not cut to the lesson's window: the text is whole in it once the screen has stopped, and the outline is not cut either; cut, the spot would jump as the text comes into
  // the window during the slide)
  B.land = point(B.toNotice, P.noticeText, 8);
  const landed = hand.at(-1);
  leave();
  B.noticeMark = B.toNotice + M + 0.1;
  acted(notice, B.noticeMark + 0.6);
  mark(B.noticeMark, notice.until, [P.noticeText], 8);
  landed.until = Math.max(landed.t, notice.until - CURSOR.hold); // (the run then starts to fade `CURSOR.hold` s later: as the outline and the words start to go)
  // 4 · the cursor swipes up from the screen's center (it pressed the notice's down arrow): "2/2 Quiz"; it ticks the two right options (Submit & Close turns blue), then presses it
  const quiz = say('quiz', next(notice), middle());
  B.toQuiz = swipe(quiz.written, M, P.screen);
  B.ticks = [];
  P.right.forEach((sel, i) => B.ticks.push(click(i ? B.ticks[i - 1] + 0.25 : B.toQuiz + M, sel))); // (the first: once the swipe is done)
  B.submit = click(B.ticks.at(-1) + 0.35, P.submit);
  leave();
  B.done = B.submit + 0.4;
  acted(quiz, B.done + 0.5);
  // 5 · THE SURVEY IS LAST: the camera pans to the right (the phone, with the lesson done in it, goes off to the left, fading); the survey's answer ticked, the survey closed;
  // its lesson pops at its right, its arrow out of that answer, its person at its right, outlined. It is only posted
  const survey = say('survey', next(quiz), down());
  B.pan = survey.at;
  B.tick = click(Math.max(survey.written, B.pan + M), P.stressful);
  B.close = click(B.tick + 0.7, P.close);
  leave();
  B.pop3 = B.close + 0.45;
  shown(survey, B.pop3 + M);
  mark(B.pop3 + M, survey.until, [P.inform], 6);
  // 6 · the picture goes with the survey's words, and THE CLOSING TITLE is typed in the middle, as the opening one is (Automated Coaching's way: a sentence of the cut like the
  // others, drawn as a title, `closing`; it does not fade out, the film ends on it: `stays`)
  B.artOut = st.until(survey);
  const conclusion = st.say('conclusion', '', CLOSING_WORDS, next(survey) + 0.25);
  conclusion.closing = true;
  conclusion.stays = true;
  read(conclusion);
  B.end = last(conclusion);
  B.total = B.end - 0.15; // (the film's last frame is before these words would have gone)

  const told = st.finish();
  told.artAt = t => ({op: prog(t, B.board, TR) * (1 - prog(t, B.artOut, TR)), x: 0, y: 0});
  told.shadeAt = () => 0; // (no band of words in this film: the phone reaches down where it would be, the words are at its right)
  // where the words beside the phone stand at `t` (CutParts `BesideBand`): a sentence said `down` has its BOTTOM at `WORDS_AT.bottom` (the block is put by its own measured
  // height), and goes up to the middle from `riseAt`, once the right side is empty; the others (and a title added after one) stand where they were said. They follow nothing
  told.besideAt = (c, t) => (c.beside?.down ? {bottom: WORDS_AT.bottom, y: WORDS_AT.mid, p: c.beside.riseAt == null ? 0 : prog(t, c.beside.riseAt, M)} : null);
  const cursorAt = handDone();

  // ---- what the picture shows at `t` ----
  // ('narrator-alone': then on, until the extinguishers' Fail is level with the middle of the FIRST of its two cards, `T.two`; past the page's end if it takes that. That is
  // y 364, where its one card's middle was (`T.one`): the page comes up as far as it did)
  const AUDIT_SCROLL = [{t: -Infinity, key: 'top'}, {t: B.scroll, key: 'cp-hinges'}, ...(alone ? [{t: B.scroll2, key: {target: 'extinguishers-fail', y: T.two + T.h3 / 2}, over: true}] : [])]; // (the page goes up until the door hinges' checkpoint is at the top of the window; the extinguishers' is then in view under it)
  const during = (t, at, d = 0.5) => t >= at && t < at + d;
  // the lesson opened in the phone, over the audit, as the real software pages a Media mission (SectionParts `LessonMission`): its page of lessons with Claim, then one lesson a screen
  function missionAt(t) {
    if (t < B.openLesson) return null;
    const claimed = t >= B.claim;
    return {op: prog(t, B.openLesson, XF), category: LESSON.category, title: LESSON.title, location: LESSON.location, date: LESSON.date, description: LESSON.description, language: 'ES',
      state: claimed ? 'claimed' : 'open', claiming: during(t, B.claim), page: prog(t, B.toNotice, M) + prog(t, B.toQuiz, M),
      rows: [{id: 'notice', kind: 'audio', label: LESSON.row, meta: mmss(LESSON.length)}, {id: 'quiz', kind: 'quiz', label: 'Quiz', meta: mmss(LESSON.quiz)}], estimated: mmss(LESSON.length + LESSON.quiz),
      pill: clockOf(told.since(t, B.pop2)), exec: clockOf(Math.max(0, told.since(t, B.claim))),
      lessons: [
        {id: 'notice', kind: 'audio', title: LESSON.row, text: LESSON.notice.join(' '), length: LESSON.length, played: 0, playing: false},
        {id: 'quiz', kind: 'quiz', title: 'Quiz', question: LESSON.question, hint: LESSON.hint, options: LESSON.options.map((text, i) => ({text, on: QUIZ_RIGHT.includes(i) && t >= B.ticks[QUIZ_RIGHT.indexOf(i)]})),
          ready: t >= B.ticks.at(-1), pressed: t >= B.submit && t < B.submit + 0.3},
      ]};
  }
  // the tree: the camera's way (`cam`), the audit's phone (where it stands, which answers are Fail, how far its window is scrolled, the lesson opened in it), the survey's phone,
  // and the lessons' cards: the first Fail's two (`team`: each pops, then its arrow is drawn; `fold`: from one under the other to a pile; they go as the second Fail's lesson
  // is opened; `n`: how many they are, `boxed`: while they are outlined as one), the second Fail's two (`fire`, the same way: `cards`, `n`, `boxed`; `goes`: the first one's
  // person, Leo T, on the way to the phone's island as his lesson is opened; the two cards and the other person go then, `op`), the survey's (`inform`). A card's timer runs
  // from its pop, a second a second. Everything is in the tree's own space; the picture draws it `cam.x` px to the left
  function treeAt(t) {
    const pan = step(t, B.pan);
    const drawn = at => clamp((t - at - 0.12) / 0.5); // (an arrow, drawn out of the answer to the card, after the card has begun to pop)
    const since = at => Math.max(0, told.since(t, at));
    const a = T.x0, v = T.pan + T.x0, opened = 1 - prog(t, B.openLesson, XF);
    // a Fail's cards, one a person: {id, nth, pop, since, arrow, title, who, avatar}; only the ones that have begun to pop
    const cardsOf = (people, pops, key, title) => people.map((p, i) => ({id: `lesson-${key}-${p.who}`, nth: i, pop: popped(t, pops[i]), since: since(pops[i]), arrow: drawn(pops[i]), title, who: p.name, avatar: p.who})).filter(l => l.pop > 0);
    return {
      cam: {x: T.pan * pan}, alone,
      group: {op: 1 - pan, mount: pan < 1},
      audit: {op: prog(t, B.board, TR * 0.6), expand: prog(t, B.board + 0.1, M), left: a, right: a + PHONE.w + PHONE.edge,
        failed: [...(t >= B.fail1 ? ['hinges'] : []), ...(t >= B.fail2 ? ['extinguishers'] : [])], scroll: scrollAt(AUDIT_SCROLL, t), run: since(B.board), mission: missionAt(t)},
      survey: {mount: t >= B.pan, left: v, right: v + PHONE.w + PHONE.edge, picked: t >= B.tick ? ['Stressful'] : [], closed: t >= B.close, run: Math.max(0, Math.min(t, B.close) - B.pan)},
      team: {n: TEAM.length, fold: alone ? 0 : prog(t, B.fold, M), op: alone ? 1 - prog(t, B.fold, XF) : opened, boxed: t >= B.team && t < B.fold, // ('narrator-alone': no pile, they fade out as the words change)
        cards: cardsOf(TEAM, B.pops1, 'hinges', 'Workplace Safety')},
      // (the second Fail's TWO: the user, 2026-11-23, "show two missions here too"; it was one card, `lesson-extinguishers`, Leo T's. Outlined as one from `B.team2` until the cursor opens Leo T's)
      fire: t < B.pop2 ? null : {n: TEAM2.length, op: opened, boxed: t >= B.team2 && t < B.openLesson, goes: prog(t, B.openLesson, M), cards: cardsOf(TEAM2, B.pops2, 'extinguishers', LESSON.title)},
      inform: t < B.pop3 ? null : {id: 'lesson-inform', pop: popped(t, B.pop3), since: since(B.pop3), arrow: drawn(B.pop3), op: 1, title: 'How To Inform Management', who: 'Dan K', avatar: 'dan'},
    };
  }
  const stateAt = t => ({tree: treeAt(t)});

  return {
    words, layout, fps: CUT_FPS, B, captions, scenes: [], marks: st.marks, hand, title: st.title, ui: st.ui, seconds: told.realAt(B.total), frames: Math.ceil(told.realAt(B.total) * CUT_FPS),
    ...told, cursorAt, stateAt,
  };
}

// The cut made from these words (the same object for the same words: a few are kept)
export const makeReactiveCut = cutMaker(build);
