// Innovating Consulting, the Remotion cut (the user, 2026-11-24: "now do risk and knowledge and do their mobile version"; written, NOT looked at or played). It is to be the look
// `remotion` of lib/storyboardVariations.mjs on the board innovating-consulting-v2 (it is registered by someone else: lib/remotion/cuts.mjs, components/remotion/index.js, the
// Remotion project D:\Documents\Saas\videos: composition IC-Cut, IC-Cut-Narrator). The art is components/remotion/ConsultingCut.jsx: the product's own pieces as the section's
// videos draw them (components/sections/ConsultingStage.jsx: the consultant's marketplace, its standards as mission cards, a catalog as the marketplace shows it, the mission
// builder, the Overview's Team Board, the Data Board, and, outside the product, a crowd, its money and a BI report on a monitor), set by THIS file as a function of the time, so a
// frame is the same in the Player and in a render.
//
// TOLD AS THE SECTION FILMS ARE (what they share, the style included, is lib/remotion/sectionCore.mjs, their pieces components/remotion/SectionParts.jsx; a dashboard's way is
// lib/remotion/boardCore.mjs): no tablet, no phone (nobody opens a mission in this story); ONE thread: Summit Ops Consulting, its catalog Lean Kitchen, the mission Prep Station
// Setup (exported into the catalog, retyped once in the marketplace: Lean Prep Station Setup, updated at the three clients, then seen closed on the client's Team Board by Emily
// Carter, whose missions the report opens); a web page goes edge to edge over the band; what a thing raises is at its right, a purple line to it; a dashboard has ONE group opened
// by the cursor and its states outlined as whole columns, left to right, the list going down three rows between two; the words slide, never more than two lines (`SAYS`).
// The story is the section's (lib/sections/innovating-consulting.mjs), scene by scene, in its order:
//   1 market     · the consultant's marketplace, edge to edge (Missions › Marketplace): its Vendor filter, then its three catalogs, outlined one after the other
//   2 export     · over the page: the consultant's operational and training standards (four mission cards, two groups) pop one after the other, a purple line out of each into ONE
//                  catalog, which pops at their right; then the marketplace again: the new catalog, Lean Kitchen, pops in its row, outlined
//   3 public     · outside the product: that catalog by itself; a light comes out of it and a crowd comes into the light; the catalog's Import, outlined
//   4 revenue    · coins pop over the crowd one after the other, then the monthly revenue, outlined
//   5 edit       · the mission builder, edge to edge (the catalog's mission, Prep Station Setup): the cursor clicks its Title and "Lean " is typed in front of it; then the
//                  marketplace's mission on its card and, at its right, the same mission at the three clients (their names beside their cards): a purple line is drawn to each
//                  and its title turns into the new one, outlined
//   6 noUpdate   · the three updated titles stay outlined: read
//   7 monitor    · the client's Team Board, edge to edge, its units collapsed: the cursor opens West Location: its team and its nine missions unfold (steps of three); the Open
//                  column, whole; the list goes down three rows; the Claimed column
//   8 overview   · three rows again: Closed At; then, the list still, who performed (Claimed By) and the Duration, a column at a time
//   9 reports    · the Data Board comes in over the Team Board: the cursor opens West Location, then Operations, then Emily Carter: her missions, outlined
//   10 value     · outside the product: a BI report on a monitor: its chart is drawn (the value against the cost), then the value, the cost and the return are outlined in turn
//   11 support   · the report stays: read
//   12 conclusion · the closing title
// What the film does NOT show as the section's slides do: the Overview's History view (its Closed At, Claimed By and Duration columns say what History says, on the same board,
// the dashboards' way) and the click on Reports in the top bar (the Data Board comes in over the Team Board: the mobile film's card has no top bar to press).
// Pure: no React, no Remotion.
import {CUT_FPS, CUT_H, CUT_W, M, clamp, cursorPlan, cutMaker, prog, story, voiceOf} from './cutCore.mjs';
import {CARD, EACH, MID, POPS, TR, XF, popped, tellers, tg} from './sectionCore.mjs';
import {stairsOf} from './boardCore.mjs';
import {POSITIONS_OF} from '../liveOversightData.mjs';

export {CUT_FPS, CUT_H, CUT_W};
export const CONSULTING_CUT_ID = 'IC-Cut'; // (its id in the Remotion project, and where its retyped words are kept: edits.cuts['IC-Cut'])
// IN THE HAND OF THE OTHER FILMS' WORDS: the title says what should be (the narration's own title, "Consulting Strategies Can Be Automated To Generate Recurring Revenue",
// with "Should" for "Can": no other word changed), is there from the first frame and is underlined in yellow word by word with the voice; the narrator reads it as written,
// then one plain sentence a scene, third person: the section's own words made a spoken sentence with fillers only; a label names the benefit in two or three words; the film
// ends on a closing title, typed in the middle, never fading.
export const TITLE_WORDS = {lines: ['Consulting Strategies Should Be', 'Automated To Generate Recurring Revenue'], mark: {all: true, kind: 'underline'}};
export const BOARD = {w: CUT_W, h: 744}; // a web page, edge to edge, from the picture's top to the band of the words (its straight edge, y 744)

// ---- the words: {id: [label, lines]} (retyped: edits.cuts['IC-Cut'], lib/remotion/cutWords.mjs). The label two or three words, the sentence two short lines, never more ----
const SAYS = {
  market: ['Own marketplace', ['Consultants Are Given', 'A Dedicated Marketplace']],
  export: ['Exported standards', ['Consultants Can Export', 'Operational & Training Standards']],
  public: ['Open to everyone', ['A Consultant’s Marketplace', 'Can Be Made Public']],
  revenue: ['Recurring revenue', ['A Consultant May Generate', 'Revenue From Mass Adoption']],
  edit: ['One edit', ['Editing In The Marketplace', 'Updates The Content For All']],
  noUpdate: ['No rework', ['No Need To Update', 'Every Client']],
  monitor: ['Remote monitoring', ['Remotely Monitor', 'Execution Standards']],
  overview: ['Proper execution', ['Ensure That Consulting Strategies', 'Are Being Properly Executed']],
  reports: ['Progress evidence', ['Detailed Reports Provide Evidence', 'To Justify Contract Extensions']],
  value: ['Value over cost', ['Easily Demonstrate That The Value', 'Is Greater Than Its Cost']],
  support: ['Free support', ['Consultants Get Free Support', 'To Configure & Deploy The System']],
};
// the closing title, typed like the opening one: the narration's own closing words ("Increase Revenue By Revisiting & Improving Past Projects With Taskmaverick Automation");
// its id is `conclusion` (retyped under it, its narrator's line under 'conclusion:voice')
export const CLOSING_WORDS = ['Taskmaverick Increases Revenue', 'By Revisiting And Improving', 'Past Projects With Automation'];
// What the NARRATOR says, line by line (the layout `NARRATOR`, the look `remotion-narrator`): he reads the title as it is written, then one plain sentence a scene: THE SECTION'S
// OWN WORDS (lib/sections/innovating-consulting.mjs, each chapter's `words`) made a spoken sentence with fillers only ("Consultants can", "They can", "There is"). A sentence
// stays as long as he talks, and its action is played in the time his line takes (lib/remotion/cutCore.mjs `story`, `FIT`). Change a line here, or retype it on the Titles panel
// ('<id>:voice'), then make the voice again (`npm run gen:voice -- --layout narrator --video innovating-consulting-v2`). No voice is made yet: the lengths are what the letters take.
export const NARRATION = {
  title: "Consulting Strategies Should Be Automated To Generate Recurring Revenue",
  market: "Consultants are given a dedicated marketplace",
  export: "Consultants can export their operational and training standards",
  public: "A consultant's marketplace can be made public",
  revenue: "A consultant may generate revenue from mass adoption",
  edit: "Editing in the marketplace updates the content for all",
  noUpdate: "There is no need to update every client",
  monitor: "Consultants can remotely monitor execution standards",
  overview: "They can ensure that consulting strategies are being properly executed",
  reports: "Detailed reports provide progress evidence, to justify contract extensions",
  value: "They can easily demonstrate that the value provided is greater than its cost",
  support: "Taskmaverick provides consultants with free support, to configure and deploy the system",
  conclusion: "Taskmaverick increases revenue, by revisiting and improving past projects with automation.",
};

// ---- the film's own data (the section's names: components/sections/ConsultingStage.jsx; a name is ONE line wherever it is shown) ----
export const CATALOG_IDS = ['retail', 'fitness', 'clinic'], LEAN_ID = 'lean'; // the marketplace's catalogs (the stage's `CATALOGS`, by their ids) and the new one
// the consultant's standards: its missions, in two groups
export const STANDARDS = [
  {id: 'std-prep', group: 'Operational Standards', kind: 'Checklist', points: 20, title: 'Prep Station Setup'},
  {id: 'std-line', group: 'Operational Standards', kind: 'Audit', points: null, title: 'Kitchen Line Check'},
  {id: 'std-knife', group: 'Training Standards', kind: 'Media', points: 10, title: 'Knife Skills'},
  {id: 'std-cost', group: 'Training Standards', kind: 'Test', points: 15, title: 'Food Cost Basics'},
];
export const GROUPS = [...new Set(STANDARDS.map(s => s.group))];
// the mission that is retyped: its title before and after ("Lean " is typed in front of it), and the three clients it is at
export const TITLES = {old: 'Prep Station Setup', new: 'Lean Prep Station Setup'};
export const SOURCE_LABEL = 'Marketplace · Lean Kitchen';
export const CLIENTS = [{id: 'harbor', name: 'Harbor Grill', time: '07:00 AM'}, {id: 'lakeside', name: 'Lakeside Cafe', time: '07:30 AM'}, {id: 'downtown', name: 'Downtown Deli', time: '08:00 AM'}];
const PREP = {kind: 'Checklist', points: 20, who: null, exec: null, pill: '00:00:00', tone: 'green', date: '09-28-26'};
// the title as it is typed, `p` of the way (0 to 1): the new letters in front of the old title when the new one ends with it, else the new title from its first letter
export const typedTitle = p => {
  const q = clamp(p), {old, new: now} = TITLES;
  if (q <= 0) return old;
  return now.endsWith(old) ? now.slice(0, Math.round((now.length - old.length) * q)) + old : now.slice(0, Math.max(1, Math.round(now.length * q)));
};

// ---- THE FILM'S OWN TEAM BOARD (the rows of components/sections/MonitoringStage.jsx `OverviewBoard`, as data: a row is named by its id): the client's Overview › Team Board,
// Running, grouped by unit. Its units COLLAPSED; the cursor opens ONE, West Location (the unit the Data Board opens too: components/sections/ReportingStage.jsx): its team,
// Operations, and its nine missions, newest first, IN STEPS OF THREE: three Open (their Open timer, green, running), three Claimed (their Claimed timer, green, running; how
// long they had waited, orange or red), three Closed (both stopped; their Duration gray, their Closed At). The first of the Closed ones is the film's own mission, Lean Prep
// Station Setup, closed by Emily Carter. The board's "now" is 10:10 AM. The columns are the product's Team Board's (lib/remotion/oversightCut.mjs `BOARD_COLUMNS`) ----
// (A NAME IS ONE LINE: on the mobile film's card a mission's name has room for about 15 letters, components/remotion/CompactBoard.jsx; a longer one says a `short` one, which
// only the card shows)
export const BOARD_COLUMNS = [['name', 320], ['ref', 120], ['state', 120], ['triggered', 180], ['by', 135], ['open', 115], ['claimed', 115], ['duration', 115], ['closed', 180], ['type', 100], ['position', 130]];
const UNITS = [{id: 'west', label: 'West Location', teams: 1, totals: {open: 3, claimed: 3, closed: 3}}, {id: 'east', label: 'East Location', teams: 2, totals: {open: 4, claimed: 2, closed: 1}}, {id: 'north', label: 'North Plant', teams: 2, totals: {open: 2, claimed: 1, closed: 4}}];
export const OPENED = 'west'; // the one unit the cursor opens
const DAY = '09/28/2026', g = t => [t, 'green'], or = t => [t, 'orange'], rd = t => [t, 'red'], o = t => [t, 'outline'], gr = t => [t, 'gray'];
const MISSIONS = [
  {id: 'waste', name: 'Waste Log', state: 'Open', time: '10:07 AM', type: 'Checklist', open: g('00:03:10'), duration: o('00:03:10')},
  {id: 'huddle', name: 'Shift Huddle', state: 'Open', time: '10:06 AM', type: 'Task', open: g('00:04:10'), duration: o('00:04:10')},
  {id: 'knife', name: 'Knife Skills', state: 'Open', time: '10:05 AM', type: 'Media', open: g('00:05:10'), duration: o('00:05:10')},
  {id: 'line', name: 'Kitchen Line Check', short: 'Line Check', state: 'Claimed', by: 'Michael Davis', time: '09:58 AM', type: 'Audit', open: or('00:10:45'), claimed: g('00:01:25'), duration: o('00:12:10')},
  {id: 'cost', name: 'Food Cost Basics', short: 'Food Costs', state: 'Claimed', by: 'Sarah Wilson', time: '09:50 AM', type: 'Test', open: or('00:12:30'), claimed: g('00:07:40'), duration: o('00:20:10')},
  {id: 'cooler', name: 'Cooler Check', state: 'Claimed', by: 'James Miller', time: '09:37 AM', type: 'Checklist', open: rd('00:31:05'), claimed: g('00:02:05'), duration: o('00:33:10')},
  {id: 'prep', name: TITLES.new, short: 'Lean Prep Setup', state: 'Closed', by: 'Emily Carter', time: '09:35 AM', type: 'Checklist', open: or('00:04:30'), claimed: or('00:11:48'), duration: gr('00:16:18'), closed: '09:51 AM'},
  {id: 'opening', name: 'Opening Check', state: 'Closed', by: 'Sarah Wilson', time: '08:40 AM', type: 'Checklist', open: rd('00:36:05'), claimed: or('00:14:20'), duration: gr('00:50:25'), closed: '09:30 AM'},
  {id: 'delivery', name: 'Delivery Check', state: 'Closed', by: 'James Miller', time: '08:05 AM', type: 'Task', open: or('00:18:40'), claimed: rd('00:45:10'), duration: gr('01:03:50'), closed: '09:08 AM'},
];
const idsOf = state => MISSIONS.filter(m => m.state === state).map(m => m.id);
export const STEPS = {open: idsOf('Open'), claimed: idsOf('Claimed'), closed: idsOf('Closed')};
// The board's rows: every unit collapsed; `opened`: West Location's team and its missions under it (given unfolded: the film unfolds them by the clock, BoardParts `RowsFold`)
export function consultingRows(opened = false) {
  return UNITS.flatMap((u, index) => {
    const mine = opened && u.id === OPENED, unit = {kind: 'person', id: u.id, index, label: u.label, count: u.teams, totals: u.totals, open: mine};
    if (!mine) return [unit];
    return [unit, {kind: 'course', id: 'operations', index: 0, label: 'Operations', count: MISSIONS.length, plain: true, totals: u.totals, folded: false},
      ...MISSIONS.map((m, i) => ({kind: 'item', id: m.id, index: i, name: m.name, short: m.short, state: m.state, triggered: `${DAY} ${m.time}`, by: m.by ?? null, type: m.type, position: m.by ? POSITIONS_OF[m.by]?.[0] ?? null : null,
        closed: m.closed ? `${DAY} ${m.closed}` : null, open: m.open, claimed: m.claimed, duration: m.duration, folded: false}))];
  });
}

// ---- the speeds of its own (the others: sectionCore, boardCore) ----
const LOOKED = 1.0;                         // the Vendor filter is seen outlined this long before the catalogs are
const STAGGER = 0.22;                       // the four standards, one after the other
const LINES = 0.5;                          // a purple line, drawn
const LIGHT = 0.45, COIN = 0.12;            // the light is out of the catalog before the crowd comes; the coins, one after the other
const TYPE = 0.6;                           // "Lean " typed in front of the title
const LOOK = 0.9;                           // a column is outlined this long before the next one comes
const ROWS_IN = 0.9, OPENED_IN = Math.max(M, ROWS_IN) + 0.1; // the rows of the unit that opens, one after the other (all in by then); it is open: its first column is outlined
const SETTLE = 0.35;                        // the cursor sets off for the unit this long after the words: the mobile film's board is its smaller card by then (CompactBoard's intro)
const LEVEL = 0.4;                          // the cursor sets off for the next level this long after it has opened one (its rows are still coming in)
const CHART = 1.8;                          // the chart is drawn, left to right

// ---- where things stand (stage px; lib/remotion/sectionCore.mjs: the room over the words is 1600 x 744, its middle `MID`) ----
export const CATALOG = {w: 286, h: 280}; // a catalog's card as the marketplace draws it, in its own px (components/sections/FranchisingStage.jsx `CatalogCard`; the film gives it this height)
// 2 · the standards and the catalog they go into: the four cards (`k` times the board's) in two groups at the left, a name over each group; the catalog (`ck` times its px) at
// their right, its middle level with the room's; a purple line out of each card to where the lines meet (`bus`), then one arrow into the catalog. Centered in the room
export const FLOW = (() => {
  const k = 1.05, w = CARD.w * k, h = CARD.h * k, name = 34, between = 12, group = 28, ck = 1.5, cw = CATALOG.w * ck, gap = 190, pad = 12;
  const total = 2 * (name + 2 * h + between) + group, top = Math.round(MID.y - total / 2), x = Math.round(MID.x - (w + gap + cw) / 2);
  const ys = [], names = [];
  GROUPS.forEach((text, n) => { const y = top + n * (name + 2 * h + between + group); names.push({text, x, y: y + 15}); ys.push(y + name, y + name + h + between); });
  return {k, w, h, x, ys, names, pad, bus: x + w + gap / 2, level: MID.y, catalog: {cx: x + w + gap + cw / 2, cy: MID.y, k: ck, left: x + w + gap}};
})();
// 3, 4 · outside the product: the catalog at the left, its middle level with the room's; the crowd at its right, standing on the band's edge (its photo is a box `w` x `h`: the
// people fill its middle four fifths, the stage's own picture); the monthly revenue over their heads; the coins at both sides of it (`COINS`: where each is in the crowd's box,
// as the section's art has them: components/sections/ConsultingStage.jsx `COINS`)
const COINS = [[0.149, 0.011], [0.214, -0.067], [0.279, 0.018], [0.344, -0.049], [0.399, 0.027], [0.599, 0.027], [0.659, -0.049], [0.724, 0.018], [0.789, -0.067], [0.854, 0.011]];
export const coinsIn = crowd => COINS.map(([u, v]) => ({x: crowd.x + u * crowd.w, y: crowd.y + v * crowd.h}));
export const MASSES = (() => {
  const k = 1.3, crowd = {x: 600, y: 321, w: 940, h: 423}, card = {cx: 150 + (CATALOG.w * k) / 2, cy: MID.y, k}, right = card.cx + (CATALOG.w * k) / 2;
  return {card, crowd, coins: coinsIn(crowd), coin: 1, revenue: {x: crowd.x + crowd.w / 2, y: 195, k: 1.15}, // (`coin`: how many times bigger a coin is drawn; `revenue`: its middle across, its top)
    beam: {deg: 90, pts: [[right + 10, MID.y - 60], [right + 10, MID.y + 60], [crowd.x + 150, 744], [crowd.x + 150, crowd.y + 12]]}};
})();
// 5, 6 · a mission and the same mission at the three clients: the marketplace's card (`sk` times the board's) at the left, level with the room's middle; the clients' cards
// (`rk`) at its right, one under the other; a purple line out of the source, branching at `bus` to each; each client's name at its card's right. Centered in the room
export const TREE = (() => {
  const sk = 1.25, rk = 1.1, gap = 200, pad = 12, between = 34, client = 200, clientGap = 18;
  const sw = CARD.w * sk, sh = CARD.h * sk, rw = CARD.w * rk, rh = CARD.h * rk, x = Math.round(MID.x - (sw + gap + rw + clientGap + client) / 2);
  return {sk, rk, pad, sw, sh, rw, rh, source: {x, y: MID.y - sh / 2}, raisedX: x + sw + gap, ys: [-1, 0, 1].map(i => MID.y - rh / 2 + i * (rh + between)), bus: x + sw + gap / 2,
    clientX: x + sw + gap + rw + clientGap, level: MID.y, label: {x, y: MID.y - sh / 2 - 22}};
})();
// 10, 11 · the BI report's monitor (the section's photograph, 1000 x 700 in its own px: its screen is its upper three quarters): as big as the room allows, its stand going
// under the band's edge
export const MONITOR = {x: 175, y: 18, w: 1250, h: 875};

// ---- what the cursor presses and what is outlined: each layer says its name (`data-rc-layer`, SectionParts.jsx `Layer`) ----
const WIN = '[data-rc-layer="report"] .sec-scroll'; // (the Data Board's list: an outline is cut to its window)
const row = id => `${tg('report', id)} > .iq-dr-row`; // (the row of a block of the Data Board: its first child)
const P = {
  vendor: tg('market', 'filter-vendor'), catalog: id => tg('market', `catalog-${id}`),
  import: tg('masses', `import-${LEAN_ID}`), revenue: tg('masses', 'revenue'),
  title: tg('builder', 'field-title'), copy: id => tg('tree', `copy-${id}-title`),
  unit: tg('board', `person-${OPENED}`),
  level: n => `${row(['unit-0', 'team-0', 'person-0'][n])} .iq-ur-toggle`, missions: tg('report', 'missions-block'),
  kpi: key => tg('value', key),
};
const KPIS = ['kpi-value', 'kpi-cost', 'roi']; // what the report says, in the order it is outlined: the value, its cost, the return

// ---- the cut, made from its words ----
// words: {key: text}: a sentence's id, '<id>:kicker' or 'title' -> its lines ('\n'). -> the cut: its beats (`B`), its words (`captions`, `title`), its length (`seconds`, `frames`) and what
// follows the time: `stateAt` (every piece of the picture, where it is and what it shows), `marksAt`, `boardMarksAt` (the Team Board's columns), `cursorAt`, `artAt`.
// `layout`: none, or `NARRATOR` (lib/remotion/cutCore.mjs): the same film with the narrator's voice
function build(words, {layout = null} = {}) {
  const st = story(words, {title: TITLE_WORDS, slide: true, ...voiceOf(CONSULTING_CUT_ID, layout, NARRATION)}), {B, captions, mark} = st;
  const {hand, click, leave, finish: handDone} = cursorPlan();
  const {say, next, last, acted, shown, read} = tellers(st, SAYS);
  // the title is there from the first frame, its words underlined in yellow as the narrator reads it
  st.title.still = true;
  B.mark = 0.9;
  // the Team Board's highlights, every dashboard's way (lib/remotion/boardCore.mjs): a column whole, from its title down to the opened unit's last mission, left to right
  const stairs = stairsOf({shown, last: MISSIONS.at(-1).id});

  // 1 · the marketplace comes in as the title goes. Once the words are written its Vendor filter is outlined (it is the consultant's own), then its catalogs, one after the other
  B.board = B.titleOut + 0.15;
  const market = say('market', B.board + TR * 0.55);
  B.vendor = Math.max(market.written, B.board + TR);
  B.catalogs = CATALOG_IDS.map((_, i) => B.vendor + LOOKED + i * EACH);
  shown(market, B.catalogs.at(-1));
  mark(B.vendor, market.until, [P.vendor], 6);
  CATALOG_IDS.forEach((id, i) => mark(B.catalogs[i], market.until, [P.catalog(id)], 6));
  // 2 · the standards come in over the page: the four cards pop one after the other; a line is drawn out of each to where they meet, then into the catalog, which pops at their
  // right; then the marketplace again: the new catalog pops in its row, outlined
  const exported = say('export', next(market));
  B.flow = exported.at;
  const first = Math.max(exported.written, B.flow + XF) + 0.05;
  B.standards = STANDARDS.map((_, i) => first + i * STAGGER);
  B.lines = B.standards.at(-1) + POPS;
  B.catalog = B.lines + LINES * 0.7;
  B.back = B.catalog + POPS + 0.6;
  B.added = B.back + XF;
  shown(exported, B.added + POPS);
  mark(B.added + POPS, exported.until, [P.catalog(LEAN_ID)], 6);
  // 3 · outside the product: that catalog by itself (the page goes); once the words are written a light comes out of it, the crowd comes into the light, and its Import is outlined
  const pub = say('public', next(exported));
  B.masses = pub.at;
  B.light = Math.max(pub.written, B.masses + XF) + 0.1;
  B.crowd = B.light + LIGHT;
  B.import = B.crowd + M + 0.1;
  shown(pub, B.import);
  mark(B.import, pub.until, [P.import], 5);
  // 4 · the money: the coins pop over the crowd one after the other, then the monthly revenue, outlined
  const revenue = say('revenue', next(pub));
  B.coins = COINS.map((_, i) => revenue.written + i * COIN);
  B.revenue = B.coins.at(-1) + 0.2;
  shown(revenue, B.revenue + POPS);
  mark(B.revenue + POPS, revenue.until, [P.revenue], 8);
  // 5 · the mission builder comes in over the crowd, edge to edge; the cursor clicks the Title, at its first letter, and "Lean " is typed in front of it (the cursor leaves). Then
  // the marketplace's mission on its card and the same mission at the three clients: a line is drawn to each, and as it gets there the client's title turns into the new one
  const edit = say('edit', next(revenue));
  B.builder = edit.at;
  B.field = click(Math.max(edit.written, B.builder + XF), P.title, {x: 0.03, y: 0.55});
  leave();
  B.type = B.field + 0.15;
  B.typed = B.type + TYPE;
  B.tree = B.typed + 0.45;
  B.spread = B.tree + XF + 0.1;
  B.updates = CLIENTS.map((_, i) => B.spread + LINES + i * 0.2);
  acted(edit, B.updates.at(-1) + 0.4);
  // 6 · nothing more to do: the three updated titles stay outlined while these words are read
  const noUpdate = say('noUpdate', next(edit));
  read(noUpdate);
  CLIENTS.forEach((c, i) => mark(B.updates[i] + 0.05, noUpdate.until, [P.copy(c.id)], 7));
  // 7 · the client's Team Board comes in over the cards, edge to edge, its units collapsed; the cursor opens ONE, West Location (the toggle at the left of its name): its team
  // and its missions unfold, their timers running. Then, a column at a time, left to right: Open; the list goes down three rows; Claimed, at the same level
  const monitor = say('monitor', next(noUpdate));
  B.overview = monitor.at;
  B.unit = click(Math.max(monitor.written, B.overview + XF) + SETTLE, P.unit, {x: 0.05, y: 0.5});
  leave();
  B.open = stairs.step(monitor, B.unit + OPENED_IN, 'open', STEPS.open);
  B.claimed = stairs.step(monitor, B.open + LOOK, 'claimed', STEPS.claimed);
  stairs.marks.at(-2).to = B.open + LOOK - 0.05; // (the Open column goes as the list starts to move, whatever the sentence's own end was when it was outlined)
  // 8 · three rows again: Closed At; then, the list still, who performed (Claimed By) and the Duration: ONE column at a time, each going as the next comes
  const overview = say('overview', next(monitor));
  B.closed = stairs.step(overview, overview.written, 'closed', STEPS.closed);
  B.by = stairs.step(overview, B.closed + LOOK, 'by', STEPS.closed, {scroll: false});
  B.duration = stairs.step(overview, B.by + LOOK, 'duration', STEPS.closed, {scroll: false});
  stairs.marks.at(-3).to = B.by - 0.05;
  stairs.marks.at(-2).to = B.duration - 0.05;
  // 9 · the Data Board comes in over the Team Board; the cursor opens its first unit (West Location), then that unit's first team (Operations), then that team's first person
  // (Emily Carter), each as the one before is still unfolding, and leaves; her missions, outlined
  const reports = say('reports', next(overview));
  B.report = reports.at;
  B.levels = [click(Math.max(reports.written, B.report + XF) + 0.15, P.level(0))];
  B.levels.push(click(B.levels[0] + LEVEL, P.level(1)));
  B.levels.push(click(B.levels[1] + LEVEL, P.level(2)));
  leave();
  B.detail = B.levels[2] + OPENED_IN;
  shown(reports, B.detail);
  mark(B.detail, reports.until, [P.missions], 5, WIN);
  // 10 · outside the product: the BI report on its monitor comes in over the page; its chart is drawn, the value against the cost; then the value delivered, the program's
  // cost and the return are outlined, one after the other
  const value = say('value', next(reports));
  B.value = value.at;
  B.chart = Math.max(value.written, B.value + XF) + 0.1;
  B.kpis = KPIS.map((_, i) => B.chart + CHART + 0.1 + i * EACH);
  shown(value, B.kpis.at(-1));
  KPIS.forEach((key, i) => mark(B.kpis[i], value.until, [P.kpi(key)], 6));
  // 11 · the report stays: these words are read
  const support = say('support', next(value));
  read(support);
  // 12 · THE CLOSING TITLE: the picture goes with the words before it, and the title is typed in the middle as the opening one is (`closing`); the film ends on it (`stays`)
  B.artOut = st.until(support);
  const conclusion = st.say('conclusion', '', CLOSING_WORDS, next(support) + 0.25);
  conclusion.closing = true;
  conclusion.stays = true;
  read(conclusion);
  B.end = last(conclusion);
  B.total = B.end - 0.15; // (the film's last frame is before these words would have gone)

  const told = st.finish();
  // the layers, in the order they play: the one a new scene goes to comes in over the one before in `XF` s, the one before goes as it comes (the marketplace comes twice)
  const LAYERS = [{t: -Infinity, id: 'market'}, {t: B.flow, id: 'flow'}, {t: B.back, id: 'market'}, {t: B.masses, id: 'masses'}, {t: B.builder, id: 'builder'}, {t: B.tree, id: 'tree'},
    {t: B.overview, id: 'board'}, {t: B.report, id: 'report'}, {t: B.value, id: 'value'}];
  const opAt = (t, n) => { // how much the `n`th of `LAYERS` is seen at `t`
    let i = 0;
    while (i + 1 < LAYERS.length && t >= LAYERS[i + 1].t) i++;
    const p = i ? prog(t, LAYERS[i].t, XF) : 1;
    return n === i ? p : n === i - 1 ? 1 - p : 0;
  };
  told.artAt = t => ({op: prog(t, B.board, TR) * (1 - prog(t, B.artOut, TR)), x: 0, y: 0});
  { const shade = told.shadeAt; told.shadeAt = t => shade(t) * (1 - prog(t, B.artOut, TR)); } // (no band's color under the closing title)
  const cursorAt = handDone();

  // ---- what the picture shows at `t` ----
  const since = (t, at) => Math.max(0, told.since(t, at));
  const drawn = (t, at, dur = LINES) => clamp((t - at) / dur); // (a line, drawn like a trim path)
  // where the Data Board's list is: at the row that was opened, as it opens (components/remotion/ConsultingCut.jsx measures the rows each frame)
  const SCROLL = [{t: -Infinity, key: 'top'}, {t: B.levels[0], key: 'unit-0'}, {t: B.levels[1], key: 'team-0'}, {t: B.levels[2], key: 'person-0'}];
  const scrollAt = t => {
    let i = 0;
    while (i + 1 < SCROLL.length && t >= SCROLL[i + 1].t) i++;
    return {from: (SCROLL[i - 1] ?? SCROLL[i]).key, to: SCROLL[i].key, p: i ? prog(t, SCROLL[i].t, M) : 1};
  };
  const cardOf = (s, time) => ({...PREP, kind: s.kind, points: s.points, title: s.title, time});
  function stateAt(t) {
    // 1, 2 · the marketplace: its second coming has the new catalog, popping in its row
    const market = {op: opAt(t, 0) + opAt(t, 2), second: t >= B.back, lean: t >= B.back ? popped(t, B.added) : null};
    // 2 · the standards: each card pops; its line is drawn to where the lines meet; the arrow into the catalog; the catalog pops
    const F = FLOW;
    const flow = {op: opAt(t, 1),
      names: F.names.map((n, i) => ({...n, op: clamp(popped(t, B.standards[i * 2]) / 0.6)})),
      cards: STANDARDS.flatMap((s, i) => (t >= B.standards[i] ? [{id: s.id, n: i, x: F.x, y: F.ys[i], k: F.k, pop: popped(t, B.standards[i]), op: 1, mission: cardOf(s, '08:00 AM')}] : [])), // (`n`: which of the four it is: the mobile film places it by that)
      stems: STANDARDS.map((s, i) => ({id: s.id, pts: [[F.x + F.w + F.pad, F.ys[i] + F.h / 2], [F.bus, F.ys[i] + F.h / 2], [F.bus, F.level]], p: drawn(t, B.lines + i * 0.05, LINES * 0.7)})),
      trunk: {pts: [[F.bus, F.level], [F.catalog.left - F.pad, F.level]], p: drawn(t, B.lines + LINES * 0.4, LINES * 0.6)},
      catalog: {...F.catalog, pop: popped(t, B.catalog)}};
    // 3, 4 · outside the product: the catalog, the light out of it, the crowd coming into the light (it rises a little), the coins, the monthly revenue
    const crowd = prog(t, B.crowd, M);
    const masses = {op: opAt(t, 3), card: MASSES.card, light: prog(t, B.light, M), crowd: {...MASSES.crowd, op: crowd, rise: (1 - crowd) * 18},
      coins: MASSES.coins.map((c, i) => ({...c, pop: popped(t, B.coins[i])})), revenue: {...MASSES.revenue, pop: popped(t, B.revenue)}};
    // 5 · the builder: the mission's title as it is typed, its field focused from the click on
    const builder = {op: opAt(t, 4), title: typedTitle((t - B.type) / TYPE), typing: t >= B.field};
    // 5, 6 · the mission and its three copies: the marketplace's card has the new title; a line to each client, whose title turns into the new one as the line gets there
    const T = TREE;
    const tree = {op: opAt(t, 5), label: {...T.label, text: SOURCE_LABEL},
      source: {id: 'source', x: T.source.x, y: T.source.y, k: T.sk, pop: 1, op: 1, mission: {...PREP, title: TITLES.new, time: '07:00 AM'}},
      copies: CLIENTS.map((c, i) => ({
        card: {id: `copy-${c.id}`, x: T.raisedX, y: T.ys[i], k: T.rk, pop: 1, op: 1, mission: {...PREP, title: t >= B.updates[i] ? TITLES.new : TITLES.old, time: c.time}},
        line: {from: [T.source.x + T.sw + T.pad, T.level], bus: T.bus, to: [T.raisedX - T.pad, T.ys[i] + T.rh / 2], p: drawn(t, B.spread + i * 0.2)},
        client: {name: c.name, x: T.clientX, y: T.ys[i] + T.rh / 2},
      }))};
    // 7, 8 · the Team Board: whether West Location is opened and how far its rows have unfolded, its timers `elapsed` s on, where its list is
    const board = {op: opAt(t, 6), opened: t >= B.unit, fold: {open: prog(t, B.unit, M), rows: clamp((t - B.unit) / ROWS_IN)}, elapsed: Math.floor(since(t, B.overview)), scroll: stairs.scrollAt(t)};
    // 9 · the Data Board: how far each level is open (the unit, the team, the person; the mission stays shut), how far its rows have come in, where the list is
    const report = {op: opAt(t, 7), open: [...B.levels.map(at => prog(t, at, M)), 0], rows: [...B.levels.map(at => clamp((t - at) / ROWS_IN)), 0], scroll: scrollAt(t)};
    // 10, 11 · the BI report on its monitor: how far its chart is drawn
    const value = {op: opAt(t, 8), monitor: MONITOR, chart: prog(t, B.chart, CHART)};
    return {market, flow, masses, builder, tree, board, report, value};
  }

  return {
    words, layout, fps: CUT_FPS, B, captions, scenes: [], marks: st.marks, hand, title: st.title, ui: st.ui, seconds: told.realAt(B.total), frames: Math.ceil(told.realAt(B.total) * CUT_FPS),
    ...told, cursorAt, stateAt, boardMarksAt: stairs.marksAt,
  };
}

// The cut made from these words (the same object for the same words: a few are kept)
export const makeConsultingCut = cutMaker(build);
