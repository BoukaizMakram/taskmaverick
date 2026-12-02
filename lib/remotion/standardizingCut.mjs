// Standardizing Enterprise, the Remotion cut (the user, 2026-11-24: "now do risk and knowledge and do their mobile version"; written, NOT looked at or played: the plan was only
// imported in node, to read its beats, its outlines, its cursor stops and its lengths). The first film of the Knowledge group. It is the look `remotion` of
// lib/storyboardVariations.mjs on the board standardizing-enterprise-v2 ONCE IT IS REGISTERED (lib/remotion/cuts.mjs, components/remotion/index.js, lib/remotion/cutTitles.mjs
// `VOICED_BOARDS`, the videos project: compositions SE-Cut, SE-Cut-Narrator, and their mobile ones: someone else does that, this file registers nothing). The art is
// components/remotion/StandardizingCut.jsx: the section's own pieces (components/sections/StandardizingStage.jsx: the Operations Manual, the product's opened mission of each
// type, the web app's Missions › Main Library and a mission's side panel, the mission builder) and the films' shared ones (the phone, a Media mission paged in it, the cards, the
// arrows), set by THIS file as a function of the time, so a frame is the same in the Player and in a render.
//
// THE STORY IS THE SECTION'S OWN (lib/sections/standardizing-enterprise.mjs: its chapters, in their order; none is left out), TOLD AS THE SECTION FILMS ARE (what they share,
// the style included, is lib/remotion/sectionCore.mjs, their pieces components/remotion/SectionParts.jsx):
//   - NO TABLET. ONE mission followed all the way once it is picked: Opening Checklist (the knowledge it comes from, its type opened, its row in the library, its two copies,
//     its new title, its two schedules)
//   - a mission is opened INSIDE THE PRODUCT'S PHONE, big, at the left, THE WORDS AT ITS RIGHT in the middle of the picture's height (`beside`; no band's color then); the
//     Media mission is the real software's own page of lessons (SectionParts `LessonMission`), the four other types the product's own Mission Details (components/OpenedMission.jsx,
//     which is what the section's stage draws)
//   - what is done is done by the cursor (it presses a mission on the phone's board, swipes the board up FROM THE SCREEN'S CENTER, clicks a row, a tab, a button, a field);
//     what is only shown is outlined in yellow; a dashboard is the real page EDGE TO EDGE over the band, its column outlined whole, from its title down (`boardMarksAt`,
//     components/remotion/BoardParts.jsx); THE PAGE STAYS and the phones of who the mission is sent to open ON TOP OF IT; nothing is zoomed
//   - going on from the manual to the phone is a CAMERA move (everything goes to the left, what is left behind fades as it goes: `PAN`); every other change of screen is the
//     new one coming in over the old one (`XF`)
//   - a mission's person is a face AT THE RIGHT OF ITS CARD, with its name, never on the card; a face is ON its phone, over the island
//   - the words slide (`story(words, {slide: true})`): a label of two or three words, a sentence of two short lines, never more; one speed (a move 0.76 s on Easy Ease 70%);
//     timers run a second a second (`told.since`: real seconds, whatever the speed a narrator's scene is played at)
//   1 convert     · the Operations Manual, at the left; its five missions pop at its right one after the other, one of each type, a purple line branching to each
//   2 tasks       · the camera goes on to the right: the manual and its missions go off to the left, fading; THE PHONE comes in, the same five missions on its board. The
//                   cursor presses the task: its Mission Details open in the phone; its instructions, then its alert, outlined
//   3 checklists  · the mission closes (the board again); the cursor presses the checklist: it opens; its steps, outlined
//   4 surveys     · the same for the survey: its questions, outlined
//   5 audits      · the same for the audit: its checks, outlined
//   6 media       · the cursor swipes the board up from the screen's center (the fifth mission comes up), presses the Media mission: its page of lessons opens; its audio
//                   lesson, then its video, outlined
//   7 library     · the web app's Missions › Main Library comes in over the phone, edge to edge over the band (the band's color back): the same five missions are its first
//                   rows, outlined together; then its Type column, outlined whole
//   8 assign      · the page stays: the cursor clicks Opening Checklist (its side panel slides in), then its Assigned tab: People 1, then Team Boards 1, outlined in turn;
//                   then the two phones it is sent to open ON TOP OF THE PAGE, at the left of the panel: Anna F's Personal Board and the Kitchen Team's board, their faces
//                   on the islands; the mission pops at the bottom of Open on each, one after the other
//   9 edit        · the phones go; the cursor presses Actions in the panel: the mission builder comes in over the library; it clicks the Title and the title is typed again,
//                   "Store Opening Checklist"; then the mission's tree comes in over the builder: the library's mission at the left (the new title), its two copies at its
//                   right (Anna F's and the Kitchen Team's, each one's face at its card's right), still with the old title; a purple line is drawn out of the source to each
//                   copy and, as it gets there, both copies have the new title, outlined
//   10 noUpdate   · the tree stays: words only (the narration's own "Words" line), read
//   11 schedule   · the tree stays: a schedule pops under each copy, one after the other, outlined: daily at 8:00 AM for Anna F, three days a week at 6:00 AM for the team
//   12 conclusion · the closing title
// The five types are told ONE AFTER THE OTHER, each once, each short (a press, the mission opening, an outline: about 3.4 s each with the narrator): the section is one of
// the longer ones (twelve sentences and two titles), so that is where its length is kept down. With the narrator the film is 68.2 s by the letters' estimate (the voice is
// not made yet; a made voice is usually a little shorter); told without him, its own sentences read aloud, 78.3 s.
// THE NAMES ARE THE FILM'S OWN, SHORT, ONE LINE EACH wherever they are shown (a card, the phone's board, the Mission Details' summary, the library, the smaller card of the
// mobile film): `TYPES`; the library's rows of the same five missions take them (components/remotion/StandardizingCard.jsx `libraryRows`).
// THE MOBILE FILM (a vertical picture) has the same plan: the same seconds, words, beats and states; where things stand there is in the component (`MOB`).
// Pure: no React, no Remotion, no DOM.
import {CUT_FPS, CUT_H, CUT_W, M, OUT, clamp, clock, cursorPlan, cutMaker, prog, story, voiceOf} from './cutCore.mjs';
import {BIG_PHONE, CARD, DEVICE, EACH, GONE, MID, POPS, SHOW, TR, XF, on, popped, step, tellers, tg} from './sectionCore.mjs';

export {CUT_FPS, CUT_H, CUT_W};
export const STANDARDIZING_CUT_ID = 'SE-Cut'; // (its id in the Remotion project, and where its retyped words are kept: edits.cuts['SE-Cut'])
// IN THE HAND OF AUTOMATED COACHING'S WORDS (the user's own there; CLAUDE.md, "Reactive Training is written as Automated Coaching is"): the title says what should be, is there
// from the first frame and is underlined in yellow word by word with the voice; a label names the benefit in two or three words; the film ends on a closing title, typed in the
// middle, never fading. The title is the narration's own (lib/sections/standardizing-enterprise.mjs `intro`), on two lines of the same length instead of its three.
export const TITLE_WORDS = {lines: ['An Organization’s Knowledge Should Be', 'Preserved And Transferred To Everyone'], mark: {all: true, kind: 'underline'}};
export const BOARD = {w: CUT_W, h: 744}; // a web page, edge to edge, from the picture's top to the band of the words (its straight edge, y 744)

// ---- the five missions the knowledge is converted to, one of each type (`says`: the id of its sentence; `library`: its row in Missions › Main Library, components/sections/
// StandardizingStage.jsx `LIBRARY_ROWS`, which takes this name in the film; `base`: its timer on the phone's board as the phone comes, seconds: the longer the higher) ----
export const TYPES = [
  {id: 'task', says: 'tasks', kind: 'Task', points: 10, title: 'Restock Shelves', library: 'restock', base: 760},
  {id: 'checklist', says: 'checklists', kind: 'Checklist', points: 25, title: 'Opening Checklist', library: 'opening', base: 605},
  {id: 'survey', says: 'surveys', kind: 'Survey', points: 15, title: 'Customer Survey', library: 'experience', base: 450},
  {id: 'audit', says: 'audits', kind: 'Audit', points: null, title: 'Food Safety Audit', library: 'food-safety', base: 295},
  {id: 'media', says: 'media', kind: 'Media', points: 10, title: 'Shelving Training', library: 'shelving', base: 140},
];
export const LIBRARY_NAMES = Object.fromEntries(TYPES.map(type => [type.library, type.title])); // {the library row's id: the film's name for it}
// The Media mission as the real software pages one (SectionParts `LessonMission`: its page of lessons, with Claim): the section's own lessons (the stage's `OPENED.media`),
// their names short. The film shows its page of lessons only: its audio lesson and its video are outlined (the section's chapter "Media: its audio and its video")
export const MEDIA_MISSION = {category: 'Training', title: 'Shelving Training', location: 'Main Street / Store', date: '09-23-26 08:00 AM', description: 'Listen to the lesson, watch the video, then answer the quiz.',
  rows: [{id: 'audio', kind: 'audio', label: 'Shelving Basics', meta: '00:50'}, {id: 'image', kind: 'illustration', label: 'Shelf Layout', meta: 'n/a'}, {id: 'video', kind: 'video', label: 'How To Stock', meta: '00:45'}, {id: 'quiz', kind: 'quiz', label: 'Quiz', meta: '00:10'}], estimated: '01:45'};
// THE ONE MISSION FOLLOWED: the library's Opening Checklist, sent to a person and to a team, its title typed again in the builder (the stage's `OPENING`, `STANDARD_TITLE`)
export const MISSION = {kind: 'Checklist', points: 25, title: 'Opening Checklist', retitled: 'Store Opening Checklist', library: 'opening'};
// who it is sent to (the section's own: components/sections/StandardizingStage.jsx `SPREAD_TARGETS`; the faces: components/sections/parts.jsx AVATAR): a person and a team,
// each with the two missions already on their board (`board`: [kind, points, title, timer (s), posted at]) and the schedule the last scene gives them
export const ANNA = {id: 'anna', name: 'Anna F', sub: 'Personal Board', board: 'Personal Board', faces: ['/avatars/02.png'], schedule: 'Daily · 8:00 AM', time: '08:00 AM',
  missions: [['Checklist', 15, 'Restroom Check', 3090, '07:00 AM'], ['Task', 10, 'Restock Shelves', 2530, '07:15 AM']]};
export const KITCHEN = {id: 'kitchen', name: 'Kitchen Team', sub: 'Team Board', board: 'Kitchen Team', faces: ['/avatars/03.png', '/avatars/04.png', '/avatars/01.png'], schedule: 'Mon · Wed · Fri · 6:00 AM', time: '06:00 AM',
  missions: [['Audit', null, 'Food Safety Audit', 2720, '06:00 AM'], ['Survey', 15, 'Cooler Temperature Log', 1985, '06:30 AM']]};
export const SENT = [ANNA, KITCHEN];
const DAY = '09-23-26';

// ---- the words: {id: [label, lines]} (retyped: edits.cuts['SE-Cut'], lib/remotion/cutWords.mjs). The label two or three words, the sentence two short lines, never more.
// They are the film's own short words; the narration's own are what the narrator says (`NARRATION`) ----
const SAYS = {
  convert: ['Knowledge to missions', ['As Knowledge Is Acquired', 'It Is Converted To Missions']],
  tasks: ['Task missions', ['Knowledge Can Become', 'A Task']],
  checklists: ['Checklist missions', ['Or A Checklist', 'With Its Steps']],
  surveys: ['Survey missions', ['Or A Survey', 'With Its Questions']],
  audits: ['Audit missions', ['Or An Audit', 'With Its Checks']],
  media: ['Media missions', ['Or A Media Mission', 'With Audio And Video']],
  library: ['Mission library', ['Missions Are Stored', 'In The Library']],
  assign: ['Flexible assignment', ['Missions Can Be Assigned', 'To People Or Teams']],
  edit: ['One edit', ['Editing The Mission', 'Updates Content For All']],
  noUpdate: ['No rework', ['No Need To Update', 'Every Team Or Location']],
  schedule: ['Custom schedules', ['The Same Mission Can Be', 'Scheduled Differently']],
};
// the closing title, typed like the opening one: the narration's own closing words with Taskmaverick as what does it; its id is `conclusion` (retyped under it, its
// narrator's line under 'conclusion:voice')
export const CLOSING_WORDS = ['Taskmaverick Standardizes Knowledge', 'While Scheduling Is Customized', 'Based On Each Recipient’s Needs'];
// What the NARRATOR says, line by line (the layout `NARRATOR`, the look `remotion-narrator`): he reads the title as it is written, then ONE plain sentence a scene, third
// person. HIS WORDS ARE THE SECTION'S OWN NARRATION (the words of each chapter of lib/sections/standardizing-enterprise.mjs: "Tasks", "Checklist", "Surveys", "Audits",
// "Media" are one word each there), made a spoken sentence with fillers only ("can be", "It", "Or", "And", "also", "From the library", "There is", "in the library"): no
// other content. A sentence stays as long as he talks, and its action is played in the time his line takes (lib/remotion/cutCore.mjs `story`, `FIT`): a line too short
// for its scene gets more filler, never other words. Change a line here, or retype it on the Titles panel ('<id>:voice'), then make the voice again
// (`npm run gen:voice -- --layout narrator --video standardizing-enterprise-v2`, once the film is registered)
export const NARRATION = {
  title: "An Organization’s Knowledge Should Be Preserved And Transferred To Everyone",
  convert: "As knowledge is acquired, it is converted to missions",
  tasks: "Knowledge can be converted to tasks",
  checklists: "It can be converted to checklists",
  surveys: "Or it can be converted to surveys",
  audits: "It can also be converted to audits",
  media: "And knowledge can be converted to media missions",
  library: "Missions are stored in the library",
  assign: "From the library, missions can be assigned to people, or to teams",
  edit: "Editing the mission in the library updates its content for all",
  noUpdate: "There is no need to update every team, or location",
  schedule: "The same mission can be scheduled differently, for each person, or team",
  conclusion: "Taskmaverick standardizes knowledge, while scheduling is customized, based on each recipient’s needs.",
};

// ---- the speeds of its own (the others: sectionCore) ----
const STAGGER = 0.42;  // the five missions out of the manual, one after the other; the two phones' missions
const PRESS = 0.3;     // a mission of the phone's board seen pressed
const TYPE = 1.0;      // the new title typed, all of it
const SPREAD = 0.5;    // the purple line drawn out of the library's mission to its copies: the change getting to them
const APART = 1.6;     // the second schedule after the first (each has the time to be read as the narrator names who it is for)

// ---- where things stand (stage px; lib/remotion/sectionCore.mjs) ----
// 1 · the manual and its missions: the manual (the user's picture, 3:2) at the left, level with the room's middle; the five cards (`k` times the board's) one under the other at
// its right; a purple line out of the manual, branching at `bus` into each card's left edge. The whole is centered in the room
export const FLOW = (() => {
  const book = {w: 600, h: 400}, k = 0.92, w = CARD.w * k, h = CARD.h * k, gap = 16, lead = 60, reach = 80, pad = 12, n = TYPES.length;
  const top = MID.y - (n * h + (n - 1) * gap) / 2, x0 = Math.round(MID.x - (book.w + lead + reach + w) / 2);
  return {k, w, h, pad, book: {x: x0, y: MID.y - book.h / 2, w: book.w, h: book.h}, from: [x0 + book.w + 6, MID.y], bus: x0 + book.w + lead, cardX: x0 + book.w + lead + reach, y: i => top + i * (h + gap)};
})();
export const PAN = 520; // the camera's move to the phone: the manual and its missions go this far to the left, fading; the phone comes in from that far at the right
// 2 to 6 · THE PHONE: the product's own, at the films' one size (`BIG_PHONE`: as tall as the picture allows), at the left of its words; the phone and its words are centered
// in the picture together (`WORDS_W`: about what two lines take), the words in the middle of the picture's height
const WORDS_W = 480, WORDS_GAP = 96;
export const PHONE = {...BIG_PHONE, x: Math.round((CUT_W - (BIG_PHONE.w + WORDS_GAP + WORDS_W)) / 2)};
export const WORDS_AT = {x: Math.round(PHONE.x + PHONE.w + WORDS_GAP), mid: CUT_H / 2};
export const LIST = {pitch: 141}; // the phone's board goes up by one mission (a card, 129, and the 12 under it: the phone's own px) for its fifth one to be seen whole
// 8 · the two phones ON TOP OF THE PAGE, at the left of the side panel (500 px wide at the page's right: the page is seen from x 0 to `room` beside it): the product's phone
// `k` times its px (345 x 688, over the band's edge), side by side, centered in that room; the page is dimmed under them (`room` px wide), the panel is not
export const OVER = (() => { const k = 0.86, w = DEVICE.w * k, gap = 70, room = 1100, x0 = Math.round((room - (2 * w + gap)) / 2); return {k, w, y: 28, xs: [x0, Math.round(x0 + w + gap)], room}; })();
// a face on a phone, over its island: the island's middle, down from the phone's top, in the phone's own px; a face's size on a phone seen at its own size; the faces of a
// team overlap by `lap` of their size
export const ISLAND = DEVICE.bezel + 12 + 17.5, ON_PHONE = 78, LAP = 0.28;
// 9 to 11 · the mission's tree: the library's mission (`sk` times the board's) at the left, level with the room's middle; its two copies (`rk`) at its right, one over and one
// under that level; a purple line out of the source, branching at `bus` to each; who a copy is for at its card's right (`face` px a face, `who` px for the block); a copy's
// schedule under its card
export const TREE = (() => {
  const sk = 1.25, rk = 1.1, gap = 200, pad = 12, face = 62, faceGap = 18, who = 150, split = 40;
  const sw = CARD.w * sk, sh = CARD.h * sk, rw = CARD.w * rk, rh = CARD.h * rk, x0 = Math.round(MID.x - (sw + gap + rw + faceGap + who) / 2);
  return {sk, rk, pad, sw, sh, rw, rh, face, who, source: {x: x0, y: MID.y - sh / 2}, raisedX: x0 + sw + gap, ys: [MID.y - split - rh, MID.y + split], bus: x0 + sw + gap / 2, whoX: x0 + sw + gap + rw + faceGap, level: MID.y, schedGap: 10, schedK: 1.15};
})();

// ---- what the cursor presses and what is outlined: each layer says its name (`data-rc-layer`, SectionParts.jsx `Layer`); a card is named by its id, its parts <id>-title ... ----
const P = {
  // the phone: a mission of its board; what is swiped (the board's window: it does not move, the missions in it do); the opened mission's own parts (the product's Mission
  // Details, components/OpenedMission.jsx: its instructions, its alert, a checklist's steps, a survey's or an audit's questions, and its body, the window the last two are
  // cut to); a lesson's row of the Media mission (SectionParts `LessonMission`)
  card: id => tg('phone', `card-${id}`), list: on('phone', '.rc-se-list'),
  desc: on('phone', '.om-sum-desc'), notice: on('phone', '.om-notice'), steps: on('phone', '.om-checklist'), questions: on('phone', '.om-questions'), body: on('phone', '.om-body'),
  lesson: id => tg('phone', `row-${id}`),
  // the library (the page says the names: components/sections/StandardizingStage.jsx `LibraryPage`, `MissionSidePanel`; the builder's Title: the film's own `Builder`)
  row: tg('web', `lib-${MISSION.library}`), tab: tg('web', 'panel-tab-assigned'), people: tg('web', 'assigned-people'), teams: tg('web', 'assigned-teams'), actions: tg('web', 'panel-actions'), field: tg('web', 'field-title'),
  // the tree: a copy's title, its schedule
  copyTitle: id => tg('tree', `copy-${id}-title`), sched: id => tg('tree', `sched-${id}`),
};
// what is outlined inside each type once it is opened: `each` (one after the other) or `one` (cut to the mission's body, which is a window)
const INSIDE = {task: {each: [P.desc, P.notice]}, checklist: {one: P.steps}, survey: {one: P.questions}, audit: {one: P.questions}, media: {each: [P.lesson('audio'), P.lesson('video')]}};

// ---- the cut, made from its words ----
// words: {key: text}: a sentence's id, '<id>:kicker' or 'title' -> its lines ('\n'). -> the cut: its beats (`B`), its words (`captions`, `title`), its length (`seconds`, `frames`) and what
// follows the time: `stateAt` (every piece of the picture, where it is and what it shows), `marksAt`, `boardMarksAt` (the library's column), `cursorAt`, `artAt`.
// `layout`: none, or `NARRATOR` (lib/remotion/cutCore.mjs): the same film with the narrator's voice
function build(words, {layout = null} = {}) {
  const st = story(words, {title: TITLE_WORDS, slide: true, ...voiceOf(STANDARDIZING_CUT_ID, layout, NARRATION)}), {B, captions, mark} = st;
  const {hand, click, swipe, leave, finish: handDone} = cursorPlan();
  const {say, next, last, acted, shown, each, read} = tellers(st, SAYS);
  // the title is there from the first frame, its words underlined in yellow as the narrator reads it (Automated Coaching's title)
  st.title.still = true;
  B.mark = 0.9;
  // words at the phone's right (cutCore `BESIDE`): their left edge at `WORDS_AT.x`, in the middle of the picture's height; they follow nothing
  const beside = () => ({beside: {x: WORDS_AT.x, y: Math.round(WORDS_AT.mid), moveAt: null, follow: null}});
  // the outlines of the library's table (components/remotion/BoardParts.jsx `BoardMarks`): a column, whole, from its title down (kind 'col'); several things together,
  // one outline round them (kind 'union')
  const columns = [];
  const column = (from, to, col, pad = 5) => columns.push({from, to, kind: 'col', col, pad});
  const union = (from, to, targets, pad = 6) => columns.push({from, to, kind: 'union', targets, pad});

  // 1 · the manual comes in as the title goes; once the words are written its five missions pop at its right, one after the other, a purple line drawn to each
  B.board = B.titleOut + 0.15;
  const convert = say('convert', B.board + TR * 0.55);
  const p0 = Math.max(convert.written, B.board + TR) + 0.1;
  B.pops = TYPES.map((_, i) => p0 + i * STAGGER);
  acted(convert, B.pops.at(-1) + POPS + 0.25);
  // 2 to 6 · each type in turn, in the phone. The first: the camera goes on to the phone (`B.types`). The others: the mission before closes as the words come (the board
  // again). Once the words are written the cursor presses the mission on the board (the fifth: it swipes the board up first, from the screen's center); the mission opens in
  // the phone; what is inside it is outlined
  B.opens = []; B.closes = []; B.inside = [];
  let before = convert;
  TYPES.forEach((type, i) => {
    const c = say(type.says, next(before), beside());
    if (i) B.closes[i - 1] = c.at; else B.types = c.at;
    let from = Math.max(c.written, c.at + (i ? XF : M));
    if (type.id === 'media') { B.scroll = swipe(from, M, P.list); from = B.scroll + M + 0.05; } // (a click after a swipe sets off once the swipe is done)
    B.opens[i] = click(from, P.card(type.id));
    leave();
    const at = B.opens[i] + XF + 0.12, what = INSIDE[type.id];
    B.inside[i] = at;
    if (what.each) each(c, at, what.each, 5);
    else { shown(c, at); mark(at, c.until, [what.one], 6, P.body); }
    before = c;
  });
  // 7 · the library comes in over the phone, edge to edge (the band's color with it): the five missions, its first rows, outlined together; then its Type column, whole
  // (the section's own two steps: "The library holds every mission.", "Each one with its type.")
  const library = say('library', next(before));
  B.web = library.at;
  B.rows = Math.max(library.written, B.web + XF);
  B.col = B.rows + 0.9;
  shown(library, B.col);
  union(B.rows, B.col - 0.1, TYPES.map(type => tg('web', `lib-${type.library}`)));
  column(B.col, library.until, 'type');
  // 8 · the page stays: the cursor clicks the mission's row (its side panel slides in), then the panel's Assigned tab; People, then Team Boards, outlined in turn; then the two
  // phones open on top of the page and the mission pops on each one's board, one after the other
  const assign = say('assign', next(library));
  B.row = click(assign.written, P.row, {x: 0.2, y: 0.55}); // (on the name's first letters: on the page its box is as wide as its cell, wider than its words)
  B.panel = B.row + 0.08;
  B.tab = click(B.panel + M * 0.75, P.tab);
  leave();
  B.assigned = B.tab + 0.05;
  B.outs = [B.assigned + 0.3, B.assigned + 0.3 + EACH];
  B.sent = B.outs[1] + 0.75;
  mark(B.outs[0], B.sent - 0.1, [P.people], 5);
  mark(B.outs[1], B.sent - 0.1, [P.teams], 5);
  B.arrive = [B.sent + XF + 0.15, B.sent + XF + 0.15 + STAGGER];
  acted(assign, B.arrive[1] + POPS + 0.25);
  // 9 · the phones go as the words come (the page and its panel again); the cursor presses Actions: the builder comes in over the library; it clicks the Title: the title is
  // typed again; then the tree comes in over the builder, the library's mission with the new title, its copies with the old one; the line is drawn out of the source to each
  // copy and both have the new title, outlined
  const edit = say('edit', next(assign));
  B.back = edit.at;
  B.actions = click(Math.max(edit.written, B.back + XF), P.actions);
  leave(); // (the screen changes: the cursor leaves, and comes back for the field)
  B.builder = B.actions + 0.08;
  B.field = click(B.builder + XF + 0.1, P.field);
  leave();
  B.type = B.field + 0.12;
  B.typed = B.type + TYPE;
  B.tree = B.typed + 0.35;
  B.spread = B.tree + XF + 0.1;
  B.updated = B.spread + SPREAD;
  shown(edit, B.updated);
  mark(B.updated, edit.until, [P.copyTitle(ANNA.id), P.copyTitle(KITCHEN.id)], 6);
  // 10 · the tree stays: words with nothing new under them, read (the narration's own "Words" line)
  const noUpdate = read(say('noUpdate', next(edit)));
  // 11 · the tree stays: a schedule pops under each copy, one after the other, each outlined as it is there
  const schedule = say('schedule', next(noUpdate));
  B.sched = [schedule.written + 0.2, schedule.written + 0.2 + APART];
  schedule.done = B.sched[1] + POPS + 0.3;
  schedule.until = B.sched[1] + SHOW + GONE;
  SENT.forEach((who, i) => mark(B.sched[i] + 0.15, schedule.until, [P.sched(who.id)], 6));
  // 12 · THE CLOSING TITLE: the picture goes with the words before it, and the title is typed in the middle as the opening one is (`closing`); the film ends on it (`stays`)
  B.artOut = st.until(schedule);
  const conclusion = st.say('conclusion', '', CLOSING_WORDS, next(schedule) + 0.25);
  conclusion.closing = true;
  conclusion.stays = true;
  read(conclusion);
  B.end = last(conclusion);
  B.total = B.end - 0.15; // (the film's last frame is before these words would have gone)

  const told = st.finish();
  told.artAt = t => ({op: prog(t, B.board, TR) * (1 - prog(t, B.artOut, TR)), x: 0, y: 0});
  // the band's color: none while the big phone is the scene (it reaches down where the band is, its words are at its right) nor under the closing title
  const alone = t => prog(t, B.types, M) * (1 - prog(t, B.web, XF));
  { const shade = told.shadeAt; told.shadeAt = t => shade(t) * (1 - alone(t)) * (1 - prog(t, B.artOut, TR)); }
  const cursorAt = handDone();
  const boardMarksAt = t => columns.filter(m => t >= m.from && t < m.to + 0.3).map(m => ({...m, op: prog(t, m.from, 0.38, OUT) * (1 - prog(t, m.to, 0.3, OUT)), pop: 1.04 - 0.04 * prog(t, m.from, 0.38, OUT)}));

  // ---- what the picture shows at `t` ----
  const since = (t, at) => Math.max(0, told.since(t, at));
  const drawn = (t, at) => clamp((t - at - 0.12) / 0.5); // (a line, drawn out of the manual to a card, after the card has begun to pop)
  const open = (kind, points, title, pill, time = '08:00 AM') => ({kind, points, title, who: null, exec: null, pill, tone: 'green', date: DAY, time});
  // the title in the builder's field: the old one until the cursor's click, then the new one typed from its first letter
  const titleAt = t => (t < B.type ? MISSION.title : MISSION.retitled.slice(0, Math.round(clamp((t - B.type) / TYPE) * MISSION.retitled.length)));
  function stateAt(t) {
    const cam = step(t, B.types);
    // 1 · the manual, its missions and the lines to them; the camera's move away from them (`x`: how far to the left they have gone)
    const flow = {op: 1 - prog(t, B.types, M * 0.8), x: -PAN * cam, book: FLOW.book,
      cards: TYPES.flatMap((type, i) => (t >= B.pops[i] ? [{id: `type-${type.id}`, x: FLOW.cardX, y: FLOW.y(i), k: FLOW.k, pop: popped(t, B.pops[i]), op: 1, mission: open(type.kind, type.points, type.title, clock(since(t, B.pops[i])))}] : [])),
      lines: TYPES.flatMap((type, i) => (t >= B.pops[i] ? [{id: type.id, from: FLOW.from, bus: FLOW.bus, to: [FLOW.cardX - FLOW.pad, FLOW.y(i) + FLOW.h / 2], p: drawn(t, B.pops[i])}] : []))};
    // 2 to 6 · the phone: its board (the five missions, their timers going on; how far it has gone up), and the mission opened in it (`opened`: which, how far it is in)
    let cur = -1;
    TYPES.forEach((_, i) => { if (t >= B.opens[i] + 0.04) cur = i; });
    const mop = cur < 0 ? 0 : prog(t, B.opens[cur] + 0.04, XF) * (B.closes[cur] == null ? 1 : 1 - prog(t, B.closes[cur], XF)), ran = since(t, B.types);
    const phone = {op: cam * (1 - prog(t, B.web, XF)), x: PHONE.x + PAN * (1 - cam), y: PHONE.y, k: PHONE.k,
      cards: TYPES.map((type, i) => ({id: `card-${type.id}`, kind: type.kind, points: type.points, title: type.title, pill: clock(type.base + ran), pressed: t >= B.opens[i] && t < B.opens[i] + PRESS})),
      scroll: LIST.pitch * prog(t, B.scroll, M),
      opened: mop > 0.001 ? {id: TYPES[cur].id, title: TYPES[cur].title, op: mop, pill: clock(TYPES[cur].base + ran)} : null};
    // 7 to 9 · the library: the row picked, how far its side panel is in, the panel's tab and its counts; the builder over it (how far it is in, the title in its field)
    const web = {op: prog(t, B.web, XF) * (1 - prog(t, B.tree, XF)), pulled: t >= B.row ? MISSION.library : null, panel: prog(t, B.panel, M), tab: t >= B.assigned ? 'Assigned' : 'Content', assigned: t >= B.assigned ? 1 : 0,
      builder: prog(t, B.builder, XF), title: titleAt(t)};
    // 8 · the two phones on top of the page: each one's board (its two missions, then the one that is sent, at the bottom of Open: the newest), its faces on its island
    const sent = since(t, B.sent);
    const over = {op: prog(t, B.sent, XF) * (1 - prog(t, B.back, XF)), phones: SENT.map((who, i) => ({who, x: OVER.xs[i], y: OVER.y, k: OVER.k,
      cards: [...who.missions.map(([kind, points, title, base, time], j) => ({id: `${who.id}-${j}`, kind, points, title, time, pill: clock(base + sent), pop: 1})),
        ...(t >= B.arrive[i] ? [{id: `sent-${who.id}`, kind: MISSION.kind, points: MISSION.points, title: MISSION.title, time: who.time, pill: clock(since(t, B.arrive[i])), pop: popped(t, B.arrive[i])}] : [])]}))};
    // 9 to 11 · the tree: the library's mission (the new title), its two copies (the old title until the line gets to them), the line to each, who each is for, its schedule
    const grown = since(t, B.tree), fresh = t >= B.updated;
    const tree = {op: prog(t, B.tree, XF),
      label: {x: TREE.source.x, y: TREE.source.y - 24, text: 'Missions › Main Library'},
      source: {id: 'source', x: TREE.source.x, y: TREE.source.y, k: TREE.sk, pop: 1, op: 1, mission: open(MISSION.kind, MISSION.points, MISSION.retitled, '00:00:00')},
      copies: SENT.map((who, i) => { const y = TREE.ys[i], mid = y + TREE.rh / 2;
        return {who, card: {id: `copy-${who.id}`, x: TREE.raisedX, y, k: TREE.rk, pop: 1, op: 1, mission: open(MISSION.kind, MISSION.points, fresh ? MISSION.retitled : MISSION.title, clock((i ? 95 : 140) + grown), who.time)},
          line: {from: [TREE.source.x + TREE.sw + TREE.pad, TREE.level], bus: TREE.bus, to: [TREE.raisedX - TREE.pad, mid], p: prog(t, B.spread, SPREAD)},
          face: {x: TREE.whoX, mid, s: TREE.face, w: TREE.who},
          sched: t >= B.sched[i] ? {x: TREE.raisedX, y: y + TREE.rh + TREE.schedGap, k: TREE.schedK, pop: popped(t, B.sched[i]), text: who.schedule} : null}; })};
    return {flow, phone, web, over, tree};
  }

  return {
    words, layout, fps: CUT_FPS, B, captions, scenes: [], marks: st.marks, hand, title: st.title, ui: st.ui, seconds: told.realAt(B.total), frames: Math.ceil(told.realAt(B.total) * CUT_FPS),
    ...told, cursorAt, stateAt, boardMarksAt,
    mobileBoard: false, // (its dashboard's smaller self in the mobile film is the film's own card, components/remotion/StandardizingCard.jsx: not the Overview board's, which the mobile frame would look for)
  };
}

// The cut made from these words (the same object for the same words: a few are kept)
export const makeStandardizingCut = cutMaker(build);
