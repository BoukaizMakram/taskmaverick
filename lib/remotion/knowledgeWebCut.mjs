// KNOWLEDGE CONTINUITY, the website's film (the user, 2026-12-05, with the narration of November 25 (4): "do all the videos from Risk Prevention to Knowledge Continuity,
// and put them in website"). The narrator says the section's thirteen lines WORD FOR WORD, a scene a line; no STEP line is needed (no mission is opened from its card, and each
// page is named by the script's own line as it comes). ONE piece of knowledge is followed all the way: the store's OPENING CHECKLIST, from the Organization Library to the
// phones, the Knowledge Base and the Marketplace. Ben R is the person of the team; nothing about food.
//
// WHOSE WAY EACH SCENE IS (a scene an old film has is shown that film's way, with its own pieces):
//    1 title       · "Successful Business Cannot Be / Dependent On Tribal Knowledge": there from the first frame, underlined with the voice (Automated Coaching's hand).
//                    The motion look: a drawing round it, no words (`tribal`: one person holds what the team needs to know; he leaves, it is lost)
//    2 stores      · DRAWN, every telling (mine: components/remotion/KnowledgeWebMotion.jsx `MotionStore`): what is in a head, a binder and loose notes flows into the
//                    product's mark, and out of it as missions to a team. The motion look: the camera goes INTO the blue disc, which is the next backdrop (Certification's seal)
//    3 library     · Missions › Main Library edge to edge (a WINDOW in the motion look): STANDARDIZING ENTERPRISE's page (`LibraryPage`), its tab outlined at "Library",
//                    its Title column whole at "Missions" (the dashboards' way, `BoardMarks`); the film's own rows, nothing about food
//    4 kinds       · the three sources, then EIGHT MISSION CARDS, each at its word, two columns of four, 1.2 times the board's (the product's `Card`; a Media mission's lesson
//                    says Audio, Video or Image): Standardizing's "the manual becomes missions", told with cards only; on blue in the motion look, no outline
//    5 base        · the team's tablet, TRAINING INNOVATION's way (`MotionTablet`, `Crew`, `KnowledgeBase`): a person takes a mission in a straight line and sits on it,
//                    Menu, Knowledge Base, an item opened (the store's opening hours, a real photograph)
//    6 assign      · STANDARDIZING's: the Library stays, the mission's row is clicked, its side panel, its Assigned tab, People and Team Boards outlined; then Ben R's phone
//                    and the Operations Team's open ON TOP OF THE PAGE and the mission pops on each
//    7 edited      · STANDARDIZING's: Actions, the mission builder over the library, the title typed again; then the tree: the library's mission and its two copies,
//                    the line drawn to each, both retitled at once, outlined
//    8 market      · Missions › Marketplace: POWERING FRANCHISING's page (`MarketplacePage`), a consultant's: its tab, its Vendor filter, its catalogs popping
//    9 imports     · FRANCHISING's: Import pressed on a catalog; then one mission sent to many: the marketplace's mission, a line branching down to each client's copy
//   10 marketEdit  · FRANCHISING's: the builder over the cards, a word typed in front of the title; the cards again, each copy retitled in turn, outlined
//   11 revenue     · DRAWN, every telling (mine, `MotionRevenue`): the marketplace made public, third parties adopting it in growing numbers, the revenue a month counted up
//   12 mechanism   · a title in the middle (CutParts `ClosingTitle`); the motion look: a drawing round it, no words (missions filed on a shelf, then fanning out to people)
//   13 conclusion  · the closing title, never fading; the motion look: under the logo, and what the first drawing lost is kept as the person leaves
import {CURSOR, CUT_FPS, CUT_H, CUT_W, FIT, M, OUT, SAID, clamp, clock, cursorPlan, cutMaker, prog, story, voiceOf, TIGHT} from './cutCore.mjs';
import {cutVoiceMeasured, cutVoiceSeconds} from './cutVoice.mjs';
import {voiceClock} from './efficiencyVoice.mjs';
import {CARD, CREW, MID, POPS, TABLET, TR, XF, crewAt, on, popped, tellers, tg} from './sectionCore.mjs';
import {ISLAND, LAP, ON_PHONE, OVER, TREE} from './standardizingCut.mjs';
import {SPREAD} from './franchisingCut.mjs';
import {WHOLE as FULL_VIEW, WINDOW, WINDOW_LOW, about} from './motionCore.mjs';

export {CUT_FPS, CUT_H, CUT_W, ISLAND, LAP, ON_PHONE, OVER, TREE, SPREAD, TABLET};
export const KNOWLEDGE_WEB_BOARD = 'website-knowledge'; // the board it is kept under (content/storyboard/website-knowledge.json)
export const KNOWLEDGE_WEB_CUT_ID = 'KC-Cut';           // its id in the Remotion project, and where its retyped words are kept: edits.cuts['KC-Cut']

export const TITLE_WORDS = {lines: ['Successful Business Cannot Be', 'Dependent On Tribal Knowledge'], mark: {all: true, kind: 'underline'}};
export const BOARD = {w: CUT_W, h: 744}; // a web page, edge to edge, from the picture's top to the band of the words
// a title in the middle, mid-film (line 12), and the closing title (line 13)
export const MECHANISM_WORDS = ['Taskmaverick Provides An', 'Innovative Mechanism To Store', 'And To Spread Knowledge'];
export const CLOSING_WORDS = ['Information And Strategies', 'Are Never Lost, When Key People', 'Become Absent Or Lost'];

// the words on the screen of the film told without the narrator: {id: [label, two short lines]} (mine, in Automated Coaching's hand)
export const SAYS = {
  stores: ['Knowledge Kept', ['Strategy And Information Can Be', 'Stored And Transferred']],
  library: ['Organization Library', ['Strategy And Information Can Be', 'Stored As Missions']],
  kinds: ['Every Kind Of Mission', ['Anything Learned Can Become', 'A Mission Of Its Own Type']],
  base: ['Knowledge Base', ['Information Can Be Reached', 'While Teams Work']],
  assign: ['Assigned Missions', ['Information Can Be Spread', 'To People Or Teams']],
  edited: ['Automatic Updates', ['One Edit In The Library', 'Can Update Everyone']],
  market: ['Dedicated Marketplace', ['Consultants And Franchisors', 'Can Store Their Strategies']],
  imports: ['Imported Knowledge', ['Clients And Franchisees Can', 'Import From The Marketplace']],
  marketEdit: ['Instant Updates', ['One Edit In The Marketplace', 'Can Update Every Client']],
  revenue: ['Recurring Revenue', ['A Public Marketplace Can', 'Earn From Third-Party Adoption']],
};
// WHAT THE NARRATOR SAYS: THE USER'S SCRIPT, WORD FOR WORD (the narration of November 25 (4), section "Knowledge Continuity"), in its order. No STEP line.
export const NARRATION = {
  title: 'Successful business cannot be dependent on tribal knowledge',
  stores: 'Taskmaverick systematically stores and transfers business strategy and information',
  library: 'In the Organization Library, strategy and information are divided and stored as Missions',
  kinds: 'Every strategy built, experience learned, or knowledge acquired becomes a Process, Task, Checklist, Survey, Audit, Audio, Video, or Image',
  base: 'All such information is available to teams while they work, in the knowledge base',
  assign: 'From the Library, the information is spread by assigning it as Missions to people or teams',
  edited: 'When a mission is edited in the Library, every person and team are automatically updated',
  market: 'A dedicated Marketplace is offered to Consultants and Franchisors to store information and strategies',
  imports: "A Consultant's clients or a Franchisee can import information from the Marketplace",
  marketEdit: 'Editing the content in the Marketplace instantly updates all Clients or Franchisees',
  revenue: 'Consultants and Franchisors who make their Marketplaces public could generate a recurring revenue from third-party adoption',
  mechanism: 'Taskmaverick provides an innovative mechanism to store and to spread knowledge',
  conclusion: 'Information and strategies are never lost, when key people become absent or lost',
};
export const MOTION_LAYOUT = 'narrator-motion';
export const STEP_LINES = {}; // (none: see the head)
// THE MOTION LOOK'S KEY WORDS: excerpts of the words being said, what matters between two `*` (a line under a page: 46 letters at most); a long line's words change as
// he goes on (`steps`, in `motionLook`)
const MOTION_WORDS = {
  stores: ['Taskmaverick *Stores And Transfers*'],
  library: ['In The *Organization Library*'],
  kinds: ['Every *Strategy Built*'],
  base: ['Available To Teams *While They Work*'],
  assign: ['From The Library, *Assigning It As Missions*'],
  edited: ['A Mission Is *Edited In The Library*'],
  market: ['A Dedicated *Marketplace*'],
  imports: ["*A Consultant's Clients* Or A Franchisee"],
  marketEdit: ['*Editing The Content* In The Marketplace'],
  revenue: ['Make Their Marketplaces *Public*'],
};
const MOTION_EM = {title: ['Tribal', 'Knowledge'], mechanism: ['Store', 'Spread', 'Knowledge'], conclusion: ['Never', 'Lost']};

// ---- the film's people and its one mission ----
export const PERSON = {name: 'Ben R', key: 'ben', avatar: '/avatars/03.png'};
// THE ONE MISSION FOLLOWED (Standardizing's Opening Checklist, retitled in the library as that film retitles it; then a word typed in front of it in the Marketplace)
export const PREFIX = 'New ';
export const MISSION = {kind: 'Checklist', points: 25, title: 'Opening Checklist', retitled: 'Store Opening Checklist', library: 'opening'};
// (the mission as the side panel and the builder take it: Standardizing's `OPENING` with this film's teams)
export const MISSION_DATA = {title: MISSION.title, type: 'Checklist', folder: 'Operations', guide: 'Open the store the same way every day, step by step.', alert: 'Unlock the doors only at 8:00 AM.',
  team: ['Operations Team', 'Front Desk'], category: 'Operations', tag: ['Opening'], steps: ['Lights and music are on?', 'Registers are counted?', 'Aisles are clear and clean?', 'Doors unlocked at 8:00 AM?']};
// the Library's rows (Standardizing's page with rows any business has)
const lib = (id, title, type, rest = {}) => ({id, title, type, guide: true, alert: false, team: [], process: '-', course: '-', cert: '-', category: 'Operations', tag: ['General'], ...rest});
export const LIBRARY_ROWS = [
  lib('opening', MISSION.title, 'Checklist', {alert: true, team: ['Operations Team', '+2'], tag: ['Opening']}),
  lib('restock', 'Restock Front Shelves', 'Task', {team: ['Stock Team'], tag: ['Inventory']}),
  lib('experience', 'Customer Experience Survey', 'Survey', {team: ['Front Desk'], category: 'Service', tag: ['Customers']}),
  lib('safety', 'Workplace Safety Audit', 'Audit', {alert: true, team: ['Operations Team', '+1'], process: 'Daily Safety', category: 'Compliance', tag: ['Safety']}),
  lib('shelving', 'Stock Shelving Training', 'Media', {team: ['Stock Team'], course: 'New Hire', category: 'Training', tag: ['Training']}),
  lib('lifting', 'Safe Lifting Test', 'Test', {team: ['Stock Team'], course: 'New Hire', category: 'Training', tag: ['Training']}),
  {id: 'procedures', folder: true, title: 'Store Procedures', count: 24, category: 'Operations', tag: ['Store']},
  lib('closing', 'Closing Checklist', 'Checklist', {alert: true, team: ['Operations Team', '+2'], tag: ['Closing']}),
  lib('restroom', 'Restroom Check', 'Checklist', {team: ['Front Desk'], tag: ['Cleaning']}),
  lib('returns', 'Returns Log', 'Survey', {team: ['Front Desk'], process: 'Daily Close', category: 'Service', tag: ['Returns']}),
  lib('equipment', 'Equipment Inspection', 'Audit', {team: ['Maintenance'], category: 'Maintenance', tag: ['Equipment']}),
  {id: 'hr', folder: true, title: 'Human Resources', count: 18, category: 'HR', tag: ['HR']},
  lib('breaks', 'Break Policy', 'Media', {team: ['All Staff'], category: 'HR', tag: ['Policy']}),
  lib('dress', 'Dress Code', 'Task', {team: ['All Staff'], category: 'HR', tag: ['Policy']}),
  lib('cash', 'Cash Handling', 'Media', {team: ['Cashiers'], course: 'New Hire', category: 'Training', tag: ['Register']}),
];
// who the mission is assigned to (Standardizing's `SENT`: a person and a team, each with two missions already on their board)
export const BEN = {id: 'ben', name: 'Ben R', sub: 'Personal Board', board: 'Personal Board', faces: ['/avatars/03.png'], time: '08:00 AM',
  missions: [['Checklist', 15, 'Restroom Check', 3090, '07:00 AM'], ['Task', 10, 'Restock Shelves', 2530, '07:15 AM']]};
export const OPS = {id: 'ops', name: 'Operations Team', sub: 'Team Board', board: 'Operations Team', faces: ['/avatars/02.png', '/avatars/01.png', '/avatars/04.png'], time: '08:00 AM',
  missions: [['Audit', null, 'Workplace Safety Audit', 2720, '06:00 AM'], ['Survey', 15, 'Customer Experience Survey', 1985, '06:30 AM']]};
export const SENT = [BEN, OPS];
// 4 · what was learned (three sources), and the eight kinds of mission it becomes, in the script's order: [id, kind, points, title, a Media mission's lesson]
export const SOURCES = [['strategy', 'Strategy Built'], ['experience', 'Experience Learned'], ['knowledge', 'Knowledge Acquired']];
export const KIND_LIST = [['process', 'Process', 50, 'Store Opening Process'], ['task', 'Task', 10, 'Unlock The Doors'], ['checklist', 'Checklist', 25, MISSION.title], ['survey', 'Survey', 15, 'Opening Feedback Survey'],
  ['audit', 'Audit', 30, 'Store Opening Audit'], ['audio', 'Media', 5, 'Morning Briefing', 'Audio'], ['video', 'Media', 5, 'How To Open The Store', 'Video'], ['image', 'Media', 5, 'Store Layout Map', 'Image']];
// (their place: the sources a column at the left, an arrow, the cards two columns of four, the group centered over the band)
export const KINDS = (() => {
  const k = 1.2, w = CARD.w * k, h = CARD.h * k, gap = 16, colGap = 30, pill = {w: 336, h: 76, pitch: 112}, lane = 96;
  const x0 = Math.round((CUT_W - (pill.w + lane + 2 * w + colGap)) / 2), cx = x0 + pill.w + lane, top = Math.round((BOARD.h - (4 * h + 3 * gap)) / 2);
  return {k, w, h, pill, srcAt: i => ({x: x0, y: MID.y + (i - 1) * pill.pitch - pill.h / 2}), at: i => ({x: cx + Math.floor(i / 4) * (w + colGap), y: top + (i % 4) * (h + gap)}),
    arrow: {from: [x0 + pill.w + 14, MID.y], to: [cx - 14, MID.y]}};
})();
// 5 · the team's tablet (Training Innovation's): its team, who takes which mission, its Knowledge Base and the item that is opened
export const TABLET_TITLES = {'Restock Dry Storage': 'Restock Supplies', 'Clean The Slicer': 'Clean The Workspace'};
export const TABLET_TEAM = [{who: 'anna', name: 'Anna F', row: 0}, {who: 'leo', name: 'Leo T', row: 1}, {who: 'carla', name: 'Carla M', row: 2}];
export const TABLET_WORK = {id: 'open-1', by: 'anna', name: 'Anna F'};
export const KB = {opened: 1, title: 'Opening Hours, Contacts And Policies', picture: '/storyboard-art/mt-company-info.jpg',
  items: [['Punctuality', '08-28-26', '09:13 PM'], ['Store Opening', '05-02-26', '12:44 AM'], ['Workplace Safety', '07-31-26', '08:47 PM'], ['Customer Service', '07-08-26', '07:41 PM'],
    ['Procedures', '04-14-26', '02:03 AM'], ['Timesheet Filing', '03-27-26', '12:15 AM'], ['Onboarding', '08-20-26', '11:54 PM']]};
const KB_PRESS = {x: 0.86, y: 0.5};
// 8 to 10 · the Marketplace: a consultant's (Franchising's page with this film's vendor); who imports from it
export const VENDOR = {name: 'Summit Ops Consulting', mark: 'SO', color: '#0f766e', industry: 'Retail'};
export const CATALOGS = [{id: 'ops', name: 'Store Operations', missions: 148, pic: 'retail', text: 'Opening, closing and daily store routines, ready to run.'},
  {id: 'training', name: 'Team Training', missions: 62, pic: 'consulting', text: 'Onboarding lessons and tests for every new hire.'},
  {id: 'audits', name: 'Store Audits', missions: 24, pic: 'audits', text: 'Safety, stock and standards audits, with their evidence.'}];
export const BUNDLES = [{id: 'starter', name: 'New Store Starter', missions: 36, text: 'Everything a new location needs for its first month.'}];
export const MARKET_MISSIONS = [MISSION.retitled, 'Closing Checklist', 'Restock Front Shelves', 'Workplace Safety Audit'];
export const CLIENTS = [{id: 'harbor', name: 'Harbor Hardware', role: 'Client', time: '08:00 AM'}, {id: 'north', name: 'Northside Books', role: 'Client', time: '08:30 AM'}, {id: 'main', name: 'Main Street Store', role: 'Franchisee', time: '09:00 AM'}];
// 2, 11 · the two drawn scenes' middles (stage px): the product's mark; the public marketplace
export const HUB = {x: 800, y: 372, r: 104};

const GO = CURSOR.go + CURSOR.lead; // from where the cursor sets off to its click
const TYPE = 0.55, TYPE2 = 0.55;     // a word typed in front of a title: in the Library, in the Marketplace
const DRAW = 0.5;                   // a purple line drawn out of a mission to its copy
const STAGGER = 0.3;
const HOP = 0.45;                   // a short move of the cursor inside a menu

const P = {
  tabLib: tg('web', 'tab-main-library'), tabMarket: tg('web', 'tab-marketplace'),
  row: tg('web', `lib-${MISSION.library}`), tab: tg('web', 'panel-tab-assigned'), people: tg('web', 'assigned-people'), teams: tg('web', 'assigned-teams'),
  actions: tg('web', 'panel-actions'), field: tg('web', 'field-title'),
  vendor: tg('web', 'filter-vendor'), catalogs: tg('web', 'catalogs'), imp: tg('web', 'import-ops'),
  copyTitle: id => tg('tree', `copy-${id}-title`), clientTitle: id => tg('cards', `copy-${id}-title`),
  menu: on('tablet', '.tbl-header [aria-label="Menu"]'), kb: on('tablet', '.bn-menu-item:has(img[src="/board-icons/team-book.svg"])'), kbCard: i => tg('tablet', `kb-type-${i}`),
  tabCard: id => `[data-rc-layer="tablet"] [data-mt="to"] .mi-card-button[data-mission-id="${id}"] .chip`,
};

// where the narrator gets to a word of his line, as a share of the `seconds` the line takes (lib/remotion/efficiencyVoice.mjs `voiceClock`); no line, or no such word: `or`
function saidShare(c, word, or = 0.5, seconds = 0, measured = null, nth = 1) {
  if (!c.voice) return or;
  const said = voiceClock(c.voice, seconds, {comma: SAID.comma, stop: SAID.stop, measured}), x = said.items.filter(i => i.w && i.w.toLowerCase().replace(/[^a-z-]/g, '').startsWith(word))[nth - 1];
  return x ? x.from / said.seconds : or;
}
const turns = (from, to, n, tail = 0.7) => Array.from({length: n}, (_, i) => from + (n > 1 ? (i * Math.max(0.2, to - tail - from)) / (n - 1) : 0));

// ---- the cut, made from its words ----
function build(words, {layout = null} = {}) {
  const voicing = voiceOf(KNOWLEDGE_WEB_CUT_ID, layout, NARRATION), st = story(words, {title: TITLE_WORDS, slide: true, ...voicing, tight: layout === MOTION_LAYOUT ? TIGHT : null}), {B} = st;
  const {hand, click, leave, finish: handDone} = cursorPlan();
  const {say, next, last, acted, read} = tellers(st, SAYS);
  const motion = layout === MOTION_LAYOUT;
  // ONE SCREEN AT A TIME (every telling): what stands apart from what comes next goes in the 0.4 s BEFORE it comes, never cross-faded with it. `AHEAD`: how long before
  // (the motion look a little more: a web page there is a WINDOW the camera goes down for just before it comes, and nothing may be left to jump with the camera)
  const AHEAD = XF + (motion ? 0.05 : 0), IN = motion ? 0.25 : XF; // (`IN`: how fast a web page comes: the motion look's window is seen as it starts to rise)
  const paceOf = (c, min) => (c.voice ? Math.max(min, cutVoiceSeconds(voicing.voice, c.id, c.voice) - FIT.early - FIT.lead) : min);
  const lineOf = c => (c.voice ? cutVoiceSeconds(voicing.voice, c.id, c.voice) : 0), foundIn = c => (c.voice ? cutVoiceMeasured(voicing.voice, c.id, c.voice) : null);
  const saidAt = (c, own, word, or, nth = 1) => c.written + saidShare(c, word, or, lineOf(c), foundIn(c), nth) * own;
  const clickAt = (at, target, anchor = null) => click(at - GO, target, anchor); // a click that lands at `at`
  const columns = []; // (a dashboard's column, outlined whole: `boardMarksAt`)
  st.title.still = true;
  B.mark = 0.9;

  // 2 · "Taskmaverick systematically stores and transfers business strategy and information": DRAWN. A head, a binder and loose notes at the left, the product's mark in
  // the middle, a team at the right; "stores": what they hold flows into the mark; "transfers": it comes out as missions, one to each person of the team
  B.board = B.titleOut + 0.15;
  const stores = say('stores', B.board + TR * 0.55);
  const s0 = paceOf(stores, 3.2);
  B.flowIn = Math.max(stores.written + 0.25, saidAt(stores, s0, 'stores', 0.3) - 0.1);
  B.flowOut = Math.max(B.flowIn + 1.0, saidAt(stores, s0, 'transfers', 0.5) - 0.1);
  acted(stores, Math.max(stores.written + s0, B.flowOut + 1.25));
  // 3 · "In the Organization Library, strategy and information are divided and stored as Missions": the Library edge to edge; "Library": its tab; "Missions": its Title
  // column, whole
  const library = say('library', next(stores));
  B.web = library.at;
  const l0 = paceOf(library, 3.4);
  B.libTab = Math.max(B.web + 1.5, saidAt(library, l0, 'library', 0.2)); // (the mobile film: its card is there by then, the desktop first)
  B.col = Math.max(B.libTab + 1.0, saidAt(library, l0, 'missions', 0.9) - 0.35);
  acted(library, Math.max(library.written + l0, B.col + 0.5));
  st.mark(B.libTab, B.col - 0.1, [P.tabLib], 5);
  columns.push({from: B.col, to: library.until, kind: 'col', col: 'title', pad: 5});
  // 4 · "Every strategy built, experience learned, or knowledge acquired becomes a Process, Task, Checklist, Survey, Audit, Audio, Video, or Image": the page goes; the
  // three sources pop at their words; "becomes": the arrow; then each kind of mission AT ITS WORD
  const kinds = say('kinds', next(library));
  const k0 = paceOf(kinds, 6.2), src0 = Math.max(kinds.at + XF, saidAt(kinds, k0, 'strategy', 0.05) - 0.1);
  B.kindsIn = motion ? kinds.at : Math.max(kinds.at, src0 - XF - 0.15); // (the Library stays until the first source comes: no empty picture while the label slides in)
  B.srcs = [Math.max(B.kindsIn + XF, src0), saidAt(kinds, k0, 'experience', 0.17) - 0.1, saidAt(kinds, k0, 'knowledge', 0.3) - 0.1];
  B.srcs[1] = Math.max(B.srcs[0] + 0.3, B.srcs[1]); B.srcs[2] = Math.max(B.srcs[1] + 0.3, B.srcs[2]);
  B.becomes = Math.max(B.srcs[2] + 0.35, saidAt(kinds, k0, 'becomes', 0.42) - 0.1);
  B.kinds = [];
  KIND_LIST.forEach(([id], i) => B.kinds.push(Math.max(i ? B.kinds[i - 1] + 0.22 : B.becomes + 0.3, saidAt(kinds, k0, id, 0.5 + i * 0.06) - 0.12)));
  acted(kinds, Math.max(kinds.written + k0, B.kinds.at(-1) + POPS + 0.3));
  B.kindsOut = st.until(kinds);
  // 5 · "All such information is available to teams while they work, in the knowledge base": the team's tablet; "teams ... work": Anna F takes the mission in front of
  // her to Claimed and sits on it; then Menu, Knowledge Base, and an item is opened: the store's opening hours, as a photograph
  const base = say('base', next(kinds));
  B.tablet = base.at;
  B.kindsOut = B.tablet - AHEAD; // (the cards go BEFORE the tablet comes)
  const b0 = paceOf(base, 4.2);
  B.teamIn = B.tablet + XF - 0.15;
  B.go = B.tablet + XF + 0.1; // (she sets off as the tablet settles: the line is short, and the work is under way as he says "while they work")
  B.claim = B.go + CREW.go;
  B.menu = clickAt(Math.max(B.claim + M * 0.6 + GO * 0.5, base.written + GO), P.menu);
  B.item = click(B.menu + 0.3, P.kb, null, HOP); // (a short move, from Menu to its entry right under it)
  B.kbShown = B.item + 0.1;
  B.open = clickAt(B.kbShown + M * 0.7 + GO * 0.6, P.kbCard(KB.opened), KB_PRESS);
  leave();
  acted(base, Math.max(base.written + b0, B.open + 0.1 + M));
  base.tail = 0.9; // (the item is seen a little longer than his words)
  B.tabletOut = st.until(base);
  // 6 · "From the Library, the information is spread by assigning it as Missions to people or teams": the Library again; the cursor clicks the mission's row (its side
  // panel), then Assigned: People and Team Boards, outlined together; "people": Ben R's phone and the team's open on top of the page, the mission popping on his; "teams": on theirs
  const assign = say('assign', next(base));
  B.web2 = assign.at;
  B.tabletOut = B.web2 - AHEAD; // (the tablet goes BEFORE the Library comes)
  const a0 = paceOf(assign, 5.0);
  B.row = click(Math.max(assign.written - 0.3, B.web2 + XF), P.row, {x: 0.2, y: 0.55});
  B.panel = B.row + 0.08;
  B.tab = click(B.panel + 0.45, P.tab); // (as the panel settles: what Assigned shows needs its time before the phones come)
  leave();
  B.assigned = B.tab + 0.05;
  B.outs = B.assigned + 0.12;
  B.sent = Math.max(B.assigned + 1.55, saidAt(assign, a0, 'people', 0.82) - XF - 0.25);
  B.arrive = [B.sent + XF + 0.1];
  B.arrive.push(Math.max(B.arrive[0] + STAGGER, saidAt(assign, a0, 'teams', 0.93) - 0.1));
  acted(assign, Math.max(assign.written + a0, B.arrive[1] + POPS + 0.25));
  st.mark(B.outs, B.sent - 0.3, [P.people, P.teams], 5); // (People and Team Boards, outlined together; faded out, 0.3 s, by the time the phones come: in the vertical film the card they are in goes then)
  // 7 · "When a mission is edited in the Library, every person and team are automatically updated": the phones go; Actions: the builder over the library; a word is
  // typed in front of its Title; then the tree: the library's mission retitled, its two copies, the line drawn to each: both retitled at once, outlined
  const edited = say('edited', next(assign));
  B.back = edited.at;
  const e0 = paceOf(edited, 5.0);
  B.actions = click(Math.max(edited.written - 0.55, B.back + 0.2), P.actions);
  leave();
  B.builder = B.actions + 0.08;
  B.field = click(B.builder + XF + 0.1, P.field);
  leave();
  B.type = B.field + 0.12;
  B.typed = B.type + TYPE;
  B.tree = Math.max(B.typed + 0.12 + AHEAD, saidAt(edited, e0, 'every', 0.55) - XF); // (the builder has gone before the tree comes)
  B.spread1 = B.tree + 0.15; // (the lines set off as the tree comes: the copies are retitled, and outlined, as long as the line allows)
  B.updated = Math.max(B.spread1 + DRAW, saidAt(edited, e0, 'automatically', 0.78) - 0.1);
  acted(edited, Math.max(edited.written + e0, B.updated + 0.55));
  st.mark(B.updated, edited.until, [P.copyTitle(BEN.id), P.copyTitle(OPS.id)], 6);
  // 8 · "A dedicated Marketplace is offered to Consultants and Franchisors to store information and strategies": Missions › Marketplace; "Marketplace": its tab;
  // "Consultants": its Vendor; "store": its catalogs (there since the page settled) are outlined as one
  const market = say('market', next(edited));
  B.market = market.at;
  const m0 = paceOf(market, 4.4);
  B.mTab = Math.max(B.market + 1.5, saidAt(market, m0, 'marketplace', 0.18));
  B.vendor = Math.max(B.mTab + 0.9, saidAt(market, m0, 'consultants', 0.45) - 0.1);
  B.cats = B.market + 0.7; // (they pop as the page settles: a Marketplace with nothing in it reads as broken)
  B.catsOn = Math.max(B.vendor + 0.8, saidAt(market, m0, 'store', 0.72) - 0.35);
  acted(market, Math.max(market.written + m0, B.catsOn + 0.5));
  st.mark(B.mTab, B.vendor - 0.1, [P.tabMarket], 5);
  st.mark(B.vendor, B.catsOn - 0.1, [P.vendor], 5);
  st.mark(B.catsOn, market.until, [P.catalogs], 8);
  // 9 · "A Consultant's clients or a Franchisee can import information from the Marketplace": "clients": Import is pressed on the Store Operations catalog; then ONE
  // MISSION SENT TO MANY: the marketplace's mission, a line branching down to each client's copy, one after the other
  const imports = say('imports', next(market));
  const i0 = paceOf(imports, 4.2);
  B.import = clickAt(Math.max(imports.written + GO - 0.3, saidAt(imports, i0, 'clients', 0.25)), P.imp);
  leave();
  B.cards = Math.max(B.import + 0.3 + AHEAD, saidAt(imports, i0, 'franchisee', 0.42) - XF); // (Import is seen pressed, then the page goes, then the cards come)
  B.copies = CLIENTS.map((_, i) => B.cards + XF + 0.1 + i * 0.36);
  B.copies[2] = Math.max(B.copies[2], saidAt(imports, i0, 'marketplace', 0.9) - 0.5);
  acted(imports, Math.max(imports.written + i0, B.copies[2] + POPS + 0.35));
  // 10 · "Editing the content in the Marketplace instantly updates all Clients or Franchisees": the builder over the cards, a word typed in front of the title; the cards
  // again: the marketplace's mission retitled, then each copy in turn, outlined
  const marketEdit = say('marketEdit', next(imports));
  B.mBuilder = marketEdit.at;
  const me0 = paceOf(marketEdit, 4.4);
  B.mField = click(Math.max(marketEdit.written - 0.35, B.mBuilder + XF + 0.05), P.field);
  leave();
  B.mType = B.mField + 0.12;
  B.mTyped = B.mType + TYPE2;
  B.cards2 = Math.max(B.mTyped + 0.15 + AHEAD, saidAt(marketEdit, me0, 'instantly', 0.5) - XF - 0.1);
  B.updates = CLIENTS.map((_, i) => B.cards2 + XF + 0.15 + i * 0.3);
  B.updates[2] = Math.max(B.updates[2], saidAt(marketEdit, me0, 'franchisees', 0.92) - 0.2);
  acted(marketEdit, Math.max(marketEdit.written + me0, B.updates[2] + 0.5));
  CLIENTS.forEach((c, i) => st.mark(B.updates[i], marketEdit.until, [P.clientTitle(c.id)], 6));
  // 11 · "Consultants and Franchisors who make their Marketplaces public could generate a recurring revenue from third-party adoption": DRAWN. The marketplace's tile, locked,
  // its catalogs coming into it, its Private pill beating, the third parties' places waiting empty round it;
  // "public": it opens and the first third parties adopt it; "recurring revenue": the revenue a month, a bar a month, the counter counting up; "third-party adoption": more
  // and more of them, the bars and the count growing with them
  const revenue = say('revenue', next(marketEdit));
  B.rev = revenue.at;
  const r0 = paceOf(revenue, 5.2);
  // "Consultants and Franchisors": their marketplace, its catalogs coming into it one by one, from the tile's own coming (never later than 1.1 s after it: no thin moment in
  // a telling whose words come late) up to "their Marketplaces", where the third parties' places wait empty round it
  const seats0 = saidAt(revenue, r0, 'marketplaces', 0.3) - 0.2, stock0 = Math.max(B.rev + 0.85, Math.min(saidAt(revenue, r0, 'franchisors', 0.16) - 0.15, B.rev + 1.1));
  const stockGap = Math.min(0.7, Math.max(0.3, (seats0 - 0.4 - stock0) / 2));
  B.stocked = CATALOGS.map((_, i) => stock0 + i * stockGap);
  B.seats = Math.max(B.stocked[2] + 0.3, seats0);
  B.pub = Math.max(revenue.written + 0.3, B.rev + 0.9, B.seats + 0.8, saidAt(revenue, r0, 'public', 0.38) - 0.1);
  B.recur = Math.max(B.pub + 1.0, saidAt(revenue, r0, 'recurring', 0.6) - 0.15);
  B.waves = [B.pub + 0.3, Math.max(B.recur + 0.7, saidAt(revenue, r0, 'third', 0.82) - 0.15)];
  B.waves.push(B.waves[1] + 0.55);
  B.months = turns(B.recur + 0.15, B.waves[2] + 0.9, 6, 0);
  acted(revenue, Math.max(revenue.written + r0, B.months.at(-1) + 0.6));
  B.artOut = st.until(revenue);
  // 12 · "Taskmaverick provides an innovative mechanism to store and to spread knowledge": a title in the middle (the motion look: a drawing round it)
  const mechanism = st.say('mechanism', '', MECHANISM_WORDS, next(revenue) + 0.25);
  mechanism.closing = true;
  read(mechanism);
  // 13 · "Information and strategies are never lost, when key people become absent or lost": the closing title, never fading
  const conclusion = st.say('conclusion', '', CLOSING_WORDS, next(mechanism) + (motion ? 0 : 0.25));
  conclusion.closing = true;
  conclusion.stays = true;
  read(conclusion);
  B.end = last(conclusion);
  B.total = B.end - 0.15;
  if (motion) for (const c of st.captions) if (MOTION_WORDS[c.id]) { c.original.key = MOTION_WORDS[c.id]; c.key = c.key ?? MOTION_WORDS[c.id]; }

  const told = st.finish();
  // (the motion look: the art is on from the first frame to the last, its titles have drawings round them; every layer has its own opacity)
  told.artAt = t => ({op: motion ? 1 : prog(t, B.board, TR) * (1 - prog(t, B.artOut, TR)), x: 0, y: 0});
  told.shadeAt = t => prog(t, B.titleOut, M) * (1 - prog(t, B.artOut, TR));
  const cursorAt = handDone();
  const boardMarksAt = t => columns.filter(m => t >= m.from && t < m.to + 0.3).map(m => ({...m, op: prog(t, m.from, 0.38, OUT) * (1 - prog(t, m.to, 0.3, OUT)), pop: 1.04 - 0.04 * prog(t, m.from, 0.38, OUT)}));
  const since = (t, at) => Math.max(0, told.since(t, at));
  const open = (kind, points, title, pill, time = '08:00 AM') => ({kind, points, title, who: null, exec: null, pill, tone: 'green', date: '09-23-26', time});
  const NEW_TITLE = PREFIX + MISSION.retitled;
  const FRONT = MISSION.retitled.slice(0, MISSION.retitled.length - MISSION.title.length); // ("Store ": the word typed in front of the title)
  const titleAt = t => (t < B.type ? MISSION.title : FRONT.slice(0, Math.ceil(FRONT.length * clamp((t - B.type) / TYPE))) + MISSION.title);
  // the two drawn scenes' beats (every telling: components/remotion/KnowledgeWebMotion.jsx); in the motion look the first ends in the camera's way into the mark
  const pushAt = B.web - 0.55;
  const drawn = {
    store: {from: B.board, hub: B.board + 0.2, srcs: [0, 1, 2].map(i => B.board + 0.35 + i * 0.12), team: [0, 1, 2].map(i => B.board + 0.6 + i * 0.1), flowIn: B.flowIn, flowOut: B.flowOut,
      push: motion ? pushAt : Infinity, out: motion ? pushAt + 0.5 : B.web - XF, gone: motion ? pushAt + 0.5 : B.web},
    revenue: {from: B.rev, tile: B.rev + 0.2, stocked: B.stocked, seats: B.seats, pub: B.pub, waves: B.waves, panel: B.recur - 0.3, months: B.months, out: B.artOut, gone: B.artOut + TR},
  };
  const TURNS = [{who: TABLET_WORK.by, card: P.tabCard(TABLET_WORK.id), go: B.go, back: null}];

  // ---- what the picture shows at `t` ----
  function stateAt(t) {
    // 3, 6 to 8, 10 · the web pages: the Library (its row picked, its side panel, the builder over it), the Marketplace, the Marketplace's builder
    const libOn = prog(t, B.web, IN) * (1 - prog(t, B.kindsIn, XF)) + prog(t, B.web2, IN) * (1 - prog(t, B.tree - AHEAD, XF));
    const marketOn = prog(t, B.market, IN) * (1 - prog(t, B.cards - AHEAD, XF)), editOn = prog(t, B.mBuilder, XF) * (1 - prog(t, B.cards2 - AHEAD, XF));
    const typed = t < B.mType ? 0 : Math.min(PREFIX.length, Math.ceil(PREFIX.length * clamp((t - B.mType) / TYPE2)));
    const web = {op: Math.min(1, libOn + marketOn + editOn), page: t < B.market ? 'library' : t < B.cards ? 'market' : 'edit', since: since(t, B.web),
      pulled: t >= B.row ? MISSION.library : null, panel: prog(t, B.panel, M), tab: t >= B.assigned ? 'Assigned' : 'Content', assigned: t >= B.assigned ? 1 : 0,
      builder: prog(t, B.builder, XF), title: titleAt(t),
      market: {since: since(t, B.market), pops: Object.fromEntries(CATALOGS.map((c, i) => [c.id, prog(t, B.cats + i * 0.16, 0.4)])), imported: t >= B.import + 0.12 ? ['ops'] : []},
      edit: {title: PREFIX.slice(0, typed) + MISSION.retitled}};
    // 4 · the sources, the arrow, the eight cards
    const kinds = {op: prog(t, B.kindsIn, XF) * (1 - prog(t, B.kindsOut, XF)),
      srcs: SOURCES.map(([id, label], i) => ({id, label, ...KINDS.srcAt(i), pop: popped(t, B.srcs[i])})),
      arrow: {...KINDS.arrow, op: prog(t, B.becomes, 0.45)},
      cards: KIND_LIST.flatMap(([id, kind, points, title, lesson], i) => (t >= B.kinds[i] ? [{id: `kind-${id}`, n: i, ...KINDS.at(i), k: KINDS.k, pop: popped(t, B.kinds[i]), op: 1, lesson: lesson ?? null,
        mission: open(kind, points, title, clock(since(t, B.kinds[i])))}] : []))};
    // 5 · the tablet: its timers (real seconds), the mission taken, its menu, the Knowledge Base over its board, the item opened
    const tablet = {op: prog(t, B.tablet, XF) * (1 - prog(t, B.tabletOut, XF)), elapsed: Math.floor(since(t, B.tablet)), menu: t >= B.menu && t < B.item + 0.1,
      menuPop: prog(t, B.menu, 0.25) * (1 - prog(t, B.item + 0.1, 0.2)), kb: prog(t, B.kbShown, M), kbSince: since(t, B.kbShown),
      work: {step: t >= B.claim ? 1 : 0, p: t >= B.claim ? prog(t, B.claim, M) : 1, at: Math.floor(since(B.claim, B.tablet))},
      team: t >= B.teamIn && t < B.item + 0.4 ? {op: 1 - prog(t, B.item, 0.3), on: 1 - prog(t, B.menu, 0.25), people: crewAt(t, TABLET_TEAM, TURNS, B.teamIn)} : null,
      viewer: prog(t, B.open + 0.1, M)};
    // 6 · the two phones on top of the page (Standardizing's): each one's board, the mission popping at the bottom of Open
    const sent = since(t, B.sent);
    const over = {op: prog(t, B.sent, XF) * (1 - prog(t, B.back, XF)), phones: SENT.map((who, i) => ({who, x: OVER.xs[i], y: OVER.y, k: OVER.k,
      cards: [...who.missions.map(([kind, points, title, at, time], j) => ({id: `${who.id}-${j}`, kind, points, title, time, pill: clock(at + sent), pop: 1})),
        ...(t >= B.arrive[i] ? [{id: `sent-${who.id}`, kind: MISSION.kind, points: MISSION.points, title: MISSION.title, time: who.time, pill: clock(since(t, B.arrive[i])), pop: popped(t, B.arrive[i])}] : [])]}))};
    // 7 · the tree (Standardizing's): the library's mission with its new title, its two copies with the old one until the line gets to them
    const grown = since(t, B.tree), fresh = t >= B.updated;
    const tree = {op: prog(t, B.tree, XF) * (1 - prog(t, B.market - AHEAD, XF)), label: {x: TREE.source.x, y: TREE.source.y - 24, text: 'Missions › Main Library'}, fresh: prog(t, B.updated, 0.3),
      source: {id: 'source', x: TREE.source.x, y: TREE.source.y, k: TREE.sk, pop: 1, op: 1, mission: open(MISSION.kind, MISSION.points, MISSION.retitled, '00:00:00')},
      copies: SENT.map((who, i) => { const y = TREE.ys[i], mid = y + TREE.rh / 2;
        return {who, card: {id: `copy-${who.id}`, x: TREE.raisedX, y, k: TREE.rk, pop: 1, op: 1, mission: open(MISSION.kind, MISSION.points, fresh ? MISSION.retitled : MISSION.title, clock((i ? 95 : 140) + grown), who.time)},
          line: {from: [TREE.source.x + TREE.sw + TREE.pad, TREE.level], bus: TREE.bus, to: [TREE.raisedX - TREE.pad, mid], p: prog(t, B.spread1, DRAW)}, face: {x: TREE.whoX, mid, s: TREE.face, w: TREE.who}}; })};
    // 9, 10 · one mission sent to many (Franchising's): the marketplace's mission, a line down to each client's copy; the new title, then each copy's in turn
    const again = t >= B.cards2;
    const cards = {op: prog(t, B.cards, XF) * (1 - prog(t, B.mBuilder - AHEAD, XF)) + prog(t, B.cards2, XF) * (1 - prog(t, B.rev - AHEAD, XF)), label: {x: SPREAD.source.x, y: SPREAD.labelY, text: `${VENDOR.name} · Marketplace`},
      source: {id: 'source', x: SPREAD.source.x, y: SPREAD.source.y, k: SPREAD.sk, pop: 1, op: 1, mission: open(MISSION.kind, MISSION.points, again ? NEW_TITLE : MISSION.retitled, '00:00:00')},
      copies: CLIENTS.flatMap((f, i) => (t >= B.copies[i] ? [{id: f.id, name: f.name, role: f.role, line: prog(t, B.copies[i], DRAW), head: clamp((popped(t, B.copies[i] + 0.15) - 0.4) / 0.6),
        card: {id: `copy-${f.id}`, x: SPREAD.x(i), y: SPREAD.cardY, k: SPREAD.ck, pop: popped(t, B.copies[i] + 0.2), op: 1, mission: open(MISSION.kind, MISSION.points, t >= B.updates[i] ? NEW_TITLE : MISSION.retitled, clock(since(t, B.copies[i] + 0.2)), f.time)}}] : []))};
    return {web, kinds, tablet, over, tree, cards};
  }
  return {
    words, layout, fps: CUT_FPS, B, captions: st.captions, scenes: [], marks: st.marks, hand, title: st.title, ui: st.ui, seconds: told.realAt(B.total), frames: Math.ceil(told.realAt(B.total) * CUT_FPS),
    ...told, cursorAt, stateAt, boardMarksAt, drawn,
    mobileBoard: false, // (its pages' smaller selves in the mobile film are the films' own cards: StandardizingCard `LibraryCard`, FranchisingMobile `MarketCard`)
    look: motion ? {keywords: true, captions: true, motion: motionLook()} : null,
    // THE FILM'S ILLUSTRATIONS (lib/storyboardIllustrations.mjs: each a clip of its own at the right of the videos), in the plan's seconds
    illustrations: [{id: 'store', from: B.board - 0.3, to: B.web}, {id: 'revenue', from: B.rev - 0.2, to: B.artOut + TR},
      ...(motion ? [{id: 'tribal', from: 0, to: B.titleOut + 0.3}, {id: 'shelf', from: mechanism.at - 0.1, to: st.until(mechanism) + 0.3}, {id: 'kept', from: conclusion.at - 0.1, to: B.total}] : [])],
  };
  // THE MOTION LOOK OF THIS FILM (`MOTION_LAYOUT`; lib/remotion/motionCore.mjs; Certification Tracking's `motionLook` is its model):
  //   scenes  the three titles' drawings (no words): `tribal` round the opening title, `shelf` round "an innovative mechanism", `kept` under the closing title
  //   cams    a slow push through each drawn scene; INTO the mark, whose blue is the next backdrop; each web page a WINDOW that rises tilted, then is pushed in to the
  //           picture's edges a second before its first outline; in on the Knowledge Base; a slow push through the cards
  //   tones   pale for the title and the first drawing; BLUE from the mark on (bare white cards and pages); pale behind the bordered tablet; blue again to the end of the
  //           revenue; pale for the two titles
  function motionLook() {
    const wordAt = (c, word, or, nth = 1) => c.white + saidShare(c, word, or, lineOf(c), foundIn(c), nth) * lineOf(c);
    const goes = c => ({out: st.until(c), gone: st.until(c) + 0.3});
    const firstMark = at => Math.min(Infinity, ...st.marks.filter(m => m.from > at + 0.2).map(m => m.from), ...columns.filter(m => m.from > at + 0.2).map(m => m.from));
    const pushIn = at => Math.max(at + 1.05, Math.min(at + 1.9, firstMark(at) - 1.0));
    const line = (at, pose, until) => ({at, pose, dur: Math.max(1.5, until - at), ease: 'line'});
    const win = at => [{at: at - 0.02, pose: WINDOW_LOW, dur: 0}, {at, pose: WINDOW, dur: 1.0, ease: 'spring'}, {at: pushIn(at), pose: FULL_VIEW, dur: 0.9}];
    const tab = {x: TABLET.x + TABLET.w / 2, y: 372};
    const cams = [
      line(B.board, about(1.06, HUB.x, HUB.y), pushAt), {at: pushAt, pose: about(16, HUB.x, HUB.y), dur: 0.5, ease: 'in'},
      ...win(B.web),
      {at: B.kindsIn, pose: FULL_VIEW, dur: 0.3}, line(B.kindsIn + 0.4, about(1.04, 800, 372), B.kindsOut),
      {at: B.kindsOut, pose: FULL_VIEW, dur: 0.3}, {at: B.item + 0.1, pose: about(1.1, 930, 260), dur: 0.9}, {at: B.tabletOut - 0.1, pose: FULL_VIEW, dur: 0.4},
      ...win(B.web2),
      {at: B.tree, pose: FULL_VIEW, dur: 0.3}, line(B.tree + 0.4, about(1.05, 800, 372), B.market - 0.1),
      ...win(B.market),
      {at: B.cards, pose: FULL_VIEW, dur: 0.3}, line(B.cards + 0.4, about(1.04, 800, 372), B.mBuilder - AHEAD), {at: B.mBuilder - AHEAD, pose: FULL_VIEW, dur: 0.3},
      line(B.cards2 + 0.4, about(1.04, 800, 372), B.rev - AHEAD), {at: B.rev - AHEAD, pose: FULL_VIEW, dur: 0.3},
      line(B.rev + 0.5, about(1.05, 800, 372), B.artOut), {at: B.artOut, pose: FULL_VIEW, dur: 0.3},
    ].filter(k => Number.isFinite(k.at)).sort((a, b) => a.at - b.at);
    const said = (c, word, or, back, key) => ({at: wordAt(c, word, or) - back, key, plain: true});
    return {
      tones: [
        {at: 0, tone: 'pale'},
        {at: pushAt + 0.4, tone: 'blue', dur: 0.05, x: HUB.x, y: HUB.y},   // (the mark the camera has gone into IS the blue backdrop)
        {at: B.kindsOut - 0.05, tone: 'pale', x: tab.x, y: tab.y},         // (a tablet with its border; it starts to turn as the cards go)
        {at: B.tabletOut - 0.35, tone: 'blue', x: 800, y: 420},              // (it turns behind the tablet as its words go: the Library's window rises on the blue)
        {at: B.artOut, tone: 'pale', x: 800, y: 420},                      // (the two titles)
      ],
      scenes: {
        tribal: {from: 0, items: [0, 1, 2, 3, 4].map(i => 0.25 + i * 0.1), need: Math.max(1.0, B.titleOut * 0.45), leave: Math.max(1.8, B.titleOut - 1.3), out: B.titleOut, gone: B.titleOut + 0.3},
        shelf: {from: mechanism.at + 0.1, files: turns(Math.max(mechanism.at + 0.4, wordAt(mechanism, 'mechanism', 0.4) - 0.6), Math.max(mechanism.at + 1.6, wordAt(mechanism, 'spread', 0.75) - 0.1), 5, 0),
          spread: Math.max(mechanism.at + 1.9, wordAt(mechanism, 'spread', 0.75) - 0.1), ...goes(mechanism)},
        kept: {from: conclusion.at, checks: turns(Math.max(conclusion.at + 0.8, wordAt(conclusion, 'never', 0.35) - 0.2), Math.max(conclusion.at + 1.8, wordAt(conclusion, 'when', 0.5)), 5, 0),
          person: Math.max(conclusion.at + 2.0, wordAt(conclusion, 'key', 0.6) - 0.25), leave: Math.max(conclusion.at + 2.9, wordAt(conclusion, 'absent', 0.82) - 0.1)},
      },
      // THE WORDS CHANGE AS HE GOES ON, EACH PART HIS OWN WORDS
      steps: {
        stores: [said(stores, 'business', 0.6, 0.3, ['*Business Strategy And Information*'])],
        library: [said(library, 'divided', 0.62, 0.3, ['Divided And *Stored As Missions*'])],
        kinds: [said(kinds, 'experience', 0.17, 0.25, ['*Experience Learned*']), said(kinds, 'knowledge', 0.3, 0.3, ['Or *Knowledge Acquired*']),
          {at: B.becomes - 0.2, key: ['Becomes A *Process, Task, Checklist, Survey*'], plain: true}, {at: B.kinds[4] - 0.3, key: ['*Audit, Audio, Video, Or Image*'], plain: true}],
        base: [{at: B.menu - 0.5, key: ['In The *Knowledge Base*'], plain: true}],
        assign: [{at: B.sent - 0.2, key: ['To *People Or Teams*'], plain: true}],
        edited: [{at: B.tree - 0.2, key: ['Every Person And Team *Automatically Updated*'], plain: true}],
        market: [{at: B.vendor - 0.3, key: ['Offered To *Consultants And Franchisors*'], plain: true}, {at: B.catsOn - 0.3, key: ['To *Store Information And Strategies*'], plain: true}],
        imports: [{at: B.cards - 0.1, key: ['Can *Import* Information From The Marketplace'], plain: true}],
        marketEdit: [{at: B.cards2 - 0.1, key: ['*Instantly Updates* All Clients Or Franchisees'], plain: true}],
        revenue: [{at: B.recur - 0.3, key: ['Generate A *Recurring Revenue*'], plain: true}, {at: B.waves[1] - 0.3, key: ['From *Third-Party Adoption*'], plain: true}],
      },
      cams,
      enters: {tablet: [B.tablet, 'tilt'], people: [B.sent, 'rise']},
      exits: {tablet: B.tabletOut},
      em: MOTION_EM, logo: 'conclusion',
      // a web page is on: it is a window, and the art is cut where the page ends
      pageAt: t => Math.min(1, prog(t, B.web, IN) * (1 - prog(t, B.kindsIn, 0.3)) + prog(t, B.web2, IN) * (1 - prog(t, B.tree - AHEAD, 0.3)) + prog(t, B.market, IN) * (1 - prog(t, B.cards - AHEAD, 0.3)) + prog(t, B.mBuilder, XF) * (1 - prog(t, B.cards2 - AHEAD, 0.3))),
    };
  }
}
// The cut made from these words (the same object for the same words: a few are kept)
export const makeKnowledgeWebCut = cutMaker(build);
