'use client';
// REPORTING & AI'S DASHBOARD IN THE MOBILE FILM: THE DESKTOP FIRST, THEN A SMALLER REPORT MADE FOR THE VERTICAL PICTURE (the user, 2026-11-23: "all dashboard have a smaller version
// where we use vertical space more ... clean and clear", "don't scroll down in mobile in dashboard since we have the vertical space", "first show a desktop with the dashboard view then
// morph it into something smaller that has what we need". Written, NOT looked at). It follows the Overview's card (components/remotion/CompactBoard.jsx) in everything the user said
// of that one: the real dashboard's own tree (a blue #1271b7 square with a white arrow at a group, gray L lines into what is under it, pale blue group rows, dark names), NO number
// in front of a name, the page's own font and weight (Poppins medium: components/ImprovedQualityDemo.css .iq-ur), every name on one line, nothing crammed, no cut header.
//   - THE CARD (`.mrep-card`): 860 px wide at the mobile stage's left and top (lib/remotion/mobileCore.mjs `MOBILE.frame`), rows of 72 px, as many as the stage's height has room for
//     (`rows`: 13, the card is then exactly the stage's 1100 px), NEVER SCROLLED: the page's list goes to each row that is opened, here the levels only fold open one under the other
//     and what is pushed under the card's bottom edge is not seen. Beside the names ONLY the columns the film is about, the execution summary: Posted, Closed, Closed % (of the page's
//     ten); of a mission's statements: the statement, the response (the data entered) and the evidence (of the page's five).
//   - THE SAME DATA as the page (components/sections/ReportingStage.jsx `REPORTING_PARTS`: its units, teams, people, missions, statements, photo and clip; the columns' names and the
//     percentage with its bar are the Data Board's own, components/DataReport.jsx): a name or a number changed there is changed here.
//   - WHAT THE FILM OUTLINES AND PRESSES IS IN THE CARD, under the page's own names (lib/remotion/reportingCut.mjs: the blocks `units-block`, `teams-block`, `people-block`,
//     `missions-block`, `statements-block`, the response `entry`, the window `.sec-scroll`; the cursor's `unit-0`, `team-0`, `person-0` with their row `.iq-dr-row` and its square
//     `.iq-ur-toggle`, `mission-0`'s name, `evidence-photo`, `evidence-video`, `lightbox-close`), and the card is BEFORE the desktop in the page, so it is the one a selector finds.
//   - THE VIEWER of the photo and of the video comes in OVER the card, where it stands, as it does over the page (a dark veil over the card, the picture big in its middle, its close
//     button at its corner): `viewer` {kind, op, playing, time}, the plan's.
//   - THE DESKTOP (`.mcb-desk`, CompactBoard.css): the page itself (`children`), whole, on a monitor, for the first `INTRO.hold` s after the board comes in; then it grows and goes as
//     the card comes (`INTRO.morph` s). BY THE FILM'S CLOCK (`age`: the seconds since the board came in, `cut.since(t, B.board)`): the same picture however it is reached; the page is
//     not even drawn once the card is there.
// Nothing here animates by itself: every style is a function of what it is given. Classes of its own: .mrep-* (ReportingCard.css); the card's shell and the monitor are the Overview
// card's (.mcb, .mcb-card, .mcb-top, .mcb-desk, .mcb-screen, .mcb-page, .mcb-stand: CompactBoard.css, not edited).
import {Img} from 'remotion';
import {REPORTING_PARTS} from '../sections/ReportingStage';
import {HEAD, Pct} from '../DataReport';
import {MOBILE} from '@/lib/remotion/mobileCore.mjs';
import {OUT, clamp, mix} from '@/lib/remotion/cutCore.mjs';
import './CompactBoard.css';
import './ReportingCard.css';

const {UNITS, TEAMS, PEOPLE, MISSIONS, STATEMENTS, PHOTO, POSTER, CLIP, pct} = REPORTING_PARTS;

// the card in the film's px: its left, top and width (the mobile stage's); the names' column, a number's column (Posted, Closed; Closed % has what is left: 220); a row's height (its
// line is 1 px more); how many rows are seen
export const REP_CARD = {x: MOBILE.frame.x, y: MOBILE.frame.y, w: MOBILE.frame.w, names: 350, num: 145, row: 72, rows: 13};
// the tree, in the names' column (px from the card's left): the middle of the blue square of a unit, a team, a person (`at`), where their names start (`text`); a mission: where its
// name starts, how far its L goes to the right; once it is opened: its square's middle, where its name is then, its shorter L. (Poppins medium 22 px: "Storage Room Check" is 234 px,
// so the longest mission's name ends at 336 of 350)
const TREE = {box: 26, at: [24, 48, 72], text: [45, 69, 93], mission: 102, reach: 22, opened: {at: 96, text: 118, reach: 11}};
const INTRO = {hold: 0.8, morph: 0.5}; // (the card is there 1.3 s after the board comes in: the film's first outline on it comes at 1.31 s. The Overview card's are 1.0 and 0.6)
const DESK = {y: 170, bezel: 14};      // the monitor: its top, its frame (the Overview card's)
const VIEWER = {x: 30, y: 274, w: 800}; // the viewer in the card (its picture is 768 x 520, the page's proportions): in the middle of the stage's 1100 px
const COLS = [['Posted', 2], ['Closed', 3], ['Closed %', 4]]; // (the page's own names for them: HEAD, components/DataReport.jsx)

// The rows of a level that opens come in one after the other (the page's `RowPop`, components/remotion/ReportingCut.jsx, here as a style: nothing is kept from one picture to the
// next). `p`: how far the level's rows have come (the plan's straight 0 to 1); `i` of `n`: the row -> its style (none once it is in)
function comeIn(p, i, n) {
  const gap = Math.min(0.12, 0.5 / Math.max(1, n - 1)), q = clamp((p - 0.04 - i * gap) / 0.42);
  return q < 1 ? {opacity: OUT(q), transform: `translateY(${((1 - OUT(q)) * 20).toFixed(2)}px)`} : undefined;
}

const Arrow = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>;
// the tree's lines in a row's name cell: the lines that go on down past this row (`pipes`), an L from the line of the group it is under into the row (`elbow`: from, to), the line
// going down from an open group's square (`stem`)
const Tree = ({pipes = [], elbow = null, stem = null}) => <>
  {pipes.map(x => <i key={x} className="mrep-pipe" aria-hidden="true" style={{left: x}}/>)}
  {elbow && <i className="mrep-l" aria-hidden="true" style={{left: elbow[0], width: elbow[1] - elbow[0]}}/>}
  {stem != null && <i className="mrep-stem" aria-hidden="true" style={{left: stem}}/>}
</>;
const Fold = ({open, children}) => <div className="mrep-fold" style={{gridTemplateRows: `${open}fr`, opacity: open, visibility: open > 0 ? 'visible' : 'hidden'}}><div>{children}</div></div>; // (what is closed is folded to nothing: how far it is open, 0 to 1)
// the three columns of a row: what was posted, what was closed, the share closed with its bar (the Data Board's own `Pct`)
const Numbers = ({posted, closed}) => <>
  <span className="mrep-num" style={{width: REP_CARD.num}}>{posted}</span>
  <span className="mrep-num" style={{width: REP_CARD.num}}>{closed}</span>
  <span className="mrep-pct"><Pct pct={pct(closed, posted)}/></span>
</>;
// a group's row (a unit, a team, a person): its blue square (what the cursor presses: `.iq-ur-toggle` in the group's `.iq-dr-row`), its name, how many it holds, its numbers.
// `row`: [name, how many, posted, closed] (the page's); `open`: how far it is open (its square is open from the click on, as on the page)
function group({depth, row: [label, count, posted, closed], open = 0, pipes = [], elbow = null, style}) {
  const is = open > 0, at = TREE.at[depth];
  return <div className="iq-dr-row mrep-row is-grp" style={style}>
    <span className="mrep-name" style={{width: REP_CARD.names, paddingLeft: TREE.text[depth]}}><Tree pipes={pipes} elbow={elbow} stem={is ? at : null}/><span className={`iq-ur-toggle mrep-toggle${is ? '' : ' is-shut'}`} style={{left: at - TREE.box / 2}}><Arrow/></span><b>{label}</b><small>{count}</small></span>
    <Numbers posted={posted} closed={closed}/>
  </div>;
}
// a piece of evidence in a statement's row: its small picture (Remotion's Img: a render waits for it) and its sign, a picture's or a video's
const Thumb = ({target, src, video = false}) => <span className="mrep-thumb" data-iq-target={target}>
  <Img src={src} alt=""/>
  <svg viewBox="0 0 24 24" aria-hidden="true">{video ? <path d="M8.5 6.2v11.6L18 12z" fill="currentColor"/> : <path d="M4 6h16v12H4zM4 15l4.5-4.5 4 4 2.5-2.5 5 5M15.5 9.5h.01" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>}</svg>
</span>;

// `open`: [the unit, the team, the person, the mission]: how far each level is open, 0 to 1; `rows`: how far each level's rows have come in (the plan's `stateAt`); `viewer`: the
// plan's ({kind: 'photo' | 'video', op, playing, time}), or none; `Video`: what plays the clip by the film's clock (CutVideo); `age`: the seconds since the board came in;
// `children`: the page itself, for the desktop
export function ReportingCard({open = [], rows = [], viewer = null, Video = null, age = Infinity, title = 'Execution Summary', children}) {
  const C = REP_CARD, A = TREE.at, [p1, p2, p3, p4] = [0, 1, 2, 3].map(i => clamp(open[i] ?? 0)), come = i => clamp(rows[i] ?? 0);
  const x = clamp((age - INTRO.hold) / INTRO.morph), q = x * x * (3 - 2 * x); // (0: the desktop; 1: the card)
  const screenW = C.w - 2 * DESK.bezel, k = screenW / 1600;                   // the page, 1600 px wide, on the monitor's screen
  // a mission of the person: its name is what the cursor presses (`> .iq-dr-row > span:first-child > b`); the first one opens to its statements: its square comes, its name makes
  // room for it (the page's opened mission), its row turns pale blue
  const mission = ([name, , posted, closed], n) => {
    const on = n === 0 ? p4 : 0, last = n === MISSIONS.length - 1, O = TREE.opened;
    return <div key={name} className="mrep-block" data-iq-target={`mission-${n}`}>
      <div className={`iq-dr-row mrep-row is-item${on > 0 ? ' is-on' : ''}`} style={comeIn(come(2), n, MISSIONS.length)}>
        <span className="mrep-name" style={{width: C.names, paddingLeft: mix(TREE.mission, O.text, on)}}>
          <Tree pipes={[A[0], A[1], ...(last ? [] : [A[2]])]} elbow={[A[2], A[2] + mix(TREE.reach, O.reach, on)]}/>
          {on > 0 && <span className="mrep-toggle" aria-hidden="true" style={{left: O.at - TREE.box / 2, opacity: on}}><Arrow/></span>}
          <b>{name}</b>
        </span>
        <Numbers posted={posted} closed={closed}/>
      </div>
      {n === 0 && <Fold open={p4}><div className="mrep-stwrap">
        <Tree pipes={[A[0], A[1], A[2]]}/>
        {/* its statements: the statement, the response (the data entered: what the film outlines is the walkway's, `entry`), the evidence (a photo and a video the cursor opens) */}
        <div className="mrep-st" data-iq-target="statements-block">
          <div className="mrep-st-head" style={comeIn(come(3), 0, STATEMENTS.length + 1)}><span>Statement</span><span>Response</span><span>Evidence</span></div>
          {STATEMENTS.map((s, i) => <div className="mrep-st-row" key={s.key} style={comeIn(come(3), i + 1, STATEMENTS.length + 1)}>
            <span className="mrep-st-text" data-iq-target={`stmt-${s.key}`}>{s.q}</span>
            <span className="mrep-st-mid"><b data-iq-target={s.evidence ? 'entry' : undefined}>{s.response}</b></span>
            <span className="mrep-st-ev">{s.evidence && <><Thumb target="evidence-photo" src={PHOTO}/><Thumb target="evidence-video" src={POSTER} video/></>}</span>
          </div>)}
        </div>
      </div></Fold>}
    </div>;
  };
  return <div className="mcb mrep">
    {/* (the card is in the page from the start, not laid out while only the desktop is seen: its logo is loaded by then, and nothing is outlined on a card that is not there) */}
    <div className="mcb-card mrep-card" data-cut-part="Board" style={{display: q > 0 ? 'block' : 'none', left: C.x, top: C.y, width: C.w, opacity: q, transform: `scale(${(0.9 + 0.1 * q).toFixed(4)})`}}>
      <header className="mcb-top"><Img src="/mission-logo.png" alt=""/><b>{title}</b></header>
      <div className="mrep-head">
        <span style={{width: C.names}}><b>{HEAD[0]}</b><i aria-hidden="true">⋮</i></span>
        {COLS.map(([label, n], i) => <span key={label} style={i < 2 ? {width: C.num} : {flex: 1}}><b>{HEAD[n] ?? label}</b><i aria-hidden="true">⋮</i></span>)}
      </div>
      {/* the list: its window (`.sec-scroll`: what the film's outlines are cut to) shows `rows` rows and is never scrolled */}
      <div className="sec-scroll mrep-rows" style={{maxHeight: C.rows * (C.row + 1)}}>
        <div className="mrep-block" data-iq-target="units-block">
          <div className="mrep-block" data-iq-target="unit-0">
            {group({depth: 0, row: UNITS[0], open: p1})}
            <Fold open={p1}><div className="mrep-block" data-iq-target="teams-block">{TEAMS.map((team, i) => <div key={team[0]} className="mrep-block" data-iq-target={`team-${i}`}>
              {group({depth: 1, row: team, open: i === 0 ? p2 : 0, pipes: i === TEAMS.length - 1 ? [] : [A[0]], elbow: [A[0], A[1] - TREE.box / 2], style: comeIn(come(0), i, TEAMS.length)})}
              {i === 0 && <Fold open={p2}><div className="mrep-block" data-iq-target="people-block">{PEOPLE.map((person, j) => <div key={person[0]} className="mrep-block" data-iq-target={`person-${j}`}>
                {group({depth: 2, row: person, open: j === 0 ? p3 : 0, pipes: [A[0], ...(j === PEOPLE.length - 1 ? [] : [A[1]])], elbow: [A[1], A[2] - TREE.box / 2], style: comeIn(come(1), j, PEOPLE.length)})}
                {j === 0 && <Fold open={p3}><div className="mrep-block" data-iq-target="missions-block">{MISSIONS.map(mission)}</div></Fold>}
              </div>)}</div></Fold>}
            </div>)}</div></Fold>
          </div>
          {UNITS.slice(1).map(unit => <div key={unit[0]} className="mrep-block">{group({depth: 0, row: unit})}</div>)}
        </div>
      </div>
      {/* the viewer, over the card (it stays in the page, unseen, between the photo and the video: the cursor goes from its close button to the video, and a place that is no longer
          drawn cannot be measured) */}
      {viewer && <div className="mrep-light" data-cut-part="Viewer" style={{opacity: viewer.op}}>
        <div className="mrep-viewer" style={{left: VIEWER.x, top: VIEWER.y, width: VIEWER.w}}>
          {viewer.kind === 'photo' ? <Img className="mrep-media" src={PHOTO} alt=""/> : <div className="mrep-media">{Video ? <Video src={CLIP} poster={POSTER} time={viewer.time ?? 0} playing={!!viewer.playing}/> : null}</div>}
          <span className="mrep-x" data-iq-target="lightbox-close">×</span>
        </div>
      </div>}
    </div>
    {/* the desktop: the page itself, whole, on a monitor (after the card in the page: what the film looks for is found in the card); not drawn once the card is there */}
    {q < 1 && <div className="mcb-desk" data-cut-part="Desktop" style={{left: C.x, top: DESK.y, width: C.w, opacity: 1 - q, transform: `scale(${(1 + 0.45 * q).toFixed(4)})`}}>
      <div className="mcb-screen" style={{width: screenW, height: Math.round(744 * k), borderWidth: DESK.bezel}}><div className="mcb-page" style={{transform: `scale(${k.toFixed(5)})`}}>{children}</div></div>
      <i className="mcb-stand" aria-hidden="true"/>
    </div>}
  </div>;
}
