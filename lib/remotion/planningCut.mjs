// Precision Planning, the Remotion cut (the user, 2026-11-12, after Live Oversight's: "do next ones dynamic auditing and precision planning ... using remotion and same style as increased effeciency";
// written, NOT played or rendered). It is the look `remotion` of lib/storyboardVariations.mjs on the board precision-planning-v2: on the All videos page that board then plays THIS film in Remotion's
// Player (components/StoryboardRemotionCut.jsx), and the Remotion project D:\Documents\Saas\videos renders it to an MP4 (composition PP-Cut). The art is components/remotion/PlanningCut.jsx: the web
// app's Overview, Personal Board, Timeline page as the section's videos draw it (components/sections/PlanningStage.jsx), set by THIS file as a function of the time.
//
// Told as Live Oversight's, Dynamic Auditing's, Increased Efficiency's Variation 7 and Improved Quality's Variation 4 are (lib/remotion/oversightCut.mjs says why, at its top):
//   - the words SLIDE (`story(words, {slide: true})`): the blue label alone from the left, the white words written, the whole goes on to the right; the title is typed in place
//   - NEVER MORE THAN TWO LINES of words on top of each other (the user, 2026-11-12: "always no more than two sentences on top of eachother (rewrite it if it's too long)"): a label (two or three
//     words) and a sentence of two short lines (`SAYS`); the narration's four-line closing words are told in two. They are not the narration's, which the board's slides still say
//     (lib/sections/precision-planning.mjs). When words are retyped, the first letter of each word is a capital (lib/remotion/cutWords.mjs `titleCase`)
//   - the action starts the moment the last word is written, and the words go `GONE` s after it has ended; words that only show something keep it `SHOW` s
//   - the CEO's rule (2026-10-20: big boards go edge to edge; planning is one of them; the words at the bottom): ONE page, 1600 px across the picture from its top to the band, every sentence in the
//     band. Nothing moves the page: rows fold open, the list scrolls to the team
//   - what is only shown is outlined in yellow; what is done is done by the cursor (opens the location, the team, the number 1, the second team)
//   - one speed (a move 0.76 s on Easy Ease 70%)
// ONE thread: the Restroom Cleaning mission and its team (Operations), from the list of locations to the schedules of two teams. Pure: no React, no Remotion.
import {CUT_FPS, CUT_H, CUT_W, M, SLIDE, cursorPlan, cutMaker, prog, story, voiceOf} from './cutCore.mjs';
import {scrollAt} from './auditingCut.mjs';

export {CUT_FPS, CUT_H, CUT_W};
export const PLANNING_CUT_ID = 'PP-Cut'; // (its id in the Remotion project, and where its retyped words are kept: edits.cuts['PP-Cut'])
// THE TITLE AND THE CLOSING TITLE HAVE THE TRAINING FILMS' FORM (the user, 2026-11-23: "u see any new rules in training ... take it all and apply it to operations"; written, NOT
// looked at or played): the title is there from the first frame and underlined in yellow word by word with the voice (`mark`, `st.title.still`); the film ends on a closing title,
// typed in the middle, never fading (`CLOSING_WORDS`: the narration's own closing words, said under the id `conclusion`). No word of the title changed.
export const TITLE_WORDS = {lines: ['Planning Dashboards', 'Optimize Workload Distribution'], mark: {all: true, kind: 'underline'}};
export const CLOSING_WORDS = ['Planning Dashboards', 'Optimize Work Distribution', 'No Team Is Ever Overloaded', 'Or Underutilized'];
export const BOARD = {w: CUT_W, h: 744}; // the page, edge to edge, from the picture's top to the band of the words (its straight edge, y 744)

// ---- the words: {id: [label, lines]} (retyped: edits.cuts['PP-Cut'], lib/remotion/cutWords.mjs). The label two or three words, the sentence two short lines, never more ----
const SAYS = {
  units: ['Units and locations', ['The Organization Is Divided', 'Into Units Or Locations']],
  teams: ['Teams', ['Each Location Holds', 'Its Own Teams']],
  distribution: ['Workload by hour', ['Each Team’s Workload Is', 'Spread Over Time']],
  missions: ['Scheduled missions', ['Open A Team To See', 'Its Scheduled Missions']],
  specific: ['Set times', ['A Mission Can Occur', 'At Specific Times']],
  recurring: ['Recurring', ['A Mission Can Recur', 'Within Time Intervals']],
  summary: ['Hourly counts', ['Each Number Is', 'A Run In That Hour']],
  multiple: ['Many teams', ['One Mission Can Be', 'Scheduled For Many Teams']],
  custom: ['Custom schedules', ['Every Team Customizes', 'Its Own Schedule']],
  conclusion: ['Balanced workload', ['No Team Is Overloaded', 'Or Underutilized']],
};

// ---- the speeds (Increased Efficiency's) ----
const QUICK = 1.3, TR = M / QUICK, GONE = 0.3;
const SHOW = 1.1, EACH = 0.45;
const READ = lines => 0.8 + lines.join('').replace(/\s+/g, '').length / 18;

// ---- what the cursor presses and what is outlined (the page says its name: data-rc-pl) ----
const tg = key => `[data-rc-pl="page"] [data-iq-target="${key}"]`, WIN = '[data-rc-pl="page"] .sec-scroll'; // (an outline is cut to the list's window when the list scrolls)
const P = {unit: tg('row-unit'), ops: tg('row-ops'), kitchen: tg('row-kitchen')};
const HOURS = id => `${tg(`mission-${id}`)} .sec-pl-hours`; // (a mission's 24 hours with the count in each)
const TOGGLE = {x: 0.03, y: 0.5}; // (a row is pressed at its left, where its toggle is)

// ---- the cut, made from its words ----
// words: {key: text}: a sentence's id, '<id>:kicker' or 'title' -> its lines ('\n'). -> the cut: its beats (`B`), its words (`captions`, `title`), its length (`seconds`, `frames`) and what
// follows the time: `stateAt` (what is open and where the list is), `marksAt`, `cursorAt`, `artAt`.
// What the NARRATOR says, line by line (the layout `NARRATOR`, the look `remotion-narrator`; the user, 2026-11-16: "for all videos add a narrator style voice over variation ... the same
// video just with a narrator behind it instead of reading what's on screen", as Increased Efficiency's Variation 10): the screen shows the same words, the voice talks to the viewer about
// what is shown, in the second person. A sentence stays as long as the narrator talks (the voice sets the pace: lib/remotion/cutCore.mjs `story`). Change a line here, or retype it on the
// Titles panel ('<id>:voice'), then make the voice again (`npm run gen:voice -- --layout narrator`). Written, NOT played.
// (THE WORDS THAT ARE THERE, WITH FILLERS ONLY: the user, 2026-11-23, "apply it to operations, with new voiceover without changing the words there maybe adding fillers": each
// line is its scene's own words in the website's narration (where the film added a scene: its on-screen sentence), made a spoken sentence with small words ("Managers can",
// "They can", "And", "Or"), as the user retyped Live Monitoring's; the title is read as written. It was a casual second-person script of mine.)
export const NARRATION = {
  title: "Planning Dashboards Optimize Workload Distribution",
  units: "An organization can be divided into units, or locations",
  teams: "Departments, or teams, exist within units or locations",
  distribution: "The workload for each team can be distributed over time",
  missions: "Expanding the team view shows what missions are scheduled",
  specific: "A mission can be planned to occur at specific times",
  recurring: "Or a mission can be planned to recur within time intervals",
  summary: "Managers can expand to view a summary of a mission's schedule",
  multiple: "The same mission can be scheduled for multiple teams",
  custom: "And for each team, a mission's schedule can be customized",
  conclusion: "Planning dashboards optimize work distribution, so no team is ever overloaded, or underutilized.",
};
// `layout`: none, or `NARRATOR` (lib/remotion/cutCore.mjs): the same film with the narrator's voice
function build(words, {layout = null} = {}) {
  const st = story(words, {title: TITLE_WORDS, slide: true, ...voiceOf(PLANNING_CUT_ID, layout, NARRATION)}), {B, captions, mark} = st;
  const {hand, click, leave, finish: handDone} = cursorPlan();
  const say = (id, at) => st.say(id, SAYS[id][0], SAYS[id][1], at);
  const next = c => st.next(c);                                       // the next sentence: once these words have gone, and the titles added after them have been said (cutCore `story`)
  const acted = (c, end) => { c.done = end; c.until = end + GONE; return c; };       // words with an action: they go `GONE` s after it has ended
  const shown = (c, at, n = 1) => { c.done = at + (n - 1) * EACH + 0.4; c.until = at + (n - 1) * EACH + SHOW + GONE; return c; };
  const outline = (c, at, targets, pad = 5) => { shown(c, at, targets.length); targets.forEach((sel, i) => mark(at + i * EACH, c.until, [sel], pad, WIN)); }; // one after the other, all staying

  // 1 · the page comes in as the title goes: the locations, outlined
  // the title is there from the first frame, its words underlined in yellow as the narrator reads it
  st.title.still = true;
  B.mark = 0.9;
  B.board = B.titleOut + 0.15;
  const units = say('units', B.board + TR * 0.55);
  outline(units, Math.max(units.written, B.board + TR), [tg('units-block')]);
  // 2 · the cursor opens the location: its teams, outlined
  const teams = say('teams', next(units));
  B.unit = click(teams.written, P.unit, TOGGLE);
  leave();
  outline(teams, B.unit + M + 0.1, [tg('teams-block')]);
  // 3 · each team's workload by the hour, outlined
  const distribution = say('distribution', next(teams));
  outline(distribution, distribution.written, [tg('distribution')], 3);
  // 4 · the cursor opens the team: the list goes to it, its missions, outlined
  const missions = say('missions', next(distribution));
  B.ops = click(missions.written, P.ops, TOGGLE);
  leave();
  outline(missions, B.ops + M + 0.1, [tg('missions-ops')]);
  // 5 · a mission at set times, 6 · a mission that recurs: outlined
  const specific = say('specific', next(missions));
  outline(specific, specific.written, [tg('mission-opening')]);
  const recurring = say('recurring', next(specific));
  outline(recurring, recurring.written, [tg('mission-restroom-ops')]);
  // 7 · the counts: the number in each hour a mission occurs, outlined (the real page has no box that sums a schedule up: the user, 2026-11-12, of the stage's: "this UI doesn't exist in real
  // software", so it is not drawn here (`bare` leaves it out) and nothing is pressed)
  const summary = say('summary', next(recurring));
  outline(summary, summary.written, [HOURS('restroom-ops')], 3);
  // 8 · the same mission in two teams: the cursor opens the second team, both missions outlined
  const multiple = say('multiple', next(summary));
  B.kitchen = click(multiple.written, P.kitchen, TOGGLE);
  leave();
  outline(multiple, B.kitchen + M + 0.1, [tg('mission-restroom-ops'), tg('mission-restroom-kitchen')]);
  // 9 · each team's own schedule: the hours of each, one after the other
  const custom = say('custom', next(multiple));
  outline(custom, custom.written, [HOURS('restroom-ops'), HOURS('restroom-kitchen')], 3);
  // 10 · the closing words: read, then the words go, then the page
  // THE CLOSING TITLE: the picture goes with the words before it, and the title is typed in the middle as the opening one is (`closing`); the film ends on it (`stays`)
  B.artOut = st.until(custom);
  const conclusion = st.say('conclusion', '', CLOSING_WORDS, next(custom) + 0.25);
  conclusion.closing = true;
  conclusion.stays = true;
  conclusion.reads = true; conclusion.until = conclusion.written + READ(conclusion.lines);
  B.end = st.last(conclusion);
  B.total = B.end - 0.15; // (the film's last frame is before these words would have gone)

  const told = st.finish();
  told.artAt = t => ({op: prog(t, B.board, TR) * (1 - prog(t, B.artOut, TR)), x: 0, y: 0});
  { const shade = told.shadeAt; told.shadeAt = t => shade(t) * (1 - prog(t, B.artOut, TR)); } // (no band's color under the closing title)
  const cursorAt = handDone();

  // ---- what the picture shows at `t`: how far each row is open (0 to 1), the schedule boxes, where the list is scrolled ----
  const SCROLL = [{t: -Infinity, key: 'top'}, {t: B.ops, key: 'team-ops'}];
  function stateAt(t) {
    return {unit: prog(t, B.unit, M), ops: prog(t, B.ops, M), kitchen: prog(t, B.kitchen, M), scroll: scrollAt(SCROLL, t)};
  }

  return {
    words, layout, fps: CUT_FPS, B, captions, scenes: [], marks: st.marks, hand, title: st.title, ui: st.ui, seconds: told.realAt(B.total), frames: Math.ceil(told.realAt(B.total) * CUT_FPS),
    ...told, cursorAt, stateAt,
  };
}

// The cut made from these words (the same object for the same words: a few are kept)
export const makePlanningCut = cutMaker(build);
