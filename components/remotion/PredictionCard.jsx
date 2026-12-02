'use client';
// PREDICTION & AI'S REPORT IN THE MOBILE FILM: THE DESKTOP FIRST, THEN A SMALLER REPORT MADE FOR THE VERTICAL PICTURE (the user, 2026-11-23, of every dashboard in a vertical
// film: "all dashboard have a smaller version where we use vertical space more ... clean and clear", "don't scroll down in mobile in dashboard since we have the vertical space",
// "first show a desktop with the dashboard view then morph it into something smaller that has what we need". Written, NOT looked at). It is Reporting & AI's card
// (components/remotion/ReportingCard.jsx: the same Data Board) for this section's page, and follows the Overview's card (components/remotion/CompactBoard.jsx) in everything the
// user said of that one: the real dashboard's own tree (a blue #1271b7 square with a white arrow at a group, gray L lines into what is under it, pale blue group rows, dark
// names), NO number in front of a name, the page's own font and weight (Poppins medium: components/ImprovedQualityDemo.css .iq-ur), every name on one line, no cut header.
//   - THE CARD (`.rc-pa-card`): 860 px wide at the mobile stage's left and top (lib/remotion/mobileCore.mjs `MOBILE.frame`), rows of 72 px, as many as the stage's height has room
//     for (`rows`: 13, the card is then exactly the stage's 1100 px: 84 + 67 + 13 x 73), NEVER SCROLLED: what is pushed under the card's bottom edge is not seen. The 13 rows are
//     what the page shows in its own window: West Location, Operations, Emily Carter and her ten missions; once the first mission is open, its answers (six rows' height) and the
//     three missions under them. Beside the names ONLY the page's execution summary: Posted, Closed, Closed % (of its ten columns); of a mission's answers: the statement, the
//     response and the ticket it raised (of the page's five).
//   - THE SAME DATA as the page (components/sections/PredictionStage.jsx `PREDICTION_PARTS`: its units, teams, people, missions and answers, its name, its answers' columns and
//     the ticket's title; the columns' names and the percentage with its bar are the Data Board's own, components/DataReport.jsx): a name or a number changed there is changed
//     here. (The names' column is 384 px: the page's longest mission, "Discrimination Survey", is about 243 px at 22 px and starts at x 102, so it ends about 30 px before the
//     column's line: AN ESTIMATE from the letters' usual widths, not measured on the font. The page's names are the section's own and are not shortened.)
//   - WHAT THE FILM OUTLINES AND PRESSES IS IN THE CARD, under the page's own names (lib/remotion/predictionCut.mjs: the names of `unit-0`, `team-0`, `person-0`, each the `b` of
//     the first cell of the block's own `.iq-dr-row`; the cursor's `mission-0`, the same way; the answers `statements`; the answers that raised a ticket `flag-<key>`; the
//     window `.sec-scroll`), and the card is BEFORE the desktop in the page, so it is the one a selector finds.
//   - THE DESKTOP (`.mcb-desk`, CompactBoard.css): the page itself (`children`), whole, on a monitor, for the first `INTRO.hold` s after the page comes in; then it grows and
//     goes as the card comes (`INTRO.morph` s). BY THE FILM'S CLOCK (`age`: the seconds since the page came in, `cut.since(t, B.board)`): the same picture however it is
//     reached; the page is not even drawn once the card is there, and the card is not laid out while only the desktop is seen (nothing is outlined then).
// Nothing here animates by itself: every style is a function of what it is given. Classes of its own: .rc-pa-* (PredictionCard.css); the card's shell and the monitor are the
// Overview card's (.mcb, .mcb-card, .mcb-top, .mcb-desk, .mcb-screen, .mcb-page, .mcb-stand: CompactBoard.css, not edited).
import {Img} from 'remotion';
import {PREDICTION_PARTS} from '../sections/PredictionStage';
import {HEAD, Pct} from '../DataReport';
import {MOBILE} from '@/lib/remotion/mobileCore.mjs';
import {OUT, clamp, mix} from '@/lib/remotion/cutCore.mjs';
import './CompactBoard.css';
import './PredictionCard.css';

const {TITLE, UNITS, TEAMS, PEOPLE, MISSIONS, STATEMENTS, ST_HEAD, TICKET, pct} = PREDICTION_PARTS;

// the card in the film's px: its left, top and width (the mobile stage's); the names' column, a number's column (Posted, Closed; Closed % has what is left: 212); a row's height
// (its line is 1 px more); how many rows are seen. (Reporting & AI's card gives the names 350 and a number 145: here the names have 34 px more, for the page's longest mission)
export const PA_CARD = {x: MOBILE.frame.x, y: MOBILE.frame.y, w: MOBILE.frame.w, names: 384, num: 132, row: 72, rows: 13};
// the tree, in the names' column (px from the card's left): the middle of the blue square of a location, a team, a person (`at`), where their names start (`text`); a mission:
// where its name starts, how far its L goes to the right; once it is opened: its square's middle, where its name is then, its shorter L (Reporting & AI's card's own numbers)
const TREE = {box: 26, at: [24, 48, 72], text: [45, 69, 93], mission: 102, reach: 22, opened: {at: 96, text: 118, reach: 11}};
const INTRO = {hold: 0.8, morph: 0.5}; // (the card is there 1.3 s after the page comes in: the narrator's film's first outline on it comes at 1.31 s. The Overview card's are 1.0 and 0.6)
const DESK = {y: 170, bezel: 14};      // the monitor: its top, its frame (the Overview card's)
const COLS = [2, 3, 4];                // of the page's columns (`HEAD`, components/DataReport.jsx): Posted, Closed, Closed %
const ST_COLS = [0, 1, 4];             // of the columns of a mission's answers (`ST_HEAD`): Statement, Response, Ticket Title

// The answers of the mission that opens come in one after the other (the page's `RowPop`, components/remotion/PredictionCut.jsx, here as a style: nothing is kept from one
// picture to the next). `p`: how far they have come (the plan's straight 0 to 1); `i` of `n`: the row -> its style (none once it is in)
function comeIn(p, i, n) {
  const gap = Math.min(0.12, 0.5 / Math.max(1, n - 1)), q = clamp((p - 0.04 - i * gap) / 0.42);
  return q < 1 ? {opacity: OUT(q), transform: `translateY(${((1 - OUT(q)) * 20).toFixed(2)}px)`} : undefined;
}

const Arrow = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>;
// the tree's lines in a row's name cell: the lines that go on down past this row (`pipes`), an L from the line of the group it is under into the row (`elbow`: from, to), the line
// going down from an open group's square (`stem`)
const Tree = ({pipes = [], elbow = null, stem = null}) => <>
  {pipes.map(x => <i key={x} className="rc-pa-pipe" aria-hidden="true" style={{left: x}}/>)}
  {elbow && <i className="rc-pa-l" aria-hidden="true" style={{left: elbow[0], width: elbow[1] - elbow[0]}}/>}
  {stem != null && <i className="rc-pa-stem" aria-hidden="true" style={{left: stem}}/>}
</>;
// the three columns of a row: what was posted, what was closed, the share closed with its bar (the Data Board's own `Pct`)
const Numbers = ({posted, closed}) => <>
  <span className="rc-pa-num" style={{width: PA_CARD.num}}>{posted}</span>
  <span className="rc-pa-num" style={{width: PA_CARD.num}}>{closed}</span>
  <span className="rc-pa-pct"><Pct pct={pct(closed, posted)}/></span>
</>;
// a group's row (a location, a team, a person): its blue square, its name (the row's first cell's `b`: what the film outlines), how many it holds, its numbers.
// `row`: [name, how many, posted, closed] (the page's); `open`: it is open (the first of each level is, as on the page)
function group({depth, row: [label, count, posted, closed], open = false, pipes = [], elbow = null}) {
  const at = TREE.at[depth];
  return <div className="iq-dr-row rc-pa-row is-grp">
    <span className="rc-pa-name" style={{width: PA_CARD.names, paddingLeft: TREE.text[depth]}}><Tree pipes={pipes} elbow={elbow} stem={open ? at : null}/><span className={`rc-pa-toggle${open ? '' : ' is-shut'}`} aria-hidden="true" style={{left: at - TREE.box / 2}}><Arrow/></span><b>{label}</b><small>{count}</small></span>
    <Numbers posted={posted} closed={closed}/>
  </div>;
}

// `open`: how far the first mission is open to its answers, 0 to 1; `rows`: how far its answers have come in (the plan's `stateAt`); `age`: the seconds since the page came in;
// `children`: the page itself, for the desktop
export function PredictionCard({open = 0, rows = 0, age = Infinity, children}) {
  const C = PA_CARD, A = TREE.at, p = clamp(open), come = clamp(rows), N = STATEMENTS.length + 1;
  const x = clamp((age - INTRO.hold) / INTRO.morph), q = x * x * (3 - 2 * x); // (0: the desktop; 1: the card)
  const screenW = C.w - 2 * DESK.bezel, k = screenW / 1600;                   // the page, 1600 px wide, on the monitor's screen
  // a mission of the person: its name is what the cursor presses (the row's first cell's `b`); the first one opens to its answers: its square comes, its name makes room for it
  // (the page's opened mission), its row turns pale blue
  const mission = ([name, , posted, closed], n) => {
    const on = n === 0 ? p : 0, last = n === MISSIONS.length - 1, O = TREE.opened;
    return <div key={name} className="rc-pa-block" data-iq-target={`mission-${n}`}>
      <div className={`iq-dr-row rc-pa-row is-item${on > 0 ? ' is-on' : ''}`}>
        <span className="rc-pa-name" style={{width: C.names, paddingLeft: mix(TREE.mission, O.text, on)}}>
          <Tree pipes={[A[0], A[1], ...(last ? [] : [A[2]])]} elbow={[A[2], A[2] + mix(TREE.reach, O.reach, on)]}/>
          {on > 0 && <span className="rc-pa-toggle" aria-hidden="true" style={{left: O.at - TREE.box / 2, opacity: on}}><Arrow/></span>}
          <b>{name}</b>
        </span>
        <Numbers posted={posted} closed={closed}/>
      </div>
      {n === 0 && <div className="rc-pa-fold" style={{gridTemplateRows: `${p}fr`, opacity: p, visibility: p > 0 ? 'visible' : 'hidden'}}><div><div className="rc-pa-stwrap">
        <Tree pipes={[A[0], A[1], A[2]]}/>
        {/* its answers: the statement, the response, the ticket it raised (an answer that raised one is red, with its ticket's title: what the film outlines, `flag-<key>`) */}
        <div className="rc-pa-st" data-iq-target="statements">
          <div className="rc-pa-st-head" style={comeIn(come, 0, N)}>{ST_COLS.map(i => <span key={i}>{ST_HEAD[i]}</span>)}</div>
          {STATEMENTS.map((s, i) => <div className="rc-pa-st-row" key={s.key} data-iq-target={s.flag ? `flag-${s.key}` : undefined} style={comeIn(come, i + 1, N)}>
            <span className="rc-pa-st-text">{s.q}</span>
            <span className="rc-pa-st-mid"><b className={s.flag ? 'is-flag' : undefined}>{s.response}</b></span>
            <span className="rc-pa-st-mid"><em className={s.flag ? 'is-flag' : undefined}>{s.flag ? TICKET : '-'}</em></span>
          </div>)}
        </div>
      </div></div></div>}
    </div>;
  };
  return <div className="mcb rc-pa-m">
    {/* (the card is in the page from the start, not laid out while only the desktop is seen: its logo is loaded by then, and nothing is outlined on a card that is not there) */}
    <div className="mcb-card rc-pa-card" data-cut-part="Board" data-cut-compact="" style={{display: q > 0 ? 'block' : 'none', left: C.x, top: C.y, width: C.w, opacity: q, transform: `scale(${(0.9 + 0.1 * q).toFixed(4)})`}}>
      <header className="mcb-top"><Img src="/mission-logo.png" alt=""/><b>{TITLE}</b></header>
      <div className="rc-pa-head">
        <span style={{width: C.names}}><b>{HEAD[0]}</b><i aria-hidden="true">⋮</i></span>
        {COLS.map((n, i) => <span key={n} style={i < 2 ? {width: C.num} : {flex: 1}}><b>{HEAD[n]}</b><i aria-hidden="true">⋮</i></span>)}
      </div>
      {/* the list: its window (`.sec-scroll`: what the film's outlines are cut to) shows `rows` rows and is never scrolled. The page's own tree, every level open as on the
          page: the first location down to its teams, the first team to its people, the first person to their missions */}
      <div className="sec-scroll rc-pa-rows" style={{maxHeight: C.rows * (C.row + 1)}}>
        <div className="rc-pa-block" data-iq-target="unit-0">
          {group({depth: 0, row: UNITS[0], open: true})}
          <div className="rc-pa-block" data-iq-target="teams">{TEAMS.map((team, i) => <div key={team[0]} className="rc-pa-block" data-iq-target={`team-${i}`}>
            {group({depth: 1, row: team, open: i === 0, pipes: i === TEAMS.length - 1 ? [] : [A[0]], elbow: [A[0], A[1] - TREE.box / 2]})}
            {i === 0 && <div className="rc-pa-block" data-iq-target="people">{PEOPLE.map((person, j) => <div key={person[0]} className="rc-pa-block" data-iq-target={`person-${j}`}>
              {group({depth: 2, row: person, open: j === 0, pipes: [A[0], ...(j === PEOPLE.length - 1 ? [] : [A[1]])], elbow: [A[1], A[2] - TREE.box / 2]})}
              {j === 0 && <div className="rc-pa-block" data-iq-target="missions">{MISSIONS.map(mission)}</div>}
            </div>)}</div>}
          </div>)}</div>
        </div>
        {UNITS.slice(1).map((unit, i) => <div key={unit[0]} className="rc-pa-block" data-iq-target={`unit-${i + 1}`}>{group({depth: 0, row: unit})}</div>)}
      </div>
    </div>
    {/* the desktop: the page itself, whole, on a monitor (after the card in the page: what the film looks for is found in the card); not drawn once the card is there */}
    {q < 1 && <div className="mcb-desk" data-cut-part="Desktop" style={{left: C.x, top: DESK.y, width: C.w, opacity: 1 - q, transform: `scale(${(1 + 0.45 * q).toFixed(4)})`}}>
      <div className="mcb-screen" style={{width: screenW, height: Math.round(744 * k), borderWidth: DESK.bezel}}><div className="mcb-page" style={{transform: `scale(${k.toFixed(5)})`}}>{children}</div></div>
      <i className="mcb-stand" aria-hidden="true"/>
    </div>}
  </div>;
}
