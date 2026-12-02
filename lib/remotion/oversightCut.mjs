// Live Oversight, the Remotion cut (the user, 2026-11-11, having worked Increased Efficiency's and Improved Quality's over: "now do a variation in live oversight using the same way we did both
// previous videos, make sure to use remotion"; written, NOT played or rendered). It is the look `remotion` of lib/storyboardVariations.mjs on the board live-oversight-v2: on the All videos page
// that board then plays THIS film in Remotion's Player (components/StoryboardRemotionCut.jsx), and the Remotion project D:\Documents\Saas\videos renders it to an MP4 (composition LO-Cut). The art
// is components/remotion/OversightCut.jsx: the web app's own pages as the section's videos draw them (the Overview's Team Board with its mission details and its photo and video viewer, the Data
// Board, the Usage Report: components/OverviewScene.jsx, DataReport.jsx, UsageReport.jsx), set by THIS file as a function of the time, so a frame is the same in the Player and in a render.
//
// Told as the two films before it are (Increased Efficiency's Variation 7, Improved Quality's Variation 4):
//   - the words SLIDE (`story(words, {slide: true})`): the blue label comes in alone from the left, the white words are then written, the whole goes on to the right; the title is typed in place
//   - each thing is said as a BENEFIT in two or three words (the label) and one plain sentence on two lines, a subject that does something (`SAYS`). They are not the narration's words, which
//     the board's slides still say (lib/sections/live-oversight.mjs); "Execution Duration Is / Measured Per Mission" is Increased Efficiency's own sentence
//   - a title and its action: the action starts the moment the last word is written, and the words go `GONE` s after it has ended; words that only show something keep it `SHOW` s
//   - the CEO's rule (2026-11-09: "a tablet or a big board (planning, overview, reports): the words at the bottom"; 2026-10-20: big boards go edge to edge): this film is ONE big board, the web
//     window's whole 1600 px page across the picture, from its top to the band of the words; every sentence is in the band. Nothing moves the page: what changes is inside it
//   - what is only shown is outlined in yellow, as the board's videos have it since the CEO's review of 2026-10-20: the missions in a state as ROWS, from their number to that state's column,
//     with the column's title (open, claimed, closed); who performed and the duration as columns; the collected data, the report's statements and its flagged answers one after the other
//   - what is done is done by the cursor (`cursorPlan`, cutCore.mjs: the yellow hand, words first, out of the left of the words, gone after the last click of a run or before a clip plays): it
//     opens the mission, its photos, the next photo, closes them, plays the video, goes to Reports, back to the Overview and its History, searches the Name column, groups by person, goes to
//     the report, groups it by checkpoint and ticks Gallery View. It does not point at the outlines: they come by themselves
//   - one speed (a move 0.76 s on Easy Ease 70%), a change of page 0.3 s
// ONE thread: the same mission all the way, today's Storage Room Check: seen closed on the board, opened, its photos and its video, its measurements, the same measurements in the Data Board
// with the two that were flagged, its seven runs in History, by person, its proofs by checkpoint in the report, and the storage room day after day in the gallery.
// Pure: no React, no Remotion.
//
// THE TRAINING FILMS' RULES, APPLIED HERE (the user, 2026-11-23: "u see any new rules in training, like how the new phone is looking highlighting, take it all and apply it to
// operations ... do it for all operation videos"; written, NOT run, looked at or played). No word on the screen changed:
//   - THE TITLE is there from the first frame, underlined in yellow as the narrator reads it (`TITLE_WORDS.mark`, `st.title.still`)
//   - THE FILM ENDS ON A CLOSING TITLE, typed in the middle, never fading: the narration's own conclusion (`CLOSING_WORDS`; its id is the last sentence's, `visibility`, so its
//     narrator's line is the one it had). The gallery goes with the words before it
//   - THE BOARD'S STATES ARE HIGHLIGHTED EVERY DASHBOARD'S WAY (lib/remotion/boardCore.mjs says it whole): the Team Board comes in with its units COLLAPSED; the cursor opens ONE
//     unit, West Location: its team and its nine missions unfold, IN STEPS OF THREE, newest first (three Open, three Claimed, three Closed: `MISSIONS`, the film's own rows).
//     A state is THE WHOLE COLUMN, one outline from its title down to that unit's last mission, never a row across: Open; the list goes down three rows; Claimed, at the same
//     level; three rows again; Closed At; then, the list still, who performed (Claimed By) and the Duration. In a column the three timers of its step are green, the ones
//     under them orange or red. It was: every unit open, the list scrolled to the West Location, the missions in a state outlined as ROWS up to that state's column (the CEO's
//     way of 2026-10-20), who performed and the duration as columns down to the list's bottom
//   - so the Team Board, while it is Running, is the FILM'S OWN: the Overview's board the Training films draw (components/sections/MonitoringStage.jsx `OverviewBoard`: the
//     same chrome, the same columns) with these rows. The web app's own Overview (components/OverviewScene.jsx: every unit open, its own data) is still what gives the
//     mission's details and the photo and video viewer, drawn OVER the film's board with its own bars and table unseen, and it is the page again from the History view on
import {CUT_FPS, CUT_H, CUT_W, M, OUT, SLIDE, clamp, cursorPlan, cutMaker, prog, story, voiceOf} from './cutCore.mjs';
import {stairsOf} from './boardCore.mjs';
import {MOTION} from '../liveOversightStory.mjs';
import {POSITIONS_OF} from '../liveOversightData.mjs';

export {CUT_FPS, CUT_H, CUT_W};
export const OVERSIGHT_CUT_ID = 'LO-Cut'; // (its id in the Remotion project, and where its retyped words are kept: edits.cuts['LO-Cut'])
export const TITLE_WORDS = {lines: ['Remotely Monitor Operations', 'From Anywhere'], mark: {all: true, kind: 'underline'}}; // (every word underlined in yellow as the narrator gets to it: the Training films' title)
// the video proof's clip (the Overview's viewer plays it; components/ImprovedQualityPanels.jsx CLIP) and its length
export const CLIP = '/demo-quality/condition-report.mp4', REC = MOTION.rec;
export const RANGE = '09/22/2026 – 09/28/2026';
// The board: the web window's page, 1600 px wide, edge to edge, from the picture's top to the band of the words (its straight edge, y 744: .rc-band-shade)
export const BOARD = {w: CUT_W, h: 744};
const SEARCH = 'Storage Room Check'; // what is typed in the Name column's search

// ---- the words: {id: [label, lines]} (retyped: edits.cuts['LO-Cut'], lib/remotion/cutWords.mjs) ----
const SAYS = {
  rhythm: ['Live rhythm', ['Feel The Business Rhythm', 'In Real Time']],
  aging: ['Aging missions', ['Open Missions Show', 'How Long They Have Waited']],
  claimed: ['Work in progress', ['Claimed Missions Show', 'What Is Being Done Now']],
  completed: ['Completed work', ['Closed Missions Show', 'What Was Completed']],
  performed: ['Clear ownership', ['Every Mission Shows', 'Who Performed It']],
  duration: ['Measured execution', ['Execution Duration Is', 'Measured Per Mission']],
  details: ['Full detail', ['Any Mission Opens', 'To Its Details']],
  photos: ['Photo proof', ['Photos Are Retrieved', 'In One Click']],
  videos: ['Video proof', ['Videos Play', 'Right On The Board']],
  data: ['Collected data', ['Every Answer Collected', 'Is There To See']],
  dashboards: ['Live dashboards', ['Collected Data Feeds', 'Live Dashboards']],
  anomalies: ['Instant correction', ['Anomalies Are Flagged', 'For Instant Correction']],
  history: ['Stored history', ['Performance History', 'Is Always Stored']],
  byMission: ['By mission', ["Find Any Mission's", 'Past Runs']],
  byPerson: ['By person', ['See The Runs', 'Of Each Person']],
  byCheckpoint: ['By checkpoint', ['Compare Answers', 'Checkpoint By Checkpoint']],
  gallery: ['Gallery view', ['Proofs Line Up', 'In Gallery View']],
  evolution: ['Evolution over time', ['Managers Inspect How An Area', 'Evolves Over Time']],
  visibility: ['Constant visibility', ['Monitor Trends, Audit Conditions', '& Keep Constant Visibility']],
};

// THE CLOSING TITLE, typed like the opening one (the Training films' end): the narration's own conclusion (lib/sections/live-oversight.mjs), three lines. Its id is the last
// sentence's, `visibility` (retyped under it; its narrator's line under 'visibility:voice'); `SAYS.visibility`, the sentence it was in the band, is not drawn any more
export const CLOSING_WORDS = ['Remotely Monitor Trends', 'Audit Conditions', 'And Maintain Constant Visibility'];

// ---- THE FILM'S OWN TEAM BOARD, while it is Running (the rows of components/sections/MonitoringStage.jsx `OverviewBoard`, as data: a row is named by its id). The Overview ›
// Team Board, grouped by unit: its two units COLLAPSED (their counts of Open, Claimed and Closed missions); the cursor opens ONE, West Location: its team, Operations, and its
// nine missions, newest first (Triggered at, going down), IN STEPS OF THREE: three Open (only their Open timer, green, running), three Claimed (their Claimed timer, green,
// running; how long they had waited, orange or red), three Closed (both stopped, orange or red; their Duration gray, their Closed At). The first of the Closed ones is the
// film's own mission, today's Storage Room Check (Emily Carter, closed at 09:51 AM, as its details and History have it). The board's "now" is 10:10 AM. The columns are the
// product's Team Board's (components/OverviewScene.jsx RUNNING_COLUMNS: Position runs past the page's right edge) ----
export const BOARD_COLUMNS = [['name', 320], ['ref', 120], ['state', 120], ['triggered', 180], ['by', 135], ['open', 115], ['claimed', 115], ['duration', 115], ['closed', 180], ['type', 100], ['position', 130]];
const UNITS = [{id: 'main', label: 'Main Location', teams: 2, totals: {open: 4, claimed: 2, closed: 1}}, {id: 'west', label: 'West Location', teams: 1, totals: {open: 3, claimed: 3, closed: 3}}];
export const OPENED = 'west';   // the one unit the cursor opens
export const THREAD = 'storage'; // the mission the film follows: its row on this board is what the cursor opens
const DAY = '09/28/2026', g = t => [t, 'green'], or = t => [t, 'orange'], rd = t => [t, 'red'], o = t => [t, 'outline'], gr = t => [t, 'gray'];
const MISSIONS = [
  {id: 'equipment', name: 'Check equipment', state: 'Open', time: '10:07 AM', type: 'Task', open: g('00:03:10'), duration: o('00:03:10')},
  {id: 'review', name: 'Review daily tasks', state: 'Open', time: '10:06 AM', type: 'Task', open: g('00:04:10'), duration: o('00:04:10')},
  {id: 'work-area', name: 'Check work area', state: 'Open', time: '10:05 AM', type: 'Checklist', open: g('00:05:10'), duration: o('00:05:10')},
  {id: 'tidy', name: 'Tidy work area', state: 'Claimed', by: 'Michael Davis', time: '09:58 AM', type: 'Checklist', open: or('00:10:45'), claimed: g('00:01:25'), duration: o('00:12:10')},
  {id: 'customer', name: 'Clean customer area', state: 'Claimed', by: 'Sarah Wilson', time: '09:50 AM', type: 'Task', open: or('00:12:30'), claimed: g('00:07:40'), duration: o('00:20:10')},
  {id: 'update', name: 'Update task list', state: 'Claimed', by: 'James Miller', time: '09:37 AM', type: 'Task', open: rd('00:31:05'), claimed: g('00:02:05'), duration: o('00:33:10')},
  {id: THREAD, name: 'Storage Room Check', state: 'Closed', by: 'Emily Carter', time: '09:35 AM', type: 'Checklist', open: or('00:04:30'), claimed: or('00:11:48'), duration: gr('00:16:18'), closed: '09:51 AM'},
  {id: 'confirm', name: 'Confirm task completion', state: 'Closed', by: 'Sarah Wilson', time: '08:40 AM', type: 'Task', open: rd('00:36:05'), claimed: or('00:14:20'), duration: gr('00:50:25'), closed: '09:30 AM'},
  {id: 'files', name: 'Organize shared files', state: 'Closed', by: 'James Miller', time: '08:05 AM', type: 'Task', open: or('00:18:40'), claimed: rd('00:45:10'), duration: gr('01:03:50'), closed: '09:08 AM'},
];
const idsOf = state => MISSIONS.filter(m => m.state === state).map(m => m.id);
export const STEPS = {open: idsOf('Open'), claimed: idsOf('Claimed'), closed: idsOf('Closed')};
// The board's rows: every unit collapsed; `opened`: West Location's team and its missions under it (given unfolded: the film unfolds them by the clock, BoardParts `RowsFold`)
export function oversightRows(opened = false) {
  return UNITS.flatMap((u, index) => {
    const mine = opened && u.id === OPENED, unit = {kind: 'person', id: u.id, index, label: u.label, count: u.teams, totals: u.totals, open: mine};
    if (!mine) return [unit];
    return [unit, {kind: 'course', id: 'operations', index: 0, label: 'Operations', count: MISSIONS.length, plain: true, totals: u.totals, folded: false},
      ...MISSIONS.map((m, i) => ({kind: 'item', id: m.id, index: i, name: m.name, state: m.state, triggered: `${DAY} ${m.time}`, by: m.by ?? null, type: m.type, position: m.by ? POSITIONS_OF[m.by]?.[0] ?? null : null,
        closed: m.closed ? `${DAY} ${m.closed}` : null, open: m.open, claimed: m.claimed, duration: m.duration, folded: false}))];
  });
}

// ---- the speeds (Increased Efficiency's: lib/remotion/efficiencyRedo.mjs `QUICK`, `GONE`) ----
const QUICK = 1.3, TR = M / QUICK, GONE = 0.3; // a transition (the board coming in and going) is 30% faster than a move; words go 0.3 s after their action has ended
const SHOW = 1.1, EACH = 0.45;                 // what is only shown stays outlined this long; several outlines come this far apart
const PAGE = 0.3;                              // a change of page (a click in the top bar): the new page comes in over the old one
const EVOLVE = 4.2, TYPE = 0.9;                // the gallery scrolled through the week; the mission's name typed in the search
const ROWS_IN = 0.9, OPENED_IN = Math.max(M, ROWS_IN) + 0.1, RHYTHM = 1.0; // the rows of the unit that opens, one after the other (all in by then); it is open; its timers are seen running this long
const READ = lines => 0.8 + lines.join('').replace(/\s+/g, '').length / 18; // words with nothing under them: read

// ---- what the cursor presses and what is outlined, on the picture (each page says its name: data-rc-lo) ----
const on = (page, sel) => `[data-rc-lo="${page}"] ${sel}`, target = (page, key) => on(page, `[data-iq-target="${key}"]`);
// (the film's own board is the page "board": its rows are named by MonitoringStage's `OverviewBoard`: a unit's row person-<id>, a mission's name item-<id>. The web app's Overview,
// "overview", is over it while it is Running, its bars and its table unseen but in the same places: what the cursor presses in them it presses there)
const P = {
  unit: target('board', `person-${OPENED}`), name: target('board', `item-${THREAD}`), photo: target('overview', 'file-photo'), nextPhoto: target('overview', 'viewer-next'), close: on('overview', '.iq-mv-close'), video: target('overview', 'file-video'),
  reports: target('overview', 'nav-Reports'), overview: target('data', 'nav-Overview'), history: target('overview', 'view-History'),
  dots: target('overview', 'dots-name'), keyword: target('overview', 'kw-name'), apply: target('overview', 'apply-name'), groupBy: target('overview', 'board-group-by'), person: target('overview', 'board-group-Person'),
  usageGroup: target('usage', 'group-by'), checkpoint: target('usage', 'group-Checkpoint'), gallery: target('usage', 'gallery-view'), range: target('usage', 'date-range'),
};

// ---- the cut, made from its words ----
// words: {key: text}: a sentence's id, '<id>:kicker' or 'title' -> its lines ('\n'). -> the cut: its beats (`B`), its words (`captions`, `title`), its length (`seconds`, `frames`) and what
// follows the time: `stateAt` (the pages and what each shows, the film's own board), `boardMarksAt` (the board's columns outlined), `marksAt` (the others), `cursorAt`, `artAt`.
// What the NARRATOR says, line by line (the layout `NARRATOR`, the look `remotion-narrator`; the user, 2026-11-16: "for all videos add a narrator style voice over variation ... the same
// video just with a narrator behind it instead of reading what's on screen", as Increased Efficiency's Variation 10): the screen shows the same words, the voice talks to the viewer about
// what is shown, in the second person. A sentence stays as long as the narrator talks (the voice sets the pace: lib/remotion/cutCore.mjs `story`). Change a line here, or retype it on the
// Titles panel ('<id>:voice'), then make the voice again (`npm run gen:voice -- --layout narrator`). Written, NOT played.
// (THE WORDS THAT ARE THERE, WITH FILLERS ONLY: the user, 2026-11-23, "apply it to operations, with new voiceover without changing the words there maybe adding fillers": each
// line is its scene's own words in the website's narration (where the film added a scene: its on-screen sentence), made a spoken sentence with small words ("Managers can",
// "They can", "And", "Or"), as the user retyped Live Monitoring's; the title is read as written. It was a casual second-person script of mine.)
export const NARRATION = {
  title: "Remotely Monitor Operations From Anywhere",
  rhythm: "Managers can feel the business rhythm",
  aging: "They can see what missions are aging",
  claimed: "What missions are claimed",
  completed: "And what missions are completed",
  performed: "They can see who performed each mission",
  duration: "And the execution duration per mission",
  details: "They can review details per mission",
  photos: "They can retrieve the photos that were taken",
  videos: "And they can play the videos",
  data: "And see what data was collected",
  dashboards: "The data is collected in live dashboards",
  anomalies: "Anomalies are instantly flagged, for instant correction",
  history: "Performance history is stored",
  byMission: "Managers can search by mission",
  byPerson: "Or they can search by person",
  byCheckpoint: "Or they can search by checkpoint",
  gallery: "Or they can view it all in gallery view",
  evolution: "Managers can inspect how an area evolves over time",
  visibility: "They can remotely monitor trends, audit conditions, and maintain constant visibility.",
};
// `layout`: none, or `NARRATOR` (lib/remotion/cutCore.mjs): the same film with the narrator's voice
function build(words, {layout = null} = {}) {
  const st = story(words, {title: TITLE_WORDS, slide: true, ...voiceOf(OVERSIGHT_CUT_ID, layout, NARRATION)}), {B, captions, mark} = st;
  const {hand, click, leave, finish: handDone} = cursorPlan();
  const say = (id, at) => st.say(id, SAYS[id][0], SAYS[id][1], at);
  const next = c => st.next(c);                                       // the next sentence: once these words have gone, and the titles added after them have been said (cutCore `story`)
  const acted = (c, end) => { c.done = end; c.until = end + GONE; return c; };       // words with an action: they go `GONE` s after it has ended
  const shown = (c, at, n = 1) => { c.done = at + (n - 1) * EACH + 0.4; c.until = at + (n - 1) * EACH + SHOW + GONE; return c; }; // words that show n things outlined from `at`
  // the title is there from the first frame, its words underlined in yellow as the narrator reads it (the Training films' title)
  st.title.still = true;
  B.mark = 0.9;
  // the board's highlights, every dashboard's way (lib/remotion/boardCore.mjs): a column whole, from its title down to the opened unit's last mission, left to right, the list
  // going down three rows between two
  const stairs = stairsOf({shown, last: MISSIONS.at(-1).id});
  const each = (c, at, targets, pad = 5) => { shown(c, at, targets.length); targets.forEach((sel, i) => mark(at + i * EACH, c.until, [sel], pad)); }; // one after the other, all staying

  // 1 · the board: it comes in as the title goes, its units collapsed; once the words are written the cursor opens ONE, West Location (the toggle at the left of its name): its
  // team and its missions unfold, their timers running; the other stays collapsed
  B.board = B.titleOut + 0.15;
  const rhythm = say('rhythm', B.board + TR * 0.55);
  B.unit = click(Math.max(rhythm.written, B.board + TR), P.unit, {x: 0.05, y: 0.5});
  leave();
  acted(rhythm, B.unit + OPENED_IN + RHYTHM);
  // 2 · what the board says, a column at a time, left to right: Open (its three Open missions at the top of the unit); the list goes down three rows: Claimed, at the same
  // level; three rows again: Closed At; then, the list still, who performed (Claimed By) and the Duration
  const aging = say('aging', next(rhythm)); stairs.step(aging, aging.written, 'open', STEPS.open);
  const claimed = say('claimed', next(aging)); stairs.step(claimed, claimed.written, 'claimed', STEPS.claimed);
  const completed = say('completed', next(claimed)); stairs.step(completed, completed.written, 'closed', STEPS.closed);
  const performed = say('performed', next(completed)); stairs.step(performed, performed.written, 'by', STEPS.closed, {scroll: false});
  const duration = say('duration', next(performed)); stairs.step(duration, duration.written, 'duration', STEPS.closed, {scroll: false});
  // 3 · the mission: the cursor opens Storage Room Check (the first of the Closed ones, on the film's board), its details come in at the right
  const details = say('details', next(duration));
  B.open = click(details.written, P.name);
  leave(); // (a scene's last click: the cursor goes, it never waits for the next words)
  acted(details, B.open + M);
  // 4 · its photos: the cursor opens them, goes to the next one, closes the viewer
  const photos = say('photos', next(details));
  B.photo = click(photos.written, P.photo);
  B.nextPhoto = click(B.photo + M + 0.35, P.nextPhoto);
  B.photoClose = click(B.nextPhoto + 0.8, P.close);
  leave();
  acted(photos, B.photoClose + PAGE);
  // 5 · its video: the cursor opens it and it plays (no cursor then); the cursor closes it
  const videos = say('videos', next(photos));
  B.video = click(videos.written, P.video);
  leave();
  B.play = B.video + M;
  B.videoClose = click(B.play + REC + 0.1, P.close);
  leave();
  acted(videos, B.videoClose + PAGE);
  // 6 · the data it collected: the three measurements, one after the other
  const data = say('data', next(videos));
  each(data, data.written, ['height', 'width', 'length'].map(k => target('overview', `data-${k}`)), 3);
  // 7 · the Data Board: the cursor goes to Reports; the same three measurements, every answer listed
  const dashboards = say('dashboards', next(data));
  B.reports = click(dashboards.written, P.reports);
  leave();
  each(dashboards, B.reports + PAGE + 0.15, ['height', 'width', 'length'].map(k => target('data', `stmt-${k}`)));
  // 8 · the two answers that were out of range, flagged, each with the ticket it raised
  const anomalies = say('anomalies', next(dashboards));
  shown(anomalies, anomalies.written);
  mark(anomalies.written, anomalies.until, [target('data', 'anomaly-height'), target('data', 'anomaly-length')], 5);
  // 9 · history: the cursor goes back to the Overview, then to its History
  const history = say('history', next(anomalies));
  B.toOverview = click(history.written, P.overview);
  B.hist = click(B.toOverview + PAGE + 0.15, P.history);
  B.histSwitch = B.hist + 0.15; // (the table dips, then History is there)
  leave();
  acted(history, B.histSwitch + 0.6);
  // 10 · by mission: the Name column's menu, the mission's name typed in its search, Apply: only its runs are left
  const byMission = say('byMission', next(history));
  B.dots = click(byMission.written, P.dots);
  B.kw = click(B.dots + 0.3, P.keyword);
  B.apply = click(B.kw + TYPE + 0.1, P.apply);
  leave();
  acted(byMission, B.apply + 0.6);
  // 11 · by person: the toolbar's Group by, then Person: the runs under who closed each one
  const byPerson = say('byPerson', next(byMission));
  B.groupBy = click(byPerson.written, P.groupBy);
  B.person = click(B.groupBy + 0.3, P.person);
  leave();
  acted(byPerson, B.person + 0.7);
  // 12 · by checkpoint: the cursor goes to Reports (the Usage Report), opens its Group by, picks Checkpoint
  const byCheckpoint = say('byCheckpoint', next(byPerson));
  B.usage = click(byCheckpoint.written, P.reports);
  B.usageGroup = click(B.usage + PAGE + 0.15, P.usageGroup);
  B.checkpoint = click(B.usageGroup + 0.3, P.checkpoint);
  leave();
  acted(byCheckpoint, B.checkpoint + 0.7);
  // 13 · the gallery: the cursor ticks Gallery View, every proof opens as a picture; the week it covers outlined
  const gallery = say('gallery', next(byCheckpoint));
  B.gallery = click(gallery.written, P.gallery);
  leave();
  B.rows = B.gallery + 0.25;
  shown(gallery, B.rows + M);
  mark(B.rows + M, gallery.until, [P.range], 5);
  // 14 · the area over time: the gallery goes down through the week's photos of the storage room
  const evolution = say('evolution', next(gallery));
  B.evolve = evolution.written;
  acted(evolution, B.evolve + EVOLVE);
  // 15 · THE CLOSING TITLE: the gallery goes with the words before it, and the title is typed in the middle as the opening one is (`closing`); the film ends on it (`stays`)
  B.artOut = st.until(evolution);
  const visibility = st.say('visibility', '', CLOSING_WORDS, next(evolution) + 0.25);
  visibility.closing = true;
  visibility.stays = true;
  visibility.reads = true; visibility.until = visibility.written + READ(visibility.lines);
  B.end = st.last(visibility); // (with the added titles that follow no sentence)
  B.total = B.end - 0.15; // (the film's last frame is before these words would have gone)

  const told = st.finish();
  // the board comes in as the title goes and goes with the words before the closing title
  told.artAt = t => ({op: prog(t, B.board, TR) * (1 - prog(t, B.artOut, TR)), x: 0, y: 0});
  { const shade = told.shadeAt; told.shadeAt = t => shade(t) * (1 - prog(t, B.artOut, TR)); } // (no band's color under the closing title)
  const cursorAt = handDone();

  // ---- what the picture shows at `t` ----
  // the pages on: the one a click went to comes in over the one before in `PAGE` s -> [{page, op}], the one under first
  const PAGES = [{t: -Infinity, page: 'overview'}, {t: B.reports, page: 'data'}, {t: B.toOverview, page: 'overview'}, {t: B.usage, page: 'usage'}];
  function pagesAt(t) {
    let i = 0;
    while (i + 1 < PAGES.length && t >= PAGES[i + 1].t) i++;
    const op = i ? clamp((t - PAGES[i].t) / PAGE) : 1;
    return op < 1 && PAGES[i - 1].page !== PAGES[i].page ? [{page: PAGES[i - 1].page, op: 1}, {page: PAGES[i].page, op}] : [{page: PAGES[i].page, op: 1}];
  }
  // THE FILM'S OWN TEAM BOARD, the Overview's page while its view is Running (`on`: until History is there): whether West Location is opened and how far its rows have
  // unfolded, its timers `elapsed` s on, where its list is, the row of the mission whose details are open, and how far its table has dipped as the view goes to History
  function boardAt(t) {
    return {on: t < B.histSwitch, opened: t >= B.unit, fold: {open: prog(t, B.unit, M), rows: clamp((t - B.unit) / ROWS_IN)}, elapsed: Math.floor(Math.max(0, told.since(t, B.board))),
      scroll: stairs.scrollAt(t), selected: t >= B.open && t < B.reports + PAGE ? THREAD : null, dip: t >= B.hist ? clamp((t - B.hist) / 0.15) : 0};
  }
  // the Overview's frame (OverviewScene's): its view, the mission's details, the viewer, the Name column's menu, what History keeps, how it is grouped. (While the film's own
  // board is on, its bars and its table are not seen: only its details and its viewer are, over that board)
  function overviewAt(t) {
    const history = t >= B.histSwitch, typed = t < B.kw ? '' : SEARCH.slice(0, Math.round(SEARCH.length * clamp((t - B.kw) / TYPE)));
    const viewer = t >= B.video
      ? {kind: 'video', in: prog(t, B.video, M) * (1 - prog(t, B.videoClose, PAGE, OUT)), live: clamp(told.since(t, B.play), 0, REC), index: 0}
      : {kind: 'photo', in: prog(t, B.photo, M) * (1 - prog(t, B.photoClose, PAGE, OUT)), live: 0, index: t >= B.nextPhoto ? 1 : 0};
    return {
      view: history ? 'History' : 'Running', historyDip: clamp((t - B.hist) / 0.15) * (1 - prog(t, B.histSwitch, 0.3, OUT)),
      scroll: 0, time: Math.floor(Math.max(0, told.since(t, B.board))),
      drawer: t < B.reports + PAGE ? prog(t, B.open, M) : 0, viewer, // (the details go with the page, at the click on Reports)
      menu: t >= B.dots && t < B.apply ? {col: 'name', kw: typed} : null, filter: t >= B.apply ? {name: SEARCH} : null,
      group: t >= B.person ? 'Person' : 'Unit', groupMenu: t >= B.groupBy && t < B.person,
    };
  }
  // the Usage Report: its Group by and its menu, Gallery View, how far its pictures are open, how far down it is
  function usageAt(t) {
    return {groupBy: t >= B.checkpoint ? 'Checkpoint' : 'Unit', menu: t >= B.usageGroup && t < B.checkpoint ? prog(t, B.usageGroup, 0.25, OUT) : 0,
      web: {gallery: t >= B.gallery, scroll: prog(t, B.evolve, EVOLVE)}, rows: prog(t, B.rows, M)};
  }
  const stateAt = t => ({pages: pagesAt(t), board: boardAt(t), overview: overviewAt(t), usage: usageAt(t)});

  return {
    words, layout, fps: CUT_FPS, B, captions, scenes: [], marks: st.marks, hand, title: st.title, ui: st.ui, seconds: told.realAt(B.total), frames: Math.ceil(told.realAt(B.total) * CUT_FPS),
    ...told, cursorAt, stateAt, boardMarksAt: stairs.marksAt, // (it said `mobileBoard: false` until the mobile film was laid out for the vertical picture, 2026-11-23: its board is now the smaller card there, and what the cursor presses is on the mobile film's own cards: components/remotion/OversightMobile.jsx)
  };
}

// The cut made from these words (the same object for the same words: a few are kept)
export const makeOversightCut = cutMaker(build);
