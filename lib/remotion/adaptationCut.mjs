// Content Adaptation, the Remotion cut (the user, 2026-11-24: "now do risk and knowledge and do their mobile version"; written, NOT looked at or played, NOT rendered; its
// voices are not made). The film of the board content-adaptation-v2 (Knowledge): once it is registered (lib/remotion/cuts.mjs, by someone else) the All videos page plays
// THIS film in Remotion's Player (components/StoryboardRemotionCut.jsx) and the Remotion project D:\Documents\Saas\videos renders it (CA-Cut, CA-Cut-Narrator, and the vertical
// one). The art is components/remotion/AdaptationCut.jsx: the section's own pieces (components/sections/AdaptationStage.jsx: the library's mission card, the two states'
// outlines, a schedule in each one's time zone, the mission opened in a state, the web app's Units page) and the films' shared ones (the product's phone, the cards), every
// one set by THIS file as a function of the time, so a frame is the same in the Player and in a render.
//
// TOLD AS THE SECTION FILMS ARE (what they share, the style included, is lib/remotion/sectionCore.mjs; their pieces, components/remotion/SectionParts.jsx):
//   - ONE mission all the way, Meal & Rest Breaks: in the library, scheduled in two states, opened in Texas, opened in California; no tablet anywhere
//   - ONE TREE, NEVER A NEW SCREEN FOR WHAT A THING RAISES: the library's card on top, a purple line down to each state, the mission landing in each. A state's mission is
//     then opened WHERE ITS STATE STANDS: its phone comes over its own column of the tree, so California is at the left and Texas at the right from the first picture to the
//     last of that part, and at the end the two phones stand side by side: the same mission, two guides
//   - an opened mission is INSIDE THE PRODUCT'S PHONE (`Device` round a PhoneShell, the section's Mission Details its `overlay`, as wide as the screen: `IN_PHONE`), at the
//     films' one size (`BIG_PHONE`); THE WORDS ARE AT THE RIGHT OF THE ART, in the middle of the picture's height (`beside`), for the tree and the phones: no band's color then
//     (the phones reach down where the band is). Whose phone it is: its state, small, on its island, where the other films have a face
//   - what is done is done by the cursor (it presses each state's mission), which leaves before the next thing; what is only shown is outlined in yellow
//   - THE DASHBOARD IS THE REAL PAGE EDGE TO EDGE over the band (the CEO, 2026-10-20), its words in the band; its columns are outlined WHOLE, from the title down to the last
//     location, FROM LEFT TO RIGHT (the dashboards' rule of 2026-11-23: lib/remotion/boardCore.mjs says it; the Units page has no missions in states, so nothing is in steps of
//     three and nothing is opened or scrolled: the columns are outlined with `mark`, each a box of its own on the page, as Learning Efficiency's Duration column is).
//     THE FILM'S PAGE HAS STATE, COUNTY, CITY FROM LEFT TO RIGHT (`UNIT_ORDER`): the order the words name them in. The product's page, and the section's slides, have City,
//     County, State: outlined in the words' order they would go from right to left, which the rule forbids
//   - the words SLIDE (`story(words, {slide: true})`), never more than two lines (`SAYS`: the film's own, short; the board's slides still say the narration's,
//     lib/sections/content-adaptation.mjs); one speed (a move 0.76 s on Easy Ease 70%); timers a second a second, in real seconds (`told.since`)
//   - A SCENE SHOWS ITS NARRATOR'S LINE PART BY PART (as Automated Coaching's "adds up"): each beat is where he gets to its word ("... scheduled ... California ... Texas";
//     "... by state, county, and city"), in the time his line takes (`roomOf`), so its action is played at about its own speed (lib/remotion/cutCore.mjs `FIT`)
//
//   0 title       · "Mission Content Should Automatically / Adapt To Local Jurisdictions": there from the first frame, underlined in yellow word by word with the voice
//   1 states      · the tree comes as the title goes: the library's Meal & Rest Breaks on top (outlined while "the same mission" is said), the two states under it, white.
//                   "scheduled": the line is drawn down to California; "California": it takes its color, the mission lands under it, its schedule pops (Daily · 9:00 AM PT);
//                   "Texas": the same (CT); the two schedules, outlined
//   2 texas       · the cursor presses Texas's mission: its phone comes over Texas's column, the mission its card, which opens out (Mission Details); the top of the tree
//                   goes, California's column goes up to the middle and waits, dimmed. The mission's guide is outlined and written in it rule by rule, as Texas law has it
//   3 california  · California's column is bright again; the cursor presses its mission: its phone comes over its column, at the left of Texas's, which stays as it is. Its
//                   guide is outlined and written rule by rule, as California law has it: two phones side by side, the same mission, two guides
//   4 tree        · the web app's Units page comes in over everything, edge to edge (the band's color with it): its State column, then County, then City, each outlined whole as
//                   he says it, the three staying
//   5 conclusion  · the closing title, typed in the middle, never fading
// THE MOBILE FILM (a vertical picture) is the same plan, the same seconds and words: components/remotion/AdaptationCut.jsx places the same pieces in the mobile stage, one
// thing under the other (`MOB` there). What only it needs is said here too (`m`: how much its map and its phones are seen: there a phone takes the stage by itself and the
// map comes back for the second press).
// Pure: no React, no Remotion.
import {CUT_FPS, CUT_H, CUT_W, FIT, M, SAID, clamp, clock, cursorPlan, cutMaker, prog, story, voiceOf} from './cutCore.mjs';
import {BIG_PHONE, CARD, DEVICE, IN_PHONE, POPS, TR, XF, popped, tellers, tg} from './sectionCore.mjs';

export {CUT_FPS, CUT_H, CUT_W, IN_PHONE};
export const ADAPTATION_CUT_ID = 'CA-Cut'; // (its id in the Remotion project, and where its retyped words are kept: edits.cuts['CA-Cut'])
// IN THE HAND OF AUTOMATED COACHING'S WORDS (the user's own there): the title says what should be, is there from the first frame and is underlined in yellow word by word with
// the voice; the narrator reads the title as written, then one plain sentence a scene, third person; a label names the benefit; the film ends on a closing title of two lines,
// typed in the middle, never fading. The narration's title is "Mission Content / Automatically Adapts / To Local Jurisdictions"
export const TITLE_WORDS = {lines: ['Mission Content Should Automatically', 'Adapt To Local Jurisdictions'], mark: {all: true, kind: 'underline'}};
export const BOARD = {w: CUT_W, h: 744}; // the web page, edge to edge, from the picture's top to the band of the words (its straight edge, y 744)

// ---- the words: {id: [label, lines]} (retyped: edits.cuts['CA-Cut'], lib/remotion/cutWords.mjs). The label two or three words, the sentence two short lines, never more ----
const SAYS = {
  states: ['One mission', ['The Same Mission Can Be', 'Scheduled In Two States']],
  texas: ['Texas compliant', ['In Texas It Shows', 'Texas Compliant Content']],
  california: ['California compliant', ['In California It Shows', 'California Compliant Content']],
  tree: ['Every jurisdiction', ['Content Adapts By', 'State, County, And City']],
};
// the closing title, typed like the opening one; its id is `conclusion` (retyped under it, its narrator's line under 'conclusion:voice')
export const CLOSING_WORDS = ['Taskmaverick Adapts Content', 'To Laws, Rules & Regulations'];
// What the NARRATOR says, line by line (the layout `NARRATOR`, the look `remotion-narrator`): he reads the title as it is written, then one plain sentence a scene. HIS WORDS
// ARE THE SECTION'S OWN NARRATION (lib/sections/content-adaptation.mjs), with fillers only ("can be", "And"): "The Same Mission Can Be Scheduled In Two States (CA & TX)", "In
// Texas It Shows Texas Compliant Content", "In California It Shows California Compliant Content", "Content Is Automatically Adapted To Laws, Rules & Regulations By State,
// County, And City". THE NARRATION HAS NO CLOSING WORDS OF ITS OWN: its last sentence is said over the Units page, then shown again as the closing title. A narrator would say
// it twice in a row, so it is said ONCE, in two halves: "by state, county, and city" over the page, where those three columns are outlined as he names them, and "to laws,
// rules and regulations" as the closing title.
// A sentence stays as long as he talks and its action is played in the time his line takes (lib/remotion/cutCore.mjs `story`, `FIT`). THE BEATS OF A SCENE ARE PLACED BY HIS
// WORDS ("scheduled", "California", "Texas"; the commas of the last line): retype a line and they move. Change a line here, or retype it on the page ('<id>:voice'), then make
// the voice again (`npm run gen:voice -- --layout narrator --video content-adaptation-v2`)
export const NARRATION = {
  title: 'Mission Content Should Automatically Adapt To Local Jurisdictions',
  states: 'The same mission can be scheduled in two states, California and Texas',
  texas: 'In Texas, it shows Texas compliant content',
  california: 'And in California, it shows California compliant content',
  tree: 'Content can be automatically adapted, by state, county, and city',
  conclusion: 'Taskmaverick adapts content to laws, rules, and regulations.',
};

// ---- the two states (components/sections/AdaptationStage.jsx names them and draws them: their outlines, colors, schedules; the mission's guide in each) ----
export const STATES = ['ca', 'tx'];          // the tree's columns, from left to right, as they are on a map
const SAID_AS = {ca: 'california', tx: 'texas'}; // the word of the narrator's line a state lands at
const FIRST = 'tx', SECOND = 'ca';           // the order their missions are opened in: Texas, then California, as the narration has it
export const RULES = 3;                      // the rules of the mission's guide, in each state
// The Units page's columns the film outlines, in this order, which is also their order on the film's page from left to right (AdaptationStage.jsx `UnitsBoard`'s `order`)
export const UNIT_ORDER = ['state', 'county', 'city'];

// ---- the speeds of its own (the others: sectionCore) ----
const RULE = 0.3;      // a rule of the guide fading in
const OPEN_MIN = 3.5;  // a state's mission opened and its guide written, at the films' own speeds: the press, the phone, the mission opening out, the outline, three rules
const DIM = 0.45;      // how much the other state's column is dimmed while the first phone is the scene
const LEAD = 0.3;      // a state starts to take its color, and a column's outline to pop, this long before the narrator names it

// ---- where things stand (stage px; lib/remotion/sectionCore.mjs) ----
// THE ART AND ITS WORDS ARE CENTERED IN THE PICTURE TOGETHER: the art's room is two phones wide (`PHONES_GAP` between them), the words at its right (`WORDS_W`: about what
// two lines of the narrator's take), in the middle of the picture's height.
const WORDS_W = 500, WORDS_GAP = 80, PHONES_GAP = 40;
const ART_W = 2 * BIG_PHONE.w + PHONES_GAP, ART_X = Math.round((CUT_W - (ART_W + WORDS_GAP + WORDS_W)) / 2);
// the phones: the product's own, at the films' one size (as tall as the picture allows); California's at the left, Texas's at the right, as on a map
export const PHONE = {...BIG_PHONE, x: {ca: ART_X, tx: ART_X + BIG_PHONE.w + PHONES_GAP}};
export const WORDS_AT = {x: Math.round(ART_X + ART_W + WORDS_GAP), mid: CUT_H / 2};
// a state on a phone, over its island (where the other films have a person's face): the island's middle, down from the phone's top, in the phone's own px
export const ISLAND = DEVICE.bezel + 12 + 17.5;
// THE TREE: the library's card (`sk` times the board's) on top, in the middle of the art's room, its name over it; a purple line down to `bus`, along, and down into each
// state; the two states (each in a room `H` px tall, its middle where its phone's will be: `col`); under each its mission (`ck`), under that its schedule. The whole is
// centered in the picture's height. `lift`: how far the column that stays goes up once the first phone has come, so that it stands in the middle of the picture's height.
export const MAP = (() => {
  const sk = 1.05, ck = 0.95, H = 290, sw = CARD.w * sk, sh = CARD.h * sk, cw = CARD.w * ck, ch = CARD.h * ck;
  const col = {ca: PHONE.x.ca + PHONE.w / 2, tx: PHONE.x.tx + PHONE.w / 2}, mid = (col.ca + col.tx) / 2;
  const gap = {name: 34, bus: 47, state: 50, card: 26, sched: 32, pill: 18}; // the name's room over the library's card; the card to the bus; the bus to the states; a state to its mission; a mission to its schedule's middle; half a schedule's height
  const top = Math.round((CUT_H - (gap.name + sh + gap.bus + gap.state + H + gap.card + ch + gap.sched + gap.pill)) / 2);
  const sourceY = top + gap.name, bus = sourceY + sh + gap.bus, stateY = bus + gap.state, cardY = stateY + H + gap.card, schedY = cardY + ch + gap.sched;
  return {sk, ck, H, sw, sh, cw, ch, col, mid, top, name: {x: mid - sw / 2, y: top + 12}, source: {x: mid - sw / 2, y: sourceY}, bus, from: sourceY + sh + 10, to: stateY - 12, stateY, cardY, schedY,
    lift: Math.round((stateY + schedY + gap.pill) / 2 - CUT_H / 2)};
})();

// ---- what the cursor presses and what is outlined: each layer says its name (`data-rc-layer`, SectionParts.jsx `Layer`); a card is named by its id ----
const P = {
  source: tg('map', 'source'), copy: id => tg('map', `copy-${id}`), sched: id => tg('map', `sched-${id}`),
  guide: id => tg(`phone-${id}`, 'instructions'), // (a state's phone is a layer of its own: phone-ca, phone-tx)
  col: key => tg('web', `col-${key}`),
};

// ---- where the narrator is in his line, as a share of the time the line takes (0 to 1; the same count as his words turning white: cutCore `saidOf`: a comma is `SAID.comma`
// letters more, the end of a sentence `SAID.stop`) ----
const pauseOf = w => (/[.!?]["”’)]?$/.test(w) ? SAID.stop : /[,;:]$/.test(w) ? SAID.comma : 0);
const wordsOf = text => String(text ?? '').split(/\s+/).filter(Boolean);
const lengthOf = ws => Math.max(1, ws.reduce((n, w) => n + w.length + pauseOf(w), 0) - pauseOf(ws.at(-1) ?? ''));
// when he gets to the first word that starts with `word`; none (no narrator, or the word is not in his line): `or`
function saidShare(text, word, or) {
  const ws = wordsOf(text), i = ws.findIndex(w => w.toLowerCase().startsWith(word));
  return i < 0 ? or : ws.slice(0, i).reduce((n, w) => n + w.length + pauseOf(w), 0) / lengthOf(ws);
}
// when he gets to each of the LAST `n` parts of his line (a part ends at a comma or a full stop): "..., by state, county, and city" -> State, County, City. A line with
// exactly `n` parts: each at its own start (the first a little in); fewer, or no narrator: one after the other, evenly
function turnsOf(text, n) {
  const ws = wordsOf(text), total = lengthOf(ws), starts = [0];
  let at = 0;
  ws.forEach((w, i) => { at += w.length + pauseOf(w); if (pauseOf(w) && i < ws.length - 1) starts.push(at / total); });
  if (starts.length > n) return starts.slice(-n);
  if (starts.length === n) return starts.map((s, i) => (i ? s : 0.08));
  return Array.from({length: n}, (_, i) => 0.15 + (i * 0.6) / Math.max(1, n - 1));
}

// ---- the cut, made from its words ----
// words: {key: text}: a sentence's id, '<id>:kicker' or 'title' -> its lines ('\n'). -> the cut: its beats (`B`), its words (`captions`, `title`), its length (`seconds`, `frames`) and what
// follows the time: `stateAt` (every piece of the picture, where it is and what it shows), `marksAt`, `cursorAt`, `artAt`.
// `layout`: none, or `NARRATOR` (lib/remotion/cutCore.mjs): the same film with the narrator's voice
function build(words, {layout = null} = {}) {
  const st = story(words, {title: TITLE_WORDS, slide: true, ...voiceOf(ADAPTATION_CUT_ID, layout, NARRATION)}), {B, captions, mark} = st;
  const {hand, click, leave, finish: handDone} = cursorPlan();
  const {say, next, last, shown, read} = tellers(st, SAYS);
  // the title is there from the first frame, its words underlined in yellow as the narrator reads it (Automated Coaching's title)
  st.title.still = true;
  B.mark = 0.9;
  // words at the art's right (cutCore `BESIDE`): their left edge at `WORDS_AT.x`, in the middle of the picture's height; they follow nothing
  const beside = () => ({beside: {x: WORDS_AT.x, y: Math.round(WORDS_AT.mid), moveAt: null, follow: null}});
  // THE TIME A SENTENCE'S ACTION HAS: what its narrator's line leaves it once his first words are said (cutCore `fitOf`'s room), so that the action, planned in that many
  // seconds, is played at its own speed and lands on his last word; never less than `min` (what the action takes at the films' own speeds; with no narrator: `min`)
  const roomOf = (c, min) => (c.voice ? Math.max(min, c.voiceEnd - c.written - FIT.early) : min);

  // 1 · THE TREE comes as the title goes: the library's mission on top, the two states under it, white. "The same mission": the library's card, outlined. Then each beat
  // where he gets to its word: "scheduled": the line is drawn down to the first state he names; that state's name: it takes its color, the mission lands under it, its
  // schedule pops; the other state's name: the same. The two schedules, outlined as they come
  B.map = B.titleOut + 0.15;
  const states = say('states', B.map + TR * 0.55, beside());
  const sOwn = roomOf(states, 3.2), s0 = Math.max(states.written, B.map + TR), line = states.voice ?? null;
  const shares = Object.fromEntries(STATES.map((id, i) => [id, saidShare(line, SAID_AS[id], 0.5 + 0.22 * i)]));
  const order = [...STATES].sort((a, b) => shares[a] - shares[b]); // (the one he names first lands first)
  shares[order[0]] = clamp(shares[order[0]], 0.3, 0.75);
  shares[order[1]] = clamp(shares[order[1]], shares[order[0]] + 0.12, 0.95);
  B.lines = s0 + clamp(saidShare(line, 'scheduled', 0.22), 0.05, shares[order[0]] - 0.15) * sOwn;
  B.land = Object.fromEntries(STATES.map(id => [id, s0 + Math.max(0.2, shares[id] * sOwn - LEAD)])); // (a state starts to take its color `LEAD` s before he names it: it is there as he does)
  B.draw = {[order[0]]: B.lines, [order[1]]: Math.max(B.land[order[0]] + 0.15, B.land[order[1]] - 0.9)}; // (each state's line is drawn before its mission lands)
  B.sched = Object.fromEntries(STATES.map(id => [id, B.land[id] + 0.3]));
  shown(states, B.sched[order[1]] + POPS);
  mark(states.written + 0.1, B.lines + 0.15, [P.source], 7);
  // (the schedules stay outlined while the words go: the last one comes as he ends his line)
  STATES.forEach(id => mark(B.sched[id] + POPS, states.until + 0.45, [P.sched(id)], 6));

  // 2, 3 · A STATE'S MISSION, OPENED IN ITS PHONE: the cursor presses the mission under the state; the phone comes over that state's column (`XF`), the mission its card in
  // the middle of the screen, which opens out (`M`): Mission Details. Its guide is outlined, empty, and written in it rule by rule, the last one so that it is written as
  // his line ends (`B.guide`: the guide is whole)
  B.open = {}; B.expand = {}; B.write = {}; B.guide = {};
  const opened = (id, c) => {
    const end = c.written + roomOf(c, OPEN_MIN);
    B.open[id] = click(c.written, P.copy(id));
    leave();
    B.expand[id] = B.open[id] + 0.2;
    const first = B.expand[id] + M + 0.25, gap = clamp((end - 0.75 - first) / (RULES - 1), RULE + 0.05, 0.9);
    B.write[id] = Array.from({length: RULES}, (_, i) => first + i * gap);
    B.guide[id] = B.write[id].at(-1) + RULE;
    shown(c, B.guide[id]);
    mark(B.expand[id] + M, c.until, [P.guide(id)], 6);
  };
  // 2 · Texas: the top of the tree goes as its phone comes; California's column goes up to the middle of the picture's height and waits, dimmed
  const texas = say('texas', next(states), beside());
  opened(FIRST, texas);
  // 3 · California: its column is bright again as the words change (in the mobile film the map comes back then); its phone comes at the left of Texas's, which stays
  const california = say('california', next(texas), beside());
  B.back = california.at;
  opened(SECOND, california);

  // 4 · THE UNITS PAGE comes in over everything, edge to edge (the band's color with it; the words are in the band from here). Its State, County and City columns are
  // outlined whole, one after the other from left to right, each as he gets to it in his line (its last three parts); the three stay
  const tree = say('tree', next(california));
  B.web = tree.at;
  const w0 = Math.max(tree.written, B.web + XF + 0.1), wOwn = roomOf(tree, 2.6);
  B.cols = [];
  turnsOf(tree.voice ?? null, UNIT_ORDER.length).forEach((f, i) => B.cols.push(Math.max(w0 + f * wOwn - LEAD, i ? B.cols[i - 1] + 0.35 : w0 + 0.1))); // (its outline pops as he names it: it starts `LEAD` s before)
  shown(tree, B.cols.at(-1));
  UNIT_ORDER.forEach((key, i) => mark(B.cols[i], tree.until, [P.col(key)], 5));

  // 5 · THE CLOSING TITLE: the picture goes with the words before it, and the title is typed in the middle as the opening one is (`closing`); the film ends on it (`stays`)
  B.artOut = st.until(tree);
  const conclusion = st.say('conclusion', '', CLOSING_WORDS, next(tree) + 0.25);
  conclusion.closing = true;
  conclusion.stays = true;
  read(conclusion);
  B.end = last(conclusion);
  B.total = B.end - 0.15; // (the film's last frame is before these words would have gone)

  const told = st.finish();
  told.artAt = t => ({op: prog(t, B.map, TR) * (1 - prog(t, B.artOut, TR)), x: 0, y: 0});
  // the band's color: none under the tree and the phones (their words are at their right, the phones reach down where the band is); it comes with the Units page and goes
  // with it, before the closing title
  told.shadeAt = t => prog(t, B.web, XF) * (1 - prog(t, B.artOut, TR));
  const cursorAt = handDone();

  // ---- what the picture shows at `t` ----
  const since = (t, at) => Math.max(0, told.since(t, at));                  // (a timer: real seconds, whatever the speed its scene is played at)
  const drawn = (t, from, to) => prog(t, from, Math.max(0.3, to - from));   // (a line, drawn like a trim path, there as its mission lands)
  function stateAt(t) {
    const web = prog(t, B.web, XF), front = 1 - web;                        // (the Units page comes over everything; what is under it goes as it comes)
    const one = prog(t, B.open[FIRST], XF), two = prog(t, B.open[SECOND], XF), back = prog(t, B.back, XF), lift = prog(t, B.open[FIRST], M);
    // the tree's top (the library's card, its name, the lines) goes as the first phone comes; a state's column goes as its own phone comes over it; the column that stays is
    // dimmed while the first phone is the scene, bright again as the words change
    const top = 1 - one, seen = {[FIRST]: 1 - one, [SECOND]: (1 - DIM * (one - back)) * (1 - two)};
    const dy = id => (id === SECOND ? MAP.lift * lift : 0);
    const map = {
      op: front,
      // (the mobile film: a phone takes the stage by itself, so the whole map goes as the first one comes, is back as the words change, for the second press, and goes again)
      m: front * (1 - one + back - two),
      name: {x: MAP.name.x, y: MAP.name.y, op: top},
      source: {id: 'source', x: MAP.source.x, y: MAP.source.y, k: MAP.sk, op: top, pill: '00:00:00'}, // (in the library: not posted, its Timer has not started)
      lines: STATES.map(id => ({id, from: [MAP.mid, MAP.from], bus: MAP.bus, to: [MAP.col[id], MAP.to], p: drawn(t, B.draw[id], B.land[id]), op: top})),
      states: STATES.map(id => ({
        id, x: MAP.col[id], y: MAP.stateY - dy(id), h: MAP.H, op: seen[id], tint: prog(t, B.land[id] + 0.1, 0.45),
        // its mission, posted there: Open, its Timer running from 00:00:00 as it lands (a second a second); its schedule under it
        card: t >= B.land[id] ? {id: `copy-${id}`, x: MAP.col[id] - MAP.cw / 2, y: MAP.cardY - dy(id), k: MAP.ck, pop: popped(t, B.land[id]), op: seen[id], pill: clock(since(t, B.land[id]))} : null,
        sched: {x: MAP.col[id], y: MAP.schedY - dy(id), pop: popped(t, B.sched[id]), op: seen[id]},
      })),
    };
    // a state's phone, over its column: how much it is seen (`m`: in the mobile film, where the first one goes as the map comes back), how far its mission has opened out,
    // how many rules of its guide are written (2.4: two, and the third 40% in), its Timer (the mission's own, going on from its card's)
    const phone = (id, op, m) => ({id, x: PHONE.x[id], y: PHONE.y, k: PHONE.k, op: op * front, m: m * front, expand: prog(t, B.expand[id], M),
      write: B.write[id].reduce((n, at) => n + clamp((t - at) / RULE), 0), timer: clock(since(t, B.land[id]))});
    const phones = [phone(FIRST, one, one - back), phone(SECOND, two, two)];
    return {map, phones, web: {op: web}};
  }

  return {
    words, layout, fps: CUT_FPS, B, captions, scenes: [], marks: st.marks, hand, title: st.title, ui: st.ui, seconds: told.realAt(B.total), frames: Math.ceil(told.realAt(B.total) * CUT_FPS),
    ...told, cursorAt, stateAt,
  };
}

// The cut made from these words (the same object for the same words: a few are kept)
export const makeAdaptationCut = cutMaker(build);
