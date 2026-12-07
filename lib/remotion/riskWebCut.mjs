// RISK PREVENTION, a website video (the user, 2026-12-05, with `Website Narration (November 25, 2026) (4).docx`: "do all the videos from Risk Prevention to Knowledge
// Continuity, and put them in website"). The board `website-risk`, the cut `RP-Cut`; drawn by components/remotion/RiskWebCut.jsx (+ RiskWebMotion.jsx, the motion look's
// drawn scenes; RiskWebRecordsCard.jsx, the vertical film's report). Written with its four tellings from the start: the narrator's, the plain one, the motion look
// ('narrator-motion', it plays) and the vertical film (the narrator's film in the mobile stage).
// THE NARRATOR SAYS THE USER'S SCRIPT WORD FOR WORD (`NARRATION`: the document's section "Risk Prevention", its 14 lines, a scene a line; a "[pause]" is a break in the
// voice, never a word). There is NO STEP line of mine: every mission is first its card, and what is opened is already open as its sentence starts (the CEO, 2026-12-03).
// ONE CASE THROUGH THE WHOLE FILM: Ben R's answer to one survey, the alert Ticket it raises, its escalation, its resolution by Dan K, its record.
//
// THE SCENES, AND WHOSE WAY EACH ONE IS (a scene an old film has is shown that film's way, with its own pieces):
//    1 title      · "HR Risks Can Cause Significant Legal Liability, And Increase Insurance Costs": there from the first frame, the yellow line travelling under it with the
//                   voice. The motion look: lit word by word, a drawing round it with no words (RiskWebMotion `MotionRisks`: people flagged red, a gavel, a bill that grows)
//    2 early      · "Detecting and resolving HR risks early is key": a title in the middle (Auditing Effectively's `titled`). The motion look: a DRAWN scene, risks found
//                   and resolved round a blue lens (`MotionEarly`: Auditing Effectively's audits done on time, the same language); the camera goes INTO the lens
//    3 scans      · four missions posted alone, big (SectionParts `Card`: Increased Efficiency's missions with no tablet, as the section films have them), round Taskmaverick's
//                   own mark, a ring turning round it (mine: `.rc-rp-scan`); "HR": the two surveys' TYPES outlined; "operating": the audit's and the checklist's
//    4 surveys    · THE SURVEY'S CARD FIRST, its type outlined (the user's rule of 2026-11-27); ONE CARD, MANY PEOPLE (the CEO, 2026-12-03): the four people it is assigned
//                   to come out under it (Auditing Effectively's `Team`: a stem, a face and a name each); "periodical": its months light one after the other (mine: the
//                   old Risk & Liability film's own four monthly surveys, Jun 23 to Sep 23, which the report lists)
//    5 detect     · Risk & Liability's survey (components/sections/RiskStage.jsx `RiskPanel`), ALREADY OPEN outside a phone as the sentence starts (Training Innovation's
//                   `Swap`, its header saying its type, outlined); No, then the Yes that is a violation (at the right, in the ticket's color); the alert Ticket pops at its
//                   right LEVEL WITH THAT YES (measured), a straight arrow (Risk & Liability's `Wide`, Auditing Effectively's `Chain`), under the manager's section
//                   (Workflow Automation's `Manager`: Human Resources, Open - 1)
//    6 delays     · Requesting Maintenance's way: the ticket's timer runs away, orange then red (sectionCore `agingOf`), the camera pans right (the survey off to the left,
//                   fading) and the Escalation Alert pops at the ticket's right, an arrow between the two, under Senior Management's section
//    7 guided     · THE SAME TICKET grows into its resolution where it stands (Training Innovation's card that grows into its mission), a guided mission in the product's
//                   own `MissionPanel` (Auditing Effectively's North audit): its header says Ticket, outlined; its instructions outlined; its steps answered one by one
//    8 evidence   · the same mission: "interviews": the third step; "notes": typed in its field; "photo": Add photo, the picture; "video": Add video, recorded in the
//                   VIEWFINDER, then the blue play button (Auditing Effectively's `Shot`: a video proof never plays). The page goes up with what is added, the hand after
//    9 records    · Risk & Liability's report, "HR Survey Records", edge to edge (a WINDOW in the motion look): the cursor opens Ben R, then his survey of 09/23: its answers,
//                   and under them the alert it raised with its resolution's statements (one additive slot of the report, `state.after`: the Data Board's own statements table)
//   10 liability  · the idea. The motion look: DRAWN (`MotionRecords`: the records kept, the liability and the insurance cost going down). The other tellings: the report
//                   stays, what was answered then when the resolution was performed outlined (the old film's way: its vertical blocks)
//   11 deter      · the same drawn scene goes on: a false accusation comes at the dated records and breaks on them. The other tellings: the resolution's evidence outlined
//   12 history    · the report: the survey folds, his HR trainings' names outlined (Risk & Liability's `trainings-names`)
//   13 combine    · the idea. The motion look: DRAWN (`MotionShield`: an HR training and an HR survey join into a shield, what comes at it breaks, the team under it). The
//                   other tellings: his trainings, his surveys, then his whole record outlined
//   14 conclusion · the closing title, three lines, typed in the middle (under the logo in the motion look), never fading
// Pure: no React, no Remotion.
import {CURSOR, CUT_FPS, CUT_H, CUT_W, FIT, M, SAID, TIGHT, clamp, clock, cursorPlan, cutMaker, mix, prog, story, voiceOf} from './cutCore.mjs';
import {cutVoiceMeasured, cutVoiceSeconds} from './cutVoice.mjs';
import {voiceClock} from './efficiencyVoice.mjs';
import {CARD, DEVICE, POPS, TR, XF, agingOf, on, popped, tellers, tg} from './sectionCore.mjs';
import {AUDIT_AT} from './microTrainingCut.mjs';
import {WORDS_AT as TEST_WORDS} from './testingCut.mjs';
import {WHOLE as FULL_VIEW, WINDOW, WINDOW_LOW, about} from './motionCore.mjs'; // (the motion look's camera: `motionLook`)

export {CUT_FPS, CUT_H, CUT_W};
export const RISK_WEB_BOARD = 'website-risk'; // the board it is kept under (its variations, comments, retyped words: content/storyboard/website-risk.json)
export const RISK_WEB_CUT_ID = 'RP-Cut';      // its id in the Remotion project, and where its retyped words are kept: edits.cuts['RP-Cut']

// ---- THE WORDS ----
// the opening title (the script's first line), there from the first frame, underlined in yellow word by word with the voice
export const TITLE_WORDS = {lines: ['HR Risks Can Cause Significant Legal', 'Liability, And Increase Insurance Costs'], mark: {all: true, kind: 'underline'}};
// a line that introduces what follows: a title in the middle (the script's second line; the motion look draws it instead: `MotionEarly`)
export const INTRO_TITLES = {early: ['Detecting And Resolving', 'HR Risks Early Is Key']};
// the closing title (the script's last line), typed like the opening one; its id is `conclusion`
export const CLOSING_WORDS = ['Proper HR And Training Practices', 'Improve Staff Retention, While Also', 'Reducing Risk And Liability'];
// the film told without the narrator: a benefit as the label, one sentence on two short lines (mine, in Automated Coaching's hand)
export const SAYS = {
  scans: ['Constant Scanning', ['Missions Can Detect HR', 'And Operating Risks']],
  surveys: ['HR Surveys', ['Surveys Can Be Assigned', 'To People Periodically']],
  detect: ['Alert Tickets', ['An Answer Can Trigger', 'An Alert To Management']],
  delays: ['Escalation Alerts', ['A Delayed Ticket Can', 'Trigger An Escalation']],
  guided: ['Guided Resolutions', ['A Resolution Can Be', 'Guided Step By Step']],
  evidence: ['Collected Evidence', ['Notes, Photos And Videos', 'Can Be Collected']],
  records: ['Detailed Records', ['Each Resolution Can', 'Be Kept On Record']],
  liability: ['Lower Liability', ['Records Can Reduce Liability', 'And Insurance Costs']],
  deter: ['Deterrence', ['Records Can Deter', 'False Accusations']],
  history: ['Training History', ['HR Trainings Can Be Kept', 'In Each Person\'s Records']],
  combine: ['Effective Protection', ['Training And Detection', 'Can Protect The Workplace']],
};
// WHAT THE NARRATOR SAYS: THE USER'S SCRIPT, WORD FOR WORD (the narration of November 25 (4), section "Risk Prevention"). A "[pause]" is a break in the voice
// (lib/remotion/efficiencyVoice.mjs `VOICE_PAUSE`), never a word: it gives the picture the time its action takes. Change a line here or in the script box over the video
// on the page ('<id>:voice'), then make its voice (`npm run gen:voice -- --video website-risk --layout narrator`)
export const NARRATION = {
  title: 'HR risks can cause significant legal liability, and increase insurance costs',
  early: 'Detecting and resolving HR risks early is key',
  scans: 'Taskmaverick constantly scans to detect HR and operating risks',
  surveys: 'HR Surveys are automatically assigned to people, on a periodical basis [pause 0.6]',
  detect: 'When Survey answers detect HR violations, alert Tickets are triggered to management',
  delays: 'Unacceptable delays can trigger escalation alerts [pause 1]',
  guided: 'Ticket resolutions are guided step-by-step to ensure compliance with applicable laws',
  evidence: 'Managers can conduct interviews, enter notes, [pause 0.8] and collect photo and video evidence [pause 2]',
  records: 'Detailed records are maintained to evidence proper resolutions [pause 1]',
  liability: 'Maintaining detailed records minimizes future liability, and reduces insurance costs',
  deter: 'HR records can also deter bad actors from fabricating malicious accusations in the future',
  history: 'Each person\'s HR training history can be included in their records',
  combine: 'Combining HR training with HR risk detection provides an effective protection against legal liability, while also demonstrating a commitment to a clean work environment',
  conclusion: 'Proper HR and training practices improve staff retention, while also reducing risk and liability',
};
// no STEP line in this film (the CEO, 2026-12-03: "say a thing once", "start where the point is"): kept so that one added later has its flag here
export const STEP_LINES = {};

// ---- THE MOTION LOOK (lib/remotion/motionCore.mjs; Auditing Effectively's is the nearest model). The layout 'narrator-motion' is the narrator's film, the same words and
// voice, told the reference's way wherever it is not the product at work (`motionLook`, at the end of `build`) ----
export const MOTION_LAYOUT = 'narrator-motion';
// the lens in the middle of scene 2: the camera goes into it, its blue is the next backdrop; Taskmaverick's mark stands there in scene 3, the ring turning round it
export const HUB = {x: 800, y: 372, r: 100};
// each sentence's words on the screen in the motion look: EXCERPTS OF THE NARRATOR'S OWN LINE, in his words and their order (the CEO, 2026-12-02), the part that matters
// between two `*`. Under the art or a page, one line of about 46 letters (a longer one is set on two); beside a mission, lines of about 20. A line with two parts shows the second as he gets to it
const MOTION_WORDS = {
  early: ['Detecting And Resolving HR Risks *Early*'],
  scans: ['Taskmaverick *Constantly Scans*'],
  surveys: ['*HR Surveys* Are Automatically Assigned'],
  detect: ['Survey Answers Detect *HR Violations*'],          // (one line under the art, centred: the user, 2026-12-06; they were three short lines down right of the ticket)
  delays: ['*Unacceptable Delays*'],
  guided: ['Ticket Resolutions', 'Are *Guided*', '*Step-By-Step*'],
  evidence: ['Managers Can', '*Conduct*', '*Interviews*'],
  records: ['*Detailed Records* Are Maintained'],
  liability: ['Maintaining Detailed Records *Minimizes Future Liability*'],
  deter: ['HR Records Can Also *Deter Bad Actors*'],
  history: ['Each Person\'s *HR Training History*'],
  combine: ['Combining *HR Training* With *HR Risk Detection*'],
};
const MOTION_EM = {title: ['Legal', 'Liability', 'Insurance', 'Costs'], conclusion: ['Staff', 'Retention', 'Risk', 'Liability']};

// ---- THE PEOPLE, THE MISSIONS, THE CASE ----
export const PERSON = {name: 'Ben R', key: 'ben', avatar: '/avatars/03.png'};
export const MANAGER = {name: 'Dan K', key: 'dan', avatar: '/avatars/05.png'};
// everyone the survey is assigned to (Ben R first: the film follows his)
export const TEAM = [{key: 'ben', name: 'Ben R'}, {key: 'anna', name: 'Anna F'}, {key: 'carla', name: 'Carla M'}, {key: 'leo', name: 'Leo T'}];
// the months it comes back (the report's own four surveys: components/sections/RiskStage.jsx `TAKEN`: 06/23 to 09/23)
export const MONTHS = ['Jun 23', 'Jul 23', 'Aug 23', 'Sep 23'];
// 3 · the four missions round the mark: HR at its left, operations at its right; `turn`: the order the ring gets to them
const SK = 1.2, SW = CARD.w * SK, SH = CARD.h * SK, SGAP = 156, SROW = 18;
export const SCAN = {x: HUB.x, y: HUB.y, r: 92, k: SK, w: SW, h: SH};
export const SCAN_CARDS = [
  {id: 'survey', kind: 'Survey', points: 10, title: 'Discrimination Survey', x: HUB.x - SGAP - SW, y: HUB.y - SROW - SH, turn: 0, hr: true},
  {id: 'audit', kind: 'Audit', points: 25, title: 'Workplace Safety Audit', x: HUB.x + SGAP, y: HUB.y - SROW - SH, turn: 1, hr: false},
  {id: 'check', kind: 'Checklist', points: 25, title: 'Closing Checklist', x: HUB.x + SGAP, y: HUB.y + SROW, turn: 2, hr: false},
  {id: 'harass', kind: 'Survey', points: 10, title: 'Harassment Survey', x: HUB.x - SGAP - SW, y: HUB.y + SROW, turn: 3, hr: true},
];
// 4 · the survey's card alone, in the middle, bigger; the people under it (`face` px, a `slot` each, `stem` under the card); its months under them
// (the coordinator, 2026-12-05: "bigger, the group centred" in the room over the words: the card 2.1 times the board's, from y 68 to 674 of the 744 px over the band)
export const ONE = (() => { const k = 2.1, w = CARD.w * k, h = CARD.h * k, y = 68; return {k, w, h, x: Math.round((CUT_W - w) / 2), y, y0: 245, face: 120, slot: 200, stem: 66, monthsY: 604, monthsK: 1.4}; })(); // (`y0`: the card while it is alone, in the middle of the room; it goes up to `y` as its people come)
// 5 to 8 · the opened mission at the left, as big as the films' phone, what it raises at its right (Training Innovation's audit: `AUDIT_AT`, the same numbers); the alert
// ticket 1.3 times the board's card, level with the Yes that raised it (`yes`: about where that is before the picture measures it); the words at the right
export const A = AUDIT_AT;
export const TK = {k: 1.3, w: CARD.w * 1.3, h: CARD.ticket * 1.3, x: AUDIT_AT.card.x, pad: 12, yes: 356, min: 150};
export const PAN = TK.x - A.x; // the camera's pan: the ticket takes the mission's place, its escalation the ticket's
// (the motion look, its words down and centred: the opened survey is ALONE IN THE MIDDLE while it is answered, `MID_X` px right of its place, and glides left to it once
// the Yes is pressed, the ticket popping at its right as it lands (Requesting Maintenance's way: a panel that stays open glides left as what it raises pops). With the
// words under the art the survey stood at the left of an empty picture for three seconds: 2026-12-06)
export const MID_X = Math.round((CUT_W - A.w) / 2) - A.x, TO_LEFT = {wait: 0.1, dur: 0.5};
export const WORDS = {x: A.card.x, mid: Math.round(CUT_H / 2), down: TEST_WORDS.down, bottom: TEST_WORDS.bottom};
// 5 · the survey has three questions: its box is as wide as the films' opened missions and only as tall as its page (`h`: the phone's px), in the middle of the picture's height
export const SURVEY_BOX = (() => { const h = 430; return {h, y: Math.round(CUT_H / 2 - (h * AUDIT_AT.k) / 2)}; })();
export const FACE_AT = {dx: -(78 + 24), dy: 14, s: 78}; // whose mission it is: a face and a name at its top left corner (from the mission's own corner)
// the alert Ticket (Risk & Liability's own) and its escalation
export const ALERT = {kind: 'Ticket', title: 'Discrimination Alert', responses: 1, response: 'Have you witnessed any discrimination? Yes.', location: 'Main Street - Human Resources', date: '09-23-26', time: '09:14 AM', board: 'Human Resources'};
export const ESC = {kind: 'Ticket', title: 'Escalation Alert', responses: 1, response: 'The Discrimination Alert was not answered in time.', location: 'Main Street - Senior Management', date: '09-23-26', time: '10:14 AM', board: 'Senior Management'};
// what Ben R answered in the survey, where it is not No (the report shows it)
export const ANSWERED = {q2: 'Yes'};
// THE EVIDENCE'S TWO PICTURES, each path in ONE place: `EVIDENCE.photo` (the photo evidence of scene 8) and `EVIDENCE.video` (the video statement's picture, in the
// viewfinder then under the play button). Both are the film's own 16:9 photographs (ChatGPT's, 1672 x 941, the main session's of 2026-12-05; in the render project's
// public/ too), shown whole: a torn lined note under a red pin on a cork board; a man in a light blue shirt at a meeting-room table giving his statement to the camera
export const EVIDENCE = {photo: '/storyboard-art/rp-evidence-note.jpg', video: '/storyboard-art/rp-statement.jpg'};
// 7, 8 · the ticket's resolution, a guided mission: its instructions, three steps, the interview's notes, a photo, a video statement. `scroll`: where its page stands
// (px down it, the product's `MissionPanel` numbers): at first; once the third step is to be answered; with the photo; with the viewfinder; with the video attached
export const RES = {
  title: 'Discrimination Alert', location: 'Main Street / Human Resources', who: 'Dan K', date: '09-23-26 09:14 AM', brief: 'Follow each step, as the law requires.',
  steps: [['s1', 'Did you meet the employee in private?'], ['s2', 'Did you notify Human Resources?'], ['s3', 'Did you interview the witnesses?']],
  note: {id: 'note', q: 'Interview notes', text: 'Two witnesses confirm the remarks.'},
  photo: {id: 'photo', q: 'Add photo evidence', file: 'Photo 9/23/2026 at 10:27:41 AM.jpg'},
  video: {id: 'video', q: 'Record a video statement', file: 'Video 9/23/2026 at 10:30:08 AM.mp4'},
  scroll: [0, 118, 270, 394, 422],
};
// 9 to 13 · the report: a web page, edge to edge, from the picture's top to the band of the words (its straight edge, y 744). Once the survey is open the list goes up by
// whole rows (`LIST_ROW` px each), as many as it takes for the resolution's record to be seen whole (the picture measures it: `web.up` is how far of that, 0 to 1)
export const BOARD = {w: CUT_W, h: 744};
export const LIST_ROW = 37;
// the resolution's record under the survey's answers: the alert, who closed it and when; its statements, as the Data Board lists a mission's
export const RECORD = {ticket: 'Discrimination Alert', type: 'Ticket', by: 'Dan K', closed: '09/23/2026, 10:31 AM',
  rows: [['1. Did you meet the employee in private?', 'Yes', 'Yes / No', '09/23/2026, 10:21 AM'], ['2. Did you notify Human Resources?', 'Yes', 'Yes / No', '09/23/2026, 10:22 AM'],
    ['3. Did you interview the witnesses?', 'Yes', 'Yes / No', '09/23/2026, 10:24 AM'], ['4. Interview notes', 'Two witnesses confirm the remarks.', 'Text', '09/23/2026, 10:27 AM'],
    ['5. Evidence', null, 'Media', '09/23/2026, 10:30 AM']]};

const GO = CURSOR.go + CURSOR.lead; // from where the cursor sets off to its click
const PRESS = 0.5, TAP = 0.3;       // a card seen pressed; an answer
const SEEN = 0.8;                   // a mission's type is outlined this long
const POST = 0.2;                   // the four missions, one after the other, as the ring gets to them
const GROW = 0.6;                   // the ticket's card grows into its resolution
const RATE = 2400;                  // the ticket's timer once it is late: orange in three quarters of a second, red in a second and a half (sectionCore `agingOf`)
const NOTE_TIME = 1.0, REC = 1.5;   // the notes being typed; the video statement being recorded (plan seconds)

// what the cursor presses and what is outlined: `tg(layer, key)`: a name in a layer of the art
const P = {
  kind: id => `${tg('cards', id)} .chip-kind`,                          // a mission's TYPE on its card
  openKind: layer => on(layer, '.rc-wm-full .iq2-m > .iq2-m-head > b'), // an OPENED mission's type: its header says it (Training Innovation's)
  no1: tg('survey', 'no-q1'), yes2: tg('survey', 'yes-q2'),
  ticket: tg('chain', 'alert'), escalation: tg('chain', 'escalation'),
  brief: tg('res', 'instructions'), yes: id => tg('res', `yes-${id}`), field: tg('res', 'field-note'), addPhoto: tg('res', 'add-photo-photo'), addVideo: tg('res', 'add-video-video'),
  person: tg('web', 'person-ben'), survey0: tg('web', 'survey-0'), record: tg('web', 'record'), given: tg('web', 'answers-given'), times: tg('web', 'record-times'), proof: tg('web', 'record-evidence'),
  surveysNames: tg('web', 'surveys-names'), trainingsNames: tg('web', 'trainings-names'), block: tg('web', 'person-block-ben'),
};

// where the narrator gets to a word of his line, as a share of the `seconds` the line takes (Training Innovation's `saidShare`: lib/remotion/efficiencyVoice.mjs `voiceClock`);
// no line, or no such word: `or`
function saidShare(c, word, or = 0.5, seconds = 0, measured = null, nth = 1) {
  if (!c.voice) return or;
  const said = voiceClock(c.voice, seconds, {comma: SAID.comma, stop: SAID.stop, measured}), x = said.items.filter(i => i.w && i.w.toLowerCase().replace(/[^a-z-]/g, '').startsWith(word))[nth - 1];
  return x ? x.from / said.seconds : or;
}

// ---- the cut, made from its words ----
// words: {key: text} (lib/remotion/cutWords.mjs). `layout`: none (the film told with its own words), 'narrator' (the narrator says the user's script) or `MOTION_LAYOUT`.
// -> the cut: its beats (`B`), its words, its length, and what follows the time (`stateAt`, `marksAt`, `cursorAt`, `artAt` ...)
function build(words, {layout = null} = {}) {
  // (NO LULL BETWEEN TWO STATEMENTS in the motion look: cutCore `TIGHT`, the CEO's review of 2026-12-03)
  const voicing = voiceOf(RISK_WEB_CUT_ID, layout, NARRATION), st = story(words, {title: TITLE_WORDS, slide: true, ...voicing, tight: layout === MOTION_LAYOUT ? TIGHT : null}), {B} = st;
  const motion = layout === MOTION_LAYOUT; // (the motion look: `motionLook`, at the end)
  const OUT = motion ? 0.22 : XF;          // (how long a screen takes to go: in the motion look it is gone before the camera's cut to the next one)
  const {hand, click, leave, finish: handDone} = cursorPlan();
  const {say, next, last, acted, read} = tellers(st, SAYS);
  // how long a sentence's action can take for it to be played at its own speed and end on the narrator's last word (cutCore `FIT`): his line's seconds; none: `min`
  const paceOf = (c, min) => (c.voice ? Math.max(min, cutVoiceSeconds(voicing.voice, c.id, c.voice) - FIT.early - FIT.lead) : min);
  const lineOf = c => (c.voice ? cutVoiceSeconds(voicing.voice, c.id, c.voice) : 0), foundIn = c => (c.voice ? cutVoiceMeasured(voicing.voice, c.id, c.voice) : null); // (its pauses and its words as measured in his audio)
  // the second the narrator gets to `word` in sentence `c` whose action takes `own` s (none said: `or` of the way); `nth`: the word's nth time in the line
  const saidAt = (c, own, word, or, nth = 1) => c.written + saidShare(c, word, or, lineOf(c), foundIn(c), nth) * own;
  // the second the narrator SAYS `word` of `c` (his voice's own clock, from his first word: what a drawn scene of the motion look goes by)
  const heard = (c, word, or, nth = 1) => c.white + saidShare(c, word, or, lineOf(c), foundIn(c), nth) * (lineOf(c) || Math.max(1, c.until - c.white));
  // a click that lands at `at` (once the cursor can be there: never before `after`)
  const clickAt = (at, target, after = -Infinity) => click(Math.max(at, after) - GO, target);
  const mark = st.mark;
  // the words at the mission's right, in the middle of the picture's height; DOWN RIGHT of it, what it raises over them (Dynamic Testing's way)
  const beside = () => ({beside: {x: WORDS.x, y: WORDS.mid, moveAt: null, follow: null}});
  // (THE MOTION LOOK: these words are DOWN AND CENTRED under the art, as every other scene's key words, never tucked down right of the ticket: the user, 2026-12-06, with a
  // picture of "Alert Tickets / Are Triggered / To Management" under the ticket: "in scenes like this, I would prefer if text is down and centered". The other tellings keep them down right)
  const downRight = () => (motion ? {} : {beside: {x: WORDS.x, y: WORDS.down, moveAt: null, follow: null, down: true}});
  // a line that introduces what follows: a title in the middle, nothing under it
  const titled = (id, at) => { const c = st.say(id, '', INTRO_TITLES[id], at); c.closing = true; read(c); return c; };
  // the title is there from the first frame, its words underlined as the narrator reads it
  st.title.still = true;
  B.mark = 0.9;

  // 2 · a title in the middle: what matters
  const early = titled('early', B.titleOut + 0.25);
  if (motion) early.closing = false; // (the motion look: not a title, a drawn scene with its key words under it: the risks found and resolved early)

  // 3 · "Taskmaverick constantly scans to detect HR and operating risks": its mark in the middle, a ring turning round it; "constantly": the four missions are posted one
  // after the other as the ring gets to them; "HR": the two surveys' types; "operating": the audit's and the checklist's
  const scans = say('scans', next(early));
  const s0 = paceOf(scans, 3.6);
  B.scan = motion ? scans.at : scans.at - 0.3; // (NO EMPTY PICTURE: the mark is already coming as the words start; the motion look: the camera lands in the lens's blue at `scans.at`)
  const post0 = Math.max(B.scan + 0.45, saidAt(scans, s0, 'constantly', 0.2) - 0.15);
  B.posts = SCAN_CARDS.map((_, i) => post0 + i * POST); // (by `turn`)
  B.hr = Math.max(B.posts.at(-1) + POPS + 0.15, saidAt(scans, s0, 'hr', 0.62) - 0.1);
  B.ops = Math.max(B.hr + 0.45, saidAt(scans, s0, 'operating', 0.74) - 0.1);
  acted(scans, Math.max(scans.written + s0, B.ops + 0.8));
  for (const c of SCAN_CARDS) mark(c.hr ? B.hr : B.ops, scans.until, [P.kind(c.id)], 5);

  // 4 · "HR Surveys are automatically assigned to people, on a periodical basis": the survey's card glides to the middle and grows, the others go; its type outlined;
  // "assigned to people": the four people come out under it, one after the other; "periodical": its months light one after the other
  const surveys = say('surveys', next(scans));
  const v0 = paceOf(surveys, 4.4);
  B.one = surveys.at;
  B.kind = Math.max(B.one + M + 0.05, surveys.written - 0.1);
  B.people = TEAM.map((_, i) => Math.max(B.kind + 0.55, saidAt(surveys, v0, 'assigned', 0.42) - 0.1) + i * 0.16);
  B.lift = B.people[0] - 0.6; // (the card alone stands in the middle of the room; it goes up as its people come out under it)
  B.period = Math.max(B.people.at(-1) + 0.45, saidAt(surveys, v0, 'periodical', 0.8) - 0.35);
  B.months = MONTHS.map((_, i) => B.period + 0.3 + i * 0.28);
  acted(surveys, Math.max(surveys.written + v0, B.months.at(-1) + 0.6));
  mark(B.kind, B.people[0] - 0.1, [P.kind('survey')], 5);
  B.cardsOut = st.until(surveys); // (its art goes with its words: one screen at a time)

  // 5 · "When Survey answers detect HR violations, alert Tickets are triggered to management": Ben R's survey is ALREADY OPEN, its header's type outlined; "answers": No
  // to the first question; "violations": Yes to the second, the answer that raises the alert; "alert Tickets": the ticket pops at its right, level with that Yes, an
  // arrow; "management": the manager's section over it, the ticket outlined
  const detect = say('detect', next(surveys), downRight());
  const d0 = paceOf(detect, 5.2);
  B.survey = detect.at - 0.4; // (NO EMPTY PICTURE, the coordinator, 2026-12-05: the next screen is ALREADY coming as the words start)
  B.cardsGo = Math.min(B.cardsOut, B.survey - (motion ? OUT + 0.02 : XF)); // (ONE SCREEN AT A TIME: the survey's card and its people go in the 0.4 s before the opened survey comes)
  B.surveyKind = Math.max(B.survey + XF + 0.25, detect.at + 0.35);
  B.no = clickAt(Math.max(detect.written + GO, B.surveyKind + 0.45 + GO, saidAt(detect, d0, 'answers', 0.2)), P.no1);
  B.yes = clickAt(Math.max(B.no + GO + 0.1, saidAt(detect, d0, 'violations', 0.42)), P.yes2);
  leave();
  B.toLeft = B.yes + TO_LEFT.wait; // (the motion look: the survey glides from the middle to its place, the Yes pressed)
  B.ticket = Math.max(B.yes + (motion ? TO_LEFT.wait + TO_LEFT.dur + 0.02 : 0.3), saidAt(detect, d0, 'alert', 0.52) - 0.1); // (the motion look: the ticket pops once the survey has landed: its arrow starts at the survey's place)
  B.mgmt = Math.max(B.ticket + POPS + 0.3, saidAt(detect, d0, 'management', 0.9) - 0.25);
  acted(detect, Math.max(detect.written + d0, B.mgmt + 0.8));
  mark(B.surveyKind, Math.min(B.surveyKind + SEEN + 0.4, B.no - 0.15), [P.openKind('survey')], 4);
  mark(B.mgmt, detect.until, [P.ticket], 6);

  // 6 · "Unacceptable delays can trigger escalation alerts": the ticket's timer runs away, orange, then red; the camera pans right, the survey off to the left; the
  // Escalation Alert pops at the ticket's right, an arrow between the two; outlined at "escalation"
  const delays = say('delays', next(detect), downRight());
  const y0 = paceOf(delays, 4.0);
  B.tick = Math.max(delays.at + 0.25, delays.written - 0.25);
  const age = agingOf({real: st.realAt, pop: B.ticket, tick: B.tick, rate: RATE});
  B.orange = age.orange; B.red = age.red;
  B.pan = Math.max(B.red + 0.3, saidAt(delays, y0, 'trigger', 0.5) - 0.5);
  B.esc = B.pan + M * 0.6;
  B.escOn = Math.max(B.esc + POPS + 0.3, saidAt(delays, y0, 'escalation', 0.72));
  acted(delays, Math.max(delays.written + y0, B.escOn + 0.8));
  mark(B.escOn, delays.until - 0.25, [P.escalation], 6);
  B.chainOut = st.until(delays); // (the escalation, the arrows and the sections go with the words; the ticket stays: it is what opens)

  // 7 · "Ticket resolutions are guided step-by-step to ensure compliance with applicable laws": THE TICKET IS ITS CARD FIRST, under its section; the cursor PRESSES it as
  // the line's first words are said and the card grows into its resolution from the click (the coordinator, 2026-12-05: "a mission is its CARD first, then the cursor
  // presses it, then it opens"; no line of its own); its header's type outlined; "guided": its instructions, outlined; "step-by-step": the first step answered;
  // "compliance": the second
  const guided = say('guided', next(delays), beside());
  const g0 = paceOf(guided, 5.0);
  B.open = clickAt(guided.at + GO + 0.05, P.ticket); // (the hand sets off as the words come)
  B.chainGo = Math.min(B.chainOut, B.open - 0.32);   // (the escalation and the arrows have gone before the ticket is pressed; the ticket stays, under its section)
  B.resKind = B.open + GROW * 0.85;
  B.brief = Math.max(B.resKind + 0.95, saidAt(guided, g0, 'guided', 0.3) - 0.1);
  B.step1 = clickAt(Math.max(B.open + GO + 0.1, B.brief + 0.8, saidAt(guided, g0, 'step-by-step', 0.4)), P.yes('s1'));
  B.step2 = clickAt(Math.max(B.step1 + GO + 0.1, saidAt(guided, g0, 'compliance', 0.64)), P.yes('s2'));
  leave();
  acted(guided, Math.max(guided.written + g0, B.step2 + 0.7));
  mark(B.resKind, B.brief - 0.05, [P.openKind('res')], 4);
  mark(B.brief, B.step1 - 0.2, [P.brief], 5);

  // 8 · "Managers can conduct interviews, enter notes, and collect photo and video evidence": the page goes up to what is left; "interviews": the third step; "notes":
  // its field pressed, the notes typed; "photo": Add photo, the picture (the page goes up with it, the hand after); "video": Add video, the viewfinder records, then the
  // blue play button
  const evidence = say('evidence', next(guided), beside());
  const e0 = paceOf(evidence, 8.4);
  B.up1 = evidence.at;
  B.step3 = clickAt(Math.max(evidence.written + GO, B.up1 + M + 0.2, saidAt(evidence, e0, 'interviews', 0.22)), P.yes('s3'));
  B.note = clickAt(Math.max(B.step3 + GO + 0.1, saidAt(evidence, e0, 'notes', 0.36) - 0.15), P.field);
  B.typed = B.note + 0.12;
  B.addPhoto = clickAt(Math.max(B.typed + NOTE_TIME + 0.15, B.note + GO + 0.1, saidAt(evidence, e0, 'photo', 0.62) - 0.1), P.addPhoto);
  B.up2 = B.addPhoto + 0.05;
  B.addVideo = clickAt(Math.max(B.up2 + M * 0.6 + GO, saidAt(evidence, e0, 'video', 0.72) - 0.1), P.addVideo);
  B.up3 = B.addVideo + 0.05;
  B.attached = B.addVideo + 0.1 + REC;
  leave();
  acted(evidence, Math.max(evidence.written + e0, B.attached + 1.2));
  B.resOut = st.until(evidence);

  // 9 · "Detailed records are maintained to evidence proper resolutions": the report comes, edge to edge; "records": the cursor opens Ben R; "maintained": his survey
  // of 09/23, its answers and, under them, the alert's resolution; "evidence proper resolutions": that record outlined, whole
  const records = say('records', next(evidence));
  const r0 = paceOf(records, 4.0);
  B.web = records.at - 0.4;                    // (NO EMPTY PICTURE: the report is already coming as the words start)
  B.resGo = Math.min(B.resOut, B.web - (motion ? OUT + 0.02 : XF));    // (the resolution goes in the 0.4 s before it)
  B.openBen = clickAt(Math.max(records.written + GO, B.web + 1.6, saidAt(records, r0, 'records', 0.16)), P.person); // (the mobile film: its card is there 1.3 s after the page)
  B.openSurvey = clickAt(Math.max(B.openBen + GO + 0.15, saidAt(records, r0, 'maintained', 0.38)), P.survey0);
  leave();
  B.listUp = B.openSurvey + 0.05;
  B.record = Math.max(B.openSurvey + M + 0.15, saidAt(records, r0, 'evidence', 0.6));
  acted(records, Math.max(records.written + r0, B.record + 1.0));
  mark(B.record, records.until, [P.record], 4);

  // 10 · "Maintaining detailed records minimizes future liability, and reduces insurance costs". The motion look draws it (`MotionRecords`); the other tellings stay on
  // the report: what was answered ("detailed records"), then when the resolution was performed ("liability")
  const liability = say('liability', next(records));
  const l0 = paceOf(liability, 5.0);
  B.given = Math.max(liability.written, saidAt(liability, l0, 'detailed', 0.14) - 0.1);
  B.times = Math.max(B.given + 0.9, saidAt(liability, l0, 'liability', 0.5) - 0.2);
  acted(liability, Math.max(liability.written + l0, B.times + 1.0));
  if (!motion) { mark(B.given, B.times - 0.15, [P.given], 5); mark(B.times, liability.until, [P.times], 4); }

  // 11 · "HR records can also deter bad actors from fabricating malicious accusations in the future". The motion look: the same drawn scene goes on; the other
  // tellings: the resolution's evidence, outlined
  const deter = say('deter', next(liability));
  const t0 = paceOf(deter, 5.2);
  B.proof = Math.max(deter.written, saidAt(deter, t0, 'deter', 0.32) - 0.2);
  acted(deter, Math.max(deter.written + t0, B.proof + 1.2));
  if (!motion) mark(B.proof, deter.until, [P.proof], 5);

  // 12 · "Each person's HR training history can be included in their records": the survey folds, the list comes back; "training history": his trainings' names
  const history = say('history', next(deter));
  const h0 = paceOf(history, 3.6);
  B.fold = history.at - 0.3;
  B.trained = Math.max(history.written, B.fold + M + 0.1, saidAt(history, h0, 'training', 0.3) - 0.1);
  acted(history, Math.max(history.written + h0, B.trained + 1.0));
  mark(B.trained, history.until, [P.trainingsNames], 5);

  // 13 · "Combining HR training with HR risk detection provides an effective protection against legal liability, while also demonstrating a commitment to a clean work
  // environment". The motion look draws it (`MotionShield`); the other tellings: his trainings, his surveys, then his whole record
  const combine = say('combine', next(history));
  const c0 = paceOf(combine, 9.5);
  B.both = [Math.max(combine.written, saidAt(combine, c0, 'training', 0.12) - 0.15)];
  B.both.push(Math.max(B.both[0] + 0.6, saidAt(combine, c0, 'detection', 0.3) - 0.4));
  B.whole = Math.max(B.both[1] + 1.2, saidAt(combine, c0, 'commitment', 0.76) - 0.2);
  acted(combine, Math.max(combine.written + c0, B.whole + 1.2));
  if (!motion) { mark(B.both[0], B.whole - 0.2, [P.trainingsNames], 5); mark(B.both[1], B.whole - 0.2, [P.surveysNames], 5); mark(B.whole, combine.until, [P.block], 2); }

  // 14 · THE CLOSING TITLE (the script's last line): the picture goes with the words before it, and the title is typed in the middle as the opening one is
  B.artOut = st.until(combine);
  const conclusion = st.say('conclusion', '', CLOSING_WORDS, next(combine) + 0.25);
  conclusion.closing = true;
  conclusion.stays = true;
  read(conclusion);
  B.end = last(conclusion); // (with the titles added after the film's last sentence)
  B.total = B.end - 0.15;   // (the film's last frame is before these words would have gone)
  // the motion look: the report is out of the picture while a drawn scene is on (10, 11 and 13), and comes back for the trainings (12)
  B.pageOut = liability.at - 0.4; B.web2 = motion ? history.at - 0.1 : history.at; B.page2Out = combine.at - 0.4;

  if (motion) for (const c of st.captions) if (MOTION_WORDS[c.id]) { c.original.key = MOTION_WORDS[c.id]; c.key = c.key ?? MOTION_WORDS[c.id]; }
  const told = st.finish();
  // (the motion look: the art is there from the first frame, the drawing round the opening title is in it)
  told.artAt = t => ({op: (motion ? 1 : prog(t, B.scan - 0.1, TR)) * (1 - prog(t, B.artOut, TR)), x: 0, y: 0});
  // the band's color: under the words that are in the band (the four missions, the survey's card, the report); none while the words are at a mission's right
  const band = (t, from, to) => prog(t, from, M) * (1 - prog(t, to, M));
  told.shadeAt = t => band(t, B.scan, B.cardsOut) + band(t, B.web, B.artOut);
  // the words down right of the mission stand with their bottom level with the mission's (Dynamic Testing's)
  told.besideAt = c => (c.beside?.down ? {bottom: WORDS.bottom} : null);
  const cursorAt = handDone();
  const during = (t, at, d = PRESS) => t >= at && t < at + d;
  const after = (t, at) => clamp((popped(t, at) - 0.4) / 0.6); // (an arrow comes after the card it goes to)
  // where the resolution's page stands: it goes up with what is added (`RES.scroll`), each time in `M` s
  const UPS = () => [[B.up1, RES.scroll[1]], [B.up2, RES.scroll[2]], [B.up3, RES.scroll[3]], [B.attached, RES.scroll[4]]];
  const scrollAt = t => { let from = RES.scroll[0], to = from, p = 1; for (const [at, y] of UPS()) if (t >= at) { from = to; to = y; p = prog(t, at, M); } return {from, to, p}; };

  // ---- what the picture shows at `t` ----
  function stateAt(t) {
    const since = at => Math.max(0, told.since(t, at));
    // 3 · the mark and its ring; the four missions. 4 · the survey's card alone, bigger, in the middle; its people; its months
    const g = prog(t, B.one, M), lift = prog(t, B.lift, 0.5), scanOp = prog(t, B.scan, motion ? 0.15 : XF) * (1 - prog(t, B.one, 0.3));
    const scan = scanOp <= 0.001 ? null : {op: scanOp, pop: popped(t, B.scan + 0.05), turn: since(B.scan) * 150, found: SCAN_CARDS.map(c => prog(t, B.posts[c.turn], 0.3))};
    const cards = t < B.posts[0] || t > B.cardsGo + XF ? [] : SCAN_CARDS.map(c => {
      const at = B.posts[c.turn], one = c.id === 'survey', op = one ? 1 - prog(t, B.cardsGo, OUT) : 1 - prog(t, B.one, 0.3);
      if (t < at || op <= 0.001) return null;
      return {id: c.id, x: one ? mix(c.x, ONE.x, g) : c.x, y: one ? mix(c.y, mix(ONE.y0, ONE.y, lift), g) : c.y, k: one ? mix(SCAN.k, ONE.k, g) : SCAN.k, pop: popped(t, at), op, moving: one && ((g > 0 && g < 1) || (lift > 0 && lift < 1)), g: one ? g : 0,
        mission: {kind: c.kind, title: c.title, points: c.points, date: '09-23-26', time: '09:00 AM', pill: clock(since(at)), tone: 'green', who: null, exec: null}};
    }).filter(Boolean);
    const one = t < B.one || t > B.cardsGo + XF ? null : {op: 1 - prog(t, B.cardsGo, OUT), stem: prog(t, B.people[0] - 0.1, 0.3), people: TEAM.map((p, i) => ({...p, pop: popped(t, B.people[i])})),
      period: popped(t, B.period), months: B.months.map(at => popped(t, at)), lit: B.months.filter(at => t >= at).length};
    // 5, 6 · the survey, open; the ticket it raises, its timer running away; the camera's pan; the escalation. Everything but the ticket goes with the sixth sentence's words
    const cam = prog(t, B.pan, M), away = 1 - prog(t, B.chainGo, 0.3);
    const survey = t < B.survey || t > B.open + GROW ? null : {op: prog(t, B.survey, motion ? 0.22 : XF) * (1 - cam) * away, x: -PAN * cam + (motion ? MID_X * (1 - prog(t, B.toLeft, TO_LEFT.dur)) : 0), answers: {q1: t >= B.no ? 'no' : null, q2: t >= B.yes ? 'yes' : null}, timer: clock(752 + since(B.survey))};
    const secs = age.seconds(t);
    const chain = t < B.ticket || t > B.open + GROW ? null : {x: -PAN * cam, cam, away,
      ticket: {pop: popped(t, B.ticket), op: 1 - prog(t, B.open, GROW * 0.45), pill: clock(secs), tone: age.tone(secs), pillPop: age.pillPop(t)},
      arrow: after(t, B.ticket) * (1 - cam) * away, manager: prog(t, B.mgmt - 0.15, 0.3), // (its section stays over the ticket until it is pressed: it goes with the card)
      esc: t < B.esc ? null : {pop: popped(t, B.esc), pill: clock(since(B.esc)), arrow: after(t, B.esc) * away, manager: prog(t, B.esc + POPS, 0.3) * away, op: away}};
    // 7, 8 · the ticket's resolution: it grows out of the ticket's card; its steps, its notes, its photo, its video statement in the viewfinder; its page going up
    const resOut = prog(t, B.resGo, OUT);
    const video = t < B.addVideo ? 'ask' : t < B.attached ? 'rec' : 'done';
    const res = t < B.open || resOut >= 1 ? null : {op: 1 - resOut, grow: prog(t, B.open, GROW), face: prog(t, B.open + GROW * 0.6, 0.3),
      steps: [B.step1, B.step2, B.step3].filter(at => t >= at).length, note: t < B.typed ? '' : RES.note.text.slice(0, Math.max(1, Math.round(RES.note.text.length * clamp((t - B.typed) / NOTE_TIME)))),
      photo: t >= B.addPhoto ? 'done' : 'ask', video, shot: {push: clamp((t - B.addVideo) / (REC + 0.6)), play: prog(t, B.attached, 0.35), rec: since(B.addVideo + 0.1)}, scroll: scrollAt(t)};
    // 9 to 13 · the report: Ben R's row opening (`open[0]`), his survey (`open[1]`, folded again for his trainings), the list a row up while the survey is open
    const webOp = motion ? prog(t, B.web, 0.2) * (1 - prog(t, B.pageOut, 0.3)) + prog(t, B.web2, XF) * (1 - prog(t, B.page2Out, 0.3)) : prog(t, B.web, XF) * (1 - prog(t, B.artOut, TR));
    const web = webOp <= 0.001 ? null : {op: webOp, open: [prog(t, B.openBen, M), prog(t, B.openSurvey, M) * (1 - prog(t, B.fold, M))], up: prog(t, B.listUp, M) - prog(t, B.fold, M), age: since(B.web)};
    return {scan, cards, one, survey, chain, res, web, cam};
  }
  const drawn = motion ? motionScenes() : null;
  return {
    words, layout, fps: CUT_FPS, B, captions: st.captions, scenes: [], marks: st.marks, hand, title: st.title, ui: st.ui, seconds: told.realAt(B.total), frames: Math.ceil(told.realAt(B.total) * CUT_FPS),
    ...told, cursorAt, stateAt,
    // (the motion look: no band, the sentences' key words drawn its way, captions for the voice, and what it needs: `motionLook`)
    look: motion ? {keywords: true, captions: true, motion: motionLook(drawn)} : null,
    // its drawn scenes, each a clip of its own on the page (lib/storyboardIllustrations.mjs): plan seconds
    illustrations: motion ? [{id: 'risks', from: 0, to: drawn.risks.out + 0.3}, {id: 'early', from: drawn.early.from, to: drawn.early.out},
      {id: 'records', from: drawn.records.from, to: drawn.records.gone}, {id: 'shield', from: drawn.shield.from, to: drawn.shield.gone}] : [],
  };

  // ---- THE MOTION LOOK OF THIS FILM (`MOTION_LAYOUT`; lib/remotion/motionCore.mjs) ----
  // the beats of its drawn scenes (components/remotion/RiskWebMotion.jsx), each at the narrator's own words:
  //   risks     round the opening title, no words: five people pop over it (`tiles`); "risks ... cause": a red flag on one after the other (`flags`); "legal liability": a
  //             gavel under the title, at its left, red rings out of it (`legal`); "insurance costs": a bill at its right whose bars grow (`cost`). It goes with the title
  //   early     "Detecting and resolving HR risks early is key": a blue lens pops in the middle (`hub`); six risks fly out of it, each a ghost nobody has seen yet
  //             (`pills`); "detecting": the lens's beam goes round and finds each, which turns solid, flagged red (`finds`); "resolving": each is checked green
  //             (`checks`); "early": the lens becomes a clock whose hand has hardly moved (`clock`); the camera goes into it (`push`), its blue is the next backdrop
  //   records   lines 10 and 11, one scene: the records pop in a fan (`cards`); "minimizes future liability": the first gauge comes down (`down[0]`); "reduces insurance
  //             costs": the second (`down[1]`); line 11: "bad actors": a false accusation comes at the records (`claim`); "fabricating": their time stamps light and it
  //             breaks on them (`hit`), gray, falling
  //   shield    line 13: "Combining": the two come in from their sides (`cards`); "HR training": his lessons are counted on the first; "HR risk detection": the surveys
  //             on record on the second (`counts`); "effective protection": a line out of each to the middle, where the shield stands (`join`); "legal liability": a
  //             lawsuit, then a false accusation, break on it (`hits`); "demonstrating a commitment to a clean work environment": the team under it, a person at a time, a green check on each (`team`)
  function motionScenes() {
    const pushAt = scans.at - 0.5;
    const ts = told.titleSaid, word = (i, or) => (ts ? ts.from + (ts.starts?.[i] ?? or * ts.seconds) : or * B.titleOut); // (the second the narrator says the title's word `i`)
    const flag0 = Math.max(0.75, word(1, 0.12) - 0.05), legal = Math.max(flag0 + 0.8, word(5, 0.5) - 0.2), cost = Math.max(legal + 0.7, word(8, 0.76) - 0.2);
    const risks = {from: 0, tiles: [0, 1, 2, 3, 4].map(i => 0.2 + i * 0.09), flags: [0, 1, 2, 3, 4].map(i => flag0 + i * 0.16), legal, cost, out: B.titleOut};
    const hub = early.at + 0.05, first = Math.max(hub + 0.3, early.at + 0.35), pills = [0, 1, 2, 3, 4, 5].map(i => first + i * 0.1);
    const find0 = Math.max(pills.at(-1) + 0.3, heard(early, 'detecting', 0.02) + 0.35), finds = pills.map((_, i) => find0 + i * 0.12);
    const check0 = Math.max(finds.at(-1) + 0.2, heard(early, 'resolving', 0.3) + 0.1), checks = pills.map((_, i) => check0 + i * 0.11);
    const clockAt = Math.min(pushAt - 0.9, Math.max(checks.at(-1) + 0.25, heard(early, 'early', 0.72) - 0.15));
    const rFrom = liability.at - 0.25, rOut = st.until(deter);
    const down = [Math.max(rFrom + 1.2, heard(liability, 'minimizes', 0.36) - 0.1), Math.max(rFrom + 2.2, heard(liability, 'reduces', 0.72) - 0.1)];
    const claim = Math.max(deter.at + 0.3, heard(deter, 'bad', 0.34) - 0.35), hit = Math.max(claim + 1.0, heard(deter, 'fabricating', 0.52) + 0.1);
    const sFrom = combine.at - 0.25, sOut = B.artOut;
    const sides = [sFrom + 0.05, sFrom + 0.2]; // ("Combining": the two come in from their sides at once: the backdrop is never empty)
    const train = Math.max(sides[0] + 0.5, heard(combine, 'training', 0.1) - 0.2), detectAt = Math.max(train + 0.6, heard(combine, 'detection', 0.28) - 0.3);
    const join = Math.max(detectAt + 0.9, heard(combine, 'effective', 0.4) - 0.45), hits = Math.max(join + 1.3, heard(combine, 'legal', 0.52) - 0.3);
    const team = Math.max(hits + 2.6, heard(combine, 'demonstrating', 0.68) - 0.1); // (the team comes a person at a time while its sentence is said)
    return {pushAt, risks,
      early: {from: early.at - 0.1, hub, pills, finds, checks, clock: clockAt, push: pushAt, out: pushAt + 0.5},
      records: {from: rFrom, cards: [0, 1, 2, 3].map(i => rFrom + 0.05 + i * 0.14), gauges: rFrom + 0.5, down, claim, hit, out: rOut, gone: rOut + 0.3},
      shield: {from: sFrom, cards: sides, counts: [train, detectAt], join, hits: [hits, hits + 0.75], team: [0, 1, 2, 3, 4].map(i => team + i * 0.3), out: sOut, gone: sOut + TR}};
  }
  //   tones   THE USER'S RULE OF 2026-12-03: bare white UI (a mission's card, an opened mission with no phone round it, a ticket, A WHITE CARD OF A DRAWN SCENE) is
  //           always on the BLUE. Pale for the title and the risks found early (pills round a disc); BLUE from the lens to the end of the protection's scene: every
  //           mission and ticket, the report's window, the records' cards, the two cards and the shield (what those two scenes drew for the pale is said for the blue
  //           in RiskWebMotion.css, `.is-on-blue`); pale for the closing title under the logo
  //   cams    THE CAMERA (motionCore `camAt`) on the whole stage: a slow push through each scene; INTO the lens; the report a WINDOW that rises tilted, then is pushed
  //           in to the picture's edges, where it stays while the survey and its resolution's record are opened (the record is as tall as the page: seen whole only
  //           at the page's own size); IN on his rows for his trainings (`ROWS`: the page's top left corner stays where it is)
  //   steps   a line with two parts shows the second as he gets to it, each his own words
  //   enters  the survey rises; the report comes with the camera; the resolution grows out of the ticket (the art's own)
  function motionLook(sc) {
    const mid = {x: CUT_W / 2, y: 400}, mission = {x: A.x + (DEVICE.w * A.k) / 2, y: 450}, {pushAt} = sc;
    const firstMark = at => Math.min(Infinity, ...st.marks.filter(k => k.from > at + 0.2).map(k => k.from));
    const pushIn = at => Math.max(at + 1.05, Math.min(at + 1.9, firstMark(at) - 1.0)); // a window is pushed in to the picture's edges: a second before its first outline
    const line = (at, pose, until) => ({at, pose, dur: Math.max(1.5, until - at), ease: 'line'});
    // a step of a sentence's words: `lead` s before the narrator gets to `word` (never in the sentence's first second)
    const step = (c, own, word, or, key, lead = 0.35, nth = 1) => ({at: Math.max(c.at + 0.9, saidAt(c, own, word, or, nth) - lead), key, plain: true});
    const ROWS = about(1.2, 0, 0), webIn = Math.max(B.web + 1.05, Math.min(B.web + 1.9, B.openBen - 0.4));
    const cams = [
      line(0.2, about(1.07, HUB.x, HUB.y), pushAt),
      {at: pushAt, pose: about(16, HUB.x, HUB.y), dur: 0.5, ease: 'in'},
      {at: pushAt + 0.5, pose: FULL_VIEW, dur: 0},
      line(B.scan + 0.7, about(1.04, HUB.x, HUB.y), B.one),
      {at: B.one, pose: about(1.03, 800, -640), dur: 0.3},     // (the card, its people and its months stand in the middle of the room over the key words: 20 px lower than the band's telling)
      line(B.one + 0.35, about(1.06, 800, -400), B.cardsOut),
      {at: B.survey - 0.02, pose: about(1.1, 800, 450), dur: 0}, // (the survey has three questions: a short mission, seen from closer; set while the picture is empty)
      line(B.survey, about(1.15, 800, 450), B.chainOut),         // (the same view through the pan: the art's own pan is what moves)
      {at: B.chainOut, pose: FULL_VIEW, dur: 0.3},
      line(B.open + GROW + 0.6, about(1.04, mission.x, mission.y), B.web - 0.5),
      {at: B.web - 0.5, pose: FULL_VIEW, dur: 0.3},
      {at: B.web - 0.01, pose: WINDOW_LOW, dur: 0}, {at: B.web, pose: WINDOW, dur: 1.0, ease: 'spring'}, {at: webIn, pose: FULL_VIEW, dur: 0.9},
      line(sc.records.from + 0.6, about(1.04, 800, 380), sc.records.out),
      {at: sc.records.out, pose: FULL_VIEW, dur: 0.3},
      {at: Math.max(B.web2 + XF + 0.3, B.trained - 0.9), pose: ROWS, dur: 0.9},
      {at: B.page2Out - 0.15, pose: FULL_VIEW, dur: 0.4},
      line(sc.shield.from + 0.6, about(1.04, 800, 380), sc.shield.out),
      {at: sc.shield.out, pose: FULL_VIEW, dur: 0.3},
    ].filter(k => Number.isFinite(k.at)).sort((a, b) => a.at - b.at);
    return {
      tones: [
        {at: 0, tone: 'pale'},
        {at: pushAt + 0.4, tone: 'blue', dur: 0.05, x: HUB.x, y: HUB.y}, // (the lens the camera has gone into IS the blue backdrop)
        {at: sc.shield.out + 0.3, tone: 'pale', ...mid},                 // (the closing title under the logo)
      ],
      scenes: {risks: sc.risks, early: sc.early, records: sc.records, shield: sc.shield},
      steps: {
        scans: [step(scans, s0, 'hr', 0.62, ['To Detect *HR And Operating Risks*'], 0.45)],
        surveys: [step(surveys, v0, 'periodical', 0.8, ['On A *Periodical Basis*'], 0.5)],
        detect: [step(detect, d0, 'alert', 0.52, ['*Alert Tickets* Are Triggered To Management'])],
        delays: [step(delays, y0, 'trigger', 0.5, ['Can Trigger *Escalation Alerts*'], 0.3)],
        guided: [step(guided, g0, 'compliance', 0.64, ['To Ensure', '*Compliance*', 'With Applicable Laws'])],
        evidence: [step(evidence, e0, 'notes', 0.36, ['*Enter Notes*'], 0.4), step(evidence, e0, 'photo', 0.62, ['And Collect', '*Photo And Video*', '*Evidence*'], 0.5)],
        records: [step(records, r0, 'evidence', 0.6, ['To Evidence *Proper Resolutions*'], 0.3)],
        liability: [{at: heard(liability, 'reduces', 0.72) - 0.4, key: ['And *Reduces Insurance Costs*'], plain: true}],
        deter: [{at: heard(deter, 'fabricating', 0.52) - 0.4, key: ['From Fabricating *Malicious Accusations*'], plain: true}],
        history: [step(history, h0, 'included', 0.6, ['Can Be Included *In Their Records*'], 0.3)],
        combine: [{at: heard(combine, 'provides', 0.36) - 0.3, key: ['An *Effective Protection* Against Legal Liability'], plain: true},
          {at: heard(combine, 'demonstrating', 0.68) - 0.3, key: ['A Commitment To A *Clean Work Environment*'], plain: true}],
      },
      cams,
      enters: {survey: [B.survey, 'rise']},
      exits: {cards: B.cardsGo, res: B.resGo},
      em: MOTION_EM, logo: 'conclusion',
      // the report is on, edge to edge: it is a window, and the art is cut where the page ends
      pageAt: t => prog(t, B.web, 0.2) * (1 - prog(t, B.pageOut, 0.3)) + prog(t, B.web2, XF) * (1 - prog(t, B.page2Out, 0.3)),
    };
  }
}

// The cut made from these words (the same object for the same words: a few are kept)
export const makeRiskWebCut = cutMaker(build);
