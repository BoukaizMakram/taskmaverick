// CERTIFICATION TRACKING, a website video (the user, 2026-11-30, the section "Certification Tracking" of the narration of November 25, told EXACTLY as Training Innovation is:
// lib/remotion/microTrainingCut.mjs and components/remotion/MicroTrainingCut.jsx are its model; written, NOT played, rendered or looked at: checked as data in node only). It is the
// board `website-certification`, a film only (no slides): on the page Website videos (/storyboard?video=website-videos) it plays in Remotion's Player as the All videos page plays a
// board's cut, and the Remotion project D:\Documents\Saas\videos renders it (CT-Cut, CT-Cut-Narrator, CT-Cut-Narrator-Mobile). The art is components/remotion/CertTrackingCut.jsx.
//
// THE SCRIPT IS THE USER'S, WORD FOR WORD (`NARRATION`: the lines not marked STEP; its first line is the title, its last the closing title). The lines marked STEP are mine, each
// BETWEEN two of the script's, saying a step the picture shows that the script does not talk about (the user's rule, 2026-11-30: "do not change the main script, just add the in
// between steps where we talk about the steps"). The labels and short sentences of the film told WITHOUT the narrator are mine too (`SAYS`). Every beat is placed at the word of
// the narrator's line it is about (`saidAt`), and a narrator's film plays each scene's action in the time his line takes (cutCore `FIT`).
// ONE thread, Ben R's Workplace Safety Certification (a man: the user prefers male people; nothing about food: courses and tasks any business has), and its CPR card, the item
// that is also in two other certificates of his. The pieces are the product's own, from Automated Certification's film (components/sections/CertificationStage.jsx: the
// Certifications page, its tree of courses and lessons, the certificate's card, the upload mission) and Training Innovation's (the product's phone, a mission that is first its
// card with its type outlined, then opened OUTSIDE the phone: `Swap`). The scenes:
//   1 title        · the title there from the first frame, its yellow line travelling under it with the voice
//   2 manual       · DRAWN art, not the product (as Training Innovation's first scenes): a manager's clipboard, everyone's certificates and their dates by hand; "managers": a pen
//                    ticks them one after the other; "track": a date that has passed circled in red; "them": the clipboard grays and a red line strikes it
//   3 page         · STEP. The web app's Certifications page edge to edge over the band (Automated Certification's, its rows the film's own); "status": its Status column, whole
//   4 courses      · the cursor opens Ben R's certificate: "one": Course A, "several": Course B, outlined
//   5 lessons      · the cursor opens Course A: its three lessons, outlined as one
//   6 issued       · THE PAGE STAYS and Ben R's phone opens on top of it, IN THE MIDDLE OF THE PICTURE (the user's rule: "a dashboard stays and the person's phone opens on top of it";
//                    and, 2026-12-03, with a picture of a mission at the page's right: "put this UI in middle for all phones over dashboard in certification, put them center": `OVER`,
//                    every phone and every mission opened from it): the four
//                    lessons of his two courses on his board; "completing the required Courses": closed one after the other, gray, his
//                    (2026-12-03: from "upon completing" each lesson LEAVES the Open list and the counts change; Open empty, the Closed tab is selected, the four listed)
//   7 card         · STEP (2026-12-03, in the place of `active`). His certificate's Status turns Active on the page, outlined, and THE CERTIFICATE HE IS ISSUED pops over
//                    the page IN THE MIDDLE, where his phone stood (it goes as the card pops), the product's own card, big: "issued to": his name, outlined; "expires": its Expires
//   8 upload       · the phone's board: an Upload CPR Card mission is posted, its type ("Task") outlined, pressed: it opens OUTSIDE the phone (`Swap`); Add document: the card attached
//   9 added        · STEP. The CPR card's row comes into the certificate on the page, outlined
//   10 tasks       · a Fire Drill Walkthrough checklist posted on his board, its type outlined, pressed: it opens outside the phone
//   11 taskSteps   · STEP. Its three steps answered Yes one by one; "joins": its row comes into the certificate, outlined
//   12 expiry      · the phone goes; each item's Validity outlined in turn: Course A, Course B, the CPR card, the drill (each its own)
//   13 notified    · ON THE PAGE (a phone in the middle would stand on the cell this line is about): "notified to renew the item": the CPR card's name, outlined; "prior to its
//                    expiration": its Notification Period, outlined
//   14 posted      · STEP. Ben R's phone over the page again, in the middle; the Renew CPR Card mission pops on his board, its type outlined
//   15 delays      · the camera moves on: the page goes off to the left, the phone glides to the left; the renewal's timer runs to red; "alerts": the Renewal Delay ticket pops at the
//                    phone's right, level with the mission, a straight arrow to it; "management": the manager at its right, outlined. The words go down right of the phone from here
//   16 renew       · STEP. The ticket goes; the renewal's type outlined, pressed: it opens outside the phone; Add document: the renewed card attached
//   17 multiple    · "multiple Certificates": his three certificates that include the card pop at the right, one under the other (the product's certificate card); "renewing": an
//                    arrow out of the mission branches to each; "updates": each one's Expires turns to the new date; "all": the three outlined as one
//   18 manualUpdate · each certificate's Expires outlined in turn ("each", "every", "Certificate"); "renewed item": the attached card in the mission
//   19 conclusion  · the closing title, three lines, typed in the middle, never fading
// THE MOTION LOOK (`MOTION_LAYOUT`, 'narrator-motion'; the user, 2026-12-02: "make the second video same style as first video variation of motion": Training Innovation's
// Variation 7, lib/remotion/motionCore.mjs): the narrator's film, the same words, voice and seconds, on flat pale and blue backdrops that flip with a circle, a camera on the
// stage, the Certifications page a WINDOW that rises tilted and is pushed in, each sentence a few key words with the part that matters bold (`MOTION_WORDS`, excerpts of the
// narrator's own lines), the titles typed. Scene 2 is not the clipboard there: the certificates tracked by hand, pills round a blue seal the camera goes into
// (components/remotion/CertTrackingMotion.jsx). What it changes is in `motionLook`, at the end of `build`; the mobile film and the other tellings are untouched.
// Pure: no React, no Remotion.
import {CURSOR, CUT_FPS, CUT_H, CUT_W, FIT, M, SAID, clamp, clock, cursorPlan, cutMaker, mix, prog, story, voiceOf, TIGHT} from './cutCore.mjs';
import {cutVoiceMeasured, cutVoiceSeconds} from './cutVoice.mjs';
import {voiceClock} from './efficiencyVoice.mjs';
import {BIG_PHONE, CARD, DEVICE, POPS, TR, XF, agingOf, popped, step, tellers, tg} from './sectionCore.mjs';
import {TREE as TEST_TREE, WORDS_AT as TEST_WORDS} from './testingCut.mjs';
import {CERT, OVER as CE_OVER} from './certificationCut.mjs';
import {WHOLE as FULL_VIEW, WINDOW, WINDOW_LOW, about} from './motionCore.mjs'; // (the motion look's camera: `motionLook`)

export {CUT_FPS, CUT_H, CUT_W, CERT};
// WHAT STANDS OVER THE PAGE IS IN THE MIDDLE OF THE PICTURE (the user, 2026-12-03, with a picture of the Upload CPR Card mission at the page's right: "put this UI in middle for
// all phones over dashboard in certification, put them center"): his phone and every mission opened from it, Automated Certification's `OVER` (the same size, 0.84 of the
// product's phone) with its middle at the picture's. This film only: Automated Certification's own phone stays at its page's right
export const OVER = {...CE_OVER, x: Math.round((CUT_W - CE_OVER.w) / 2)};
export const CERT_TRACKING_BOARD = 'website-certification'; // the board it is kept under (its variations, comments, retyped words: content/storyboard/website-certification.json)
export const CERT_TRACKING_CUT_ID = 'CT-Cut';                // its id in the Remotion project, and where its retyped words are kept: edits.cuts['CT-Cut']
// the title: the script's first line, there from the first frame, ALL its words underlined in yellow as the narrator gets to them (the Training films' title)
export const TITLE_WORDS = {lines: ['Certifications Can Be Automatically', 'Tracked And Updated In Taskmaverick'], mark: {all: true, kind: 'underline'}};
export const BOARD = {w: CUT_W, h: 744}; // a web page, edge to edge, from the picture's top to the band of the words (its straight edge, y 744)

// ---- the words of the film told without the narrator: {id: [label, lines]}, a label of two or three words, a sentence of two short lines (retyped: edits.cuts['CT-Cut']) ----
export const SAYS = {
  manual: ['No manual tracking', ['Managers Do Not Track', 'Certificates By Hand']],
  page: ['One page', ['Every Certificate', 'And Its Status']],
  courses: ['Training courses', ['A Certificate Can', 'Include Courses']],
  lessons: ['Lessons inside', ['Each Course Holds', 'Its Own Lessons']],
  issued: ['Issued automatically', ['Complete The Courses,', 'Get The Certificate']],
  active: ['Active', ['The Certificate', 'Turns Active']],
  card: ['The certificate', ['Who It Was Issued To,', 'And When It Expires']],
  upload: ['Credentials', ['Licenses Can Be', 'Uploaded Into It']],
  added: ['Part of it', ['The Card Is Added', 'To The Certificate']],
  tasks: ['Required actions', ['Tasks Can Be', 'Required Too']],
  taskSteps: ['Step by step', ['Its Steps Are Checked,', 'Then It Is Added']],
  expiry: ['Own expirations', ['Each Item Expires', 'On Its Own Date']],
  notified: ['Renewal reminders', ['The Holder Is Notified', 'Before It Expires']],
  posted: ['A mission', ['The Renewal Is Posted', 'On His Board']],
  delays: ['Delay alerts', ['Late Renewals', 'Alert Management']],
  renew: ['Renewed', ['The New Card', 'Is Uploaded']],
  multiple: ['Shared items', ['One Renewal Updates', 'Every Certificate']],
  manualUpdate: ['No manual updates', ['Nothing To Update', 'By Hand']],
};
// the closing title (the script's last line), typed like the opening one; its id is `conclusion` (retyped under it, the narrator's line under 'conclusion:voice')
export const CLOSING_WORDS = ['Automated Certification Ensures', 'Constant Compliance, Without Burdening', 'Managers With Administrative Work'];
// WHAT THE NARRATOR SAYS: THE USER'S SCRIPT, WORD FOR WORD (the narration of November 25, its section "Certification Tracking"). The lines marked STEP are mine, each between two of
// the script's. Change a line here or in the script box over the video on the page ('<id>:voice'), then make its voice
// (`npm run gen:voice -- --video website-certification --layout narrator`). A "[pause]" is a break in the voice, never on the screen (lib/remotion/efficiencyVoice.mjs)
export const NARRATION = {
  title: 'Certifications can be automatically tracked and updated in Taskmaverick',
  manual: 'There is no need for managers to manually track them',
  page: 'Every certificate is listed on the Certifications page, [pause] with its status', // STEP
  courses: 'A Certificate can include one or several training Courses',
  lessons: 'Each Course can contain one or several lessons',
  issued: 'A person is automatically issued a Certificate, upon completing the required Courses',
  active: 'His certificate then turns Active, [pause] on its own', // STEP
  card: 'The Certificate shows who it was issued to, [pause] and when it expires', // STEP (2026-12-03: the certificate he is issued, as the product's own card)
  upload: 'Licenses and other credentials can be uploaded into a Certificate',
  added: 'Once uploaded, [pause] the card is added to his certificate', // STEP
  tasks: 'To become Certified, people can also be required to perform actions, or to complete tasks',
  taskSteps: 'Its steps are checked one by one, [pause] and the task joins the certificate', // STEP
  expiry: 'Each item within the same Certificate can have a different expiration date',
  notified: 'The Certificate holder is automatically notified to renew the item, prior to its expiration',
  posted: 'The renewal is posted as a mission on his board', // STEP
  delays: 'Delays in renewals can trigger alerts to management',
  renew: 'The renewal can be opened, [pause] and the new card uploaded', // STEP
  multiple: 'If an item is included in multiple Certificates, renewing the item updates all Certificates',
  manualUpdate: 'There is no need to manually update each and every Certificate with the renewed item',
  conclusion: 'Automated Certification ensures constant compliance, without burdening managers with administrative work',
};

// ---- THE MOTION LOOK's words (`MOTION_LAYOUT`): each sentence's KEY WORDS on the screen, the part that matters between two `*` (bold; retyped as every key words are,
// '<id>:key', the stars typed with them). THEY ARE THE WORDS BEING SAID (the CEO, 2026-12-02, of Training Innovation: "take one of the sentences being said, don't use
// different words"): a part of the narrator's line, in his words and their order; a long line's words CHANGE as he goes on (`steps` in `motionLook`). Under the page: one
// line of at most 46 letters; beside the phone (from the camera's move on): lines of at most 20. The titles' words that matter: `MOTION_EM` ----
export const MOTION_LAYOUT = 'narrator-motion';
// SAY A THING ONCE (the CEO's review of 2026-12-03, of Training Innovation: "we're saying the same thing twice here ... get rid of the statement", "we already made that
// point"; a rule he gave for the films). Two of this film's STEP lines (mine, not the narration's) say again what the line before them has just said:
//   active   "His certificate then turns Active, on its own"            after "A person is automatically issued a Certificate, upon completing the required Courses"
//   added    "Once uploaded, the card is added to his certificate"      after "Licenses and other credentials can be uploaded into a Certificate"
// false: the line is not said and what it showed is shown under the line before it (the Status turns Active as his last lesson closes; the card's row joins the certificate
// as the upload ends). true gives the line and its own scene back; its saved words and its voice are kept. Every telling of the film
export const STEP_LINES = {active: false, added: false};
const MOTION_WORDS = {
  manual: ['*No Need* For Managers To Manually Track Them'],
  page: ['Listed On *The Certifications Page*'],
  courses: ['A Certificate Can Include *Training Courses*'],
  lessons: ['Each Course Can Contain *Several Lessons*'],
  issued: ['A Person Is *Automatically Issued* A Certificate'],
  active: ['His Certificate Turns *Active, On Its Own*'],
  card: ['The Certificate Shows *Who It Was Issued To*'],
  upload: ['*Licenses And Credentials* Can Be Uploaded'],
  added: ['The Card Is *Added To His Certificate*'],
  tasks: ['People Can Be Required To *Perform Actions*'],
  taskSteps: ['Its Steps Are Checked *One By One*'],
  expiry: ['Each Item, *A Different Expiration Date*'],
  notified: ['*Automatically Notified* To Renew The Item'],
  posted: ['The Renewal Is Posted *As A Mission*'],
  delays: ['Delays In Renewals', 'Can *Trigger Alerts*', 'To Management'],
  renew: ['The Renewal', 'Can Be *Opened*'],
  multiple: ['An Item In *Multiple*', '*Certificates*'],
  manualUpdate: ['*No Need* To', 'Manually Update'],
};
const MOTION_EM = {title: ['Automatically', 'Tracked', 'Updated'], conclusion: ['Constant', 'Compliance', 'Administrative', 'Work']};
// the seal in the middle of the certificates tracked by hand (the motion look's scene 2, CertTrackingMotion.jsx): the camera goes into it, and its blue is the next backdrop
export const SEAL = {x: 800, y: 392, r: 96};

// ---- the people ----
export const PERSON = {name: 'Ben R', key: 'ben', avatar: '/avatars/03.png'};
export const MANAGER = {name: 'Dan K', key: 'dan', avatar: '/avatars/05.png'};

// ---- 2 · THE DRAWN CLIPBOARD (not the product's UI: a manager's own list, written by hand; components/remotion/CertTrackingCut.jsx `SheetArt` draws it by the clock): its rows,
// [name, certificate, expires]; `late`: the row whose date has passed (circled in red at "track") ----
export const SHEET = {rows: [['Ben R', 'Workplace Safety', '10/05/26'], ['Anna F', 'First Aid & CPR', '11/12/26'], ['Leo T', 'Forklift Operation', '09/18/26'],
  ['Carla M', 'Customer Service', '01/15/27'], ['Dan K', 'Data Privacy', '12/02/26'], ['Maya R', 'Team Leader', '03/08/27']], late: 2};

// ---- 3 to 13 · THE CERTIFICATIONS PAGE (CertificationStage.jsx `CertsPage` in its `bare` way, with the film's own rows, `s.rows`, and what Ben R's certificate holds, `s.courses`:
// additive props). Its rows: [name, what it holds (its count), expiration period, active persons, status, tag]; the first is Ben R's, opened, its status the film's (`live`) ----
export const CERT_ROWS = [
  ['Workplace Safety Certification - Ben R', 2, '180 Days', 1, 'Inactive', 'Safety'], // (its Expiration Period is the film's, by the clock: the lowest of what it holds, `lowestOf`)
  ['Team Leader Certification - Ben R', 0, '730 Days', 1, 'Active', 'Leadership'],
  ['First Responder Certification - Ben R', 0, '730 Days', 1, 'Active', 'Safety'],
  ['Workplace Safety Certification - Anna F', 0, '365 Days', 1, 'Active', 'Safety'],
  ['Forklift Operation - Leo T', 0, '730 Days', 0, 'Inactive', 'Safety'],
  ['Customer Service Certification - Carla M', 0, '365 Days', 1, 'Active', 'Service'],
  ['Data Privacy Certification - Dan K', 0, '365 Days', 1, 'Active', 'Compliance'],
  ['First Aid & CPR - Maya R', 0, '730 Days', 1, 'Active', 'Safety'],
  ['Team Leader Certification - Anna F', 0, '730 Days', 0, 'Inactive', 'Leadership'],
  ['Workplace Safety Certification - Omar H', 0, '365 Days', 0, 'Inactive', 'Safety'],
  ['Data Privacy Certification - Priya N', 0, '365 Days', 1, 'Active', 'Compliance'],
  ['Customer Service Certification - Sam W', 0, '365 Days', 1, 'Active', 'Service'],
  ['First Responder Certification - Tara L', 0, '730 Days', 0, 'Inactive', null],
  ['Workplace Safety Certification - Victor G', 0, '365 Days', 1, 'Active', 'Safety'],
];
// WHAT HOLDS ITEMS EXPIRES WITH THE CLOSEST OF THEM: ITS NUMBER IS ALWAYS THE LOWEST OF THEIRS (the user, 2026-12-06, a comment at 22.6 s on Ben R's certificate's
// Expiration Period, which read 365 Days with a 180-day lesson in it: "expiration date should show always the lowest number of closest mission in this case 180"). A course's
// Validity is the lowest of its lessons' (`course`), the certificate's Expiration Period the lowest of the items it holds AT THAT MOMENT (`stateAt`: 180 Days, Evacuation Routes',
// then 90 Days as the fire drill joins it, the number popping once). The days are counted from the words ('180 Days')
const daysOf = v => parseInt(v, 10);
export const lowestOf = list => `${Math.min(...list.map(daysOf))} Days`;
const course = c => ({...c, validity: lowestOf(c.missions.map(m => m[3]))});
// what Ben R's certificate holds: two courses (Course A three lessons, Course B one: "one or several"), then the CPR card he uploads and the fire drill he performs, which come
// into it during the film (`reveal`, by the clock). Each its own Validity ("each item ... a different expiration date": Course A 180, Course B 270, the CPR card 730, the drill
// 90; Course B's lesson is 270 days, where it was 180, so that no two items read the same once a course is the lowest of its lessons) and Notification Period
export const ITEMS = [
  course({id: 'a', title: 'Course A: Fire Safety', notify: '30 Days', missions: [['a1', 'Fire Extinguishers', 'Media', '365 Days', '30 Days'], ['a2', 'Evacuation Routes', 'Media', '180 Days', '14 Days'], ['a3', 'Fire Safety Quiz', 'Test', '365 Days', '30 Days']]}),
  course({id: 'b', title: 'Course B: First Aid', notify: '14 Days', missions: [['b1', 'First Aid Basics', 'Media', '270 Days', '14 Days']]}),
  {id: 'cpr', kind: 'License', type: 'License', title: 'CPR Card', validity: '730 Days', notify: '30 Days', missions: []},
  {id: 'drill', kind: 'Checklist', type: 'Task', title: 'Fire Drill Walkthrough', validity: '90 Days', notify: '7 Days', missions: []},
];
// the details panel at the page's right (the product's, `CertPanel`: its words the film's)
export const PANEL_COPY = {title: 'Workplace Safety Certification - Ben R', tag: 'Safety', category: 'Workplace Safety', issuer: 'Taskmaverick', priority: 'High',
  description: 'Ben R Workplace Safety Certification - Issued 09/23/26', cover: {name: 'Ben R', title: 'Workplace Safety Certification'}};
// the mobile film's card (CertificationCompact.jsx `CertsCard`): a name on one line
export const SHORT = {'Workplace Safety Certification': 'Workplace Safety', 'Team Leader Certification': 'Team Leader', 'First Responder Certification': 'First Responder',
  'Customer Service Certification': 'Customer Service', 'Data Privacy Certification': 'Data Privacy', 'Course A: Fire Safety': 'Course A', 'Course B: First Aid': 'Course B',
  'Fire Drill Walkthrough': 'Fire Drill', 'Fire Extinguishers': 'Extinguishers', 'Evacuation Routes': 'Evacuation'};

// ---- 6 · the lessons of his two courses on his board, closed one after the other (the section's own times once done) ----
export const LESSON_CARDS = [['a1', 'Media', 10, 'Fire Extinguishers'], ['a2', 'Media', 10, 'Evacuation Routes'], ['a3', 'Test', 20, 'Fire Safety Quiz'], ['b1', 'Media', 10, 'First Aid Basics']];
const DONE = {exec: ['00:02:41', '00:03:05', '00:04:12', '00:02:20'], waited: [745, 690, 612, 540]}; // (how long each took him; how long each had been posted when the phone comes)
// ---- 8 and 16 · the two upload missions (CertificationStage.jsx's Mission Details, `UploadPhone`, its words the film's: `s.mission`): the CPR card, a third party's, uploaded;
// then renewed. Its card on his board first ----
const CPR_DOC = expires => ({head: 'CPR CARD', small: 'FIRST AID & CPR', photo: PERSON.avatar, rows: [['Name', PERSON.name], ['Issued By', 'City Safety Council'], ['Expires', expires]]});
export const UPLOAD = {kind: 'Task', points: 10, title: 'Upload CPR Card', location: 'Main Building / Certifications', who: PERSON.name, date: '09-23-26 09:00 AM',
  brief: 'Upload your CPR card. Its expiration date is tracked like any certificate.', attach: '1. Attach your CPR card', file: 'CPR Card.pdf',
  field: '2. Card expiration date', expires: '10-05-2026', doc: CPR_DOC('10-05-2026')};
export const RENEWAL = {kind: 'Task', points: 10, title: 'Renew CPR Card', location: 'Main Building / Certifications', who: PERSON.name, date: '09-23-26 09:05 AM',
  brief: 'Your CPR card expires on 10-05-2026. Upload the renewed card.', attach: '1. Attach your renewed CPR card', file: 'CPR Card 2028.pdf',
  field: '2. New expiration date', expires: '10-05-2028', doc: CPR_DOC('10-05-2028')};
// ---- 10, 11 · the fire drill: a checklist of actions (trainingParts `Panel` and `Question`: Yes / No, the cursor answers Yes; a step's Yes is `<id>-yes`) ----
export const DRILL = {title: 'Fire Drill Walkthrough', location: 'Main Building / Safety', date: '09-23-26 10:30 AM',
  steps: [['q1', 'Walk the evacuation route to the exit.'], ['q2', 'Check the nearest fire extinguisher.'], ['q3', 'Meet the team at the meeting point.']]};
// the cards of these missions on his board (a mission is first its CARD with its TYPE outlined, then it is opened: the user's rule, 2026-11-27)
export const CARDS = {
  upload: {id: 'upload-card', kind: UPLOAD.kind, title: UPLOAD.title, points: UPLOAD.points, date: '09-23-26', time: '09:00 AM'},
  drill: {id: 'drill-card', kind: 'Checklist', title: DRILL.title, points: 15, date: '09-23-26', time: '10:30 AM'},
  renew: {id: 'renew-card', kind: RENEWAL.kind, title: RENEWAL.title, points: RENEWAL.points, date: '09-23-26', time: '09:05 AM'},
};
// ---- 15 · the alert the late renewal raises (the product's ticket card), and the manager it goes to (a face at its right) ----
export const TICKET = {kind: 'Ticket', title: 'Renewal Delay', response: 'Ben R has not renewed his CPR Card yet.', location: 'Main Building - Managers', who: null, exec: null, tone: 'green', date: '09-23-26', time: '09:40 AM'};
// ---- 17, 18 · his three certificates that hold the CPR card (the product's certificate card, `Certificate`): each one's Expires is the card's, so renewing it renews all three ----
export const CERTS = [
  {id: 'ct1', title: 'Workplace Safety Certification', term: '90 Days', issued: '09-23-26'}, // (the page's Expiration Period by then: the drill's 90 Days, the lowest of what it holds)
  {id: 'ct2', title: 'Team Leader Certification', term: '730 Days', issued: '03-14-26'},
  {id: 'ct3', title: 'First Responder Certification', term: '730 Days', issued: '06-02-25'},
];
export const EXPIRES = {old: {date: '10-05-26', left: 12}, now: {date: '10-05-28', left: 742}};

// ---- where things stand (stage px) ----
// 6 to 14 · Ben R's phone over the page, at its right (Automated Certification's `OVER`: the product's phone, 0.84 times its px, over the details panel; the table's columns stay in
// view). 15 to 18 · after the camera's move, the phone big at the left (sectionCore `BIG_PHONE`, at Dynamic Testing's place, `TREE.x0`), what it raises at its right
// (`TREE.cardX`), the words down right of it (Dynamic Testing's `WORDS_AT`)
export const PH = {x: TEST_TREE.x0, y: BIG_PHONE.y, k: BIG_PHONE.k, w: BIG_PHONE.w, right: TEST_TREE.x0 + BIG_PHONE.w, edge: BIG_PHONE.edge};
export const RIGHT = {x: TEST_TREE.cardX, pad: 12, ticket: {k: 1.3, w: CARD.w * 1.3, h: CARD.ticket * 1.3}, face: 62, faceGap: 18,
  cert: {k: 0.6, w: CERT.w * 0.6, h: CERT.h * 0.6, gap: 24, top: 52}};
export const certY = i => RIGHT.cert.top + i * (RIGHT.cert.h + RIGHT.cert.gap);
// (the motion look: the three stand higher and closer, `tight`; its key words under them are bigger than the band's sentence and stand higher with the captions on)
// (2026-12-03, "redo the whole video to be mooore showing everything": the three are 0.7 of the card's size there, where they were 0.6: the room over the words allows it)
export const CERT_TIGHT = {top: 14, gap: 12, k: 0.7};
export const certBoxOf = tight => { const k = tight ? CERT_TIGHT.k : RIGHT.cert.k, h = CERT.h * k, top = tight ? CERT_TIGHT.top : RIGHT.cert.top, gap = tight ? CERT_TIGHT.gap : RIGHT.cert.gap; return {k, w: CERT.w * k, h, y: i => top + i * (h + gap)}; };
export const certYOf = tight => certBoxOf(tight).y;
export const PAN = 900; // the page goes this far to the left as the camera moves on
export const RATE = 3600; // the renewal's timer, once it is late: orange in half a second, red in one (sectionCore `agingOf`; it was 2000: the scene had to be played 1.4 times its speed to fit its line)
// 7 · THE CERTIFICATE HE IS ISSUED (the product's own card, CertificationStage `Certificate`), popping over the page at the left of his phone: its middle and how big it is seen
export const ISSUED = {cx: 800, cy: 438, k: 1.25, cert: {title: 'Workplace Safety Certification', term: '180 Days', issued: '09-23-26', expires: '03-22-27', daysLeft: 180}}; // (its term the page's Expiration Period as it is issued: the lowest of its two courses, 180 Days) // (in the middle too: his phone has gone as it pops)
export const LEAVE = 0.42; // a lesson that is completed leaves the Open list this long (it slides towards Closed and fades, the list closes up)
// A CHECK ON EACH LESSON DONE (the user, 2026-12-06, of "A person is automatically issued a Certificate, upon completing the required Courses": "once person completes a
// mission show a checkmark in same style of video on each mission done"): as a lesson is completed a green check pops on its card (the film's own check, the seal's: a green
// disc, a white check, a ring beating out of it once), its timer's pill snaps gray (a closed mission's), the card keeps still `CHECKED.hold` with it, THEN leaves the Open
// list with its check; the four listed under Closed keep theirs
export const CHECKED = {hold: 0.3, pop: 0.24, ring: 0.5};

const GO = CURSOR.go + CURSOR.lead; // from where the cursor sets off to its click
const PRESS = 0.5, TAP = 0.3;       // a card seen pressed; a Yes
const SEEN = 0.8, AGAIN = 0.5;      // a mission's type is outlined this long before the cursor sets off to open it; ... when it was outlined a scene before
const PHONE_IN = 0.45;              // a phone that pops in over the page
const STAGGER = 0.3;                // the three certificates, one after the other
// A MISSION OPENS OUTSIDE THE PHONE (Training Innovation's `SWAP`, the same numbers: the clicked card stays while the phone fades out under it, then grows into the mission)
const SWAP = {press: 0.1, gone: XF, gap: 0.12, in: 0.6};
const swapIn = at => at + SWAP.press + SWAP.gone + SWAP.gap;

// ---- what the cursor presses and what is outlined: each layer says its name (`data-rc-layer`, SectionParts.jsx `Layer`) ----
const P = {
  kindOf: (layer, id) => `${tg(layer, id)} .chip-kind`, // a mission's TYPE on its card: outlined before it is opened
  colStatus: tg('web', 'col-status'), toggleCert: tg('web', 'toggle-cert'), toggleA: tg('web', 'toggle-course-a'), status: tg('web', 'status-cert'),
  row: id => tg('web', `row-course-${id}`), lessonsA: tg('web', 'missions-a'), val: id => tg('web', `val-course-${id}`), notifyCpr: tg('web', 'notify-course-cpr'),
  upCard: tg('upload', CARDS.upload.id), addDoc: tg('upload', 'add-document'), pdf: tg('upload', 'pdf-license'),
  drillCard: tg('drill', CARDS.drill.id), yes: i => tg('drill', `q${i}-yes`),
  renewCard: tg('renew', CARDS.renew.id), addDoc2: tg('renew', 'add-document'), pdf2: tg('renew', 'pdf-license'),
  ticket: tg('raised', 'ticket'), certsBox: tg('certs', 'certs-box'), expires: i => tg('certs', `${CERTS[i].id}-expires`),
  cardTo: '[data-rc-layer="issuedcard"] .sec-ac-card-to', cardExp: tg('issuedcard', 'ic-expires'), // (the issued certificate's "Issued to" and its Expires)
  nameCpr: tg('web', 'name-course-cpr'), // (the CPR card's name on the page: "the item")
};

// where the narrator gets to a word of his line, as a share of the `seconds` the line takes (Training Innovation's `saidShare`: lib/remotion/efficiencyVoice.mjs `voiceClock`); no line,
// or no such word: `or`
function saidShare(c, word, or = 0.5, seconds = 0, measured = null, nth = 1) {
  if (!c.voice) return or;
  const said = voiceClock(c.voice, seconds, {comma: SAID.comma, stop: SAID.stop, measured}), x = said.items.filter(i => i.w && i.w.toLowerCase().replace(/[^a-z-]/g, '').startsWith(word))[nth - 1];
  return x ? x.from / said.seconds : or;
}
// `n` turns from `from`, the last one `tail` s before `to`, evenly
const turns = (from, to, n, tail = 0.7) => Array.from({length: n}, (_, i) => from + (n > 1 ? (i * Math.max(0.2, to - tail - from)) / (n - 1) : 0));

// ---- the cut, made from its words ----
// words: {key: text} (lib/remotion/cutWords.mjs). `layout`: none (the film told with its own words on the screen and in the voice) or `NARRATOR` ('narrator': the same film, the
// narrator saying the user's script). -> the cut: its beats (`B`), its words, its length, and what follows the time (`stateAt`, `marksAt`, `cursorAt`, `artAt` ...)
function build(words, {layout = null} = {}) {
  // (NO LULL BETWEEN TWO STATEMENTS, the CEO's review of 2026-12-03, a rule he gave for the films: cutCore `TIGHT`. The motion look only: its key words come with a spring
  // where they stand; the other tellings have a blue label that slides in alone before the voice, and keep that wait)
  const voicing = voiceOf(CERT_TRACKING_CUT_ID, layout, NARRATION), st = story(words, {title: TITLE_WORDS, slide: true, ...voicing, tight: layout === MOTION_LAYOUT ? TIGHT : null}), {B} = st;
  const {hand, click, leave, finish: handDone} = cursorPlan();
  const {say, next, last, acted, read} = tellers(st, SAYS);
  const motion = layout === MOTION_LAYOUT; // (the motion look: `motionLook`, at the end)
  // how long a sentence's action can take for it to be played at its own speed and end on the narrator's last word (cutCore `FIT`): his line's seconds; none: `min`
  const paceOf = (c, min) => (c.voice ? Math.max(min, cutVoiceSeconds(voicing.voice, c.id, c.voice) - FIT.early - FIT.lead) : min);
  const lineOf = c => (c.voice ? cutVoiceSeconds(voicing.voice, c.id, c.voice) : 0), foundIn = c => (c.voice ? cutVoiceMeasured(voicing.voice, c.id, c.voice) : null); // (its pauses and its words as measured in his audio: lib/remotion/cutVoiceAlign.mjs)
  // the second the narrator gets to `word` in sentence `c` whose action takes `own` s (none said: `or` of the way; `nth`: the word's nth time in the line)
  const saidAt = (c, own, word, or, nth = 1) => c.written + saidShare(c, word, or, lineOf(c), foundIn(c), nth) * own;
  // a click that lands at `at` (once the cursor can be there: never before `after`)
  const clickAt = (at, target, after = -Infinity) => click(Math.max(at, after) - GO, target);
  // the words DOWN RIGHT of the phone, what it raises over them (Dynamic Testing's way; `besideAt` puts their bottom at the phone's)
  const downRight = () => ({beside: {x: TEST_WORDS.x, y: TEST_WORDS.down, moveAt: null, follow: null, down: true}});
  // the title is there from the first frame, its words underlined as the narrator reads it
  st.title.still = true;
  B.mark = 0.9;

  // 2 · "There is no need for managers to manually track them": THE DRAWN CLIPBOARD comes in as the title goes, over the band, the words in the band. "managers": the pen ticks
  // its rows one after the other, down to "manually"; "track": the date that has passed circled in red; "them": the clipboard grays and a red line strikes it
  B.board = B.titleOut + 0.15;
  const manual = say('manual', B.board + TR * 0.55);
  const m0 = paceOf(manual, 2.6); // (THE FILM'S SPEED, 2026-12-03, "speed in both videos should be like training innovation": these floors were longer than the lines are said in, so seven scenes were played up to 1.4 times their speed; each is now at most its line's own length, and its action at its own speed)
  B.sheet = B.board;
  B.ticks = turns(Math.max(manual.written, B.sheet + TR + 0.1, saidAt(manual, m0, 'managers', 0.3)), Math.max(manual.written + 1.2, saidAt(manual, m0, 'manually', 0.62)), SHEET.rows.length, 0);
  B.circle = Math.max(B.ticks.at(-1) + 0.25, saidAt(manual, m0, 'track', 0.8));
  B.strike = Math.max(B.circle + 0.5, saidAt(manual, m0, 'them', 0.93));
  acted(manual, Math.max(manual.written + m0, B.strike + 0.35));
  // 3 · STEP: "Every certificate is listed on the Certifications page, with its status": the page comes in edge to edge as the clipboard goes; nothing is pressed; "status": its
  // Status column, whole, from its title down
  const page = say('page', next(manual));
  B.web = page.at;
  const p0 = paceOf(page, 3.4);
  B.colStatus = Math.max(B.web + 1.6, saidAt(page, p0, 'status', 0.85)); // (the mobile film: its card is there by then, the desktop first: `Compact`)
  acted(page, Math.max(page.written + p0, B.colStatus + 0.4)); // (its last word: what is shown after it is the voice's own end, `FIT`)
  st.mark(B.colStatus, page.until, [P.colStatus], 4);
  // 4 · "A Certificate can include one or several training Courses": "include": the cursor opens Ben R's certificate; "one": Course A, "several": Course B, outlined
  // (at "include", not "Certificate", its second word: the cursor sets off once the words are there and needs a move to get to it)
  const courses = say('courses', next(page));
  const c0 = paceOf(courses, 2.6);
  B.openCert = clickAt(Math.max(courses.written + GO, saidAt(courses, c0, 'include', 0.25)), P.toggleCert);
  leave();
  // ("one or several" is said quickly, as the rows are still unfolding: an outline is measured each frame, so it goes with its row)
  B.courseA = Math.max(B.openCert + 0.55, saidAt(courses, c0, 'one', 0.5));
  B.courseB = Math.max(B.courseA + 0.35, saidAt(courses, c0, 'several', 0.68));
  acted(courses, Math.max(courses.written + c0, B.courseB + 0.6));
  st.mark(B.courseA, courses.until, [P.row('a')], 4);
  st.mark(B.courseB, courses.until, [P.row('b')], 4);
  // 5 · "Each Course can contain one or several lessons": "contain": the cursor opens Course A; "lessons": its three lessons, outlined as one
  const lessons = say('lessons', next(courses));
  const l0 = paceOf(lessons, 2.4);
  B.openA = clickAt(Math.max(lessons.written + GO, saidAt(lessons, l0, 'contain', 0.3)), P.toggleA);
  leave();
  B.lessonsOn = Math.max(B.openA + M, saidAt(lessons, l0, 'lessons', 0.85));
  acted(lessons, Math.max(lessons.written + l0, B.lessonsOn + 0.4));
  st.mark(B.lessonsOn, lessons.until, [P.lessonsA], 4);
  // 6 · "A person is automatically issued a Certificate, upon completing the required Courses": THE PAGE STAYS and Ben R's phone opens on top of it at its right, his four lessons
  // on his board; "completing": they are closed one after the other, the last on his last word
  const issued = say('issued', next(lessons));
  const i0 = paceOf(issued, 4.6);
  B.phone1 = Math.max(issued.written, saidAt(issued, i0, 'person', 0.05) - 0.1);
  // THE LESSONS ARE COMPLETED ONE BY ONE AND END UNDER "CLOSED" (the user, 2026-12-03, with a picture of the four closed lessons listed under the tab "Open - 0": "redo this,
  // it should show in closed not in open"): his board comes on Open with the four of them, running; from "upon completing" each one in turn LEAVES the Open list (it slides
  // towards Closed and fades, the list closes up, the two counts change), and once Open is empty the Closed tab is the one selected, the four listed there, gray, his
  const doneFrom = Math.max(B.phone1 + PHONE_IN + 0.5, saidAt(issued, i0, 'upon', 0.5) - 0.2);
  B.closes = turns(doneFrom, Math.max(doneFrom + 1.35, saidAt(issued, i0, 'courses', 0.9) - 0.15 - CHECKED.hold), LESSON_CARDS.length, 0); // (`- CHECKED.hold`: the last lesson is checked a little before his last word and leaves on it, so the scene keeps its own speed)
  B.closedTab = B.closes.at(-1) + CHECKED.hold + LEAVE + 0.1; // (`CHECKED.hold`: each lesson keeps still with its check before it leaves)
  B.upon = saidAt(issued, i0, 'upon', 0.55); // (the motion look's words change there: "Upon Completing The Required Courses")
  acted(issued, Math.max(issued.written + i0, B.closedTab + 0.5));
  // 7 · STEP: "The Certificate shows who it was issued to, and when it expires" (2026-12-03, "redo the whole video to be mooore showing everything good way": the film is about
  // certificates and showed one only in its last scenes, small). His certificate's Status turns Active on the page, outlined, and THE CERTIFICATE HE IS ISSUED pops over the
  // page at the left of his phone, the product's own card, big; "issued to": his name on it, outlined; "expires": its Expires. It takes the place of the step line `active`
  // (`STEP_LINES`), which only said again that the certificate turns Active
  const cardS = say('card', next(issued));
  const a0 = paceOf(cardS, 3.2);
  B.active = Math.max(cardS.at + 0.1, cardS.written - 0.15);
  B.cardIn = B.active + 0.3;
  B.cardTo = Math.max(B.cardIn + POPS + 0.35, saidAt(cardS, a0, 'issued', 0.45) - 0.15);
  B.cardExp = Math.max(B.cardTo + 0.7, saidAt(cardS, a0, 'expires', 0.85) - 0.2);
  acted(cardS, Math.max(cardS.written + a0, B.cardExp + 0.6));
  B.cardOut = st.until(cardS);
  st.mark(B.active + 0.1, B.cardTo, [P.status], 6);
  st.mark(B.cardTo, B.cardExp, [P.cardTo], 6);
  st.mark(B.cardExp, cardS.until, [P.cardExp], 6);
  // 8 · "Licenses and other credentials can be uploaded into a Certificate": the phone's board: the Upload CPR Card mission posted ("Licenses"), its type outlined ("credentials"),
  // pressed ("uploaded"): it opens OUTSIDE the phone; then Add document: his CPR card attached ("Certificate"), outlined
  const upload = say('upload', next(cardS));
  const u0 = paceOf(upload, 3);
  B.up = upload.at; // (the lessons' phone hands over to this one, the same phone at the same place: a cross-fade of its board)
  B.lessonsOut = B.up;
  // (a row outlined WHILE A MISSION STANDS OVER THE PAGE is outlined in the page's layer, `on: 'page'`: the outline goes under the mission, not across it; the user, 2026-12-03,
  // with a picture of the drill's row: "the highlight goes over the right side". components/remotion/CutParts.jsx `Marks`)
  const rowMark = (from, to, id) => st.marks.push({from, to, targets: [P.row(id)], pad: 4, within: null, on: 'page'});
  let added = null;
  if (STEP_LINES.added) {
    B.upPost = Math.max(upload.written, B.up + XF);
    B.upKind = Math.max(B.upPost + POPS + 0.1, saidAt(upload, u0, 'credentials', 0.3));
    B.openUp = clickAt(Math.max(B.upKind + SEEN + GO, saidAt(upload, u0, 'uploaded', 0.6)), P.upCard);
    leave();
    st.mark(B.upKind, B.openUp, [P.kindOf('upload', CARDS.upload.id)], 5);
    B.upReady = swapIn(B.openUp) + SWAP.in + 0.1;
    B.add = clickAt(Math.max(B.upReady + GO * 0.5, saidAt(upload, u0, 'certificate', 0.88)), P.addDoc, B.upReady);
    leave();
    B.attached = B.add + 0.15;
    acted(upload, Math.max(upload.written + u0, B.attached + 0.7));
    st.mark(B.attached + 0.15, upload.until, [P.pdf], 5);
    // 9 · STEP: "Once uploaded, the card is added to his certificate": its row comes into the certificate on the page ("added"), outlined
    added = say('added', next(upload));
    const ad0 = paceOf(added, 2.6);
    B.cprIn = Math.max(added.written, saidAt(added, ad0, 'added', 0.55) - 0.2);
    acted(added, Math.max(added.written + ad0, B.cprIn + M + 0.6));
    rowMark(B.cprIn + M, added.until, 'cpr');
  } else {
    // START WHERE THE POINT IS (the CEO, 2026-12-03: "it should open as a business audit already, so that you immediately make the point", "start by opening the test up"):
    // this sentence is about UPLOADING, so the Upload CPR Card mission is ALREADY OPEN as it starts (no card posted, outlined and pressed first: that took most of the line).
    // "uploaded": Add document is pressed and his CPR card is attached, outlined; "Certificate": its row comes into the
    // certificate on the page, outlined: the card IS in his certificate, which the step line `added` said a second time
    B.upPost = B.up - 31; B.upKind = B.openUp = B.up - 30; // (posted and opened before: the mission comes in open, its timer already running)
    B.lessonsOut = B.up - XF; // (ONE SCREEN AT A TIME: his phone has gone before the opened mission comes, where a phone's board cross-faded into the next one's)
    B.upReady = B.up + XF + 0.1;
    // (2026-12-03, the film's speed: Add document was pressed at "uploaded" and the row came at "Certificate", which took 1.4 times the line; pressed at "credentials", the
    // card is there as he says "uploaded" and its row comes "into a Certificate", all at its own speed)
    B.add = clickAt(Math.max(upload.written + 0.2, B.upReady + GO * 0.5, saidAt(upload, u0, 'credentials', 0.3) - 0.1), P.addDoc, B.upReady);
    leave();
    B.attached = B.add + 0.15;
    B.cprIn = Math.max(B.attached + 0.8, saidAt(upload, u0, 'into', 0.72) - 0.25);
    acted(upload, Math.max(upload.written + u0, B.cprIn + M + 0.35));
    st.mark(B.attached + 0.15, B.cprIn, [P.pdf], 5);
    rowMark(B.cprIn + M, upload.until, 'cpr');
  }
  // 10 · "To become Certified, people can also be required to perform actions, or to complete tasks": the upload goes; once it has gone his phone again, the Fire Drill
  // Walkthrough checklist posted on his board, its type outlined ("actions"), pressed ("tasks"): it opens outside the phone
  const tasks = say('tasks', next(added ?? upload));
  B.lessonsOut = B.cardIn - 0.1; // (his phone, in the middle, goes as the certificate he is issued pops where it stood; the page's shade stays until the upload has come: `handOver`)
  const k0 = paceOf(tasks, 4.6);
  B.task = tasks.at;
  B.taskPost = Math.max(tasks.written, B.task + 2 * XF);
  B.taskKind = Math.max(B.taskPost + POPS + 0.1, saidAt(tasks, k0, 'actions', 0.55));
  B.openTask = clickAt(Math.max(B.taskKind + SEEN + GO, saidAt(tasks, k0, 'tasks', 0.92)), P.drillCard);
  leave();
  st.mark(B.taskKind, B.openTask, [P.kindOf('drill', CARDS.drill.id)], 5);
  B.taskReady = swapIn(B.openTask) + SWAP.in + 0.1;
  acted(tasks, Math.max(tasks.written + k0, B.openTask + 0.3));
  // 11 · STEP: "Its steps are checked one by one, and the task joins the certificate": the cursor answers step 1's Yes at "steps", step 2's at "checked", step 3's at "by one";
  // "joins": the drill's row comes into the certificate on the page, outlined
  const taskSteps = say('taskSteps', next(tasks));
  const s0 = paceOf(taskSteps, 4.2);
  // (the cursor needs a move from one Yes to the next, longer than "one by one" takes to say: the three are at "steps", "checked" and the last "one")
  B.yes = [clickAt(Math.max(B.taskReady + GO, saidAt(taskSteps, s0, 'steps', 0.1) - 0.25), P.yes(1))];
  B.yes.push(clickAt(Math.max(B.yes[0] + GO + 0.02, saidAt(taskSteps, s0, 'checked', 0.3)), P.yes(2)));
  B.yes.push(clickAt(Math.max(B.yes[1] + GO + 0.02, saidAt(taskSteps, s0, 'one', 0.5, 2)), P.yes(3)));
  leave();
  B.drillIn = Math.max(B.yes[2] + 0.4, saidAt(taskSteps, s0, 'joins', 0.8) - 0.2);
  acted(taskSteps, Math.max(taskSteps.written + s0, B.drillIn + M + 0.3));
  rowMark(B.drillIn + M, taskSteps.until, 'drill');
  // 12 · "Each item within the same Certificate can have a different expiration date": the checklist goes, the page alone; each item's Validity outlined in turn ("item" to
  // "date"): Course A, Course B, the CPR card, the drill
  const expiry = say('expiry', next(taskSteps));
  const e0 = paceOf(expiry, 4);
  B.drillOut = expiry.at;
  B.vals = turns(Math.max(expiry.written + XF, saidAt(expiry, e0, 'item', 0.15)), Math.max(expiry.written + 1.6, saidAt(expiry, e0, 'date', 0.95)), ITEMS.length, 0);
  acted(expiry, Math.max(expiry.written + e0, B.vals.at(-1) + 0.4));
  ITEMS.forEach((it, i) => st.mark(B.vals[i], expiry.until, [P.val(it.id)], 4));
  // 13 · "The Certificate holder is automatically notified to renew the item, prior to its expiration": "holder": his phone over the page again; "prior to its expiration": the CPR
  // card's Notification Period outlined, an arrow from it to the phone
  const notified = say('notified', next(expiry));
  const n0 = paceOf(notified, 4.4);
  // (2026-12-03: his phone stood EMPTY from "holder" to the next line's "posted", six seconds. And since what stands over the page is in the MIDDLE of the picture, a phone
  // there would stand on the very cell this line is about. So this line is told ON THE PAGE, the camera still in on the certificate's rows: "notified to renew the item": the CPR card's name,
  // outlined; "prior to its expiration": its Notification Period. His phone comes with the next line, as the renewal is posted on it)
  B.itemOn = Math.max(notified.written + 0.3, saidAt(notified, n0, 'notified', 0.3) - 0.2); // (as he says "notified to renew the item": one outline a clause, each early in its clause, so the page is not left still)
  B.notify = Math.max(B.itemOn + 0.8, saidAt(notified, n0, 'prior', 0.75));
  acted(notified, Math.max(notified.written + n0, B.notify + 0.9));
  st.mark(B.itemOn, notified.until, [P.nameCpr], 5); st.mark(B.notify, notified.until, [P.notifyCpr], 5);
  // 14 · STEP: "The renewal is posted as a mission on his board": "posted": the Renew CPR Card mission pops on his board; "mission": its type, outlined
  const posted = say('posted', next(notified));
  const q0 = paceOf(posted, 2);
  B.phone3 = Math.max(posted.at + 0.05, posted.written - 0.3); // (his phone, in the middle of the picture, as the line starts)
  B.renewPost = Math.max(B.phone3 + PHONE_IN + 0.1, saidAt(posted, q0, 'posted', 0.35) - 0.1);
  B.renewKind = Math.max(B.renewPost + POPS + 0.15, saidAt(posted, q0, 'mission', 0.6) - 0.1);
  acted(posted, Math.max(posted.written + q0, B.renewKind + 0.75));
  st.mark(B.renewKind, posted.until, [P.kindOf('renew', CARDS.renew.id)], 5);
  // 15 · "Delays in renewals can trigger alerts to management": the camera moves on (the page goes off to the left, the phone glides to the left and grows, the band's color goes);
  // "Delays": the renewal's timer runs fast to red; "alerts": the Renewal Delay ticket pops at the phone's right, level with the mission, an arrow to it; "management": the
  // manager's face at its right, the ticket outlined. The words go down right of the phone from here
  const delays = say('delays', next(posted), downRight());
  const d0 = paceOf(delays, 2.6);
  B.pan = delays.at;
  B.lateFrom = Math.max(delays.written, saidAt(delays, d0, 'delays', 0.05)); // ("Delays": its timer starts to run fast, its colors turning on the way)
  const late = agingOf({real: st.realAt, pop: B.renewPost, tick: B.lateFrom, rate: RATE});
  B.late = late.red;
  B.ticket = Math.max(B.late + 0.2, B.pan + M + 0.1, saidAt(delays, d0, 'alerts', 0.62));
  B.manager = Math.max(B.ticket + POPS + 0.2, saidAt(delays, d0, 'management', 0.85));
  acted(delays, Math.max(delays.written + d0, B.manager + POPS + 0.3));
  st.mark(B.ticket + POPS, delays.until, [P.ticket], 6); // (outlined as it has popped, "alerts"; the manager comes beside it)
  // 16 · STEP: "The renewal can be opened, and the new card uploaded": the ticket and the manager go; "renewal": its type outlined; "opened": pressed, it opens outside the phone;
  // "uploaded": Add document, the renewed card attached, outlined
  const renew = say('renew', next(delays), downRight());
  const r0 = paceOf(renew, 3);
  B.ticketOut = renew.at;
  // (its type was outlined a scene ago, as it was posted: it is seen again for a shorter while, `AGAIN`, before the cursor sets off)
  B.renewKind2 = renew.at;
  B.openRenew = clickAt(Math.max(renew.at + GO, saidAt(renew, r0, 'opened', 0.4) - 0.2), P.renewCard);
  leave();
  st.mark(B.renewKind2, B.openRenew, [P.kindOf('renew', CARDS.renew.id)], 5);
  B.renewReady = swapIn(B.openRenew) + SWAP.in + 0.1;
  B.add2 = clickAt(Math.max(B.renewReady + GO * 0.5, saidAt(renew, r0, 'uploaded', 0.88)), P.addDoc2, B.renewReady);
  leave();
  B.attached2 = B.add2 + 0.15;
  acted(renew, Math.max(renew.written + r0, B.attached2 + 0.5));
  st.mark(B.attached2 + 0.15, renew.until, [P.pdf2], 5);
  // 17 · "If an item is included in multiple Certificates, renewing the item updates all Certificates": "multiple": his three certificates that hold the card pop at the right, one
  // under the other; "renewing": an arrow out of the mission branches to each; "updates": each one's Expires turns to the new date; "all": the three outlined as one
  const multiple = say('multiple', next(renew), downRight());
  const x0 = paceOf(multiple, 5);
  const certsAt = Math.max(multiple.written, saidAt(multiple, x0, 'multiple', 0.3) - 0.1);
  B.certs = CERTS.map((_, i) => certsAt + i * STAGGER);
  B.links = Math.max(B.certs.at(-1) + POPS + 0.1, saidAt(multiple, x0, 'renewing', 0.55));
  B.updated = Math.max(B.links + 0.6, saidAt(multiple, x0, 'updates', 0.78));
  B.allOn = Math.max(B.updated + 0.5, saidAt(multiple, x0, 'all', 0.9));
  acted(multiple, Math.max(multiple.written + x0, B.allOn + 0.8));
  st.mark(B.allOn, multiple.until, [P.certsBox], 6);
  // 18 · "There is no need to manually update each and every Certificate with the renewed item": each certificate's Expires outlined in turn ("each", "every", "Certificate");
  // "renewed": the renewed card in the mission
  const mu = say('manualUpdate', next(multiple), downRight());
  const y0 = paceOf(mu, 4.4);
  B.each = [Math.max(mu.written, saidAt(mu, y0, 'each', 0.4))];
  B.each.push(Math.max(B.each[0] + 0.35, saidAt(mu, y0, 'every', 0.5)));
  B.each.push(Math.max(B.each[1] + 0.35, saidAt(mu, y0, 'certificate', 0.62)));
  B.renewed = Math.max(B.each[2] + 0.6, saidAt(mu, y0, 'renewed', 0.85));
  acted(mu, Math.max(mu.written + y0, B.renewed + 0.9));
  CERTS.forEach((_, i) => st.mark(B.each[i], mu.until, [P.expires(i)], 4));
  st.mark(B.renewed, mu.until, [P.pdf2], 5);
  // 19 · THE CLOSING TITLE (the script's last line): the picture goes with the words before it, and the title is typed in the middle as the opening one is; the film ends on it
  B.artOut = st.until(mu);
  const conclusion = st.say('conclusion', '', CLOSING_WORDS, next(mu) + 0.25);
  conclusion.closing = true;
  conclusion.stays = true;
  read(conclusion);
  B.end = last(conclusion); // (with the titles added after the film's last sentence)
  B.total = B.end - 0.15;   // (the film's last frame is before these words would have gone)
  // (the motion look: every sentence's key words, the ones retyped, else the film's: `MOTION_WORDS`)
  if (motion) for (const c of st.captions) if (MOTION_WORDS[c.id]) { c.original.key = MOTION_WORDS[c.id]; c.key = c.key ?? MOTION_WORDS[c.id]; }

  const told = st.finish();
  told.artAt = t => ({op: prog(t, B.board, TR) * (1 - prog(t, B.artOut, TR)), x: 0, y: 0});
  // the band's color: under the clipboard's and the page's words (the phone over the page is over it); none from the camera's move on (the words beside the phone) nor under the closing title
  told.shadeAt = t => prog(t, B.titleOut, M) * (1 - prog(t, B.pan, M));
  // the words down right of the phone: their bottom level with the phone's (Dynamic Testing's)
  told.besideAt = c => (c.beside?.down ? {bottom: TEST_WORDS.bottom} : null);
  const cursorAt = handDone();
  const during = (t, at, d = PRESS) => t >= at && t < at + d;
  const bump = (t, at) => 1 + 0.16 * (prog(t, at - 0.15, 0.3) - prog(t, at + 0.45, 0.3)); // (a state's words, or a date, pop once as they change)
  const after = (t, at) => clamp((popped(t, at) - 0.4) / 0.6); // (an arrow comes after the card it goes to)
  const grown = p => mix(0.9, 1, p); // (a phone that pops in over the page: from a little smaller, about its middle)

  // ---- what the picture shows at `t` ----
  function stateAt(t) {
    // a mission on his board, before it is opened (Training Innovation's): `board`, how much of his phone is seen (1 until the card is pressed); `open`, how much of the mission,
    // outside the phone; `expand`, the clicked card growing into the whole mission (`SWAP`)
    const openOf = at => prog(t, at + 0.06, 0.12), boardOf = at => 1 - prog(t, at + SWAP.press, SWAP.gone), expandOf = at => prog(t, swapIn(at), SWAP.in);
    const card = (c, at, pressAt) => ({...c, pill: clock(Math.max(0, told.since(t, at))), tone: 'green', pop: popped(t, at), pressed: during(t, pressAt)});
    // 2 · the drawn clipboard: in as the title goes, its ticks, the red circle, grayed and struck; it goes as the page comes
    const sheetOp = prog(t, B.board, TR) * (1 - prog(t, B.web, XF));
    const penAt = B.ticks.reduce((row, at, i) => (t >= at - 0.3 ? i + clamp((t - (at - 0.3)) / 0.3) - 1 : row), -1);
    const sheet = sheetOp <= 0.001 ? null : {op: sheetOp, in: popped(t, B.sheet + 0.1), ticks: B.ticks.map(at => prog(t, at, 0.25)), circle: prog(t, B.circle, 0.5), gray: prog(t, B.strike, 0.4), strike: prog(t, B.strike + 0.1, 0.45),
      pen: {row: Math.max(0, penAt), op: prog(t, B.ticks[0] - 0.6, 0.3) * (1 - prog(t, B.strike - 0.1, 0.3))}};
    // 3 to 14 · the Certifications page, edge to edge: Ben R's certificate opening to what it holds (`level` 0 to 1), Course A to its lessons (1 to 2); his certificate's state; the
    // CPR card and the drill coming into it; it goes off to the left as the camera moves on
    const cam = step(t, B.pan);
    // (the motion look: the page is a WINDOW, drawn by the frame where the page stands: it does not slide off, it fades where it is, quickly, as the phone leaves it)
    const pageOut = motion ? prog(t, B.pan, 0.3) : cam;
    // (what his certificate holds at `t`: its two courses, then the CPR card and the drill as their rows come in; its Expiration Period is the LOWEST of their Validity,
    // `lowestOf`: 180 Days, then 90 as the drill joins, the number popping once, `periodPop`)
    const holds = ITEMS.filter(it => (it.id === 'cpr' ? t >= B.cprIn + M / 2 : it.id === 'drill' ? t >= B.drillIn + M / 2 : true)), count = holds.length;
    const web = {op: prog(t, B.web, XF) * (1 - pageOut), x: motion ? 0 : -PAN * cam, since: told.since(t, B.web), level: prog(t, B.openCert, M) + prog(t, B.openA, M),
      live: {cert: {status: t >= B.active ? 'Active' : 'Inactive', pop: bump(t, B.active), periodPop: bump(t, B.drillIn + M / 2)}},
      rows: CERT_ROWS.map((r, i) => (i ? r : [r[0], count, lowestOf(holds.map(it => it.validity)), ...r.slice(3)])),
      items: ITEMS.map(it => (it.id === 'cpr' ? {...it, reveal: prog(t, B.cprIn, M)} : it.id === 'drill' ? {...it, reveal: prog(t, B.drillIn, M)} : it))};
    // 6, 7 · Ben R's phone over the page: his four lessons, closed one after the other; its board goes as the upload's comes (the same phone, the same place)
    const pin = clamp((t - B.phone1) / PHONE_IN), closedN = B.closes.filter(at => t >= at + CHECKED.hold).length, onClosed = t >= B.closedTab; // (a lesson counts as closed as it leaves Open, its check seen first)
    const lessonOf = ([id, kind, points, title], more) => ({id: `post-${id}`, kind, points, title, date: '09-23-26', time: '08:00 AM', pop: 1, ...more});
    // (on Open: the lessons he has not completed yet, the one being completed leaving, `leave`; on Closed, once Open is empty: the four, the last one completed on top)
    const lessonsPhone = t < B.phone1 || t >= B.lessonsOut + XF ? null : {op: clamp(pin / 0.6) * (1 - prog(t, B.lessonsOut, XF)), grow: grown(pin),
      tabs: [{label: `Open - ${LESSON_CARDS.length - closedN}`, active: !onClosed}, {label: 'Claimed - 0'}, {label: `Closed - ${closedN}`, active: onClosed}],
      cards: onClosed
        ? LESSON_CARDS.map((c, i) => lessonOf(c, {tone: 'gray', pill: clock(DONE.waited[i] + told.since(B.closes[i], B.phone1)), who: PERSON.name, avatar: PERSON.avatar, exec: DONE.exec[i], check: 1, ring: 1, pop: popped(t, B.closedTab + (LESSON_CARDS.length - 1 - i) * 0.07)})).reverse()
        : LESSON_CARDS.map((c, i) => (t >= B.closes[i] + CHECKED.hold + LEAVE ? null : lessonOf(c, {tone: t >= B.closes[i] ? 'gray' : 'green', pill: clock(DONE.waited[i] + told.since(Math.min(t, B.closes[i]), B.phone1)), pressed: during(t, B.closes[i] - 0.14, 0.2),
            check: prog(t, B.closes[i], CHECKED.pop), ring: prog(t, B.closes[i] + 0.04, CHECKED.ring), leave: prog(t, B.closes[i] + CHECKED.hold, LEAVE)}))).filter(Boolean)};
    // 7 · the certificate he is issued: it pops over the page (a little darker under it) and goes with its words
    const icOut = prog(t, B.cardOut, XF);
    const issuedCard = t < B.cardIn || icOut >= 1 ? null : {op: 1 - icOut, pop: popped(t, B.cardIn), dim: prog(t, B.cardIn - 0.1, 0.4) * (1 - icOut)};
    // 8, 9 · the upload: its card posted on his board, pressed, opened outside the phone; Add document: attached. It goes as the checklist comes
    const upOp = prog(t, B.up, XF) * (1 - prog(t, B.task, XF));
    const upload = upOp <= 0.001 ? null : {op: upOp, card: card(CARDS.upload, B.upPost, B.openUp), board: boardOf(B.openUp), open: openOf(B.openUp), expand: expandOf(B.openUp),
      doc: t >= B.attached ? 'done' : 'ask', timer: clock(Math.max(0, told.since(t, B.upPost)))};
    // 10, 11 · the fire drill: its phone once the upload has gone, its card posted, opened outside the phone, its steps answered Yes one by one. It goes as the page is alone again
    const drOp = prog(t, B.task + XF, XF) * (1 - prog(t, B.drillOut, XF));
    const drill = drOp <= 0.001 ? null : {op: drOp, card: card(CARDS.drill, B.taskPost, B.openTask), board: boardOf(B.openTask), open: openOf(B.openTask), expand: expandOf(B.openTask),
      answered: B.yes.filter(at => t >= at).length, answering: B.yes.findIndex(at => during(t, at, TAP)), timer: clock(Math.max(0, told.since(t, B.taskPost))), exec: clock(Math.max(0, told.since(t, B.openTask)))};
    // 13 to 18 · the renewal's phone: over the page (popping in), then, as the camera moves on, gliding to the left and growing; its card posted, late (its timer fast to red),
    // pressed, opened outside the phone, the renewed card attached
    const rin = clamp((t - B.phone3) / PHONE_IN), g = grown(rin), base = {x: OVER.x + (DEVICE.w * OVER.k * (1 - g)) / 2, y: OVER.y + (DEVICE.h * OVER.k * (1 - g)) / 2, k: OVER.k * g};
    const at = {x: mix(base.x, PH.x, cam), y: mix(base.y, PH.y, cam), k: mix(base.k, PH.k, cam)};
    const secs = late.seconds(t);
    const renew = t < B.phone3 ? null : {op: clamp(rin / 0.6) * (1 - prog(t, B.artOut, TR)), ...at, grow: g, // (`grow`: how far it has popped in, for the mobile film's own place)
      tabs: [{label: `Open - ${t >= B.renewPost ? 1 : 0}`, active: true}, {label: 'Claimed - 0'}, {label: 'Closed - 0'}], // (his board's own counts: nothing is posted until the renewal is)
      card: t >= B.renewPost ? {...CARDS.renew, pill: clock(secs), tone: late.tone(secs), pillPop: late.pillPop(t), pop: popped(t, B.renewPost), pressed: during(t, B.openRenew)} : null,
      board: boardOf(B.openRenew), open: openOf(B.openRenew), expand: expandOf(B.openRenew), doc: t >= B.attached2 ? 'done' : 'ask', timer: clock(secs)};
    // the shade over the page under a phone, and the arrow from the CPR card's Notification Period to the phone (measured on the page)
    const handOver = t >= B.lessonsOut && t < B.up + XF ? 1 : 0; // (the page's shade does not blink between his phone and the mission that follows it)
    const phoneOver = Math.max(lessonsPhone?.op ?? 0, handOver, upOp, drOp, renew ? clamp(rin / 0.6) : 0), shade = phoneOver * (1 - pageOut); // (`phoneOver`: a phone is over the page, the mobile card keeps three rows)
    const rowArrow = {target: P.notifyCpr, to: OVER.x - OVER.edge - OVER.pad, op: prog(t, B.phone3 + 0.25, 0.4) * (1 - prog(t, B.pan, 0.3))}; // (the mobile film's, down from its card to the phone under it; the horizontal film has none: the phone is in the middle, over the page)
    // 15 · the ticket the late renewal raises, at the phone's right, level with the mission's card (the picture measures it), an arrow to it; the manager at its right. They go
    // as the renewal is opened
    const out = 1 - prog(t, B.ticketOut, XF);
    const raised = t < B.ticket || out <= 0.001 ? null : {op: out, pop: popped(t, B.ticket), arrow: after(t, B.ticket), face: popped(t, B.manager),
      mission: {...TICKET, pill: clock(Math.max(0, told.since(t, B.ticket)))}};
    // 17, 18 · his three certificates at the right, one under the other; the arrows out of the renewed mission to each; their Expires turning to the new date
    const certs = t < B.certs[0] ? null : {op: 1 - prog(t, B.artOut, TR), box: t >= B.allOn,
      cards: CERTS.map((c, i) => ({...c, pop: popped(t, B.certs[i]), expires: t >= B.updated + i * 0.12 ? EXPIRES.now : EXPIRES.old, bump: bump(t, B.updated + i * 0.12), arrow: prog(t, B.links + i * 0.12, 0.5)}))};
    return {sheet, web, lessonsPhone, issuedCard, upload, drill, renew, phoneOver, shade, rowArrow, raised, certs, cam};
  }
  return {
    words, layout, fps: CUT_FPS, B, captions: st.captions, scenes: [], marks: st.marks, hand, title: st.title, ui: st.ui, seconds: told.realAt(B.total), frames: Math.ceil(told.realAt(B.total) * CUT_FPS),
    ...told, cursorAt, stateAt,
    // (the motion look: no band, the sentences' key words drawn its way, captions for the voice, and what it needs: `motionLook`)
    look: motion ? {keywords: true, captions: true, motion: motionLook()} : null,
    // THE FILM'S ILLUSTRATION, from its first second to its last, in the plan's seconds (lib/storyboardIllustrations.mjs: the page shows it as a clip of its own at the right
    // of the videos, to be commented on): the motion look's certificates tracked by hand (to the end of the camera's way into the seal); every other telling's clipboard
    illustrations: motion ? [{id: 'notes', from: B.board - 0.3, to: B.web}] : [{id: 'clipboard', from: B.board - 0.3, to: B.web + XF}],
  };
  // THE MOTION LOOK OF THIS FILM (`MOTION_LAYOUT`; lib/remotion/motionCore.mjs; Training Innovation's `motionLook` is its model):
  //   scenes  "There is no need for managers to manually track them" is not the clipboard: THE CERTIFICATES TRACKED BY HAND (`notes`: a blue seal in the middle, a pill a
  //           certificate popping round it with its date, ticked by hand at "managers ... manually", the late one red at "track", all gray, struck and falling at "them"),
  //           then the camera goes INTO the seal, which becomes the backdrop. components/remotion/CertTrackingMotion.jsx draws it from these beats
  //   cams    THE CAMERA (motionCore `camAt`): a slow push through the pills; into the seal; the Certifications page a WINDOW that rises tilted, then is pushed in to the
  //           picture's edges a second before its first outline (`pushIn`); IN on the certificate's rows while they are opened and outlined (`ROWS`: the page 1.27 times,
  //           its left edge staying, the words then on a white plate), and again for each item's Validity; the page is not moved while a phone is over it (a push would
  //           cut its left edge or the phone); after the camera's move, a slow push through each scene
  //   tones   pale for the title and the certificates tracked by hand; BLUE from the seal on, to the closing title (the user's rule of 2026-12-03: bare white UI is always
  //           on the blue: the ticket and the three certificates after the camera's move were on the pale); pale for the closing title under the logo
  //   steps   a long line's words change as he goes on, each part his own words
  //   enters  his phone rises over the page each time it comes (the page comes with the camera)
  function motionLook() {
    const phone = {x: OVER.x + OVER.w / 2, y: OVER.y + OVER.h / 2}, big = {x: PH.x + PH.w / 2, y: 450};
    const pushAt = B.web - 0.55; // (the camera goes into the seal as the sentence's words have gone; the page's window rises out of its blue)
    const firstMark = at => Math.min(Infinity, ...st.marks.filter(m => m.from > at + 0.2).map(m => m.from));
    const pushIn = at => Math.max(at + 1.05, Math.min(at + 1.9, firstMark(at) - 1.0)); // a window is pushed in to the picture's edges: a second before its first outline
    const line = (at, pose, until) => ({at, pose, dur: Math.max(1.5, until - at), ease: 'line'});
    // in on the certificate's rows: the page's left edge stays; the picture then shows the page from its top bar (y 9, whole) down to y 718, and its table without
    // the details panel at its right (the widest tag ends at x 1258, the panel starts at 1267: measured on the picture). Seen on the frames: 1.25 about y 120 sliced
    // the top bar's words and left a sliver of the panel; about y 169 left the bottom of the selected tab's rectangle at the picture's top
    const ROWS = about(1.27, 0, 42);
    const cams = [
      line(B.board, about(1.07, SEAL.x, SEAL.y), pushAt),
      {at: pushAt, pose: about(16, SEAL.x, SEAL.y), dur: 0.5, ease: 'in'},
      {at: B.web - 0.02, pose: WINDOW_LOW, dur: 0}, {at: B.web, pose: WINDOW, dur: 1.0, ease: 'spring'}, {at: pushIn(B.web), pose: FULL_VIEW, dur: 0.9},
      {at: B.openCert - 0.8, pose: ROWS, dur: 0.9}, {at: B.phone1 - 0.6, pose: FULL_VIEW, dur: 0.7},   // (his certificate opened to its courses, Course A to its lessons)
      {at: B.drillOut - 0.2, pose: ROWS, dur: 0.9}, {at: B.phone3 - 0.6, pose: FULL_VIEW, dur: 0.7},   // (each item's Validity, in turn)
      {at: B.pan, pose: FULL_VIEW, dur: 0.2},
      line(B.pan + 0.8, about(1.04, 760, 400), B.ticketOut), {at: B.ticketOut, pose: FULL_VIEW, dur: 0.4},
      line(B.ticketOut + 0.6, about(1.04, big.x, big.y), B.certs[0] - 0.3), {at: B.certs[0] - 0.3, pose: FULL_VIEW, dur: 0.4},
      line(B.certs[0] + 0.5, about(1.035, 760, 380), B.artOut), {at: B.artOut, pose: FULL_VIEW, dur: 0.3},
    ].filter(k => Number.isFinite(k.at)).sort((a, b) => a.at - b.at);
    return {
      tones: [
        {at: 0, tone: 'pale'},
        {at: pushAt + 0.4, tone: 'blue', dur: 0.05, x: SEAL.x, y: SEAL.y}, // (the seal the camera has gone into IS the blue backdrop)
        // BLUE BEHIND BARE WHITE UI (the user, 2026-12-03: "if UI shown in video is white, like a mission chip or mission details with no phone border, always show a blue
        // background, but if we have a tablet with borders, phone with borders, we can show a white background"):
        // the ticket, the renewal opened outside his phone and the three certificates were on the pale from the camera's move on (`B.pan`); blue to the closing title
        // now, the purple arrows said again for the blue in MotionLook.css, `.is-on-blue`
        {at: B.artOut, tone: 'pale', x: big.x, y: big.y},                  // (the closing title under the logo: out of where the mission stood)
      ],
      // (the certificates tracked by hand; the clipboard is not in this telling: CertTrackingCut.jsx). They pop from the scene's start to "managers", are ticked where
      // the clipboard's rows were (`B.ticks`), the late one turns red where its date was circled (`B.circle`), they go where the clipboard was struck (`B.strike`)
      scenes: {notes: {from: B.board, seal: B.board + 0.2, pops: turns(B.board + 0.4, Math.max(B.board + 1.4, B.ticks[0] - 0.1), SHEET.rows.length, 0), ticks: B.ticks, late: B.circle, gone: B.strike, push: pushAt, out: pushAt + 0.5}},
      // THE WORDS CHANGE AS HE GOES ON, EACH PART HIS OWN WORDS (`plain`: at the words' own size; components/remotion/MotionLook.jsx `MotionKey`)
      steps: {
        page: [{at: B.colStatus - 0.35, key: ['Every Certificate, *With Its Status*'], plain: true}],
        issued: [{at: Number.isFinite(B.upon) ? B.upon - 0.25 : B.closes[0] - 0.4, key: ['Upon *Completing The Required Courses*'], plain: true}],
        card: [{at: B.cardExp - 0.4, key: ['And *When It Expires*'], plain: true}],
        tasks: [{at: Math.max(B.taskKind + 0.8, B.openTask - 0.7), key: ['Or To *Complete Tasks*'], plain: true}],
        taskSteps: [{at: B.drillIn - 0.3, key: ['The Task *Joins The Certificate*'], plain: true}],
        notified: [{at: B.notify - 0.35, key: ['*Prior To* Its Expiration'], plain: true}],
        renew: [{at: B.add2 - 0.5, key: ['The New Card', '*Uploaded*'], plain: true}],
        multiple: [{at: B.links - 0.3, key: ['Renewing The Item', '*Updates All*'], plain: true}],
        manualUpdate: [{at: B.each[0] - 0.25, key: ['Each And Every', '*Certificate*'], plain: true}],
      },
      cams,
      enters: {lessons: [B.phone1, 'rise'], drill: [B.task + XF, 'rise'], renew: [B.phone3, 'rise']},
      exits: {upload: B.task, drill: B.drillOut, web: B.pan},
      em: MOTION_EM, logo: 'conclusion',
      // the Certifications page is on: it is a window, and the art is cut where the page ends; it goes quickly as the camera moves on (the phone grows past the page's end)
      pageAt: t => prog(t, B.web, XF) * (1 - prog(t, B.pan, 0.3)),
    };
  }
}
// The cut made from these words (the same object for the same words: a few are kept)
export const makeCertTrackingCut = cutMaker(build);
