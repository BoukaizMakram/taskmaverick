// Monitoring Live, a website video (the user, 2026-12-05, with the narration of November 25 (4): "do all the videos from Risk Prevention to Knowledge Continuity, and put
// them in website"; written, both voices made (Marie); LOOKED AT AS STILLS made with no site running, so WITHOUT its outlines, column marks and cursor, which were only
// checked as data: the motion look every 2 s and at every changeover, the narrator's telling every 4 s, the vertical film every 4.4 s, the plain film at 13 moments; NOT
// played in motion, listened to or rendered). A SECOND PASS the same day (the main session's six points, looked at as stills the same way in the motion look, the narrator's
// telling and the vertical film): every list goes down to the page's end (fourteen locations; ten missions in the one that is open); the motion look's camera goes in on
// the History and on the Usage Report's table; a tab's old rows go over the new ones (never an empty table); the live dashboard beside the tablet is as tall as it, a row a
// mission, there as it comes; the report's fixed totals agree with this film's rows. The seventh
// film of the page Website videos (/storyboard?video=website-videos), a film-only board, `website-monitoring`. The art is components/remotion/MonitoringWebCut.jsx: the
// product's own pieces, set by THIS file as a function of the time, so a frame is the same in the Player and in a render. Told as the website films are (Certification
// Tracking's plan is the model of this file, Auditing Effectively's of its rules).
//
// THE NARRATOR SAYS THE USER'S SCRIPT, WORD FOR WORD (`NARRATION`: the narration's section "Monitoring Live", twelve lines; its long list of what a report shows is said as
// TWO sentences, split after "each Mission performed by person": `reports`, `records`; no word is changed or dropped). There is NO step line of mine (`STEP_LINES` is empty):
// every page is named by the script itself before anything on it is pressed ("Live Dashboards ...", "They can retrieve extensive reports ...").
//
// ONE ORGANIZATION ALL THE WAY: its locations (West Location is the one that is opened everywhere), West Location's team Operations, its people (Ben R, the film's person,
// Leo T, Carla M, Anna F; Dan K the manager). What Ben R is doing on the Team Board (Opening Checklist), the Storage Room Check he closed, his survey of 09/23 and the
// Exposed Wiring ticket are the same things on every board and in the report.
//
// WHOSE WAY EACH SCENE IS (a scene an old film has is shown that film's way, with its pieces):
//   1 title       · "From anywhere, managers can keep a finger on the pulse of their business": the opening title, there from the first frame, underlined as it is read.
//                   The motion look: a drawing round it with no words (`pulse`: the business's sites over it, a heartbeat drawn under it into the manager's phone)
//   2 dashboards  · "Live Dashboards provide them with constant visibility into every aspect of operations". LIVE OVERSIGHT'S WAY: the web app's Overview edge to edge over
//                   the band, every location collapsed (MonitoringStage `OverviewBoard`, the board every dashboard film draws); "visibility": its boards' tabs, outlined
//                   together (every aspect: Team Board, Personal Board, the ticket boards ...); "operations": the cursor opens West Location, its missions unfold
//                   (three Open, three Claimed, three Closed: the dashboards' steps of three, boardCore; then a fourth Closed one). NO WHITE BLANK SPACE on a board:
//                   fourteen locations, so the list goes down to the page's end closed (the last one cut by the band's edge) as it does with one open. The motion look: a DRAWN scene first (`live`: the manager's
//                   screen, a blue disc, and four live windows fanning out round it, actions, trainings, risks, breaks); the camera goes INTO the disc, whose blue is the
//                   next backdrop, and the Overview rises as a window
//   3 actions     · "They can see what actions are being performed, for how long, and by who". THE DASHBOARDS' WAY (boardCore, BoardParts: one location opened, a column
//                   outlined WHOLE from its title down to that location's last mission, one column at a time, never a row): "actions" the Name column, "how long" the
//                   Claimed column (its timers run), "who" Claimed By. THE WORDS' ORDER DECIDES the columns' order here (Name, Claimed, Claimed By: the last is at the left
//                   of the one before; the product's columns are not reordered)
//   4 trainings   · "What trainings are being performed, for how long, and by who". LIVE MONITORING'S WAY: lessons live on the PERSONAL BOARD (never the Course board);
//                   the cursor presses its tab as line 3's words go and the board is there, West Location already open, as the sentence starts: the same three columns
//   5 risks       · "What risks were identified, when, and by who" (past tense: a record). RISK & LIABILITY'S WAY, its own page: the report "HR Survey Records"
//                   (components/sections/RiskStage.jsx in its `bare` way; the mobile film: its own card, RiskRecordsCard), ALREADY OPEN on Ben R's survey of 09/23 as the
//                   sentence starts (the cursor pressed Reports as line 4's words went); "risks": the answers' Response column (No, Yes, No: his Yes to "Have you
//                   witnessed any discrimination?"); "when": THE REPORT'S TRIGGERED COLUMN, whole, from its title down to his last row (the user, 2026-12-06, with a picture of the
//                   product's column: "when we say when highlight (u need to add the column triggered for dates) the triggered column"; RiskStage `state.triggered`;
//                   it was the survey's name); "who": his name. A vertical block, a column, a name: never a row
//   6 breaks      · "What breaks are being taken, what breaks are pending, and what breaks were completed". MEAL & REST BREAKS' WAY: Overview › Team Board, grouped by
//                   team, the Break Board's team open on its ten breaks (that film's own names); "taken" the Claimed column, "pending" the Open column, "completed"
//                   Closed At, each whole, at its word (the words' order again: Claimed before Open)
//   7 durations   · "They can assess the duration of every Training, Task, Checklist, Audit, Survey, and Ticket". The board's History (the cursor pressed History):
//                   West Location open on SIX missions, one of each type, in the words' order (then the four before them: the list goes down to the page's end);
//                   "duration": the Duration column, whole; then each type's own duration AT ITS WORD, one cell at a time going down (the list is said with a short
//                   pause between its items: `[pause 0.3]`, so each is seen).
//                   THE HISTORY HAS FIVE COLUMNS ONLY, Name, Type, Open, Claimed, Duration, AND A PHONE STANDS IN THE PAGE'S EMPTY ROOM AT ITS RIGHT (the user, 2026-12-06:
//                   "here show column called Type for the type of mission, so better if we have name, type, open, claimed and duration and nothing else, and on the right
//                   of the board in empty space show a phone with each mission opens up when mentioning it with content"): `HIST_FIVE`; the product's phone over the
//                   page (`HIST_PHONE`: Automated Certification's way, a layer above the page), its board on the six closed missions of the day; AT EACH WORD THAT
//                   MISSION OPENS IN IT WITH ITS CONTENT (`OPENED`: the product's own screens, a lesson's `LessonMission`, the sections' `Panel`; its header its type,
//                   closed: gray pill, timers frozen, its times the row's Claimed and Duration, its name and person the row's), the one before going as it comes, and
//                   ITS ROW IS THE ONE PICKED on the board (the product's picked-row tint) with its Duration outlined. No cursor in the scene, no camera on it (the
//                   page stays edge to edge: board and phone are both whole)
//   8 reports     · "They can retrieve extensive reports, showing unprecedented detail on each location within an organization, each Team within a Location, each person
//                   within a Team, each Mission performed by person". LIVE OVERSIGHT'S USAGE REPORT (components/UsageReport.jsx, with this film's own rows under it, as
//                   Auditing Effectively has its own), opened LEVEL BY LEVEL as Reporting & AI's and Training Innovation's reports are: the cursor opens West Location at
//                   "location", Operations at "Team", Ben R at "person", his Storage Room Check at "Mission". Nothing is outlined: what is pressed is seen. The
//                   motion look: the camera goes IN on the report's table as the first level opens (its sidebar out at the left, its bars out over the picture) and
//                   stays there for the record of line 9, out again as the page goes
//   9 records     · "Each answer provided in a Checklist, Survey or Test, each photo or video collected, each training performed, each ticket created, and resolution
//                   provided". AUDITING EFFECTIVELY'S RECORD: the mission is open on the product's STATEMENTS table and its pictures (nothing is opened under this
//                   sentence); "answer": the statements' Response column; "photo or video": its pictures and its video; the list goes up; "training": Ben R's Fire
//                   Safety; "ticket": Exposed Wiring; "resolution": that ticket's Response. One thing a clause
//   10 value      · "This level of detail is valuable to demonstrate compliance, to pass regulatory audits, to demonstrate standards, to reduce insurance costs, to
//                   demonstrate due care, and to defend against malicious claims": an IDEA, DRAWN (Training Innovation's `MotionUseful` is its model): a deck of records
//                   at the left; at each of the six reasons a record flies to that reason's card, which then resolves (a green check). Every telling has it
//   11 intrusive  · "Collecting such detailed intelligence has traditionally been intrusive and disruptive": THE OLD WAY, DRAWN: three people at work, their work
//                   moving; a clipboard comes down among them; "intrusive": a question lands on each and their work stops; "disruptive": all of it gray, struck, falling
//   12 seamless   · "Taskmaverick does it seamlessly, while guiding teams to act on time, and with precision". THE PRODUCT, TRAINING INNOVATION'S AND INCREASED
//                   EFFICIENCY'S WAY: the team's tablet at work (MotionBoard `MotionTablet`), a team at its left taking the missions in straight lines and sitting on
//                   them (sectionCore `crewAt`, SectionParts `Crew`), and at its right the data collecting itself: a LIVE DASHBOARD as tall as the tablet, a row a
//                   mission of its board (`FEED`), all there as it comes, with the tablet's own timers; each move is written on its row the moment the mission lands
//                   (its state, who, its execution time). The board's timers run fast while they work (a time is being captured: the user's rule of 2026-12-05)
//   13 conclusion · "The data collected can be fed into Ai models to optimize operations and improve decisions": the closing title, typed in the middle (it writes "AI"),
//                   under the logo in the motion look; it never fades
// Pure: no React, no Remotion.
import {CURSOR, CUT_FPS, CUT_H, CUT_W, FIT, M, SAID, bezier, clamp, cursorPlan, cutMaker, prog, story, voiceOf, TIGHT} from './cutCore.mjs';
import {cutVoiceMeasured, cutVoiceSeconds} from './cutVoice.mjs';
import {voiceClock} from './efficiencyVoice.mjs';
import {CREW, DEVICE, TR, XF, crewAt, fastClock, on, popped, tellers, tg} from './sectionCore.mjs';
import {stairsOf} from './boardCore.mjs';
import {WHOLE as FULL_VIEW, WINDOW, WINDOW_LOW, about} from './motionCore.mjs'; // (the motion look's camera: `motionLook`)

export {CUT_FPS, CUT_H, CUT_W};
export const MONITORING_WEB_BOARD = 'website-monitoring'; // the board it is kept under (its variations, comments, retyped words: content/storyboard/website-monitoring.json)
export const MONITORING_WEB_CUT_ID = 'ML-Cut';            // its id in the Remotion project, and where its retyped words are kept: edits.cuts['ML-Cut']
// the title: the script's first line, in two lines, every word underlined as the narrator reads it
export const TITLE_WORDS = {lines: ['From Anywhere, Managers Can Keep', 'A Finger On The Pulse Of Their Business'], mark: {all: true, kind: 'underline'}};
export const BOARD = {w: CUT_W, h: 744}; // a web page, edge to edge, from the picture's top to the band of the words (its straight edge, y 744)

// ---- the words of the film told without the narrator: {id: [label, lines]}, a label of two or three words, a sentence of two short lines (retyped: edits.cuts['ML-Cut']) ----
export const SAYS = {
  dashboards: ['Live dashboards', ['Constant Visibility Into', 'Every Aspect Of Operations']],
  actions: ['Actions', ['What Is Being Performed,', 'For How Long, And By Who']],
  trainings: ['Trainings', ['What Is Being Learned,', 'For How Long, And By Who']],
  risks: ['Risks', ['What Was Identified,', 'When, And By Who']],
  breaks: ['Breaks', ['Being Taken, Pending,', 'And Completed']],
  durations: ['Durations', ['How Long Every Type', 'Of Mission Takes']],
  reports: ['Extensive reports', ['Each Location, Team,', 'Person And Mission']],
  records: ['Every record', ['Answers, Photos, Videos,', 'Trainings And Tickets']],
  value: ['Proof on record', ['Detail That Stands Up', 'To Audits And Claims']],
  intrusive: ['The old way', ['Collecting It Used To Be', 'Intrusive And Disruptive']],
  seamless: ['Seamless', ['Collected While Teams', 'Act On Time, With Precision']],
};
// the closing title (the script's last line; it writes "AI"), typed like the opening one; its id is `conclusion` (the narrator's line under 'conclusion:voice')
export const CLOSING_WORDS = ['The Data Collected Can Be Fed', 'Into AI Models To Optimize', 'Operations And Improve Decisions'];
// WHAT THE NARRATOR SAYS: THE USER'S SCRIPT, WORD FOR WORD (the narration of November 25 (4), its section "Monitoring Live"). The document writes two of its lines as lists:
// each is said as a sentence, its items in the document's order; the long one is two sentences, split after "each Mission performed by person". A "[pause]" is a break in the
// voice, never on the screen (lib/remotion/efficiencyVoice.mjs). Change a line here or in the script box over the video ('<id>:voice'), then make its voice
// (`npm run gen:voice -- --video website-monitoring --layout narrator`). The voice is sent "Ai" as the script writes it
export const NARRATION = {
  title: 'From anywhere, managers can keep a finger on the pulse of their business',
  dashboards: 'Live Dashboards provide them with constant visibility into every aspect of operations',
  actions: 'They can see what actions are being performed, for how long, and by who',
  trainings: 'What trainings are being performed, for how long, and by who',
  risks: 'What risks were identified, when, and by who',
  breaks: 'What breaks are being taken, what breaks are pending, and what breaks were completed',
  durations: 'They can assess the duration of every Training, [pause 0.3] Task, [pause 0.3] Checklist, [pause 0.3] Audit, [pause 0.3] Survey, [pause 0.3] and Ticket',
  reports: 'They can retrieve extensive reports, showing unprecedented detail on each location within an organization, each Team within a Location, each person within a Team, each Mission performed by person',
  records: 'Each answer provided in a Checklist, Survey or Test, each photo or video collected, each training performed, each ticket created, and resolution provided',
  value: 'This level of detail is valuable to demonstrate compliance, to pass regulatory audits, to demonstrate standards, to reduce insurance costs, to demonstrate due care, and to defend against malicious claims',
  intrusive: 'Collecting such detailed intelligence has traditionally been intrusive and disruptive',
  seamless: 'Taskmaverick does it seamlessly, while guiding teams to act on time, and with precision',
  conclusion: 'The data collected can be fed into Ai models to optimize operations and improve decisions',
};
// (no step line of mine in this film: every page is named by the script before anything on it is pressed. A flag a line, should one be added)
export const STEP_LINES = {};

// ---- THE MOTION LOOK's words (`MOTION_LAYOUT`): each sentence's KEY WORDS, the part that matters between two `*` (retyped as every key words are, '<id>:key'). THEY ARE THE
// WORDS BEING SAID (the CEO, 2026-12-02): a part of the narrator's line, in his words and their order; a long line's words CHANGE as he goes on (`steps` in `motionLook`).
// One line of at most 46 letters, under the art ----
export const MOTION_LAYOUT = 'narrator-motion';
const MOTION_WORDS = {
  dashboards: ['*Live Dashboards*'],
  actions: ['What *Actions* Are Being Performed'],
  trainings: ['What *Trainings* Are Being Performed'],
  risks: ['What *Risks* Were Identified'],
  breaks: ['What Breaks Are *Being Taken*'],
  durations: ['They Can Assess *The Duration*'],
  reports: ['They Can Retrieve *Extensive Reports*'],
  records: ['Each *Answer* Provided'],
  value: ['This Level Of Detail Is *Valuable*'],
  intrusive: ['Traditionally *Intrusive And Disruptive*'],
  seamless: ['Taskmaverick Does It *Seamlessly*'],
};
const MOTION_EM = {title: ['Anywhere', 'Pulse'], conclusion: ['AI', 'Models', 'Optimize', 'Improve']};

// ---- the people (components/sections/parts.jsx AVATAR) ----
export const PEOPLE = {ben: 'Ben R', leo: 'Leo T', carla: 'Carla M', anna: 'Anna F', dan: 'Dan K'};
export const PERSON = 'ben'; // the film's person: the row that opens in the records, the person the report goes down to

// ---- THE OVERVIEW'S BOARDS (the rows of components/sections/MonitoringStage.jsx `OverviewBoard`, as data: a row is named by its id). FOUR of them, one at a time on the same
// page, each the board its sentence is about; every group one row, the one that is opened with its missions right under it IN STEPS OF THREE, newest first (three Open,
// three Claimed, three Closed: lib/remotion/boardCore.mjs), the last board six closed missions, one of each type; AFTER those, what else that location did (a fourth Closed
// mission, the History's four older ones), so that every board's rows go down to the page's end: 14 rows, the last one, a closed location, cut by the band's edge (the user's
// rule for a dashboard in a film: "no white blank space"). Their "now" is 09:10 AM. `short`: a name on the mobile
// film's smaller board (components/remotion/CompactBoard.jsx: one line, about 15 letters) ----
export const RUN_COLUMNS = [['name', 320], ['ref', 120], ['state', 120], ['triggered', 180], ['by', 135], ['open', 115], ['claimed', 115], ['duration', 115], ['closed', 180], ['type', 100], ['position', 130]]; // (Live Oversight's, Meal & Rest Breaks': 1630, Position runs past the page's edge, as in the product)
export const HIST_COLUMNS = [['name', 330], ['ref', 110], ['state', 115], ['triggered', 190], ['by', 175], ['open', 125], ['claimed', 125], ['duration', 125], ['closed', 190], ['type', 100], ['position', 120]]; // (Auditing Effectively's History: the mobile film's)
// 7 · THE HISTORY OF THE HORIZONTAL FILM: FIVE COLUMNS, in this order, and nothing else (the user, 2026-12-06): 865 px of the page's 1600, the rest is the phone's room
export const HIST_FIVE = [['name', 330], ['type', 130], ['open', 135], ['claimed', 135], ['duration', 135]];
// THE OTHER COLUMNS GO ON BEHIND THE PHONE, DIMMED (the user, 2026-12-06, with a picture of the five columns and the page empty at their right, the phone on it: "add the
// other columns behind the phone just dim down what's next to phone, and also animate phone in"): after Duration the History goes on with its own columns to the page's
// right edge (Opened At, Closed At, Closed By, Activity, Position: 735 px, the table as wide as the page), and from the end of Duration on the table is DIMMED as the
// phone comes (`HIST_DIM`: a dark veil over the whole right side of the page, from its top, bars included, to its bottom: "dim the whole right side even up"; its left edge soft): the five columns are what is looked at, the phone stands
// out on the rest
export const HIST_REST = [['triggered', 180], ['closed', 180], ['by', 160], ['state', 110], ['position', 105]];
export const HIST_ALL = [...HIST_FIVE, ...HIST_REST];
export const HIST_DIM = {x: HIST_FIVE.reduce((sum, [, w]) => sum + w, 0), dur: 0.45};
const DAY = '09/23/2026', EVE = '09/22/2026', g = t => [t, 'green'], or = t => [t, 'orange'], rd = t => [t, 'red'], o = t => [t, 'outline'], gr = t => [t, 'gray'];
// THE ORGANIZATION'S LOCATIONS: fourteen, so that a board whose locations are all closed (the first one, before the cursor opens West Location) and the report's first level
// go down to the page's end too; with one open, the three after it are seen, the rest is under the page's edge. A board's numbers for each: Open, Claimed, Closed
const SITES = [['west', 'West'], ['east', 'East'], ['north', 'North'], ['south', 'South'], ['central', 'Central'], ['uptown', 'Uptown'], ['park', 'Park'], ['harbor', 'Harbor'], ['airport', 'Airport'],
  ['hilltop', 'Hilltop'], ['plaza', 'Plaza'], ['market', 'Market'], ['campus', 'Campus'], ['depot', 'Depot']].map(([id, name]) => [id, `${name} Location`]);
const unitsOf = numbers => SITES.map(([id, label], i) => [id, label, ...numbers[i]]);
const UNITS = unitsOf([[3, 3, 4], [2, 3, 4], [4, 2, 3], [1, 2, 5], [3, 4, 6], [2, 2, 5], [5, 1, 4], [2, 3, 3], [1, 4, 6], [3, 2, 2], [4, 3, 5], [2, 5, 7], [1, 1, 3], [3, 2, 4]]);
const UNITS_LESSONS = unitsOf([[3, 3, 4], [4, 2, 6], [2, 1, 5], [3, 3, 2], [2, 2, 4], [5, 3, 3], [1, 2, 6], [3, 1, 2], [2, 4, 5], [4, 2, 3], [1, 3, 4], [3, 2, 7], [2, 1, 2], [4, 3, 5]]);
const UNITS_HISTORY = unitsOf([10, 9, 7, 8, 12, 6, 9, 5, 11, 7, 10, 13, 4, 8].map(n => [null, null, null, n]));
const TEAMS = [['breakboard', 'Break Board', 3, 3, 4], ['ops', 'Operations', 3, 3, 3], ['maint', 'Maintenance', 1, 2, 2], ['service', 'Customer Service', 2, 1, 3]];
const LUNCH = 'Lunch Break 30 min', REST = 'Rest Break 10 min', MEAL = 'Meal Break 30 min'; // (Meal & Rest Breaks' own names: lib/remotion/breaksCut.mjs)
const BREAK_SHORT = {[LUNCH]: 'Lunch 30 min', [REST]: 'Rest 10 min', [MEAL]: 'Meal 30 min'};
const ITEMS = {
  // 3 · the team's work, West Location's
  actions: [
    {id: 'a-restock', name: 'Restock Supplies', state: 'Open', time: '09:06 AM', type: 'Task', open: g('00:04:10'), duration: o('00:04:10')},
    {id: 'a-clean', name: 'Clean The Workspace', short: 'Clean Workspace', state: 'Open', time: '09:02 AM', type: 'Checklist', open: g('00:08:05'), duration: o('00:08:05')},
    {id: 'a-lights', name: 'Check The Lights', state: 'Open', time: '08:55 AM', type: 'Task', open: or('00:15:20'), duration: o('00:15:20')},
    {id: 'a-opening', name: 'Opening Checklist', state: 'Claimed', time: '08:48 AM', by: PEOPLE.ben, type: 'Checklist', open: g('00:05:40'), claimed: g('00:16:10'), duration: o('00:21:50')},
    {id: 'a-walk', name: 'Safety Walkthrough', state: 'Claimed', time: '08:40 AM', by: PEOPLE.leo, type: 'Audit', open: or('00:11:30'), claimed: g('00:18:30'), duration: o('00:30:00')},
    {id: 'a-count', name: 'Inventory Count', state: 'Claimed', time: '08:30 AM', by: PEOPLE.carla, type: 'Task', open: g('00:04:20'), claimed: or('00:35:40'), duration: o('00:40:00')},
    {id: 'a-storage', name: 'Storage Room Check', short: 'Storage Check', state: 'Closed', time: '08:10 AM', by: PEOPLE.ben, type: 'Checklist', open: g('00:03:45'), claimed: g('00:12:52'), duration: gr('00:16:37'), closed: '08:27 AM'},
    {id: 'a-survey', name: 'Team Survey', state: 'Closed', time: '08:00 AM', by: PEOPLE.anna, type: 'Survey', open: or('00:09:20'), claimed: g('00:05:20'), duration: gr('00:14:40'), closed: '08:15 AM'},
    {id: 'a-delivery', name: 'Delivery Check', state: 'Closed', time: '07:45 AM', by: PEOPLE.leo, type: 'Task', open: g('00:02:25'), claimed: or('00:22:05'), duration: gr('00:24:30'), closed: '08:10 AM'},
    {id: 'a-bins', name: 'Empty The Bins', state: 'Closed', time: '07:30 AM', by: PEOPLE.carla, type: 'Task', open: g('00:03:10'), claimed: g('00:08:20'), duration: gr('00:11:30'), closed: '07:42 AM'},
  ],
  // 4 · the lessons, on the Personal Board (Live Monitoring's board)
  trainings: [
    {id: 't-fire', name: 'Fire Safety', state: 'Open', time: '09:04 AM', type: 'Media', open: g('00:06:12'), duration: o('00:06:12')},
    {id: 't-lifting', name: 'Lifting Safely', state: 'Open', time: '08:58 AM', type: 'Media', open: g('00:12:40'), duration: o('00:12:40')},
    {id: 't-privacy', name: 'Data Privacy', state: 'Open', time: '08:50 AM', type: 'Test', open: or('00:20:05'), duration: o('00:20:05')},
    {id: 't-service', name: 'Customer Service', state: 'Claimed', time: '08:45 AM', by: PEOPLE.ben, type: 'Media', open: g('00:07:10'), claimed: g('00:08:21'), duration: o('00:15:31')},
    {id: 't-exits', name: 'Emergency Exits', state: 'Claimed', time: '08:35 AM', by: PEOPLE.leo, type: 'Media', open: or('00:14:45'), claimed: g('00:10:50'), duration: o('00:25:35')},
    {id: 't-safety', name: 'Workplace Safety', state: 'Claimed', time: '08:20 AM', by: PEOPLE.carla, type: 'Test', open: g('00:05:30'), claimed: or('00:24:02'), duration: o('00:29:32')},
    {id: 't-conduct', name: 'Code Of Conduct', state: 'Closed', time: '08:05 AM', by: PEOPLE.anna, type: 'Media', open: g('00:06:05'), claimed: g('00:09:44'), duration: gr('00:15:49'), closed: '08:21 AM'},
    {id: 't-firstaid', name: 'First Aid Basics', state: 'Closed', time: '07:50 AM', by: PEOPLE.ben, type: 'Media', open: or('00:12:20'), claimed: g('00:11:02'), duration: gr('00:23:22'), closed: '08:13 AM'},
    {id: 't-equipment', name: 'Equipment Care', state: 'Closed', time: '07:40 AM', by: PEOPLE.leo, type: 'Test', open: g('00:04:12'), claimed: or('00:19:30'), duration: gr('00:23:42'), closed: '08:04 AM'},
    {id: 't-passwords', name: 'Password Safety', state: 'Closed', time: '07:25 AM', by: PEOPLE.carla, type: 'Media', open: g('00:05:15'), claimed: g('00:10:05'), duration: gr('00:15:20'), closed: '07:41 AM'},
  ],
  // 6 · the breaks, on the Break Board's team board (Meal & Rest Breaks' board, its own names and states)
  breaks: [
    {id: 'b-due-lunch', name: LUNCH, state: 'Open', time: '09:04 AM', type: 'Task', open: g('00:06:10'), duration: o('00:06:10')},
    {id: 'b-due-rest', name: REST, state: 'Open', time: '09:02 AM', type: 'Task', open: g('00:08:05'), duration: o('00:08:05')},
    {id: 'b-due-meal', name: MEAL, state: 'Open', time: '08:38 AM', type: 'Task', open: or('00:32:20'), duration: o('00:32:20')},
    {id: 'b-on-rest', name: REST, state: 'Claimed', time: '09:00 AM', by: PEOPLE.leo, type: 'Task', open: g('00:05:40'), claimed: g('00:04:10'), duration: o('00:09:50')},
    {id: 'b-on-meal', name: MEAL, state: 'Claimed', time: '08:39 AM', by: PEOPLE.carla, type: 'Task', open: or('00:18:30'), claimed: g('00:12:30'), duration: o('00:31:00')},
    {id: 'b-on-lunch', name: LUNCH, state: 'Claimed', time: '08:34 AM', by: PEOPLE.anna, type: 'Task', open: g('00:06:20'), claimed: or('00:29:40'), duration: o('00:36:00')},
    {id: 'b-took-rest', name: REST, state: 'Closed', time: '08:36 AM', by: PEOPLE.ben, type: 'Task', open: g('00:04:45'), claimed: g('00:09:52'), duration: gr('00:14:37'), closed: '08:50 AM'},
    {id: 'b-took-meal', name: MEAL, state: 'Closed', time: '07:45 AM', by: PEOPLE.dan, type: 'Task', open: g('00:02:20'), claimed: g('00:29:20'), duration: gr('00:31:40'), closed: '08:17 AM'},
    {id: 'b-took-rest-c', name: REST, state: 'Closed', time: '07:30 AM', by: PEOPLE.carla, type: 'Task', open: or('00:02:25'), claimed: or('00:12:05'), duration: gr('00:14:30'), closed: '07:44 AM'},
    {id: 'b-took-rest-d', name: REST, state: 'Closed', time: '07:10 AM', by: PEOPLE.leo, type: 'Task', open: g('00:01:50'), claimed: g('00:10:10'), duration: gr('00:12:00'), closed: '07:22 AM'},
  ],
  // 7 · the board's History: one mission of each type, in the order the narrator names them; then the four before them (`day`: the day before)
  durations: [
    {id: 'd-training', name: 'Fire Safety Training', short: 'Fire Safety', state: 'Closed', time: '08:02 AM', by: PEOPLE.ben, type: 'Media', open: g('00:03:10'), claimed: g('00:04:12'), duration: gr('00:07:22'), closed: '08:09 AM'},
    {id: 'd-task', name: 'Restock Supplies', state: 'Closed', time: '07:40 AM', by: PEOPLE.leo, type: 'Task', open: g('00:04:25'), claimed: g('00:14:15'), duration: gr('00:18:40'), closed: '07:58 AM'},
    {id: 'd-checklist', name: 'Opening Checklist', state: 'Closed', time: '07:30 AM', by: PEOPLE.ben, type: 'Checklist', open: g('00:05:40'), claimed: g('00:16:10'), duration: gr('00:21:50'), closed: '07:51 AM'},
    {id: 'd-audit', name: 'Safety Walkthrough', state: 'Closed', time: '07:15 AM', by: PEOPLE.carla, type: 'Audit', open: or('00:11:30'), claimed: g('00:22:45'), duration: gr('00:34:15'), closed: '07:49 AM'},
    {id: 'd-survey', name: 'Team Survey', state: 'Closed', time: '07:10 AM', by: PEOPLE.anna, type: 'Survey', open: g('00:02:30'), claimed: g('00:02:50'), duration: gr('00:05:20'), closed: '07:15 AM'},
    {id: 'd-ticket', name: 'Exposed Wiring', state: 'Closed', time: '07:00 AM', by: PEOPLE.dan, type: 'Ticket', open: or('00:04:28'), claimed: g('00:07:53'), duration: gr('00:12:21'), closed: '07:12 AM'},
    {id: 'd-closing', name: 'Closing Checklist', state: 'Closed', day: EVE, time: '05:30 PM', by: PEOPLE.leo, type: 'Checklist', open: g('00:06:15'), claimed: g('00:19:25'), duration: gr('00:25:40'), closed: '05:56 PM'},
    {id: 'd-lights', name: 'Check The Lights', state: 'Closed', day: EVE, time: '04:45 PM', by: PEOPLE.carla, type: 'Task', open: g('00:03:35'), claimed: g('00:06:10'), duration: gr('00:09:45'), closed: '04:55 PM'},
    {id: 'd-lifting', name: 'Lifting Safely', state: 'Closed', day: EVE, time: '03:20 PM', by: PEOPLE.anna, type: 'Media', open: or('00:10:20'), claimed: g('00:05:05'), duration: gr('00:15:25'), closed: '03:35 PM'},
    {id: 'd-delivery', name: 'Delivery Check', state: 'Closed', day: EVE, time: '02:10 PM', by: PEOPLE.ben, type: 'Task', open: g('00:02:25'), claimed: or('00:22:05'), duration: gr('00:24:30'), closed: '02:35 PM'},
  ],
};
// what the Overview says round each board (the product's own tabs and toolbar: MonitoringStage `OverviewBoard`), its groups, the one that is open
export const BOARDS = {
  actions: {board: 'Team Board', view: 'Running', groupBy: 'Unit', tools: 'running', columns: RUN_COLUMNS, groups: UNITS, opened: 'west'},
  trainings: {board: 'Personal Board', view: 'Running', groupBy: 'Unit', tools: 'running', columns: RUN_COLUMNS, groups: UNITS_LESSONS, opened: 'west'},
  breaks: {board: 'Team Board', view: 'Running', groupBy: 'Team', tools: 'running', columns: RUN_COLUMNS, groups: TEAMS, opened: 'breakboard'},
  durations: {board: 'Team Board', view: 'History', groupBy: 'Unit', tools: 'history', columns: HIST_ALL, dim: HIST_DIM.x, wide: HIST_COLUMNS, groups: UNITS_HISTORY, opened: 'west', range: '09/21/2026 – 09/27/2026'},
};
const IDS = Object.fromEntries(Object.entries(ITEMS).map(([key, list]) => [key, list.map(m => m.id)]));
// 7 · WHAT EACH OF THE SIX MISSIONS OPENS ON IN THE PHONE (components/remotion/MonitoringWebCut.jsx `HistoryPhone`), in the words' order: the History's six first rows.
// Its name, its person and its times are THE ROW'S (`title`, `who`, `opened`; `exec` its Claimed, `timer` its Duration: the gray pill of a closed mission says the
// Duration the board outlines); `kind` is what the Type column and the screen's header say; the rest is its content, written for the film: a Media mission's lessons
// (Training Innovation's Fire Safety: its drill's picture, its text), a task's instructions, a checklist's steps, an audit's items, a survey's questions (all answered),
// a ticket's problem and its resolution steps; as many as the phone's screen holds: NOTHING SCROLLS in it (three steps, two questions). Missions any business has
const OPEN_CONTENT = {
  'd-training': {points: 5, description: 'Watch the drill, then read how an extinguisher is used.',
    lessons: [{id: 'drill', kind: 'video', title: 'Fire Drill', length: 30, poster: '/storyboard-art/mt-fire-drill.jpg'},
      {id: 'use', kind: 'text', title: 'How To Use It', length: 25, text: 'Pull the pin, then aim at the base of the fire. Squeeze the handle slowly. Sweep from side to side, until the fire is out.'}]},
  'd-task': {points: 10, where: 'West Location / Operations', brief: {instructions: 'Restock the supply shelves from the storage room. The oldest items go in front.', alert: 'Report any item that is running low.'}},
  'd-checklist': {points: 25, where: 'West Location / Operations', brief: {instructions: 'Complete every step before opening.'}, options: ['Yes', 'No'],
    questions: [['lights', 'All lights and signs are on.'], ['entrance', 'The entrance and walkways are clear.'], ['desk', 'The front desk is ready.']]},
  'd-audit': {points: 25, where: 'West Location / Safety', brief: {instructions: 'Inspect each item, and mark it Pass or Fail.'}, options: ['Pass', 'Fail'],
    questions: [['walkways', 'Walkways are clear of obstacles.'], ['exits', 'Emergency exits are unblocked.'], ['extinguishers', 'Fire extinguishers are in place.']]},
  'd-survey': {points: 10, where: 'West Location / People', brief: {instructions: 'Your answers help improve the workplace.'},
    questions: [['shift', 'How was your shift today?', ['Good', 'Okay', 'Stressful'], 'single'], ['tools', 'Do you have what you need to do your job?', ['Yes', 'No']]]},
  'd-ticket': {points: null, where: 'Maintenance Board', brief: {instructions: 'Exposed wiring at a wall outlet in the storage corridor.', alert: 'Raised by the Storage Room Check.'}, options: ['Yes', 'No'],
    questions: [['power', 'The power was shut off at the breaker.'], ['outlet', 'The outlet was replaced and tested.']]},
};
export const OPENED = ITEMS.durations.slice(0, 6).map(m => ({id: m.id, kind: m.type, title: m.name, who: m.by, opened: `${(m.day ?? DAY).replace(/^(\d+)\/(\d+)\/\d\d(\d\d)$/, '$1-$2-$3')} ${m.time}`,
  exec: m.claimed[0], timer: m.duration[0], ...OPEN_CONTENT[m.id]}));
// The rows of the board `key`: every group collapsed; `opened`: the open group's missions under it (given unfolded: the film unfolds the first board's by the clock,
// components/remotion/BoardParts.jsx `RowsFold`; the others are there open)
export function boardRows(key, opened = true) {
  const spec = BOARDS[key];
  return spec.groups.flatMap(([id, label, open, claimed, closed, count], index) => {
    const isOn = opened && id === spec.opened, group = {kind: 'person', id, index, label, count: count ?? open + claimed + closed, totals: open == null ? null : {open, claimed, closed}, open: isOn};
    if (!isOn) return [group];
    return [group, ...ITEMS[key].map((m, i) => ({kind: 'item', id: m.id, index: i, name: m.name, short: m.short ?? BREAK_SHORT[m.name], state: m.state, triggered: `${m.day ?? DAY} ${m.time}`, by: m.by, type: m.type,
      position: m.by ? 'Staff' : null, closed: m.closed ? `${m.day ?? DAY} ${m.closed}` : null, open: m.open, claimed: m.claimed, duration: m.duration, shallow: true, folded: false}))];
  });
}

// ---- 5 · the records of the risks: Risk & Liability's report, its own data (components/sections/RiskStage.jsx): Ben R's row open on his survey of 09/23, whose second
// question he answered Yes ----
export const RISK = {person: PERSON, answered: {q2: 'Yes'}};

// ---- 8, 9 · THE REPORT (Live Oversight's Usage Report page with this film's rows under it: components/remotion/MonitoringWebCut.jsx `ReportRows`): the organization level by
// level, each level's first row the one that opens; under Ben R his missions, the first open on its record (the product's STATEMENTS table, its pictures and video), then a
// training and a ticket with its resolution. The numbers add up with the boards: his Storage Room Check of 08:10, the Exposed Wiring ticket Dan K closed ----
export const REPORT = {
  range: '09/21/2026 – 09/27/2026', groupBy: 'Unit',
  units: SITES.map(([, label], i) => [label, [3, 2, 3, 2, 4, 2, 3, 2, 3, 2, 3, 4, 2, 3][i]]), // (its teams; the mobile film's card shows the first four: it is never scrolled)
  teams: [['Operations', 3], ['Maintenance', 2], ['Customer Service', 2]],
  people: [['Ben R', 3], ['Leo T', 4], ['Carla M', 3]],
  mission: {name: 'Storage Room Check', type: 'Checklist', count: 1},
  columns: ['Statement', 'Divider', 'Response', 'Question Type', 'Responded At', 'Ticket Title', 'Ticket Status'], // (the product's STATEMENTS table: Auditing Effectively's `REPORT.columns`)
  statements: [
    {q: 'Is the storage room organized?', response: 'Yes', type: 'Yes or No', at: '09/23/2026, 08:21 AM', ticket: '-', status: '-'},
    {q: 'Are there any safety hazards?', response: 'Yes', type: 'Yes or No', at: '09/23/2026, 08:24 AM', ticket: 'Exposed Wiring', status: 'Closed'},
  ],
  photos: ['/storyboard-art/mt-low-shelf.jpg', '/storyboard-art/mt-extinguisher-wall.jpg', '/storyboard-art/mt-exit-blocked.jpg'], // (a storage room any business has: Training Innovation's photographs)
  video: '/storyboard-art/ae-hazard.jpg',                                // (the hazard he filmed: Auditing Effectively's picture)
  training: {name: 'Fire Safety', type: 'Media', response: 'Completed', at: '09/23/2026, 08:09 AM'},
  ticket: {name: 'Exposed Wiring', type: 'Ticket', response: 'Outlet Replaced', at: '09/23/2026, 07:12 AM'},
};

// ---- 10 · what the detail is valuable for: the six reasons, in the script's own words (`verb` small over `what`), and the word of the narrator's line each comes at ----
export const VALUE = [
  {id: 'compliance', verb: 'Demonstrate', what: 'Compliance', word: 'compliance', or: 0.3, icon: 'clipboard'},
  {id: 'audits', verb: 'Pass', what: 'Regulatory Audits', word: 'regulatory', or: 0.42, icon: 'landmark'},
  {id: 'standards', verb: 'Demonstrate', what: 'Standards', word: 'standards', or: 0.55, icon: 'ribbon'},
  {id: 'insurance', verb: 'Reduce', what: 'Insurance Costs', word: 'insurance', or: 0.68, icon: 'coins'},
  {id: 'care', verb: 'Demonstrate', what: 'Due Care', word: 'care', or: 0.8, icon: 'heart'},
  {id: 'claims', verb: 'Defend Against', what: 'Malicious Claims', word: 'malicious', or: 0.92, icon: 'shield'},
];
// ---- 11 · the old way: who is at work when the clipboard comes ----
export const OLD_TEAM = ['ben', 'leo', 'carla'];
// ---- 2 · the motion look's drawn scene: the manager's screen in the middle (a disc the camera goes into), and the four live windows round it ----
export const HUB = {x: 800, y: 384, r: 104};
export const LIVE = [{id: 'actions', icon: 'check'}, {id: 'trainings', icon: 'play'}, {id: 'risks', icon: 'alert'}, {id: 'breaks', icon: 'cup'}];

// ---- 12 · THE TEAM'S TABLET AT WORK (Training Innovation's `TABLET_WORK`, Increased Efficiency's Variation 7 turn for turn): three people in a column at its left, one in
// front of each of the board's first three rows. Ben R takes the mission on his row to Claimed (row 1 to row 1); the missions under it go up and a new one is posted on the
// last row; Leo T takes the one NOW on his row, which lands under Ben R's; Carla M the one now on hers; then Ben R closes his, row 1 to row 1. Every move is a straight
// line to the right; who claims sits on the mission, the same face closes it (sectionCore `crewAt`) ----
export const TABLET_TITLES = {'Restock Dry Storage': 'Restock Supplies', 'Clean The Slicer': 'Clean The Workspace'}; // (the section's missions, renamed: nothing about food)
export const TABLET_WORK = [{id: 'open-1', to: 'claimed', by: 'ben', name: 'Ben R'}, {id: 'open-3', to: 'claimed', by: 'leo', name: 'Leo T'}, {id: 'open-5', to: 'claimed', by: 'carla', name: 'Carla M'},
  {id: 'open-1', to: 'closed', by: 'ben'}];
export const TABLET_TEAM = [{who: 'ben', name: 'Ben R', row: 0}, {who: 'leo', name: 'Leo T', row: 1}, {who: 'carla', name: 'Carla M', row: 2}];
export const TABLET_POST = {id: 'open-5', title: 'Check The Lights', type: 'Task', points: 5, after: 0, time: '09:10 AM'};
// THE LIVE DASHBOARD AT THE TABLET'S RIGHT: a row a mission of the tablet's board (its id, in the board's own order: the row's name, type and timers are the tablet's own
// card's, components/remotion/MonitoringWebCut.jsx `feedRows`), all there as the card comes; `moves`: the moves of `TABLET_WORK` that write on it (the row turns Claimed,
// then Closed, with who and its execution time, the moment the mission lands on the tablet); `posted`: its row comes as the mission is posted
export const FEED = [{id: 'open-1', moves: [0, 3]}, {id: 'open-2', moves: []}, {id: 'open-3', moves: [1]}, {id: 'open-4', moves: []}, {id: TABLET_POST.id, moves: [2], posted: true}];

const GO = CURSOR.go + CURSOR.lead; // from where the cursor sets off to its click
const ROWS_IN = 0.9, OPENED_IN = Math.max(M, ROWS_IN) + 0.1; // the rows of the location that opens come in, one after the other; it is open and they are in
const SWAP = 0.4;                   // a board that takes another's place on the page (a tab pressed): its rows are there
const SWAP_X = 0.35;                // ... the rows of the board before go over them in this long: the table is never empty
const WINDOW_IN = 2.0;              // the motion look: a window has risen (1.0 s) and been pushed in to the picture's edges (from 1.05 s, 0.9 s)
// THE MOTION LOOK'S CAMERA ON THE USAGE REPORT (measured on the film's stills, the page's own px): its sidebar (312 px) out at the left and its bottom right corner staying
// where it is, so the table fills the picture's width, the page still ends where the words' room starts (y 744) and what goes out over the picture is its bars (the summary
// line is the first thing left: y 154). (The History had a pose too, `HIST_IN`: gone with the phone, 2026-12-06: board and phone are both whole, the page at its own size)
const USAGE_IN = about(CUT_W / (CUT_W - 312), CUT_W, 744);
// 7 · THE PHONE AT THE HISTORY'S RIGHT, over the page (the product's phone, `k` times its px: 317 x 632): under the page's own bars (its views and its dates stay seen: the
// History tab the cursor just pressed), down to 16 px over the page's end, in the room the five columns leave (x 865 to 1600), clear of the dates at the toolbar's right
export const HIST_PHONE = (() => { const k = 0.79, w = DEVICE.w * k, h = DEVICE.h * k; return {k, w, h, x: 1012, y: Math.round(BOARD.h - h - 16)}; })();
const OPEN_IN = 0.24; // a mission opens in the phone (the one before is under it until it is there: a word has about a second)
// THE PHONE SLIDES UP INTO ITS PLACE (the user, 2026-12-06: "also animate phone in"; it only faded in, a little lower): from under the page's bottom edge (the layer is cut
// there: it comes out of the band's straight edge, never over the words), fast then slowing, a little past its place, then settling (`ease`: 1 % over, about 7 px)
export const PHONE_RISE = {dur: 0.8, fade: 0.12, ease: bezier(0.2, 0.95, 0.3, 1.05)};
const NAV = {reports: 9, overview: 11}, TAB = {personal: 2}, VIEW = {history: 1}; // (the web app's own bars, MonitoringStage `NAV`, `BOARDS`, the views: the nth of each)

// ---- what the cursor presses and what is outlined: each layer says its name (`data-rc-layer`, SectionParts.jsx `Layer`) ----
const P = {
  unit: tg('board', 'person-west'),
  tabs: on('board', '.ow-subnav > nav:first-child'), tab: n => on('board', `.ow-subnav > nav:first-child > span:nth-child(${n})`), view: n => on('board', `.ow-subnav > nav.ow-view-nav > span:nth-child(${n})`),
  boardNav: n => on('board', `.ow-topbar > nav > span:nth-child(${n})`), recordsNav: n => on('records', `.iq-ur-topbar > nav > span:nth-child(${n})`),
  answers: tg('records', 'answers-given'), survey: tg('records', 'survey-0'), person: tg('records', `person-${PERSON}`), triggered: tg('records', 'triggered-col'),
  web: key => tg('usage', key), webWin: on('usage', '.iq-ur-window'),
  tabCard: id => `[data-rc-layer="tablet"] [data-mt="to"] .mi-card-button[data-mission-id="${id}"] .chip`, // (a mission of the tablet's board, by its id: what a person of the team holds)
};
// the report's levels: what the cursor opens, the word of the narrator's line it opens at (its first time in the line), where it comes with no narrator
const LEVELS = [['ur-unit', 'location', 0.42], ['ur-team', 'team', 0.58], ['ur-person', 'person', 0.74], ['ur-mission', 'mission', 0.88]];
const TYPES = [['training', 0.5], ['task', 0.6], ['checklist', 0.7], ['audit', 0.79], ['survey', 0.88], ['ticket', 0.96]];

// where the narrator gets to a word of his line, as a share of the `seconds` the line takes (Training Innovation's `saidShare`: lib/remotion/efficiencyVoice.mjs `voiceClock`); no line,
// or no such word: `or`
function saidShare(c, word, or = 0.5, seconds = 0, measured = null, nth = 1) {
  if (!c.voice) return or;
  const said = voiceClock(c.voice, seconds, {comma: SAID.comma, stop: SAID.stop, measured}), x = said.items.filter(i => i.w && i.w.toLowerCase().replace(/[^a-z-]/g, '').startsWith(word))[nth - 1];
  return x ? x.from / said.seconds : or;
}

// ---- the cut, made from its words ----
// words: {key: text} (lib/remotion/cutWords.mjs). `layout`: none (the film told with its own words on the screen and in the voice), `NARRATOR` ('narrator': the same film, the
// narrator saying the user's script) or `MOTION_LAYOUT`. -> the cut: its beats (`B`), its words, its length, and what follows the time (`stateAt`, `marksAt`, `cursorAt` ...)
function build(words, {layout = null} = {}) {
  // (NO LULL BETWEEN TWO STATEMENTS, the CEO's review of 2026-12-03: cutCore `TIGHT`, the motion look only)
  const voicing = voiceOf(MONITORING_WEB_CUT_ID, layout, NARRATION), st = story(words, {title: TITLE_WORDS, slide: true, ...voicing, tight: layout === MOTION_LAYOUT ? TIGHT : null}), {B} = st;
  const {hand, click, leave, finish: handDone} = cursorPlan();
  const {say, next, last, acted, read} = tellers(st, SAYS);
  const motion = layout === MOTION_LAYOUT; // (the motion look: `motionLook`, at the end)
  // the boards' highlights, every dashboard's way (lib/remotion/boardCore.mjs: a column whole, from its title down to the opened group's last mission). Its marks are pushed
  // here, once each sentence's end is known (`acted`)
  const stairs = stairsOf({shown: () => {}});
  // how long a sentence's action can take for it to be played at its own speed and end on the narrator's last word (cutCore `FIT`): his line's seconds; none: `min`
  const paceOf = (c, min) => (c.voice ? Math.max(min, cutVoiceSeconds(voicing.voice, c.id, c.voice) - FIT.early - FIT.lead) : min);
  const lineOf = c => (c.voice ? cutVoiceSeconds(voicing.voice, c.id, c.voice) : 0), foundIn = c => (c.voice ? cutVoiceMeasured(voicing.voice, c.id, c.voice) : null); // (its pauses and its words as measured in his audio)
  // the second the narrator gets to `word` in sentence `c` whose action takes `own` s (none said: `or` of the way; `nth`: the word's nth time in the line)
  const saidAt = (c, own, word, or, nth = 1) => c.written + saidShare(c, word, or, lineOf(c), foundIn(c), nth) * own;
  // a click that lands at `at` (once the cursor can be there: never before `after`); `anchor` {x, y}: where in its target, 0 to 1 (none: its middle)
  const clickAt = (at, target, after = -Infinity, anchor = null) => click(Math.max(at, after) - GO, target, anchor);
  const mark = st.mark;
  // three things at three words of a sentence, at least `gap` s apart, the first never before `first`: [when each comes]. `lead`: how long before its word
  const three = (c, own, list, first, gap = 0.85) => list.reduce((out, [word, share, lead = 0.1], i) => [...out, Math.max(i ? out[i - 1] + gap : first, saidAt(c, own, word, share) - lead)], []);
  // a board's columns outlined WHOLE, one at a time, each to the next (`until`: the last one's end)
  const columns = (times, cols, until, ids) => times.forEach((at, i) => stairs.marks.push({from: at, to: i + 1 < times.length ? times[i + 1] - 0.05 : until, kind: 'column', col: cols[i], rows: ids, last: ids.at(-1), pad: 5}));
  // the title is there from the first frame, its words underlined as the narrator reads it
  st.title.still = true;
  B.mark = 0.9;

  // 2 · "Live Dashboards provide them with constant visibility into every aspect of operations". The Overview comes in edge to edge as the title goes, every location
  // collapsed; "visibility": its boards' tabs, outlined together; "operations": the cursor opens West Location. THE MOTION LOOK: the drawn scene first (`B.live`), the
  // camera goes into its disc at "visibility" (`B.push`) and the Overview rises out of the blue as a window (`B.web`), pushed in to the picture's edges before the cursor
  // sets off
  B.board = B.titleOut + 0.15;
  const dashboards = say('dashboards', B.board + TR * 0.55);
  const d0 = paceOf(dashboards, 5);
  B.live = B.board;
  B.push = motion ? Math.max(B.live + 1.9, saidAt(dashboards, d0, 'visibility', 0.5) - 0.1) : B.board;
  B.web = motion ? B.push + 0.5 : B.board;
  const webReady = B.web + (motion ? WINDOW_IN : XF);
  B.tabsOn = motion ? Infinity : Math.max(webReady + 0.1, saidAt(dashboards, d0, 'visibility', 0.5) - 0.1);
  B.unitOpen = clickAt(Math.max(dashboards.written + 0.6, webReady + (motion ? -0.3 : 0.15) + GO, saidAt(dashboards, d0, 'operations', 0.88) - 0.1), P.unit, -Infinity, {x: 0.05, y: 0.5}); // (the square at the left of its name; the motion look: the hand sets off as the window's push ends)
  leave();
  acted(dashboards, Math.max(dashboards.written + d0, B.unitOpen + 0.35));
  if (!motion) stairs.marks.push({from: B.tabsOn, to: B.unitOpen - 0.35, kind: 'union', targets: [P.tabs], pad: 6});
  // 3 · "They can see what actions are being performed, for how long, and by who": the Team Board, West Location open on its ten missions; "actions": the Name column,
  // whole; "how long": the Claimed column; "who": Claimed By. As its words go the cursor presses the Personal Board's tab
  const actions = say('actions', next(dashboards));
  const a0 = paceOf(actions, 3.8);
  B.aCols = three(actions, a0, [['actions', 0.22], ['long', 0.62, 0.35], ['who', 0.92]], Math.max(actions.written + 0.1, B.unitOpen + OPENED_IN));
  acted(actions, Math.max(actions.written + a0, B.aCols[2] + 0.55));
  columns(B.aCols, ['name', 'claimed', 'by'], actions.until, IDS.actions);
  B.tabB = clickAt(actions.until + 0.12, P.tab(TAB.personal));
  leave();
  // 4 · "What trainings are being performed, for how long, and by who": the Personal Board is there, West Location open on its ten lessons; the same three columns. As
  // its words go the cursor presses Reports
  const trainings = say('trainings', Math.max(next(actions), B.tabB + 0.1));
  const t0 = paceOf(trainings, 3.4);
  B.tCols = three(trainings, t0, [['trainings', 0.15], ['long', 0.6, 0.35], ['who', 0.92]], Math.max(trainings.written + 0.05, B.tabB + SWAP));
  acted(trainings, Math.max(trainings.written + t0, B.tCols[2] + 0.55));
  columns(B.tCols, ['name', 'claimed', 'by'], trainings.until, IDS.trainings);
  B.toRecords = clickAt(trainings.until + 0.12, P.boardNav(NAV.reports));
  leave();
  // 5 · "What risks were identified, when, and by who": the report HR Survey Records is there, open on Ben R's survey of 09/23; "risks": its answers' Response column;
  // "when": the Triggered column, whole; "who": his name. As its words go the cursor presses Overview
  const risks = say('risks', Math.max(next(trainings), B.toRecords + 0.1));
  const r0 = paceOf(risks, 3);
  [B.rAns, B.rWhen, B.rWho] = three(risks, r0, [['risks', 0.15], ['when', 0.62], ['who', 0.92]], Math.max(risks.written + 0.05, B.toRecords + XF + 0.05), 0.8);
  acted(risks, Math.max(risks.written + r0, B.rWho + 0.55));
  mark(B.rAns, B.rWhen - 0.05, [P.answers], 5);
  mark(B.rWhen, B.rWho - 0.05, [P.triggered], 5);
  mark(B.rWho, risks.until, [P.person], 5);
  B.toBreaks = clickAt(risks.until + 0.12, P.recordsNav(NAV.overview));
  leave();
  // 6 · "What breaks are being taken, what breaks are pending, and what breaks were completed": the Team Board, the Break Board's team open on its ten breaks; "taken":
  // the Claimed column; "pending": Open; "completed": Closed At. As its words go the cursor presses History
  const breaks = say('breaks', Math.max(next(risks), B.toBreaks + 0.1));
  const b0 = paceOf(breaks, 4.6);
  B.bCols = three(breaks, b0, [['taken', 0.3, 0.3], ['pending', 0.62], ['completed', 0.92]], Math.max(breaks.written + 0.2, B.toBreaks + XF + 0.05));
  acted(breaks, Math.max(breaks.written + b0, B.bCols[2] + 0.55));
  columns(B.bCols, ['claimed', 'open', 'closed'], breaks.until, IDS.breaks);
  B.toHist = clickAt(breaks.until + 0.12, P.view(VIEW.history));
  leave();
  // 7 · "They can assess the duration of every Training, Task, Checklist, Audit, Survey, and Ticket": the board's History, West Location open on ten missions, the first six one of each
  // type; "duration": the Duration column, whole; then each type's own duration at its word, one cell at a time. As its words go the cursor presses Reports
  const durations = say('durations', Math.max(next(breaks), B.toHist + 0.1));
  const u0 = paceOf(durations, 6);
  B.durCol = Math.max(durations.written + 0.2, B.toHist + SWAP, saidAt(durations, u0, 'duration', 0.28) - 0.15);
  B.types = TYPES.reduce((out, [word, share], i) => [...out, Math.max((i ? out[i - 1] + 0.5 : B.durCol + 0.8), saidAt(durations, u0, word, share) - 0.08)], []);
  acted(durations, Math.max(durations.written + u0, B.types.at(-1) + 0.6));
  stairs.marks.push({from: B.durCol, to: B.types[0] - 0.05, kind: 'column', col: 'duration', rows: IDS.durations, last: IDS.durations.at(-1), pad: 5});
  // (THE WHOLE ROW of the mission that is open in the phone, from its name to its Duration: the five columns that are looked at; the user, 2026-12-06: "highlight the whole row
  // of mission we are highlighting not just duration"; it was its Duration cell alone)
  B.types.forEach((at, i) => stairs.marks.push({from: at, to: i + 1 < B.types.length ? B.types[i + 1] - 0.05 : durations.until, kind: 'cells', col: 'name', upto: 'duration', rows: [IDS.durations[i]], pad: 5}));
  B.toUsage = clickAt(durations.until + 0.12, P.boardNav(NAV.reports));
  leave();
  B.phoneIn = B.toHist + SWAP_X + 0.05;   // the phone comes as the History's table has come (its board: the six closed missions); each mission opens in it at `B.types[i]`
  B.phoneOut = B.toUsage - 0.3;           // it has gone as Reports is pressed (the report comes over the page)
  // 8 · "They can retrieve extensive reports ... each location within an organization, each Team within a Location, each person within a Team, each Mission performed by
  // person": the Usage Report is there, every location closed; the cursor opens a level at its word: West Location, Operations, Ben R, his Storage Room Check, which
  // opens on its record. Nothing is outlined
  const reports = say('reports', Math.max(next(durations), B.toUsage + 0.1));
  const p0 = paceOf(reports, 9);
  B.usage = B.toUsage;
  B.uOpen = LEVELS.reduce((out, [key, word, share], i) => [...out, clickAt(Math.max(saidAt(reports, p0, word, share) - 0.2, (i ? out[i - 1] + 0.3 : Math.max(reports.written, B.usage + XF)) + GO), P.web(key))], []);
  leave();
  acted(reports, Math.max(reports.written + p0, B.uOpen.at(-1) + M + 0.2));
  // 9 · "Each answer provided in a Checklist, Survey or Test, each photo or video collected, each training performed, each ticket created, and resolution provided":
  // the record is open; "answer": the statements' Response column; "photo": its pictures and its video; the list goes up; "training": his Fire Safety; "ticket": Exposed
  // Wiring; "resolution": the ticket's Response
  const records = say('records', next(reports));
  const c0 = paceOf(records, 8);
  B.recAns = Math.max(records.written + 0.15, B.uOpen.at(-1) + M + 0.1, saidAt(records, c0, 'answer', 0.06) - 0.1);
  B.recMedia = Math.max(B.recAns + 1.0, saidAt(records, c0, 'photo', 0.42) - 0.1);
  B.recScroll = Math.max(B.recMedia + 0.9, saidAt(records, c0, 'training', 0.62) - 0.9);
  B.recTrain = Math.max(B.recScroll + M * 0.85, saidAt(records, c0, 'training', 0.62) - 0.1);
  B.recTicket = Math.max(B.recTrain + 0.85, saidAt(records, c0, 'ticket', 0.78) - 0.1);
  B.recFix = Math.max(B.recTicket + 0.8, saidAt(records, c0, 'resolution', 0.9) - 0.1);
  acted(records, Math.max(records.written + c0, B.recFix + 0.6));
  mark(B.recAns, B.recMedia - 0.05, [P.web('ur-answers')], 5, P.webWin);
  mark(B.recMedia, B.recScroll - 0.05, [P.web('ur-media')], 5, P.webWin);
  mark(B.recTrain, B.recTicket - 0.05, [P.web('ur-training')], 6, P.webWin);
  mark(B.recTicket, B.recFix - 0.05, [P.web('ur-ticket')], 6, P.webWin);
  mark(B.recFix, records.until, [P.web('ur-resolution')], 6, P.webWin);
  // 10 · "This level of detail is valuable to demonstrate compliance, to pass regulatory audits, ...": the page goes with the words before it; the deck of records pops,
  // then at each reason a record flies to its card (`B.vCards`), which resolves
  B.pageOut = st.until(records);
  const value = say('value', next(records));
  B.value = value.at;
  const v0 = paceOf(value, 11);
  B.vDeck = B.pageOut + 0.1; // (the deck pops as the page goes: the picture is never empty)
  B.vCards = VALUE.reduce((out, v, i) => [...out, Math.max(i ? out[i - 1] + 0.9 : Math.max(value.written + 0.3, B.vDeck + 0.7), saidAt(value, v0, v.word, v.or) - 0.3)], []);
  acted(value, Math.max(value.written + v0, B.vCards.at(-1) + 1.15));
  // 11 · "Collecting such detailed intelligence has traditionally been intrusive and disruptive": three people at work; the clipboard comes down; "intrusive": a
  // question lands on each, their work stops; "disruptive": all of it struck and falling
  const intrusive = say('intrusive', next(value));
  B.old = intrusive.at;
  const i0 = paceOf(intrusive, 4.6);
  B.oldWork = B.old + 0.2;
  B.oldClip = Math.max(B.old + 0.8, saidAt(intrusive, i0, 'collecting', 0.05) + 0.25);
  B.oldAsk = Math.max(B.oldClip + 0.8, saidAt(intrusive, i0, 'intrusive', 0.7) - 0.15);
  B.oldStrike = Math.max(B.oldAsk + 0.9, saidAt(intrusive, i0, 'disruptive', 0.9) - 0.05);
  acted(intrusive, Math.max(intrusive.written + i0, B.oldStrike + 0.7));
  // 12 · "Taskmaverick does it seamlessly, while guiding teams to act on time, and with precision": the team's tablet, its team at its left; from "seamlessly" a person
  // leaves every `TURN` s (`B.goes` they set off, `B.claims` the board's move starts, `B.backs` a close lets go; `B.posted` the new mission; `B.fast` the stretch the
  // board's timers run a minute a second: a time is being captured); each move is a row that writes itself on the dashboard at the tablet's right
  const seamless = say('seamless', next(intrusive));
  B.tablet = seamless.at;
  const s0 = paceOf(seamless, 5.4);
  const TURN = 0.95, go0 = Math.max(B.tablet + XF + 0.3, saidAt(seamless, s0, 'seamlessly', 0.25) - CREW.go);
  B.teamIn = B.tablet + XF - 0.15;
  B.goes = TABLET_WORK.map((_, i) => go0 + i * TURN);
  B.claims = B.goes.map(at => at + CREW.go);
  B.backs = B.claims.map(at => at + M + 0.04);
  B.posted = B.claims[TABLET_POST.after] + 0.5;
  B.fast = [B.claims[0] - 0.15, B.claims.at(-1) + M];
  B.feed = B.tablet + XF * 0.6;
  B.feeds = B.claims.map(at => at + M);        // (a move is written on the dashboard the moment its mission lands on the tablet)
  acted(seamless, Math.max(seamless.written + s0, B.backs.at(-1) + 0.45));
  // 13 · THE CLOSING TITLE (the script's last line): the picture goes with the words before it, and the title is typed in the middle as the opening one is; the film ends on it
  B.artOut = st.until(seamless);
  const conclusion = st.say('conclusion', '', CLOSING_WORDS, next(seamless) + 0.25);
  conclusion.closing = true;
  conclusion.stays = true;
  read(conclusion);
  B.end = last(conclusion); // (with the titles added after the film's last sentence)
  B.total = B.end - 0.15;   // (the film's last frame is before these words would have gone)
  // (the motion look: every sentence's key words, the ones retyped, else the film's: `MOTION_WORDS`)
  if (motion) for (const c of st.captions) if (MOTION_WORDS[c.id]) { c.original.key = MOTION_WORDS[c.id]; c.key = c.key ?? MOTION_WORDS[c.id]; }

  const told = st.finish();
  told.artAt = t => ({op: (motion ? 1 : prog(t, B.board - 0.1, TR)) * (1 - prog(t, B.artOut, TR)), x: 0, y: 0});
  // the band's color under the words, from the first page to the closing title
  told.shadeAt = t => prog(t, B.titleOut, M) * (1 - prog(t, B.artOut, M));
  const cursorAt = handDone();
  // (the tablet's own clock: real seconds, but a minute a second while its team works, `B.fast`; the second each of its missions moved at, and the one the new mission is posted at)
  const boardSecs = fastClock((a, b) => told.since(a, b), B.fast[0], B.fast[1]);
  let CLAIMED = null;
  const claimedAt = () => (CLAIMED ??= B.claims.map(at => Math.floor(boardSecs(at, B.tablet))));
  const TURNS = TABLET_WORK.map((w, i) => ({who: w.by, card: P.tabCard(w.id), go: B.goes[i], back: w.to === 'closed' ? B.backs[i] : null})); // (who claims stays on the mission, where the name is: sectionCore `crewAt`)
  // the pages, in the order they play: the one a tab or the bar goes to comes in OVER the one before in `XF` s, which is under it until it is there
  const PAGES = [{id: 'board', from: B.web}, {id: 'records', from: B.toRecords}, {id: 'board', from: B.toBreaks}, {id: 'usage', from: B.toUsage}];
  const pageOf = (t, id) => {
    let i = -1;
    while (i + 1 < PAGES.length && t >= PAGES[i + 1].from) i++;
    if (i < 0) return {op: 0, over: false};
    const out = 1 - prog(t, B.pageOut, XF), now = PAGES[i], before = PAGES[i - 1];
    if (now.id === id) return {op: prog(t, now.from, XF) * out, over: true};
    return before && before.id === id && t < now.from + XF ? {op: out, over: false} : {op: 0, over: false};
  };
  const boardKey = t => (t < B.tabB ? 'actions' : t < B.toBreaks ? 'trainings' : t < B.toHist ? 'breaks' : 'durations'), boardFrom = {actions: -Infinity, trainings: B.tabB, breaks: -Infinity, durations: B.toHist}, boardBefore = {trainings: 'actions', durations: 'breaks'};

  // ---- what the picture shows at `t` ----
  function stateAt(t) {
    // 2 to 7 · the Overview: which board is on its page; after a tab was pressed, the board before (`was`) whose rows are still going over the new ones (`swap`: how far they
    // have gone: the new rows are there under them, never an empty table); the location the cursor opens on the first one
    const bp = pageOf(t, 'board'), key = boardKey(t), first = key === 'actions';
    const board = bp.op <= 0.001 ? null : {...bp, key, opened: !first || t >= B.unitOpen, fold: first ? {open: prog(t, B.unitOpen, M), rows: clamp((t - B.unitOpen) / ROWS_IN)} : {open: 1, rows: 1},
      swap: prog(t, boardFrom[key], SWAP_X), was: t < boardFrom[key] + SWAP_X ? boardBefore[key] ?? null : null, elapsed: Math.floor(Math.max(0, told.since(t, B.web))), scroll: {from: 'top', to: 'top', p: 0},
      dim: key === 'durations' ? prog(t, B.phoneIn, HIST_DIM.dur) * (1 - prog(t, B.phoneOut, 0.3)) : 0, // (7 · the columns after Duration, dimmed while the phone is there)
      picked: key === 'durations' && t >= B.types[0] ? IDS.durations[B.types.filter(at => t >= at).length - 1] : null}; // (7 · the row of the mission that is open in the phone: the product's picked row)
    // 7 · the phone at the History's right: how far it is there; the mission that is open in it (`now`, the nth of `OPENED`; none yet: its board), how far it has come
    // (`open`: the one before is under it until it is there)
    const now = B.types.filter(at => t >= at).length - 1;
    const phone = t < B.phoneIn || t > B.toUsage + 0.02 ? null : {op: prog(t, B.phoneIn, PHONE_RISE.fade) * (1 - prog(t, B.phoneOut, 0.3)), rise: prog(t, B.phoneIn, PHONE_RISE.dur, PHONE_RISE.ease), now, open: now < 0 ? 0 : prog(t, B.types[now], OPEN_IN)}; // (`rise`: how far it has come up into its place, a little over 1 on its way)
    // 5 · the records of the risks, open on his survey
    const rp = pageOf(t, 'records'), records = rp.op <= 0.001 ? null : {...rp, open: [1, 1], age: Math.max(0, told.since(t, B.toRecords)) + 5};
    // 8, 9 · the report: how far each level is open, how far its list has gone up
    const up = pageOf(t, 'usage'), usage = up.op <= 0.001 ? null : {...up, open: B.uOpen.map(at => prog(t, at, M)), scroll: prog(t, B.recScroll, M)};
    // 10 · the reasons: the deck, each card (how far it has popped, how far its record has flown, how far it has resolved)
    const vOp = prog(t, B.pageOut + 0.05, XF) * (1 - prog(t, B.old - 0.1, XF));
    const valued = vOp <= 0.001 ? null : {op: vOp, deck: popped(t, B.vDeck), cards: VALUE.map((v, i) => ({...v, pop: popped(t, B.vDeck + 0.25 + i * 0.07), fly: clamp((t - B.vCards[i]) / 0.5), ok: clamp((t - B.vCards[i] - 0.5) / 0.35)}))};
    // 11 · the old way
    const oOp = prog(t, B.old, XF) * (1 - prog(t, B.tablet, 0.2));
    const old = oOp <= 0.001 ? null : {op: oOp, since: t - B.old, work: B.oldWork - B.old, clip: B.oldClip - B.old, ask: B.oldAsk - B.old, strike: B.oldStrike - B.old, gone: B.tablet + 0.15 - B.old}; // (`gone`: its last pieces are still falling, fading, as the tablet comes in: never an empty picture; it was 0.05 s BEFORE the tablet, a third of a second of nothing)
    // 12 · the tablet: its timers, the work being done on it (how many of its moves have started, how far the last one is, the board's second each started at), its team,
    // and the dashboard that writes itself
    const tOp = prog(t, B.tablet, XF) * (1 - prog(t, B.artOut, TR)), workStep = B.claims.filter(at => t >= at).length;
    const tablet = tOp <= 0.001 ? null : {op: tOp, elapsed: Math.floor(boardSecs(t, B.tablet)),
      work: {step: workStep, p: workStep ? prog(t, B.claims[workStep - 1], M) : 1, at: claimedAt(), posted: t >= B.posted, born: Math.floor(boardSecs(B.posted, B.tablet)), pop: popped(t, B.posted)},
      team: t >= B.teamIn ? {op: 1, on: 1, people: crewAt(t, TABLET_TEAM, TURNS, B.teamIn)} : null,
      feed: {pop: popped(t, B.feed), rows: FEED.map(f => ({id: f.id, born: f.posted ? popped(t, B.posted + 0.15) : 1, // (`since`: the seconds since a move was written, under 0 before; `fly`: its dot, on its way from the tablet)
        moves: f.moves.map(i => ({i, to: TABLET_WORK[i].to, by: TABLET_WORK[i].by, at: claimedAt()[i], since: t - B.feeds[i], fly: clamp((t - B.feeds[i] + 0.38) / 0.38)}))}))}};
    return {board, records, usage, valued, old, tablet, phone};
  }
  return {
    words, layout, fps: CUT_FPS, B, captions: st.captions, scenes: [], marks: st.marks, hand, title: st.title, ui: st.ui, seconds: told.realAt(B.total), frames: Math.ceil(told.realAt(B.total) * CUT_FPS),
    ...told, cursorAt, stateAt, boardMarksAt: stairs.marksAt,
    // (the motion look: no band, the sentences' key words drawn its way, captions for the voice, and what it needs: `motionLook`)
    look: motion ? {keywords: true, captions: true, motion: motionLook()} : null,
    // THE FILM'S ILLUSTRATIONS, each from its first second to its last, in the plan's seconds (lib/storyboardIllustrations.mjs: the page shows each as a clip of its own)
    illustrations: motion
      ? [{id: 'pulse', from: 0, to: B.titleOut + 0.3}, {id: 'live', from: B.live - 0.2, to: B.web + 0.3}, {id: 'value', from: B.pageOut + 0.05, to: B.old + 0.1}, {id: 'oldway', from: B.old - 0.1, to: B.tablet + 0.1}, {id: 'feed', from: B.tablet - 0.1, to: B.artOut + 0.2}]
      : [{id: 'value', from: B.pageOut + 0.05, to: B.old + 0.1}, {id: 'oldway', from: B.old - 0.1, to: B.tablet + 0.1}, {id: 'feed', from: B.tablet - 0.1, to: B.artOut + 0.2}],
  };
  // THE MOTION LOOK OF THIS FILM (`MOTION_LAYOUT`; lib/remotion/motionCore.mjs; Certification Tracking's and Auditing Effectively's `motionLook` are its models):
  //   scenes  `pulse`, round the opening title, no words: the business's sites pop over it, a heartbeat is drawn under it as the title is read, each site beating as it
  //           passes, into the manager's phone at its end. `live`, line 2: the manager's screen, a blue disc, and four live windows fanning out round it (actions,
  //           trainings, risks, breaks), each joined to it, each with rows that keep changing; the camera then goes INTO the disc, which becomes the backdrop.
  //           components/remotion/MonitoringWebMotion.jsx draws them from these beats (the six reasons, the old way and the dashboard that writes itself are the film's
  //           own drawings in every telling: `stateAt`)
  //   cams    a slow push through each drawn scene; into the disc; the Overview a WINDOW that rises tilted, then is pushed in to the picture's edges before the cursor
  //           sets off (the boards are then edge to edge: their columns are outlined whole); IN on the Usage Report's table for its levels and its record
  //           (`USAGE_IN`), out again before the page changes; none on the History (its phone stands beside it); a slow push on the tablet
  //   tones   pale for the title and the live windows; BLUE from the disc on (the pages, and the six cards: bare white UI is always on the blue); pale for the old way,
  //           drawn for it; blue again behind the tablet and its dashboard; pale for the closing title under the logo
  //   steps   a long line's words change as he goes on, each part his own words
  function motionLook() {
    const line = (at, pose, until) => ({at, pose, dur: Math.max(1.5, until - at), ease: 'line'});
    const ts = told.titleSaid, word = (i, share) => (ts ? ts.from + (ts.starts?.[i] ?? share * ts.seconds) : share * B.titleOut); // (the second the narrator says the title's word `i`)
    const cams = [
      line(B.live + 0.2, about(1.07, HUB.x, HUB.y), B.push),
      {at: B.push, pose: about(16, HUB.x, HUB.y), dur: 0.5, ease: 'in'},
      {at: B.web - 0.02, pose: WINDOW_LOW, dur: 0}, {at: B.web, pose: WINDOW, dur: 1.0, ease: 'spring'}, {at: B.web + 1.05, pose: FULL_VIEW, dur: 0.9},
      // (7 · no camera on the History: its five columns and the phone at their right are both whole, the page at its own size)
      // 8, 9 · IN on the report's table as its first level opens, there until the record's last outline; out as the page goes
      {at: Math.max(B.toUsage + XF + 0.3, B.uOpen[0] - GO - 0.95), pose: USAGE_IN, dur: 0.9}, {at: B.pageOut - 0.45, pose: FULL_VIEW, dur: 0.4},
      line(B.value + 0.4, about(1.035, 800, 420), B.old - 0.35), {at: B.old - 0.35, pose: FULL_VIEW, dur: 0.3},
      line(B.old + 0.3, about(1.05, 800, 430), B.tablet - 0.35), {at: B.tablet - 0.35, pose: FULL_VIEW, dur: 0.3},
      line(B.tablet + 0.7, about(1.03, 800, 380), B.artOut), {at: B.artOut, pose: FULL_VIEW, dur: 0.3},
    ].filter(k => Number.isFinite(k.at)).sort((a, b) => a.at - b.at);
    const pulseGo = Math.max(0.5, word(0, 0.02) + 0.1), pulseEnd = Math.min(B.titleOut - 0.15, Math.max(pulseGo + 2.2, word(9, 0.8) + 0.5)); // (the heartbeat is drawn from "From anywhere" to "pulse")
    return {
      tones: [
        {at: 0, tone: 'pale'},
        {at: B.push + 0.4, tone: 'blue', dur: 0.05, x: HUB.x, y: HUB.y}, // (the disc the camera has gone into IS the blue backdrop)
        {at: B.old - 0.05, tone: 'pale', x: 800, y: 430},                // (the old way, drawn for the pale)
        {at: B.tablet - 0.05, tone: 'blue', x: 800, y: 380},             // (the product: the dashboard beside the tablet is bare white UI)
        {at: B.artOut, tone: 'pale', x: 800, y: 380},                    // (the closing title under the logo)
      ],
      scenes: {
        pulse: {from: 0, sites: [0, 1, 2, 3, 4].map(i => 0.25 + i * 0.09), go: pulseGo, end: pulseEnd, out: B.titleOut},
        live: {from: B.live, hub: B.live + 0.15, pops: LIVE.map((_, i) => B.live + 0.35 + i * 0.14), beat: Math.max(B.live + 1.3, saidAt(dashboards, d0, 'constant', 0.32)), push: B.push, out: B.push + 0.5},
      },
      // THE WORDS CHANGE AS HE GOES ON, EACH PART HIS OWN WORDS (`plain`: at the words' own size; components/remotion/MotionLook.jsx `MotionKey`)
      steps: {
        dashboards: [{at: Math.max(B.live + 1.2, saidAt(dashboards, d0, 'constant', 0.32) - 0.25), key: ['*Constant Visibility* Into Every Aspect'], plain: true}],
        actions: [{at: B.aCols[1] - 0.3, key: ['For *How Long*'], plain: true}, {at: B.aCols[2] - 0.3, key: ['And *By Who*'], plain: true}],
        trainings: [{at: B.tCols[1] - 0.3, key: ['For *How Long*'], plain: true}, {at: B.tCols[2] - 0.3, key: ['And *By Who*'], plain: true}],
        risks: [{at: B.rWhen - 0.3, key: ['*When*'], plain: true}, {at: B.rWho - 0.3, key: ['And *By Who*'], plain: true}],
        breaks: [{at: B.bCols[1] - 0.3, key: ['What Breaks Are *Pending*'], plain: true}, {at: B.bCols[2] - 0.3, key: ['What Breaks Were *Completed*'], plain: true}],
        durations: [{at: B.types[0] - 0.3, key: ['Of Every *Training, Task, Checklist*'], plain: true}, {at: B.types[3] - 0.3, key: ['*Audit, Survey, And Ticket*'], plain: true}],
        reports: [{at: B.uOpen[0] - GO * 0.6, key: ['Each *Location* Within An Organization'], plain: true}, {at: B.uOpen[1] - GO * 0.6, key: ['Each *Team* Within A Location'], plain: true},
          {at: B.uOpen[2] - GO * 0.6, key: ['Each *Person* Within A Team'], plain: true}, {at: B.uOpen[3] - GO * 0.6, key: ['Each *Mission* Performed By Person'], plain: true}],
        records: [{at: B.recMedia - 0.3, key: ['Each *Photo Or Video* Collected'], plain: true}, {at: B.recTrain - 0.4, key: ['Each *Training* Performed'], plain: true},
          {at: B.recTicket - 0.3, key: ['Each *Ticket* Created'], plain: true}, {at: B.recFix - 0.3, key: ['And *Resolution* Provided'], plain: true}],
        value: [{at: B.vCards[0] - 0.2, key: ['To *Demonstrate Compliance*'], plain: true}, {at: B.vCards[1] - 0.2, key: ['To Pass *Regulatory Audits*'], plain: true}, {at: B.vCards[2] - 0.2, key: ['To *Demonstrate Standards*'], plain: true},
          {at: B.vCards[3] - 0.2, key: ['To Reduce *Insurance Costs*'], plain: true}, {at: B.vCards[4] - 0.2, key: ['To Demonstrate *Due Care*'], plain: true}, {at: B.vCards[5] - 0.2, key: ['To Defend Against *Malicious Claims*'], plain: true}],
        seamless: [{at: B.claims[1] - 0.2, key: ['While *Guiding Teams* To Act On Time'], plain: true}, {at: B.claims.at(-1) - 0.2, key: ['And *With Precision*'], plain: true}],
      },
      cams,
      enters: {tablet: [B.tablet, 'tilt']}, // (the phone comes its own way, `PHONE_RISE`: up from under the page's edge)
      exits: {phone: B.phoneOut},
      em: MOTION_EM, logo: 'conclusion',
      // a page is on: it is a window, and the art is cut where the page ends
      pageAt: t => prog(t, B.web, XF) * (1 - prog(t, B.pageOut, 0.3)),
    };
  }
}
// The cut made from these words (the same object for the same words: a few are kept)
export const makeMonitoringWebCut = cutMaker(build);
