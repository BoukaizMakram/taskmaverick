// WORKFLOW AUTOMATION, a website video (the board `website-workflow`, a film only: no slides), told exactly as Training Innovation is (lib/remotion/microTrainingCut.mjs, the model:
// the same helpers, the same look): the user, 2026-11-30, with the narration of November 25, section "Workflow Automation" ("make it using remotion and same style as videos in
// /storyboard?video=all-videos with everything same", as for the first website video). Written, NOT played, rendered or looked at. Its art is components/remotion/WorkflowCut.jsx.
//
// THE SCRIPT IS THE USER'S, WORD FOR WORD (`NARRATION`: what the narrator says; its first line is the title, its last the closing title). The lines marked STEP are mine, each BETWEEN
// two of the script's, where the picture shows a step the script does not talk about (the user's rule: "do not change the main script, just add the in between steps"). The labels and
// the short sentences on the screen of the film told WITHOUT the narrator are mine (`SAYS`). The style is the Training films' and the Operations films': the title there from the first
// frame, its yellow line travelling under it with the voice; a line that only introduces what follows is a title in the middle (`INTRO_TITLES`: lines 2, 3, 25, 28); the words slide;
// a tablet or a board has its words in the band at the bottom; Ben R's phone big at the left with the words at its right; a mission is first its CARD with its type outlined, then it is
// opened (outside the phone: Training Innovation's `Swap`); what a thing raises is at its right with an arrow out of it; timers in REAL seconds; nothing about food.
// ONE thread: the Operations Team's board (its tablet), its missions all the way, and Ben R, the one who claims.
//   1 title        · "Success is optimized when teams take initiatives on their own": there from the first frame, underlined with the voice
//   2 noNeed       · a title in the middle (line 2: the problem)
//   3 guides       · a title in the middle (line 3: the answer, introducing the film)
//   4 personal     · three phones (Ben R, Anna F, Leo T), a face on each island: their Personal Boards get their missions, a round at a time ("assigned", "individuals"); "personal
//                    boards": the three phones outlined
//   5 teams        · the phones go, the team's tablet comes (the Operations Team: a mission being done, three done); "posted": four missions posted into Open one after the other; "team
//                    boards": the board's name outlined
//   6 aging        · "aging": the top Open mission's timer (Restock Shelves, posted first: the longer the timer, the higher) outlined
//   7 ticket       · it is LIFTED out of the tablet (the tablet goes), alone at the left, its timer running fast, orange, then red; "ticket": the alert ticket pops at its right, an arrow out of it
//   8 stamped      · it glides back into its place as the tablet comes back; "claiming": Ben R's avatar takes it to Claimed and sits where the name is; "stamped": he goes, his name is stamped on it
//   9 recognized   · his name stays outlined
//   10 execution   · his execution timer (the left one) outlined, counting
//   11 short       · a closed mission whose execution took 48 s: its execution timer outlined
//   12 long        · one that took 2 h 41 min: its execution timer outlined
//   13 best        · "best performers": the name on the mission done in good time; "worst": the two others' names
//   14 points      · the reward points of the open missions, one after the other
//   15 knowledge   · the cursor opens the tablet's Menu, then the Knowledge Base, which comes in over the board; "knowledge base": it is outlined
//   16 checkOpen   · STEP: Ben R's phone big at the left: a checklist on his board, its type outlined, pressed: it opens outside the phone
//   17 translate   · "press": ES at the top: the whole checklist in Spanish, its instructions outlined
//   18 embedded    · EN again; "imbedded": the page goes up to step 4, its training outlined; "refresh": its play pressed, the video expands under it and plays
//   19 planning    · the planning dashboard edge to edge (Precision Planning's page, this film's own names); "distribution": its locations outlined
//   20 planTeams   · STEP: "opens": the cursor opens West Location; "teams": its teams; "missions": their missions in each hour
//   21 balance     · "overloaded": the busiest team outlined; "underutilized": the lightest
//   22 flexible    · "flexible": the cursor opens Operations; "recur": the mission that recurs every three hours; "specific": the one at two set times
//   23 triggered   · the page goes: a mission being done at the left; "triggered": it is closed and the next one pops at its right, an arrow out of it; "prior": the first one outlined
//   24 onDemand    · the tablet again; "On-Demand": its plus, the On-Demand list; "press": Maintenance Request picked; it is posted at the bottom of Open
//   25 progress    · "response": the request's timer outlined; "track": it is claimed (Leo T); "completion": it is closed, outlined
//   26 qr          · the QR card and a visitor's phone: "scan": its camera on the code; "surveys": the survey opens; "requests": the card ("Request Support") outlined
//   27 processes   · a title in the middle (line 25)
//   28 simultaneous · a mission and, "several": the three it posts at once, purple lines branching to them; "simultaneously": the three outlined as one
//   29 sequence    · the camera moves on: a row of three posted one after the other ("sequence"), then a delivery inspected whose answer "Damaged: Yes" posts a return ("condition")
//   30 leadership  · a title in the middle (line 28)
//   31 informed    · the tablet again: "done" its Closed column, "being done" its Claimed column, "remains due" its Open column, each outlined whole
//   32 next        · "wasted": Ben R closes his mission; "next": he claims the one at the top of Open at once, outlined
//   33 engaging    · drawn art: three people's day, their tasks with idle gaps between them; "reducing": the gaps close; "between tasks": more tasks fit in the time saved
//   34 conclusion  · the closing title, typed in the middle, never fading
// Pure: no React, no Remotion.
import {ANCHOR, CURSOR, CUT_FPS, CUT_H, CUT_W, EASE, FIT, M, OUT, POP, POST, SAID, clamp, clock, cursorPlan, cutMaker, keyed, mix, prog, story, voiceOf} from './cutCore.mjs';
import {BOARD as TB, CAMS, CARD as TCARD, FULL, TABLET as TPX, boardPoint, slotRect, view} from './efficiencyCut.mjs';   // (Increased Efficiency's tablet, its board's places, its camera: scenes 5 to 14)
import {CARD_S as FS, FLOAT, PULSE} from './efficiencyRedo.mjs';
import {cutVoicePauses, cutVoiceSeconds} from './cutVoice.mjs';
import {voiceClock} from './efficiencyVoice.mjs';
import {CARD, DEVICE, EACH, MID, POPS, SIT, TABLET, TR, XF, agingOf, chainLayout, on, popped, rideAt, tabletCard, tabletLayout, tabletPlus, tellers, tg} from './sectionCore.mjs';
import {WORDS_AT} from './coachingCut.mjs';
import {PHONE_AT} from './microTrainingCut.mjs';

export {CUT_FPS, CUT_H, CUT_W};
export const WORKFLOW_BOARD = 'website-workflow'; // the board it is kept under (its variations, comments, retyped words: content/storyboard/website-workflow.json)
export const WORKFLOW_CUT_ID = 'WA-Cut';          // its id in the Remotion project, and where its retyped words are kept: edits.cuts['WA-Cut']
export const BOARD = {w: CUT_W, h: 744};          // a web page edge to edge, from the picture's top to the band of the words (its straight edge, y 744)
// the title: the script's first line, there from the first frame, ALL its words underlined in yellow as the narrator gets to them (the Training films' title)
export const TITLE_WORDS = {lines: ['Success Is Optimized When Teams', 'Take Initiatives On Their Own'], mark: {all: true, kind: 'underline'}};

// ---- the words of the film told without the narrator: {id: [label, lines]}, a label of two or three words, a sentence of two short lines (retyped: edits.cuts['WA-Cut']) ----
export const SAYS = {
  personal: ['Personal boards', ['Missions Are Assigned', 'To Each Person']],
  teams: ['Team boards', ['Missions Are Posted', 'For Whole Teams']],
  aging: ['Aging timer', ['Every Open Mission', 'Is Timed']],
  ticket: ['Delay alerts', ['A Late Mission', 'Alerts Managers']],
  stamped: ['Claimed', ['The Performer’s Name', 'Is Stamped On It']],
  recognized: ['Recognition', ['Every Contribution', 'Is Recognized']],
  execution: ['Execution timer', ['Every Execution', 'Is Timed Too']],
  short: ['Too short', ['Rushed Work Raises', 'Quality Concerns']],
  long: ['Too long', ['Slow Work Shows', 'Inefficiency']],
  best: ['Performance', ['The Best Stand Out', 'The Worst Are Seen']],
  points: ['Gamification', ['Reward Points', 'Motivate Teams']],
  knowledge: ['Knowledge base', ['Information At Hand', 'While Teams Work']],
  checkOpen: ['A checklist', ['A Checklist Is Sent', 'As A Mission']],
  translate: ['Any language', ['Translated At', 'The Press Of A Button']],
  embedded: ['Before critical work', ['Training Inside', 'The Workflow']],
  planning: ['Planning dashboards', ['Work Distribution', 'Is Optimized']],
  planTeams: ['Teams by the hour', ['Each Location Opens', 'To Its Teams']],
  balance: ['Balanced load', ['Never Overloaded', 'Never Underutilized']],
  flexible: ['Flexible schedules', ['Missions Recur', 'At Specific Times']],
  triggered: ['Triggered missions', ['One Mission Can', 'Trigger The Next']],
  onDemand: ['On-Demand', ['A Request Is Made', 'At A Press Of A Button']],
  progress: ['Response time', ['Progress Is Tracked', 'Until Completion']],
  qr: ['QR codes', ['Visitors Scan To Fill', 'Surveys Or Post Requests']],
  simultaneous: ['Processes', ['Several Missions', 'Posted At Once']],
  sequence: ['Sequences and conditions', ['In A Sequence', 'Or On Conditions']],
  informed: ['Everyone informed', ['Done, Being Done', 'And Still Due']],
  next: ['No idle time', ['The Next Mission', 'Is Always There']],
  engaging: ['Efficiency', ['Less Downtime', 'Between Tasks']],
};
// A LINE THAT INTRODUCES WHAT FOLLOWS IS A TITLE IN THE MIDDLE OF THE PICTURE (the user, 2026-11-28: "titles that are like introduction should be in center even in the middle of video"):
// typed in the middle as the opening title is, nothing under it (a sentence marked `closing`, CutParts `ClosingTitle`). Its lines (retyped under its id, as a closing title's)
export const INTRO_TITLES = {
  noNeed: ['There Is No Need For', 'Managers To Constantly', 'Guide Them, And Remind Them'],
  guides: ['Taskmaverick Automatically', 'Guides And Reminds Teams', 'To Ensure Timely Executions'],
  processes: ['Complex Processes Can Be Built', 'In Taskmaverick To Address', 'A Variety Of Conditions'],
  leadership: ['Taskmaverick Empowers Bottom-Up', 'Leadership, By Eliminating', 'The Need For Micro-Management'],
};
// the closing title (the script's last line), typed like the opening one; its id is `conclusion` (retyped under it, the narrator's line under 'conclusion:voice')
export const CLOSING_WORDS = ['Quality Also Improves', 'When Teams Are Trained And Guided', 'To Perform With Precision'];
// WHAT THE NARRATOR SAYS: THE USER'S SCRIPT, WORD FOR WORD (the narration of November 25, section "Workflow Automation"; its apostrophes as the docx has them, curly). The lines marked
// STEP are mine, each between two of the script's. Change a line here or in the script box over the video on the page ('<id>:voice'), then make its voice
// (`npm run gen:voice -- --video website-workflow --layout narrator`)
export const NARRATION = {
  title: 'Success is optimized when teams take initiatives on their own',
  noNeed: 'There is no need for managers to constantly guide them, and remind them',
  guides: 'Taskmaverick automatically guides and reminds teams, to ensure timely executions.',
  personal: 'Work missions can be automatically assigned to individuals on their personal boards',
  teams: 'Or work missions can be automatically posted for teams, on team boards',
  aging: 'Until a Mission is claimed, its aging duration is constantly measured.',
  ticket: 'When a Mission ages excessively, managers can be alerted with a ticket',
  stamped: 'Upon claiming a Mission, the performer’s name is stamped on it',
  recognized: 'People perform better when their contributions are recognized',
  execution: 'Each mission’s execution duration is also measured',
  short: 'Unreasonably short executions can raise concerns about work quality',
  long: 'Unreasonably long executions can indicate incompetence, or inefficiency',
  best: 'The best performers are always recognized, and the worst are easily identified',
  points: 'Reward points can be added to missions, to increase team motivation with gamification',
  knowledge: 'As teams work, access to information is readily available to them, in the knowledge base',
  checkOpen: 'For example, a checklist can be sent to a phone, as a mission', // STEP
  translate: 'Any information can be instantly translated to any language, at a press of a button.',
  embedded: 'Trainings can also be imbedded into workflows, to refresh teams prior to critical actions',
  planning: 'Managers are provided with Planning Dashboards, in order to optimize work distribution.',
  planTeams: 'Each location opens to its teams, with their missions in every hour', // STEP
  balance: 'Planning Dashboards ensure that teams are never overloaded, or underutilized',
  flexible: 'Scheduling can be flexible. Each mission can be planned to recur at specific times',
  triggered: 'Or a mission can be triggered, based on the occurrence of a prior mission',
  onDemand: 'A Mission can also be posted On-Demand to make a request, at a press of a button',
  progress: 'The requesting party can monitor the response time, and track progress until completion',
  qr: 'Customers and visitors can scan a QR code to fill surveys, or to post requests',
  processes: 'Complex processes can be built in Taskmaverick to address a variety of conditions',
  simultaneous: 'A Process can cause several missions to be posted simultaneously',
  sequence: 'Or a Process can post missions in a sequence, or condition them on prior factors',
  leadership: 'Taskmaverick empowers bottom-up leadership, by eliminating the need for micro-management',
  informed: 'Everyone is informed about what was done, what is being done, and what remains due',
  next: 'No time is wasted on wondering what to do next',
  engaging: 'Constantly engaging teams increases efficiency, by reducing downtime between tasks',
  conclusion: 'Quality also improves, when teams are trained and guided to perform with precision',
};

// ---- where things stand (stage px; the mobile film puts them elsewhere: components/remotion/WorkflowCut.jsx) ----
// 4 · three phones, the product's own (sectionCore `DEVICE`), as big as the room over the band allows, side by side; a face on each one's island (Automated Coaching's first scene)
export const PHONES = (() => { const k = 0.9, w = DEVICE.w * k, gap = 88, row = 3 * w + 2 * gap; return {k, w, gap, y: Math.round((BOARD.h - DEVICE.h * k) / 2), x: i => Math.round((CUT_W - row) / 2 + i * (w + gap)), face: 70}; })();
export const PEOPLE = [
  {who: 'ben', name: 'Ben R', missions: [{id: 'p-opening', kind: 'Checklist', title: 'Opening Checklist', points: 25}, {id: 'p-walk', kind: 'Checklist', title: 'Safety Walk', points: 20}]},
  {who: 'anna', name: 'Anna F', missions: [{id: 'p-prices', kind: 'Task', title: 'Update The Price Tags', points: 10}, {id: 'p-exits', kind: 'Checklist', title: 'Check The Fire Exits', points: 20}]},
  {who: 'leo', name: 'Leo T', missions: [{id: 'p-equipment', kind: 'Checklist', title: 'Inspect The Equipment', points: 15}, {id: 'p-report', kind: 'Task', title: 'Weekly Report', points: 10}]},
];
// 5 to 15, 24, 25, 31, 32 · THE TEAM'S TABLET (sectionCore `TABLET`: whole, in the middle of the room) and where its Open column's cards are on it, in stage px (`tabletLayout`)
export const TAB = TABLET;
export const LAND = tabletLayout();
// the Operations Team's board: four missions posted in the film (into Open, the first posted on top), one being done, three done (their timers stopped). `age`, `exec`: seconds
// when the tablet first comes; a closed mission's are its own. `order`: a column's order (Open: the smaller higher; Claimed and Closed: the larger higher, the latest on top)
export const TEAM = 'Operations Team';
const POSTED = [
  {id: 'restock', title: 'Restock Shelves', type: 'Task', points: 10},
  {id: 'workspace', title: 'Clean The Workspace', type: 'Task', points: 10},
  {id: 'inventory', title: 'Count Inventory', type: 'Checklist', points: 15},
  {id: 'safety', title: 'Safety Check', type: 'Checklist', points: 20},
];
const STORAGE = {id: 'storage', title: 'Check The Storage Room', type: 'Checklist', points: 15, performer: 'Carla M', age: 1640, exec: 760};
const DONE = [ // (11 · the short one, 12 · the long one, 13 · the one done in good time)
  {id: 'windows', title: 'Clean The Windows', type: 'Task', points: 10, performer: 'Anna F', age: 1865, exec: 1160, order: 3},
  {id: 'delivery', title: 'Receive The Delivery', type: 'Checklist', points: 20, performer: 'Dan K', age: 10720, exec: 9690, order: 2},
  {id: 'lights', title: 'Check The Lights', type: 'Task', points: 5, performer: 'Leo T', age: 130, exec: 48, order: 1},
];
const REQUEST = {id: 'req', title: 'Maintenance Request', type: 'Survey', points: null};
// 24 · the tablet's On-Demand list: [kind, title, id] (what the cursor picks is demand-<id>)
export const DEMAND = [['Task', 'Restock Supplies'], ['Checklist', 'Room Inspection'], ['Survey', 'Maintenance Request', 'maintenance-request'], ['Task', 'IT Support'], ['Task', 'Cleaning Request']];
// 8 · Ben R's avatar takes the mission (sectionCore `rideAt`): where it pops, at the left of the tablet, level with the top card of Open
export const SEAT = {x: 222, y: Math.round(LAND.slot(0).y + (CARD.h * LAND.k - 84) / 2), s: 84};
// 7 · the mission alone at the left, the alert ticket at its right (sectionCore `chainLayout`: the card 1.3 times the board's)
export const CHAIN = chainLayout({leftW: CARD.w * 1.3, k: 1.3, right: 'ticket'});
export const ALONE = {x: CHAIN.left, y: Math.round(MID.y - (CARD.h * 1.3) / 2), k: 1.3};
// 23 · a mission and the one it triggers: the same chain, two missions
export const TRIG = chainLayout({leftW: CARD.w * 1.3, k: 1.3, right: 'mission'});
// 16 to 18 · Ben R's phone, big at the left of its words: Training Innovation's (`PHONE_AT`, Automated Coaching's `BIG`), the same phone at the same place
export {PHONE_AT};
// 26 · the QR card (940 x 660 drawn `k` times) at the left of the visitor's phone (the product's, 0.86 of its px: as tall as the room over the band allows), centered together
export const QR_AT = (() => {
  const k = 0.72, w = 940 * k, h = 660 * k, pk = (BOARD.h - 56) / DEVICE.h, pw = DEVICE.w * pk, gap = 110, x = Math.round((CUT_W - (w + gap + pw)) / 2);
  return {card: {left: x, top: Math.round(MID.y - h / 2), scale: k}, phone: {x: x + w + gap, y: 28, k: pk}};
})();
// 22 · the planning dashboard's own data, this film's names (components/sections/PlanningStage.jsx takes it: nothing about food; the teams `ops` and `kitchen` keep those ids, the page
// opens them by them). Customer Service has the most each hour, Administration the least
export const PLAN_DATA = {
  unit: 'West Location',
  others: [['East Location', 5], ['North Plant', 8], ['South Plant', 7], ['Downtown Store', 4], ['Riverside Office', 9], ['Airport Branch', 3], ['Harbor Warehouse', 5]].map(([name, teams]) => ({name, teams})),
  teams: [
    {id: 'ops', name: 'Operations', missions: [
      {id: 'opening', name: 'Opening Checklist', position: 'Manager', hours: [8, 17], rule: 'Daily at 8:00 AM and 5:00 PM'},
      {id: 'restroom-ops', name: 'Restroom Cleaning', position: 'Staff', hours: [9, 12, 15, 18], rule: 'Every 3 hours, starting at 9:00 AM'},
      {id: 'walk', name: 'Safety Walk', position: 'Supervisor', hours: [10, 14], rule: 'Daily at 10:00 AM and 2:00 PM'},
    ]},
    {id: 'kitchen', name: 'Facilities', missions: [
      {id: 'restroom-kitchen', name: 'Restroom Cleaning', position: 'Staff', hours: [10, 16], rule: 'Daily at 10:00 AM and 4:00 PM'},
      {id: 'temp', name: 'Equipment Check', position: 'Technician', hours: [7, 11, 15, 19], rule: 'Every 4 hours, starting at 7:00 AM'},
    ]},
    {id: 'support', name: 'Support', count: 4, hours: [9, 10, 11, 14, 15, 16]},
    {id: 'admin', name: 'Administration', count: 2, hours: [9, 14]},
    {id: 'service', name: 'Customer Service', count: 6, hours: [8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 14, 14, 15, 16, 16, 17]},
    {id: 'maintenance', name: 'Maintenance', count: 3, hours: [7, 12, 15, 16]},
  ],
};
export const BUSY = 'service', LIGHT = 'admin';
// 28, 29 · THE PROCESS: one tree of cards (sectionCore `Card`), in stage px. 28: the mission that starts it at the left, the three it posts at once at its right (`BRANCH`). 29: the camera
// moves on (`SHIFT` px to the left, what is left behind fading): a sequence of three, one after the other (`ROW`), and under it a delivery whose answer posts a return (`COND`)
export const NODE_K = 1.15;
const NODE = {w: CARD.w * NODE_K, h: CARD.h * NODE_K};
export const TREE = (() => {
  const gap = 34, top = Math.round(MID.y - (3 * NODE.h + 2 * gap) / 2), root = {x: 150, y: Math.round(MID.y - NODE.h / 2)}, kids = [0, 1, 2].map(i => ({x: 820, y: top + i * (NODE.h + gap)}));
  return {gap, root, kids, bus: Math.round((root.x + NODE.w + 820) / 2), node: NODE, pad: 12, box: {x: 820 - 14, y: top - 14, w: NODE.w + 28, h: 3 * NODE.h + 2 * gap + 28}};
})();
export const SHIFT = 520;
export const ROW = (() => { const k = 1, w = CARD.w * k, gap = 150, x0 = Math.round((CUT_W - (3 * w + 2 * gap)) / 2); return {k, w, h: CARD.h * k, x: i => x0 + i * (w + gap), y: 120}; })();
export const COND = {y: 430, label: {w: 168, h: 40}};
export const PROCESS = {
  root: {id: 'open-store', kind: 'Checklist', title: 'Open The Store', points: 25, who: 'Ben R'},
  kids: [{id: 'lights-on', kind: 'Task', title: 'Turn On The Lights', points: 5}, {id: 'doors', kind: 'Task', title: 'Unlock The Front Doors', points: 5}, {id: 'alarm', kind: 'Checklist', title: 'Check The Alarm System', points: 10}],
  row: [{id: 'count', kind: 'Checklist', title: 'Count Inventory', points: 15, who: 'Leo T'}, {id: 'order', kind: 'Task', title: 'Order Supplies', points: 10}, {id: 'receive', kind: 'Checklist', title: 'Receive Supplies', points: 15}],
  cond: [{id: 'inspect', kind: 'Checklist', title: 'Inspect The Delivery', points: 15, who: 'Dan K'}, {id: 'return', kind: 'Task', title: 'Return Damaged Items', points: 10}],
  answer: 'Damaged: Yes',
};
// 33 · THE DAY OF THREE PEOPLE (drawn art, not the product's UI: components/remotion/WorkflowCut.jsx `ShiftArt`): their tasks one after the other in a day, the idle time between them;
// each task [length, its shade], in tenths of the day, with the idle gap after it; `more`: what fits in once the gaps have closed
export const SHIFTS = [
  {who: 'ben', name: 'Ben R', tasks: [[1.6, 0], [1.1, 1], [1.3, 2], [0.9, 0]], gaps: [0.7, 1.0, 0.6], more: [[0.9, 1], [0.8, 2]]},
  {who: 'carla', name: 'Carla M', tasks: [[1.2, 1], [1.5, 2], [1.0, 0], [1.1, 1]], gaps: [0.9, 0.5, 0.9], more: [[1.0, 0], [0.7, 2]]},
  {who: 'leo', name: 'Leo T', tasks: [[1.0, 2], [1.3, 0], [0.8, 1], [1.4, 2]], gaps: [0.8, 0.9, 0.7], more: [[1.1, 1], [0.9, 0]]},
];

// ---- the speeds of this film ----
const SEEN = 0.8;    // a mission's type is outlined this long before the cursor sets off to open it (Training Innovation's)
const GO = CURSOR.go + CURSOR.lead; // from where the cursor sets off to its click
const PRESS = 0.5, TAP = 0.3;       // a card seen pressed; a button
const ROUND = POST.each * 2;        // a round of missions on the three phones: one each, one after the other
const TOGGLE = {x: 0.03, y: 0.5};   // a row of the planning page is pressed at its left, where its toggle is (Precision Planning's)
// A MISSION OPENS OUTSIDE THE PHONE (Training Innovation's, the user, 2026-11-30): pressed, the clicked card stays while the phone fades out under it, then it expands into the whole
// mission (components/remotion/MicroTrainingCut.jsx `Swap`; the same numbers as lib/remotion/microTrainingCut.mjs `SWAP`)
const SWAP = {press: 0.1, gone: XF, gap: 0.12, in: 0.6};
const swapIn = at => at + SWAP.press + SWAP.gone + SWAP.gap;
const AGING_RATE = 1400; // the lifted mission's timer runs this many seconds a second between its colors (sectionCore `agingOf`)
// 5 TO 14 · THE TEAM'S BOARD AS INCREASED EFFICIENCY SHOWS IT (the user, 2026-11-30, of these scenes, whose names were outlined by small yellow rings: "fix highlighting here, by doing
// what we did in increased effeciency exactly!!!!! why you don't follow our old videos ... like the 4 missions then they go inside tablet then we zoom in to what we highlight"):
// Increased Efficiency's own pieces and numbers (lib/remotion/efficiencyRedo.mjs, its film as it plays, Variation 10; components/remotion/EfficiencyRedo.jsx `Tablet`, `Card`):
//   - the four missions ALONE, big (`FLOAT_CAM`, its missions' column at 1.47 times), posted one after the other (`IE.post`, its Variation 11's); at "team boards" the tablet comes
//     in round them and they LAND in its Open column;
//   - the camera goes closer on what is talked about (`OPEN_CAM`: Open, for the aging; `DONE_CAM`: Claimed and Closed with Open darkened, for the names and the execution times)
//     and back (its `CAMS.whole`);
//   - NOTHING IS OUTLINED ON THE BOARD: a timer pops (held while it is talked about); a name and an execution timer pop and STAY bigger, bold, on a yellow strip (`IE.name`,
//     `IE.exec`, `IE.strip`: its `NAME`, `EXEC`, `STRIP`), until their words go; the points pop in.
// From the Knowledge Base on, the tablet is MotionTablet again (the same board in the same place, the camera back to the whole tablet)
const IE = {post: {each: 0.5, fade: 0.65}, name: {peak: 1.9, big: 1.55}, exec: {peak: 1.4, big: 1.3}, strip: 0.45};
const FLOAT_CAM = {fx: ANCHOR.x, fy: ANCHOR.y, z: 1.47};
const colMid = c => boardPoint(FULL, TB.col(c) + TCARD.w / 2, 0).x, CAM_Y = (boardPoint(FULL, 0, TB.tabTop).y + boardPoint(FULL, 0, TB.slot(2) + TCARD.h).y) / 2;
const DONE_CAM = {fx: (colMid(1) + colMid(2)) / 2, fy: CAM_Y, z: 1.5}, OPEN_CAM = {fx: colMid(0), fy: CAM_Y, z: 1.5};
// 11, 12 · THE TABLET STAYS AND GOES TO THE LEFT, the ticket a mission raises at its right (the user, 2026-11-30: "keep tablet, just move it to the left then show the ticket raised,
// by an arrow from the mission that raised it"): the whole tablet, moved `LEFT` px to the left so that it and the ticket (`TICKET`: `gap` px from its frame, `k` times the board's
// card) are centered in the picture together; the ticket level with the mission that raised it, a straight arrow out of that mission's right edge (both are in Closed, the right column)
const LEFT = 214, LEFT_CAM = {fx: ANCHOR.x + LEFT, fy: ANCHOR.y, z: 1};
const TICKET = {x: FULL.x + FULL.w * (TPX.frame.x + TPX.frame.w) / TPX.w - LEFT + 96, k: 1};
export const IE_IDS = ['restock', 'workspace', 'inventory', 'safety', 'storage', 'windows', 'delivery', 'lights'];
const popIn = (t, at, peak = 1.45) => { if (at == null || t < at) return {o: 0, s: 0.4}; const q = clamp((t - at) / PULSE.up); return {o: clamp(q / 0.5), s: mix(mix(0.4, peak, POP(q)), 1, prog(t, at + PULSE.up + PULSE.hold, PULSE.down))}; };
const pulse = (t, at, peak = 1.4, hold = PULSE.hold) => (at == null || t < at ? 1 : mix(mix(1, peak, POP(clamp((t - at) / PULSE.up))), 1, prog(t, at + PULSE.up + hold, PULSE.down)));
// what pops and STAYS until `end` ({s, b, w, o}: its scale, how bold, its strip drawn and seen), Increased Efficiency's `staysAt`; `spans` [[at, end] ...]: the last one begun
function staysAt(at, end, look, t) {
  if (at == null || t < at) return {s: 1, b: 0, w: 0, o: 0};
  const back = prog(t, end, TR), up = mix(1, look.peak, POP(clamp((t - at) / PULSE.up))), held = mix(up, look.big, prog(t, at + PULSE.up + 0.2, PULSE.down));
  return {s: mix(held, 1, back), b: clamp((t - at) / 0.25) * (1 - back), w: EASE(clamp((t - at) / IE.strip)), o: 1 - back};
}
const looks = (spans, look, t) => { const sp = (spans ?? []).filter(([at]) => t >= at).at(-1); return sp ? staysAt(sp[0], sp[1], look, t) : {s: 1, b: 0, w: 0, o: 0}; };
// 18 · the checklist's training video (Training Innovation's: three photographs pushed in and cross-faded, 8.4 s)
const LIFT_S = 8.4;
const KB_CLIP = 7.1; // 15 · the Knowledge Base's video: the fire drill, Workplace Safety's (components/remotion/WorkflowCut.jsx `KB_ITEM`; cut by the next scene)

// ---- what the cursor presses and what is outlined: each layer says its name (`data-rc-layer`, SectionParts.jsx `Layer`) ----
const T = 'tablet', card = id => tabletCard(T, id);
const P = {
  board: who => `[data-rc-layer="phones"] [data-rc-phone="${who}"] .ph-screen`,
  dept: on(T, '.mi-department'), card, pill: id => `${card(id)} .chip-pill`, exec: id => `${card(id)} .chip-exec`, who: id => `${card(id)} .chip-who`, points: id => `${card(id)} .chip-points`,
  column: n => on(T, `.mi-columns > section:nth-child(${n})`),
  menu: on(T, '.tbl-header [aria-label="Menu"]'), kb: on(T, '.bn-menu-item:has(img[src="/board-icons/team-book.svg"])'), kbPanel: on(T, '.iq-knowledge'), kbCard: on(T, '[data-iq-target="kb-type-2"]'), kbVideo: on(T, '[data-iq-target="kb-video"]'),
  add: tabletPlus(T), demand: tg(T, 'demand-maintenance-request'),
  alone: tg('chain', 'restock'), alert: tg('chain', 'alert'),
  checkCard: tg('work', 'check-card'), checkKind: `${tg('work', 'check-card')} .chip-kind`, translate: tg('work', 'translate'), esBrief: tg('work-es', 'instructions'),
  tile: tg('work', 'training-4'), trainPlay: tg('work', 'play-4'), player: tg('work', 'work-player'),
  plan: key => tg('plan', key), planWin: on('plan', '.sec-scroll'),
  prior: tg('trig', 'prior'), after: tg('trig', 'after'),
  camera: tg('qrphone', 'camera'), form: tg('qrphone', 'form'), qr: on('qrcard', '.sec-qrcard'),
  node: id => tg('tree', id), box: tg('tree', 'all-three'), cond: tg('tree', 'cond'),
};

// where the narrator gets to a word of his line, as a share of the `seconds` the line takes (Training Innovation's `saidShare`, lib/remotion/efficiencyVoice.mjs `voiceClock`); no line,
// or no such word: `or`
function saidShare(c, word, or = 0.5, seconds = 0, measured = null, nth = 1) {
  if (!c.voice) return or;
  const said = voiceClock(c.voice, seconds, {comma: SAID.comma, stop: SAID.stop, measured}), x = said.items.filter(i => i.w && i.w.toLowerCase().replace(/[^a-z-]/g, '').startsWith(word))[nth - 1];
  return x ? x.from / said.seconds : or;
}

// ---- the cut, made from its words ----
// words: {key: text} (lib/remotion/cutWords.mjs). `layout`: none (the film told with its own words on the screen and in the voice) or `NARRATOR` (lib/remotion/cutCore.mjs: the same film,
// the narrator saying the user's script). -> the cut: its beats (`B`), its words, its length, and what follows the time (`stateAt`, `marksAt`, `cursorAt`, `artAt` ...)
function build(words, {layout = null} = {}) {
  const voicing = voiceOf(WORKFLOW_CUT_ID, layout, NARRATION), st = story(words, {title: TITLE_WORDS, slide: true, ...voicing}), {B} = st;
  const {hand, click, leave, finish: handDone} = cursorPlan();
  const {say, next, last, acted, read} = tellers(st, SAYS);
  // how long a sentence's action can take for it to be played at its own speed and end on the narrator's last word (cutCore `FIT`): his line's seconds; none: `min`
  const paceOf = (c, min) => (c.voice ? Math.max(min, cutVoiceSeconds(voicing.voice, c.id, c.voice) - FIT.early - FIT.lead) : min);
  const lineOf = c => (c.voice ? cutVoiceSeconds(voicing.voice, c.id, c.voice) : 0), foundIn = c => (c.voice ? cutVoicePauses(voicing.voice, c.id, c.voice) : null);
  // the second the narrator gets to `word` in sentence `c` whose action takes `own` s (none said: `or` of the way); `nth`: the word's nth time in the line
  const saidAt = (c, own, word, or, nth = 1) => c.written + saidShare(c, word, or, lineOf(c), foundIn(c), nth) * own;
  // a click that lands at `at` (once the cursor can be there: never before `after`)
  const clickAt = (at, target, after = -Infinity, anchor = null) => click(Math.max(at, after) - GO, target, anchor);
  const mark = st.mark;
  // the words at the phone's right, in the middle of the picture's height (Training Innovation's, Automated Coaching's phone scenes)
  const beside = () => ({beside: {x: WORDS_AT.x, y: Math.round(WORDS_AT.mid), moveAt: null, follow: null}});
  // a line that introduces what follows: a title in the middle, nothing under it
  const titled = (id, at) => { const c = st.say(id, '', INTRO_TITLES[id], at); c.closing = true; read(c); return c; };
  // the title is there from the first frame, its words underlined as the narrator reads it
  st.title.still = true;
  B.mark = 0.9;

  // 2, 3 · two titles in the middle, one after the other: the problem, then the answer
  const noNeed = titled('noNeed', B.titleOut + 0.25);
  const guides = titled('guides', next(noNeed) + 0.25);

  // 4 · THREE PHONES come in with the words, each one's face on its island; "assigned": a mission on each, one after the other; "individuals": a second round; "personal boards":
  // the three phones' boards outlined
  const personal = say('personal', next(guides) + 0.15);
  B.phones = personal.at;
  const p0 = paceOf(personal, 4);
  B.rounds = [Math.max(personal.written, B.phones + TR, saidAt(personal, p0, 'assigned', 0.25) - 0.1)];
  B.rounds.push(Math.max(B.rounds[0] + 3 * ROUND + 0.3, saidAt(personal, p0, 'individuals', 0.55)));
  B.boards = Math.max(B.rounds[1] + 3 * ROUND + POPS, saidAt(personal, p0, 'personal', 0.8) - 0.1); // (the three boards outlined together)
  acted(personal, Math.max(personal.written + p0, B.boards + 0.5));
  mark(B.boards, personal.until, PEOPLE.map(p => P.board(p.who)), 6);
  // 5 · THE TEAM'S TABLET comes in as the phones go (the Operations Team: one mission being done, three done); "posted": four missions posted into Open, one after the other, the first on
  // top; "team boards": the board's name outlined
  const teams = say('teams', next(personal));
  B.tab0 = teams.at; // (the tablet's clock: every timer on it goes on from here, a second a second, through all its scenes)
  const t0 = paceOf(teams, 3.6);
  // (Increased Efficiency's: the four ALONE, big, posted one after the other; "team boards": the tablet comes in round them and they land in its Open column)
  const firstPost = Math.max(teams.written, B.tab0 + XF + 0.1, saidAt(teams, t0, 'posted', 0.45) - 0.15);
  B.posts = POSTED.map((_, i) => firstPost + i * IE.post.each);
  B.toBoard = Math.max(B.posts.at(-1) + IE.post.fade, saidAt(teams, t0, 'team', 0.85, 2) - 0.1);
  acted(teams, Math.max(teams.written + t0, B.toBoard + TR + 0.4));
  // 6 · "Until a Mission is claimed, its aging duration is constantly measured.": the top Open mission's timer, outlined while it runs
  const aging = say('aging', next(teams));
  // (the camera goes closer on Open as his words come; "aging": the top mission's timer pops, and stays big while he talks about it)
  const a0 = paceOf(aging, 3);
  B.agingCam = aging.at;
  B.agingOn = Math.max(aging.written, B.agingCam + TR, saidAt(aging, a0, 'aging', 0.45) - 0.2);
  acted(aging, Math.max(aging.written + a0, B.agingOn + 1));
  // 7 · "When a Mission ages excessively, managers can be alerted with a ticket": the mission is LIFTED out of the tablet to the left (the tablet goes); "ages": its timer runs fast,
  // orange, then red (its pill pops at each); "ticket": the alert ticket pops at its right, an arrow out of it, outlined
  const ticket = say('ticket', next(aging));
  B.ticketCam = ticket.at;   // (the camera back to the whole tablet, then the mission is lifted out of it)
  B.lift = ticket.at + TR;
  const k0 = paceOf(ticket, 4.4);
  B.tick = Math.max(ticket.written, B.lift + M, saidAt(ticket, k0, 'ages', 0.2));
  const age = agingOf({real: st.realAt, pop: B.posts[0], tick: B.tick, rate: AGING_RATE});
  B.alert = Math.max(age.red + 0.35, saidAt(ticket, k0, 'ticket', 0.85));
  acted(ticket, Math.max(ticket.written + k0, B.alert + POPS + 0.1));
  mark(B.tick, B.alert - 0.05, [tg('chain', 'restock-pill')], 5);
  mark(B.alert + POPS, ticket.until, [P.alert], 6);
  // 8 · "Upon claiming a Mission, the performer's name is stamped on it": the ticket goes, the mission glides back into its place as the tablet comes back; "claiming": Ben R's avatar
  // pops at the left of the tablet, goes to the mission's edge, takes it to Claimed (it lands at the top) and sits where the name is; "stamped": he goes, his name is stamped there
  const stamped = say('stamped', next(ticket));
  B.unlift = stamped.at;
  B.backIn = B.unlift + M; // (the card is in its place: the tablet's own card takes over)
  const s0 = paceOf(stamped, 4.2);
  B.faceIn = Math.max(stamped.written, B.backIn + 0.1, saidAt(stamped, s0, 'claiming', 0.15) - 0.3);
  B.faceGo = B.faceIn + 0.45;
  B.claim = B.faceGo + M + 0.1;    // (the board's move: the mission goes to Claimed with the avatar on its edge)
  B.settle = B.claim + M + 0.05;   // (the avatar goes to the name's place)
  B.stamp = Math.max(B.settle + SIT + 0.05, saidAt(stamped, s0, 'stamped', 0.78));
  acted(stamped, Math.max(stamped.written + s0, B.stamp + 0.6));
  // 9 · "People perform better when their contributions are recognized": his name stays outlined
  // (the camera goes closer on Claimed and Closed, Open darkened; "contributions": every name pops one after the other and stays, bold on its yellow strip)
  const recognized = say('recognized', next(stamped));
  const rc0 = paceOf(recognized, 2.6);
  B.doneCam = recognized.at;
  B.namesOn = Math.max(recognized.written, B.doneCam + TR, saidAt(recognized, rc0, 'contributions', 0.6) - 0.3);
  acted(recognized, Math.max(recognized.written + rc0, B.namesOn + 3 * 0.3 + 0.8));
  // 10 · "Each mission's execution duration is also measured": his execution timer (the left one), outlined, counting
  const execution = say('execution', next(recognized));
  const e0 = paceOf(execution, 2.6);
  // ("execution": every execution timer pops one after the other and stays, bold on its strip, moved clear of its timer pill)
  B.execOn = Math.max(execution.written, saidAt(execution, e0, 'execution', 0.3) - 0.2);
  acted(execution, Math.max(execution.written + e0, B.execOn + 4 * 0.3 + 0.8));
  // 11, 12 · "short": the execution timer of the mission done in 48 s, in Closed; "long": the one that took 2 h 41 min
  // 11, 12 · THE CONCERNS THEY RAISE, AS EXCEPTION MANAGEMENT SHOWS THEM (the user, 2026-11-30: "what about raising concerns for long/short execution"; that film's "Based On
  // Unreasonable Executions": "Execution timer on Clean Room showing 1 min ... leads to ticket 'Quality Concern'"): the mission comes out of the tablet ALONE at the left (the tablet
  // goes, as for the ticket of scene 7), its execution time outlined; then the ticket pops at its right, an arrow out of it, outlined. "short": Check The Lights, done in 48 s,
  // out of its place; "concerns": the Quality Concern. Then a change of screen ("a cause replaces the one before", that film's way): "long": Receive The Delivery, 2 h 41 min, where
  // the first was; "indicate": an Efficiency Concern. The tablet comes back for the best and the worst
  const short = say('short', next(execution));
  const h0 = paceOf(short, 3.4);
  B.sLift = short.at;
  B.shortOn = Math.max(short.written, B.sLift + M, saidAt(short, h0, 'short', 0.15) - 0.2);
  B.qAlert = Math.max(B.shortOn + 0.8, saidAt(short, h0, 'concerns', 0.6));
  acted(short, Math.max(short.written + h0, B.qAlert + POPS + 0.3));
  mark(B.shortOn, B.qAlert - 0.05, [tg('concern', 'lights-exec')], 5);
  mark(B.qAlert + POPS, short.until, [tg('concern', 'quality')], 6);
  const long = say('long', next(short));
  const l0 = paceOf(long, 3.4);
  B.lSwap = long.at;
  B.longOn = Math.max(long.written, B.lSwap + XF + POPS, saidAt(long, l0, 'long', 0.15) - 0.2);
  B.eAlert = Math.max(B.longOn + 0.8, saidAt(long, l0, 'indicate', 0.5));
  acted(long, Math.max(long.written + l0, B.eAlert + POPS + 0.3));
  mark(B.longOn, B.eAlert - 0.05, [tg('concern', 'delivery-exec')], 5);
  mark(B.eAlert + POPS, long.until, [tg('concern', 'efficiency')], 6);
  // 13 · "best performers": the name on the mission done in good time; "worst": the two others' names
  const best = say('best', next(long));
  const b0 = paceOf(best, 3.6);
  B.concernBack = best.at; // (the concern goes, the tablet comes back, the camera still closer on Claimed and Closed)
  B.bestOn = Math.max(best.written, B.concernBack + XF + 0.1, saidAt(best, b0, 'best', 0.12) - 0.1);
  B.worstOn = Math.max(B.bestOn + 0.9, saidAt(best, b0, 'worst', 0.62));
  acted(best, Math.max(best.written + b0, B.worstOn + 1)); // ("best": that name pops and stays on its strip; "worst": the two others')
  // 14 · "Reward points can be added to missions": the points of the open missions, one after the other
  const points = say('points', next(best));
  // (the camera back to the whole tablet; "points": the four missions' points pop in, one after the other, as Increased Efficiency's do)
  const o0 = paceOf(points, 3.6);
  B.camOut = points.at;
  B.pointsOn = POSTED.map((_, i) => Math.max(points.written, B.camOut + TR, saidAt(points, o0, 'points', 0.15) - 0.15) + i * 0.3);
  acted(points, Math.max(points.written + o0, B.pointsOn.at(-1) + 1));
  // 15 · "As teams work, access to information is readily available to them, in the knowledge base": "access": the cursor opens the tablet's Menu; "readily": the Knowledge Base,
  // which comes in over the board, its cards one after the other; "knowledge base": it is outlined. (Nothing is opened in it: the next line opens a mission)
  const know = say('knowledge', next(points));
  B.ieOut = know.at; // (Increased Efficiency's board gives way to MotionTablet: the same board, the same place)
  const n0 = paceOf(know, 4.4);
  B.menu = clickAt(Math.max(know.written + GO, saidAt(know, n0, 'access', 0.2)), P.menu);
  B.kbItem = clickAt(Math.max(B.menu + 0.4 + GO, saidAt(know, n0, 'readily', 0.5)), P.kb);
  // (SINCE 2026-11-30 as Improved Quality's film has it: "knowledge base": the cursor opens Onboarding, whose video plays, outlined; no outline round the whole panel)
  B.kbOpen = clickAt(Math.max(B.kbItem + 0.45 + GO, saidAt(know, n0, 'knowledge', 0.85)), P.kbCard, -Infinity, {x: 0.82, y: 0.5});
  leave();
  B.kbPlay = B.kbOpen + M;
  acted(know, Math.max(know.written + n0, B.kbPlay + 1.2));
  mark(B.kbPlay + 0.15, know.until, [P.kbVideo], 7);
  // 16 · STEP: "For example, a checklist can be sent to a phone, as a mission": the tablet goes, Ben R's phone big at the left, the words at its right; the checklist on his board, its
  // type outlined at "checklist", pressed at "mission": it opens OUTSIDE THE PHONE (Training Innovation's `Swap`)
  const checkOpen = say('checkOpen', next(know), beside());
  B.check = checkOpen.at;
  const c0 = paceOf(checkOpen, 2.6);
  B.checkKind = Math.max(checkOpen.written, B.check + XF + 0.1, saidAt(checkOpen, c0, 'checklist', 0.3) - 0.1);
  B.openCheck = clickAt(Math.max(B.checkKind + SEEN + GO, saidAt(checkOpen, c0, 'mission', 0.85)), P.checkCard);
  leave();
  B.checkReady = swapIn(B.openCheck) + SWAP.in + 0.1;
  acted(checkOpen, Math.max(checkOpen.written + c0, B.openCheck + 0.2));
  mark(B.checkKind, B.openCheck, [P.checkKind], 5);
  // 17 · "Any information can be instantly translated to any language, at a press of a button.": "press": the cursor presses ES at the top of the mission, the whole checklist turns
  // Spanish in place (a Spanish copy fading in over it); its instructions, outlined
  const translate = say('translate', next(checkOpen), beside());
  const r0 = paceOf(translate, 3.2);
  B.es = clickAt(Math.max(B.checkReady + GO, saidAt(translate, r0, 'press', 0.7)), P.translate);
  leave();
  B.esShown = B.es + 0.45;
  acted(translate, Math.max(translate.written + r0, B.esShown + 0.6));
  mark(B.esShown, translate.until, [P.esBrief], 6);
  // 18 · "Trainings can also be imbedded into workflows, to refresh teams prior to critical actions": the cursor presses EN as the words come; "imbedded": the page goes up to step 4, its
  // training outlined; "refresh": its play pressed, the video expands under the tile and plays (Training Innovation's, Improved Quality's way), outlined while it plays
  const embedded = say('embedded', next(translate), beside());
  const m0 = paceOf(embedded, 4.4);
  B.en = clickAt(embedded.written + GO, P.translate);
  leave();
  B.workScroll = Math.max(B.en + 0.5, saidAt(embedded, m0, 'imbedded', 0.2));
  B.tileOn = B.workScroll + M + 0.05;
  B.train = clickAt(Math.max(B.tileOn + 0.5 + GO, saidAt(embedded, m0, 'refresh', 0.6)), P.trainPlay);
  leave();
  B.vidOpen = B.train + 0.12;
  B.vidPlay = B.vidOpen + M;
  acted(embedded, Math.max(embedded.written + m0, B.vidPlay + 0.8));
  mark(B.tileOn, B.train - 0.05, [P.tile], 6);
  mark(B.vidPlay, embedded.until, [P.player], 6);
  // 19 · "Managers are provided with Planning Dashboards, in order to optimize work distribution.": the phone goes, the planning page comes in edge to edge over the band; nothing is
  // pressed yet: "distribution": its locations, outlined
  const planning = say('planning', next(embedded));
  B.plan = planning.at;
  const q0 = paceOf(planning, 3.6);
  B.unitsOn = Math.max(planning.written, B.plan + XF + 0.1, saidAt(planning, q0, 'distribution', 0.75) - 0.2);
  acted(planning, Math.max(planning.written + q0, B.unitsOn + 1));
  mark(B.unitsOn, planning.until, [P.plan('units-block')], 4, P.planWin);
  // 20 · STEP: "Each location opens to its teams, with their missions in every hour": "opens": the cursor opens West Location; "teams": its teams outlined; "missions": their
  // missions in each hour
  const planTeams = say('planTeams', next(planning));
  const u0 = paceOf(planTeams, 3.6);
  B.unit = clickAt(Math.max(planTeams.written + GO, saidAt(planTeams, u0, 'opens', 0.2)), P.plan('row-unit'), -Infinity, TOGGLE);
  leave();
  B.teamsOn = Math.max(B.unit + M + 0.1, saidAt(planTeams, u0, 'teams', 0.45));
  B.hoursOn = Math.max(B.teamsOn + 0.8, saidAt(planTeams, u0, 'missions', 0.65) - 0.1);
  acted(planTeams, Math.max(planTeams.written + u0, B.hoursOn + 0.6));
  mark(B.teamsOn, B.hoursOn - 0.05, [P.plan('teams-block')], 4, P.planWin);
  mark(B.hoursOn, planTeams.until, [P.plan('distribution')], 3, P.planWin);
  // 21 · "Planning Dashboards ensure that teams are never overloaded, or underutilized": "overloaded": the busiest team, outlined; "underutilized": the lightest
  const balance = say('balance', next(planTeams));
  const v0 = paceOf(balance, 3.6);
  B.busyOn = Math.max(balance.written, saidAt(balance, v0, 'overloaded', 0.55) - 0.15);
  B.lightOn = Math.max(B.busyOn + 0.9, saidAt(balance, v0, 'underutilized', 0.82) - 0.1);
  acted(balance, Math.max(balance.written + v0, B.lightOn + 1));
  mark(B.busyOn, balance.until, [P.plan(`team-${BUSY}`)], 3, P.planWin);
  mark(B.lightOn, balance.until, [P.plan(`team-${LIGHT}`)], 3, P.planWin);
  // 22 · "Scheduling can be flexible. Each mission can be planned to recur at specific times": "flexible": the cursor opens Operations (the list goes to it), its missions; "recur":
  // the mission that recurs every three hours; "specific": the one at two set times
  const flexible = say('flexible', next(balance));
  const f0 = paceOf(flexible, 4.4);
  B.ops = clickAt(Math.max(flexible.written + GO, saidAt(flexible, f0, 'flexible', 0.2)), P.plan('row-ops'), -Infinity, TOGGLE);
  leave();
  B.missionsOn = Math.max(B.ops + M + 0.1, saidAt(flexible, f0, 'mission', 0.45));
  B.recurOn = Math.max(B.missionsOn + 0.8, saidAt(flexible, f0, 'recur', 0.7));
  B.setOn = Math.max(B.recurOn + 0.8, saidAt(flexible, f0, 'specific', 0.86));
  acted(flexible, Math.max(flexible.written + f0, B.setOn + 1));
  mark(B.missionsOn, B.recurOn - 0.05, [P.plan('missions-ops')], 3, P.planWin);
  mark(B.recurOn, flexible.until, [P.plan('mission-restroom-ops')], 3, P.planWin);
  mark(B.setOn, flexible.until, [P.plan('mission-opening')], 3, P.planWin);
  // 23 · "Or a mission can be triggered, based on the occurrence of a prior mission": the page goes; a mission being done (Leo T's) stands at the left; "triggered": it is closed (its
  // timers stop, gray) and the mission it triggers pops at its right, an arrow out of it, outlined; "prior": the first one, outlined
  const triggered = say('triggered', next(flexible));
  B.trig = triggered.at;
  const g0 = paceOf(triggered, 3.6);
  B.trigClose = Math.max(triggered.written, B.trig + XF + 0.2, saidAt(triggered, g0, 'triggered', 0.3));
  B.trigPop = B.trigClose + 0.35;
  B.priorOn = Math.max(B.trigPop + POPS + 0.7, saidAt(triggered, g0, 'prior', 0.82));
  acted(triggered, Math.max(triggered.written + g0, B.priorOn + 1));
  mark(B.trigPop + POPS, B.priorOn - 0.05, [P.after], 6);
  mark(B.priorOn, triggered.until, [P.prior], 6);
  // 24 · "A Mission can also be posted On-Demand to make a request, at a press of a button": the team's tablet comes back; "On-Demand": the cursor presses its plus, the On-Demand list
  // opens on it; "press": Maintenance Request picked; the list goes and the request pops in at the bottom of Open
  const onDemand = say('onDemand', next(triggered));
  B.dem = onDemand.at;
  const d0 = paceOf(onDemand, 4.2);
  B.add = clickAt(Math.max(onDemand.written + GO, B.dem + XF + GO, saidAt(onDemand, d0, 'on-demand', 0.35)), P.add);
  B.pick = clickAt(Math.max(B.add + M + 0.3 + GO, saidAt(onDemand, d0, 'press', 0.75)), P.demand);
  leave();
  B.reqPost = B.pick + 0.3;
  acted(onDemand, Math.max(onDemand.written + d0, B.reqPost + POPS + 0.4));
  // 25 · "The requesting party can monitor the response time, and track progress until completion": "response": the request's timer outlined; "track": it is claimed (Leo T), it goes to
  // the top of Claimed; "completion": it is closed, to the top of Closed, outlined
  const progress = say('progress', next(onDemand));
  const w0 = paceOf(progress, 4.4);
  // (SINCE 2026-11-30, as Increased Efficiency shows things on its board, nothing outlined: "response": the camera goes closer on the request at the bottom of Open, its timer
  // running; then back to the whole tablet, where it is claimed and closed)
  B.respOn = Math.max(progress.written, B.reqPost + POPS + 0.1, saidAt(progress, w0, 'response', 0.3) - 0.2);
  B.reqCam = Math.max(B.reqPost + POPS, B.respOn - TR);
  B.reqCamOut = Math.max(B.reqCam + TR + 0.6, B.respOn + 0.9);
  B.reqClaim = Math.max(B.reqCamOut + TR, saidAt(progress, w0, 'track', 0.55));
  B.reqClose = Math.max(B.reqClaim + M + 0.3, saidAt(progress, w0, 'until', 0.75)); // (it lands in Closed as he says "completion")
  acted(progress, Math.max(progress.written + w0, B.reqClose + M + 0.1));
  // 26 · "Customers and visitors can scan a QR code to fill surveys, or to post requests": the tablet goes, the QR card and a visitor's phone come (Requesting Support's); "scan": the
  // phone's camera on the code, outlined; "surveys": the survey opens over the camera, outlined; "requests": the card ("Request Support"), outlined
  const qr = say('qr', next(progress));
  B.qrIn = qr.at;
  const x0 = paceOf(qr, 4.2);
  B.scanOn = Math.max(qr.written, B.qrIn + XF + 0.1, saidAt(qr, x0, 'scan', 0.3) - 0.1);
  B.form = Math.max(B.scanOn + 0.9, saidAt(qr, x0, 'surveys', 0.6) - 0.15);
  B.reqOn = Math.max(B.form + 0.9, saidAt(qr, x0, 'requests', 0.88) - 0.1);
  acted(qr, Math.max(qr.written + x0, B.reqOn + 0.4));
  mark(B.scanOn, B.form, [P.camera], 6);
  mark(B.form + 0.5, qr.until, [P.form], 6);
  mark(B.reqOn, qr.until, [P.qr], 6);
  // 27 · "Complex processes can be built in Taskmaverick to address a variety of conditions": AN INTRODUCTION, A TITLE IN THE MIDDLE; the QR scene goes with the words before it
  B.qrOut = st.until(qr);
  const processes = titled('processes', next(qr) + 0.25);
  // 28 · "A Process can cause several missions to be posted simultaneously": the mission that starts the process at the left (closed: it is what posts them); "several": the three it
  // posts pop AT ONCE at its right, purple lines branching to them; "simultaneously": the three, outlined as one
  const simultaneous = say('simultaneous', next(processes));
  B.tree = simultaneous.at;
  const y0 = paceOf(simultaneous, 3.4);
  B.branch = Math.max(simultaneous.written, B.tree + TR + 0.2, saidAt(simultaneous, y0, 'several', 0.4) - 0.1);
  B.threeOn = Math.max(B.branch + POPS + 0.5, saidAt(simultaneous, y0, 'simultaneously', 0.8));
  acted(simultaneous, Math.max(simultaneous.written + y0, B.threeOn + 1));
  mark(B.threeOn, simultaneous.until, [P.box], 4);
  // 29 · "Or a Process can post missions in a sequence, or condition them on prior factors": the camera moves on (the first part goes to the left, fading); "sequence": three missions
  // posted one after the other, each once the one before is done; "condition": a delivery inspected; "prior factors": its answer, "Damaged: Yes", and the return it posts, outlined
  const sequence = say('sequence', next(simultaneous));
  B.pan = sequence.at;
  const z0 = paceOf(sequence, 4.6);
  B.seq = [Math.max(sequence.written, B.pan + M, saidAt(sequence, z0, 'sequence', 0.3) - 0.1)];
  B.seq.push(B.seq[0] + 0.55);
  B.condIn = Math.max(B.seq[1] + POPS + 0.4, saidAt(sequence, z0, 'condition', 0.6) - 0.1);
  B.answer = Math.max(B.condIn + POPS + 0.3, saidAt(sequence, z0, 'prior', 0.85) - 0.2);
  B.returned = B.answer + 0.35;
  acted(sequence, Math.max(sequence.written + z0, B.returned + POPS + 0.1));
  mark(B.answer + 0.15, sequence.until, [P.cond, P.node('return')], 5);
  // 30 · "Taskmaverick empowers bottom-up leadership, by eliminating the need for micro-management": AN INTRODUCTION, A TITLE IN THE MIDDLE; the process goes with the words before it
  B.treeOut = st.until(sequence);
  const leadership = titled('leadership', next(sequence) + 0.25);
  // 31 · "Everyone is informed about what was done, what is being done, and what remains due": the team's tablet again; "done": its Closed column outlined whole; "being done": Claimed;
  // "remains due": Open
  const informed = say('informed', next(leadership));
  B.inf = informed.at;
  const i0 = paceOf(informed, 4.2);
  B.cols = [Math.max(informed.written, B.inf + XF + 0.1, saidAt(informed, i0, 'done', 0.35) - 0.15)];
  B.cols.push(Math.max(B.cols[0] + 0.8, saidAt(informed, i0, 'being', 0.55) - 0.1));
  B.cols.push(Math.max(B.cols[1] + 0.8, saidAt(informed, i0, 'remains', 0.82) - 0.1));
  acted(informed, Math.max(informed.written + i0, B.cols[2] + TR + 0.5));
  // (SINCE 2026-11-30, Increased Efficiency's way, nothing outlined: the camera goes closer on each column as he names it, Closed, Claimed, Open, then back to the whole tablet)
  // 32 · "No time is wasted on wondering what to do next": "wasted": Ben R closes his mission, it goes to the top of Closed; "next": at once he claims the one at the top of Open, it goes
  // to the top of Claimed, outlined
  const nextUp = say('next', next(informed));
  const j0 = paceOf(nextUp, 2.8);
  B.restClose = Math.max(nextUp.written, saidAt(nextUp, j0, 'wasted', 0.3) - 0.2);
  B.wsClaim = Math.max(B.restClose + M + 0.1, saidAt(nextUp, j0, 'what', 0.68)); // (it lands at the top of Claimed as he says "next")
  acted(nextUp, Math.max(nextUp.written + j0, B.wsClaim + M + 0.1)); // (the whole tablet: the close and the claim are what is seen)
  // 33 · "Constantly engaging teams increases efficiency, by reducing downtime between tasks": the tablet goes; THE DAY OF THREE PEOPLE (drawn art): their tasks with idle time between
  // them; "reducing": the idle gaps close; "between tasks": more tasks fit in the time saved
  const engaging = say('engaging', next(nextUp));
  B.shift = engaging.at;
  const q1 = paceOf(engaging, 4.4);
  B.close = Math.max(engaging.written, B.shift + TR + 0.3, saidAt(engaging, q1, 'reducing', 0.55) - 0.1);
  B.closed = B.close + M * 1.4;
  B.more = Math.max(B.closed + 0.1, saidAt(engaging, q1, 'between', 0.8));
  acted(engaging, Math.max(engaging.written + q1, B.more + 0.12 + POPS + 0.1));
  // 34 · THE CLOSING TITLE (the script's last line): the picture goes with the words before it, and the title is typed in the middle as the opening one is; the film ends on it
  B.artOut = st.until(engaging);
  const conclusion = st.say('conclusion', '', CLOSING_WORDS, next(engaging) + 0.25);
  conclusion.closing = true;
  conclusion.stays = true;
  read(conclusion);
  B.end = last(conclusion); // (with the titles added after the film's last sentence)
  B.total = B.end - 0.15;   // (the film's last frame is before these words would have gone)

  const told = st.finish();
  told.artAt = t => ({op: prog(t, B.phones, TR) * (1 - prog(t, B.artOut, TR)), x: 0, y: 0});
  // the band's color: under the words that are in the band (the phones, the tablet, the pages, the cards); none while the words are at a phone's right, nor under a title in the middle
  const band = (t, from, to) => prog(t, from, M) * (1 - prog(t, to, M));
  told.shadeAt = t => band(t, B.phones, B.check) + band(t, B.plan, B.qrOut) + band(t, B.tree, B.treeOut) + band(t, B.inf, B.artOut);
  const cursorAt = handDone();
  const since = (t, at) => Math.max(0, told.since(t, at));
  const during = (t, at, d = PRESS) => t >= at && t < at + d;
  const after = (t, at) => clamp((popped(t, at) - 0.4) / 0.6); // (an arrow comes after the card it goes to)
  const opened = at => t => prog(t, at + 0.06, 0.12), boardOf = at => t => 1 - prog(t, at + SWAP.press, SWAP.gone), expandOf = at => t => prog(t, swapIn(at), SWAP.in);
  const COLORS = {green: '#007a33', orange: '#ed7f04', red: '#bd1f59'};

  // ---- the team's board on the tablet at `t`, at a step of the story (`s`): 0 posted, 1 Restock Shelves claimed by Ben R, 2 the request posted, 3 it is claimed, 4 it is closed, 5 Ben R
  // has closed his, 6 he has claimed the next. Every timer is said here, in REAL seconds from the tablet's first second (`B.tab0`): nothing is left for the board to run by itself ----
  const STEPS = [[B.claim, 1], [B.reqPost, 2], [B.reqClaim, 3], [B.reqClose, 4], [B.restClose, 5], [B.wsClaim, 6]];
  const stepAt = t => STEPS.reduce((n, [at, s]) => (t >= at ? s : n), 0);
  const restSeconds = t => age.seconds(t, t >= B.restClose ? B.restClose : Infinity);
  function missionsAt(s, t) {
    const list = [];
    const base = (m, rest) => ({id: m.id, title: m.title, type: m.type, points: m.points ?? null, date: '09-23-26', time: '09:00 AM', ...rest});
    POSTED.forEach((m, i) => {
      if (m.id === 'restock') {
        const status = s < 1 ? 'open' : s < 5 ? 'claimed' : 'closed', tone = age.tone(restSeconds(t));
        list.push(base(m, {status, openOrder: 0, ageSeconds: Math.floor(restSeconds(t)), timerColor: COLORS[tone], performer: s >= 1 ? 'Ben R' : undefined, started: 10, stopped: status === 'closed' ? 50 : undefined,
          executionSeconds: s >= 1 ? Math.floor(told.since(Math.min(t, s >= 5 ? B.restClose : t), B.claim)) : undefined, gone: t < B.posts[i]}));
        return;
      }
      const claimed = m.id === 'workspace' && s >= 6;
      list.push(base(m, {status: claimed ? 'claimed' : 'open', openOrder: i, ageSeconds: Math.floor(since(t, B.posts[i])), performer: claimed ? 'Ben R' : undefined, started: claimed ? 60 : undefined,
        executionSeconds: claimed ? Math.floor(since(t, B.wsClaim)) : undefined, gone: t < B.posts[i]}));
    });
    if (s >= 2) {
      const status = s < 3 ? 'open' : s < 4 ? 'claimed' : 'closed', stop = status === 'closed' ? B.reqClose : t;
      list.push(base(REQUEST, {status, openOrder: 9, ageSeconds: Math.floor(since(Math.min(t, stop), B.reqPost)), performer: s >= 3 ? 'Leo T' : undefined, started: 30, stopped: status === 'closed' ? 40 : undefined,
        executionSeconds: s >= 3 ? Math.floor(since(Math.min(t, stop), B.reqClaim)) : undefined, time: '11:20 AM'}));
    }
    const ran = Math.floor(since(t, B.tab0));
    list.push(base(STORAGE, {status: 'claimed', performer: STORAGE.performer, started: 1, ageSeconds: STORAGE.age + ran, executionSeconds: STORAGE.exec + ran, time: '08:30 AM'}));
    for (const m of DONE) list.push(base(m, {status: 'closed', performer: m.performer, stopped: m.order, ageSeconds: m.age, executionSeconds: m.exec, time: '07:45 AM'}));
    return list;
  }
  // the board it shows and the one it comes from while a mission moves (components/remotion/MotionBoard.jsx glides each card from where it was to where it is). `pops`: how far each
  // posted card has popped in; 0 keeps a card unseen in its place (MotionTablet clears a card's own opacity each frame, so a `gone` card is hidden by its pop): Restock Shelves while
  // it is lifted out of the tablet, its free copy standing for it
  function boardAt(t) {
    const s = stepAt(t), move = STEPS.find(([at, k]) => k === s && k !== 2 && t < at + M), lifted = t >= B.lift && t < B.backIn;
    return {to: missionsAt(s, t), from: move ? missionsAt(s - 1, t) : null, p: move ? prog(t, move[0], M) : 1, step: s,
      pops: {...Object.fromEntries(POSTED.map((m, i) => [m.id, lifted && i === 0 ? 0 : popped(t, B.posts[i])])), req: popped(t, B.reqPost)}};
  }

  // ---- what the picture shows at `t` ----
  function stateAt(t) {
    // 4 · the three phones: on each, the missions posted so far (a round at a time), popping in, their timers running from their pop
    const phonesOp = prog(t, B.phones, TR) * (1 - prog(t, B.tab0, XF));
    const phones = phonesOp <= 0.001 ? null : {op: phonesOp, list: PEOPLE.map((p, i) => ({...p, x: PHONES.x(i), y: PHONES.y, k: PHONES.k,
      cards: p.missions.flatMap((m, r) => { const at = B.rounds[r] + i * ROUND; return t >= at ? [{...m, pop: popped(t, at), pill: clock(since(t, at)), date: '09-23-26', time: ['08:00 AM', '10:30 AM'][r]}] : []; })}))};
    // 5 to 15, 24, 25, 31, 32 · the team's tablet: in, gone while its mission is lifted out (it comes back as it glides in again), gone for the phone, the pages and the cards, back for
    // the request, gone, back for the end; its menu and the Knowledge Base over its board; the On-Demand list
    const win = (from, to, fade = XF) => prog(t, from, fade) * (1 - prog(t, to, fade));
    const tabletOp = prog(t, B.ieOut, 0.3) * (1 - prog(t, B.check, XF)) + win(B.dem, B.qrIn) + win(B.inf, B.shift); // (scenes 5 to 14: Increased Efficiency's board, `ie`)
    const stampP = clamp((t - B.stamp) / 0.42);
    const tablet = tabletOp <= 0.001 ? null : {op: tabletOp, elapsed: Math.floor(since(t, B.tab0)), ...boardAt(t),
      menu: t >= B.menu && t < B.kbItem + 0.1, menuPop: prog(t, B.menu, 0.25) * (1 - prog(t, B.kbItem + 0.1, 0.2)),
      kb: t >= B.kbItem && t < B.check + XF ? {reveal: prog(t, B.kbItem, M), since: since(t, B.kbItem), viewer: prog(t, B.kbOpen, M), video: clamp(since(t, B.kbPlay), 0, KB_CLIP), menuPop: 0} : null,
      drawer: prog(t, B.add, M) * (1 - prog(t, B.pick + 0.1, 0.3)), picked: t >= B.pick ? 'maintenance-request' : null,
      // (Ben R's name on the mission he claims: hidden while his avatar sits there, then stamped: it comes in at 1.6 times its size and shrinks to its own)
      stamp: {op: t < B.claim ? 1 : t < B.stamp ? 0 : clamp(stampP / 0.3), scale: t < B.stamp ? 1 : 1.6 - 0.6 * clamp(stampP * 1.15)}};
    // 8 · Ben R's avatar: from its seat to the mission's edge, with it to Claimed, to the name's place (sectionCore `rideAt`); it goes as his name is stamped
    const rider = {face: rideAt(t, {in: B.faceIn, go: B.faceGo, settle: B.settle}), op: t >= B.faceIn && t < B.check ? 1 - prog(t, B.stamp - 0.05, 0.25) : 0};
    // 7 · the mission lifted out of the tablet: from its place in Open to the left of the room and back (`lift`), its timer running fast between its colors; the alert ticket at its right
    const lift = prog(t, B.lift, M) * (1 - prog(t, B.unlift, M)), secs = age.seconds(t);
    const chain = t >= B.lift && t < B.backIn + 0.05 ? {lift,
      card: {id: 'restock', pillPop: age.pillPop(t), mission: {kind: 'Task', title: 'Restock Shelves', points: 10, date: '09-23-26', time: '09:00 AM', pill: clock(secs), tone: age.tone(secs), who: null, exec: null}},
      // (Exception Management's ticket for an excessive delay, "Performance Delays", in the manager's section: the Operations ticket board's Open tab over it, counting; the user,
      // 2026-11-30: "find the video about raising concerns ... I think it's a ticket")
      ticket: t >= B.alert ? {id: 'alert', pop: popped(t, B.alert), op: 1 - prog(t, B.unlift, XF),
        mission: {kind: 'Ticket', title: 'Performance Delays', response: 'Restock Shelves has been open for too long.', location: 'Main Building - Operations', date: '09-23-26', time: '10:12 AM', pill: clock(since(t, B.alert)), tone: 'green', who: null, exec: null}} : null,
      tab: {n: t >= B.alert ? 1 : 0, op: prog(t, B.lift + M * 0.5, XF) * (1 - prog(t, B.unlift, XF))},
      arrow: after(t, B.alert) * (1 - prog(t, B.unlift, XF))} : null;
    // 16 to 18 · Ben R's checklist: its card on his board, pressed, the phone going under it, the card expanding into the mission; ES, the Spanish copy over it, EN; its page going up
    // to step 4; the training's play pressed, the video expanding under the tile and playing (real seconds)
    const workOp = prog(t, B.check, XF) * (1 - prog(t, B.plan, XF)), ran = clamp(since(t, B.vidPlay), 0, LIFT_S);
    const work = workOp <= 0.001 ? null : {op: workOp,
      card: {id: 'check-card', kind: 'Checklist', title: 'Closing Checklist', points: 25, date: '09-23-26', time: '09:40 PM', pill: clock(372 + since(t, B.check)), tone: 'green', pressed: during(t, B.openCheck)},
      board: boardOf(B.openCheck)(t), open: opened(B.openCheck)(t), expand: expandOf(B.openCheck)(t), timer: clock(372 + since(t, B.check)),
      scroll: {from: 'top', to: 'cp-4', p: prog(t, B.workScroll, M)}, pressed: during(t, B.train), translating: during(t, B.es, TAP) || during(t, B.en, TAP),
      es: prog(t, B.es + 0.05, 0.35) * (1 - prog(t, B.en + 0.05, 0.35)),
      video: {open: prog(t, B.vidOpen, M), clip: ran, playing: t >= B.vidPlay && ran < LIFT_S, share: ran / LIFT_S, left: `0:0${Math.max(0, Math.ceil(LIFT_S - ran))}`, sub: ran >= 5.4 ? 2 : ran >= 2.8 ? 1 : 0}};
    // 19 to 22 · the planning page: how far West Location and Operations are open (0 to 1), where its list is
    const planOp = prog(t, B.plan, XF) * (1 - prog(t, B.trig, XF));
    const plan = planOp <= 0.001 ? null : {op: planOp, unit: prog(t, B.unit, M), ops: prog(t, B.ops, M), kitchen: 0, scroll: {from: 'top', to: t >= B.ops ? 'team-ops' : 'top', p: t >= B.ops ? prog(t, B.ops, M) : 0}, since: since(t, B.plan)};
    // 23 · a mission being done, and the one it triggers: the first closes (gray, its timers stopped), the second pops at its right, an arrow out of the first
    const trigOp = prog(t, B.trig, XF) * (1 - prog(t, B.dem, XF)), shut = t >= B.trigClose;
    const trig = trigOp <= 0.001 ? null : {op: trigOp,
      prior: {id: 'prior', mission: {kind: 'Task', title: 'Unload The Truck', points: 10, date: '09-23-26', time: '01:15 PM', pill: clock(1520 + since(Math.min(t, B.trigClose), B.trig)), tone: shut ? 'gray' : 'green', who: 'Leo T', exec: clock(610 + since(Math.min(t, B.trigClose), B.trig))}},
      after: t >= B.trigPop ? {id: 'after', pop: popped(t, B.trigPop), mission: {kind: 'Task', title: 'Store The Delivery', points: 10, date: '09-23-26', time: '01:42 PM', pill: clock(since(t, B.trigPop)), tone: 'green', who: null, exec: null}} : null,
      arrow: after(t, B.trigPop)};
    // 26 · the QR card and the visitor's phone (its camera, then the survey coming in over it)
    const qrOp = prog(t, B.qrIn, XF) * (1 - prog(t, B.qrOut, XF));
    const qrs = qrOp <= 0.001 ? null : {op: qrOp, scan: t < B.form ? 0 : prog(t, B.form, 0.6)};
    // 28, 29 · the process: the first part, then the camera moving on (`pan` 0 to 1: everything SHIFT px to the left, the first part fading); each card as it pops; the lines after them
    const treeOp = prog(t, B.tree, TR) * (1 - prog(t, B.treeOut, TR)), pan = prog(t, B.pan, M);
    const tree = treeOp <= 0.001 ? null : {op: treeOp, pan, first: 1 - prog(t, B.pan, M * 0.8),
      root: {pop: 1, done: t >= B.branch}, kids: PROCESS.kids.map(() => ({pop: popped(t, B.branch), since: since(t, B.branch)})), branch: prog(t, B.branch + 0.1, 0.5), boxed: t >= B.threeOn,
      row: [{pop: prog(t, B.pan + M * 0.4, M * 0.6), since: 0}, {pop: popped(t, B.seq[0]), since: since(t, B.seq[0])}, {pop: popped(t, B.seq[1]), since: since(t, B.seq[1])}],
      rowLines: [prog(t, B.seq[0] - 0.1, 0.4), prog(t, B.seq[1] - 0.1, 0.4)],
      cond: [{pop: popped(t, B.condIn), since: since(t, B.condIn)}, {pop: popped(t, B.returned), since: since(t, B.returned)}], answer: popped(t, B.answer), condLine: prog(t, B.answer, 0.45)};
    // 33 · the day of three people: how far the idle gaps have closed (0 to 1), how far the tasks that fit in after have come
    const shiftOp = prog(t, B.shift, TR) * (1 - prog(t, B.artOut, TR));
    const shifts = shiftOp <= 0.001 ? null : {op: shiftOp, rows: SHIFTS.map((_, i) => ({in: prog(t, B.shift + 0.15 + i * 0.12, 0.5)})), close: prog(t, B.close, M * 1.4), more: [0, 1].map(j => popped(t, B.more + j * 0.12))};
    // 11, 12 · the concern of the moment: the mission alone at the left (the short one glides out of its place on the tablet; the long one comes in where it was), its ticket at
    // its right, an arrow out of it (`from`: where the short one stands on the tablet as it leaves, the camera closer on Claimed and Closed)
    const left = ieCardAt('lights', B.sLift - 0.01, ieFrame(B.sLift - 0.01)), DONE_OF = id => DONE.find(m => m.id === id);
    const missionOf = id => { const m = DONE_OF(id); return {kind: m.type, title: m.title, points: m.points, date: '09-23-26', time: '07:45 AM', pill: clock(m.age), tone: 'gray', who: m.performer, exec: clock(m.exec)}; };
    const ticketOf = (id, title, response, at) => ({id, pop: popped(t, at), mission: {kind: 'Ticket', title, response, location: 'Main Building - Operations', date: '09-23-26', time: '11:05 AM', pill: clock(since(t, at)), tone: 'green', who: null, exec: null}});
    const concern = t >= B.sLift && t < B.lSwap + XF ? {id: 'lights', op: 1 - prog(t, B.lSwap, XF), pop: 1, lift: prog(t, B.sLift, M), from: left ? {x: left.x, y: left.y, k: left.s} : null, mission: missionOf('lights'),
        ticket: t >= B.qAlert ? ticketOf('quality', 'Quality Concern', 'Check The Lights was done in 48 seconds.', B.qAlert) : null, arrow: after(t, B.qAlert), tab: {n: t >= B.qAlert ? 2 : 1, op: 1}}
      : t >= B.lSwap && t < B.concernBack + XF ? {id: 'delivery', op: prog(t, B.lSwap + XF * 0.5, XF) * (1 - prog(t, B.concernBack, XF)), pop: popped(t, B.lSwap + XF * 0.5), lift: 1, from: null, mission: missionOf('delivery'),
        ticket: t >= B.eAlert ? ticketOf('efficiency', 'Efficiency Concern', 'Receive The Delivery took 2 h 41 min.', B.eAlert) : null, arrow: after(t, B.eAlert) * (1 - prog(t, B.concernBack, XF)), tab: {n: t >= B.eAlert ? 3 : 2, op: 1}} : null;
    // (the horizontal film: the tablet stays, moved to the left; the ticket at its right, level with the mission that raised it, and the arrow straight out of that mission's
    // right edge, from where the plan has the mission on the tablet at `t`. `manager`: the manager's section over the ticket, there through both concerns)
    // (where the mission stands until the camera goes back: the ticket does not follow it then)
    const onBoard = id => { const tt = Math.min(t, B.concernBack - 0.01), c = ieCardAt(id, tt, ieFrame(tt)); if (!c) return null; const w = TCARD.w * c.s, cy = c.y + TCARD.h * c.s / 2, th = CARD.ticket * TICKET.k;
      return {at: {x: TICKET.x, y: Math.round(cy - th / 2), k: TICKET.k}, arrow: {from: [c.x + w + 14, cy], to: [TICKET.x - 14, cy]}}; };
    if (concern) { concern.board = onBoard(concern.id); concern.manager = prog(t, B.sLift + TR, XF) * (1 - prog(t, B.concernBack, XF)); }
    // 5 to 14 · Increased Efficiency's board (the plan's `ie`): from the first mission posted alone until the Knowledge Base
    const ieOn = t >= B.posts[0] && t < B.ieOut + 0.35;
    return {phones, tablet, rider, chain, work, plan, trig, qr: qrs, tree, shifts, ie: ieOn, concern};
  }
  // ---- 5 TO 14 · INCREASED EFFICIENCY'S BOARD (the top of this file, `IE`): the API its pieces read (components/remotion/EfficiencyRedo.jsx `Tablet`, `Card`), this film's missions ----
  // where each mission is, from when: {t, kind ('post': alone, coming in; 'land': onto the tablet; 'move': on it; 'jump': there at once), place ({float: i} alone, or {col, slot})}
  const tracks = {};
  POSTED.forEach((m, i) => { tracks[m.id] = [{t: B.posts[i], kind: 'post', place: {float: i}}, {t: B.toBoard + 0.1, kind: 'land', place: {col: 'open', slot: i}}]; });
  tracks.restock.push({t: B.claim, kind: 'move', place: {col: 'claimed', slot: 0}}); // (it lands at the top of Claimed; Open closes up)
  POSTED.slice(1).forEach((m, i) => tracks[m.id].push({t: B.claim, kind: 'move', place: {col: 'open', slot: i}}));
  tracks.storage = [{t: B.toBoard, kind: 'jump', place: {col: 'claimed', slot: 0}}, {t: B.claim, kind: 'move', place: {col: 'claimed', slot: 1}}];
  DONE.slice().sort((a, b) => b.order - a.order).forEach((m, i) => { tracks[m.id] = [{t: B.toBoard, kind: 'jump', place: {col: 'closed', slot: i}}]; });
  // (the tablet stays through the concerns, 11 and 12; in the mobile film, whose stage has no room at its right, it still goes and the mission comes out alone, its ticket under it)
  const ieTabOp = t => prog(t, B.toBoard, TR * 0.6) * (1 - prog(t, B.lift, XF)) + prog(t, B.unlift, XF) * (1 - prog(t, B.ieOut, 0.3));
  const ieTabOpMobile = t => prog(t, B.toBoard, TR * 0.6) * (1 - prog(t, B.lift, XF)) + prog(t, B.unlift, XF) * (1 - prog(t, B.sLift, XF)) + prog(t, B.concernBack, XF) * (1 - prog(t, B.ieOut, 0.3));
  const ieCamAt = t => keyed([{t: 0, v: CAMS.whole}, {t: B.agingCam, v: OPEN_CAM, dur: TR}, {t: B.ticketCam, v: CAMS.whole, dur: TR}, {t: B.doneCam, v: DONE_CAM, dur: TR},
    {t: B.sLift, v: LEFT_CAM, dur: TR}, {t: B.concernBack, v: DONE_CAM, dur: TR}, {t: B.camOut, v: CAMS.whole, dur: TR}], t);
  // (`mobTab`: the mobile film's tablet, as wide as its stage; the camera never moves there)
  const ieFrame = (t, mobTab = null) => ({tab: {...(mobTab ?? FULL), op: mobTab ? ieTabOpMobile(t) : ieTabOp(t)}, cam: mobTab ? CAMS.whole : ieCamAt(t), fcam: FLOAT_CAM, mobile: !!mobTab});
  function rectOf(place, ctx) {
    if (place.float != null) { const p = view(ctx.fcam, {x: FLOAT.x, y: FLOAT.y + place.float * FLOAT.pitch}); return {x: p.x, y: p.y, s: FS * ctx.fcam.z}; }
    return {...slotRect(ctx.tab, ctx.cam, place.col, place.slot), col: place.col};
  }
  function ieCardAt(id, t, ctx) {
    const tr = tracks[id];
    if (!tr || t < tr[0].t) return null;
    if (id === 'restock' && t >= B.lift && t < B.backIn) return null; // (lifted out: the copy of scene 7 stands for it, and glides back into its place)
    if (ctx.mobile && id === 'lights' && t >= B.sLift && t < B.concernBack) return null; // (the mobile film: out of the tablet for its concern, the copy of scene 11 stands for it)
    let i = 0;
    while (i + 1 < tr.length && tr[i + 1].t <= t) i++;
    const k = tr[i], to = rectOf(k.place, ctx), board = k.place.col != null, op = board ? ctx.tab.op : 1;
    if (k.kind === 'post') { const p = clamp((t - k.t) / IE.post.fade); return {...to, op: clamp(p / 0.6), pop: mix(0.86, 1, POP(p)), up: true, board: false, moving: false}; }
    const dur = k.kind === 'land' ? TR : k.kind === 'move' ? M : 0, p = dur > 0 ? clamp((t - k.t) / dur) : 1;
    if (p >= 1 || i === 0) return {...to, op, pop: 1, up: !board, board, moving: false};
    const from = rectOf(tr[i - 1].place, ctx), e = EASE(p);
    return {...to, x: mix(from.x, to.x, e), y: mix(from.y, to.y, e), s: mix(from.s, to.s, e), op: k.kind === 'land' ? 1 : op, pop: 1, up: true, board, moving: true,
      landing: k.kind === 'land' ? 1 - e : 0, air: Math.min(1, k.kind === 'land' ? 1 : p / 0.25, (1 - p) / 0.25)};
  }
  // the names and the execution timers that pop and stay, and when ([[at, end] ...]): his name from its stamp; every name as his words come; the best's and the worst's again
  const rec = recognized.until, NAMES = {restock: [[B.stamp, rec]], storage: [[B.namesOn, rec]], windows: [[B.namesOn + 0.3, rec], [B.bestOn, best.until]],
    delivery: [[B.namesOn + 0.6, rec], [B.worstOn, best.until]], lights: [[B.namesOn + 0.9, rec], [B.worstOn + 0.3, best.until]]};
  // (11, 12: the short one's pops again on the tablet as he says "short" and stays until the long one's does, at "long")
  const EXECS = {restock: [[B.execOn, B.sLift]], storage: [[B.execOn + 0.3, B.sLift]], windows: [[B.execOn + 0.6, B.sLift]], delivery: [[B.execOn + 0.9, B.sLift], [B.longOn, B.concernBack]],
    lights: [[B.execOn + 1.2, B.sLift], [B.shortOn, B.lSwap]]};
  const PILL = {green: '#007a33', orange: '#ed7f04', red: '#bd1f59', gray: '#686f76'};
  function ieChipAt(id, t) {
    const posted = POSTED.findIndex(x => x.id === id), m = posted >= 0 ? POSTED[posted] : id === 'storage' ? STORAGE : DONE.find(x => x.id === id), ran = Math.max(0, told.since(t, B.tab0));
    let pillS = 0, tone = 'green', closed = false, claimed = false, exec = 0, who = null, whoAt = -Infinity, time = '09:00 AM';
    if (id === 'restock') { pillS = restSeconds(t); tone = age.tone(pillS); claimed = t >= B.claim; exec = claimed ? Math.max(0, told.since(t, B.claim)) : 0; who = 'Ben R'; whoAt = B.stamp; }
    else if (posted >= 0) pillS = Math.max(0, told.since(t, B.posts[posted]));
    else if (id === 'storage') { pillS = STORAGE.age + ran; claimed = true; exec = STORAGE.exec + ran; who = STORAGE.performer; time = '08:30 AM'; }
    else { pillS = m.age; closed = claimed = true; exec = m.exec; who = m.performer; time = '07:45 AM'; }
    const pts = posted >= 0 ? popIn(t, B.pointsOn[posted]) : null, name = looks(NAMES[id], IE.name, t), ex = looks(EXECS[id], IE.exec, t), shown = who && t >= whoAt;
    return {kind: m.type, title: m.title, points: pts ? (pts.o > 0 ? m.points : null) : m.points, ptsO: pts ? pts.o : 1, ptsS: pts ? pts.s : 1, date: '09-23-26', time, closed, whoId: null,
      showExec: claimed, execTime: clock(Math.floor(exec)), execS: ex.s, execB: ex.b, execW: ex.w, execO: ex.o,
      pillTime: clock(Math.floor(pillS)), pill: PILL[closed ? 'gray' : tone], pillPop: id === 'restock' ? pulse(t, B.agingOn, 1.3, Math.max(PULSE.hold, aging.until - B.agingOn)) : 1,
      who: shown ? who : null, whoOn: shown ? (id === 'restock' ? prog(t, B.stamp, 0.4, OUT) : 1) : 0, whoS: name.s, whoB: name.b, whoW: name.w, whoO: name.o};
  }
  // the camera of the tablet of scenes 15 to 32 (MotionTablet): closer on the request (25), on each column as it is named (31), else the whole tablet. `REQ_CAM`: Open's 4th place
  const REQ_CAM = {fx: colMid(0), fy: boardPoint(FULL, 0, TB.slot(3) + TCARD.h / 2).y, z: 1.5}, COL_CAM = c => ({fx: colMid(c), fy: CAM_Y, z: 1.5});
  const tabCamAt = t => keyed([{t: 0, v: CAMS.whole}, {t: B.reqCam, v: REQ_CAM, dur: TR}, {t: B.reqCamOut, v: CAMS.whole, dur: TR},
    {t: B.cols[0] - TR * 0.6, v: COL_CAM(2), dur: TR}, {t: B.cols[1] - TR * 0.6, v: COL_CAM(1), dur: TR}, {t: B.cols[2] - TR * 0.6, v: COL_CAM(0), dur: TR}, {t: nextUp.at, v: CAMS.whole, dur: TR}], t);
  told.tabCamAt = tabCamAt;
  const ie = {cardAt: ieCardAt, chipAt: ieChipAt, frameCtx: ieFrame, names: {board: {team: TEAM}}, ids: IE_IDS,
    countsAt: t => (t < B.claim ? {open: 4, claimed: 1, closed: 3} : {open: 3, claimed: 2, closed: 3}),
    dimAt: t => prog(t, B.doneCam, TR) * (1 - prog(t, B.camOut, TR))}; // (Open darkened while the camera is on Claimed and Closed)
  return {
    words, layout, fps: CUT_FPS, B, captions: st.captions, scenes: [], marks: st.marks, hand, title: st.title, ui: st.ui, seconds: told.realAt(B.total), frames: Math.ceil(told.realAt(B.total) * CUT_FPS),
    ...told, cursorAt, stateAt, look: null, ie,
  };
}

// The cut made from these words (the same object for the same words: a few are kept)
export const makeWorkflowCut = cutMaker(build);
