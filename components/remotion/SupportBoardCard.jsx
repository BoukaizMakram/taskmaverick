'use client';
// REQUESTING SUPPORT'S DASHBOARD IN THE MOBILE FILM: THE DESKTOP FIRST, THEN A SMALLER BOARD MADE FOR THE VERTICAL PICTURE (the user, 2026-11-23, of the vertical films: "all
// dashboard have a smaller version where we use vertical space more ... clean and clear", "don't scroll down in mobile in dashboard since we have the vertical space", "first show a
// desktop with the dashboard view then morph it into something smaller that has what we need"; written, NOT run, looked at or played).
// The film's dashboard is the web Overview's Team Board, Running (components/OverviewScene.jsx, Live Oversight's page: its rows are lib/liveOversightData.mjs `RUNNING`). That page
// is not `OverviewBoard` (components/sections/MonitoringStage.jsx), so it does not become the approved card by itself: THIS is its card, made as components/remotion/CompactBoard.jsx
// is, with its look (CompactBoard.css, .mcb-*: nothing of that file is changed):
//   - a white rounded card as wide as the mobile stage, the logo and the page's name on top, then the names and THREE columns, Open, Claimed, Duration (what "requests and
//     resolutions tracked live" is about: the timers), in rows of 72 px; the page's own font and weights (Poppins medium 22 px, the timers semibold), the product's own parts:
//     the blue squares, the gray L tree lines, the pale blue group rows, the brown totals, the timers as pills in the product's colors
//   - THE SAME ROWS as the page (`RUNNING`: a name changed there is changed here), in the page's own order (a unit, its teams, each team's missions), their timers at the same
//     second (`time`, the page's: an Open mission's Open timer and a Claimed mission's Claimed timer go on; the colors by the page's own rule). No number before a name. The
//     columns are 170 px so the names have 350: the longest of them (about 213 px of letters) is on ONE line, with nothing shortened
//   - NEVER SCROLLED: the first `rows` rows of the list, as many as the stage's height holds (the horizontal film goes down the list; here the page stays at its top too)
//   - the tree has what the approved card did not need (its people have one group each): a unit's line going on down past the rows of a team that is not its last, to its
//     next team (`.rc-rs-rail`, components/remotion/SupportCut.css; the desktop's .iq-ow-rail)
//   - THE DESKTOP FIRST (`.mcb-desk`): the page itself (`children`), whole, on a monitor, for `INTRO.hold` s; then it grows and goes as the card comes (`INTRO.morph` s). BY THE
//     FILM'S CLOCK: `age`, the real seconds since the page came (the film gives `cut.since(t, B.web)`), so a picture is the same however it is reached
// The card is BEFORE the desktop in the page. The film outlines and presses nothing on this board (lib/remotion/supportCut.mjs: no mark, no cursor stop in its layer `web`).
import {Img} from 'remotion';
import {formatTimer} from '@/lib/overviewModel.mjs';
import {RUNNING} from '@/lib/liveOversightData.mjs';
import {MOBILE} from '@/lib/remotion/mobileCore.mjs';
import './CompactBoard.css'; // .mcb-*: the approved card's look
import './SupportCut.css';   // .rc-rs-rail

const CARD = {x: MOBILE.frame.x, y: MOBILE.frame.y, w: MOBILE.frame.w, row: 72, rows: 13, col: 170}; // the card in the film's px; a row's height; how many rows are seen (84 + 68 + 13 x 73 = 1101 px: the stage's height); a timer column's width
const COLS = [['name', CARD.w - 3 * CARD.col], ['open', CARD.col], ['claimed', CARD.col], ['duration', CARD.col]];
const LABELS = {name: 'Name', open: 'Open', claimed: 'Claimed', duration: 'Duration'}; // (the Team Board's own column names: components/OverviewScene.jsx `LABELS.Running`, which exports nothing)
const TITLE = 'Team Board · Running'; // (the board and its view, as the approved card says them)
const TREE = {pad: 18, box: 26, reach: 16}; // the names' cell: its left padding, a group's blue square, how far an L goes to the right (CompactBoard.jsx `TREE`)
const AT = {unit: TREE.pad + TREE.box / 2, team: TREE.pad + TREE.box / 2 + TREE.reach + TREE.box / 2}; // the middle of a unit's square, of a team's: where their lines go down
const INTRO = {hold: 1.0, morph: 0.6}; // (CompactBoard.jsx `INTRO`)
const DESK = {y: 170, bezel: 14};      // the monitor: its top, its frame (CompactBoard.jsx `DESK`)
const FROZEN = ['Closed', 'Canceled'];
const tone = seconds => (seconds > 1800 ? 'red' : seconds > 600 ? 'orange' : 'green'); // (the Overview's own rule: components/OverviewScene.jsx `tone`)

// the board's rows in its own order (components/OverviewScene.jsx RunningBody): a unit, each of its teams, each team's missions. `rail`: the unit's line goes on down past this
// row, to the unit's next team
const ROWS = RUNNING.flatMap(unit => [
  {kind: 'unit', id: unit.unit, label: unit.unit, count: unit.teams.length, of: unit.teams.flatMap(team => team.rows)},
  ...unit.teams.flatMap((team, i) => { const rail = i < unit.teams.length - 1; return [
    {kind: 'team', id: `${unit.unit}/${team.team}`, label: team.team, count: team.rows.length, of: team.rows, rail},
    ...team.rows.map(row => ({kind: 'mission', id: `${unit.unit}/${team.team}/${row.name}`, row, rail})),
  ]; }),
]);

const Dash = () => <span className="mcb-dash">-</span>;
const Pill = ({seconds, kind}) => <span className={`mcb-pill is-${kind}`}>{formatTimer(seconds)}</span>;
const Square = () => <span className="mcb-chevron"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></span>;
const Rail = () => <i className="rc-rs-rail" aria-hidden="true" style={{left: AT.unit}}/>;
const L = ({from}) => <i className="mcb-l" aria-hidden="true" style={{left: from, width: TREE.reach}}/>;
const Stem = ({at}) => <i className="mcb-stem" aria-hidden="true" style={{left: at}}/>;
// a cell's content, by the row's kind (as the page's own rows have it: components/OverviewScene.jsx GroupRow, MissionRow). `time`: the page's seconds
function cellOf(r, key, time) {
  if (r.kind === 'unit' || r.kind === 'team') {
    const team = r.kind === 'team';
    if (key === 'name') return <>{team ? <L from={AT.unit}/> : null}{team && r.rail ? <Rail/> : null}<Stem at={team ? AT.team : AT.unit}/>
      <span className="mcb-name is-group" style={team ? {paddingLeft: AT.team - TREE.box / 2 - TREE.pad} : undefined}><Square/><span className="mcb-label">{r.label}</span><span className="mcb-count">{r.count}</span></span></>;
    // (a group's totals: how many of its missions are Open, are Claimed: the board's brown numbers; it has no Duration)
    return key === 'duration' ? <Dash/> : <span className="mcb-total">{r.of.filter(m => m.state === (key === 'open' ? 'Open' : 'Claimed')).length}</span>;
  }
  const m = r.row, frozen = FROZEN.includes(m.state), open = m.open + (m.state === 'Open' ? time : 0), claimed = m.claimed + (m.state === 'Claimed' ? time : 0);
  if (key === 'name') return <>{r.rail ? <Rail/> : null}<L from={AT.team}/><span className="mcb-name is-item" style={{paddingLeft: AT.team + TREE.reach + 8 - TREE.pad}}><span className="mcb-title">{m.name}</span></span></>;
  if (key === 'open') return <Pill seconds={open} kind={tone(open)}/>;
  if (key === 'claimed') return claimed > 0 || m.state === 'Claimed' ? <Pill seconds={claimed} kind={tone(claimed)}/> : <Dash/>;
  return <Pill seconds={open + claimed} kind={frozen ? 'gray' : 'outline'}/>; // (a mission still under way: its Duration is an outline; closed or canceled: gray)
}

// `age`: the real seconds since the page came into the film (the desktop for the first `INTRO.hold` of them, then the card for good); `time`: the page's own seconds (its timers);
// `children`: the page itself, 1600 x 744, for the desktop
export default function SupportBoardCard({age = Infinity, time = 0, children}) {
  const x = Math.min(1, Math.max(0, (age - INTRO.hold) / INTRO.morph)), q = x * x * (3 - 2 * x); // (0: the desktop; 1: the card)
  const screenW = CARD.w - 2 * DESK.bezel, k = screenW / 1600; // the page, 1600 px wide, on the monitor's screen
  const group = <colgroup>{COLS.map(([key, w]) => <col key={key} style={{width: w}}/>)}</colgroup>;
  return <div className="mcb">
    {q > 0 && <div className="mcb-card" data-cut-part="Board" data-cut-compact="" style={{left: CARD.x, top: CARD.y, width: CARD.w, display: 'block', opacity: q.toFixed(3), transform: `scale(${(0.9 + 0.1 * q).toFixed(4)})`}}>
      <header className="mcb-top"><Img src="/mission-logo.png" alt=""/><b>{TITLE}</b></header>
      <div className="mcb-scroll">
        <table className="mcb-table mcb-head">{group}
          <thead><tr>{COLS.map(([key]) => <th key={key} className={key === 'name' ? 'is-name' : undefined} data-iq-col={key}><div><span>{LABELS[key]}</span><i aria-hidden="true">⋮</i></div></th>)}</tr></thead>
        </table>
        <div className="mcb-rows" style={{maxHeight: CARD.rows * (CARD.row + 1)}}><table className="mcb-table">{group}
          <tbody>{ROWS.slice(0, CARD.rows).map(r => <tr key={r.id} className={`mcb-row is-${r.kind === 'unit' ? 'person' : r.kind === 'team' ? 'course' : 'item'}`} data-sec-row={r.id}>
            {COLS.map(([key]) => <td key={key} className={key === 'name' ? 'is-name' : undefined}><div className={`mcb-cell${key === 'name' ? '' : ' is-center'}`} style={{height: CARD.row}}>{cellOf(r, key, time)}</div></td>)}
          </tr>)}</tbody>
        </table></div>
      </div>
    </div>}
    {/* the desktop: the page itself, whole, on a monitor (after the card in the page); it grows and goes as the card comes */}
    {q < 1 && <div className="mcb-desk" data-cut-part="Desktop" style={{left: CARD.x, top: DESK.y, width: CARD.w, opacity: (1 - q).toFixed(3), transform: `scale(${(1 + 0.45 * q).toFixed(4)})`}}>
      <div className="mcb-screen" style={{width: screenW, height: Math.round(744 * k), borderWidth: DESK.bezel}}><div className="mcb-page" style={{transform: `scale(${k.toFixed(5)})`}}>{children}</div></div>
      <i className="mcb-stand" aria-hidden="true"/>
    </div>}
  </div>;
}
