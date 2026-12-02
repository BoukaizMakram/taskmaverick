// Automated Coaching, the Remotion cut (the user, 2026-11-17: "do the first 3 videos in training same way look and feel as operations with a narrator variation"; written, NOT played or
// rendered). It is the look `remotion` of lib/storyboardVariations.mjs on the board automated-coaching-v2: on the All videos page that board then plays THIS film in Remotion's Player
// (components/StoryboardRemotionCut.jsx), and the Remotion project D:\Documents\Saas\videos renders it to an MP4 (composition AC-Cut, AC-Cut-Narrator). The art is
// components/remotion/CoachingCut.jsx: the product's own pieces (the phone and its Personal Board, the opened Media mission and its lessons as the real software pages them, the web
// Timeline), set by THIS file as a function of the time, so a frame is the same in the Player and in a render.
//
// TOLD AS REQUESTING MAINTENANCE'S IS (lib/remotion/maintenanceCut.mjs is the model; what the films of sections, cards and panels share, the style included, is lib/remotion/sectionCore.mjs, and
// their pieces components/remotion/SectionParts.jsx): ONE lesson for the whole story, a camera move to the next thing. The words slide, never more than two lines (`SAYS`).
//
// THE USER'S COMMENTS ON THE FILM (pins on the narrator's variation; `node scripts/storyboard.mjs vcomments --video automated-coaching-v2`). 2026-11-19, a first round ("move it the
// text to the right and expand the phone vertically", "expand and collapse video ... inside the mission", "Finger play video, play audio and quiz") gave a tall panel with the lessons
// unfolding under their rows. A SECOND ROUND the same evening (nine pins; written, checked as data, NOT played) replaced it with what this file is now:
//   - "fix the phones proportions of the phone to be more realistic", "make the phones vertically and horizontally wider more realistic to real iphones with realistic edges", "same as
//     first scene, always keep phones same proportions with edges": EVERY PHONE IS THE PRODUCT'S OWN PHONE (PhoneShell: 401 x 838, its bezel, its side buttons, its island), drawn at its
//     own size and scaled by the clock (`DEVICE`, SectionParts `Device`): the three of the first scene bigger than before, and the opened mission is INSIDE Anna F's phone, the same phone
//     grown and brought to the left (the camera goes to it as the words of "assigned" go). From there to the quiz the words are at its right (`beside`).
//   - "single element per screen, video, text, quiz, basically the mission should have claim down instead of close, then click on it and show video with realistic to real software with
//     up and down arrow, and slide down to go to audio then quiz": the mission opens as the real software shows a Media mission (components/MediaTraining.jsx: its page of lessons with
//     CLAIM at the bottom), the cursor presses Claim, the screen slides down to "1/3 Video" (the viewer's own header: the count, the kind, the up and down arrows; the video; the play
//     bar), then the cursor presses the down arrow and it slides to "2/3 Audio", then to "3/3 Quiz". ONE lesson a screen; nothing pops beside the phone (SectionParts `LessonMission`).
//   - "press button and play audio instead of what's on the right, just remove what's on the right for this ... say "Store heavy..." with a female voice": the sentence about podcasts
//     is GONE. After the narrator's line about audio the cursor presses the lesson's play and the lesson itself is heard, a woman's voice reading it (`HEAR`, lib/remotion/lessonAudio.mjs,
//     scripts/generate-lesson-audio.mjs), the bar running in real time, nothing at the phone's right meanwhile.
//   - "press in translation and then click on play audio using finger cursor in spanish for like 1 second same female voice as before": the cursor presses the translate button as the
//     narrator says so, then the play: the Spanish is heard for `HEAR.es.play` s, the same voice.
//   - "passing a quiz should be in english not spanish, also the phone UI is not right, fix it" (the next message, with four pictures of the real software: the page of lessons with
//     Claim, a text lesson, a quiz, a video): as the Spanish stops the cursor presses the language button again and the mission is English again, so the quiz is in English; and the
//     mission's screens are drawn from those pictures (SectionParts `LessonMission`, `.rc-lm-*`): the quiz is a question, "*select multiple options", its options, and Submit & Close
//     across the card's bottom, gray until it is answered.
//   - "highlight with an underline on both date and the lesson instead of rectangles on each lesson", "same ... underline": on the Timeline a lesson on a day is shown by a yellow
//     UNDERLINE under its date and one under its count (`under`), not by a rectangle.
//   - "make sexual harassament the 2. not 3. and let it have the same schedule as ticj shelving now and highlight them like 4-5 times a month. for stock shelving keep it 2 times": Ben
//     R's lessons in THIS film (`BEN`; the board's slides keep theirs): 1. Knife Safety, five times, 2. Sexual Harassment, four times, 3. Stock Shelving, twice.
//   - "add conclusion: Taskmaverick ensures learning, without burdening teams, or disrupting their work — same style as the first title": the film ends on that title, typed in the
//     middle of the empty picture as the opening one is (`closing`; components/remotion/CutParts.jsx `ClosingTitle`).
// A THIRD ROUND, ten pins on Variation 4 (2026-11-19, late; written, checked as data, NOT looked at or played; both narrator's variations have them, they share this plan):
//   - "start with this no fade in, and highlight with yellow": the opening title is THERE from the first frame (it was typed as the narrator talked) and ALL its words are
//     underlined in yellow, each as he gets to it: the yellow line runs along the title with his voice (`TITLE_WORDS.mark`, `title.still`; CutParts `TypedTitle`)
//   - "put avatars on top of phone where the notification island is, and scale up the phones more": each face sits ON its phone, over the island, and the three phones are bigger
//     (they need no room over them any more): `PHONE`
//   - "keep the text on the center all the time on all phone scenes here", "start center not elsewhere": the words at the phone's right are in the middle of the picture's height
//     in every phone scene and never move (they stood level with what they were about, and came in elsewhere while the screen slid)
//   - "move the cursor here to highlight the translation": the translate button pressed, the cursor goes to the lesson's text, now Spanish, and it is outlined; then it presses play
//   - "stop the ai voice in label facing out.", "also stop in inferiories not before": the lesson is heard to a full stop, never cut in a word: its first two sentences in English,
//     its first one in Spanish (`HEAR`, their own clips); its bar stops there
//   - "do not zooming nor highlight right now, zoom in when we say lesson distrubition": on the dashboard nothing is outlined and the camera does not move until the narrator says
//     "lesson distribution" (`saidShare`)
//   - "use the yellow cursor to highlight what we are underlying "just what's in in the bottom line that we are highlighting"", "use cursor here too and make paning smoother": the
//     cursor points at each count as it is underlined (the bottom line: the counts, not the dates) in "adds" and in "repeated"; the glide along Sexual Harassment's row is gentler
//     (a softer curve, less zoom, as long as its four days take)
//   - "do not fade out conclusion": the closing title stays to the film's last frame
// A FOURTH ROUND, five pins on Variation 4 (2026-11-20; written, checked as data in node, NOT looked at or played):
//   - "don't press to swipe up on all of them, always swipe up from center on all of the videos even reactive training etc..": to go from a lesson to the next one the cursor no
//     longer presses the lesson's down arrow: it SWIPES UP FROM THE CENTER of the phone's screen and the screen slides with it (`P.screen`; cutCore `swipe`, in every film)
//   - "skip to quiz do not hit translate with cursor, just translate without the action of clicking the translation button": as the Spanish stops the cursor does NOT press the
//     language button again: it swipes on to the quiz, which is in English (the text lesson goes up still in Spanish; the header's language button turns back as it goes)
//   - "no zoom in, keep board this size" (asked where: "Whole dashboard"): the camera never moves on the dashboard any more, in this layout either (`ZOOMS`)
//   - "critical training here then micro.. when we go to micro-training we go to 4 mission chips with a schedule , with a mission having text and shown and another like a video
//     a playing etc.. and a schedule on them showing how they repeat, and animation showing the repeatition of lessons": the sentence about CRITICAL training ("Strategic
//     Emphasis", on the dashboard) comes BEFORE the one about micro-training, and micro-training LEAVES THE DASHBOARD for four missions side by side (`MICRO`, `MICRO_LIST`): each
//     mission's card, under it its lesson as the product shows one (a text, a video that plays, a picture, a quiz that is answered), under that its schedule, and under that a
//     month where the days it comes back on light up one after the other as a month goes by
//   - "cut the line behind" (then, of two tries, a line a word and a line fading out behind: "it should be one line that starts small reach a certain length like 5 cm and
//     keeps it, no fade in just moves then at the end 0 cm"): the title's yellow line is ONE bar that travels under the title with the voice, 240 px long once it has grown,
//     never faded (CutParts `TypedTitle`, `TITLE_RUN`)
// Its scenes:
//   1 assigned     · three people, each over their own phone: Anna F, Ben R, Carla M, the micro-lessons posted to the three Personal Boards a round at a time (4, 2 and 3)
//   2 seconds      · the camera goes to Anna F's phone (it grows, the two others go); the cursor opens Stock Shelving on it: Mission Details, its three lessons, Claim; its Estimated Time outlined
//   3 video        · the cursor presses Claim: the screen slides down to "1/3 Video"; the cursor presses play: the real clip plays, its bar runs
//   4 text, audio  · the cursor swipes up from the screen's center: "2/3 Audio", the written lesson; under "audio" its play bar is outlined and, on the narrator's last word, the cursor presses play:
//                    the lesson is heard, read by a woman's voice, to its end
//   5 translated   · the cursor presses translate as he says it: the mission and the lesson turn Spanish; it presses play: the Spanish is heard for a moment
//   6 quiz         · the cursor swipes up again: "3/3 Quiz", in English; it ticks the two right statements and presses Submit & Close
//   7 distributed, adds, emphasis · the camera goes on to the web Timeline over a month, edge to edge over the band, never zoomed: the days two lessons fall on; "adds up" part by part
//                    (`ADD_DAYS`); then CRITICAL training: the cursor opens Ben R, the HR and the safety lessons' names are underlined, then their days one by one across the month
//   8 repeated     · MICRO-TRAINING: the dashboard goes; four missions side by side, each with its lesson shown under it, its schedule, and a month where its days come back one by one
//   9 closing      · the picture goes, the closing title is typed in the middle
// ONE thread: Anna F's Stock Shelving. Pure: no React, no Remotion.
import {CURSOR, CUT_FPS, CUT_H, CUT_W, FIT, GENTLE, M, POST, SAID, clamp, clock, cursorPlan, cutMaker, mix, prog, story, voiceOf} from './cutCore.mjs';
import {cutVoiceSeconds} from './cutVoice.mjs';
import {CARD, DEVICE, MEDIA, MEDIA_RUN, PANEL, POPS, TR, XF, on, popped, tellers, tg} from './sectionCore.mjs';
import {LESSON_AUDIO} from './lessonAudio.mjs';
import spec, {NOTICE} from '../sections/automated-coaching.mjs';

export {CUT_FPS, CUT_H, CUT_W, PANEL};
// THE LAYOUT 'narrator-zoom' (the look `remotion-narrator-zoom`; the user, 2026-11-19: "add another variation that has zooming in and out in the dashboard"; checked as data, NOT
// looked at or played): the narrator's film, the same words, voice and seconds, where THE CAMERA MOVES ON THE WEB TIMELINE instead of showing the whole page all the time. It goes in on
// what a sentence is about, glides along a row as its days are underlined one by one, and comes back out to the whole page when the whole is the point:
//   distributed   in on the two days two lessons fall on
//   adds          across to Anna F's first days (her name, the dates, her counts, the tags); OUT to the whole month for "hours over time"
//   repeated      the whole page while the cursor opens Ben R; in on Sexual Harassment's name and its first day, then along its row, left to right, with its four days; OUT
//   emphasis      in on the lessons' names (HR, safety); OUT as their days start, so that the days of the two are seen coming one by one across the whole month
// A shot is {z (how many times bigger), on: [selectors]}: the camera puts the middle of what `on` names in the middle of the page (kept inside the page's edges); `cams` are its keys
// ({t, dur, shot, lin}: from the shot before to this one, from `t` over `dur` s; `lin`: at a steady speed, a glide along a row). components/remotion/CoachingCut.jsx `Zoomed` measures
// the page and moves it; the outlines, the underlines, the tags and the cursor are measured on the picture each frame, so they go with it. The days' underlines end one move earlier
// in this layout, so that the way out is done as the narrator's line ends.
export const ZOOM_LAYOUT = 'narrator-zoom';
// THE CAMERA IS OFF (the user, 2026-11-20, a comment on this very variation at the dashboard's first sentence: "no zoom in, keep board this size"; asked whether that is for the
// whole dashboard: "Whole dashboard"): the layout is still the one that plays (its comments are pinned on it), and it is now the narrator's film with the page never moved. The keys
// below are still written (`cam`), so `ZOOMS = true` gives the camera back.
const ZOOMS = false;
const WHOLE = {z: 1, on: null}, shot = (z, ...on) => ({z, on});
export const COACHING_CUT_ID = 'AC-Cut'; // (its id in the Remotion project, and where its retyped words are kept: edits.cuts['AC-Cut'])
// (ALL the title's words are underlined in yellow, each as the narrator gets to it: the line runs along the title with his voice. The user, 2026-11-19: "yellow line should
// highlight all title words with voice"; a first try underlined three of them)
export const TITLE_WORDS = {lines: ['People Are Constantly Trained', 'Without Disrupting Work'], mark: {all: true, kind: 'underline'}};
export const BOARD = {w: CUT_W, h: 744}; // the web page, edge to edge, from the picture's top to the band of the words (its straight edge, y 744)

// Anna F's four micro-lessons (the first is the one the story follows), and the two others'
export const LESSONS = [
  {id: 'shelving', title: 'Stock Shelving'}, {id: 'washing', title: 'Hand Washing'}, {id: 'lifting', title: 'Safe Lifting'}, {id: 'allergen', title: 'Allergen Awareness'},
];
// THE FIRST SCENE IS THREE PEOPLE, EACH OVER THEIR OWN PHONE (the user, 2026-11-18: "put three avatars on top of their phone with different missions showing media messions"): Anna F,
// Ben R and Carla M, a face over each one's Personal Board, the Media lessons posted to the three at once, a round at a time, every lesson a different one
export const PEOPLE = [
  {who: 'anna', name: 'Anna F', lessons: LESSONS},
  {who: 'ben', name: 'Ben R', lessons: [{id: 'knife', title: 'Knife Safety'}, {id: 'harassment', title: 'Sexual Harassment'}]},
  {who: 'carla', name: 'Carla M', lessons: [{id: 'spill', title: 'Spill Cleanup'}, {id: 'fire', title: 'Fire Safety'}, {id: 'greeting', title: 'Customer Greeting'}]},
];
// Ben R's lessons on the Timeline IN THIS FILM, the days each is posted on (1 = 09/01; the user, 2026-11-19: "make sexual harassament the 2. not 3. and let it have the same schedule as
// ticj shelving now and highlight them like 4-5 times a month. for stock shelving keep it 2 times"): what matters comes back more often. components/sections/CoachingStage.jsx draws
// them in place of the section's own (`state.lessons`)
export const BEN = [['knife', 'Knife Safety', [2, 9, 16, 23, 30]], ['harassment', 'Sexual Harassment', [5, 12, 19, 26]], ['shelving-ben', 'Stock Shelving', [10, 24]]];
const daysOf = key => BEN.find(l => l[0] === key)[2];

// ---- the words: {id: [label, lines]} (retyped: edits.cuts['AC-Cut'], lib/remotion/cutWords.mjs). The label two or three words, the sentence two short lines, never more ----
const SAYS = {
  assigned: ['Assigned for you', ['Micro-Trainings Are', 'Automatically Assigned']],
  seconds: ['Done in seconds', ['A Micro-Lesson Takes', 'Only A Few Seconds']],
  video: ['Short video', ['A Lesson Can Be', 'A Short Video']],
  text: ['Short text', ['A Lesson Can Be', 'A Short Text']],
  audio: ['Read aloud', ['Every Text Is Converted', 'To Audio By Itself']],
  translated: ['Any language', ['All Content Is', 'Instantly Translated']],
  quiz: ['Quiz to confirm', ['A Quiz Confirms', 'The Learning']],
  distributed: ['Spread out', ['Lessons Are Spread', 'Over The Days']],
  adds: ['Adds up', ['A Few Lessons A Day', 'Add Up Over Time']],
  repeated: ['Automated repetition', ['Important Training Is', 'Repeated By Itself']],
  conclusion: ['Strategic emphasis', ['Critical Lessons Are', 'Automatically Emphasized']], // (the id is the old closing sentence's: the user retyped it into this scene, its words are kept under it)
};
// the closing title (the user, 2026-11-19: "add conclusion: Taskmaverick ensures learning, without burdening teams, or disrupting their work ... same style as the first title")
export const CLOSING_WORDS = ['Taskmaverick Ensures Learning', 'Without Burdening Teams', 'Or Disrupting Their Work'];

// ---- where things stand (stage px) ----
// THE PHONE is the product's own (components/PhoneShell.jsx; sectionCore `DEVICE`: 401 x 800, a bit wider for its height than the preview's), drawn at its own size and seen `k` times that from its top left corner.
// 1 · three of them, as big as the room over the words allows, each one's FACE ON IT, over its island (the user, 2026-11-19: "put avatars on top of phone where the notification
// island is, and scale up the phones more"; a face was over its phone, which kept the phones small). `face`: its size; `island`: the island's middle, down from the phone's top, in
// the phone's own px (the bezel, 12 px, half of its 35)
export const PHONE = {k: 0.9, gap: 88, face: 78, island: DEVICE.bezel + 12 + 17.5};
const PW3 = DEVICE.w * PHONE.k, ROW_W = 3 * PW3 + 2 * PHONE.gap, ROW_Y = Math.round((BOARD.h - DEVICE.h * PHONE.k) / 2);
export const PHONES = PEOPLE.map((p, i) => ({...p, x: Math.round((CUT_W - ROW_W) / 2 + i * (PW3 + PHONE.gap)), y: ROW_Y}));
// 2 to 6 · Anna F's phone, big, at the left of its words: as tall as the picture allows (it has no words under it), the phone and its words centered in the picture together
// (`WORDS_W`: about what two lines of the narrator's take)
const WORDS_W = 480, WORDS_GAP = 96;
const BIG_K = (CUT_H - 62) / DEVICE.h; // (838 px tall, 31 over it and under it)
export const BIG = {k: BIG_K, x: Math.round((CUT_W - (DEVICE.w * BIG_K + WORDS_GAP + WORDS_W)) / 2), y: Math.round((CUT_H - DEVICE.h * BIG_K) / 2)};
export const WORDS_AT = {x: Math.round(BIG.x + DEVICE.w * BIG_K + WORDS_GAP), mid: CUT_H / 2, top: 96}; // the words' left edge; where they stand before the picture is measured (`followOf`)
const ROUND = POST.each * 2; // (a round of lessons: one for Anna F, one for each of the others who have one left)
const PAN = 560;             // the phone goes this far to the left as the camera moves on to the Timeline

// ---- the lesson: Stock Shelving, a Media mission of three lessons, one a screen ----
// the video is the real clip (the Improved Quality lesson's), the text is the section's written lesson (Storage Rules), the quiz the section's (its first two statements are the right
// ones); in Spanish once the mission is translated. THE TEXT IS HEARD (`HEAR`): a woman's voice reading it, made by scripts/generate-lesson-audio.mjs; the lesson is as long as its
// audio, and the mission's Estimated Time is the video's and the text's together
const VIDEO = {src: '/demo-quality/shelving-training.mp4', poster: '/demo-quality/shelving.png', length: 45};
const heard = id => LESSON_AUDIO[id] ?? {file: `tts/lessons/${id}.mp3`, duration: 4};
// WHAT IS HEARD stops at a full stop the user named (2026-11-19: "stop the ai voice in label facing out.", "also stop in inferiories not before"): clips of their own, the first two
// sentences in English, the first one in Spanish, each heard whole (`duration`); `whole`: how long the whole text takes read aloud (the lesson's length, what its bar is as long as).
// (`after`: a press on play, the voice starts this long after; `gap`: the voice done, the next thing that long after)
export const HEAR = {en: {...heard('storage-rules-en-2'), id: 'storage-rules-en-2', whole: heard('storage-rules-en').duration}, es: {...heard('storage-rules-es-1'), id: 'storage-rules-es-1', whole: heard('storage-rules-es').duration}, after: 0.3, gap: 0.35};
const TEXT = {en: NOTICE.join(' '), es: ['Guarde los artículos pesados en los estantes inferiores.', 'Mantenga todas las etiquetas hacia afuera.', 'Use primero el inventario más antiguo.', 'Nunca deje cajas en el piso.'].join(' '),
  length: {en: Math.round(HEAR.en.whole), es: Math.round(HEAR.es.whole)}};
// (the quiz as the real software has one: a numbered question, its hint, its options; it is answered in English: the mission is English again by then)
const QUIZ = {right: 2, length: 10, hint: '*select multiple options',
  en: {question: '1. How is stock stored on the shelves?', options: spec.lessonTopics['coaching-quiz'].statements},
  es: {question: '1. ¿Cómo se guarda el inventario en los estantes?', options: ['Los artículos pesados se guardan en los estantes inferiores.', 'El inventario más antiguo se usa primero.', 'Está bien apilar cajas delante de los estantes.']}};
const LESSON_S = VIDEO.length + TEXT.length.en + QUIZ.length; // what the mission takes: its Estimated Time
const mmss = s => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
const MISSION = {
  en: {category: 'Training', title: 'Stock Shelving', location: 'Kitchen', description: 'Please watch or listen carefully to the following in order to pass the quiz:', rows: ['Shelving Standards', 'Storage Rules', 'Quiz'], submit: 'Submit & Close'},
  es: {category: 'Capacitación', title: 'Colocación en estantes', location: 'Cocina', description: 'Mire o escuche con atención lo siguiente para aprobar la prueba:', rows: ['Normas de estantería', 'Reglas de almacenamiento', 'Prueba'], submit: 'Enviar y cerrar'},
};
const SEE = 0.9;    // the written lesson seen on its screen before the words go
const OPENS = 0.15; // Claim pressed, the cursor sets off for the video's play this long after (it is there as the screen has slid)
const PRESS = 0.5;  // a card, Claim, an arrow or Submit & Close seen pressed
const TAP = 0.3;    // a lesson's play seen pressed
const GO = CURSOR.go + CURSOR.lead; // from where the cursor sets off to its click

// ---- what the cursor presses and what is outlined: each layer says its name (`data-rc-layer`, SectionParts.jsx `Layer`) ----
const L = 'phones';
const P = {
  card: tg(L, 'shelving'), estimate: tg(L, 'estimate'), claim: tg(L, 'claim'), translate: tg(L, 'translate'),
  lesson: id => tg(L, `lesson-${id}`), text: id => tg(L, `lesson-${id}-text`), play: id => tg(L, `lesson-${id}-play`), bar: id => tg(L, `lesson-${id}-bar`), down: id => tg(L, `lesson-${id}-down`),
  quizTick: i => tg(L, `lesson-quiz-s${i}`), quizSubmit: tg(L, 'lesson-quiz-submit'),
  screen: on(L, '.rc-lsn-window'), // the mission's screen in the phone, which does not move (its lessons slide in it): what the cursor swipes, from its center
  pick1: tg('web', 'pick-1'), pick2: tg('web', 'pick-2'), annaRight: tg('web', 'anna-right'), total: tg('web', 'total-anna'), annaDays: tg('web', 'days-anna'),
  annaDay: d => tg('web', `anna-day-${d}`), benDay: d => tg('web', `ben-day-${d}`), totalBen: tg('web', 'total-ben'), date: d => tg('web', `day-${d}`), cell: (key, d) => tg('web', `${key}-${d}`), name: key => tg('web', `name-${key}`), toggleBen: tg('web', 'toggle-ben'),
};
// 7 · "ADDS UP" SHOWS WHAT ITS LINE SAYS, PART BY PART (the user, 2026-11-19, having retyped the narrator's line, "Scheduling one to two micro-lessons per day, would consume only a
// few minutes per day, but can add up to hours of training over time": "can you change the video to show what I was talking about but please keep the action length same as the
// title"; checked as data, NOT played). Three beats on Anna F's row of the Timeline, each starting as its part of the line is said (`clauseStarts`), the last landing on his last word:
//   one to two a day    her lessons on three days, one after the other: 2, 1, 1 (`ADD_DAYS`), each underlined under its date and under its count
//   a few minutes a day  a tag over each of those days: what its lessons take (a lesson is the mission's own Estimated Time: `LESSON_S`)
//   hours over time      the whole month's row and her total (20) underlined, and a tag over the row that counts up to the hours of a year
// The tags are the film's (components/remotion/CoachingCut.jsx `Tags`), in the empty row over her lessons' counts; the Timeline itself is the product's, unchanged.
export const ADD_DAYS = [{day: 1, lessons: 2}, {day: 3, lessons: 1}, {day: 8, lessons: 1}];
const MONTH_LESSONS = 20, YEAR_HOURS = (MONTH_LESSONS * 12 * LESSON_S) / 3600; // (Anna F's total on the Timeline; the hours of a year)
const minutesOf = lessons => Math.round((lessons * LESSON_S) / 30) / 2;       // (to the half minute)
// Where the parts of a line start, as shares of the time it takes to say (0 to 1; the same count as the words turning white: cutCore `saidOf`, a comma is `SAID.comma` letters, the end
// of a sentence `SAID.stop`): a part ends at a comma or a full stop. -> three starts: the line's first three parts; two parts: the first is cut in two; one: thirds
function clauseStarts(text) {
  const ws = String(text ?? '').split(/\s+/).filter(Boolean), letters = w => w.length, pause = w => (/[.!?]["”’)]?$/.test(w) ? SAID.stop : /[,;:]$/.test(w) ? SAID.comma : 0);
  if (ws.length < 3) return [0, 1 / 3, 2 / 3];
  const total = Math.max(1, ws.reduce((n, w) => n + letters(w) + pause(w), 0) - pause(ws.at(-1))), starts = [0];
  let n = 0;
  ws.forEach((w, i) => { n += letters(w) + pause(w); if (pause(w) && i < ws.length - 1) starts.push(n / total); });
  return starts.length >= 3 ? starts.slice(0, 3) : starts.length === 2 ? [0, starts[1] / 2, starts[1]] : [0, 1 / 3, 2 / 3];
}
// EVERY part of a line: [{at: where it starts, a share of the time the line takes (the count of `clauseStarts`), stop: it starts a new sentence}], the first at 0
function partsOf(text) {
  const ws = String(text ?? '').split(/\s+/).filter(Boolean), stop = w => /[.!?]["”’)]?$/.test(w), pause = w => (stop(w) ? SAID.stop : /[,;:]$/.test(w) ? SAID.comma : 0), parts = [{at: 0, stop: false}];
  const total = Math.max(1, ws.reduce((n, w) => n + w.length + pause(w), 0) - pause(ws.at(-1) ?? ''));
  let n = 0;
  ws.forEach((w, i) => { n += w.length + pause(w); if (pause(w) && i < ws.length - 1) parts.push({at: n / total, stop: stop(w)}); });
  return parts;
}
// 8 · MICRO-TRAINING IS FOUR MISSIONS SIDE BY SIDE, NOT THE DASHBOARD (the user, 2026-11-20, a comment on the film where its line starts, "Micro-Training is needed, due to
// people's short attention span. People also forget, making repetition essential to retention and learning.": "when we go to micro-training we go to 4 mission chips with a
// schedule , with a mission having text and shown and another like a video a playing etc.. and a schedule on them showing how they repeat, and animation showing the repeatition
// of lessons"; checked as data in node, NOT looked at or played). It was Ben R's row of the Timeline (three short days, then Sexual Harassment's four days). The dashboard goes
// as its words change, and each part of the line has its beat (`partsOf`: retype the line and they move with its commas and its full stop):
//   Micro-Training is needed,             the four missions' cards are posted, one after the other
//   due to people's short attention span.  under each, its lesson as the product shows one, one after the other: a TEXT shown, a VIDEO that plays, a PICTURE, a QUIZ answered
//   People also forget,                    under each lesson, its SCHEDULE: how often it comes back
//   making repetition essential ...        REPETITION: under each schedule a month (four weeks); a month goes by, a day at a time, and each day a lesson comes back on lights
//                                          up, its schedule counting them (x1, x2 ...); the last day on his last word
// A column, from its top: the card (the board's own, 334 x 129), the lesson's viewer (sectionCore `MEDIA`, SectionParts `MediaCard`), the schedule's pill, the month. `MICRO`: where
// they stand (stage px, in the room over the band); `MICRO_LIST`: the four missions. `days`: the days of the four weeks it comes back on (0 = the first Monday). The schedules
// of Stock Shelving and Knife Safety are the ones the Timeline shows for Ben R (twice a month, every week). The text is the section's written lesson; the quiz's statements and
// the two other schedules are written for this scene.
// ONLY TWO MISSIONS, THE MIDDLE TWO (the user, 2026-11-23, with a picture of the four side by side: "here show just the middle two missions, no need for four"; written, NOT
// looked at or played): Stock Shelving (its video plays) and Fire Safety (its picture), `MICRO_SIDE`, further apart (`gap` 120, it was 44), centered. The list of four
// (`MICRO_LIST`) is still what the layout 'narrator-rows' shows, one under the other: nobody asked to change that one.
export const MICRO = (() => {
  const w = CARD.w, h = CARD.h, n = 2, gap = 120, x0 = Math.round((CUT_W - (n * w + (n - 1) * gap)) / 2), cardY = 22, viewY = cardY + h + 16, pillH = 40, pillY = viewY + MEDIA.h + 14, gridY = pillY + pillH + 12;
  const cell = {w: 40, h: 22, gap: 6, row: 5, head: 20}, gridW = 7 * cell.w + 6 * cell.gap, x = i => x0 + i * (w + gap);
  return {w, h, gap, x, cardY, viewX: i => Math.round(x(i) + (w - MEDIA.w) / 2), viewY, pillX: i => Math.round(x(i) + w / 2), pillY, pillH, gridX: i => Math.round(x(i) + (w - gridW) / 2), gridY, gridW, cell, weeks: 4};
})();
export const MICRO_DAYS = MICRO.weeks * 7; // (the days of the month that goes by)
const MICRO_LIST = [
  {id: 'rules', title: 'Storage Rules', kind: 'audio', head: 'Text', text: NOTICE.join(' '), length: 20, schedule: 'Mon · Wed · Fri', days: [0, 2, 4, 7, 9, 11, 14, 16, 18, 21, 23, 25]},
  {id: 'shelving', title: 'Stock Shelving', kind: 'video', head: 'Video', length: 45, schedule: 'Every 2 Weeks', days: [2, 16]},
  {id: 'fire', title: 'Fire Safety', kind: 'image', head: 'Image', src: '/demo-quality/proofs/fire-extinguisher.jpg', schedule: 'Twice A Week', days: [1, 4, 8, 11, 15, 18, 22, 25]},
  {id: 'knife', title: 'Knife Safety', kind: 'quiz', head: 'Quiz', statements: ['A knife is carried with its tip down.', 'A falling knife is never caught.', 'A dull knife is safer than a sharp one.'], right: 2, schedule: 'Every Week', days: [3, 10, 17, 24]},
];
const MICRO_SIDE = MICRO_LIST.filter(it => it.id === 'shelving' || it.id === 'fire'); // the two that are shown side by side (the middle two of the four)
// THE LAYOUT 'narrator-rows' (the look `remotion-narrator-rows`, Variation 5; the user, 2026-11-20, with a picture of the four missions side by side and three elements of their
// own design: "also make me another variation of this where we show the mission vertically on top of each other with an thumbnail of what it has, I sent you some elements
// please use as much as possible of those style in this variation"; checked as data in node, NOT looked at or played). The narrator's film, the same words, voice and length;
// only micro-training is drawn another way, WITH THE USER'S ELEMENTS:
//   their list of Media rows   a wide white row a mission: the logo and "Media", its name in bold, and at its right A THUMBNAIL OF WHAT IT HAS (a text's first lines, a
//                              video's picture with a play button, a picture, a quiz's options). The four missions ONE UNDER THE OTHER, in the middle of the room
//   their pop-up card          "Media ... <name>" over a big picture with the round blue play button: the video mission's row pops up into it over the dimmed list, the
//                              button is pressed, the video plays; then it goes back into its row
//   their "Repeat Training"    a purple line round the list, its title over it, A DAY AT THE LEFT OF EACH ROW ON THE LINE (Mon, Tue, Thu, Fri, as theirs), the repeat sign on
//                              the line at the right. THE WEEK GOES ROUND: a light runs down the left side, each day lighting up and its row popping as it passes (the
//                              lesson is posted again), back up the right side through the repeat sign, which turns, and round again: Week 1, Week 2
// The beats are the parts of the narrator's line, as in the other way: "Micro-Training is needed," the rows are posted; "due to people's short attention span." the video's
// card pops up and plays; "People also forget," the card goes and the frame is drawn; "making repetition essential ..." the week goes round, twice, to his last word.
// `ROWS`: where everything stands (stage px, in the room over the band): a row `w` x `h` at `x`, `rowY(i)`; its thumbnail `thumb` wide; the `frame` (its left edge is where
// the days are, its right edge where the repeat sign is); the pop-up `card` ({x, y, w, h}; `pops`: the row it comes out of); `loops`: how many times the week goes round;
// `left`: the share of a round spent on the left side, where the days are (it goes slower there, and faster back up).
export const ROWS_LAYOUT = 'narrator-rows';
export const ROWS = (() => {
  const w = 548, h = 132, gap = 18, n = MICRO_LIST.length, x = Math.round((CUT_W - w) / 2), y = 96, rowY = i => y + i * (h + gap), side = 64;
  const frame = {x0: x - side, y0: y - 28, x1: x + w + side, y1: rowY(n - 1) + h + 28, r: 16};
  const card = {w: 600, h: 466};
  return {w, h, gap, n, x, y, rowY, thumb: 210, frame, card: {...card, x: Math.round((CUT_W - card.w) / 2), y: Math.round((BOARD.h - card.h) / 2)}, pops: 1, days: ['Mon', 'Tue', 'Thu', 'Fri'], loops: 2, left: 0.6};
})();

// ---- the cut, made from its words ----
// words: {key: text}: a sentence's id, '<id>:kicker' or 'title' -> its lines ('\n'). -> the cut: its beats (`B`), its words (`captions`, `title`), its length (`seconds`, `frames`) and what
// follows the time: `stateAt` (every piece of the picture, where it is and what it shows), `marksAt`, `cursorAt`, `artAt`, `audioAt` (the lesson's own audio).
// What the NARRATOR says, line by line (the layout `NARRATOR`, the look `remotion-narrator`): the screen shows the same words, the voice talks to the viewer about what is shown. A
// sentence stays as long as the narrator talks (the voice sets the pace: lib/remotion/cutCore.mjs `story`). Change a line here, or retype it on the Titles panel ('<id>:voice'), then
// make the voice again (`npm run gen:voice -- --layout narrator`).
export const NARRATION = {
  title: "What if people could train, without ever stopping their work?",
  assigned: "Micro-lessons simply show up on everyone's board, all on their own.",
  seconds: "Open one, and see how short it is. It's done in seconds.",
  video: "Maybe it's a short video.",
  text: "Or a short text.",
  audio: "Text is automatically converted to audio, so you can read a lesson, or hear it.",
  translated: "Need another language? One tap, and the whole lesson is translated.",
  quiz: "To be sure it sticks, you can ask for a quiz at the end.",
  distributed: "And watch this. The lessons are spread across the month, so nobody's day is overloaded.",
  adds: "A few lessons a day, and over time they add up to a lot of learning.",
  repeated: "All training is not equal. Important training can be automatically repeated to ensure retention.",
  conclusion: "Critical lessons, such as HR or safety trainings, can be automatically emphasized.",
  closing: "Taskmaverick ensures learning, without burdening teams, or disrupting their work.",
};
// `layout`: none, or `NARRATOR` (lib/remotion/cutCore.mjs): the same film with the narrator's voice
function build(words, {layout = null} = {}) {
  const voicing = voiceOf(COACHING_CUT_ID, layout, NARRATION), st = story(words, {title: TITLE_WORDS, slide: true, ...voicing}), {B} = st;
  // the camera on the dashboard (the layout `ZOOM_LAYOUT` alone; else there are no keys and the page is never moved): a key never starts before the one before it has ended
  const zoom = ZOOMS && layout === ZOOM_LAYOUT, cams = [], rowsWay = layout === ROWS_LAYOUT; // (`rowsWay`: micro-training as a list of rows, `ROWS`)
  const cam = (t, to, dur = M, lin = false) => { if (!zoom) return; const prev = cams.at(-1); cams.push({t: prev ? Math.max(t, prev.t + prev.dur) : t, dur: Math.max(0.05, dur), shot: to, lin}); }; // (`lin`: true, a steady speed; 'gentle', a soft curve; else the films' one curve)
  const {hand, click, point, swipe, leave, finish: handDone} = cursorPlan();
  const {say, next, last, acted, shown, each, read} = tellers(st, SAYS);
  // how long a sentence's action can take for it to be played at its own speed and end on the narrator's last word (cutCore `FIT`): his line's seconds; none: `min`
  const paceOf = (c, min) => (c.voice ? Math.max(min, cutVoiceSeconds(voicing.voice, c.id, c.voice) - FIT.early - FIT.lead) : min);
  // a yellow UNDERLINE under each of `targets`, from `from` to `to` (the user, 2026-11-19: "highlight with an underline ... instead of rectangles"; components/remotion/CutParts.jsx Marks)
  // EXACTLY ON THE BOTTOM LINE OF ITS ROW (`line`: the Timeline's row the target is in; the user, 2026-11-20, with a picture of a date and its count, the yellow between each
  // number and its row's line: "can that yellow be on the bottom line exactly"): over a date it lies on the header's blue line, over a count, a name or a total on its row's
  // line, as wide as its target. (`inside`, the place of a whole row's line before that, is kept for a target in no row)
  const under = (from, to, targets, inside = false) => st.marks.push({from, to, targets, pad: 0, within: null, kind: 'under', inside, line: '.sec-pl-row'});
  // words at the phone's right: their left edge at `WORDS_AT.x`, their middle at `y` until the picture is measured, then level with `follow`, what they are about
  // IN THE MIDDLE OF THE PICTURE'S HEIGHT, ALWAYS (the user, 2026-11-19: "keep the text on the center all the time on all phone scenes", "start center not elsewhere"): they
  // follow nothing
  const beside = () => ({beside: {x: WORDS_AT.x, y: Math.round(WORDS_AT.mid), moveAt: null, follow: null}});
  // the title is there from the first frame, its key words underlined as the narrator reads it (the user: "start with this no fade in, and highlight with yellow")
  st.title.still = true;
  B.mark = 0.9;
  // where the narrator gets to a word of his line, as a share of the time the line takes (the same count as `clauseStarts`); none, or no such word: `or`
  const saidShare = (c, word, or = 0.5) => {
    const ws = String(c.voice ?? '').split(/\s+/).filter(Boolean), pause = w => (/[.!?]["”’)]?$/.test(w) ? SAID.stop : /[,;:]$/.test(w) ? SAID.comma : 0);
    const i = ws.findIndex(w => w.toLowerCase().startsWith(word));
    if (i < 0) return or;
    const total = Math.max(1, ws.reduce((n, w) => n + w.length + pause(w), 0) - pause(ws.at(-1)));
    return ws.slice(0, i).reduce((n, w) => n + w.length + pause(w), 0) / total;
  };
  // the cursor points at each of `targets` as its turn comes (`times`), one after the other, then leaves; a target whose turn comes sooner than the cursor can get there is passed
  const pointAlong = (times, targets, pad = 3) => {
    let last = -Infinity;
    times.forEach((at, i) => { if (at - last < CURSOR.go) return; point(at - CURSOR.go, targets[i], pad); last = at; });
    leave();
  };
  // `n` turns from `from`, the last one `tail` s before `to`, evenly
  const turns = (from, to, n, tail = 0.7) => Array.from({length: n}, (_, i) => from + (n > 1 ? (i * Math.max(0.2, to - tail - from)) / (n - 1) : 0));

  // 1 · the three phones come in as the title goes; once the words are written the lessons are posted to them, one round after the other
  B.board = B.titleOut + 0.15;
  const assigned = say('assigned', B.board + TR * 0.55);
  B.post = Math.max(assigned.written, B.board + TR);
  B.rounds = LESSONS.map((_, i) => B.post + i * ROUND);
  acted(assigned, B.rounds[LESSONS.length - 1] + POPS + 0.5);
  // THE CAMERA GOES TO ANNA F'S PHONE as these words go (and the titles added after them): it grows and comes to the left, the two others and the faces go, the band's color with them
  B.big = st.until(assigned);
  // 2 · the cursor opens Stock Shelving on her board: Mission Details, inside the phone; its Estimated Time, outlined
  const seconds = say('seconds', next(assigned), beside());
  B.openLesson = click(Math.max(seconds.written, B.big + M - GO), P.card);
  leave();
  B.estimate = B.openLesson + XF + 0.25;
  shown(seconds, B.estimate);
  st.mark(B.estimate, seconds.until, [P.estimate], 6);
  // 3 · the cursor presses Claim: the mission is claimed and the screen slides down to its first lesson, the video; the cursor presses its play: the clip plays, its bar runs
  const video = say('video', next(seconds), beside());
  B.claim = click(video.written, P.claim);
  B.toVideo = B.claim + 0.12;
  B.videoPlay = click(B.toVideo + OPENS, P.play('video'));
  leave();
  B.videoDone = B.videoPlay + MEDIA_RUN;
  acted(video, B.videoDone);
  // 4 · THE CURSOR SWIPES UP FROM THE CENTER OF THE SCREEN and the screen slides with it to the written lesson (the user, 2026-11-20: "don't press to swipe up on all of them,
  // always swipe up from center"; it pressed the lesson's down arrow)
  const text = say('text', next(video), beside());
  B.toText = swipe(text.written, M, P.screen);
  leave();
  acted(text, B.toText + M + SEE);
  // "audio": its play bar outlined while he says it; on his last word THE CURSOR PRESSES PLAY and the lesson is heard, a woman's voice reading it to its end, nothing at the phone's
  // right meanwhile (these words have gone; the sentence about podcasts is no more: the user, "just remove what's on the right for this")
  const audio = say('audio', next(text), beside());
  B.hear = click(Math.max(audio.written + 0.3, audio.written + paceOf(audio, 2.2) - GO), P.play('text'));
  leave();
  acted(audio, B.hear);
  st.mark(audio.written + 0.15, audio.until, [P.bar('text')], 4);
  B.hearFrom = B.hear + HEAR.after;
  B.hearEnd = B.hearFrom + HEAR.en.duration;
  // 5 · the cursor presses translate as he starts ("At a press of a button"): the mission and the lesson turn Spanish; THE CURSOR GOES TO THE TEXT, which is outlined: the
  // translation (the user, 2026-11-19: "move the cursor here to highlight the translation"); on his last word it presses play: the Spanish is heard, to the end of its first sentence
  const translated = say('translated', Math.max(next(audio), B.hearEnd + HEAR.gap), beside());
  const tOwn = paceOf(translated, 3.4);
  B.es = click(translated.written, P.translate);
  B.shown = point(B.es + 0.25, P.text('text'), 8);
  B.hearEs = click(Math.max(B.shown + 0.6, translated.written + tOwn - GO), P.play('text'));
  acted(translated, B.hearEs);
  st.mark(B.shown, B.hearEs + 0.15, [P.text('text')], 8);
  B.hearEsFrom = B.hearEs + HEAR.after;
  B.hearEsEnd = B.hearEsFrom + HEAR.es.duration;
  leave();
  // 6 · THE CURSOR DOES NOT PRESS THE LANGUAGE BUTTON AGAIN (the user, 2026-11-20: "skip to quiz do not hit translate with cursor, just translate without the action of
  // clicking the translation button"; it pressed it as the Spanish stopped, so that the quiz would be in English): once the Spanish has been heard it swipes up from the
  // screen's center and the quiz comes, IN ENGLISH ("passing a quiz should be in english not spanish"): the text lesson goes up still in Spanish, the quiz was never
  // translated, and the header's language button turns back half way (`B.en`). It ticks the right options, one after the other (Submit & Close turns blue), and presses it
  const quiz = say('quiz', Math.max(next(translated), B.hearEsEnd + HEAR.gap), beside());
  B.toQuiz = swipe(quiz.written, M, P.screen);
  B.en = B.toQuiz + M / 2;
  B.ticks = [];
  for (let i = 0; i < QUIZ.right; i++) B.ticks.push(click(i ? B.ticks[i - 1] + 0.1 : B.toQuiz + M, P.quizTick(i))); // (the first: once the swipe is done)
  B.submit = click(B.ticks[QUIZ.right - 1] + 0.25, P.quizSubmit);
  leave();
  B.quizDone = B.submit + PRESS;
  acted(quiz, B.quizDone + 0.2);
  // 7 · the camera goes on: the phone goes off to the left, fading, the band's color comes back, the web Timeline comes in edge to edge; the days two lessons fall on, one after the other
  const distributed = say('distributed', next(quiz));
  B.web = distributed.at;
  // NOTHING IS OUTLINED AND THE CAMERA DOES NOT MOVE until the narrator says "lesson distribution" (the user, 2026-11-19: "do not zooming nor highlight right now, zoom in when we
  // say lesson distrubition"): the page is first seen whole; the two days come as he gets to those words, and the scene takes his line's own seconds
  const dOwn = paceOf(distributed, 2.4);
  B.picks = Math.max(distributed.written + saidShare(distributed, 'lesson', 0.45) * dOwn, B.web + XF);
  acted(distributed, Math.max(distributed.written + dOwn, B.picks + 1.2));
  [P.pick1, P.pick2].forEach((sel, i) => st.mark(B.picks + i * 0.45, distributed.until, [sel], 6));
  cam(B.picks - 0.2, shot(1.5, P.pick1, P.pick2));
  // "adds up", part by part (`ADD_DAYS` above): her lessons on three days underlined one after the other (the date, the count); a tag over each, what they take; then the whole month
  // and her total, and the tag that counts up to the hours of a year. Each beat starts as its part of the narrator's line starts and the last ends with the line
  const adds = say('adds', next(distributed));
  const own = paceOf(adds, 3.6), parts = clauseStarts(adds.voice ?? adds.lines.join(', '));
  [B.perDay, B.minutes, B.hours] = parts.map(f => adds.written + f * own);
  B.addsEnd = adds.written + own;
  acted(adds, B.addsEnd);
  const gap = (from, to, n) => (to - from) / (n + 0.5);
  // (her three days, far enough apart for the cursor to get from one to the next: it points at each COUNT as it is underlined, the bottom line, not the dates: the user,
  // 2026-11-19, "use the yellow cursor to highlight what we are underlying "just what's in in the bottom line that we are highlighting"")
  B.dayMarks = turns(B.perDay, B.minutes, ADD_DAYS.length);
  pointAlong(B.dayMarks, ADD_DAYS.map(d => P.annaDay(d.day)));
  B.dayTags = ADD_DAYS.map((_, i) => B.minutes + i * gap(B.minutes, B.hours, ADD_DAYS.length));
  B.sum = B.hours + (B.addsEnd - B.hours) * 0.2; // (the tag that counts: once the month is underlined; it counts to the end of the line)
  cam(adds.at, shot(1.85, P.total, P.date(ADD_DAYS[0].day), P.annaDay(ADD_DAYS.at(-1).day)));
  cam(B.hours - 0.4, WHOLE);
  ADD_DAYS.forEach((d, i) => under(B.dayMarks[i], B.hours, [P.date(d.day), P.annaDay(d.day)]));
  under(B.hours, adds.until, [P.annaDays], true);
  under(B.hours, adds.until, [P.total]);
  // CRITICAL TRAINING COMES HERE, BEFORE MICRO-TRAINING (the user, 2026-11-20: "critical training here then micro.."). "Critical training, such as HR or safety lessons, can
  // be frequently repeated for added emphasis": the cursor opens Ben R (Anna F's group folds as his opens); the HR lesson's name, then the safety lesson's, as he says them;
  // then how often they come back: the days of the two, one by one from left to right across the month (09/02 Knife Safety, 09/05 Sexual Harassment, 09/09 ...), each its date
  // and its count. Stock Shelving, twice a month, is only there beside them
  const emphasis = say('conclusion', next(adds));
  const eOwn = paceOf(emphasis, 4.4), eParts = clauseStarts(emphasis.voice ?? emphasis.lines.join(', '));
  B.ben = click(emphasis.written, P.toggleBen);
  leave();
  [B.critical, B.such, B.emphasized] = eParts.map(f => emphasis.written + f * eOwn);
  const often = daysOf('harassment'), safety = daysOf('knife');
  B.hr = Math.max(B.ben + M + 0.15, B.such + (B.emphasized - B.such) * 0.25); // (his rows are there once his group has opened)
  B.safety = Math.max(B.hr + 0.4, B.such + (B.emphasized - B.such) * 0.6);
  B.emphasized = Math.max(B.emphasized, B.safety + 0.35);
  B.emphasisEnd = Math.max(emphasis.written + eOwn, B.emphasized + 1.6);
  acted(emphasis, B.emphasisEnd);
  under(B.hr, emphasis.until, [P.name('harassment')]);
  under(B.safety, emphasis.until, [P.name('knife')]);
  const across = [...often.map(d => ['harassment', d]), ...safety.map(d => ['knife', d])].sort((x, y) => x[1] - y[1]);
  B.emphasisDays = across.map((_, i) => B.emphasized + 0.1 + i * gap(B.emphasized + 0.1, B.emphasisEnd, across.length));
  across.forEach(([key, d], i) => under(B.emphasisDays[i], emphasis.until, [P.date(d), P.cell(key, d)]));
  cam(B.hr - 0.7, shot(1.9, ...BEN.map(l => P.name(l[0]))));
  cam(B.emphasized - 0.2, WHOLE);
  // 8 · MICRO-TRAINING: the dashboard goes as the words change and FOUR MISSIONS come, side by side (`MICRO` above says the scene). Each part of his line has its beat: the
  // cards posted; under each its lesson (a text shown, a video that plays, a picture, a quiz answered); under each lesson its schedule; then a month goes by under the
  // schedules, the days each lesson comes back on lighting up one after the other, the last on his last word
  const repeated = say('repeated', next(emphasis));
  B.micro = repeated.at;
  const rOwn = paceOf(repeated, 6), rParts = partsOf(repeated.voice ?? '');
  // (where his line turns: `second`, his second sentence; `short`, the part of the first one after its comma; `again`, the part of the second one after its comma. A line with no
  // such comma or full stop: shares of it)
  const second = rParts.find(x => x.stop)?.at ?? 0.45, short = rParts.find(x => x.at > 0 && x.at < second)?.at ?? second * 0.35, again = rParts.find(x => x.at > second)?.at ?? second + (1 - second) * 0.3;
  const from0 = Math.max(repeated.written, B.micro + XF);
  B.chips = (rowsWay ? MICRO_LIST : MICRO_SIDE).map((_, i) => from0 + i * POST.each * 1.2); // (side by side: the two; as a list: the four)
  if (rowsWay) {
    // (the layout 'narrator-rows', `ROWS` above: the rows posted; the video's card pops up over the list and plays; it goes back and the Repeat Training frame is drawn;
    // the week goes round, `ROWS.loops` times, to his last word)
    B.popUp = Math.max(B.chips.at(-1) + 0.3, repeated.written + short * rOwn);
    B.popPlay = B.popUp + POPS + 0.3;
    B.popDown = Math.max(B.popPlay + 1, repeated.written + second * rOwn - 0.35);
    B.frame = Math.max(B.popDown + 0.3, repeated.written + second * rOwn);
    B.repeat = Math.max(B.frame + 0.75, repeated.written + again * rOwn);
    B.repeatedEnd = Math.max(repeated.written + rOwn, B.repeat + 2.2);
    B.loop = (B.repeatedEnd - 0.15 - B.repeat) / ROWS.loops; // (a round of the week)
  } else {
  const views0 = Math.max(B.chips.at(-1) + 0.3, repeated.written + short * rOwn);
  B.views = MICRO_SIDE.map((_, i) => views0 + i * 0.3);
  const scheds0 = Math.max(B.views.at(-1) + 0.6, repeated.written + second * rOwn);
  B.scheds = MICRO_SIDE.map((_, i) => scheds0 + i * POST.each * 1.2);
  B.repeat = Math.max(B.scheds.at(-1) + 0.4, repeated.written + again * rOwn); // the months come
  B.sweep = B.repeat + 0.35;                                                   // the first day
  B.repeatedEnd = Math.max(repeated.written + rOwn, B.sweep + 2.4);
  B.dayStep = (B.repeatedEnd - 0.2 - B.sweep) / MICRO_DAYS;                    // (a day of the month that goes by)
  }
  acted(repeated, B.repeatedEnd);
  // 9 · the picture goes with these words, and THE CLOSING TITLE is typed in the middle, as the opening one is (the user, 2026-11-19: "add conclusion ... same style as the first
  // title"): a sentence of the cut like the others (its words retyped under 'closing', its narrator's line under 'closing:voice'), drawn as a title (`closing`)
  B.artOut = st.until(repeated);
  const closing = st.say('closing', '', CLOSING_WORDS, next(repeated) + 0.25);
  closing.closing = true;
  closing.stays = true; // (it does not fade out: the user, 2026-11-19, "do not fade out conclusion": the film ends on it)
  read(closing);
  B.end = last(closing);
  B.total = B.end - 0.15; // (the film's last frame is before these words would have gone)

  const told = st.finish();
  told.artAt = t => ({op: prog(t, B.board, TR) * (1 - prog(t, B.artOut, TR)), x: 0, y: 0});
  // the band's color: none while the phone is big (it reaches down into the band's place, its words are at its right) nor under the closing title
  told.shadeAt = t => prog(t, B.titleOut, M) * (1 - prog(t, B.big, M) * (1 - prog(t, B.web, XF))) * (1 - prog(t, B.artOut, TR));
  // what the words at the phone's right are level with (cutCore `BESIDE`; components/remotion/CutParts.jsx BesideBand measures it each frame)
  told.followOf = c => (c.beside?.follow ? {a: c.beside.follow, b: null, p: 1, within: null} : null);
  const cursorAt = handDone();
  const during = (t, at, d = PRESS) => t >= at && t < at + d;
  // the camera on the dashboard at `t`: {a, b: the shot it comes from and the one it goes to, p: how far} (null: this layout has none)
  const camAt = t => {
    if (!cams.length) return null;
    let i = -1;
    cams.forEach((k, j) => { if (t >= k.t) i = j; });
    if (i < 0) return {a: WHOLE, b: WHOLE, p: 1};
    const k = cams[i];
    return {a: i ? cams[i - 1].shot : WHOLE, b: k.shot, p: k.lin === 'gentle' ? GENTLE(clamp((t - k.t) / k.dur)) : k.lin ? clamp((t - k.t) / k.dur) : prog(t, k.t, k.dur)};
  };

  // ---- what the picture shows at `t` ----
  function stateAt(t) {
    // the camera: to Anna F's phone (`big`), then on to the Timeline (`cam`: how far the phone has gone to the left)
    const big = prog(t, B.big, M), cam = PAN * prog(t, B.web, M), gone = 1 - prog(t, B.web, XF), away = 1 - prog(t, B.big, XF), es = t >= B.es, W = es ? MISSION.es : MISSION.en, E = MISSION.en, Q = QUIZ.en; // (Spanish from the press on the language button; the quiz is never translated)
    // the mission inside her phone, as the real software shows a Media mission: its page of lessons with Claim, then one lesson a screen (`page`: 0, the page of lessons; 1, 2, 3)
    const claimed = t >= B.claim, page = prog(t, B.toVideo, M) + prog(t, B.toText, M) + prog(t, B.toQuiz, M);
    const film = clamp((t - B.videoPlay) / MEDIA_RUN), filmClip = clamp(told.since(t, B.videoPlay), 0, told.since(B.videoDone, B.videoPlay));
    // the text's audio: the English from the press on its play to its end; after the translate the Spanish, from the press on its play, for `HEAR.es.play` s (real seconds: it is heard)
    const en = clamp(told.since(t, B.hearFrom), 0, HEAR.en.duration), sp = clamp(told.since(t, B.hearEsFrom), 0, HEAR.es.duration); // (the bar stops where the voice does)
    const lessons = [
      {id: 'video', kind: 'video', title: W.rows[0], src: t >= B.claim ? VIDEO.src : null, poster: VIDEO.poster, length: VIDEO.length, played: film * VIDEO.length, clip: filmClip,
        playing: film > 0 && film < 1, pressed: during(t, B.videoPlay, TAP)},
      // (`lang`: "Spanish" is written over the text once it is translated: the user, 2026-11-23, "write spanish above the spanish text"; the English has no name over it)
      {id: 'text', kind: 'audio', title: W.rows[1], text: es ? TEXT.es : TEXT.en, lang: es ? 'Spanish' : null, length: es ? TEXT.length.es : TEXT.length.en, played: es ? sp : en,
        playing: es ? t >= B.hearEsFrom && t < B.hearEsEnd : t >= B.hearFrom && t < B.hearEnd, pressed: during(t, B.hear, TAP) || during(t, B.hearEs, TAP)},
      {id: 'quiz', kind: 'quiz', title: E.rows[2], question: Q.question, hint: QUIZ.hint, options: Q.options.map((words, i) => ({text: words, on: i < B.ticks.length && t >= B.ticks[i]})), submit: E.submit,
        ready: t >= B.ticks[B.ticks.length - 1], pressed: t >= B.submit && t < B.quizDone},
    ];
    const mission = t < B.openLesson ? null : {
      op: prog(t, B.openLesson, XF), category: W.category, title: W.title, location: W.location, description: W.description, language: es && t < B.en ? 'EN' : 'ES', translating: during(t, B.es, TAP),
      state: claimed ? 'claimed' : 'open', claiming: during(t, B.claim), page, lessons,
      rows: [['video', 'video', mmss(VIDEO.length)], ['text', 'audio', mmss(TEXT.length.en)], ['quiz', 'quiz', mmss(QUIZ.length)]].map(([id, kind, meta], i) => ({id, kind, label: W.rows[i], meta})),
      estimated: mmss(LESSON_S), pill: clock(told.since(t, B.rounds[0])), exec: clock(Math.max(0, told.since(t, B.claim)))};
    // the three phones: on each, the lessons posted so far, each popping in with its timer running from its pop; Anna F's grows and comes to the left, the two others go
    const phones = PHONES.map((p, i) => {
      const mine = i === 0, k = mine ? mix(PHONE.k, BIG.k, big) : PHONE.k, x = mine ? mix(p.x, BIG.x, big) - cam : p.x, y = mine ? mix(p.y, BIG.y, big) : p.y;
      return {who: p.who, name: p.name, x, y, k, op: mine ? gone : away, face: {x: p.x + (DEVICE.w * PHONE.k - PHONE.face) / 2, y: p.y + PHONE.island * PHONE.k - PHONE.face / 2, op: away}, mission: mine ? mission : null,
        cards: p.lessons.flatMap((l, j) => (t >= B.rounds[j] ? [{id: l.id, title: l.title, pop: popped(t, B.rounds[j]), pill: clock(told.since(t, B.rounds[j])), pressed: mine && l.id === 'shelving' && during(t, B.openLesson)}] : []))};
    });
    // 7 · the Timeline: Ben R's group opens as Anna F's folds (the cursor's press)
    const benP = prog(t, B.ben, M);
    // "adds up": a tag over each of the three days (what its lessons take), then the one that counts up to a year's hours, over the right half of the month; they go with the words
    const off = 1 - prog(t, adds.until, 0.3), counted = prog(t, B.sum, Math.max(0.2, B.addsEnd - B.sum));
    const tags = t < B.minutes || off <= 0 ? [] : [
      ...ADD_DAYS.map((d, i) => ({id: `day-${d.day}`, target: P.annaDay(d.day), text: `≈ ${minutesOf(d.lessons)} min`, pop: popped(t, B.dayTags[i]), op: off})).filter((_, i) => t >= B.dayTags[i]),
      ...(t >= B.sum ? [{id: 'sum', big: true, target: P.annaRight, text: [`${MONTH_LESSONS} lessons a month`, `≈ ${(YEAR_HOURS * counted).toFixed(1)} hours a year`], pop: popped(t, B.sum), op: off}] : []),
    ];
    // 8 · micro-training as A LIST (the layout 'narrator-rows', `ROWS`): the rows (each posted, then popping as its day comes round), the shade and the video's card over
    // them, the Repeat Training frame (how far it is drawn), the light that goes round it, the repeat sign's turns, the week
    const listAt = () => {
      const R = ROWS, F = R.frame, W = F.x1 - F.x0, H = F.y1 - F.y0, mid = i => R.rowY(i) + R.h / 2, bump = x => (x > 0 && x < 1 ? Math.sin(Math.PI * x) : 0);
      const card = prog(t, B.popUp, POPS + 0.1) * (1 - prog(t, B.popDown, 0.3)), seen = told.since(t, B.popPlay);
      // the week going round: `v`, how far round the frame the light is (0: its top left corner; `R.left` of a round down the left side, the rest along the bottom, up the
      // right side and back along the top); a row's day is passed at `at(i)` of a round, the repeat sign at `sign`
      const since = t - B.repeat, going = since >= 0 && since < R.loops * B.loop, k = going ? Math.floor(since / B.loop) : 0, v = going ? since / B.loop - k : 0;
      const at = i => (R.left * (mid(i) - F.y0)) / H, sign = R.left + ((1 - R.left) * (W + H / 2)) / (2 * W + H), rounds = Array.from({length: R.loops}, (_, j) => j);
      const d = ((v - R.left) / (1 - R.left)) * (2 * W + H);
      const dot = v < R.left ? {x: F.x0, y: F.y0 + (H * v) / R.left} : d < W ? {x: F.x0 + d, y: F.y1} : d < W + H ? {x: F.x1, y: F.y1 - (d - W)} : {x: F.x1 - (d - W - H), y: F.y0};
      const passed = (i, len) => Math.max(...rounds.map(j => bump((t - (B.repeat + (j + at(i)) * B.loop)) / len)));
      return {op: microOp, list: true, shade: card,
        rows: MICRO_LIST.map((it, i) => ({id: it.id, title: it.title, kind: it.kind, text: it.text ?? null, src: it.kind === 'video' ? VIDEO.poster : it.src ?? null, statements: (it.statements ?? []).map((words, j) => ({text: words, on: j < (it.right ?? 0)})),
          x: R.x, y: R.rowY(i), pop: popped(t, B.chips[i]), pulse: passed(i, 0.42), day: R.days[i], lit: passed(i, 0.6)})),
        card: card <= 0.001 ? null : {p: card, x: R.card.x, y: R.card.y, from: {x: R.x + R.w / 2, y: mid(R.pops)}, title: MICRO_LIST[R.pops].title, src: VIDEO.src, poster: VIDEO.poster,
          pressed: t >= B.popPlay - 0.2 && t < B.popPlay + 0.08, playing: seen > 0, clip: Math.max(0, seen)}, // (its play button is seen pressed just before the video starts)
        frame: {p: prog(t, B.frame, 0.7), days: R.days.map((_, i) => popped(t, B.frame + 0.15 + i * 0.1)), sign: popped(t, B.frame + 0.45)},
        dot: going ? {...dot, op: Math.min(1, since / 0.15, (R.loops * B.loop - since) / 0.2)} : null,
        turn: rounds.reduce((n, j) => n + GENTLE(clamp((t - (B.repeat + (j + sign) * B.loop) + 0.2) / 0.4)), 0),
        week: t < B.frame ? 0 : Math.min(R.loops, 1 + Math.max(0, Math.floor(since / B.loop)))};
    };
    // 8 · the four missions of micro-training, side by side: each column's card (its timer running from its pop), its lesson's viewer (the video plays, a second a second; the quiz is
    // answered), its schedule (counting the days lit so far) and its month (the day the month is on, the days lit)
    const microOp = prog(t, B.micro, XF);
    const day = rowsWay || t < B.sweep ? -1 : Math.floor((t - B.sweep) / B.dayStep); // (the day the month is on; past its last one: the month has gone by)
    const micro = microOp <= 0.001 ? null : rowsWay ? listAt() : {op: microOp, items: MICRO_SIDE.map((it, i) => {
      const seen = told.since(t, B.views[i] + POPS), lit = it.days.filter(d => d <= day), quizOn = j => j < (it.right ?? 0) && t >= B.views[i] + 0.7 + j * 0.4;
      return {id: it.id, title: it.title,
        card: {id: `micro-${it.id}`, x: MICRO.x(i), y: MICRO.cardY, k: 1, pop: popped(t, B.chips[i]), op: 1, mission: {kind: 'Media', title: it.title, points: 5, date: '09-23-26', time: '08:00 AM', exec: null, pill: clock(Math.max(0, told.since(t, B.chips[i]))), tone: 'green'}},
        view: {id: it.id, x: MICRO.viewX(i), y: MICRO.viewY, k: 1, pop: popped(t, B.views[i]), op: 1, n: 1, of: 1, kind: it.kind, title: it.head, text: it.text, length: it.length ?? 0,
          ...(it.kind === 'video' ? {src: VIDEO.src, poster: VIDEO.poster, playing: seen > 0, clip: Math.max(0, seen), played: clamp(seen, 0, it.length)} : {src: it.src ?? null, played: 0, playing: false}),
          statements: (it.statements ?? []).map((words, j) => ({text: words, on: quizOn(j)}))},
        sched: {x: MICRO.pillX(i), y: MICRO.pillY, text: it.schedule, pop: popped(t, B.scheds[i]), count: lit.length},
        grid: {x: MICRO.gridX(i), y: MICRO.gridY, op: prog(t, B.repeat, 0.3), now: day >= 0 && day < MICRO_DAYS ? day : -1,
          cells: Array.from({length: MICRO_DAYS}, (_, d) => (it.days.includes(d) && d <= day ? clamp((t - B.sweep - d * B.dayStep) / 0.25) : 0))}};
    })};
    return {phones: {op: Math.max(away, gone), list: phones}, web: {op: prog(t, B.web, XF) * (1 - microOp), benP, annaP: 1 - benP, tags, cam: camAt(t)}, micro};
  }
  // the lesson's own audio, heard in the film: [{id, file (under public/), from (the film's REAL second), seconds, fade}] (components/remotion/SectionParts.jsx `LessonAudio`)
  const audio2 = () => [
    {id: HEAR.en.id, file: HEAR.en.file, from: told.realAt(B.hearFrom), seconds: HEAR.en.duration, fade: 0},
    {id: HEAR.es.id, file: HEAR.es.file, from: told.realAt(B.hearEsFrom), seconds: HEAR.es.duration, fade: 0},
  ];

  return {
    words, layout, fps: CUT_FPS, B, captions: st.captions, scenes: [], marks: st.marks, hand, title: st.title, ui: st.ui, seconds: told.realAt(B.total), frames: Math.ceil(told.realAt(B.total) * CUT_FPS),
    ...told, cursorAt, stateAt, lessonAudio: audio2(), cams,
  };
}

// The cut made from these words (the same object for the same words: a few are kept)
export const makeCoachingCut = cutMaker(build);
