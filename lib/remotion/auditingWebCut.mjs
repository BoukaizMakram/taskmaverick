// AUDITING EFFECTIVELY, a website video (the board `website-auditing`, a film only: no slides), told exactly as Training Innovation and Workflow Automation are
// (lib/remotion/microTrainingCut.mjs, lib/remotion/workflowCut.mjs, the models: the same helpers, the same look): the user, 2026-11-30, with the narration of November 25, section
// "Auditing Effectively". Written, NOT played, rendered or looked at. Its art is components/remotion/AuditingWebCut.jsx.
//
// THE SCRIPT IS THE USER'S, WORD FOR WORD (`NARRATION`: what the narrator says; its first line is the title, its last the closing title). The lines marked STEP are mine, each
// BETWEEN two of the script's, where the picture shows a step the script does not talk about (the user's rule: "do not change the main script, just add the in between steps").
// A "[pause]" in a line is a break in the voice, not a word: nothing of the script is changed by it. The labels and the short sentences on the screen of the film told WITHOUT the
// narrator are mine (`SAYS`).
// A SCENE AN OLD FILM HAS IS SHOWN THAT FILM'S WAY, WITH ITS OWN PIECES (the user, 2026-11-30, of Workflow Automation: "fix highlighting here, by doing what we did in increased
// effeciency exactly!!!!! why you don't follow our old videos"). Scene by scene, and whose way it is:
//   1 title        · "Important Audits should never be forgotten or ignored": there from the first frame, underlined with the voice (the Training films' title)
//   2 onTime       · a title in the middle (line 2 introduces the film: `INTRO_TITLES`)
//   3 assigns      · INCREASED EFFICIENCY'S BOARD (Workflow Automation's scene 5, its `ie` API copied here): the four audits of Dynamic Auditing (North, South, East, West Building
//                    Audit) ALONE and big, posted one after the other ("automatically"); "exactly": the tablet comes in round them and they land in its Open column; "when due": the
//                    camera goes closer on Open and their timers pop one after the other. Nothing is outlined on the board
//   4 openAudit    · STEP: Ben R's phone big at the left, the words at its right; the North Building Audit on his board, its type outlined at "audit", pressed at "mission": the phone
//                    fades, the card grows into the mission (Training Innovation's `Swap`)
//   5 guided       · Dynamic Auditing's audit (its questions, its MissionPanel): three Yes one after the other, the page going up with each
//   6 media        · Improved Quality's proofs: "Photos": the photo checkpoint's Add photo, the picture taken; "videos": the back door's No asks for a video; "document": Add video, it records
//   7 geofenced    · NO OLD FILM HAS IT: the page goes back to the top; a geofence badge in the mission's own style pops on its location line, "Checking location", then green, "On site"
//   8 located      · the page goes down to the proofs: a location stamp pops on the photo, then on the video, each outlined
//   9 cloud        · Live Oversight's Usage Report edge to edge over the band, grouped by checkpoint: "stored": the cursor ticks Gallery View, every proof opens under its row;
//                    "checkpoints": the first checkpoint and its proof, outlined
//   10 retrieved   · the report's Group by: "performer" Person, "mission" Mission, each outlined; "checkpoint" Checkpoint picked (Training Innovation's groups, Live Oversight's menu)
//   11 period      · "select": the date range pressed, the next week's range; "time period": it is outlined; "review": the gallery goes down through its photos (Live Oversight's evolution)
//   12 mobile      · Improved Quality's Business Proofs, in Ben R's phone: the proofs come in, the cursor swipes through them from the screen's middle
//   13 reopen      · STEP: the proofs go, his board is under them: the audit's card, its type outlined, pressed, the mission again; the page goes down to its last checkpoint
//   14 issue       · "identified": the hazard's Yes (the trigger, at the right, in the ticket's color); "recorded": the issue typed in; "reported": both outlined
//   15 ticket      · Requesting Maintenance's ticket raised (Workflow's `Manager`, Exception Management's section): the mission stays open, the alert ticket pops at its right LEVEL
//                    WITH THE YES, a straight purple arrow out of it, under the manager's section ("Maintenance", its Open tab counting); "manager, or a vendor": outlined
//   16 review      · Dynamic Auditing's tree: the camera pans right to left (the mission off, fading), the ticket at the left; its alert line outlined, pressed: it opens in Dan K's
//                    phone (Requesting Maintenance's `TicketPanel`); "recorded": its video played
//   17 tracked     · Dynamic Auditing's claim and close: the ticket board's three sections (their tabs), the card under Open, its timer outlined ("response times"); Dan K's avatar takes
//                    it to Claimed, then to Closed (`boardLayout`, `rideAt`, `Rider`); "measured": its execution time, outlined
//   18 records     · the Unit Ticket Board's History edge to edge (the Overview's board, every dashboard's way: `stairsOf`): every location collapsed, the cursor opens North Building;
//                    "service history": its Closed By column outlined whole; "response": the Open column; "levels": the Duration column
//   19 knowledge   · the team's tablet (Workflow's `Tablet`, its `KB_ITEM`): Menu, Knowledge Base, the fire extinguisher's item opened, its video playing, outlined
//   20 eastOpen    · STEP: Ben R's phone, the East Building Audit's card, its type outlined, pressed: it opens (Training Innovation's `Swap`, Learning Efficiency's work mission)
//   21 translate   · Workflow's scene 17: ES at the top, the whole audit in Spanish, its instructions outlined
//   22 embedded    · Workflow's scene 18: EN; "imbedded": the page up to step 4, its training outlined; "refresh": its play pressed, the video expands under it and plays
//   23 southOpen   · STEP: the South Building Audit (Reactive Training's audit, Training Innovation's scene 10), its card, its type, opened: its page goes up to the fire exits
//   24 failures    · "failures": the fire exits' Fail pressed; "spared": its photograph (the blocked exit) outlined
//   25 trainings   · Reactive Training's two lessons a Fail (Training Innovation's `Audit`): "corresponding": a lesson pops at the right LEVEL WITH THE FAIL, a face at its right
//                    (Carla M); "everyone": the second (Leo T), its arrow branching down; the two outlined as one
//   26 warnings    · Dynamic Auditing's tree: the camera goes DOWN the same tree: "written warnings": a written warning to the two of them; "corrective missions to a team": a mission
//                    under the Operations Team's section (its name and its Open tab), each with its arrow from the Fail's line
//   27 followUp    · "performed": the corrective mission closed (gray, Dan K, its timers stopped); "follow-up": the camera goes down again, an arrow down to the follow-up audit
//                    (Dynamic Auditing's North Building Audit-2: here South Building Audit-2); "scheduled": its date outlined, a tag over it with its day
//   28 grace       · "re-scheduled": its date moves on three days (it pops); "grace period": a tag over it, "Grace period · 3 days" (Automated Coaching's tags)
//   29 conclusion  · the closing title, typed in the middle, never fading
// Pure: no React, no Remotion.
import {ANCHOR, CURSOR, CUT_FPS, CUT_H, CUT_W, EASE, FIT, M, OUT, POP, SAID, clamp, clock, cursorPlan, cutMaker, keyed, mix, prog, story, voiceOf} from './cutCore.mjs';
import {BOARD as TB, CAMS, CARD as TCARD, FULL, boardPoint, slotRect, view} from './efficiencyCut.mjs';   // (Increased Efficiency's tablet, its board's places, its camera: scene 3)
import {CARD_S as FS, FLOAT, PULSE} from './efficiencyRedo.mjs';
import {cutVoicePauses, cutVoiceSeconds} from './cutVoice.mjs';
import {voiceClock} from './efficiencyVoice.mjs';
import {CARD, DEVICE, POPS, SIT, TR, XF, boardLayout, on, popped, rideAt, tellers, tg} from './sectionCore.mjs';
import {WORDS_AT} from './coachingCut.mjs';
import {AUDIT_AT, PHONE_AT} from './microTrainingCut.mjs';
import {WORDS_AT as TEST_WORDS} from './testingCut.mjs';
import {scrollAt} from './auditingCut.mjs';
import {stairsOf} from './boardCore.mjs';

export {CUT_FPS, CUT_H, CUT_W, PHONE_AT, AUDIT_AT};
export const AUDITING_WEB_BOARD = 'website-auditing'; // the board it is kept under (its variations, comments, retyped words: content/storyboard/website-auditing.json)
export const AUDITING_WEB_CUT_ID = 'AE-Cut';          // its id in the Remotion project, and where its retyped words are kept: edits.cuts['AE-Cut']
export const BOARD = {w: CUT_W, h: 744};              // a web page edge to edge, from the picture's top to the band of the words (its straight edge, y 744)
// the title: the script's first line, there from the first frame, ALL its words underlined in yellow as the narrator gets to them (the Training films' title)
export const TITLE_WORDS = {lines: ['Important Audits Should Never', 'Be Forgotten Or Ignored'], mark: {all: true, kind: 'underline'}};

// ---- the words of the film told without the narrator: {id: [label, lines]}, a label of two or three words, a sentence of two short lines (retyped: edits.cuts['AE-Cut']) ----
export const SAYS = {
  assigns: ['Assigned when due', ['Audits Are Assigned', 'Exactly When Due']],
  openAudit: ['An audit', ['An Audit Is Sent', 'As A Mission']],
  guided: ['Guided audits', ['Every Audit Is Guided', 'Step By Step']],
  media: ['Photo and video', ['Photos And Videos', 'Document Conditions']],
  geofenced: ['Geofencing', ['Audits Are Performed', 'Only Where Intended']],
  located: ['Right location', ['Evidence Is Tied', 'To Its Location']],
  cloud: ['In the cloud', ['Evidence Is Stored', 'By Checkpoint']],
  retrieved: ['Easy retrieval', ['By Performer, Mission', 'Or Checkpoint']],
  period: ['Any time period', ['Review Conditions', 'Over Any Period']],
  mobile: ['On mobile', ['Evidence At Hand', 'While People Work']],
  reopen: ['Back to the audit', ['The Same Audit', 'Opened Again']],
  issue: ['Issues reported', ['Issues Are Recorded', 'And Reported']],
  ticket: ['Alert tickets', ['A Ticket Goes To', 'A Manager Or Vendor']],
  review: ['Informed response', ['The Recording Comes', 'With The Ticket']],
  tracked: ['Response time', ['Response And Resolution', 'Are Measured']],
  records: ['Service history', ['Every Ticket', 'Stays On Record']],
  knowledge: ['Knowledge base', ['Information At Hand', 'While Auditors Work']],
  eastOpen: ['Another audit', ['Another Audit', 'Sent The Same Way']],
  translate: ['Any language', ['Translated At', 'The Press Of A Button']],
  embedded: ['Before critical work', ['Training Inside', 'The Audit']],
  southOpen: ['A third audit', ['A Third Audit', 'Opened As A Mission']],
  failures: ['No trips needed', ['Failures Are Followed', 'Up Automatically']],
  trainings: ['Targeted training', ['Each Failure Sends', 'Its Own Training']],
  warnings: ['Warnings and fixes', ['Written Warnings', 'Or Corrective Missions']],
  followUp: ['Follow-up audit', ['A Follow-Up Audit', 'Is Scheduled']],
  grace: ['Grace period', ['Re-Scheduled After', 'A Grace Period']],
};
// A LINE THAT INTRODUCES WHAT FOLLOWS IS A TITLE IN THE MIDDLE OF THE PICTURE (the user, 2026-11-28: "titles that are like introduction should be in center even in the middle of video"):
// typed in the middle as the opening title is, nothing under it (a sentence marked `closing`, CutParts `ClosingTitle`). Its lines (retyped under its id, as a closing title's)
export const INTRO_TITLES = {onTime: ['Auditing Should Be Performed On Time', 'To Maintain The Highest Standards']};
// the closing title (the script's last line), typed like the opening one; its id is `conclusion` (retyped under it, the narrator's line under 'conclusion:voice')
export const CLOSING_WORDS = ['Auditing In Taskmaverick Is', 'Precise, Innovative And Effective'];
// WHAT THE NARRATOR SAYS: THE USER'S SCRIPT, WORD FOR WORD (the narration of November 25, section "Auditing Effectively"). The lines marked STEP are mine, each between two of the
// script's. A "[pause]" is a break in the voice (lib/remotion/efficiencyVoice.mjs `VOICE_PAUSE`), never a word: it gives the picture the time its action takes. Change a line here or
// in the script box over the video on the page ('<id>:voice'), then make its voice (`npm run gen:voice -- --video website-auditing --layout narrator`)
export const NARRATION = {
  title: 'Important Audits should never be forgotten or ignored',
  onTime: 'Auditing should be performed on time, to maintain the highest standards',
  assigns: 'Taskmaverick automatically assigns Audits, [pause] exactly when due [pause 1]',
  openAudit: 'For example, an audit can be sent to a phone, as a mission', // STEP
  guided: 'Each Audit can be guided step-by-step to ensure precision',
  media: 'Photos and videos can be collected to document existing conditions [pause 1]',
  geofenced: 'Each Audit can be geofenced to ensure that it can only be performed where intended',
  located: 'Geofencing prevents the evidence collected from being attributed to the wrong location',
  cloud: 'The collected evidence is stored in the cloud, in connection with its related checkpoints',
  retrieved: 'Evidence can be easily retrieved by performer, by mission, or by checkpoint',
  period: 'From the web, Auditors can select a time period to review specific conditions [pause 1]',
  mobile: 'Evidence can also be accessed while people work, from a mobile device',
  reopen: 'Back on the phone, the same audit can be opened again', // STEP
  issue: 'When issues are identified, they can be recorded and reported in Taskmaverick',
  ticket: 'Upon submitting a recording, an alert Ticket is triggered to a manager, or a vendor',
  review: 'The Ticket recipient can review [pause 0.5] the recorded issue, to prepare an informed response [pause 1]',
  tracked: 'Response times and resolution durations are constantly tracked and measured [pause 2]',
  records: 'Records are maintained to assess service history and response levels [pause 0.6]',
  knowledge: 'As Auditors work, access to information is readily available to them, in the knowledge base [pause 1]',
  eastOpen: 'Another audit can be sent to a phone the same way', // STEP
  translate: 'Any information can be instantly translated to any language, at a press of a button.',
  embedded: 'Trainings can also be imbedded into Audits, to refresh Auditors prior to critical actions',
  southOpen: 'A third audit can be opened the same way, as a mission', // STEP
  failures: 'When Auditors uncover failures, they can be spared from following up in person',
  trainings: 'Based on the failure type, a corresponding training is sent to everyone responsible',
  warnings: 'A failed Audit can also send written warnings to everyone involved, or post corrective missions to a team',
  followUp: 'Once the corrective Mission is performed, a follow-up Audit can be automatically scheduled',
  grace: 'Or a follow up Audit can be automatically re-scheduled, based on a set grace period',
  conclusion: 'Auditing in Taskmaverick is precise, innovative and effective',
};

// ---- the story's missions ----
// 3 · the four audits (Dynamic Auditing's: components/sections/AuditingStage.jsx `AUDITS`), posted in this order, the first on top; the board's others (one claimed, two closed)
export const BOARD_TITLE = 'Facilities Audits';
export const AUDIT_IDS = ['north', 'south', 'east', 'west'];
const POSTED = AUDIT_IDS.map(id => ({id, title: `${id[0].toUpperCase()}${id.slice(1)} Building Audit`, type: 'Audit', points: 25}));
const WALK = {id: 'walk', title: 'Weekly Safety Walk', type: 'Checklist', points: 15, performer: 'Carla M', age: 1310, exec: 520};
const DONE = [{id: 'parking', title: 'Parking Lot Audit', type: 'Audit', points: 25, performer: 'Leo T', age: 2650, exec: 1400}, {id: 'dock', title: 'Loading Dock Audit', type: 'Audit', points: 25, performer: 'Dan K', age: 3100, exec: 1810}];
export const IE_IDS = [...AUDIT_IDS, 'walk', 'parking', 'dock'];
// 4 to 8, 13 to 15 · THE NORTH BUILDING AUDIT, Ben R's (Dynamic Auditing's audit: its questions, the product's MissionPanel; components/remotion/AuditingWebCut.jsx `NorthAudit`):
// three Yes (exits, lighting, extinguishers), a photo of the extinguisher, the back door whose No asks for a video (Improved Quality's proofs), the hazards' Yes that raises the ticket
// (the trigger, at the right), and the issue typed in. Its media: the product's own (Dynamic Auditing's hinge video is the back door's)
export const NORTH = {
  title: 'North Building Audit', location: 'North Building / Safety', who: 'Ben R', date: '09-23-26 08:00 AM',
  questions: ['Are all fire exits clear?', 'Is the emergency lighting working?', 'Are the fire extinguishers in place?'],
  shot: {q: 'Take a photo of the fire extinguisher.', src: '/storyboard-art/mt-extinguisher-wall.jpg', file: 'Photo 9/23/2026 at 8:06:40 AM.jpg'},
  door: {q: 'Is the back door in good condition?', src: '/demo-quality/condition-report.mp4', poster: '/demo-quality/damaged-hinge.png', file: 'Video 9/23/2026 at 8:07:52 AM.mp4'},
  hazard: 'Are there any safety hazards?', describe: 'Describe the issue', issue: 'The back door hinge is damaged.',
  brief: 'Walk the building and check every point below. Photograph or film what you find.',
  place: 'North Building', stamps: {shot: '08:06 AM', door: '08:07 AM'},
};
const REC_S = 1.5;  // the back door's video is recorded this long, then attached
const TYPE_S = 1.1; // the issue is typed in this long
// 15 to 17 · THE ALERT TICKET it raises (Requesting Maintenance's `TicketPanel`, its words): the board it goes to (the manager's section), its responder (Dan K)
export const ALERT = {ticket: 'Maintenance Alert', ticketBoard: 'Maintenance', people: ['Ben R'], problem: NORTH.issue, area: 'North Building', evidence: 'Damaged door hinge', responder: 'Dan K'};
// the ticket at the mission's right (the mission is the phone's place, PHONE_AT: its right edge at x 722): `k` times the board's card, `x`, `gap` from the phone's edge; level with
// the hazard's Yes as the picture measures it (`yes`: about there, before the first measure)
export const TICKET = {x: AUDIT_AT.card.x, k: 1.1, pad: 12, yes: 352};
export const TICKET_H = CARD.ticket * TICKET.k;
// 16 · the camera's pan: the ticket comes to where the phone was, so its phone opens at the same place (the words at its right)
export const PAN = Math.round(TICKET.x - (PHONE_AT.x + (DEVICE.w * PHONE_AT.k - CARD.w * TICKET.k) / 2));
// 17 · the ticket board's three sections, their tabs only, the card under the one it is in; the responder's seat at the left of Open (Dynamic Auditing's, Requesting Maintenance's)
export const SECT = boardLayout({card: 'ticket'});
export const SEAT = SECT.seat;
// 18 · THE UNIT TICKET BOARD'S HISTORY (the Overview's board, components/sections/MonitoringStage.jsx `OverviewBoard`, with this film's rows): its four buildings collapsed, the
// cursor opens North Building, its tickets under its Maintenance group, newest first, all closed: [id, name, closed by, opened at, Open timer (the response), Claimed timer (the
// resolution), closed at]. The first is today's, the one the film follows
export const HISTORY_COLUMNS = [['name', 330], ['ref', 110], ['state', 115], ['triggered', 190], ['by', 175], ['open', 125], ['claimed', 125], ['duration', 125], ['closed', 190], ['type', 100], ['position', 120]];
export const HISTORY_RANGE = '09/01/2026 – 09/30/2026';
const tone = (text, color = 'green') => [text, color];
const TICKETS = [
  ['t-door', 'Maintenance Alert', 'Dan K', '09/23/2026 08:09 AM', tone('00:06:40'), tone('00:24:15'), '09/23/2026 08:40 AM'],
  ['t-light', 'Broken Light', 'Leo T', '09/19/2026 02:12 PM', tone('00:09:05'), tone('00:18:30'), '09/19/2026 02:40 PM'],
  ['t-faucet', 'Leaking Faucet', 'Dan K', '09/16/2026 10:31 AM', tone('00:41:20', 'orange'), tone('00:35:10'), '09/16/2026 11:48 AM'],
  ['t-lock', 'Jammed Door Lock', 'Door Repair Co.', '09/12/2026 09:05 AM', tone('01:12:00', 'red'), tone('00:52:40'), '09/12/2026 11:10 AM'],
  ['t-hvac', 'HVAC Noise', 'Cool Air Services', '09/08/2026 03:48 PM', tone('00:27:45', 'orange'), tone('01:05:20', 'red'), '09/08/2026 05:21 PM'],
  ['t-drain', 'Blocked Drain', 'Dan K', '09/03/2026 11:20 AM', tone('00:08:10'), tone('00:21:55'), '09/03/2026 11:50 AM'],
];
export const TICKET_IDS = TICKETS.map(r => r[0]);
const secsOf = text => text.split(':').reduce((n, x) => n * 60 + Number(x), 0);
const BUILDINGS = [['north', 'North Building', TICKETS.length], ['south', 'South Building', 4], ['east', 'East Building', 5], ['west', 'West Building', 3]];
export const HISTORY_OPENED = 'north';
// the board's rows: every building collapsed; `opened`: North Building's group and its tickets under it (given unfolded: the film unfolds them by the clock, BoardParts `RowsFold`)
export function historyRows(opened = false) {
  return BUILDINGS.flatMap(([id, label, count], index) => {
    const unit = {kind: 'person', id, index, label, count, totals: {closed: count}, open: opened && id === HISTORY_OPENED};
    if (!unit.open) return [unit];
    return [unit, {kind: 'course', id: 'maintenance', index: 0, label: 'Maintenance', count: TICKETS.length, plain: true, folded: false},
      ...TICKETS.map(([tid, name, by, at, open, claimed, closed], i) => ({kind: 'item', id: tid, index: i, name, state: 'Closed', triggered: at, by, type: 'Ticket', position: by.includes(' ') && by.length < 7 ? 'Technician' : 'Vendor',
        closed, open, claimed, duration: [clock(secsOf(open[0]) + secsOf(claimed[0])), 'gray'], folded: false}))];
  });
}
// 9 to 11 · the Usage Report's dates (Live Oversight's): the week it opens on, the one the cursor picks
export const RANGES = ['09/22/2026 – 09/28/2026', '09/15/2026 – 09/21/2026'];
// 20 to 22 · THE EAST BUILDING AUDIT (Learning Efficiency's work mission with its words, as Training Innovation's and Workflow Automation's checklists have it: its training in place,
// translated in place). An audit any business has: the storage room; step 4, the critical one, the heavy boxes, with the Safe Lifting training (Training Innovation's video)
export const EAST_COPY = {
  title: 'East Building Audit', location: 'East Building / Storage', brief: 'Audit the storage room step by step. Every point is checked before the next.',
  steps: ['Are the aisles clear?', 'Are the shelves undamaged?', 'Are heavy items stored low?'], step4: 'Move the heavy boxes to the low shelves.', tile: 'Lifting Safely',
  thumb: '/storyboard-art/mt-safe-lifting-poster.jpg', step5: 'Is the storage room locked?', tileMeta: 'Training · Video, Quiz · 0:45',
  details: 'Mission Details', kind: 'Audit', yes: 'Yes', no: 'No',
  lesson: {quiz: ['Bend your knees, not your back.', 'Twist your body while you carry a load.', 'Keep the load close to your body.'], quizTitle: 'Quiz', submit: 'Submit',
    true: 'True', false: 'False', subs: ['Bend your knees and keep your back straight.', 'Hold the load close to your body.', 'Set it down the same way.']},
  es: {title: 'Auditoría del Edificio Este', location: 'Edificio Este / Almacén', brief: 'Audita el almacén paso a paso. Cada punto se revisa antes del siguiente.',
    steps: ['¿Están despejados los pasillos?', '¿Están en buen estado los estantes?', '¿Están abajo los objetos pesados?'], step4: 'Baja las cajas pesadas a los estantes bajos.',
    tile: 'Levantar con seguridad', step5: '¿Está cerrado el almacén?', tileMeta: 'Capacitación · Video, Prueba · 0:45', details: 'Detalles de la Misión', kind: 'Auditoría',
    yes: 'Sí', no: 'No', subs: ['Doble las rodillas y mantenga la espalda recta.', 'Sostenga la carga cerca del cuerpo.', 'Bájela de la misma manera.']},
};
// 23 to 28 · THE SOUTH BUILDING AUDIT (Reactive Training's audit, `AuditPanel` with its own words and picture, `copy`, as Training Innovation's): its fire exits fail, the blocked
// exit photographed; what the Fail raises: a lesson to each one responsible (Reactive Training's two a Fail, a face at the right of each card), a written warning to the two of them,
// a corrective mission to the Operations Team, then the follow-up audit
export const SOUTH_COPY = {title: 'South Building Audit', location: 'South Building / Safety', q1: 'Walkways are clear of obstacles.', q2: 'Fire exits are clear.', q3: 'Fire extinguishers are in place.', photo: '/storyboard-art/mt-exit-blocked.jpg'};
export const SOUTH_TEAM = [{key: 'carla', name: 'Carla M'}, {key: 'leo', name: 'Leo T'}];
export const LESSON = {kind: 'Media', title: 'Clear Exit Routes', points: 5};
export const WARNING = {kind: 'Media', title: 'Written Warning: Blocked Exit', points: null};
export const FIX = {kind: 'Task', title: 'Clear The Fire Exit', points: 10, team: 'Operations Team', doer: 'Dan K'};
export const FOLLOW = {kind: 'Audit', title: 'South Building Audit-2', points: 25, dates: ['09-30-26', '10-03-26'], time: '09:00 AM', grace: 3};
// the tree in its own space (stage px with the camera at rest): the cards' column at the phone's right (Training Innovation's `AUDIT_AT`), the two lessons from the Fail's level
// (`c1`: measured by the picture), then, the camera going down it, the warning, the corrective mission under its team's name and tab, the follow-up audit under it. `cam`: how far
// the camera has gone (px: everything is drawn that far up and to the left), at each step
const TH = CARD.h * AUDIT_AT.card.k;                              // a card of the tree as it is seen
const TEAM_ROOM = Math.round(24 * AUDIT_AT.card.k + 38 * AUDIT_AT.card.k + 22); // over the corrective mission: its team's name, its Open tab, 22 px
export const TREE = {k: AUDIT_AT.card.k, h: TH, between: AUDIT_AT.between, gap: 40, team: TEAM_ROOM, down: 96, failY: 300, x: AUDIT_AT.card.x, shiftX: AUDIT_AT.card.x - 380,
  rows: c1 => { const l2 = c1 + TH + AUDIT_AT.between, warn = l2 + TH + 40, fix = warn + TH + 40 + TEAM_ROOM, follow = fix + TH + 96; return {l1: c1, l2, warn, fix, follow}; }};

// ---- the speeds of this film ----
const SEEN = 0.8;    // a mission's type is outlined this long before the cursor sets off to open it (Training Innovation's)
const GO = CURSOR.go + CURSOR.lead; // from where the cursor sets off to its click
const PRESS = 0.5, TAP = 0.3;       // a card seen pressed; a button
// A MISSION OPENS OUTSIDE THE PHONE (Training Innovation's, the user, 2026-11-30): pressed, the clicked card stays while the phone fades out under it, then it expands into the whole
// mission (components/remotion/MicroTrainingCut.jsx `Swap`; the same numbers as lib/remotion/microTrainingCut.mjs `SWAP`)
const SWAP = {press: 0.1, gone: XF, gap: 0.12, in: 0.6};
const swapIn = at => at + SWAP.press + SWAP.gone + SWAP.gap;
// 3 · THE TEAM'S BOARD AS INCREASED EFFICIENCY SHOWS IT (Workflow Automation's `IE`, the same numbers): the audits alone, big (`FLOAT_CAM`), posted one after the other; the tablet
// comes in round them and they land in Open; the camera goes closer on Open (`OPEN_CAM`); a timer pops (Increased Efficiency's `pulse`). Nothing is outlined on the board
const IE = {post: {each: 0.5, fade: 0.65}};
const FLOAT_CAM = {fx: ANCHOR.x, fy: ANCHOR.y, z: 1.47};
const colMid = c => boardPoint(FULL, TB.col(c) + TCARD.w / 2, 0).x, CAM_Y = (boardPoint(FULL, 0, TB.tabTop).y + boardPoint(FULL, 0, TB.slot(2) + TCARD.h).y) / 2;
const OPEN_CAM = {fx: colMid(0), fy: CAM_Y, z: 1.5};
const pulse = (t, at, peak = 1.4, hold = PULSE.hold) => (at == null || t < at ? 1 : mix(mix(1, peak, POP(clamp((t - at) / PULSE.up))), 1, prog(t, at + PULSE.up + hold, PULSE.down)));
const LIFT_S = 8.4;  // 22 · the audit's training video (Training Innovation's Safe Lifting, 8.4 s)
const KB_CLIP = 7.1; // 19 · the Knowledge Base's video: the fire drill (Workflow Automation's `KB_ITEM`)
const ROWS_IN = 0.9, OPENED_IN = Math.max(M, ROWS_IN) + 0.1; // 18 · the rows of the building that opens come in, one after the other; it is open and they are in
const EVOLVE = 2.6;  // 11 · the gallery goes down through the week's photos

// ---- what the cursor presses and what is outlined: each layer says its name (`data-rc-layer`, SectionParts.jsx `Layer`) ----
const P = {
  kindOf: (layer, id) => `${tg(layer, id)} .chip-kind`, // a mission's TYPE on its card: outlined before the mission is opened
  northCard: tg('north', 'north-card'), yes: i => tg('north', `yes-${i}`), no: id => tg('north', `no-${id}`), addPhoto: tg('north', 'add-photo-shot'), addVideo: tg('north', 'add-video-door'),
  photo: tg('north', 'photo-proof-shot'), video: tg('north', 'video-proof-door'), northWin: on('north', '.iq2-m-window'), geo: tg('north', 'geo'), stamp: id => tg('north', `stamp-${id}`),
  hazard: tg('north', 'cp-hazard'), describe: tg('north', 'cp-describe'),
  web: key => tg('web', key), firstCp: on('web', '.iq-ur-question'), firstMedia: on('web', '.iq-ur-gallery-row'), webWin: on('web', '.iq-ur-window'),
  proofsWin: on('proofs', '.iq-bp-window'),
  alert: tg('chain', 'alert'), alertLine: `${tg('chain', 'alert')} .tk-count`, alertPill: tg('chain', 'alert-pill'), alertExec: tg('chain', 'alert-exec'), mgr: on('chain', '.rc-sp-name'),
  play: tg('tpanel', 'play-evidence'), player: tg('tpanel', 'video-evidence'),
  unit: tg('history', `person-${HISTORY_OPENED}`),
  menu: on('tablet', '.tbl-header [aria-label="Menu"]'), kb: on('tablet', '.bn-menu-item:has(img[src="/board-icons/team-book.svg"])'), kbCard: on('tablet', '[data-iq-target="kb-type-2"]'), kbVideo: on('tablet', '[data-iq-target="kb-video"]'),
  eastCard: tg('east', 'east-card'), translate: tg('east', 'translate'), esBrief: tg('east-es', 'instructions'), tile: tg('east', 'training-4'), trainPlay: tg('east', 'play-4'), player4: tg('east', 'work-player'),
  southCard: tg('south', 'south-card'), fail: tg('south', 'hinges-fail'), failPhoto: tg('south', 'photo-proof-hinges'), lessons: tg('south', 'south-lessons'),
  warn: tg('south', 'warn'), fix: tg('south', 'fix'), follow: tg('south', 'follow'), followDate: `${tg('south', 'follow')} .chip-date`,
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
  const voicing = voiceOf(AUDITING_WEB_CUT_ID, layout, NARRATION), st = story(words, {title: TITLE_WORDS, slide: true, ...voicing}), {B} = st;
  const {hand, click, swipe, leave, finish: handDone} = cursorPlan();
  const {say, next, last, acted, read} = tellers(st, SAYS);
  // the board's highlights, every dashboard's way (lib/remotion/boardCore.mjs: a column whole, from its title down to the opened building's last ticket); each sentence's end is
  // said (`acted`) BEFORE its outlines are asked for (Training Innovation's)
  const stairs = stairsOf({shown: () => {}, last: TICKET_IDS.at(-1)});
  // how long a sentence's action can take for it to be played at its own speed and end on the narrator's last word (cutCore `FIT`): his line's seconds; none: `min`
  const paceOf = (c, min) => (c.voice ? Math.max(min, cutVoiceSeconds(voicing.voice, c.id, c.voice) - FIT.early - FIT.lead) : min);
  const lineOf = c => (c.voice ? cutVoiceSeconds(voicing.voice, c.id, c.voice) : 0), foundIn = c => (c.voice ? cutVoicePauses(voicing.voice, c.id, c.voice) : null);
  // the second the narrator gets to `word` in sentence `c` whose action takes `own` s (none said: `or` of the way); `nth`: the word's nth time in the line
  const saidAt = (c, own, word, or, nth = 1) => c.written + saidShare(c, word, or, lineOf(c), foundIn(c), nth) * own;
  // a click that lands at `at` (once the cursor can be there: never before `after`)
  const clickAt = (at, target, after = -Infinity, anchor = null) => click(Math.max(at, after) - GO, target, anchor);
  const mark = st.mark;
  // the words at the phone's right, in the middle of the picture's height (Training Innovation's, Automated Coaching's phone scenes); DOWN RIGHT of it, the cards over them (the
  // test's and the audit's: Dynamic Testing's and Reactive Training's way)
  const beside = () => ({beside: {x: WORDS_AT.x, y: Math.round(WORDS_AT.mid), moveAt: null, follow: null}});
  const downRight = () => ({beside: {x: TEST_WORDS.x, y: TEST_WORDS.down, moveAt: null, follow: null, down: true}});
  // a line that introduces what follows: a title in the middle, nothing under it
  const titled = (id, at) => { const c = st.say(id, '', INTRO_TITLES[id], at); c.closing = true; read(c); return c; };
  // a mission's card on Ben R's board: its type outlined at `kindWord`, the cursor opens it at `openWord` (it opens outside the phone: `Swap`)
  const opens = (c, own, layer, card, kindWord, openWord, phoneIn, kOr = 0.3, oOr = 0.85) => {
    const kind = Math.max(c.written, phoneIn + XF + 0.1, saidAt(c, own, kindWord, kOr) - 0.1);
    const press = clickAt(Math.max(kind + SEEN + GO, saidAt(c, own, openWord, oOr)), card);
    leave();
    mark(kind, press, [P.kindOf(layer, card.match(/"([^"]+)"\]$/)[1])], 5);
    return {kind, press, ready: swapIn(press) + SWAP.in + 0.1};
  };
  // the title is there from the first frame, its words underlined as the narrator reads it
  st.title.still = true;
  B.mark = 0.9;

  // 2 · a title in the middle: what audits should be
  const onTime = titled('onTime', B.titleOut + 0.25);
  // 3 · "Taskmaverick automatically assigns Audits": the four audits posted ALONE and big, one after the other; "exactly": the tablet comes in round them and they land in its Open
  // column; "when due": the camera goes closer on Open and their timers pop, one after the other (Increased Efficiency's way: nothing outlined)
  const assigns = say('assigns', next(onTime));
  const a0 = paceOf(assigns, 4.2);
  const firstPost = Math.max(assigns.written, saidAt(assigns, a0, 'automatically', 0.2) - 0.1);
  B.posts = AUDIT_IDS.map((_, i) => firstPost + i * IE.post.each);
  B.toBoard = Math.max(B.posts.at(-1) + IE.post.fade, saidAt(assigns, a0, 'exactly', 0.6) - 0.15);
  B.dueCam = Math.max(B.toBoard + TR * 0.6, saidAt(assigns, a0, 'when', 0.75) - TR * 0.5);
  B.due = AUDIT_IDS.map((_, i) => Math.max(B.dueCam + TR * 0.8, saidAt(assigns, a0, 'due', 0.82) - 0.1) + i * 0.16);
  acted(assigns, Math.max(assigns.written + a0, B.due.at(-1) + PULSE.up + 0.3));
  // 4 · STEP: "For example, an audit can be sent to a phone, as a mission": the tablet goes, Ben R's phone big at the left, the words at its right; the North Building Audit's card,
  // its type outlined at "audit", pressed at "mission": it opens OUTSIDE THE PHONE (Training Innovation's `Swap`)
  const openAudit = say('openAudit', next(assigns), beside());
  B.ieOut = openAudit.at;              // (the tablet goes)
  B.phone1 = B.ieOut + XF * 0.6;       // (his phone comes in as it goes)
  const o0 = paceOf(openAudit, 2.6);
  const n1 = opens(openAudit, o0, 'north', P.northCard, 'audit', 'mission', B.phone1);
  B.northKind = n1.kind; B.openNorth = n1.press; B.northReady = n1.ready;
  acted(openAudit, Math.max(openAudit.written + o0, B.openNorth + 0.2));
  // 5 · "Each Audit can be guided step-by-step to ensure precision": three Yes, one after the other ("Audit", "step-by-step", "precision"), the page going up with each
  const guided = say('guided', next(openAudit), beside());
  const g0 = paceOf(guided, 3.4);
  B.yes = [clickAt(Math.max(B.northReady + GO, saidAt(guided, g0, 'audit', 0.12)), P.yes(0))];
  B.yes.push(clickAt(Math.max(B.yes[0] + GO + 0.1, saidAt(guided, g0, 'step-by-step', 0.42)), P.yes(1)));
  B.yes.push(clickAt(Math.max(B.yes[1] + GO + 0.1, saidAt(guided, g0, 'precision', 0.82)), P.yes(2)));
  leave();
  acted(guided, Math.max(guided.written + g0, B.yes[2] + 0.45));
  // 6 · "Photos and videos can be collected to document existing conditions" (Improved Quality's proofs): "Photos": the photo checkpoint's Add photo, the picture is taken;
  // "videos": the back door's No asks for a video; "document": Add video: it records, then it is attached
  const media = say('media', next(guided), beside());
  const m0 = paceOf(media, 4);
  B.addPhoto = clickAt(Math.max(B.yes[2] + GO + 0.3, saidAt(media, m0, 'photos', 0.04)), P.addPhoto);
  B.shot = B.addPhoto + 0.3;
  B.toDoor = B.shot + 0.1;   // (the page goes up to the back door)
  B.noDoor = clickAt(Math.max(B.toDoor + M * 0.5, B.addPhoto + GO, saidAt(media, m0, 'videos', 0.16)), P.no('door'));
  B.addFilm = clickAt(Math.max(B.noDoor + GO + 0.1, saidAt(media, m0, 'document', 0.55)), P.addVideo);
  leave();
  B.filmDone = B.addFilm + REC_S;
  acted(media, Math.max(media.written + m0, B.filmDone + 0.3));
  mark(B.shot + 0.1, B.noDoor - 0.05, [P.photo], 5, P.northWin);
  mark(B.addFilm + 0.15, media.until, [P.video], 5, P.northWin); // (while it records, and attached)
  // 7 · "Each Audit can be geofenced to ensure that it can only be performed where intended": NO OLD FILM HAS IT. The page goes back to its top; "geofenced": a badge in the mission's
  // own look pops on its location line ("North Building", "Checking location"), outlined; "where intended": it turns green, "On site"
  const geofenced = say('geofenced', next(media), beside());
  const f0 = paceOf(geofenced, 4.2);
  B.geoTop = geofenced.written;
  B.geo = Math.max(B.geoTop + M * 0.7, saidAt(geofenced, f0, 'geofenced', 0.2) - 0.1);
  B.geoOk = Math.max(B.geo + 0.9, saidAt(geofenced, f0, 'where', 0.85));
  acted(geofenced, Math.max(geofenced.written + f0, B.geoOk + 0.6));
  mark(B.geo + 0.15, geofenced.until, [P.geo], 6);
  // 8 · "Geofencing prevents the evidence collected from being attributed to the wrong location": the page goes down to the proofs; "evidence": a location stamp pops on the photo;
  // "location": on the video. Each outlined, cut to the mission's window
  const located = say('located', next(geofenced), beside());
  const l0 = paceOf(located, 4);
  B.toProofs = located.written;
  B.stamp1 = Math.max(B.toProofs + M, saidAt(located, l0, 'evidence', 0.2));
  B.stamp2 = Math.max(B.stamp1 + 0.9, saidAt(located, l0, 'location', 0.9) - 0.15);
  acted(located, Math.max(located.written + l0, B.stamp2 + 0.6));
  mark(B.stamp1 + 0.1, B.stamp2 - 0.05, [P.photo], 5, P.northWin);
  mark(B.stamp2 + 0.1, located.until, [P.video], 5, P.northWin);
  // 9 · "The collected evidence is stored in the cloud, in connection with its related checkpoints": the phone goes, Live Oversight's Usage Report comes in edge to edge over the
  // band, grouped by checkpoint; "cloud": the cursor ticks Gallery View, every proof opens under its row; "checkpoints": the first checkpoint and its proof, outlined
  const cloud = say('cloud', next(located));
  B.web = cloud.at;
  const c0 = paceOf(cloud, 4.4);
  B.gallery = clickAt(Math.max(cloud.written + GO, B.web + XF + GO, saidAt(cloud, c0, 'cloud', 0.45)), P.web('gallery-view'));
  leave();
  B.rows = B.gallery + 0.25;
  B.cpOn = Math.max(B.rows + M, saidAt(cloud, c0, 'checkpoints', 0.9) - 0.15);
  acted(cloud, Math.max(cloud.written + c0, B.cpOn + 0.6));
  mark(B.cpOn, cloud.until, [P.firstCp, P.firstMedia], 4, P.webWin);
  // 10 · "Evidence can be easily retrieved by performer, by mission, or by checkpoint": "retrieved": the cursor opens the report's Group by; "performer": Person outlined;
  // "mission": Mission; "checkpoint": Checkpoint picked (it is already the one: the menu closes)
  const retrieved = say('retrieved', next(cloud));
  const r0 = paceOf(retrieved, 4.2);
  B.groupOpen = clickAt(Math.max(retrieved.written + GO, saidAt(retrieved, r0, 'retrieved', 0.3)), P.web('group-by'));
  const GROUP_SAID = [['Person', 'performer', 0.55], ['Mission', 'mission', 0.75]];
  B.groupLit = [];
  GROUP_SAID.forEach(([, word, or], i) => B.groupLit.push(Math.max((i ? B.groupLit[i - 1] : B.groupOpen + 0.2) + 0.45, saidAt(retrieved, r0, word, or))));
  B.groupPick = clickAt(Math.max(B.groupLit.at(-1) + 0.45, saidAt(retrieved, r0, 'checkpoint', 0.92)), P.web('group-Checkpoint'));
  leave();
  GROUP_SAID.forEach(([o], i) => mark(B.groupLit[i], (B.groupLit[i + 1] ?? B.groupPick) - 0.05, [P.web(`group-${o}`)], 3));
  acted(retrieved, Math.max(retrieved.written + r0, B.groupPick + 0.4));
  // 11 · "From the web, Auditors can select a time period to review specific conditions": "select": the cursor presses the date range, the week before; "period": it is outlined;
  // "review": the gallery goes down through the photos (Live Oversight's evolution)
  const period = say('period', next(retrieved));
  const p0 = paceOf(period, 4.6);
  B.range = clickAt(Math.max(period.written + GO, saidAt(period, p0, 'select', 0.4)), P.web('date-range'));
  leave();
  B.rangeOn = Math.max(B.range + 0.3, saidAt(period, p0, 'period', 0.6) - 0.1);
  B.evolve = Math.max(B.rangeOn + 0.5, saidAt(period, p0, 'review', 0.7) - 0.1);
  acted(period, Math.max(period.written + p0, B.evolve + EVOLVE));
  mark(B.rangeOn, B.evolve + 0.4, [P.web('date-range')], 5);
  // 12 · "Evidence can also be accessed while people work, from a mobile device": the page goes, Ben R's phone at the left, the words at its right; Improved Quality's Business
  // Proofs come in over his board; "accessed": the cursor swipes them up from the screen's middle; "mobile": again
  const mobile = say('mobile', next(period), beside());
  B.mob = mobile.at;
  const b0 = paceOf(mobile, 4);
  B.proofsIn = Math.max(B.mob + XF, mobile.written - 0.3);
  B.swipe1 = swipe(Math.max(B.proofsIn + M, saidAt(mobile, b0, 'accessed', 0.35)) - CURSOR.go, 1.1, P.proofsWin);
  B.swipe2 = swipe(Math.max(B.swipe1 + 1.1 + 0.15, saidAt(mobile, b0, 'mobile', 0.8)) - CURSOR.go, 1.0, P.proofsWin);
  leave();
  acted(mobile, Math.max(mobile.written + b0, B.swipe2 + 1.0 + 0.2));
  // 13 · STEP: "Back on the phone, the same audit can be opened again": the proofs go, his board is under them, the audit's card; its type outlined at "phone", pressed at "opened";
  // it opens, and as the next words come its page goes down to its last checkpoint
  const reopen = say('reopen', next(mobile), beside());
  B.back = reopen.at;   // (the proofs slide away)
  const e0 = paceOf(reopen, 3);
  const n2 = opens(reopen, e0, 'north', P.northCard, 'phone', 'opened', B.back - XF * 0.5, 0.3, 0.75); // (its type outlined at "phone": the card is on it)
  B.reKind = n2.kind; B.reopen = n2.press; B.reReady = n2.ready;
  acted(reopen, Math.max(reopen.written + e0, B.reopen + 0.2));
  // 14 · "When issues are identified, they can be recorded and reported in Taskmaverick": "identified": the hazards' Yes (the trigger: at the right, in the ticket's color);
  // "recorded": the issue typed in; "reported": the two outlined
  const issue = say('issue', next(reopen), beside());
  const i0 = paceOf(issue, 4);
  B.toHazard = Math.max(B.reReady, issue.written - 0.2);
  B.hazardYes = clickAt(Math.max(B.toHazard + M + GO * 0.5, saidAt(issue, i0, 'identified', 0.25)), P.yes('hazard'));
  leave();
  B.typeFrom = Math.max(B.hazardYes + 0.4, saidAt(issue, i0, 'recorded', 0.5) - 0.2);
  B.reported = Math.max(B.typeFrom + TYPE_S, saidAt(issue, i0, 'reported', 0.7) - 0.1);
  acted(issue, Math.max(issue.written + i0, B.reported + 0.8));
  mark(B.reported, issue.until, [P.hazard, P.describe], 4, P.northWin);
  // 15 · "Upon submitting a recording, an alert Ticket is triggered to a manager, or a vendor" (Requesting Maintenance's ticket): the mission stays open; "triggered": the alert ticket
  // pops at its right, level with the Yes, a straight arrow out of it, under the manager's section ("Maintenance", its Open tab); "manager, or a vendor": the two outlined
  const ticket = say('ticket', next(issue), downRight());
  const k0 = paceOf(ticket, 4.4);
  B.alert = Math.max(ticket.written, saidAt(ticket, k0, 'triggered', 0.55) - 0.15);
  B.mgrOn = Math.max(B.alert + POPS + 0.4, saidAt(ticket, k0, 'manager', 0.8) - 0.1);
  acted(ticket, Math.max(ticket.written + k0, B.mgrOn + 0.7));
  mark(B.alert + POPS, B.mgrOn - 0.05, [P.alert], 6);
  mark(B.mgrOn, ticket.until, [P.mgr, P.alert], 6);
  // 16 · "The Ticket recipient can review the recorded issue, to prepare an informed response" (Dynamic Auditing's tree): the camera pans right to left (the mission off, fading),
  // the ticket where the phone was; its alert line outlined at "ticket", pressed at "review": it opens in Dan K's phone (Requesting Maintenance's `TicketPanel`); "recorded": its
  // video played
  const review = say('review', next(ticket), beside());
  B.pan = review.at;
  const v0 = paceOf(review, 4.6);
  B.alertKind = Math.max(review.written, B.pan + M, saidAt(review, v0, 'ticket', 0.08) - 0.1);
  B.openAlert = clickAt(Math.max(B.alertKind + SEEN + GO, saidAt(review, v0, 'review', 0.3)), P.alert);
  leave();
  B.alertIn = B.openAlert + 0.1;  // (Dan K's phone comes in over the tree)
  B.playEv = clickAt(Math.max(B.alertIn + GO + 0.1, saidAt(review, v0, 'recorded', 0.5)), P.play); // (the cursor sets off as his phone comes in)
  leave();
  acted(review, Math.max(review.written + v0, B.playEv + 2.2));
  mark(B.alertKind, B.openAlert, [P.alertLine], 5);
  mark(B.playEv + 0.2, review.until, [P.player], 6);
  // 17 · "Response times and resolution durations are constantly tracked and measured" (Dynamic Auditing's claim and close): his phone goes, the tree back; the ticket board's
  // three sections (their tabs), the card glides under Open: "response": its timer outlined (how long it waits for a response); "times": Dan K's avatar pops and takes it to
  // Claimed, its execution time outlined as it counts ("resolution durations"); "tracked": it goes to Closed; "measured": it is there, its timers stopped
  const tracked = say('tracked', next(review));
  B.fold = tracked.at;               // (his phone goes, the tree back)
  B.sections = B.fold + XF * 0.5;    // (the tabs come, the card glides under Open)
  const q0 = paceOf(tracked, 5);
  B.respOn = Math.max(B.sections + M, saidAt(tracked, q0, 'response', 0.05) - 0.05);
  B.riderIn = Math.max(B.respOn + 0.3, saidAt(tracked, q0, 'times', 0.12));
  B.riderGo = B.riderIn + 0.4;
  B.claimT = B.riderGo + M * 0.5;   // (it takes the card as it gets to its edge)
  B.settleT = B.claimT + M + 0.05;
  B.outT = Math.max(B.settleT + SIT + 0.05, saidAt(tracked, q0, 'tracked', 0.66) - SIT - 0.1);
  B.closeT = B.outT + SIT + 0.05;
  B.restT = B.closeT + M + 0.05;
  B.resolvedOn = Math.max(B.closeT + M, saidAt(tracked, q0, 'measured', 0.82) - 0.1); // (in Closed: its execution time stopped, how long the resolution took)
  acted(tracked, Math.max(tracked.written + q0, B.resolvedOn + 0.8));
  mark(B.respOn, B.claimT, [P.alertPill], 5);         // (the time it waits for a response)
  mark(B.claimT + M, tracked.until, [P.alertExec], 5); // (the resolution's duration, counting, then stopped)
  // 18 · "Records are maintained to assess service history and response levels" (every dashboard's way): the ticket board's History edge to edge over the band, every building
  // collapsed; "maintained": the cursor opens North Building, its tickets unfold; "service history": its Closed By column whole; "response": the Open column; "levels": Duration
  const records = say('records', next(tracked));
  B.hist = records.at;
  const h0 = paceOf(records, 4.4);
  B.unitOpen = clickAt(Math.max(records.written + GO * 0.5, B.hist + XF + GO, saidAt(records, h0, 'maintained', 0.2)), P.unit, -Infinity, {x: 0.05, y: 0.5});
  leave();
  B.histCols = [Math.max(B.unitOpen + OPENED_IN, saidAt(records, h0, 'service', 0.55) - 0.1)];
  B.histCols.push(Math.max(B.histCols[0] + 0.8, saidAt(records, h0, 'response', 0.78) - 0.1));
  B.histCols.push(Math.max(B.histCols[1] + 0.8, saidAt(records, h0, 'levels', 0.92) - 0.1));
  acted(records, Math.max(records.written + h0, B.histCols[2] + 0.5));
  ['by', 'open', 'duration'].forEach((col, i) => stairs.step(records, B.histCols[i], col, TICKET_IDS, {scroll: false}));
  stairs.marks.forEach((m, i, all) => { if (all[i + 1]) m.to = all[i + 1].from - 0.05; }); // (two columns are never outlined at once)
  // 19 · "As Auditors work, access to information is readily available to them, in the knowledge base" (Workflow Automation's, Improved Quality's): the team's tablet over the page;
  // "access": Menu; "readily": Knowledge Base, its cards one after the other; "knowledge base": the fire extinguisher's item opened, its video playing, outlined
  const know = say('knowledge', next(records));
  B.tab2 = know.at;
  const w0 = paceOf(know, 4.6);
  B.menu = clickAt(Math.max(know.written + GO * 0.5, B.tab2 + XF + GO, saidAt(know, w0, 'access', 0.2)), P.menu);
  B.kbItem = clickAt(Math.max(B.menu + 0.4 + GO, saidAt(know, w0, 'readily', 0.48)), P.kb);
  B.kbOpen = clickAt(Math.max(B.kbItem + 0.45 + GO, saidAt(know, w0, 'knowledge', 0.8)), P.kbCard, -Infinity, {x: 0.82, y: 0.5});
  leave();
  B.kbPlay = B.kbOpen + M;
  acted(know, Math.max(know.written + w0, B.kbPlay + 1.2));
  mark(B.kbPlay + 0.15, know.until, [P.kbVideo], 7);
  // 20 · STEP: "Another audit can be sent to a phone the same way": the tablet goes, Ben R's phone; the East Building Audit's card, its type outlined at "audit", pressed at "way"
  const eastOpen = say('eastOpen', next(know), beside());
  B.east = eastOpen.at;
  const x0 = paceOf(eastOpen, 2.8);
  const n3 = opens(eastOpen, x0, 'east', P.eastCard, 'audit', 'way', B.east + XF * 0.6, 0.15, 0.9);
  B.eastKind = n3.kind; B.openEast = n3.press; B.eastReady = n3.ready;
  acted(eastOpen, Math.max(eastOpen.written + x0, B.openEast + 0.2));
  // 21 · "Any information can be instantly translated to any language, at a press of a button." (Workflow Automation's scene 17): "press": ES at the top of the mission, the whole audit
  // in Spanish in place (a Spanish copy fading in over it); its instructions, outlined
  const translate = say('translate', next(eastOpen), beside());
  const t0 = paceOf(translate, 3.2);
  B.es = clickAt(Math.max(B.eastReady + GO, saidAt(translate, t0, 'press', 0.7)), P.translate);
  leave();
  B.esShown = B.es + 0.45;
  acted(translate, Math.max(translate.written + t0, B.esShown + 0.6));
  mark(B.esShown, translate.until, [P.esBrief], 6);
  // 22 · "Trainings can also be imbedded into Audits, to refresh Auditors prior to critical actions" (Workflow Automation's scene 18): EN as the words come; "imbedded": the page goes
  // up to step 4, its training outlined; "refresh": its play pressed, the video expands under the tile and plays, outlined
  const embedded = say('embedded', next(translate), beside());
  const d0 = paceOf(embedded, 4.4);
  B.en = clickAt(embedded.written + GO, P.translate);
  leave();
  B.workScroll = Math.max(B.en + 0.5, saidAt(embedded, d0, 'imbedded', 0.2));
  B.tileOn = B.workScroll + M + 0.05;
  B.train = clickAt(Math.max(B.tileOn + 0.3 + GO, saidAt(embedded, d0, 'refresh', 0.6)), P.trainPlay);
  leave();
  B.vidOpen = B.train + 0.12;
  B.vidPlay = B.vidOpen + M;
  acted(embedded, Math.max(embedded.written + d0, B.vidPlay + 0.8));
  mark(B.tileOn, B.train - 0.05, [P.tile], 6);
  mark(B.vidPlay, embedded.until, [P.player4], 6);
  // 23 · STEP: "A third audit can be opened the same way, as a mission": his phone again (the words down right of it now: the cards will be at its right); the South Building
  // Audit's card, its type outlined at "audit", pressed at "mission"; it opens and its page goes up by itself to the fire exits
  const southOpen = say('southOpen', next(embedded), downRight());
  B.south = southOpen.at;
  const s0 = paceOf(southOpen, 2.8);
  const n4 = opens(southOpen, s0, 'south', P.southCard, 'audit', 'mission', B.south + XF); // (its phone comes in once the East Building Audit has gone)
  B.southKind = n4.kind; B.openSouth = n4.press;
  B.southScroll = swapIn(B.openSouth) + SWAP.in + 0.15;
  acted(southOpen, Math.max(southOpen.written + s0, B.openSouth + 0.2));
  // 24 · "When Auditors uncover failures, they can be spared from following up in person": "failures": the fire exits' Fail; "spared": its photograph (the blocked exit), outlined
  const failures = say('failures', next(southOpen), downRight());
  const u0 = paceOf(failures, 4.2);
  B.fail = clickAt(Math.max(B.southScroll + M + 0.1, saidAt(failures, u0, 'failures', 0.35)), P.fail);
  leave();
  B.photoOn = Math.max(B.fail + 0.5, saidAt(failures, u0, 'spared', 0.55) - 0.1);
  acted(failures, Math.max(failures.written + u0, B.photoOn + 1));
  mark(B.photoOn, failures.until, [P.failPhoto], 5, on('south', '.iq2-m-window'));
  // 25 · "Based on the failure type, a corresponding training is sent to everyone responsible" (Reactive Training's, Training Innovation's): "corresponding": a lesson pops at the
  // right level with the Fail, to Carla M (a face at its right); "everyone": the second, to Leo T; the two outlined as one
  const trainings = say('trainings', next(failures), downRight());
  const n0 = paceOf(trainings, 4.2);
  B.raise = [Math.max(trainings.written, saidAt(trainings, n0, 'corresponding', 0.4) - 0.1)];
  B.raise.push(Math.max(B.raise[0] + 0.4, saidAt(trainings, n0, 'everyone', 0.8) - 0.1));
  acted(trainings, Math.max(trainings.written + n0, B.raise[1] + POPS + 0.5));
  mark(B.raise[1] + POPS, trainings.until, [P.lessons], 6);
  // 26 · "A failed Audit can also send written warnings to everyone involved, or post corrective missions to a team" (Dynamic Auditing's tree): the camera goes DOWN the same tree,
  // the phone going up and off; "written": the written warning pops, the two faces at its right ("everyone"); "corrective": the mission pops under the Operations Team's name and its
  // Open tab ("team"). Each outlined as it comes
  const warnings = say('warnings', next(trainings), downRight());
  B.camDown = warnings.at;
  const y0 = paceOf(warnings, 5);
  B.warn = Math.max(B.camDown + M * 0.7, saidAt(warnings, y0, 'written', 0.3) - 0.1);
  B.fixIn = Math.max(B.warn + POPS + 0.6, saidAt(warnings, y0, 'corrective', 0.73) - 0.1);
  acted(warnings, Math.max(warnings.written + y0, B.fixIn + POPS + 0.6));
  mark(B.warn + POPS, B.fixIn - 0.05, [P.warn], 6);
  mark(B.fixIn + POPS, warnings.until, [P.fix], 6);
  // 27 · "Once the corrective Mission is performed, a follow-up Audit can be automatically scheduled": "performed": the corrective mission is closed (Dan K, gray, its timers
  // stopped); "follow-up": the camera goes down again, an arrow down to the follow-up audit as it pops; "scheduled": its date outlined, a tag over it
  const followUp = say('followUp', next(warnings), downRight());
  const z0 = paceOf(followUp, 4.6);
  B.fixDone = Math.max(followUp.written, saidAt(followUp, z0, 'performed', 0.35) - 0.1);
  B.camDown2 = Math.max(B.fixDone + 0.4, saidAt(followUp, z0, 'follow-up', 0.5) - M * 0.5);
  B.follow = B.camDown2 + M * 0.55;
  B.scheduled = Math.max(B.follow + POPS + 0.3, saidAt(followUp, z0, 'scheduled', 0.9) - 0.1);
  acted(followUp, Math.max(followUp.written + z0, B.scheduled + 0.7));
  mark(B.fixDone + 0.1, B.camDown2, [P.fix], 6);
  mark(B.scheduled, followUp.until, [P.followDate], 5);
  // 28 · "Or a follow up Audit can be automatically re-scheduled, based on a set grace period": "re-scheduled": its date moves on three days (it pops); "grace period": a tag over it
  const grace = say('grace', next(followUp), downRight());
  const j0 = paceOf(grace, 4.4);
  B.resched = Math.max(grace.written, saidAt(grace, j0, 're-scheduled', 0.5) - 0.1);
  B.graceOn = Math.max(B.resched + 0.6, saidAt(grace, j0, 'grace', 0.85) - 0.1);
  acted(grace, Math.max(grace.written + j0, B.graceOn + 0.8));
  mark(B.resched, grace.until, [P.followDate], 5);
  // 29 · THE CLOSING TITLE (the script's last line): the picture goes with the words before it, and the title is typed in the middle as the opening one is; the film ends on it
  B.artOut = st.until(grace);
  const conclusion = st.say('conclusion', '', CLOSING_WORDS, next(grace) + 0.25);
  conclusion.closing = true;
  conclusion.stays = true;
  read(conclusion);
  B.end = last(conclusion); // (with the titles added after the film's last sentence)
  B.total = B.end - 0.15;   // (the film's last frame is before these words would have gone)

  const told = st.finish();
  told.artAt = t => ({op: prog(t, B.posts[0] - 0.3, TR) * (1 - prog(t, B.artOut, TR)), x: 0, y: 0});
  // the band's color: under the words that are in the band (the tablet, the pages, the sections); none while the words are at a phone's right, nor under a title in the middle
  const band = (t, from, to) => prog(t, from, M) * (1 - prog(t, to, M));
  told.shadeAt = t => band(t, B.posts[0], B.ieOut) + band(t, B.web, B.mob) + band(t, B.fold, B.east);
  // the words down right of the phone stand with their bottom level with the phone's (Training Innovation's, Dynamic Testing's)
  told.besideAt = c => (c.beside?.down ? {bottom: TEST_WORDS.bottom} : null);
  const cursorAt = handDone();
  const since = (t, at) => Math.max(0, told.since(t, at));
  const during = (t, at, d = PRESS) => t >= at && t < at + d;
  const after = (t, at) => clamp((popped(t, at) - 0.4) / 0.6); // (an arrow comes after the card it goes to)
  const opened = at => t => prog(t, at + 0.06, 0.12), boardOf = at => t => 1 - prog(t, at + SWAP.press, SWAP.gone), expandOf = at => t => prog(t, swapIn(at), SWAP.in);
  // a mission's card on his board, before it is opened (pressed as the cursor opens it)
  const cardOf = (id, kind, title, at, base, t) => ({id, kind, title, points: 25, date: '09-23-26', time: '08:00 AM', pill: clock(base + since(t, at)), tone: 'green', pressed: during(t, at)});

  // ---- 4 to 8, 13 to 15 · the North Building Audit (its two openings: the first, then "the same audit ... opened again") ----
  const NORTH_SCROLL = [{t: -Infinity, key: 'top'}, {t: B.northReady - 0.15, key: 'cp-0'}, {t: B.yes[0] + 0.15, key: 'cp-1'}, {t: B.yes[1] + 0.15, key: 'cp-2'},
    {t: B.yes[2] + 0.15, key: 'cp-shot'}, {t: B.toDoor, key: 'cp-door'}, {t: B.geoTop, key: 'top'}, {t: B.toProofs, key: 'cp-shot'}, {t: B.reopen - M - 0.1, key: 'top'}, {t: B.toHazard, key: 'cp-hazard'}];
  function northAt(t) {
    const second = t >= B.back - XF; // (the second opening: the board with its card again, the mission once it is pressed)
    const press = second ? B.reopen : B.openNorth;
    const op = second ? prog(t, B.back - XF * 0.5, XF) * (1 - prog(t, B.pan, M)) : prog(t, B.phone1, XF) * (1 - prog(t, B.web, XF));
    if (op <= 0.001 && !(t >= B.pan && t < B.hist)) return null; // (kept, unseen, while the ticket's tree is on: what it raises stands level with its Yes as the picture measures it)
    const ans = B.yes.filter(at => t >= at).length, typed = clamp((t - B.typeFrom) / TYPE_S);
    return {op, x: PHONE_AT.x - PAN * prog(t, B.pan, M), board: boardOf(press)(t), open: opened(press)(t), expand: expandOf(press)(t),
      card: {...cardOf('north-card', 'Audit', NORTH.title, press, 140, t), pressed: during(t, press)},
      timer: clock(140 + since(t, B.posts[0])), steps: ans, answering: B.yes.findIndex(at => during(t, at, TAP)),
      shot: t >= B.shot ? 'done' : 'ask', door: t < B.noDoor ? null : t < B.addFilm ? 'ask' : t < B.filmDone ? 'rec' : 'done', rec: Math.min(4, 1 + Math.floor(since(t, B.addFilm))),
      hazard: t >= B.hazardYes, typed: t < B.typeFrom ? '' : NORTH.issue.slice(0, Math.round(NORTH.issue.length * typed)),
      scroll: scrollAt(NORTH_SCROLL, t),
      geo: {pop: popped(t, B.geo), ok: prog(t, B.geoOk, 0.3)}, stamps: [{id: 'shot', pop: popped(t, B.stamp1)}, {id: 'door', pop: popped(t, B.stamp2)}]};
  }
  // ---- 15 to 17 · the ticket's tree: the ticket at the mission's right, the camera's pan, its sections, its responder ----
  function chainAt(t) {
    const op = prog(t, B.alert - 0.05, 0.2) * (1 - prog(t, B.alertIn, XF) + prog(t, B.fold, XF)) * (1 - prog(t, B.hist, XF));
    if (t < B.alert || op <= 0.001) return null;
    const claimed = t >= B.claimT, closed = t >= B.closeT, waited = Math.min(t, B.claimT), stop = Math.min(t, B.closeT);
    const sect = prog(t, B.sections, M), claim = prog(t, B.claimT, M), close = prog(t, B.closeT, M);
    return {op, pan: PAN * prog(t, B.pan, M),
      ticket: {pop: popped(t, B.alert), pill: clock(since(waited, B.alert)), exec: claimed ? clock(since(stop, B.claimT)) : null, who: claimed ? ALERT.responder : null, tone: closed ? 'gray' : 'green', pressed: during(t, B.openAlert)},
      manager: {op: prog(t, B.alert, XF) * (1 - prog(t, B.pan, M * 0.8)), n: 1}, arrow: after(t, B.alert) * (1 - prog(t, B.pan, M * 0.6)),
      sect, glide: {claim, close, moving: (claim > 0 && claim < 1) || (close > 0 && close < 1)},
      sections: {op: prog(t, B.sections, XF) * (1 - prog(t, B.hist, XF)), list: [['Open', claimed ? 0 : 1], ['Claimed', claimed && !closed ? 1 : 0], ['Closed', closed ? 1 : 0]].map(([status, n], i) => ({status, n, x: SECT.colX(i)}))},
      face: rideAt(t, {in: B.riderIn, go: B.riderGo, settle: B.settleT, out: B.outT, rest: B.restT})};
  }
  // ---- 23 to 28 · the South Building Audit's tree ----
  const camOf = t => ({x: TREE.shiftX * prog(t, B.camDown, M), down: prog(t, B.camDown, M), down2: prog(t, B.camDown2, M)});
  function southAt(t) {
    const op = prog(t, B.south + XF, XF) * (1 - prog(t, B.artOut, TR));
    if (op <= 0.001) return null;
    const fixClosed = t >= B.fixDone, fixPill = Math.min(t, B.fixDone);
    return {op, phone: 1 - prog(t, B.camDown, M * 0.8), board: boardOf(B.openSouth)(t), open: opened(B.openSouth)(t), expand: expandOf(B.openSouth)(t),
      card: cardOf('south-card', 'Audit', SOUTH_COPY.title, B.openSouth, 210, t), failed: t >= B.fail ? ['hinges'] : [], run: since(t, B.south), pressed: during(t, B.fail),
      scroll: {from: 'top', to: 'cp-hinges', p: prog(t, B.southScroll, M)}, cam: camOf(t),
      lessons: SOUTH_TEAM.flatMap((who, i) => (t >= B.raise[i] ? [{id: `lesson-${who.key}`, who, pop: popped(t, B.raise[i]), pill: clock(since(t, B.raise[i])), arrow: prog(t, B.raise[i] + 0.12, 0.5)}] : [])),
      boxed: t >= B.raise[1] + POPS && t < B.camDown + 0.3,
      warn: t >= B.warn ? {pop: popped(t, B.warn), pill: clock(since(t, B.warn)), arrow: prog(t, B.warn + 0.12, 0.5)} : null,
      fix: t >= B.fixIn ? {pop: popped(t, B.fixIn), pill: clock(since(fixPill, B.fixIn)), closed: fixClosed, exec: fixClosed ? clock(Math.max(0, since(B.fixDone, B.fixIn)) + 1140) : null, team: prog(t, B.fixIn, XF), arrow: prog(t, B.fixIn + 0.12, 0.5)} : null,
      follow: t >= B.follow ? {pop: popped(t, B.follow), pill: clock(since(t, B.follow)), arrow: prog(t, B.follow - 0.2, 0.45), date: t >= B.resched ? FOLLOW.dates[1] : FOLLOW.dates[0], bump: t >= B.resched ? 1 + 0.08 * Math.sin(Math.PI * clamp((t - B.resched) / 0.45)) : 1} : null};
  }

  // ---- what the picture shows at `t` ----
  function stateAt(t) {
    // 3 · Increased Efficiency's board (the plan's `ie`): from the first audit posted alone until the phone comes
    const ie = t >= B.posts[0] - 0.01 && t < B.ieOut + XF + 0.05;
    const north = northAt(t);
    // 9 to 11 · the Usage Report: Gallery View, its pictures, its Group by and its menu, its dates, how far down it is
    const webOp = prog(t, B.web, XF) * (1 - prog(t, B.mob, XF));
    const web = webOp <= 0.001 ? null : {op: webOp, groupBy: 'Checkpoint', menu: prog(t, B.groupOpen, 0.25, OUT) * (1 - prog(t, B.groupPick + 0.05, 0.2)),
      gallery: t >= B.gallery, rows: prog(t, B.rows, M), range: RANGES[t >= B.range + 0.1 ? 1 : 0], rangeSwap: clamp(1 - Math.abs(t - B.range - 0.1) / 0.2), scroll: prog(t, B.evolve, EVOLVE)};
    // 12 · Ben R's phone with Business Proofs over his board (the proofs slide in, the cursor's swipes scroll them); it goes as the audit's card is pressed again
    const proofsOp = prog(t, B.mob, XF) * (1 - prog(t, B.back, XF));
    const sw = (at, d) => prog(t, at, d, x => x);
    const proofs = proofsOp <= 0.001 ? null : {op: proofsOp, in: prog(t, B.proofsIn, M) * (1 - prog(t, B.back, XF)), scroll: Math.min(1, 0.45 * sw(B.swipe1, 1.1) + 0.55 * sw(B.swipe2, 1.0))};
    // 16 · Dan K's phone: the ticket opened in it, its video played (real seconds)
    const tpOp = prog(t, B.alertIn, XF) * (1 - prog(t, B.fold, XF));
    const tpanel = tpOp <= 0.001 ? null : {op: tpOp, watch: t >= B.playEv + 0.2 ? clamp(since(t, B.playEv + 0.2), 0.05, 6) : 0, timer: clock(since(t, B.alert))};
    // 18 · the Unit Ticket Board's History: North Building opened, its rows unfolding
    const histOp = prog(t, B.hist, XF) * (1 - prog(t, B.tab2, XF));
    const history = histOp <= 0.001 ? null : {op: histOp, opened: t >= B.unitOpen, fold: {open: prog(t, B.unitOpen, M), rows: clamp((t - B.unitOpen) / ROWS_IN)}, scroll: stairs.scrollAt(t)};
    // 19 · the team's tablet, its menu, the Knowledge Base over its board (the fire extinguisher's item, its video)
    const tabOp = prog(t, B.tab2, XF) * (1 - prog(t, B.east, XF));
    const tablet = tabOp <= 0.001 ? null : {op: tabOp, elapsed: Math.floor(since(t, B.posts[0])), menu: t >= B.menu && t < B.kbItem + 0.1, menuPop: prog(t, B.menu, 0.25) * (1 - prog(t, B.kbItem + 0.1, 0.2)),
      kb: t >= B.kbItem ? {reveal: prog(t, B.kbItem, M), since: since(t, B.kbItem), viewer: prog(t, B.kbOpen, M), video: clamp(since(t, B.kbPlay), 0, KB_CLIP), menuPop: 0} : null};
    // 20 to 22 · the East Building Audit: its card, opened, ES, the Spanish copy over it, EN; its page up to step 4; the training's play, the video expanding under the tile and playing
    const eastOp = prog(t, B.east + XF * 0.6, XF) * (1 - prog(t, B.south, XF)), ran = clamp(since(t, B.vidPlay), 0, LIFT_S);
    const east = eastOp <= 0.001 ? null : {op: eastOp, card: cardOf('east-card', 'Audit', EAST_COPY.title, B.openEast, 320, t), board: boardOf(B.openEast)(t), open: opened(B.openEast)(t), expand: expandOf(B.openEast)(t),
      timer: clock(320 + since(t, B.east)), scroll: {from: 'top', to: 'cp-4', p: prog(t, B.workScroll, M)}, pressed: during(t, B.train), translating: during(t, B.es, TAP) || during(t, B.en, TAP),
      es: prog(t, B.es + 0.05, 0.35) * (1 - prog(t, B.en + 0.05, 0.35)),
      video: {open: prog(t, B.vidOpen, M), clip: ran, playing: t >= B.vidPlay && ran < LIFT_S, share: ran / LIFT_S, left: `0:0${Math.max(0, Math.ceil(LIFT_S - ran))}`, sub: ran >= 5.4 ? 2 : ran >= 2.8 ? 1 : 0}};
    // the tags over the follow-up audit's date: "Scheduled", then the grace period (Automated Coaching's tags, placed by the picture)
    const tagOf = (from, to) => ({pop: popped(t, from), op: 1 - prog(t, to, 0.3)});
    const tags = [
      ...(t >= B.scheduled && t < B.resched + 0.3 ? [{id: 'scheduled', target: P.followDate, text: `Scheduled · ${FOLLOW.dates[0]}`, ...tagOf(B.scheduled, B.resched)}] : []),
      ...(t >= B.graceOn && t < grace.until + 0.3 ? [{id: 'grace', big: true, target: P.followDate, text: ['Grace period', `${FOLLOW.grace} days`], ...tagOf(B.graceOn, grace.until)}] : []),
    ];
    return {ie, north, web, proofs, chain: chainAt(t), tpanel, history, tablet, east, south: southAt(t), tags};
  }

  // ---- 3 · INCREASED EFFICIENCY'S BOARD (the top of this file, `IE`): the API its pieces read (components/remotion/EfficiencyRedo.jsx `Tablet`, `Card`), this film's missions ----
  // where each mission is, from when: {t, kind ('post': alone, coming in; 'land': onto the tablet; 'jump': there at once), place ({float: i} alone, or {col, slot})}
  const tracks = {};
  POSTED.forEach((m, i) => { tracks[m.id] = [{t: B.posts[i], kind: 'post', place: {float: i}}, {t: B.toBoard + 0.1, kind: 'land', place: {col: 'open', slot: i}}]; });
  tracks.walk = [{t: B.toBoard, kind: 'jump', place: {col: 'claimed', slot: 0}}];
  DONE.forEach((m, i) => { tracks[m.id] = [{t: B.toBoard, kind: 'jump', place: {col: 'closed', slot: i}}]; });
  const ieTabOp = t => prog(t, B.toBoard, TR * 0.6) * (1 - prog(t, B.ieOut, XF));
  const ieCamAt = t => keyed([{t: 0, v: CAMS.whole}, {t: B.dueCam, v: OPEN_CAM, dur: TR}], t);
  // (`mobTab`: the mobile film's tablet, as wide as its stage; the camera never moves there)
  const ieFrame = (t, mobTab = null) => ({tab: {...(mobTab ?? FULL), op: ieTabOp(t)}, cam: mobTab ? CAMS.whole : ieCamAt(t), fcam: FLOAT_CAM, mobile: !!mobTab});
  function rectOf(place, ctx) {
    if (place.float != null) { const p = view(ctx.fcam, {x: FLOAT.x, y: FLOAT.y + place.float * FLOAT.pitch}); return {x: p.x, y: p.y, s: FS * ctx.fcam.z}; }
    return {...slotRect(ctx.tab, ctx.cam, place.col, place.slot), col: place.col};
  }
  function ieCardAt(id, t, ctx) {
    const tr = tracks[id];
    if (!tr || t < tr[0].t) return null;
    let i = 0;
    while (i + 1 < tr.length && tr[i + 1].t <= t) i++;
    const k = tr[i], to = rectOf(k.place, ctx), board = k.place.col != null, op = board ? ctx.tab.op : 1;
    if (k.kind === 'post') { const p = clamp((t - k.t) / IE.post.fade); return {...to, op: clamp(p / 0.6), pop: mix(0.86, 1, POP(p)), up: true, board: false, moving: false}; }
    const dur = k.kind === 'land' ? TR : 0, p = dur > 0 ? clamp((t - k.t) / dur) : 1;
    if (p >= 1 || i === 0) return {...to, op, pop: 1, up: !board, board, moving: false};
    const from = rectOf(tr[i - 1].place, ctx), e = EASE(p);
    return {...to, x: mix(from.x, to.x, e), y: mix(from.y, to.y, e), s: mix(from.s, to.s, e), op: 1, pop: 1, up: true, board, moving: true, landing: 1 - e, air: Math.min(1, 1, (1 - p) / 0.25)};
  }
  const PILL = {green: '#007a33', gray: '#686f76'};
  function ieChipAt(id, t) {
    const posted = AUDIT_IDS.indexOf(id), m = posted >= 0 ? POSTED[posted] : id === 'walk' ? WALK : DONE.find(x => x.id === id), ran = Math.max(0, told.since(t, B.posts[0]));
    let pillS = 0, closed = false, claimed = false, exec = 0, who = null, time = '08:00 AM';
    if (posted >= 0) pillS = Math.max(0, told.since(t, B.posts[posted]));
    else if (id === 'walk') { pillS = WALK.age + ran; claimed = true; exec = WALK.exec + ran; who = WALK.performer; time = '07:30 AM'; }
    else { pillS = m.age; closed = claimed = true; exec = m.exec; who = m.performer; time = '06:45 AM'; }
    return {kind: m.type, title: m.title, points: m.points, ptsO: 1, ptsS: 1, date: '09-23-26', time, closed, whoId: null,
      showExec: claimed, execTime: clock(Math.floor(exec)), execS: 1, execB: 0, execW: 0, execO: 0,
      pillTime: clock(Math.floor(pillS)), pill: PILL[closed ? 'gray' : 'green'], pillPop: posted >= 0 ? pulse(t, B.due[posted], 1.35) : 1,
      who, whoOn: who ? 1 : 0, whoS: 1, whoB: 0, whoW: 0, whoO: 0};
  }
  const ie = {cardAt: ieCardAt, chipAt: ieChipAt, frameCtx: ieFrame, names: {board: {team: BOARD_TITLE}}, ids: IE_IDS,
    countsAt: () => ({open: 4, claimed: 1, closed: 2}), dimAt: () => 0};
  return {
    words, layout, fps: CUT_FPS, B, captions: st.captions, scenes: [], marks: st.marks, hand, title: st.title, ui: st.ui, seconds: told.realAt(B.total), frames: Math.ceil(told.realAt(B.total) * CUT_FPS),
    ...told, cursorAt, stateAt, look: null, ie, boardMarksAt: stairs.marksAt,
  };
}

// The cut made from these words (the same object for the same words: a few are kept)
export const makeAuditingWebCut = cutMaker(build);
