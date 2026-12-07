// AUDITING EFFECTIVELY, a website video (the board `website-auditing`, a film only: no slides), told exactly as Training Innovation and Workflow Automation are
// (lib/remotion/microTrainingCut.mjs, lib/remotion/workflowCut.mjs, the models: the same helpers, the same look): the user, 2026-11-30, with the narration of November 25, section
// "Auditing Effectively". Redone on 2026-12-04 to the rules of the three other website videos and the CEO's reviews, with a motion look of its own (further down): LOOKED AT AS
// STILLS in the narrator's telling, the vertical film and the motion look (exports/mt-frames/shots.mjs); NOT played in motion, listened to or rendered. Its art is
// components/remotion/AuditingWebCut.jsx; the motion look's drawn scenes are components/remotion/AuditingWebMotion.jsx.
//
// THE SCRIPT IS THE USER'S, WORD FOR WORD (`NARRATION`: what the narrator says; its first line is the title, its last the closing title). The lines marked STEP are mine, each
// BETWEEN two of the script's, where the picture shows a step the script does not talk about (the user's rule: "do not change the main script, just add the in between steps").
// A "[pause]" in a line is a break in the voice, not a word: nothing of the script is changed by it. The labels and the short sentences on the screen of the film told WITHOUT the
// narrator are mine (`SAYS`).
// A SCENE AN OLD FILM HAS IS SHOWN THAT FILM'S WAY, WITH ITS OWN PIECES (the user, 2026-11-30, of Workflow Automation: "fix highlighting here, by doing what we did in increased
// effeciency exactly!!!!! why you don't follow our old videos"). Scene by scene, and whose way it is:
//   1 title        · "Important Audits should never be forgotten or ignored": there from the first frame, underlined with the voice (the Training films' title)
//   2 onTime       · a title in the middle (line 2 introduces the film: `INTRO_TITLES`); in the motion look a drawn scene instead, the audits done on time
//   3 assigns      · INCREASED EFFICIENCY'S BOARD (Workflow Automation's scene 5, its `ie` API copied here): the four audits of Dynamic Auditing (North, South, East, West Building
//                    Audit) ALONE and big, posted one after the other ("automatically"); "exactly": the tablet comes in round them and they land in its Open column; "when due": the
//                    camera goes closer on Open and their timers pop one after the other. Nothing is outlined on the board
//   4 openAudit    · STEP (the one step line that opens an audit: the three that said it again are cut, `STEP_LINES`): Ben R's phone big at the left, the words at its right; the North Building Audit on his board, its type outlined at "audit", pressed at "mission": the phone
//                    fades, the card grows into the mission (Training Innovation's `Swap`)
//   5 guided       · Dynamic Auditing's audit (its questions, its MissionPanel): three Yes one after the other, the page going up with each
//   6 media        · Improved Quality's proofs: "Photos": the photo checkpoint's Add photo, the picture taken; "videos": the video checkpoint's Add video. A VIDEO PROOF IS A PICTURE,
//                    never a playing clip (the user's comments of 2026-12-04: "zoom in and stop video in last frame with a blue play button", "do not play it, just show a red
//                    record button, then it becomes a play button as a video"): while it records, its picture is pushed in slowly under a red record button; attached, the
//                    picture is held and the button is the blue play button (`Shot` in the component). The page goes up WITH what is added, the hand after (`NORTH_SCROLL`:
//                    a click is never under the mission's window)
//   7 geofenced    · NO OLD FILM HAS IT: the page goes back to the top; a geofence badge in the mission's own style pops on its header, "Locating…", then green, "On site"
//                    (the motion look draws a MAP at the mission's right for 7 and 8: the building's fence, Ben R walking into it, his proofs pinned on the right building)
//   8 located      · the page goes down to the proofs: a location stamp pops on the photo, then on the video, each outlined
//   9 cloud        · Live Oversight's Usage Report edge to edge over the band, GROUPED BY MISSION with the film's own rows under it (`REPORT`; the component's `ReportRuns`: the
//                    mission, each time it was performed, the first one opened on the product's STATEMENTS table, drawn from the user's picture of it, and its proofs):
//                    "stored": the cursor ticks Gallery View, every proof opens under its run; "checkpoints": ONE outline round the whole first run, its row, its statements
//                    and its pictures (the user: "outline the whole thing vertically")
//   10 retrieved   · the report's Group by is pressed and its menu opens: Mission, Person, Unit, Team (the product's; a checkpoint is NOT a group: the user's comment). NOTHING
//                    IS OUTLINED: the cursor HOVERS, "performer" on Person, "mission" on Mission, then it leaves the menu, which closes, and at "checkpoint" it is on a
//                    statement of the table (each lit as a hovered thing is: the state's `lit`)
//   11 period      · "select": the dates are pressed and THE PRODUCT'S CALENDAR opens under them (`CALENDAR`, the component's `Calendar`, measured on the user's picture); "time
//                    period": a first day, a last day, Apply; the dates and every row become that week's; "review": the gallery goes down through its photos (Live Oversight's
//                    evolution). Nothing is outlined: what is pressed is seen
//   12 mobile      · Improved Quality's Business Proofs, in Ben R's phone: the proofs come in, the cursor swipes through them from the screen's middle
//   13 reopen      · STEP, CUT (`STEP_LINES.reopen`: it said again what 4 had said)
//   14 issue       · THE AUDIT IS ALREADY OPEN as the sentence starts, its type outlined on its header (the CEO, 2026-12-03: "start where the point is"); "identified": the hazard's Yes (the trigger, at the right, in the ticket's color); "recorded": its video proof, a red record button then the blue play button, never played; "reported": both outlined. The two proofs
//                    attached before are only their blue file lines here (`bare`; the user: "do not show this image, just the blue title is enough")
//   15 ticket      · Requesting Maintenance's ticket raised (Workflow's `Manager`, Exception Management's section): the mission stays open, the alert ticket pops at its right LEVEL
//                    WITH THE YES, a straight purple arrow out of it, under the manager's section ("Maintenance", its Open tab counting); "manager, or a vendor": outlined
//   16 review      · Dynamic Auditing's tree: the camera pans right to left (the mission off, fading), the ticket at the left; its alert line outlined, pressed: it opens in Dan K's
//                    phone (Requesting Maintenance's `TicketPanel`); "recorded": its video played (in the motion look its key words are typed down right, under the tree, and go
//                    up to the middle once the pan has cleared the room at its right: `riseAt`, `besideAt`)
//   17 tracked     · Dynamic Auditing's claim and close: the ticket board's three sections (their tabs), the card under Open, its timer outlined ("response times"); Dan K's avatar takes
//                    it to Claimed, then to Closed (`boardLayout`, `rideAt`, `Rider`); "measured": its execution time, outlined
//   18 records     · the Unit Ticket Board's History edge to edge (the Overview's board, every dashboard's way: `stairsOf`): every location collapsed, the cursor opens North Building;
//                    "service history": its Closed By column outlined whole; "response": the Open column; "levels": the Duration column
//   19 knowledge   · the team's tablet (Workflow's `Tablet`, its `KB_ITEM`): Menu, Knowledge Base, the fire extinguisher's item opened, its video playing, outlined
//   20 eastOpen    · STEP, CUT (`STEP_LINES.eastOpen`)
//   21 translate   · Workflow's scene 17. THE EAST BUILDING AUDIT IS ALREADY OPEN as the sentence starts, its type outlined (Learning Efficiency's work mission): ES at the top,
//                    the whole audit in Spanish, its instructions outlined
//   22 embedded    · Workflow's scene 18: EN; "imbedded": its training's tile outlined (the whole audit is on one page: NOTHING SCROLLS, `EAST_FIT`); "refresh": its play pressed,
//                    the video expands under it and plays while the three steps done FOLD AWAY (Training Innovation's checklist: the page keeps its size)
//   23 southOpen   · STEP, CUT (`STEP_LINES.southOpen`)
//   24 failures    · THE SOUTH BUILDING AUDIT IS ALREADY OPEN, its type outlined (Reactive Training's audit, Training Innovation's scene 10); the CEO's order: "failures": the fire
//                    exits' Fail pressed, THEN its photograph (the blocked exit) unfolds and is outlined, THEN what it raises
//   25 trainings   · ONE CARD, MANY PEOPLE (the CEO, 2026-12-03): "corresponding": ONE lesson pops at the right LEVEL WITH THE FAIL, a straight arrow out of it; "everyone":
//                    the three responsible come out under it one by one (Carla M, Leo T, Anna F: `SOUTH_TEAM`); the card and its faces outlined as one
//   26 warnings    · Dynamic Auditing's tree: the camera goes DOWN the same tree just as the warning pops ("written"): a written warning, the same three faces under it;
//                    "corrective missions to a team": a mission under the Operations Team's section (its name and its Open tab), each with its arrow from the Fail's line
//   27 followUp    · "performed": the corrective mission closed (gray, Dan K, its timers stopped); "follow-up": the camera goes down again, an arrow down to the follow-up audit
//                    (Dynamic Auditing's North Building Audit-2: here South Building Audit-2); "scheduled": its date outlined, and NOTHING written over it (the CEO: no words
//                    over what the picture already says). The motion look draws a CALENDAR at the tree's right for 27 and 28
//   28 grace       · "re-scheduled": its date moves on three days (it pops); "grace period": a tag over it, "Grace period 3 days" (Automated Coaching's tags)
//   29 conclusion  · the closing title, typed in the middle, never fading
// Pure: no React, no Remotion.
import {ANCHOR, CURSOR, CUT_FPS, CUT_H, CUT_W, EASE, FIT, M, OUT, POP, SAID, TIGHT, clamp, clock, cursorPlan, cutMaker, keyed, mix, prog, story, voiceOf} from './cutCore.mjs';
import {BOARD as TB, CAMS, CARD as TCARD, FULL, boardPoint, slotRect, view} from './efficiencyCut.mjs';   // (Increased Efficiency's tablet, its board's places, its camera: scene 3)
import {CARD_S as FS, FLOAT, PULSE} from './efficiencyRedo.mjs';
import {cutVoiceMeasured, cutVoiceSeconds} from './cutVoice.mjs';
import {voiceClock} from './efficiencyVoice.mjs';
import {CARD, DEVICE, POPS, SIT, TR, XF, boardLayout, fastClock, on, popped, rideAt, tellers, tg} from './sectionCore.mjs';
import {WORDS_AT} from './coachingCut.mjs';
import {AUDIT_AT, PHONE_AT} from './microTrainingCut.mjs';
import {WORDS_AT as TEST_WORDS} from './testingCut.mjs';
import {scrollAt} from './auditingCut.mjs';
import {stairsOf} from './boardCore.mjs';
import {WHOLE as FULL_VIEW, WINDOW, WINDOW_LOW, about} from './motionCore.mjs';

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
// THREE OF MY STEP LINES SAID AGAIN WHAT `openAudit` HAD SAID ("an audit can be sent to a phone, as a mission"), each to open one more audit (the CEO, 2026-12-03, of Training
// Innovation: "say a thing once", and "start where the point is": when a sentence is about what is IN a mission, the mission is ALREADY OPEN as the sentence starts, its type
// outlined on its header). They are out of every telling: the audit is open when the script's next line starts. `true` gives a line and its scene back (the card on his board,
// its type outlined, pressed), its voice kept
export const STEP_LINES = {reopen: false, eastOpen: false, southOpen: false};

// ---- THE MOTION LOOK (the user, 2026-12-04: "work on Auditing Effectively now on same style, following same rules, do motion design graphics, and also follow ceo's notes";
// lib/remotion/motionCore.mjs; Training Innovation's Variation 7 is the model, Workflow Automation's the nearest). The layout 'narrator-motion' is the narrator's film, the same
// words and voice, told the reference's way wherever it is not the product at work (`motionLook`, at the end of `build`): flat backdrops that flip, a camera on the whole
// stage, the two web pages as windows, each sentence a few key words, no wait between two lines (`TIGHT`). Its own drawn scenes are components/remotion/AuditingWebMotion.jsx:
// round the opening title, THE AUDITS THAT TIME LEAVES BEHIND (no words); line 2, which every other telling types as a title in the middle, is THE AUDITS DONE ON TIME
// (audits round a blue disc, each checked on its day, the standards' stars; the camera goes into the disc, whose blue is the next backdrop); the geofence, which no old film
// has, is A MAP at the opened mission's right (the building's fence, Ben R walking into it, his proofs pinned to the right building, the wrong one refused); the follow-up
// audit and its grace period are A CALENDAR at the tree's right ----
export const MOTION_LAYOUT = 'narrator-motion';
// the disc in the middle of the scene that opens it: the camera goes into it, its blue is the next backdrop
export const HUB = {x: 800, y: 372, r: 104};
// each sentence's words on the screen in the motion look: EXCERPTS OF THE NARRATOR'S OWN LINE, in his words and their order (the CEO, 2026-12-02: "take one of the sentences
// being said, don't use different words"), the part that matters between two `*` (bold; retyped as key words are, '<id>:key', the stars typed with them). Under the art or a
// page, one line of at most 46 letters; beside the phone or a mission, lines of about 20. A line with two parts shows the second as he gets to it (`steps` in `motionLook`)
const MOTION_WORDS = {
  onTime: ['Auditing Should Be Performed *On Time*'],
  assigns: ['Taskmaverick *Automatically Assigns* Audits'],
  openAudit: ['An Audit Can Be', '*Sent To A Phone*', 'As A Mission'],
  guided: ['Each Audit Can Be', '*Guided Step-By-Step*'],
  media: ['*Photos And Videos*', 'Can Be Collected'],
  geofenced: ['Each Audit Can Be', '*Geofenced*'],
  located: ['Geofencing Prevents', '*The Evidence*'],
  cloud: ['The Collected Evidence Is *Stored In The Cloud*'],
  retrieved: ['Evidence Can Be *Easily Retrieved*'],
  period: ['Auditors Can *Select A Time Period*'],
  mobile: ['Evidence Can Also', 'Be Accessed', '*While People Work*'],
  issue: ['When *Issues*', '*Are Identified*'],
  ticket: ['An *Alert Ticket*', '*Is Triggered*'],
  review: ['The Ticket Recipient', 'Can *Review The*', '*Recorded Issue*'],
  tracked: ['*Response Times* And Resolution Durations'],
  records: ['*Records* Are Maintained'],
  knowledge: ['Access To Information Is *Readily Available*'],
  translate: ['Any Information Can', 'Be *Instantly*', '*Translated*'],
  embedded: ['Trainings Can Also', 'Be *Imbedded Into*', '*Audits*'],
  failures: ['When Auditors', '*Uncover Failures*'],
  trainings: ['A *Corresponding*', '*Training*'],
  warnings: ['A Failed Audit Can', 'Also Send *Written*', '*Warnings*'],
  followUp: ['Once The Corrective', 'Mission *Is Performed*'],
  grace: ['Automatically', '*Re-Scheduled*'],
};
// the words that matter in its titles (typed in the middle; the closing one under the logo)
const MOTION_EM = {title: ['Important', 'Audits', 'Never', 'Forgotten', 'Ignored'], conclusion: ['Precise', 'Innovative', 'Effective']};

// ---- the story's missions ----
// 3 · the four audits (Dynamic Auditing's: components/sections/AuditingStage.jsx `AUDITS`), posted in this order, the first on top; the board's others (one claimed, two closed)
export const BOARD_TITLE = 'Facilities Audits';
export const AUDIT_IDS = ['north', 'south', 'east', 'west'];
const POSTED = AUDIT_IDS.map(id => ({id, title: `${id[0].toUpperCase()}${id.slice(1)} Building Audit`, type: 'Audit', points: 25}));
const WALK = {id: 'walk', title: 'Weekly Safety Walk', type: 'Checklist', points: 15, performer: 'Carla M', age: 1310, exec: 520};
const DONE = [{id: 'parking', title: 'Parking Lot Audit', type: 'Audit', points: 25, performer: 'Leo T', age: 2650, exec: 1400}, {id: 'dock', title: 'Loading Dock Audit', type: 'Audit', points: 25, performer: 'Dan K', age: 3100, exec: 1810}];
export const IE_IDS = [...AUDIT_IDS, 'walk', 'parking', 'dock'];
// 4 to 8, 13 to 15 · THE NORTH BUILDING AUDIT, Ben R's (Dynamic Auditing's audit: its questions, the product's MissionPanel; components/remotion/AuditingWebCut.jsx `NorthAudit`):
// three Yes (exits, lighting, extinguishers), a PHOTO of the extinguisher and a VIDEO of its gauge and tag (Improved Quality's proofs: scene 6's "photos and videos"), then the
// hazards' Yes (the trigger, at the right, in the ticket's color), which asks for a recording: the issue is RECORDED there (scene 14: "they can be recorded and reported"; the
// next line says "upon submitting a recording": it was a sentence typed in), and that recording is what the ticket's recipient plays.
// THE HAZARD IS ONE ANY BUSINESS CAN HAVE, AND IT IS UNMISTAKABLE (the user, 2026-12-05: "generate new images for the missions evidences like are they any safety hazards to
// be more specific, and general to all industries ... using chatgpt in chrome"; it was Dynamic Auditing's kitchen fridge with a damaged hinge): a damaged wall outlet in an
// office corridor, its cover cracked and hanging, bare copper wires, a burn on the wall. Three photographs made with ChatGPT in the user's Chrome, nothing drawn on them
// (public/storyboard-art/ae-hazard-wide.jpg, -medium.jpg, -close.jpg): the proof's picture is the middle one (ae-hazard.jpg), and the recording the recipient plays is
// the three pushed in and cross-faded, 6.2 s (ae-hazard.mp4, made by scripts/make-hazard-clip.mjs). The ticket's evidence is titled "Exposed wiring".
// Its media are real photographs: the extinguisher on its wall, the hand on its tag (the last part of the fire drill's clip, from `film.from` s)
export const NORTH = {
  title: 'North Building Audit', location: 'North Building / Safety', who: 'Ben R', date: '09-23-26 08:00 AM',
  questions: ['Are all fire exits clear?', 'Is the emergency lighting working?', 'Are the fire extinguishers in place?'],
  shot: {q: 'Take a photo of the fire extinguisher.', src: '/storyboard-art/mt-extinguisher-wall.jpg', file: 'Photo 9/23/2026 at 8:06:40 AM.jpg'},
  film: {q: 'Film the extinguisher\'s gauge and its tag.', src: '/storyboard-art/mt-fire-drill.mp4', poster: '/storyboard-art/mt-extinguisher-check.jpg', from: 5.5, file: 'Video 9/23/2026 at 8:07:52 AM.mp4'},
  hazard: 'Are there any safety hazards?',
  issue: {src: '/storyboard-art/ae-hazard.mp4', poster: '/storyboard-art/ae-hazard.jpg', file: 'Video 9/23/2026 at 8:09:04 AM.mp4', words: 'Safety hazard recorded'},
  brief: 'Walk the building and check every point below. Photograph or film what you find.',
  place: 'North Building', stamps: {shot: '08:06 AM', film: '08:07 AM'},
};
const REC_S = 1.5;  // a video is recorded this long, then attached
// WHERE THE FILM SHOWS THAT A TIME IS CAPTURED, THE TIMERS RUN FAST (the user, 2026-12-05, of "Response times and resolution durations are constantly tracked and measured":
// "here speed up the timer to show better resolution times ... always speed up the timers when we show that the time is captured"): the ticket's timer and its execution
// time count this many times faster from the moment its response time is outlined to its close, so the response time reads in minutes and the resolution's duration too
// (it was "00:00:02"). Everywhere else in the film the timers are real seconds
const TRACK_RATE = 240;
const SHOT_PLAY = 0.45; // attached: the viewfinder goes and its record disc glides up to the middle and becomes the blue play button, this long
// 15 to 17 · THE ALERT TICKET it raises (Requesting Maintenance's `TicketPanel`, its words): the board it goes to (the manager's section), its responder (Dan K)
export const ALERT = {ticket: 'Maintenance Alert', ticketBoard: 'Maintenance', people: ['Ben R'], problem: NORTH.issue.words, area: 'North Building', evidence: 'Exposed wiring', poster: NORTH.issue.poster, clip: NORTH.issue.src, responder: 'Dan K'};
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
// 9 to 11 · THE REPORT AS THE PRODUCT SHOWS IT (the user, 2026-12-04, three comments on the film with three pictures of the product). It is GROUPED BY MISSION: "checkpoint is
// not part of group by, so please fix it to show mission, person, unit, team". Its rows: the mission, then each time it was performed (who, when); the first one is OPEN (the
// product's orange row) on its STATEMENTS, the product's table of a mission's checkpoints and their responses (the user's picture: "I attached an image of the statement
// (checkpoint ...)"), and Gallery View opens its pictures under them. The mission, its people and its pictures are Live Oversight's (lib/liveOversightData.mjs), drawn by
// components/remotion/AuditingWebCut.jsx `ReportRuns`
export const REPORT = {groups: ['Mission', 'Person', 'Unit', 'Team'], groupBy: 'Mission', mission: 'Storage Room Check', type: 'Checklist',
  columns: ['Statement', 'Divider', 'Response', 'Question Type', 'Responded At', 'Ticket Title', 'Ticket Status']};
// THE DATES' CALENDAR (the user's two pictures of the product's: "show the date open up, I attached the date ui"): the month the two weeks are in. September 2026 begins on a
// Tuesday (`lead`: the empty days before the 1st, the week beginning on Monday); the week it opens on, the one the cursor picks: its first day, its last day, Apply
export const CALENDAR = {month: 'SEPTEMBER 2026', lead: 1, days: 30, was: [22, 28], pick: [15, 21]};
// 20 to 22 · THE EAST BUILDING AUDIT (Learning Efficiency's work mission with its words, as Training Innovation's and Workflow Automation's checklists have it: its training in place,
// translated in place). An audit any business has: the storage room; step 4, the critical one, the heavy boxes, with the Safe Lifting training (Training Innovation's video)
export const EAST_COPY = {
  title: 'East Building Audit', location: 'East Building / Storage', brief: 'Audit the storage room step by step. Every point is checked before the next.',
  steps: ['Are the aisles clear?', 'Are the shelves undamaged?', 'Are heavy items stored low?'], step4: 'Move the heavy boxes to the low shelves.', tile: 'Lifting Safely',
  thumb: '/storyboard-art/mt-safe-lifting-poster.jpg', step5: 'Is the storage room locked?', tileMeta: 'Training · Video, Quiz · 0:45',
  details: 'Audit', kind: 'Audit', yes: 'Yes', no: 'No', // (`details`: its header says its type, not "Mission Details": Training Innovation's rule, the user, 2026-12-01)
  lesson: {quiz: ['Bend your knees, not your back.', 'Twist your body while you carry a load.', 'Keep the load close to your body.'], quizTitle: 'Quiz', submit: 'Submit',
    true: 'True', false: 'False', subs: ['Bend your knees and keep your back straight.', 'Hold the load close to your body.', 'Set it down the same way.']},
  es: {title: 'Auditoría del Edificio Este', location: 'Edificio Este / Almacén', brief: 'Audita el almacén paso a paso. Cada punto se revisa antes del siguiente.',
    steps: ['¿Están despejados los pasillos?', '¿Están en buen estado los estantes?', '¿Están abajo los objetos pesados?'], step4: 'Baja las cajas pesadas a los estantes bajos.',
    tile: 'Levantar con seguridad', step5: '¿Está cerrado el almacén?', tileMeta: 'Capacitación · Video, Prueba · 0:45', details: 'Auditoría', kind: 'Auditoría',
    yes: 'Sí', no: 'No', subs: ['Doble las rodillas y mantenga la espalda recta.', 'Sostenga la carga cerca del cuerpo.', 'Bájela de la misma manera.']},
};
// 23 to 28 · THE SOUTH BUILDING AUDIT (Reactive Training's audit, `AuditPanel` with its own words and picture, `copy`, as Training Innovation's): its fire exits fail, the blocked
// exit photographed; what the Fail raises: a lesson to each one responsible (Reactive Training's two a Fail, a face at the right of each card), a written warning to the two of them,
// a corrective mission to the Operations Team, then the follow-up audit
export const SOUTH_COPY = {title: 'South Building Audit', location: 'South Building / Safety', q1: 'Walkways are clear of obstacles.', q2: 'Fire exits are clear.', q3: 'Fire extinguishers are in place.', photo: '/storyboard-art/mt-exit-blocked.jpg'};
export const SOUTH_TEAM = [{key: 'carla', name: 'Carla M'}, {key: 'leo', name: 'Leo T'}, {key: 'anna', name: 'Anna F'}]; // everyone responsible: they get the lesson, then the written warning
export const LESSON = {kind: 'Media', title: 'Clear Exit Routes', points: 5};
export const WARNING = {kind: 'Media', title: 'Written Warning: Blocked Exit', points: null};
export const FIX = {kind: 'Task', title: 'Clear The Fire Exit', points: 10, team: 'Operations Team', doer: 'Dan K'};
export const FOLLOW = {kind: 'Audit', title: 'South Building Audit-2', points: 25, dates: ['09-30-26', '10-03-26'], time: '09:00 AM', grace: 3};
// the tree in its own space (stage px with the camera at rest): the cards' column at the phone's right (Training Innovation's `AUDIT_AT`). ONE CARD, MANY PEOPLE (the CEO,
// 2026-12-03: "have something small come out and put like four or five avatars here ... under this"): the lesson is ONE card level with the Fail (`c1`: measured by the
// picture), everyone who gets it a face and a name UNDER it, side by side, a small line down to them (`TEAM_AT`, Training Innovation's numbers); then, the camera going down
// the same tree, the written warning the same way (one card, the same people under it), the corrective mission under its team's name and tab, the follow-up audit under it.
// `cam`: how far the camera has gone (px: everything is drawn that far up and to the left), at each step
const TH = CARD.h * AUDIT_AT.card.k;                              // a card of the tree as it is seen
const TEAM_ROOM = Math.round(24 * AUDIT_AT.card.k + 38 * AUDIT_AT.card.k + 22); // over the corrective mission: its team's name, its Open tab, 22 px
export const TEAM_AT = {stem: 36, slot: 104, h: 94};              // under a card: the small line down to its people; a person's place; a face and its name
const SPAN = TH + TEAM_AT.stem + TEAM_AT.h;                       // a card with its people under it
export const TREE = {k: AUDIT_AT.card.k, h: TH, span: SPAN, gap: 44, team: TEAM_ROOM, down: 96, failY: 300, x: AUDIT_AT.card.x, shiftX: AUDIT_AT.card.x - 380,
  rows: c1 => { const warn = c1 + SPAN + 44, fix = warn + SPAN + 40 + TEAM_ROOM, follow = fix + TH + 96; return {lesson: c1, warn, fix, follow}; }};
const PHOTO_IN = 0.45;  // the audit's photo coming in under its Fail, once it is pressed (Training Innovation's)
const SOUTH_FIT = 1.14; // the audit's page is drawn no bigger than this: what fits WITH its photo (Training Innovation's `AUDIT_FIT`), so the page keeps one size as the photo comes in
const turns = (from, to, n, tail = 0.5) => Array.from({length: n}, (_, i) => from + (n > 1 ? (i * Math.max(0.2, to - tail - from)) / (n - 1) : 0)); // (people popping one after the other, the last `tail` before `to`)

// ---- the speeds of this film ----
const SEEN = 0.8;    // a mission's type is outlined this long before the cursor sets off to open it (Training Innovation's)
const GO = CURSOR.go + CURSOR.lead; // from where the cursor sets off to its click
const HOP = 0.45;    // a short move of the cursor inside one small thing: from a line of a menu to the next, from a day of the calendar to another (cutCore `cursorPlan`: a stop's own `go`)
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
const EAST_FIT = 1;  // 20 to 22 · the East Building Audit's page is drawn no bigger than this: NOTHING SCROLLS in it (Training Innovation's checklist): its three steps done fold away as its training opens
const KB_CLIP = 7.1; // 19 · the Knowledge Base's video: the fire drill (Workflow Automation's `KB_ITEM`)
const ROWS_IN = 0.9, OPENED_IN = Math.max(M, ROWS_IN) + 0.1; // 18 · the rows of the building that opens come in, one after the other; it is open and they are in
const EVOLVE = 2.0;  // 11 · the gallery goes down through the week's photos (2.6 until the calendar was opened and its days pressed before it, 2026-12-04)
// 13 to 15 · THE AUDIT OPENED AGAIN: its two proofs are their blue file lines only (the user, 2026-12-04: "do not show this image, just the blue title is enough"), so the
// hazards' question is on the page with them. Where the page stands, in its own px (parts.jsx `MissionPanel`: a place can be a number): as it is opened again, the question
// and its two answers in sight; once Yes has asked for a recording; once it is being recorded. Each is a place the page can be AT THAT MOMENT (never past its end, which
// comes further down each time something is added: a place past the end is not held, and the page jumped when its end moved: measured, exports/mt-frames/north-eval.js)
const NORTH_Y = {again: 120, asked: 195, recorded: 325}; // (the page's end is at 133, then 206, then 330: each place is a little before it)

// ---- what the cursor presses and what is outlined: each layer says its name (`data-rc-layer`, SectionParts.jsx `Layer`) ----
const P = {
  kindOf: (layer, id) => `${tg(layer, id)} .chip-kind`, // a mission's TYPE on its card: outlined before the mission is opened
  openKind: layer => on(layer, '.rc-wm-full .iq2-m > .iq2-m-head > b'), // an OPENED mission's type: its header says it (Training Innovation's)
  northCard: tg('north', 'north-card'), yes: i => tg('north', `yes-${i}`), addPhoto: tg('north', 'add-photo-shot'), addVideo: tg('north', 'add-video-film'), addRec: tg('north', 'add-video-hazard'),
  photo: tg('north', 'photo-proof-shot'), video: tg('north', 'video-proof-film'), recording: tg('north', 'video-proof-hazard'), northWin: on('north', '.iq2-m-window'), geo: tg('north', 'geo'), stamp: id => tg('north', `stamp-${id}`),
  hazard: tg('north', 'cp-hazard'),
  web: key => tg('web', key), webWin: on('web', '.iq-ur-window'),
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
  const voicing = voiceOf(AUDITING_WEB_CUT_ID, layout, NARRATION), st = story(words, {title: TITLE_WORDS, slide: true, ...voicing, tight: layout === MOTION_LAYOUT ? TIGHT : null}), {B} = st;
  const motion = layout === MOTION_LAYOUT; // (the motion look: `motionLook`, at the end)
  const {hand, click, hover, swipe, leave, finish: handDone} = cursorPlan();
  const {say, next, last, acted, read} = tellers(st, SAYS);
  // the board's highlights, every dashboard's way (lib/remotion/boardCore.mjs: a column whole, from its title down to the opened building's last ticket); each sentence's end is
  // said (`acted`) BEFORE its outlines are asked for (Training Innovation's)
  const stairs = stairsOf({shown: () => {}, last: TICKET_IDS.at(-1)});
  // how long a sentence's action can take for it to be played at its own speed and end on the narrator's last word (cutCore `FIT`): his line's seconds; none: `min`
  const paceOf = (c, min) => (c.voice ? Math.max(min, cutVoiceSeconds(voicing.voice, c.id, c.voice) - FIT.early - FIT.lead) : min);
  const lineOf = c => (c.voice ? cutVoiceSeconds(voicing.voice, c.id, c.voice) : 0), foundIn = c => (c.voice ? cutVoiceMeasured(voicing.voice, c.id, c.voice) : null); // (its pauses and its words as measured in his audio: lib/remotion/cutVoiceAlign.mjs)
  // the second the narrator gets to `word` in sentence `c` whose action takes `own` s (none said: `or` of the way); `nth`: the word's nth time in the line
  const saidAt = (c, own, word, or, nth = 1) => c.written + saidShare(c, word, or, lineOf(c), foundIn(c), nth) * own;
  // the second the narrator SAYS `word` of `c` (his voice's own clock, from his first word: what a drawn scene of the motion look goes by)
  const heard = (c, word, or, nth = 1) => c.white + saidShare(c, word, or, lineOf(c), foundIn(c), nth) * lineOf(c);
  // a click that lands at `at` (once the cursor can be there: never before `after`)
  const clickAt = (at, target, after = -Infinity, anchor = null) => click(Math.max(at, after) - GO, target, anchor);
  // a click after a SHORT HOP (inside the calendar); the fingertip ON something at `at`, nothing pressed (the Group by's lines, a statement): `go`, that move's length
  const hopAt = (at, target, anchor = null) => click(at - HOP - CURSOR.lead, target, anchor, HOP);
  const overAt = (at, target, go = CURSOR.go, anchor = null) => hover(at - go, target, anchor, go);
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
  // THE MISSION IS ALREADY OPEN as its sentence starts (the CEO, 2026-12-03): no card, no press. Its type, on its header, is outlined from `at`, never past `until`
  const openAt = (layer, at, until = Infinity) => { mark(at, Math.min(at + SEEN + 0.4, until), [P.openKind(layer)], 4); return at; };
  // the title is there from the first frame, its words underlined as the narrator reads it
  st.title.still = true;
  B.mark = 0.9;

  // 2 · a title in the middle: what audits should be
  const onTime = titled('onTime', B.titleOut + 0.25);
  if (motion) onTime.closing = false; // (the motion look: not a title, a drawn scene with its key words under it: the audits done on time)
  // 3 · "Taskmaverick automatically assigns Audits": the four audits posted ALONE and big, one after the other; "exactly": the tablet comes in round them and they land in its Open
  // column; "when due": the camera goes closer on Open and their timers pop, one after the other (Increased Efficiency's way: nothing outlined)
  const assigns = say('assigns', next(onTime));
  const a0 = paceOf(assigns, 4.2);
  // (the motion look: the camera has just gone into the blue disc, the first audit is posted on that blue AT ONCE, not at "automatically": the blue stood empty for a
  // second, seen on the frames; the CEO, 2026-12-03: keep moving)
  const firstPost = motion ? assigns.at + 0.2 : Math.max(assigns.written, saidAt(assigns, a0, 'automatically', 0.2) - 0.1);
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
  // 6 · "Photos and videos can be collected to document existing conditions" (Improved Quality's proofs, each its own checkpoint): "Photos": the photo checkpoint's Add
  // photo, the picture is taken, the page goes up; "videos": the video checkpoint's Add video: it records ("document existing conditions"), then it is attached.
  // (THE HAND PRESSES WHAT IS ON THE PAGE, 2026-12-04, the user: "the cursor is glitching out ... it was going then it glitches weirdly for like 2 frames": the page went up
  // to its first question as the photo came, Add video was UNDER the mission's window, and the hand pressed it under the picture's bottom edge, the page coming up after.
  // Now the page goes up to the third question with the photo, Add video in sight under it; the hand sets off once the page is still, presses it, and the page goes on up to
  // the photo's checkpoint with the video: both proofs whole, their file lines too.)
  // (THE VIDEO IS NOT PLAYED, the same day, two comments: "glitched video, like zoom in and stop video in last frame with a blue play button", "do not play it, just show a
  // red record button, then it becomes a play button as a video": while it records, a red record button on its picture, which is pushed in slowly; attached, the picture
  // stays where the push ended and the button is a blue play button. A picture, never a <video>: AuditingWebCut.jsx `Shot`.)
  const media = say('media', next(guided), beside());
  const m0 = paceOf(media, 4);
  B.addPhoto = clickAt(Math.max(B.yes[2] + GO + 0.3, saidAt(media, m0, 'photos', 0.04)), P.addPhoto);
  B.shot = B.addPhoto + 0.3;
  B.addFilm = clickAt(Math.max(B.shot + M + GO, saidAt(media, m0, 'videos', 0.16)), P.addVideo); // (the page has gone up under the photo and is still by the time the hand sets off)
  leave();
  B.filmDone = B.addFilm + REC_S;
  acted(media, Math.max(media.written + m0, B.filmDone + 0.3));
  mark(B.shot + 0.1, B.addFilm - 0.05, [P.photo], 5, P.northWin);
  mark(B.addFilm + 0.15, media.until, [P.video], 5, P.northWin); // (while it records, and attached)
  // 7 · "Each Audit can be geofenced to ensure that it can only be performed where intended": NO OLD FILM HAS IT. The page goes back to its top; "geofenced": a badge in the mission's
  // own look pops on its location line ("North Building", "Checking location"), outlined; "where intended": it turns green, "On site"
  const geofenced = say('geofenced', next(media), (motion ? downRight : beside)()); // (the motion look: the map is at the mission's right, the words down right of it)
  const f0 = paceOf(geofenced, 4.2);
  B.geoTop = geofenced.written;
  B.geo = Math.max(B.geoTop + M * 0.7, saidAt(geofenced, f0, 'geofenced', 0.2) - 0.1);
  B.geoOk = Math.max(B.geo + 0.9, saidAt(geofenced, f0, 'where', 0.85));
  acted(geofenced, Math.max(geofenced.written + f0, B.geoOk + 0.6));
  mark(B.geo + 0.15, geofenced.until, [P.geo], 6);
  // 8 · "Geofencing prevents the evidence collected from being attributed to the wrong location": the page goes down to the proofs; "evidence": a location stamp pops on the photo;
  // "location": on the video. Each outlined, cut to the mission's window
  const located = say('located', next(geofenced), (motion ? downRight : beside)());
  const l0 = paceOf(located, 4);
  B.toProofs = located.written;
  B.stamp1 = Math.max(B.toProofs + M, saidAt(located, l0, 'evidence', 0.2));
  B.stamp2 = Math.max(B.stamp1 + 0.9, saidAt(located, l0, 'location', 0.9) - 0.15);
  acted(located, Math.max(located.written + l0, B.stamp2 + 0.6));
  mark(B.stamp1 + 0.1, B.stamp2 - 0.05, [P.photo], 5, P.northWin);
  mark(B.stamp2 + 0.1, located.until, [P.video], 5, P.northWin);
  // 9 · "The collected evidence is stored in the cloud, in connection with its related checkpoints": the phone goes, Live Oversight's Usage Report comes in edge to edge over the
  // band, grouped by mission, the first time it was performed open on its statements (`REPORT`); "cloud": the cursor ticks Gallery View, every proof opens under its row;
  // "checkpoints": ONE outline round the whole of it, from that row down to its pictures (the user, 2026-12-04: "weird outline, outline the whole thing vertically": they were
  // two outlines, the checkpoint's row and the pictures, the person's row between them outside both)
  const cloud = say('cloud', next(located));
  B.web = cloud.at;
  const c0 = paceOf(cloud, 4.4);
  B.gallery = clickAt(Math.max(cloud.written + GO, B.web + XF + GO, saidAt(cloud, c0, 'cloud', 0.45)), P.web('gallery-view'));
  leave();
  B.rows = B.gallery + 0.25;
  B.cpOn = Math.max(B.rows + M, saidAt(cloud, c0, 'checkpoints', 0.9) - 0.15);
  acted(cloud, Math.max(cloud.written + c0, B.cpOn + 0.6));
  mark(B.cpOn, cloud.until, [P.web('run-0')], 4, P.webWin);
  // 10 · "Evidence can be easily retrieved by performer, by mission, or by checkpoint". NOTHING IS OUTLINED, THE CURSOR HOVERS (the user, 2026-12-04: "hover with cursor
  // over, person, mission then checkpoint. checkpoint is not part of group by, so please fix it to show mission, person, unit, team"): "retrieved": it opens the report's
  // Group by (Mission, Person, Unit, Team); "performer": it is on Person; "mission": on Mission; "checkpoint": it leaves the menu, which closes, and is on a STATEMENT of
  // the open row's table: the checkpoint. What it is on is lit as a thing hovered is (`lit`)
  const retrieved = say('retrieved', next(cloud));
  const r0 = paceOf(retrieved, 4.2);
  B.groupOpen = clickAt(Math.max(retrieved.written + GO, saidAt(retrieved, r0, 'retrieved', 0.3)), P.web('group-by'));
  B.overPerson = overAt(Math.max(B.groupOpen + 0.3 + HOP, saidAt(retrieved, r0, 'performer', 0.55) - 0.1), P.web('group-Person'), HOP);
  B.overMission = overAt(Math.max(B.overPerson + HOP + 0.25, saidAt(retrieved, r0, 'mission', 0.75) - 0.15), P.web('group-Mission'), HOP);
  B.overStmt = overAt(Math.max(B.overMission + 0.3 + CURSOR.go, saidAt(retrieved, r0, 'checkpoint', 0.92)), P.web('stmt-0'));
  leave();
  B.menuShut = B.overStmt - CURSOR.go + 0.12; // (the menu closes as the hand leaves it)
  acted(retrieved, Math.max(retrieved.written + r0, B.overStmt + 0.5));
  // 11 · "From the web, Auditors can select a time period to review specific conditions". THE CALENDAR OPENS (the user, 2026-12-04: "show the date open up, I attached the
  // date ui"): "select": the cursor presses the dates and the product's calendar opens under them, the week it shows lit; it presses the first day of the week before, its
  // last day (the week lit), then Apply: the calendar closes and the dates are that week's ("period"); "review": the gallery goes down through the photos (Live
  // Oversight's evolution). Nothing is outlined: what is pressed is seen
  const period = say('period', next(retrieved));
  const p0 = paceOf(period, 4.6);
  B.range = clickAt(Math.max(period.written + GO, saidAt(period, p0, 'select', 0.4) - 0.4), P.web('date-range'));
  B.day1 = hopAt(Math.max(B.range + 0.3 + HOP + CURSOR.lead, saidAt(period, p0, 'time', 0.5) - 0.1), P.web(`day-${CALENDAR.pick[0]}`));
  B.day2 = hopAt(B.day1 + HOP + CURSOR.lead + 0.1, P.web(`day-${CALENDAR.pick[1]}`));
  B.apply = hopAt(Math.max(B.day2 + HOP + CURSOR.lead + 0.12, saidAt(period, p0, 'period', 0.6) - 0.1), P.web('range-apply'));
  leave();
  B.rangeOn = B.apply + 0.1;           // (the dates are the week picked; the calendar closes)
  B.evolve = Math.max(B.rangeOn + 0.3, saidAt(period, p0, 'review', 0.7) - 0.1);
  acted(period, Math.max(period.written + p0, B.evolve + EVOLVE));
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
  // 13 · STEP, CUT (`STEP_LINES.reopen`): "Back on the phone, the same audit can be opened again": the proofs go, his board is under them, the audit's card; its type
  // outlined at "phone", pressed at "opened"
  let beforeIssue = mobile;
  if (STEP_LINES.reopen) {
    const reopen = say('reopen', next(mobile), beside());
    B.back = reopen.at;   // (the proofs slide away)
    B.backIn = B.back - XF * 0.5;
    const e0 = paceOf(reopen, 3);
    const n2 = opens(reopen, e0, 'north', P.northCard, 'phone', 'opened', B.backIn, 0.3, 0.75); // (its type outlined at "phone": the card is on it)
    B.reKind = n2.kind; B.reopen = n2.press; B.reReady = n2.ready;
    acted(reopen, Math.max(reopen.written + e0, B.reopen + 0.2));
    beforeIssue = reopen;
  }
  // 14 · "When issues are identified, they can be recorded and reported in Taskmaverick". THE AUDIT IS ALREADY OPEN, where it was left (its proofs), as the sentence starts:
  // the phone with the proofs goes, then it comes, its type outlined on its header. "identified": the hazards' Yes (the trigger: at the right, in the ticket's color), and the
  // page goes up; "recorded": Add video under it, the issue is RECORDED; "reported": attached, the checkpoint outlined (what triggers a thing comes before it: Yes, its
  // recording, then, in the next line, the ticket)
  const issue = say('issue', next(beforeIssue), beside());
  const i0 = paceOf(issue, 4);
  if (!STEP_LINES.reopen) {
    B.back = issue.at;                 // (the phone with the proofs goes)
    B.backIn = B.back + XF * 0.7;      // (the audit comes once it has gone: one screen at a time)
    B.reopen = B.back - 30;            // (open from before it is seen)
    B.reReady = B.backIn + XF;
  }
  B.hazardYes = clickAt(Math.max(B.reReady + GO * 0.5 + 0.1, issue.written + 0.1, saidAt(issue, i0, 'identified', 0.25)), P.yes('hazard')); // (the hand sets off once the audit is coming in: before that its Yes is not there to go to, and the hand came in at once, not fading: seen frame by frame, 2026-12-04)
  if (!STEP_LINES.reopen) B.reKind = openAt('north', B.reReady - 0.15, B.hazardYes - 0.05);
  B.toRec = B.hazardYes + 0.1;         // (Yes asks for a recording: it comes under the two answers, and the page goes up with it)
  B.addRec = clickAt(Math.max(B.toRec + M * 0.5 + GO, saidAt(issue, i0, 'recorded', 0.5) - 0.2), P.addRec); // (the hand sets off once the page is half way up: Add video is on the page by then)
  leave();
  B.recDone = B.addRec + REC_S;
  B.reported = Math.max(B.recDone + 0.1, saidAt(issue, i0, 'reported', 0.7) - 0.1);
  acted(issue, Math.max(issue.written + i0, B.reported + 0.8));
  mark(B.addRec + 0.15, B.reported - 0.05, [P.recording], 5, P.northWin); // (while it records)
  mark(B.reported, issue.until, [P.hazard], 4, P.northWin);               // (reported: the question, its Yes, its recording)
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
  const review = say('review', next(ticket), motion ? downRight() : beside());
  B.pan = review.at;
  if (motion) review.beside.riseAt = B.pan + M + 0.5; // (the motion look's key words are at the tree's right, where the ticket still is while the camera pans: they are typed down right, under it, and go up to the middle once the pan has cleared the room: `besideAt`)
  const v0 = paceOf(review, 4.6);
  B.alertKind = Math.max(review.written, B.pan + M, saidAt(review, v0, 'ticket', 0.08) - 0.1);
  B.openAlert = clickAt(Math.max(B.alertKind + SEEN + GO, saidAt(review, v0, 'review', 0.3)), P.alert);
  leave();
  B.alertIn = B.openAlert + 0.1;  // (Dan K's phone comes in over the tree)
  B.playEv = clickAt(Math.max(B.alertIn + GO + 0.1, saidAt(review, v0, 'recorded', 0.5)), P.play); // (the cursor sets off as his phone comes in)
  leave();
  acted(review, Math.max(review.written + v0, B.playEv + 1.9)); // (1.9 s of the recording: the corridor, then the outlet. It was 2.2 s, and the scene was played 1.16 times faster once the user had retyped its line without its pauses and made its voice again, 2026-12-05)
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
  // 20 · STEP, CUT (`STEP_LINES.eastOpen`): "Another audit can be sent to a phone the same way": the tablet goes, Ben R's phone; the East Building Audit's card, its type
  // outlined at "audit", pressed at "way"
  let beforeTranslate = know;
  if (STEP_LINES.eastOpen) {
    const eastOpen = say('eastOpen', next(know), beside());
    B.east = eastOpen.at;
    const x0 = paceOf(eastOpen, 2.8);
    const n3 = opens(eastOpen, x0, 'east', P.eastCard, 'audit', 'way', B.east + XF * 0.6, 0.15, 0.9);
    B.eastKind = n3.kind; B.openEast = n3.press; B.eastReady = n3.ready;
    acted(eastOpen, Math.max(eastOpen.written + x0, B.openEast + 0.2));
    beforeTranslate = eastOpen;
  }
  // 21 · "Any information can be instantly translated to any language, at a press of a button." (Workflow Automation's scene 17). THE EAST BUILDING AUDIT IS ALREADY OPEN as
  // the sentence starts (the tablet goes, it comes, its type outlined on its header); "press": ES at the top of the mission, the whole audit in Spanish in place (a Spanish
  // copy fading in over it); its instructions, outlined
  const translate = say('translate', next(beforeTranslate), beside());
  const t0 = paceOf(translate, 3.2);
  if (!STEP_LINES.eastOpen) { B.east = translate.at; B.openEast = B.east - 30; B.eastReady = B.east + XF * 0.6 + XF; }
  B.es = clickAt(Math.max(B.eastReady + GO, saidAt(translate, t0, 'press', 0.7)), P.translate);
  if (!STEP_LINES.eastOpen) B.eastKind = openAt('east', B.eastReady - 0.15, B.es - 0.05);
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
  B.tileOn = Math.max(B.en + 0.5, saidAt(embedded, d0, 'imbedded', 0.2)); // (the whole audit is on one page: nothing scrolls, its training is there)
  B.train = clickAt(Math.max(B.tileOn + 0.3 + GO, saidAt(embedded, d0, 'refresh', 0.6)), P.trainPlay);
  leave();
  B.vidOpen = B.train + 0.12;
  B.vidPlay = B.vidOpen + M;
  acted(embedded, Math.max(embedded.written + d0, B.vidPlay + 0.8));
  mark(B.tileOn, B.train - 0.05, [P.tile], 6);
  mark(B.vidPlay, embedded.until, [P.player4], 6);
  // 23 · STEP, CUT (`STEP_LINES.southOpen`): "A third audit can be opened the same way, as a mission": his phone again (the words down right of it now: the cards will be at
  // its right); the South Building Audit's card, its type outlined at "audit", pressed at "mission"
  let beforeFail = embedded;
  if (STEP_LINES.southOpen) {
    const southOpen = say('southOpen', next(embedded), downRight());
    B.south = southOpen.at;
    const s0 = paceOf(southOpen, 2.8);
    const n4 = opens(southOpen, s0, 'south', P.southCard, 'audit', 'mission', B.south + XF); // (its phone comes in once the East Building Audit has gone)
    B.southKind = n4.kind; B.openSouth = n4.press; B.southReady = n4.ready;
    acted(southOpen, Math.max(southOpen.written + s0, B.openSouth + 0.2));
    beforeFail = southOpen;
  }
  // 24 · "When Auditors uncover failures, they can be spared from following up in person" (Training Innovation's audit, the CEO's order: Fail, its photo, then what it
  // raises). THE SOUTH BUILDING AUDIT IS ALREADY OPEN as the sentence starts, its type outlined on its header; "failures": the fire exits' Fail is pressed; THEN its
  // photograph (the blocked exit) comes in under it; "spared": it is outlined
  const failures = say('failures', next(beforeFail), downRight());
  const u0 = paceOf(failures, 4.2);
  if (!STEP_LINES.southOpen) { B.south = failures.at; B.openSouth = B.south - 30; B.southReady = B.south + 2 * XF; }
  B.fail = clickAt(Math.max(B.southReady + GO * 0.5, failures.written + 0.1, saidAt(failures, u0, 'failures', 0.35)), P.fail);
  leave();
  if (!STEP_LINES.southOpen) B.southKind = openAt('south', B.southReady - 0.15, B.fail - 0.05);
  B.photo = B.fail + 0.35;
  B.photoOn = Math.max(B.photo + PHOTO_IN + 0.1, saidAt(failures, u0, 'spared', 0.55) - 0.1);
  acted(failures, Math.max(failures.written + u0, B.photoOn + 1));
  mark(B.photoOn, failures.until, [P.failPhoto], 5, on('south', '.iq2-m-window'));
  // 25 · "Based on the failure type, a corresponding training is sent to everyone responsible" (ONE CARD, MANY PEOPLE: the CEO, 2026-12-03): "corresponding": ONE lesson pops
  // at the right, level with the Fail, a straight arrow into it; "everyone responsible": everyone who gets it, a face after the other UNDER the card, a small line down to
  // them; the card and its people outlined as one once the last is in
  const trainings = say('trainings', next(failures), downRight());
  const n0 = paceOf(trainings, 4.2);
  B.raise = [Math.max(trainings.written, saidAt(trainings, n0, 'corresponding', 0.4) - 0.1)];
  B.team = turns(Math.max(B.raise[0] + POPS + 0.1, saidAt(trainings, n0, 'everyone', 0.8) - 0.15), trainings.written + n0 + 0.15, SOUTH_TEAM.length); // (the last face 0.35 s before his last word, so the scene plays at its own speed: it was 0.2 s later and the scene was played 1.16 times faster)
  acted(trainings, Math.max(trainings.written + n0, B.team.at(-1) + POPS + 0.3));
  mark(B.team.at(-1) + POPS, trainings.until, [P.lessons], 6);
  // 26 · "A failed Audit can also send written warnings to everyone involved, or post corrective missions to a team" (Dynamic Auditing's tree): the camera goes DOWN the same tree,
  // the phone going up and off; "written": the written warning pops, the two faces at its right ("everyone"); "corrective": the mission pops under the Operations Team's name and its
  // Open tab ("team"). Each outlined as it comes
  const warnings = say('warnings', next(trainings), downRight());
  const y0 = paceOf(warnings, 5);
  B.warn = Math.max(warnings.at + M * 0.7, saidAt(warnings, y0, 'written', 0.3) - 0.1);
  B.camDown = B.warn - M * 0.7; // (the camera goes down so that the warning pops as it gets there: it went down with the sentence's first word and the picture stood empty for a second, until "written")
  B.warnTeam = turns(Math.max(B.warn + POPS + 0.1, saidAt(warnings, y0, 'everyone', 0.5) - 0.15), Math.max(B.warn + POPS + 0.9, saidAt(warnings, y0, 'corrective', 0.73)), SOUTH_TEAM.length, 0.25); // ("to everyone involved")
  B.fixIn = Math.max(B.warnTeam.at(-1) + POPS + 0.2, saidAt(warnings, y0, 'corrective', 0.73) - 0.1);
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

  if (motion) for (const c of st.captions) if (MOTION_WORDS[c.id]) { c.original.key = MOTION_WORDS[c.id]; c.key = c.key ?? MOTION_WORDS[c.id]; }
  const told = st.finish();
  // (the motion look: the art is there from the first frame, the drawing round the opening title is in it)
  told.artAt = t => ({op: (motion ? 1 : prog(t, B.posts[0] - 0.3, TR)) * (1 - prog(t, B.artOut, TR)), x: 0, y: 0});
  // the band's color: under the words that are in the band (the tablet, the pages, the sections); none while the words are at a phone's right, nor under a title in the middle
  const band = (t, from, to) => prog(t, from, M) * (1 - prog(t, to, M));
  told.shadeAt = t => band(t, B.posts[0], B.ieOut) + band(t, B.web, B.mob) + band(t, B.fold, B.east);
  // the words down right of the phone stand with their bottom level with the phone's (Training Innovation's, Dynamic Testing's)
  told.besideAt = (c, t) => (c.beside?.down ? (c.beside.riseAt == null ? {bottom: TEST_WORDS.bottom} : {bottom: TEST_WORDS.bottom, y: Math.round(WORDS_AT.mid), p: prog(t, c.beside.riseAt, M)}) : null);
  const cursorAt = handDone();
  const since = (t, at) => Math.max(0, told.since(t, at));
  const during = (t, at, d = PRESS) => t >= at && t < at + d;
  const after = (t, at) => clamp((popped(t, at) - 0.4) / 0.6); // (an arrow comes after the card it goes to)
  const opened = at => t => prog(t, at + 0.06, 0.12), boardOf = at => t => 1 - prog(t, at + SWAP.press, SWAP.gone), expandOf = at => t => prog(t, swapIn(at), SWAP.in);
  // a mission's card on his board, before it is opened (pressed as the cursor opens it)
  const cardOf = (id, kind, title, at, base, t) => ({id, kind, title, points: 25, date: '09-23-26', time: '08:00 AM', pill: clock(base + since(t, at)), tone: 'green', pressed: during(t, at)});

  // ---- 4 to 8, 13 to 15 · the North Building Audit (its two openings: the first, then "the same audit ... opened again") ----
  // (its page: whole at first, the three questions and what is asked under them; it goes up as its proofs come in, so that the window is always full: under the photo once it
  // is taken, to the last question as the video records; then, the hazards' Yes pressed, up to the video's checkpoint, the recording under the Yes)
  // (2026-12-04: each place is one the page can be at once what comes with it is there, and it goes there WITH it, so it is never held back by its own end and never jumps:
  // up to the third question as the photo comes, Add video in sight; up to the photo's checkpoint as the video comes, both proofs whole. Opened again, its proofs their file
  // lines only: `NORTH_Y`, set while the audit is not seen)
  const NORTH_SCROLL = [{t: -Infinity, key: 'top'}, {t: B.shot, key: 'cp-2'}, {t: B.addFilm, key: 'cp-shot'},
    ...(STEP_LINES.reopen ? [{t: B.reopen - M - 0.1, key: 'top'}, {t: B.reReady, key: NORTH_Y.again}] : [{t: B.mob, key: NORTH_Y.again}]),
    {t: B.toRec, key: NORTH_Y.asked}, {t: B.addRec, key: NORTH_Y.recorded}];
  function northAt(t) {
    const second = t >= B.back - XF; // (the second opening: the board with its card again, the mission once it is pressed)
    const press = second ? B.reopen : B.openNorth;
    const op = second ? prog(t, B.backIn, XF) * (1 - prog(t, B.pan, M)) : prog(t, B.phone1, XF) * (1 - prog(t, B.web, XF));
    if (op <= 0.001 && !(t >= B.pan && t < B.hist)) return null; // (kept, unseen, while the ticket's tree is on: what it raises stands level with its Yes as the picture measures it)
    const ans = B.yes.filter(at => t >= at).length, recOf = at => Math.min(4, 1 + Math.floor(since(t, at)));
    return {op, x: PHONE_AT.x - PAN * prog(t, B.pan, M), board: boardOf(press)(t), open: opened(press)(t), expand: expandOf(press)(t),
      card: {...cardOf('north-card', 'Audit', NORTH.title, press, 140, t), pressed: during(t, press)},
      timer: clock(140 + since(t, B.posts[0])), steps: ans, answering: B.yes.findIndex(at => during(t, at, TAP)),
      shot: t >= B.shot ? 'done' : 'ask', film: t < B.addFilm ? 'ask' : t < B.filmDone ? 'rec' : 'done', filmRec: recOf(B.addFilm), filmTime: NORTH.film.from + clamp(since(t, B.addFilm), 0, REC_S),
      // (a video proof is a PICTURE: `push`, how far it is pushed in while it records, 0 to 1, where it stays; `play`: its red record button has become the blue play button)
      filmShot: {push: prog(t, B.addFilm, REC_S + 0.2), play: prog(t, B.filmDone, SHOT_PLAY, OUT), rec: since(t, B.addFilm)}, issueShot: {push: 0, play: prog(t, B.recDone, SHOT_PLAY, OUT), rec: since(t, B.addRec)}, // (`rec`: real seconds since it began to record: the viewfinder's coming in and its disc's beat)
      bare: second, // (opened again: its two proofs are their blue file lines)
      hazard: t >= B.hazardYes, issue: t < B.toRec ? null : t < B.addRec ? 'ask' : t < B.recDone ? 'rec' : 'done', issueRec: recOf(B.addRec), issueTime: clamp(since(t, B.addRec), 0, REC_S),
      kind: t >= B.back - XF && !STEP_LINES.reopen, // (already open: no card under it)
      scroll: scrollAt(NORTH_SCROLL, t),
      geo: {pop: popped(t, B.geo), ok: prog(t, B.geoOk, 0.3)}, stamps: [{id: 'shot', pop: popped(t, B.stamp1)}, {id: 'film', pop: popped(t, B.stamp2)}]};
  }
  // ---- 15 to 17 · the ticket's tree: the ticket at the mission's right, the camera's pan, its sections, its responder ----
  function chainAt(t) {
    const op = prog(t, B.alert - 0.05, 0.2) * (1 - prog(t, B.alertIn, XF) + prog(t, B.fold, XF)) * (1 - prog(t, B.hist, XF));
    if (t < B.alert || op <= 0.001) return null;
    const claimed = t >= B.claimT, closed = t >= B.closeT, waited = Math.min(t, B.claimT), stop = Math.min(t, B.closeT), run = fastClock((a, b) => told.since(a, b), B.respOn, B.closeT, TRACK_RATE); // (`run`: the ticket's seconds, fast while its times are shown being captured)
    const sect = prog(t, B.sections, M), claim = prog(t, B.claimT, M), close = prog(t, B.closeT, M);
    return {op, pan: PAN * prog(t, B.pan, M),
      ticket: {pop: popped(t, B.alert), pill: clock(run(waited, B.alert)), exec: claimed ? clock(run(stop, B.claimT)) : null, who: claimed ? ALERT.responder : null, tone: closed ? 'gray' : 'green', pressed: during(t, B.openAlert)},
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
      photo: prog(t, B.photo, PHOTO_IN), scroll: {fit: true, max: SOUTH_FIT}, cam: camOf(t),
      // (ONE lesson, level with the Fail; `people`: everyone who gets it, under the card, each popping at its turn; `stem`: the small line from the card down to them)
      lesson: t >= B.raise[0] ? {id: 'lesson', pop: popped(t, B.raise[0]), pill: clock(since(t, B.raise[0])), arrow: prog(t, B.raise[0] + 0.12, 0.5)} : null,
      people: SOUTH_TEAM.flatMap((who, i) => (t >= B.team[i] ? [{...who, pop: popped(t, B.team[i])}] : [])), stem: prog(t, B.team[0] - 0.15, 0.3),
      boxed: t >= B.team.at(-1) + POPS && t < B.camDown + 0.3,
      warn: t >= B.warn ? {pop: popped(t, B.warn), pill: clock(since(t, B.warn)), arrow: prog(t, B.warn + 0.12, 0.5),
        people: SOUTH_TEAM.flatMap((who, i) => (t >= B.warnTeam[i] ? [{...who, pop: popped(t, B.warnTeam[i])}] : [])), stem: prog(t, B.warnTeam[0] - 0.15, 0.3)} : null,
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
    // (`lit`: what the cursor is on, each from a little before it gets there until it leaves; `picker`: the calendar under the dates, the days lit in it, Apply pressed)
    const on = (from, to) => prog(t, from - 0.12, 0.14) * (1 - prog(t, to, 0.14));
    const picked = t >= B.day2 ? CALENDAR.pick : t >= B.day1 ? [CALENDAR.pick[0], null] : CALENDAR.was;
    const web = webOp <= 0.001 ? null : {op: webOp, groupBy: REPORT.groupBy, menu: prog(t, B.groupOpen, 0.25, OUT) * (1 - prog(t, B.menuShut, 0.2)),
      gallery: t >= B.gallery, rows: prog(t, B.rows, M), range: RANGES[t >= B.rangeOn ? 1 : 0], week: t >= B.rangeOn ? 1 : 0, scroll: prog(t, B.evolve, EVOLVE), // (`week`: the rows are the picked week's: their dates are)
      lit: [['group-Person', on(B.overPerson, B.overMission - HOP + 0.08)], ['group-Mission', on(B.overMission, B.menuShut)], ['stmt-row-0', on(B.overStmt, B.overStmt + CURSOR.hold + 0.15)]],
      picker: {open: prog(t, B.range, 0.22, OUT) * (1 - prog(t, B.rangeOn, 0.2)), from: picked[0], to: picked[1], pressed: during(t, B.apply, TAP) ? 'apply' : null}};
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
      timer: clock(320 + since(t, B.east)), scroll: {fit: true, max: EAST_FIT}, fold: prog(t, B.vidOpen, M), pressed: during(t, B.train), translating: during(t, B.es, TAP) || during(t, B.en, TAP),
      es: prog(t, B.es + 0.05, 0.35) * (1 - prog(t, B.en + 0.05, 0.35)),
      video: {open: prog(t, B.vidOpen, M), clip: ran, playing: t >= B.vidPlay && ran < LIFT_S, share: ran / LIFT_S, left: `0:0${Math.max(0, Math.ceil(LIFT_S - ran))}`, sub: ran >= 5.4 ? 2 : ran >= 2.8 ? 1 : 0}};
    // the tag over the follow-up audit's date: the grace period (Automated Coaching's tags, placed by the picture). "Scheduled" had one too, with the date that is right
    // under it (the CEO, 2026-12-03: no words over what the picture already says): the date is outlined, that is all
    const tagOf = (from, to) => ({pop: popped(t, from), op: 1 - prog(t, to, 0.3)});
    const tags = [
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
  const drawn = motion ? motionScenes() : null;
  return {
    words, layout, fps: CUT_FPS, B, captions: st.captions, scenes: [], marks: st.marks, hand, title: st.title, ui: st.ui, seconds: told.realAt(B.total), frames: Math.ceil(told.realAt(B.total) * CUT_FPS),
    ...told, cursorAt, stateAt, ie, boardMarksAt: stairs.marksAt,
    look: motion ? {keywords: true, captions: true, motion: motionLook(drawn)} : null,
    // its drawn scenes, each a clip of its own on the page (lib/storyboardIllustrations.mjs): plan seconds
    illustrations: motion ? [{id: 'missed', from: 0, to: drawn.missed.out + 0.3}, {id: 'ontime', from: drawn.onTime.from, to: drawn.onTime.out},
      {id: 'geofence', from: drawn.geo.from, to: drawn.geo.gone}, {id: 'calendar', from: drawn.cal.from, to: drawn.cal.gone}] : [],
  };

  // ---- THE MOTION LOOK OF THIS FILM (`MOTION_LAYOUT`; lib/remotion/motionCore.mjs; the top of this file) ----
  // the beats of its drawn scenes (components/remotion/AuditingWebMotion.jsx), each at the narrator's own words:
  //   missed    round the opening title, no words: five audits pop over it, a line of time under it; a yellow "now" goes along the line as the title is read, and each
  //             audit it passes is left behind: ignored (a red bell rings on it, nobody comes) or forgotten (it fades to a ghost). It goes with the title
  //   onTime    "Auditing should be performed on time, to maintain the highest standards": a blue disc pops in the middle (`hub`); six audits fly out of it, each with its
  //             day (`pills`); "on time": each gets its green check, one after the other, a ring closing round the disc (`checks`); "highest standards": five stars, one
  //             after the other, over the disc (`stars`); the camera goes into the disc (`push`), whose blue is the next backdrop
  //   geo       the geofence's two sentences: a map pops at the mission's right (`from`); "geofenced": Ben R's pin on it, the building's fence drawn (`pin`); he walks to
  //             the building (`walk`) and is inside it at "where intended" (`ok`: the fence green, a check); "evidence": his photo, then his video, go from him to the
  //             building and are pinned on it (`thumbs`); "wrong location": the same proof tried on the other building, refused in red (`wrong`)
  //   cal       the follow-up audit's two sentences: a calendar pops at the tree's right (`from`); "performed": the corrective mission's day checked (`done`);
  //             "follow-up": the audit pops a week later (`due`), its day lit at "scheduled" (`ring`); "re-scheduled": it glides on three days, the days it passes lit one
  //             after the other (`move`); it goes with the picture
  function motionScenes() {
    const pushAt = assigns.at - 0.5;
    const ts = told.titleSaid, word = (i, or) => (ts ? ts.from + (ts.starts?.[i] ?? or * ts.seconds) : or * B.titleOut); // (the second the narrator says the title's word `i`)
    const go = Math.max(0.7, word(2, 0.28) - 0.1), end = Math.min(B.titleOut - 0.1, Math.max(go + 1.8, word(7, 0.86) + 0.45));
    const missed = {from: 0, tiles: [0, 1, 2, 3, 4].map(i => 0.2 + i * 0.09), go, end, out: B.titleOut};
    const hub = onTime.at + 0.05, first = Math.max(hub + 0.25, heard(onTime, 'auditing', 0.02) + 0.1), pills = [0, 1, 2, 3, 4, 5].map(i => first + i * 0.13);
    const checkAt = Math.max(pills.at(-1) + 0.25, heard(onTime, 'time', 0.42) - 0.3), checks = pills.map((_, i) => checkAt + i * 0.1);
    const starAt = Math.min(pushAt - 1.2, Math.max(checks.at(-1) + 0.3, heard(onTime, 'highest', 0.78) - 0.25));
    const out = st.until(located);
    return {pushAt, missed,
      onTime: {from: onTime.at - 0.1, hub, pills, checks, stars: [0, 1, 2, 3, 4].map(i => starAt + i * 0.11), push: pushAt, out: pushAt + 0.5},
      geo: {from: geofenced.at + 0.1, pin: B.geo, walk: B.geo + 0.3, ok: B.geoOk, thumbs: [B.stamp1, B.stamp1 + 0.45], wrong: Math.max(B.stamp1 + 1.15, heard(located, 'wrong', 0.85) - 0.3), out, gone: out + 0.3},
      cal: {from: followUp.at + 0.15, done: B.fixDone, due: B.follow, ring: B.scheduled, move: B.resched, out: B.artOut, gone: B.artOut + TR}};
  }
  //   tones   THE USER'S RULE OF 2026-12-03: bare white UI (a mission's card, an opened mission with no phone round it, a ticket) is always on the BLUE; the pale is allowed
  //           behind a tablet or a phone with its border, and for a drawn scene made for it. Pale for the title and the audits done on time; blue from the disc on; pale
  //           behind the team's tablet (the Knowledge Base); blue again for the audit opened outside the phone and the tree; pale for the closing title
  //   cams    THE CAMERA (motionCore `camAt`) on the whole stage: a slow push through each scene that has no camera of its own; INTO the disc; each web page a WINDOW that
  //           rises tilted, then is pushed in to the picture's edges a second before its first outline, then IN on what the sentence is about (the report's Group by, its
  //           dates; the History's opened rows). NOTHING on the team's board, whose own camera moves inside the art (`ieCamAt`)
  //   steps   a line with two parts shows the second as he gets to it, each his own words
  //   enters  the phones and the missions opened outside them rise; the tablet is tilted in space and settles flat (`north2`: the North Building Audit's second coming:
  //           components/remotion/AuditingWebCut.jsx takes the one of the moment)
  //   fades   what has to be out of the picture before the camera is put somewhere else (the mission before the report's window rises from under the picture, the report
  //           before Ben R's phone, the ticket's sections before the History's window)
  function motionLook(sc) {
    const mid = {x: CUT_W / 2, y: 400}, phoneX = PHONE_AT.x + (DEVICE.w * PHONE_AT.k) / 2, {pushAt} = sc;
    const firstMark = at => Math.min(Infinity, ...st.marks.filter(k => k.from > at + 0.2).map(k => k.from));
    const pushIn = at => Math.max(at + 1.05, Math.min(at + 1.9, firstMark(at) - 1.0)); // a window is pushed in to the picture's edges: a second before its first outline
    const line = (at, pose, until) => ({at, pose, dur: Math.max(1.5, until - at), ease: 'line'});
    // a step of a sentence's words: `lead` s before the narrator gets to `word` (never in the sentence's first second)
    const step = (c, own, word, or, key, lead = 0.35, nth = 1) => ({at: Math.max(c.at + 0.9, saidAt(c, own, word, or, nth) - lead), key, plain: true});
    const northOut = B.web - 0.4, webOut = B.mob - 0.35, chainOut = B.hist - 0.4;
    const MENU_IN = about(1.18, 420, 0), DATES_IN = about(1.22, 1250, 0), HIST_IN = about(1.2, 0, 0); // (the report's Group by and its menu; its dates; the History's opened rows: the page's top edge stays where it is)
    const webIn = pushIn(B.web), histIn = Math.max(B.hist + 1.05, Math.min(B.hist + 1.9, B.unitOpen - 0.3));
    const cams = [
      line(0.2, about(1.07, HUB.x, HUB.y), pushAt),
      {at: pushAt, pose: about(16, HUB.x, HUB.y), dur: 0.5, ease: 'in'},
      {at: pushAt + 0.5, pose: FULL_VIEW, dur: 0},
      line(B.phone1 + XF + 0.6, about(1.04, phoneX, 450), northOut),
      {at: northOut, pose: FULL_VIEW, dur: 0.3},
      {at: B.web - 0.01, pose: WINDOW_LOW, dur: 0}, {at: B.web, pose: WINDOW, dur: 1.0, ease: 'spring'}, {at: webIn, pose: FULL_VIEW, dur: 0.9},
      {at: Math.max(webIn + 0.95, B.groupOpen - 0.6), pose: MENU_IN, dur: 0.9},
      {at: Math.max(B.overStmt + 0.6, B.range - GO - 0.9), pose: DATES_IN, dur: 0.9},
      {at: webOut - 0.15, pose: FULL_VIEW, dur: 0.4},
      line(B.mob + XF + 0.6, about(1.04, phoneX, 450), B.back),
      {at: B.back, pose: FULL_VIEW, dur: 0.3},
      line(B.backIn + XF + 0.6, about(1.035, 800, 450), B.pan),
      // (the ticket alone, after the pan: it was small in a big picture, seen on the frames: the camera goes in on it until its recipient's phone comes)
      {at: B.pan, pose: about(1.14, 512, 352), dur: M + 0.5}, {at: B.alertIn - 0.05, pose: FULL_VIEW, dur: 0.45},
      line(B.alertIn + XF + 0.6, about(1.04, phoneX, 450), B.fold),
      {at: B.fold, pose: FULL_VIEW, dur: 0.3},
      line(B.sections + M + 0.4, about(1.04, 800, 372), chainOut),
      {at: chainOut, pose: FULL_VIEW, dur: 0.3},
      {at: B.hist - 0.01, pose: WINDOW_LOW, dur: 0}, {at: B.hist, pose: WINDOW, dur: 1.0, ease: 'spring'}, {at: histIn, pose: FULL_VIEW, dur: 0.9},
      {at: Math.max(histIn + 0.95, B.unitOpen + 0.3), pose: HIST_IN, dur: 1.0},
      {at: B.tab2 - 0.5, pose: FULL_VIEW, dur: 0.45},
      line(B.tab2 + XF + 0.9, about(1.04, 800, 366), B.east),
      {at: B.east, pose: FULL_VIEW, dur: 0.3},
      line(B.east + XF * 1.6 + 0.6, about(1.04, phoneX, 450), B.south),
      {at: B.south, pose: FULL_VIEW, dur: 0.3},
      line(B.south + 2 * XF + 0.6, about(1.03, 800, 450), B.camDown),
      {at: B.camDown, pose: FULL_VIEW, dur: 0.4},
      line(B.camDown + M + 0.4, about(1.035, 760, 420), B.artOut),
      {at: B.artOut, pose: FULL_VIEW, dur: 0.3},
    ].filter(k => Number.isFinite(k.at)).sort((a, b) => a.at - b.at);
    return {
      tones: [
        {at: 0, tone: 'pale'},
        {at: pushAt + 0.4, tone: 'blue', dur: 0.05, x: HUB.x, y: HUB.y}, // (the disc the camera has gone into IS the blue backdrop)
        {at: B.tab2 + 0.05, tone: 'pale', ...mid},   // (behind the team's tablet: it has its border)
        {at: B.east - 0.1, tone: 'blue', ...mid},    // (an audit opened outside the phone: bare white)
        {at: B.artOut + 0.05, tone: 'pale', ...mid}, // (the closing title, under the logo)
      ],
      scenes: {missed: sc.missed, onTime: sc.onTime, geo: sc.geo, cal: sc.cal},
      steps: {
        onTime: [{at: heard(onTime, 'maintain', 0.55) - 0.35, key: ['To Maintain *The Highest Standards*'], plain: true}],
        assigns: [step(assigns, a0, 'exactly', 0.6, ['*Exactly When Due*'], 0.3)],
        guided: [step(guided, g0, 'ensure', 0.7, ['To Ensure', '*Precision*'])],
        media: [step(media, m0, 'document', 0.5, ['To Document', '*Existing Conditions*'])],
        geofenced: [step(geofenced, f0, 'only', 0.6, ['Only Be Performed', '*Where Intended*'])],
        located: [step(located, l0, 'attributed', 0.6, ['Attributed To', '*The Wrong Location*'], 0.5)],
        cloud: [step(cloud, c0, 'connection', 0.6, ['In Connection With Its *Related Checkpoints*'])],
        retrieved: [step(retrieved, r0, 'performer', 0.5, ['By Performer, By Mission, *Or By Checkpoint*'])],
        period: [step(period, p0, 'review', 0.7, ['To Review *Specific Conditions*'])],
        mobile: [step(mobile, b0, 'mobile', 0.8, ['From A', '*Mobile Device*'], 0.5)],
        issue: [step(issue, i0, 'recorded', 0.5, ['They Can Be', '*Recorded And*', '*Reported*'])],
        ticket: [step(ticket, k0, 'manager', 0.8, ['To A Manager,', '*Or A Vendor*'], 0.45)],
        review: [step(review, v0, 'prepare', 0.75, ['To Prepare An', '*Informed Response*'])],
        tracked: [step(tracked, q0, 'constantly', 0.6, ['Are Constantly *Tracked And Measured*'], 0.3)],
        records: [step(records, h0, 'assess', 0.4, ['To Assess *Service History* And Response Levels'], 0.3)],
        knowledge: [step(know, w0, 'knowledge', 0.8, ['In The *Knowledge Base*'], 0.55)],
        translate: [step(translate, t0, 'press', 0.7, ['At A Press', '*Of A Button*'], 0.5)],
        embedded: [step(embedded, d0, 'refresh', 0.6, ['To Refresh Auditors', '*Prior To Critical*', '*Actions*'], 0.4)],
        failures: [step(failures, u0, 'spared', 0.55, ['They Can Be Spared', 'From *Following Up*', '*In Person*'], 0.4)],
        trainings: [step(trainings, n0, 'everyone', 0.8, ['Is Sent To', '*Everyone Responsible*'], 0.6)],
        warnings: [step(warnings, y0, 'corrective', 0.73, ['Or Post *Corrective*', '*Missions* To A Team'], 0.45)],
        followUp: [step(followUp, z0, 'follow-up', 0.5, ['A *Follow-Up Audit*', 'Can Be Automatically', '*Scheduled*'])],
        grace: [step(grace, j0, 'based', 0.7, ['Based On A Set', '*Grace Period*'])],
      },
      cams,
      enters: {north: [B.phone1, 'rise'], proofs: [B.mob, 'rise'], north2: [B.backIn, 'rise'], tpanel: [B.alertIn, 'rise'], tablet: [B.tab2, 'tilt'], east: [B.east + XF * 0.6, 'rise'], south: [B.south + XF, 'rise']},
      exits: {north: northOut, web: webOut, proofs: B.back, tpanel: B.fold, history: B.tab2, tablet: B.east, east: B.south},
      fades: {north: t => (t < B.mob ? 1 - prog(t, northOut, 0.3) : 1), web: t => 1 - prog(t, webOut, 0.3), chain: t => 1 - prog(t, chainOut, 0.3)},
      // which coming of the North Building Audit is on (its layer's entrance: `north`, then `north2`)
      northKey: t => (t < B.back - XF ? 'north' : 'north2'),
      em: MOTION_EM, logo: 'conclusion',
      // a web page is on, edge to edge: it is a window, and the art is cut where the page ends (the Usage Report; the ticket board's History)
      pageAt: t => prog(t, B.web, XF) * (1 - prog(t, webOut, 0.3)) + prog(t, B.hist, XF) * (1 - prog(t, B.tab2, XF)),
    };
  }
}

// The cut made from these words (the same object for the same words: a few are kept)
export const makeAuditingWebCut = cutMaker(build);
