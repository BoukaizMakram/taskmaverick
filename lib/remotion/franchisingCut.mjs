// Powering Franchising, the Remotion cut (the user, 2026-11-24: "now do risk and knowledge and do their mobile version"; written, NOT looked at or played: the plan was only
// built in node, its beats, outlines, cursor stops and places read as numbers). It is to be the look `remotion` of lib/storyboardVariations.mjs on the board
// powering-franchising-v2 (it is NOT registered yet: lib/remotion/cuts.mjs, components/remotion/index.js and the Remotion project D:\Documents\Saas\videos are someone else's to
// do; its compositions would be PF-Cut and PF-Cut-Narrator). The art is components/remotion/FranchisingCut.jsx: the product's own pieces (the web app's Missions › Marketplace
// and its mission builder, the mission's cards, the Overview's Team Board, the phone and a brand audit opened in it, the Usage Report), set by THIS file as a function of the
// time, so a frame is the same in the Player and in a render.
//
// IT SHOWS WHAT THE SECTION'S SLIDES SHOW, IN THE SAME ORDER (lib/sections/powering-franchising.mjs, components/sections/FranchisingStage.jsx), TOLD AS THE SECTION FILMS ARE (what
// they share, the style included, is lib/remotion/sectionCore.mjs; their pieces components/remotion/SectionParts.jsx; a dashboard's way lib/remotion/boardCore.mjs):
//   - ONE franchisor (Riverside Bakery), ONE mission followed all the way (Pastry Display Setup, of its Operations catalog: imported, retitled once, seen claimed on a
//     franchisee's live board), the same three franchisees (Main Street, Harbor Point, Lakeside), Main Street the one that is opened (its board, then its brand audit)
//   - NO TABLET: the brand audits are on the auditor's phone, and the audit is opened INSIDE THE PRODUCT'S PHONE (`Device` round a PhoneShell), big at the left with the words at
//     its right (`beside`); the cursor swipes its page up from the screen's center
//   - a web page goes EDGE TO EDGE over the band (the marketplace, the mission builder, the Team Board, the Usage Report); nothing is zoomed, no camera
//   - THE TEAM BOARD IS THE FILM'S OWN (`franchiseRows`): its locations collapsed, ONE opened by the cursor (Main Street), its missions in steps of three (three Open, three
//     Claimed, three Closed, newest first), the others staying collapsed. The scene is one sentence, so no column is outlined: the board is opened and seen running
//   - the words SLIDE, never more than two lines; what is only shown is outlined in yellow, what is done is done by the cursor, which leaves before the screen changes
//   - one speed (a move 0.76 s on Easy Ease 70%), a change of screen `XF`; timers run a second a second (real seconds: `told.since`)
//   1 market     · Missions › Marketplace, edge to edge, as the title goes: the franchisor's filter (Vendor: Riverside Bakery) outlined, its three catalogs coming in one
//                  after the other, then outlined together
//   2 import     · the page stays: the cursor presses Import on the Operations catalog, then on the Training catalog (each says Update once imported); then the catalog's
//                  mission on its own card (the marketplace's) and, under it, its copy at each franchisee, one after the other, a purple line branching down to each
//   3 edit       · the mission builder comes over the cards: the cursor clicks at the start of the Title and "Fall " is typed; the cards again: the marketplace's card has the new
//                  title, and each franchisee's copy takes it in turn, its title outlined
//   4 noUpdate   · words only, as the narration has it: read over the cards as they stand
//   5 monitor    · the Overview's Team Board, edge to edge, every location collapsed: the cursor opens Main Street; its team and its nine missions unfold, their timers running
//                  (the retitled mission is the first of its Claimed ones)
//   6 audits     · the auditor's phone (Anna F's), big, at the left of its words: the three brand audits are posted on its board, one after the other; the cursor opens Main
//                  Street's, swipes its page up from the screen's center, presses the walkthrough's play: the video opens under it and plays
//   7 gallery    · the web app's Usage Report, edge to edge: the cursor ticks Gallery View, every proof opens as a picture, and the page goes down through them
//   8 conclusion · the closing title
// Pure: no React, no Remotion.
import {CUT_FPS, CUT_H, CUT_W, M, clamp, clock, cursorPlan, cutMaker, prog, story, voiceOf} from './cutCore.mjs';
import {BIG_PHONE, CARD, DEVICE, IN_PHONE, MID, POPS, TR, XF, on, popped, tellers, tg} from './sectionCore.mjs';
import {POSITIONS_OF} from '../liveOversightData.mjs';

export {CUT_FPS, CUT_H, CUT_W, IN_PHONE};
export const FRANCHISING_CUT_ID = 'PF-Cut'; // (its id in the Remotion project, and where its retyped words are kept: edits.cuts['PF-Cut'])
// IN THE HAND OF AUTOMATED COACHING'S WORDS (the user's own there): the title says what should be, is there from the first frame and is underlined in yellow word by word with the
// voice; the narrator reads the title as written, then one plain sentence a scene, third person; a label names the benefit; the film ends on a closing title, typed in the middle,
// never fading. The narration's own title is "Simplifying Operation / Makes A Franchise / More Appealing To Own": the same words, said as what should be, on two lines
export const TITLE_WORDS = {lines: ['A Franchise Should Be Simple', 'To Operate And Appealing To Own'], mark: {all: true, kind: 'underline'}};
export const BOARD = {w: CUT_W, h: 744}; // a web page, edge to edge, from the picture's top to the band of the words (its straight edge, y 744)
export const RANGE = '09/22/2026 – 09/28/2026'; // the Usage Report's week (Live Oversight's report, as the section's slides have it)

// ---- the words: {id: [label, lines]} (retyped: edits.cuts['PF-Cut'], lib/remotion/cutWords.mjs). The label two or three words (the benefit), the sentence two short lines,
// never more: the narration's own words for each scene (lib/sections/powering-franchising.mjs) ----
const SAYS = {
  market: ['One source', ['Franchisors Are Given', 'A Dedicated Marketplace']],
  import: ['Ready standards', ['Franchisees Can Import', 'Operational & Training Standards']],
  edit: ['Instant updates', ['Editing In The Marketplace', 'Updates The Content For All']],
  noUpdate: ['No extra work', ['No Need To Update', 'Every Franchisee']],
  monitor: ['Remote oversight', ['Remotely Monitor', 'Execution Standards']],
  audits: ['Timely audits', ['Ensure That Brand Audits', 'Are Performed On Time']],
  gallery: ['Visual evidence', ['Tour Visual Evidence', 'To Confirm Performance']],
};
// the closing title, typed like the opening one; its id is `conclusion` (retyped under it, its narrator's line under 'conclusion:voice'). The narration's own closing words
// ("Simplify Franchise Ownership / And Maintain Constant Visibility / To Support Standards") with Taskmaverick as their subject, on three lines of nearly the same length
export const CLOSING_WORDS = ['Taskmaverick Simplifies Ownership', 'And Maintains Constant Visibility', 'To Support Franchise Standards'];
// What the NARRATOR says, line by line (the layout `NARRATOR`, the look `remotion-narrator`): he reads the title as it is written, then one plain sentence a scene: THE SCENE'S
// OWN WORDS in the website's narration, made a spoken sentence with fillers only ("Franchisors can", "They can", "So there is", "And"). A sentence stays as long as he talks, and
// its action is played in the time his line takes (lib/remotion/cutCore.mjs `story`, `FIT`). Change a line here, or retype it on the Titles panel ('<id>:voice'), then make the
// voice again (`npm run gen:voice -- --layout narrator --video powering-franchising-v2`). NO VOICE IS MADE YET: until it is, a line's length is what its letters take.
// (`audits` has "also": without it its action, the audit opened, swiped and played, was played 1.9 times its speed by the estimate)
export const NARRATION = {
  title: "A Franchise Should Be Simple To Operate And Appealing To Own",
  market: "Franchisors can be given a dedicated marketplace",
  import: "Franchisees can import operational and training standards",
  edit: "Editing in the marketplace can update the content for all",
  noUpdate: "So there is no need to update every franchisee",
  monitor: "Franchisors can remotely monitor execution standards",
  audits: "They can also ensure that brand audits are performed on time",
  gallery: "And they can tour visual evidence, to confirm performance",
  conclusion: "Taskmaverick simplifies ownership, and maintains constant visibility, to support franchise standards.",
};

// ---- the franchise (the section's own: components/sections/FranchisingStage.jsx PASTRY, FALL_TITLE, FRANCHISEES, SOURCE: keep them the same) ----
export const MISSION = {kind: 'Checklist', points: 25, title: 'Pastry Display Setup'}; // the catalog's mission the film follows
export const NEW_TITLE = 'Fall Pastry Display Setup';                                  // its title once it is edited in the marketplace
const PREFIX = NEW_TITLE.slice(0, NEW_TITLE.length - MISSION.title.length);            // what is typed at the start of the title: "Fall "
export const SOURCE_LABEL = 'Marketplace · Riverside Bakery';
export const CATALOG_IDS = ['ops', 'training', 'audits'];                              // the franchisor's catalogs, in the marketplace's order (the stage's CATALOGS)
export const FRANCHISEES = [{id: 'main', name: 'Main Street', time: '06:00 AM'}, {id: 'harbor', name: 'Harbor Point', time: '06:30 AM'}, {id: 'lakeside', name: 'Lakeside', time: '07:00 AM'}];
const DAY = '09-23-26';
// the auditor and the brand audits posted on their phone, one a franchisee (the section's AUDITS: the first three)
export const AUDITOR = {name: 'Anna F', src: '/avatars/02.png'};
export const AUDITS = [{id: 'audit-main', title: 'Main Street Brand Audit'}, {id: 'audit-harbor', title: 'Harbor Point Brand Audit'}, {id: 'audit-lakeside', title: 'Lakeside Storefront Audit'}];
const CLIP_LENGTH = 6; // the walkthrough's clip, seconds (the section's: "Video · 0:06")

// ---- THE FILM'S OWN TEAM BOARD (the rows of components/sections/MonitoringStage.jsx `OverviewBoard`, as data: a row is named by its id). The Overview › Team Board, grouped by
// unit: the three franchisees' locations COLLAPSED (their counts of Open, Claimed and Closed missions); the cursor opens ONE, Main Street: its team, Front Of House, and its nine
// missions, newest first (Triggered at, going down), IN STEPS OF THREE: three Open (only their Open timer, green, running), three Claimed (their Claimed timer, green, running;
// how long they had waited, orange or red), three Closed (both stopped, orange or red; their Duration gray, their Closed At). The first of the Claimed ones is the film's own
// mission under its new title. The board's "now" is 09:41 AM. The columns are the product's Team Board's (Position runs past the page's right edge).
// SHORT NAMES, ONE LINE EACH (about 15 letters: the mobile film's card has room for that); the retitled mission keeps its title and says a `short` one that only the card shows.
// Three locations and Main Street's ten rows are thirteen rows: all that the mobile card shows without a scroll (components/remotion/CompactBoard.jsx `COMPACT.rows`) ----
export const BOARD_COLUMNS = [['name', 320], ['ref', 120], ['state', 120], ['triggered', 180], ['by', 135], ['open', 115], ['claimed', 115], ['duration', 115], ['closed', 180], ['type', 100], ['position', 130]];
const UNITS = [{id: 'main', label: 'Main Street', teams: 1, totals: {open: 3, claimed: 3, closed: 3}}, {id: 'harbor', label: 'Harbor Point', teams: 1, totals: {open: 2, claimed: 4, closed: 5}}, {id: 'lakeside', label: 'Lakeside', teams: 1, totals: {open: 4, claimed: 2, closed: 4}}];
export const OPENED = 'main'; // the one location the cursor opens
const TODAY = '09/23/2026', g = t => [t, 'green'], or = t => [t, 'orange'], rd = t => [t, 'red'], o = t => [t, 'outline'], gr = t => [t, 'gray'];
const MISSIONS = [
  {id: 'oven', name: 'Oven Cleaning', state: 'Open', time: '09:38 AM', type: 'Checklist', open: g('00:03:10'), duration: o('00:03:10')},
  {id: 'labels', name: 'Allergen Labels', state: 'Open', time: '09:36 AM', type: 'Task', open: g('00:05:10'), duration: o('00:05:10')},
  {id: 'restock', name: 'Restock Shelves', state: 'Open', time: '09:33 AM', type: 'Task', open: g('00:08:10'), duration: o('00:08:10')},
  {id: 'pastry', name: NEW_TITLE, short: 'Pastry Display', state: 'Claimed', by: 'Emily Carter', time: '09:20 AM', type: 'Checklist', open: or('00:12:40'), claimed: g('00:08:30'), duration: o('00:21:10')},
  {id: 'bake', name: 'Morning Bake', state: 'Claimed', by: 'James Miller', time: '09:05 AM', type: 'Checklist', open: or('00:21:15'), claimed: g('00:14:55'), duration: o('00:36:10')},
  {id: 'coffee', name: 'Coffee Station', state: 'Claimed', by: 'Sarah Wilson', time: '08:50 AM', type: 'Task', open: rd('00:33:20'), claimed: g('00:17:50'), duration: o('00:51:10')},
  {id: 'opening', name: 'Opening Tasks', state: 'Closed', by: 'Emily Carter', time: '07:00 AM', type: 'Checklist', open: or('00:04:30'), claimed: or('00:21:40'), duration: gr('00:26:10'), closed: '07:26 AM'},
  {id: 'register', name: 'Register Count', state: 'Closed', by: 'Sarah Wilson', time: '07:10 AM', type: 'Task', open: rd('00:35:10'), claimed: or('00:12:20'), duration: gr('00:47:30'), closed: '07:57 AM'},
  {id: 'window', name: 'Window Display', state: 'Closed', by: 'James Miller', time: '07:30 AM', type: 'Task', open: or('00:16:40'), claimed: rd('00:44:20'), duration: gr('01:01:00'), closed: '08:31 AM'},
];
// The board's rows: every location collapsed; `opened`: Main Street's team and its missions under it (given unfolded: the film unfolds them by the clock, BoardParts `RowsFold`)
export function franchiseRows(opened = false) {
  return UNITS.flatMap((u, index) => {
    const mine = opened && u.id === OPENED, unit = {kind: 'person', id: u.id, index, label: u.label, count: u.teams, totals: u.totals, open: mine};
    if (!mine) return [unit];
    return [unit, {kind: 'course', id: 'front', index: 0, label: 'Front Of House', count: MISSIONS.length, plain: true, totals: u.totals, folded: false},
      ...MISSIONS.map((m, i) => ({kind: 'item', id: m.id, index: i, name: m.name, short: m.short, state: m.state, triggered: `${TODAY} ${m.time}`, by: m.by ?? null, type: m.type, position: m.by ? POSITIONS_OF[m.by]?.[0] ?? null : null,
        closed: m.closed ? `${TODAY} ${m.closed}` : null, open: m.open, claimed: m.claimed, duration: m.duration, folded: false}))];
  });
}

// ---- the speeds of its own (the others: sectionCore) ----
const EACH = 0.45;                          // outlines that come one after the other (sectionCore's, which `each` uses: the copies take the new title at the same pace)
const LISTS = 0.3;                          // the franchisor's catalogs coming into its marketplace, one after the other
const STAGGER = 0.4;                        // the copies at the franchisees, one after the other
const TYPE = 0.6;                           // "Fall " typed at the start of the title
const POSTS = 0.15;                         // the audits posted on the phone, one after the other
const WATCH = 1.6;                          // the walkthrough's video is seen playing this long
const ROWS_IN = 0.9, OPENED_IN = Math.max(M, ROWS_IN) + 0.1, RHYTHM = 1.0; // the rows of the location that opens, one after the other (all in by then); it is open; its timers are seen running this long
const TOUR = 2.2;                           // the gallery goes down through its pictures

// ---- where things stand (stage px; lib/remotion/sectionCore.mjs) ----
// 2 to 4 · ONE MISSION SENT TO MANY: the marketplace's card (`sk` times the board's) at the top, its name over it; a purple line down out of it to a bus, branching down to
// each franchisee; under each arrow the franchisee (a store and its name: `head` px), and under that its copy of the mission (`ck`). The whole is centered in the room
export const SPREAD = (() => {
  const sk = 1.2, ck = 1.1, gap = 70, pad = 12, head = 46, label = 28, stem = 34, drop = 44, room = 12;
  const sw = CARD.w * sk, sh = CARD.h * sk, cw = CARD.w * ck, ch = CARD.h * ck, x0 = Math.round(MID.x - (3 * cw + 2 * gap) / 2);
  const top = Math.round(MID.y - (label + sh + pad + stem + drop + room + head + room + ch) / 2), srcY = top + label, from = srcY + sh + pad, bus = from + stem, tip = bus + drop, headY = tip + room;
  return {sk, ck, sw, sh, cw, ch, pad, head, mid: MID.x, labelY: top + 10, source: {x: MID.x - sw / 2, y: srcY}, from, bus, tip, headY, cardY: headY + head + room,
    x: i => x0 + i * (cw + gap), cx: i => x0 + i * (cw + gap) + cw / 2};
})();
// 6 · THE PHONE: the product's own, at the films' one size (`BIG_PHONE`: as tall as the picture allows), at the left of its words; the phone and its words are centered in the
// picture together (`WORDS_W`: about what two lines take), the words in the middle of the picture's height. A panel in it: `IN_PHONE`
const WORDS_W = 480, WORDS_GAP = 96;
export const PHONE = {...BIG_PHONE, x: Math.round((CUT_W - (BIG_PHONE.w + WORDS_GAP + WORDS_W)) / 2)};
export const WORDS_AT = {x: Math.round(PHONE.x + PHONE.w + WORDS_GAP), mid: CUT_H / 2};
// a face on a phone, over its island (as the Training films'): the island's middle, down from the phone's top, in the phone's own px; the face's size for a phone seen at its
// own size
export const ISLAND = DEVICE.bezel + 12 + 17.5, ON_PHONE = 78;
const faceOn = (x, y, k) => { const s = ON_PHONE * k; return {x: x + (DEVICE.w * k - s) / 2, y: y + ISLAND * k - s / 2, s}; };
// where the audit's page stands once it is swiped up: its second checkpoint right under its own card. The walkthrough's tile is then in the upper half of the screen and the
// video that opens under it at the press is seen whole with no other move (a place that is never past the page's end, so nothing jumps when the video makes the page longer)
const SCROLL_TO = 'cp-uniforms';

// ---- what the cursor presses and what is outlined: each layer says its name (`data-rc-layer`, SectionParts.jsx `Layer`); a card is named by its id, its title <id>-title ----
const P = {
  vendor: tg('market', 'filter-vendor'), catalogs: tg('market', 'catalogs'), importOps: tg('market', 'import-ops'), importTraining: tg('market', 'import-training'),
  field: tg('builder', 'field-title'),
  copyTitle: id => tg('cards', `copy-${id}-title`),
  unit: tg('board', `person-${OPENED}`),
  // the audit on the phone's board; what the cursor swipes, from its center (it does not move: its page does); the walkthrough's play
  audit: tg('phone', AUDITS[0].id), screen: on('phone', '.rc-sp-inphone'), play: tg('phone', 'play-walk'),
  gallery: tg('web', 'gallery-view'),
};

// ---- the cut, made from its words ----
// words: {key: text}: a sentence's id, '<id>:kicker' or 'title' -> its lines ('\n'). -> the cut: its beats (`B`), its words (`captions`, `title`), its length (`seconds`, `frames`) and what
// follows the time: `stateAt` (every piece of the picture, where it is and what it shows), `marksAt`, `cursorAt`, `artAt`.
// `layout`: none, or `NARRATOR` (lib/remotion/cutCore.mjs): the same film with the narrator's voice
function build(words, {layout = null} = {}) {
  const st = story(words, {title: TITLE_WORDS, slide: true, ...voiceOf(FRANCHISING_CUT_ID, layout, NARRATION)}), {B, captions, mark} = st;
  const {hand, click, swipe, leave, finish: handDone} = cursorPlan();
  const {say, next, last, acted, shown, each, read} = tellers(st, SAYS);
  // the title is there from the first frame, its words underlined in yellow as the narrator reads it (Automated Coaching's title)
  st.title.still = true;
  B.mark = 0.9;
  // words at the phone's right (cutCore `BESIDE`): their left edge at `WORDS_AT.x`, in the middle of the picture's height; they follow nothing
  const beside = () => ({beside: {x: WORDS_AT.x, y: Math.round(WORDS_AT.mid), moveAt: null, follow: null}});

  // 1 · the marketplace comes in as the title goes, filtered to the franchisor (no catalog yet); once the words are written its Vendor filter is outlined, its three
  // catalogs come one after the other, then they are outlined together (both outlines stay)
  B.board = B.titleOut + 0.15;
  const market = say('market', B.board + TR * 0.55);
  B.vendor = Math.max(market.written, B.board + TR);
  B.catalogs = CATALOG_IDS.map((id, i) => B.vendor + 0.5 + i * LISTS);
  B.listed = B.catalogs.at(-1) + POPS + 0.15;
  shown(market, B.listed);
  mark(B.vendor, market.until, [P.vendor], 6);
  mark(B.listed, market.until, [P.catalogs], 6);
  // 2 · the page stays: the cursor presses Import on the Operations catalog, then on the Training catalog. Then the cards come over the page: the catalog's mission on the
  // marketplace's own card, and its copy at each franchisee, one after the other
  const imp = say('import', next(market));
  B.ops = click(imp.written, P.importOps);
  B.training = click(B.ops + 0.25, P.importTraining);
  leave();
  B.cards = B.training + 0.5;
  B.copies = FRANCHISEES.map((f, i) => B.cards + XF + 0.1 + i * STAGGER);
  acted(imp, B.copies.at(-1) + POPS + 0.4);
  // 3 · the mission builder comes over the cards with the words; the cursor clicks at the start of its Title, "Fall " is typed; the cards again: the marketplace's card has
  // the new title, each franchisee's copy takes it in turn, its title outlined (the three stay)
  const edit = say('edit', next(imp));
  B.builder = edit.at;
  B.field = click(Math.max(edit.written, B.builder + XF + 0.2), P.field, {x: 0.015, y: 0.55});
  leave();
  B.type = B.field + 0.15;
  B.typed = B.type + TYPE;
  B.cards2 = B.typed + 0.45;
  B.renamed = B.cards2 + XF + 0.15; // (the first copy; the next ones `EACH` apart, as their outlines)
  each(edit, B.renamed, FRANCHISEES.map(f => P.copyTitle(f.id)), 8);
  // 4 · words only (the narration's): read over the cards as they stand
  const noUpdate = say('noUpdate', next(edit));
  read(noUpdate);
  // 5 · the Team Board comes over the cards with the words, its locations collapsed; the cursor opens ONE, Main Street (the toggle at the left of its name): its team and its
  // missions unfold, their timers running; the others stay collapsed
  const monitor = say('monitor', next(noUpdate));
  B.overview = monitor.at;
  B.unit = click(Math.max(monitor.written, B.overview + XF + 0.2), P.unit, {x: 0.05, y: 0.5});
  leave();
  acted(monitor, B.unit + OPENED_IN + RHYTHM);
  // 6 · the auditor's phone comes over the board (the band's color goes: the words are at its right); the three brand audits are posted on it as it comes, one after the
  // other; the cursor opens Main Street's, swipes its page up from the screen's center, then presses the walkthrough's play: the video opens under it and plays
  const audits = say('audits', next(monitor), beside());
  B.phone = audits.at;
  B.posts = AUDITS.map((a, i) => B.phone + XF * 0.6 + i * POSTS);
  B.open = click(Math.max(audits.written, B.posts.at(-1) + POPS), P.audit);
  B.toVideo = swipe(B.open + XF + 0.1, M, P.screen);
  B.play = click(B.toVideo + M, P.play);
  leave();
  acted(audits, B.play + WATCH);
  // 7 · the Usage Report comes over the phone (the band's color back); the cursor ticks Gallery View, every proof opens as a picture, then the page goes down through them
  const gallery = say('gallery', next(audits));
  B.web = gallery.at;
  B.gallery = click(Math.max(gallery.written, B.web + XF + 0.2), P.gallery);
  leave();
  B.rows = B.gallery + 0.25;
  B.tour = B.rows + M + 0.2;
  acted(gallery, B.tour + TOUR);
  // 8 · THE CLOSING TITLE: the picture goes with the words before it, and the title is typed in the middle as the opening one is (`closing`); the film ends on it (`stays`)
  B.artOut = st.until(gallery);
  const conclusion = st.say('conclusion', '', CLOSING_WORDS, next(gallery) + 0.25);
  conclusion.closing = true;
  conclusion.stays = true;
  read(conclusion);
  B.end = last(conclusion);
  B.total = B.end - 0.15; // (the film's last frame is before these words would have gone)

  const told = st.finish();
  // the layers, in the order they play: the one a click or a new sentence goes to comes in over the one before in `XF` s, the one before goes as it comes (the cards come twice)
  const LAYERS = [{t: -Infinity, id: 'market'}, {t: B.cards, id: 'cards'}, {t: B.builder, id: 'builder'}, {t: B.cards2, id: 'cards'}, {t: B.overview, id: 'board'}, {t: B.phone, id: 'phone'}, {t: B.web, id: 'web'}];
  const opAt = (t, n) => { // how much the `n`th of `LAYERS` is seen at `t`
    let i = 0;
    while (i + 1 < LAYERS.length && t >= LAYERS[i + 1].t) i++;
    const p = i ? prog(t, LAYERS[i].t, XF) : 1;
    return n === i ? p : n === i - 1 ? 1 - p : 0;
  };
  told.artAt = t => ({op: prog(t, B.board, TR) * (1 - prog(t, B.artOut, TR)), x: 0, y: 0});
  // the band's color: none while the big phone is there (it reaches down where the band is, its words are at its right) nor under the closing title
  { const shade = told.shadeAt; told.shadeAt = t => shade(t) * (1 - opAt(t, 5)) * (1 - prog(t, B.artOut, TR)); }
  const cursorAt = handDone();

  // ---- what the picture shows at `t` ----
  const during = (t, at, d = 0.3) => t >= at && t < at + d;
  const since = (t, at) => Math.max(0, told.since(t, at));
  const drawn = (t, at) => clamp((t - at - 0.1) / 0.45); // (a line, drawn out of the marketplace's card down to a copy, as the copy pops)
  const after = (t, at) => clamp((popped(t, at) - 0.4) / 0.6); // (a franchisee's name comes with its copy)
  // the mission on a card: Open (only its Timer, green, running from 00:00:00 as it is posted); the marketplace's own is a template, its timer still
  const cardOf = (title, pill, time) => ({...MISSION, title, who: null, exec: null, pill, tone: 'green', date: DAY, time});
  // 2 to 4 · the marketplace's card and each franchisee's copy: where each is, how far it has popped, its line, its franchisee's name, and its title (the new one from the
  // second time the cards are there: the marketplace's at once, each copy in turn)
  function cardsAt(t) {
    const edited = t >= B.cards2, titleOf = i => (edited && t >= B.renamed + i * EACH ? NEW_TITLE : MISSION.title);
    return {
      label: {x: SPREAD.source.x, y: SPREAD.labelY, text: SOURCE_LABEL},
      source: {id: 'source', x: SPREAD.source.x, y: SPREAD.source.y, k: SPREAD.sk, pop: 1, op: 1, mission: cardOf(edited ? NEW_TITLE : MISSION.title, '00:00:00', FRANCHISEES[0].time)},
      copies: FRANCHISEES.flatMap((f, i) => (t >= B.copies[i] ? [{
        id: f.id, name: f.name, pop: popped(t, B.copies[i]), line: drawn(t, B.copies[i]), head: after(t, B.copies[i]),
        card: {id: `copy-${f.id}`, x: SPREAD.x(i), y: SPREAD.cardY, k: SPREAD.ck, pop: popped(t, B.copies[i]), op: 1, mission: cardOf(titleOf(i), clock(since(t, B.copies[i])), f.time)},
      }] : [])),
    };
  }
  // 6 · the phone: the audits posted on its board (each pops, its timer from 00:00:00), then Main Street's opened over the board: its timer going on, its page swiped up, its
  // video (the clip's own second, real seconds: 0 until the press)
  function phoneAt(t) {
    const cards = AUDITS.flatMap((a, i) => (t >= B.posts[i] ? [{id: a.id, title: a.title, pop: popped(t, B.posts[i]), pill: clock(since(t, B.posts[i])), pressed: i === 0 && during(t, B.open)}] : []));
    const f = faceOn(PHONE.x, PHONE.y, PHONE.k);
    return {x: PHONE.x, y: PHONE.y, k: PHONE.k, face: {...f, name: AUDITOR.name, src: AUDITOR.src}, cards,
      tabs: [{label: `Open - ${cards.length}`, active: true}, {label: 'Claimed - 0'}, {label: 'Closed - 0'}],
      audit: t >= B.open ? {op: prog(t, B.open + 0.06, XF), timer: clock(since(t, B.posts[0])), scroll: {from: 'top', to: SCROLL_TO, p: prog(t, B.toVideo, M)},
        video: t >= B.play ? clamp(since(t, B.play), 0.02, CLIP_LENGTH) : 0} : null};
  }
  function stateAt(t) {
    // 1, 2 · the marketplace: how far each catalog has come in (0 to 1), the catalogs imported so far
    const market = {op: opAt(t, 0), pops: Object.fromEntries(CATALOG_IDS.map((id, i) => [id, popped(t, B.catalogs[i])])), imported: [...(t >= B.ops ? ['ops'] : []), ...(t >= B.training ? ['training'] : [])]};
    // 2 to 4 · the cards (their second turn: the new title)
    const cards = {op: opAt(t, 1) + opAt(t, 3), ...cardsAt(t)};
    // 3 · the mission builder: its title as it is typed ("Fall " letter by letter at its start), the field in use
    const typed = t < B.type ? 0 : Math.min(PREFIX.length, Math.ceil(PREFIX.length * clamp((t - B.type) / TYPE)));
    const builder = {op: opAt(t, 2), title: PREFIX.slice(0, typed) + MISSION.title, editing: t >= B.field};
    // 5 · the Team Board: whether Main Street is opened and how far its rows have unfolded, its timers `elapsed` s on
    const board = {op: opAt(t, 4), opened: t >= B.unit, fold: {open: prog(t, B.unit, M), rows: clamp((t - B.unit) / ROWS_IN)}, elapsed: Math.floor(since(t, B.overview))};
    // 6 · the auditor's phone
    const phone = {op: opAt(t, 5), ...phoneAt(t)};
    // 7 · the Usage Report: Gallery View, how far its pictures are open, how far down it is
    const web = {op: opAt(t, 6), gallery: t >= B.gallery, rows: prog(t, B.rows, M), scroll: prog(t, B.tour, TOUR)};
    return {market, cards, builder, board, phone, web};
  }

  return {
    words, layout, fps: CUT_FPS, B, captions, scenes: [], marks: st.marks, hand, title: st.title, ui: st.ui, seconds: told.realAt(B.total), frames: Math.ceil(told.realAt(B.total) * CUT_FPS),
    ...told, cursorAt, stateAt,
  };
}

// The cut made from these words (the same object for the same words: a few are kept)
export const makeFranchisingCut = cutMaker(build);
