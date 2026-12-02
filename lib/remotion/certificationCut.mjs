// Automated Certification, the Remotion cut (the user, 2026-11-18: "make sure we have first 5 videos as slides of operations and training": Training's fifth; written, NOT played or
// rendered). It is the look `remotion` of lib/storyboardVariations.mjs on the board automated-certification-v2: on the All videos page that board then plays THIS film in Remotion's Player
// (components/StoryboardRemotionCut.jsx), and the Remotion project D:\Documents\Saas\videos renders it to an MP4 (composition CE-Cut, CE-Cut-Narrator). The art is
// components/remotion/CertificationCut.jsx: the certificate's card, the product's mission cards, the product's phone and the web app's two pages
// (components/sections/CertificationStage.jsx), set by THIS file as a function of the time, so a frame is the same in the Player and in a render.
//
// TOLD AS THE SECTION FILMS ARE (what they share, the style included, is lib/remotion/sectionCore.mjs, their pieces components/remotion/SectionParts.jsx): NO TABLET, ONE thread
// (Anna F's Food Safety Certification, from its expiration date to the dashboard that tracks it), a web page goes EDGE TO EDGE over the band (the CEO's rule for big boards), the
// words slide and are never more than two lines (`SAYS`: not the narration's, which the board's slides still say, lib/sections/automated-certification.mjs).
//
// FROM THE USER'S COMMENTS ON THE FILM (2026-11-22, four pins on the narrator's variation; checked as data in node, NOT looked at or played):
//   - "open mission down the pop into a phone, arrow down to a mission" (the renewal's scene, pinned under the certificate; asked which way: the card under the certificate, then
//     opened in a phone): THE ARROW GOES DOWN from the certificate to the Renew Certificate mission UNDER it; that mission then OPENS INSIDE THE PRODUCT'S PHONE at its right (Anna
//     F's: `Device`, as in the other Training films), and the document is uploaded THERE, in the same mission. No camera pan to another person's mission (it was Leo T's driver's
//     license, a bare panel in the middle of the room): one thread
//   - "stay here when talking about courses/expiration date and open phone on top of dashboard", and twice "same thing here as comment 2" (the lessons' page: "bring what's next"):
//     THERE IS NO TREE ANY MORE. Certifications STAYS from the courses to the last missed lesson, and what is assigned again is posted to ANNA F'S PHONE, WHICH OPENS ON TOP OF THE
//     PAGE, at its right over the details panel (asked where: at the right, the rows readable), a purple arrow from the row concerned to it. What happens to the certificate and
//     to the course is shown ON THE PAGE, in their own Status (Active, Inactive: the product's two states), each outlined
//   1 given        · the certificate, in the middle of the room: its expiration date, outlined
//   2 renew        · the certificate goes up; the renewal mission pops UNDER it on Anna F's board, a purple arrow DOWN from the certificate to it, the date it is raised on (30 days
//                    before) beside the arrow; the mission, outlined
//   3 upload       · the two glide to the left and the mission OPENS IN ANNA F'S PHONE at their right (an arrow from the card to the phone; the phone pops, the mission opens in it
//                    from its card); the cursor presses Add document: the renewed certificate, a third party's, is attached and its expiration date read from it, each outlined
//   4 courses      · the web app's Certifications, edge to edge: the cursor opens the certificate, its two courses come, each with its own validity, outlined in turn
//   5 reassign     · THE PAGE STAYS: Course A's Notification Period is outlined, Anna F's phone opens over the page (an arrow from that row to it) and the course's three lessons
//                    are posted to it one after the other, their timers running
//   6 kept         · she has done them: they are closed in the phone (gray, stopped, hers); the certificate's Status, Active, outlined
//   7 missed       · the other way: the lessons are posted again, nobody takes them, their timers run to red (fast: `agingOf`); the certificate's Status turns Inactive, outlined
//   8 lessons      · the phone goes (the certificate is Active again: the other way has been told); the cursor opens Course A, its three lessons come, each with its own validity,
//                    outlined in turn
//   9 lesson       · the page stays: Safe Food Temperatures' Notification Period is outlined, the phone opens over the page again and that ONE lesson is posted to it
//   10 lessonMissed · it waits, its timer runs to red; missed: Course A's Status turns Inactive, then the certificate's, each outlined in turn
//   11 dashboards  · People > People Certifications, edge to edge: Anna F's certificate first, then the list goes down; the Status and the Expiration Period columns, outlined in turn (the list's states are Active / Inactive, its fifth column Priority, which is not outlined: the user, 2026-11-20)
//   12 conclusion  · the closing title
// Pure: no React, no Remotion (so the names and the dates of the art are HERE: they are the section's, components/sections/CertificationStage.jsx).
import {CUT_FPS, CUT_H, CUT_W, M, POP, POST, clamp, clock, cursorPlan, cutMaker, mix, prog, story, voiceOf} from './cutCore.mjs';
import {CARD, DEVICE, EACH, IN_PHONE, MID, POPS, SHOW, TR, XF, agingOf, popped, step, tellers, tg} from './sectionCore.mjs';

export {CUT_FPS, CUT_H, CUT_W, IN_PHONE};
export const CERTIFICATION_CUT_ID = 'CE-Cut'; // (its id in the Remotion project, and where its retyped words are kept: edits.cuts['CE-Cut'])
// WRITTEN IN THE HAND OF AUTOMATED COACHING'S WORDS, AND SIMPLE (the user, 2026-11-20, once Reactive Training had been rewritten that way: "do the same for all three next
// videos"; checked as data in node, NOT looked at or played): the title says what should be, is there from the first frame and is underlined in yellow word by word with the
// voice; the narrator reads the title as written, then one plain sentence a scene, third person, what the software can do, about ten everyday words (never "you", no
// question, no full stop but the closing title's); a label names the benefit; the film ends on a closing title of two lines, typed in the middle, never fading.
export const TITLE_WORDS = {lines: ['Certificates Should Be Tracked', 'And Renewed Automatically'], mark: {all: true, kind: 'underline'}};
export const BOARD = {w: CUT_W, h: 744}; // a web page, edge to edge, from the picture's top to the band of the words (its straight edge, y 744)

// ---- the section's own names and dates (components/sections/CertificationStage.jsx: the certificate's card has Anna F's as its defaults; Certifications gives Course A a validity of 365
// days and a notification 30 days before, its lesson Safe Food Temperatures 180 days and 14 days: the dates below follow from the certificate's, issued on 09-23-2026) ----
export const PERSON = {name: 'Anna F', who: 'anna', avatar: '/avatars/02.png'};
export const COURSE = {title: 'Course A: Food Handling', lessons: [
  {id: 'a1', kind: 'Media', points: 10, title: 'Handwashing Basics'},
  {id: 'a2', kind: 'Media', points: 10, title: 'Safe Food Temperatures'},
  {id: 'a3', kind: 'Test', points: 20, title: 'Cross-Contamination'},
]};
const RENEWAL = {on: '08-24-2027', note: '30 days before it expires', card: '08-24-27', title: 'Renew Certificate'};
const COURSE_DUE = {card: '08-24-27'};
export const LESSON_DUE = {id: 'a2', card: '03-08-27'}; // (exported for the mobile film's card, which keeps this ONE lesson's row while her phone stands under it: components/remotion/CertificationCut.jsx)
const DONE = {exec: ['00:02:41', '00:03:05', '00:04:12'], pill: ['00:05:12', '00:06:40', '00:07:02']}; // (the course's lessons once Anna F has done them: the section's own times)
// THE RENEWAL MISSION AS IT IS OPENED IN HER PHONE (the section's Mission Details with its own words: CertificationStage.jsx `UPLOAD_MISSION`): the renewed certificate comes from
// outside (a third party's: the County Health's), so it is uploaded as a document and its expiration date is kept. It was another person's mission, Leo T's driver's license
export const RENEW_MISSION = {kind: 'Task', points: 10, title: RENEWAL.title, location: 'Kitchen / Certifications', who: PERSON.name, date: `${RENEWAL.card} 08:00 AM`,
  brief: 'Upload your renewed certificate. Its expiration date is tracked like any certificate.', attach: '1. Attach your renewed certificate', file: 'Food Safety Certificate.pdf',
  field: '2. Certificate expiration date', expires: '09-23-2028',
  doc: {head: 'CERTIFICATE', small: 'FOOD SAFETY', photo: PERSON.avatar, rows: [['Name', PERSON.name], ['Issued By', 'County Health'], ['Expires', '09-23-2028']]}};

// ---- the words: {id: [label, lines]} (retyped: edits.cuts['CE-Cut'], lib/remotion/cutWords.mjs). The label two or three words, the sentence two short lines, never more ----
const SAYS = {
  given: ['Expiration dates', ['A Certificate Is Given', 'An Expiration Date']],
  renew: ['Automated renewal', ['Before It Expires, People', 'Are Tasked To Renew It']],
  upload: ['Outside certificates', ['Third-Party Certificates', 'Can Be Uploaded']],
  courses: ['Courses inside', ['Its Courses Can Expire', 'On Different Dates']],
  reassign: ['Reassigned early', ['A Course Is Reassigned', 'Before It Expires']],
  kept: ['Done on time', ['Finishing It On Time', 'Keeps The Certificate']],
  missed: ['Deadline missed', ['Missing The Deadline', 'Expires The Certificate']],
  lessons: ['Lessons inside', ['Its Lessons Can Expire', 'On Different Dates']],
  lesson: ['One lesson', ['A Single Lesson', 'Can Be Reassigned']],
  lessonMissed: ['Chain reaction', ['Missing It Expires The', 'Course And Certificate']],
  dashboards: ['Live dashboards', ["Everyone's Certificates", 'Are Tracked Live']],
};
// the closing title, typed like the opening one; its id is the old closing sentence's, `conclusion` (retyped under it, its narrator's line under 'conclusion:voice')
export const CLOSING_WORDS = ['Taskmaverick Keeps Teams Certified', 'Without Chasing Anyone'];

// ---- the speeds of its own (the others: sectionCore) ----
const LIST = 1.2;            // the dashboard's list going down
const ROUND = POST.each * 2; // the course's lessons posted to Anna F's phone, one after the other
const RATE = 2000;           // a timer that waits, fast: orange in under a second, red in under two (sectionCore `agingOf`)
const SEEN = 0.5;            // what just happened (closed, late) is seen before what it does to the certificate
const PHONE_IN = 0.45;       // a phone that pops in
const BEFORE = 0.45;         // what a phone is opened for (the row's Notification Period) is outlined this long before the phone comes
const CLEAR = 0.35;          // the certificate and its mission are this long into their glide to the left when the phone pops where they were

// ---- where things stand (stage px; lib/remotion/sectionCore.mjs) ----
export const CERT = {w: 560, h: 316}; // the certificate's card, in its own px (automated-certification.css .sec-ac-card); it is scaled from its top left corner
// 1 to 3 · THE CERTIFICATE OVER THE MISSION IT RAISES (the user, 2026-11-22: "arrow down to a mission"): the certificate (`k` times its px) at the top, the arrow down (`drop` px
// between the two, `pad` at each end), the Renew Certificate card (`rk` times the board's) under it, the three centered in the room together, first about its middle (`mid`),
// then at the left (`aside`) of THE PHONE THE MISSION OPENS IN (`phone`: the product's, as tall as the room over the words allows, 28 px over and under it)
const KV = 0.75, RENEW_K = 1.25, DROP = 120, PAD = 12, GAP = 150, EDGE = 5;
export const CHAIN = (() => {
  const cw = CERT.w * KV, ch = CERT.h * KV, rw = CARD.w * RENEW_K, rh = CARD.h * RENEW_K, top = Math.round(MID.y - (ch + DROP + rh) / 2);
  const pk = (BOARD.h - 56) / DEVICE.h, pw = DEVICE.w * pk, x0 = Math.round(MID.x - (cw + GAP + pw) / 2);
  return {k: KV, cw, ch, rk: RENEW_K, rw, rh, top, drop: DROP, pad: PAD, cardY: top + ch + DROP, mid: MID.x, aside: x0 + cw / 2, phone: {x: x0 + cw + GAP, y: 28, k: pk, w: pw, h: DEVICE.h * pk}};
})();
// 5 to 7, 9, 10 · ANNA F'S PHONE OVER CERTIFICATIONS (the user, 2026-11-22: "open phone on top of dashboard"; asked where: at the right, the rows readable): the product's phone,
// `k` times its px, at the page's right over the details panel (the table ends at x 1267: every column that is outlined stays in view), in the middle of the page's height
export const OVER = (() => { const k = 0.84, w = DEVICE.w * k, h = DEVICE.h * k; return {k, w, h, x: Math.round(CUT_W - w - 30), y: Math.round((BOARD.h - h) / 2), edge: EDGE, pad: PAD}; })();
// a face on a phone, over its island (as Automated Coaching's and Reactive Training's are): the island's middle, down from the phone's top, in the phone's own px; the face's
// size for a phone seen at its own size
export const FACE = {island: DEVICE.bezel + 12 + 17.5, size: 86};
const faceOn = (x, y, k) => { const s = FACE.size * k; return {x: x + (DEVICE.w * k - s) / 2, y: y + FACE.island * k - s / 2, s}; };

// ---- what the cursor presses and what is outlined: each layer says its name (`data-rc-layer`, SectionParts.jsx `Layer`); a card is named by its id ----
const P = {
  expires: tg('chain', 'cert-expires'), renew: tg('chain', 'renew'),
  add: tg('opened', 'add-document'), pdf: tg('opened', 'pdf-license'), field: tg('opened', 'field-expires'),
  toggleCert: tg('certs', 'toggle-cert'), valA: tg('certs', 'val-course-a'), valB: tg('certs', 'val-course-b'),
  toggleA: tg('certs', 'toggle-course-a'), valA1: tg('certs', 'val-a1'), valA2: tg('certs', 'val-a2'), valA3: tg('certs', 'val-a3'),
  notifyA: tg('certs', 'notify-course-a'), notifyL: tg('certs', `notify-${LESSON_DUE.id}`), status: tg('certs', 'status-cert'), courseStatus: tg('certs', 'status-course-a'),
  annaRow: tg('people', 'cert-0-0'), colStatus: tg('people', 'col-status'), colExpiration: tg('people', 'col-expiration'),
};

// ---- the cut, made from its words ----
// words: {key: text}: a sentence's id, '<id>:kicker' or 'title' -> its lines ('\n'). -> the cut: its beats (`B`), its words (`captions`, `title`), its length (`seconds`, `frames`) and what
// follows the time: `stateAt` (every piece of the picture, where it is and what it shows), `marksAt`, `cursorAt`, `artAt`.
// What the NARRATOR says, line by line (the layout `NARRATOR`, the look `remotion-narrator`; the user, 2026-11-16: "for all videos add a narrator style voice over variation ... the same
// video just with a narrator behind it instead of reading what's on screen", as Increased Efficiency's Variation 10): the screen shows the same words, the voice talks to the viewer about
// what is shown, in the second person. A sentence stays as long as the narrator talks (the voice sets the pace: lib/remotion/cutCore.mjs `story`). Change a line here, or retype it on the
// Titles panel ('<id>:voice'), then make the voice again (`npm run gen:voice -- --layout narrator`). Written, NOT played.
// (IN THE HAND OF AUTOMATED COACHING'S, SIMPLE: he reads the title as written, then one plain sentence a scene: the user, 2026-11-20)
export const NARRATION = {
  title: "Certificates Should Be Tracked And Renewed Automatically",
  given: "Each certificate can be given an expiration date",
  renew: "Before it expires, the person can be tasked to renew it",
  upload: "Third-party certificates can be uploaded, and tracked too",
  courses: "A certificate can include courses, each with its own expiration",
  reassign: "A course can be reassigned before it expires",
  kept: "Completing it on time keeps the certificate active",
  missed: "Missing the deadline expires the certificate",
  lessons: "Each lesson of a course can also have its own expiration",
  lesson: "A single lesson can be reassigned on its own",
  lessonMissed: "Missing it expires the course, and the certificate",
  dashboards: "Dashboards show each certificate's status, and its expiration period", // (the user, 2026-11-20: "expiration date not priority!", then "experiation period sorry": the column's own name)
  conclusion: "Taskmaverick keeps teams certified, without chasing anyone.",
};
// `layout`: none, or `NARRATOR` (lib/remotion/cutCore.mjs): the same film with the narrator's voice
function build(words, {layout = null} = {}) {
  const st = story(words, {title: TITLE_WORDS, slide: true, ...voiceOf(CERTIFICATION_CUT_ID, layout, NARRATION)}), {B, captions, mark} = st;
  const {hand, click, leave, finish: handDone} = cursorPlan();
  const {say, next, last, acted, shown, each, read} = tellers(st, SAYS);
  // the title is there from the first frame, its words underlined in yellow as the narrator reads it (Automated Coaching's title)
  st.title.still = true;
  B.mark = 0.9;

  // 1 · the certificate comes in as the title goes; its expiration date, outlined
  B.board = B.titleOut + 0.15;
  const given = say('given', B.board + TR * 0.55);
  each(given, Math.max(given.written, B.board + TR), [P.expires], 6);
  // 2 · before it expires: the certificate goes up; the renewal mission pops UNDER it (the arrow down to it and the date it is raised on come after it), outlined
  const renew = say('renew', next(given));
  B.up = renew.at;
  B.renew = Math.max(renew.written, B.up + M);
  shown(renew, B.renew + M);
  mark(B.renew + M, renew.until, [P.renew], 6);
  // 3 · that mission OPENS IN A PHONE: the certificate and its mission glide to the left as the words come, Anna F's phone pops at their right (an arrow from the card to it)
  // and the mission opens in it from its card; the cursor presses Add document: the renewed certificate is attached, then its expiration date kept, each outlined
  // (the phone pops once the two have cleared its place, `CLEAR` s into their glide; the mission opens in it a moment after)
  const upload = say('upload', next(renew));
  B.open = upload.at;
  B.pops = B.open + CLEAR;
  B.unfold = B.pops + 0.3;
  B.add = click(Math.max(upload.written, B.unfold + M), P.add);
  leave();
  B.attached = B.add + 0.15;
  each(upload, B.attached + 0.45, [P.pdf, P.field], 5);
  // 4 · the web app's Certifications comes in over them, edge to edge; the cursor opens the certificate: its two courses, each with its own validity, outlined in turn
  const courses = say('courses', next(upload));
  B.web = courses.at;
  B.openCert = click(Math.max(courses.written, B.web + XF), P.toggleCert);
  leave();
  each(courses, B.openCert + M + 0.1, [P.valA, P.valB], 4);
  // 5 · THE PAGE STAYS (the user, 2026-11-22: "stay here when talking about courses/expiration date and open phone on top of dashboard"): Course A's Notification Period is
  // outlined (it is assigned again that long before it expires), then Anna F's phone opens over the page, an arrow from that row to it, and the course's lessons are posted to
  // it one after the other
  const reassign = say('reassign', next(courses));
  B.notify = reassign.written;
  B.phone = B.notify + BEFORE;
  B.posts = COURSE.lessons.map((_, i) => B.phone + PHONE_IN + 0.15 + i * ROUND);
  acted(reassign, B.posts[B.posts.length - 1] + POPS + 0.6);
  mark(B.notify, reassign.until, [P.notifyA], 5);
  // 6 · done on time: as the last word is written her lessons are closed in the phone; then the certificate's Status (Active), outlined
  const kept = say('kept', next(reassign));
  B.done = kept.written;
  B.ok = B.done + SEEN;
  shown(kept, B.ok + POPS);
  mark(B.ok + POPS, kept.until, [P.status], 6);
  // 7 · the other way: as these words come the lessons are posted again; nobody takes them: from the last word their timers run fast to red; the deadline is missed, and the
  // certificate's Status turns Inactive, outlined
  const missed = say('missed', next(kept));
  B.again = missed.at;
  const lateC = agingOf({real: st.realAt, pop: B.again, tick: missed.written, rate: RATE});
  B.late = lateC.red;
  B.expired = B.late + SEEN;
  shown(missed, B.expired + POPS);
  mark(B.expired + POPS, missed.until, [P.status], 6);
  // 8 · the page still: the phone goes as these words come (and the certificate is Active again: the other way has been told); the cursor opens Course A: its three lessons,
  // each with its own validity, outlined in turn
  const lessons = say('lessons', next(missed));
  B.web2 = lessons.at;
  B.openCourse = click(Math.max(lessons.written, B.web2 + XF), P.toggleA);
  leave();
  each(lessons, B.openCourse + M + 0.1, [P.valA1, P.valA2, P.valA3], 4);
  // 9 · the page stays again ("same thing here as comment 2 bring what's next"): that ONE lesson's Notification Period is outlined, the phone opens over the page and the lesson
  // is posted to it
  const lesson = say('lesson', next(lessons));
  B.notify2 = lesson.written;
  B.phone2 = B.notify2 + BEFORE;
  B.post2 = B.phone2 + PHONE_IN + 0.15;
  shown(lesson, B.post2 + POPS);
  mark(B.notify2, lesson.until, [P.notifyL], 5);
  // 10 · it waits: from the last word its timer runs fast to red; missed: Course A's Status turns Inactive, then the certificate's, each outlined in turn
  const lessonMissed = say('lessonMissed', next(lesson));
  const lateL = agingOf({real: st.realAt, pop: B.post2, tick: lessonMissed.written, rate: RATE});
  B.late2 = lateL.red;
  B.courseX = B.late2 + SEEN;
  B.certX = B.courseX + EACH;
  each(lessonMissed, B.courseX + POPS, [P.courseStatus, P.status], 6);
  // 11 · People > People Certifications comes in over the page, edge to edge (the phone goes): Anna F's certificate first; then the list goes down; the Status and the
  // Expiration Period columns, in turn
  const dashboards = say('dashboards', next(lessonMissed));
  B.web3 = dashboards.at;
  B.row = Math.max(dashboards.written, B.web3 + XF);
  B.list = B.row + SHOW;
  mark(B.row, B.list - 0.1, [P.annaRow], 4);
  each(dashboards, B.list + LIST, [P.colStatus, P.colExpiration], 5);
  // 12 · the closing words, over the dashboard: read, then the words go, then the picture
  // (THE CLOSING TITLE: the picture goes with the words before it, and the title is typed in the middle as the opening one is, `closing`; the film ends on it, `stays`)
  B.artOut = st.until(dashboards);
  const conclusion = st.say('conclusion', '', CLOSING_WORDS, next(dashboards) + 0.25);
  conclusion.closing = true;
  conclusion.stays = true;
  read(conclusion);
  B.end = last(conclusion);
  B.total = B.end - 0.15; // (the film's last frame is before these words would have gone)

  const told = st.finish();
  told.artAt = t => ({op: prog(t, B.board, TR) * (1 - prog(t, B.artOut, TR)), x: 0, y: 0});
  { const shade = told.shadeAt; told.shadeAt = t => shade(t) * (1 - prog(t, B.artOut, TR)); } // (no band's color under the closing title)
  const cursorAt = handDone();

  // ---- what the picture shows at `t` ----
  const after = (t, at) => Math.min(1, Math.max(0, (popped(t, at) - 0.4) / 0.6)); // (an arrow, and what is written beside it, come after what it goes to)
  const bump = (t, at) => 1 + 0.16 * (prog(t, at - 0.15, 0.3) - prog(t, at + 0.45, 0.3)); // (a timer's pill, or a state's words, pop once as they change)
  const grown = p => mix(0.9, 1, POP(p)); // (a phone that pops in: from a little smaller, about its middle)
  const phoneAt = (base, p) => { const g = grown(p), w = DEVICE.w * base.k, h = DEVICE.h * base.k; return {x: base.x + (w * (1 - g)) / 2, y: base.y + (h * (1 - g)) / 2, k: base.k * g}; };
  const posted = (l, id, date, at, t, aging = null) => { // a lesson on the phone's board, open: its timer from the moment it is posted (`aging`: one that waits, fast to red)
    const s = aging ? aging.seconds(t) : told.since(t, at);
    return {id, kind: l.kind, points: l.points, title: l.title, date, pop: popped(t, at), pill: clock(s), tone: aging ? aging.tone(s) : 'green', pillPop: aging ? aging.pillPop(t) : 1, who: null, avatar: null, exec: null};
  };
  const due = LESSON_DUE.id, dueLesson = COURSE.lessons.find(l => l.id === due);
  function stateAt(t) {
    // 1 to 3 · the certificate (in the middle, then over the mission it raises), the arrow down and the date beside it, the mission's card on Anna F's board; they glide to the
    // left as the mission opens in her phone, an arrow from the card to the phone; all of it goes as Certifications comes
    const up = step(t, B.up), left = step(t, B.open), here = 1 - prog(t, B.web, XF), cx = mix(CHAIN.mid, CHAIN.aside, left), k = mix(1, CHAIN.k, up), level = CHAIN.cardY + CHAIN.rh / 2;
    const chain = {
      op: here,
      cert: {x: cx - (CERT.w * k) / 2, y: mix(MID.y - CERT.h / 2, CHAIN.top, up), k, badge: null, expired: false},
      down: {x: cx, from: CHAIN.top + CHAIN.ch + CHAIN.pad, to: CHAIN.cardY - CHAIN.pad, op: after(t, B.renew)},
      when: {x: cx + 26, y: CHAIN.top + CHAIN.ch + CHAIN.drop / 2, op: after(t, B.renew), date: RENEWAL.on, note: RENEWAL.note, missed: false},
      name: {x: cx - CHAIN.rw / 2, y: CHAIN.cardY - 22, op: popped(t, B.renew), text: PERSON.name},
      card: t >= B.renew ? {id: 'renew', x: cx - CHAIN.rw / 2, y: CHAIN.cardY, k: CHAIN.rk, pop: popped(t, B.renew),
        mission: {kind: RENEW_MISSION.kind, points: RENEW_MISSION.points, title: RENEWAL.title, date: RENEWAL.card, time: '08:00 AM', tone: 'green', who: null, exec: null, pill: clock(told.since(t, B.renew))}} : null,
      link: {id: 'opens', from: [cx + CHAIN.rw / 2 + CHAIN.pad, level], to: [CHAIN.phone.x - EDGE - CHAIN.pad, level], op: after(t, B.pops + 0.25)},
    };
    // 3 · the phone the mission opens in: it pops at the right of the two, the mission opening in it from its card; the document attached; its timer is the card's own
    const pin = clamp((t - B.pops) / PHONE_IN), at3 = phoneAt(CHAIN.phone, pin);
    const opened = {op: clamp(pin / 0.6) * here, ...at3, face: {...faceOn(at3.x, at3.y, at3.k), name: PERSON.name, src: PERSON.avatar},
      expand: prog(t, B.unfold, M), doc: t >= B.attached ? 'done' : 'ask', timer: clock(told.since(t, B.renew))};
    // 4 to 10 · Certifications, which STAYS: the certificate opening to its courses (`level` 0 to 1), then Course A to its lessons (1 to 2); Course B stays closed. What happens
    // to the certificate and to Course A is in their own Status: Active (bumped once as her lessons are closed), Inactive when a deadline is missed; Active again as the second
    // part starts
    const inactive = (t >= B.expired && t < B.web2) || t >= B.certX;
    const certs = {
      op: prog(t, B.web, XF) * (1 - prog(t, B.web3, XF)),
      level: prog(t, B.openCert, M) + prog(t, B.openCourse, M), openB: 0,
      live: {cert: {status: inactive ? 'Inactive' : 'Active', pop: bump(t, B.ok) * bump(t, B.expired) * bump(t, B.certX)}, course: {status: t >= B.courseX ? 'Inactive' : null, pop: bump(t, B.courseX)}},
    };
    // 5 to 7, 9, 10 · Anna F's phone over the page: the whole course's turn (its three lessons posted; closed once she has done them; posted again and left to wait), then the
    // one lesson's (posted, then left to wait); an arrow from the row concerned (its Notification Period) to the phone
    const second = t >= B.phone2, show = clamp((t - (second ? B.phone2 : B.phone)) / PHONE_IN), seen = 1 - prog(t, second ? B.web3 : B.web2, XF), at5 = phoneAt(OVER, show);
    let cards, closed = false;
    if (second) cards = t >= B.post2 ? [posted(dueLesson, `post-${due}`, LESSON_DUE.card, B.post2, t, lateL)] : [];
    else if (t >= B.again) cards = COURSE.lessons.flatMap((l, i) => (t >= B.again + i * POST.each ? [posted(l, `post-${l.id}`, COURSE_DUE.card, B.again + i * POST.each, t, lateC)] : []));
    else if (t >= B.done) { closed = true; cards = COURSE.lessons.map((l, i) => ({id: `post-${l.id}`, kind: l.kind, points: l.points, title: l.title, date: COURSE_DUE.card, pop: 1, pill: DONE.pill[i], tone: 'gray', pillPop: bump(t, B.done), who: PERSON.name, avatar: PERSON.avatar, exec: DONE.exec[i]})); }
    else cards = COURSE.lessons.flatMap((l, i) => (t >= B.posts[i] ? [posted(l, `post-${l.id}`, COURSE_DUE.card, B.posts[i], t)] : []));
    const over = {op: clamp(show / 0.6) * seen, ...at5, shade: show * seen, face: {...faceOn(at5.x, at5.y, at5.k), name: PERSON.name, src: PERSON.avatar},
      tabs: [{label: `Open - ${closed ? 0 : cards.length}`, active: !closed}, {label: 'Claimed - 0'}, {label: `Closed - ${closed ? cards.length : 0}`, active: closed}], cards,
      link: {id: 'assigned', target: second ? P.notifyL : P.notifyA, to: OVER.x - OVER.edge - OVER.pad, op: clamp((show - 0.3) / 0.5) * seen}};
    // 11, 12 · People Certifications: its list going down
    const people = {op: prog(t, B.web3, XF), scroll: {to: 'person-5', p: prog(t, B.list, LIST)}};
    return {chain, opened, certs, over, people};
  }

  return {
    words, layout, fps: CUT_FPS, B, captions, scenes: [], marks: st.marks, hand, title: st.title, ui: st.ui, seconds: told.realAt(B.total), frames: Math.ceil(told.realAt(B.total) * CUT_FPS),
    ...told, cursorAt, stateAt,
  };
}

// The cut made from these words (the same object for the same words: a few are kept)
export const makeCertificationCut = cutMaker(build);
