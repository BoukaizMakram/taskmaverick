// Exception Management, the Remotion cut (the user, 2026-11-16: "based on all videos like requesting maintenance, precision planing, increased effeciency, the style and everything should be
// done to requesting support till reports & AI ... make it with remotion, and make sure it's as good as the others"; written, NOT played or rendered). It is the look `remotion` of
// lib/storyboardVariations.mjs on the board exception-management-v2: on the All videos page that board then plays THIS film in Remotion's Player (components/StoryboardRemotionCut.jsx), and
// the Remotion project D:\Documents\Saas\videos renders it to an MP4 (composition EM-Cut). The art is components/remotion/ExceptionsCut.jsx: the section's own pieces
// (components/sections/ExceptionsStage.jsx: the mission a cause is in, the card a cause is on, the alert ticket it raises), set by THIS file as a function of the time.
//
// Told as Requesting Maintenance's is (lib/remotion/maintenanceCut.mjs is the model; the style, the sizes, the speeds and the layouts are lib/remotion/sectionCore.mjs, the pieces
// components/remotion/SectionParts.jsx): the words slide, a label and a sentence of two short lines (`SAYS`: not the narration's "Based On ...", which the board's slides still say); only what
// the real software has is drawn. It has no click: nothing is done, everything is shown, so it has no cursor.
//
// THE TRAINING FILMS' RULES, APPLIED HERE (the user, 2026-11-23: "u see any new rules in training, like how the new phone is looking highlighting, take it all and apply it to
// operations ... do it for all operation videos"; written, NOT run, looked at or played):
//   - THE TITLE is there from the first frame, its words underlined in yellow as the narrator reads it (its words did not change)
//   - A MISSION THAT IS OPENED IS INSIDE THE PRODUCT'S PHONE (components/remotion/SectionParts.jsx `Device` round a PhoneShell, the section's panel its `overlay` in a
//     `.rc-sp-inphone` box, as wide as the phone's screen: sectionCore `IN_PHONE`): the cooler's checklist and the audit in Anna F's phone, the survey in Ben R's, each one's FACE ON
//     ITS PHONE, over the island. The phone is as tall as the room over the words allows (`PHONE`: 0.86 of its px, 28 px over and under it) and stands where the panel stood, the
//     words still in the band. It STAYS OPEN while the alert it raises pops at its right, and the arrow comes OUT OF THE PHONE'S EDGE LEVEL WITH THE ANSWER that raised it, a
//     straight line into the ticket (the picture measures where that answer is: components/remotion/ExceptionsCut.jsx `Links`). They were bare 9:16 panels, their arrow level with
//     the room's middle. Nothing scrolls: a phone's screen holds the whole mission
//   - THE FILM ENDS ON A CLOSING TITLE, the narration's own words, typed in the middle as the opening one is and never fading (`CLOSING_WORDS`; the picture goes with the words
//     before it). It was "the big picture" read over the six tickets gathered in a grid under "Open - 6": that grid is gone (`SAYS.conclusion` is no longer shown)
//
// NO TABLET and no board of tickets. SIX CAUSES, each raising ONE alert ticket for the manager. What stands through the film is the manager's section: the Open tab of the Operations ticket
// board, over the place where each ticket pops, its count going up by one at each.
//   1 · alerted: the tab alone, "Open - 0", in the middle of the room (what is on a slide is centered); it glides to its place as the first cause comes in
//   2 · data: the mission the cause is in, opened in Anna F's phone at the LEFT of that place (a cause is in the same place from scene to scene); the temperature is entered, 52 °F,
//       out of range: flagged and the TRIGGER, in the ticket's border color; the Temperature Alert pops under the tab, an arrow out of the phone, level with that reading, to it,
//       outlined; the tab says Open - 1
//   3 · audit: a cause replaces the one before by a change of screen (its arrow and its ticket go; the tab stays, and so does the phone, hers again: the next mission comes in over
//       the one before INSIDE it): the Closing Audit, "Are there any safety hazards?" answered Yes, the trigger (at the right, pink), with its video; the Safety Alert
//   4 · delays: a CARD is the cause, where the phone was (it ends where the phone ended, so the arrow starts at the same place): Check Inventory, its timer red after more than an
//       hour and still running, outlined; then Performance Delays
//   5 · executions: Clean Room, done in one minute: its execution time outlined; then Quality Concern
//   6 · ratings: Clean Room with its two poor ratings, outlined; then Low Rating Alert
//   7 · surveys: the Safety Survey in Ben R's phone, "Have you been injured?" answered Yes, the trigger; the Injury Alert
//   8 · conclusion: the closing title
// A ticket's timer starts at 00:00:00 as it pops; the delayed mission's goes on a second a second, a closed card's are stopped; an open mission's panel counts too. Pure: no React, no Remotion.
import {CUT_FPS, CUT_H, CUT_W, M, clock, cursorPlan, cutMaker, mix, prog, story, voiceOf} from './cutCore.mjs';
import {CARD, DEVICE, IN_PHONE, MID, TR, XF, chainLayout, popped, step, tellers, tg} from './sectionCore.mjs';

export {CUT_FPS, CUT_H, CUT_W, IN_PHONE};
export const EXCEPTIONS_CUT_ID = 'EM-Cut'; // (its id in the Remotion project, and where its retyped words are kept: edits.cuts['EM-Cut'])
// (THE TITLE IS THERE FROM THE FIRST FRAME, underlined in yellow word by word with the voice, as the Training films' is: `mark`, and `st.title.still` in `build`; the user,
// 2026-11-23. Its words are the narration's, unchanged)
export const TITLE_WORDS = {lines: ['Managing By Exception', 'Optimizes Resource Utilization'], mark: {all: true, kind: 'underline'}};

// ---- the words: {id: [label, lines]} (retyped: edits.cuts['EM-Cut'], lib/remotion/cutWords.mjs). The label two or three words, the sentence two short lines, never more ----
const SAYS = {
  alerted: ['Automatic alerts', ['Managers Are Alerted', 'Automatically']],
  data: ['Data entries', ['Out-Of-Range Readings', 'Raise An Alert']],
  audit: ['Audit findings', ['Hazards Found In Audits', 'Raise An Alert']],
  delays: ['Excessive delays', ['Missions Left Open Too Long', 'Raise An Alert']],
  executions: ['Rushed work', ['Work Done Too Fast', 'Raises A Quality Concern']],
  ratings: ['Poor ratings', ['Poor Ratings From Peers', 'Raise An Alert']],
  surveys: ['Survey answers', ['Worrying Survey Answers', 'Raise An Alert']],
  conclusion: ['The big picture', ['Managers Are Freed For', 'The Big Picture']],
};
// the closing title, typed like the opening one: the narration's own closing words (the user, 2026-11-23: the Training films' rules; "without changing the words there"). Its id is
// the old closing sentence's, `conclusion` (retyped under it, its narrator's line under 'conclusion:voice'); `SAYS.conclusion` above is no longer shown
export const CLOSING_WORDS = ['Managing By Exception', 'Frees Up Managers', 'To Focus On The Big Picture'];

// ---- the six causes, in the narration's order. `panel`: the mission it is in is shown, opened in the phone of `who` (its timer has run `base` s when it comes in; `trigger`: the
// answer that raises the alert, as the mission names it: the arrow leaves the phone level with it); else the card it is on, `part` of which is outlined (FlowPart names a card's
// parts <id>-pill, <id>-exec, <id>-ratings). The art's own data (the missions, the cards, the tickets) is components/sections/ExceptionsStage.jsx's ----
export const CAUSES = [
  {id: 'data', panel: true, base: 252, who: 'anna', trigger: 'field-temp'},
  {id: 'audit', panel: true, base: 408, who: 'anna', trigger: 'yes-hazard'},
  {id: 'delays', part: 'pill'},
  {id: 'executions', part: 'exec'},
  {id: 'ratings', part: 'ratings'},
  {id: 'surveys', panel: true, base: 135, who: 'ben', trigger: 'yes-injured'},
];
// whose phone a mission is opened in (the missions' own people: components/sections/ExceptionsStage.jsx; the faces: components/sections/parts.jsx `AVATAR`)
const PEOPLE = {anna: {name: 'Anna F', src: '/avatars/02.png'}, ben: {name: 'Ben R', src: '/avatars/03.png'}};
const ANSWERED = 0.7; // an answer is seen this long before the ticket it raises pops
const SEEN = 0.9;     // what is wrong on a card is outlined this long before its ticket pops
const DELAYED = 4360; // the delayed mission's timer as it comes in (01:12:40): it goes on a second a second

// ---- where things stand (stage px; lib/remotion/sectionCore.mjs) ----
// THE PHONE a mission is opened in: the product's own (sectionCore `DEVICE`), as tall as the room over the words allows (28 px over it and under it: 0.86 of its px), where the
// bare panel stood; `edge`: its metal edge, outside its body. The mission's panel in it: `IN_PHONE`
const ROOM = MID.y * 2, PK = (ROOM - 56) / DEVICE.h;
// a cause, an arrow, its ticket: the phone and the ticket are centered in the room together (RM's chain, the phone's width in the place of the panel's); a card that is the cause
// ENDS where the phone ends (`END`), so every arrow starts at the same place
export const CHAIN = chainLayout({leftW: DEVICE.w * PK, right: 'ticket'});
const END = CHAIN.right - CHAIN.gap;
export const PHONE = {k: PK, w: DEVICE.w * PK, h: DEVICE.h * PK, x: CHAIN.left, y: 28, edge: 5 * PK};
// a face on a phone, over its island (as the Training films' are): the island's middle, down from the phone's top, in the phone's own px; the face's size for a phone seen at its
// own size
const FACE = {island: DEVICE.bezel + 12 + 17.5, size: 86};
const FACE_AT = (() => { const s = FACE.size * PHONE.k; return {x: PHONE.x + (PHONE.w - s) / 2, y: PHONE.y + FACE.island * PHONE.k - s / 2, s}; })();
export const SOURCE = {k: CHAIN.k, x: END - CARD.w * CHAIN.k, y: MID.y - CARD.h * CHAIN.k / 2, rated: 35 * CHAIN.k}; // the card; one with its ratings under it is taller (about 70 board units): it stands half of that higher
// the manager's Open tab: over the ticket's place; alone, in the middle of the room
export const TAB = {k: CHAIN.k, h: 38 * CHAIN.k, gap: 22, x: CHAIN.right};
TAB.y = CHAIN.y - TAB.gap - TAB.h;
TAB.alone = {x: MID.x - CHAIN.w / 2, y: MID.y - TAB.h / 2};
// an arrow out of a phone goes into the ticket's left edge LEVEL WITH THE ANSWER that raised it (a straight line); it never ends nearer than this to the ticket's corners
const INTO = 34;

// ---- what is outlined (each layer says its name: `Layer id`, SectionParts.jsx; the cards are all in the layer 'cards': a cause's card is named by its cause, its ticket alert-<cause>) ----
const P = {part: (id, part) => tg('cards', `${id}-${part}`), alert: id => tg('cards', `alert-${id}`)};

// ---- the cut, made from its words ----
// words: {key: text}: a sentence's id, '<id>:kicker' or 'title' -> its lines ('\n'). -> the cut: its beats (`B`), its words (`captions`, `title`), its length (`seconds`, `frames`) and what
// follows the time: `stateAt` (every piece of the picture, where it is and what it shows), `marksAt`, `cursorAt` (never anything: nothing is clicked), `artAt`.
// What the NARRATOR says, line by line (the layout `NARRATOR`, the look `remotion-narrator`; the user, 2026-11-16: "for all videos add a narrator style voice over variation ... the same
// video just with a narrator behind it instead of reading what's on screen", as Increased Efficiency's Variation 10): the screen shows the same words, the voice talks to the viewer about
// what is shown, in the second person. A sentence stays as long as the narrator talks (the voice sets the pace: lib/remotion/cutCore.mjs `story`). Change a line here, or retype it on the
// Titles panel ('<id>:voice'), then make the voice again (`npm run gen:voice -- --layout narrator`). Written, NOT played.
// (THE WORDS THAT ARE THERE, WITH FILLERS ONLY: the user, 2026-11-23, "apply it to operations, with new voiceover without changing the words there maybe adding fillers": each
// line is its scene's own words in the website's narration (where the film added a scene: its on-screen sentence), made a spoken sentence with small words ("Managers can",
// "They can", "And", "Or"), as the user retyped Live Monitoring's; the title is read as written. It was a casual second-person script of mine.)
export const NARRATION = {
  title: "Managing By Exception Optimizes Resource Utilization",
  alerted: "Managers can be automatically alerted",
  data: "When out-of-range readings are entered",
  audit: "When hazards are found in audits",
  delays: "When missions are left open too long",
  executions: "When work is done too fast, raising a quality concern",
  ratings: "When peers give poor ratings",
  surveys: "Or when survey answers are worrying",
  conclusion: "Managing by exception frees up managers to focus on the big picture.",
};
// `layout`: none, or `NARRATOR` (lib/remotion/cutCore.mjs): the same film with the narrator's voice
function build(words, {layout = null} = {}) {
  const st = story(words, {title: TITLE_WORDS, slide: true, ...voiceOf(EXCEPTIONS_CUT_ID, layout, NARRATION)}), {B, captions, mark} = st;
  const {hand, finish: handDone} = cursorPlan(); // (no stop: the cursor never shows)
  const {say, next, last, shown, read} = tellers(st, SAYS);
  // the title is there from the first frame, its words underlined in yellow as the narrator reads it (the Training films' title)
  st.title.still = true;
  B.mark = 0.9;

  // 1 · the manager's Open tab comes in as the title goes, alone in the middle: Open - 0
  B.board = B.titleOut + 0.15;
  const alerted = read(say('alerted', B.board + TR * 0.55));
  // 2 to 7 · the causes, one after the other: the cause comes in with its words (a change of screen), what is wrong is entered (a mission) or outlined (a card) as the last word is written,
  // then its ticket pops under the tab, its arrow after it, and is outlined
  let before = alerted;
  const scenes = CAUSES.map(k => {
    const c = say(k.id, next(before)), answer = c.written, pop = answer + (k.panel ? ANSWERED : SEEN);
    shown(c, pop + M);
    if (!k.panel) mark(answer, c.until, [P.part(k.id, k.part)], 5);
    mark(pop + M, c.until, [P.alert(k.id)], 6);
    B[`${k.id}In`] = c.at; B[`${k.id}Answer`] = answer; B[`${k.id}Pop`] = pop;
    before = c;
    return {...k, at: c.at, answer, pop};
  });
  // 8 · THE CLOSING TITLE: the picture goes with the words before it, and the title is typed in the middle as the opening one is (`closing`); the film ends on it (`stays`)
  B.artOut = st.until(before);
  const conclusion = st.say('conclusion', '', CLOSING_WORDS, next(before) + 0.25);
  conclusion.closing = true;
  conclusion.stays = true;
  read(conclusion);
  B.end = last(conclusion);
  B.total = B.end - 0.15; // (the film's last frame is before these words would have gone)

  const told = st.finish();
  told.artAt = t => ({op: prog(t, B.board, TR) * (1 - prog(t, B.artOut, TR)), x: 0, y: 0});
  { const shade = told.shadeAt; told.shadeAt = t => shade(t) * (1 - prog(t, B.artOut, TR)); } // (no band's color under the closing title)
  const cursorAt = handDone();

  // ---- the phones: the missions that follow each other in ONE person's phone are one phone, which stays while the next mission comes in over the one before INSIDE it (two phones
  // fading across each other at the same place would let the dark show through for a moment); another person's is another phone ----
  const runs = [];
  scenes.forEach((s, i) => {
    if (!s.panel) return;
    const run = runs.at(-1);
    if (run && run.who === s.who && run.last === i - 1) { run.scenes.push(s); run.last = i; }
    else runs.push({id: `phone-${s.id}`, who: s.who, scenes: [s], last: i});
  });
  const nextAt = i => scenes[i + 1]?.at ?? Infinity; // (when the cause after the `i`th comes: never, after the last one: it stays until the picture goes)

  // ---- what the picture shows at `t` ----
  const after = (t, at) => Math.min(1, Math.max(0, (popped(t, at) - 0.4) / 0.6)); // (an arrow comes after the card it goes to)
  function stateAt(t) {
    // the tab: from the middle to its place over the tickets as the first cause comes in; it counts the tickets raised
    const p1 = step(t, scenes[0].at);
    const tab = {x: mix(TAB.alone.x, TAB.x, p1), y: mix(TAB.alone.y, TAB.y, p1), k: TAB.k, n: scenes.filter(s => t >= s.pop).length};
    // the phones a mission is opened in: the phone (it comes in with the first mission of its run and goes as the cause after its last one comes), its person's face on its
    // island, and what is opened in it: each mission of the run from when it comes (the first: with the phone; the next: in over the one before, which stays under it until it
    // has come), the answer entered or not yet, its timer going on
    const phones = runs.map(run => {
      const op = prog(t, run.scenes[0].at, XF) * (1 - prog(t, nextAt(run.last), XF));
      if (op <= 0.001) return null;
      const panels = run.scenes.flatMap((s, j) => {
        const succ = run.scenes[j + 1];
        if (t < s.at || (succ && t >= succ.at + XF)) return [];
        return [{id: s.id, op: j ? prog(t, s.at, XF) : 1, step: t >= s.answer ? 1 : 0, timer: clock(s.base + Math.max(0, told.since(t, s.at)))}];
      });
      return {id: run.id, op, x: PHONE.x, y: PHONE.y, k: PHONE.k, face: {...FACE_AT, ...PEOPLE[run.who]}, panels};
    }).filter(Boolean);
    const sources = [], tickets = [], arrows = [], links = [];
    scenes.forEach((s, i) => {
      const out = 1 - prog(t, nextAt(i), XF), op = prog(t, s.at, XF) * out; // (a cause comes in over the one before, which goes as it comes)
      // the card the cause is on (`pill`: the delayed mission's timer, which goes on; null: the card's own, stopped)
      if (!s.panel && op > 0.001) sources.push({id: s.id, x: SOURCE.x, y: SOURCE.y - (s.part === 'ratings' ? SOURCE.rated : 0), k: SOURCE.k, op, pill: s.id === 'delays' ? clock(DELAYED + Math.max(0, told.since(t, s.at))) : null});
      if (t >= s.pop && out > 0.001) {
        tickets.push({id: `alert-${s.id}`, kind: s.id, x: CHAIN.right, y: CHAIN.y, k: CHAIN.k, pop: popped(t, s.pop), op: out, pill: clock(told.since(t, s.pop))});
        const a = after(t, s.pop) * out;
        if (a <= 0.001) return;
        // a card's arrow: level, out of the card's edge; a phone's: out of the phone's edge LEVEL WITH THE ANSWER that raised the ticket (`trigger`: the picture measures where it
        // is), straight into the ticket's left edge, which it never meets nearer than `INTO` px to a corner (`span`)
        if (s.panel) links.push({id: s.id, trigger: s.trigger, edge: PHONE.edge, pad: CHAIN.pad, to: CHAIN.right - CHAIN.pad, span: [CHAIN.y + INTO, CHAIN.y + CHAIN.h - INTO], level: MID.y, op: a});
        else arrows.push({id: s.id, from: [END + CHAIN.pad, MID.y], to: [CHAIN.right - CHAIN.pad, MID.y], op: a});
      }
    });
    return {tab, phones, sources, tickets, arrows, links};
  }

  return {
    words, layout, fps: CUT_FPS, B, captions, scenes: [], marks: st.marks, hand, title: st.title, ui: st.ui, seconds: told.realAt(B.total), frames: Math.ceil(told.realAt(B.total) * CUT_FPS),
    ...told, cursorAt, stateAt,
  };
}

// The cut made from these words (the same object for the same words: a few are kept)
export const makeExceptionsCut = cutMaker(build);
