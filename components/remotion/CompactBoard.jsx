'use client';
// A DASHBOARD IN THE MOBILE FILM: THE DESKTOP FIRST, THEN A SMALLER BOARD MADE FOR THE VERTICAL PICTURE (the user, 2026-11-23, with two pictures of their own design, a white rounded
// card with the logo, a few columns and big rows: "I would love a different dashboard version in mobile (changing a name in horizontal version should change the vertical only the space
// usage is different) ... a smaller version where we use vertical space more like what I sent, like clean and clear ... maybe first show a desktop with the dashboard view then morph it
// into something smaller that has what we need"; and "don't scroll down in mobile in dashboard since we have the vertical space"; written, NOT run, looked at or played).
// The Overview's board (components/sections/MonitoringStage.jsx `OverviewBoard`) draws THIS instead of itself when it is in a mobile film (`CompactBoardContext`, given by the films'
// mobile frame: components/remotion/CutParts.jsx MobileFrame). THE SAME ROWS AND THE SAME COLUMNS' NAMES, given by the same film: a name changed there is changed here.
//   - THE CARD (`.mcb-card`): white, round corners, the logo and the board's name, then ONLY the columns the film is about (`keep`: the ones it outlines; three at least, four at most)
//     beside the names, in big rows; as many rows as the picture's height has room for (`ROWS`), so the list is never scrolled.
//   - THE DESKTOP (`.mcb-desk`): the board itself, whole, on a monitor; it is what is seen first (`INTRO.hold` s), then it grows and goes as the card comes (`INTRO.morph` s).
// What a film outlines or presses is found in the card: it has the board's own marks (`th[data-iq-col]`, `tr[data-sec-row]`, `.ow-table-scroll`, `.iq-ow-rows`, `tr.sec-lm-fold` with
// its `.sec-lm-cell` boxes, the rows' `data-iq-target`) and it is BEFORE the desktop in the page, so it is the one a selector finds. While only the desktop is seen the card is not
// laid out at all (nothing is outlined on a card that is not there). Its styles are its own (.mcb-*, CompactBoard.css): nothing of it leans on the board's stylesheet.
// The intro is by the film's clock: from the start of the sentence in which the film first outlines something on its board (`age`, from the mobile frame: CutParts.jsx `boardOf`).
import {createContext, useContext, useLayoutEffect, useRef} from 'react';
import {Img} from 'remotion';
import './CompactBoard.css';

export const CompactBoardContext = createContext(null); // {keep: [column keys the film is about]} in a mobile film; null anywhere else
export const useCompactBoard = () => useContext(CompactBoardContext);

// THE SECOND CARD (the user, 2026-11-23, with a picture of the first one and one of the real dashboard's tree: "it doesn't look like what I want, it looks crammed, closed say close..
// why? name is too long, and the orange there is not like real dashboardd, real dashboard has blue with L shapes"; written, NOT looked at). The first card had the names in 332 px,
// four columns of 132 px (a header of "Closed At" was cut to "Close..."), rows of 66 px, and orange arrows and group names taken from the user's timeline picture.
//   - THE NAMES TAKE LESS, THE COLUMNS MORE: the names' column is what is left of the card once each column has `col` px (180 for up to three, 145 for four: the names then have 280); a name too long for
//     it goes on a second line (never cut with dots), a header is never cut
//   - ROOMIER ROWS: `row` 72 px (their picture's), `rows` 13 seen
//   - THE TREE IS THE REAL DASHBOARD'S: a BLUE square with a white arrow at a group, a thin gray line down from it, and an L from that line into each row under it (`TREE`:
//     the board's own .ow-collapse-icon, .iq-ow-branch and .ow-tree, 1.75 times bigger as the rows are); a group's row is pale blue, its name dark, its totals the board's brown
// THE THIRD CARD (the user, the same day: "still needs work it's hard to see, there is things like the number in front of name should be removed ... the font used is not like
// desktop version, desktop version looks cleaner and bolder, do not change font"; written, NOT looked at):
//   - THE DESKTOP BOARD'S OWN FONT AND WEIGHTS (Poppins, medium; its timers semibold: app/globals.css .ow-workspace, .ow-timer), 22 px: the desktop's 13 px, 1.7 times. NEVER
//     ANOTHER FONT IN A CARD (it was Inter, regular, 19 px)
//   - no number in front of a name
//   - THREE COLUMNS AT A TIME beside the names (`COMPACT.n`), `col` px each, so the pills have room and the letters can be big. A film that is about more columns (Live
//     Monitoring: Open, Claimed, Duration, Closed At) has the three its story is at: the columns change, with a short fade of the columns only, just before the film outlines
//     one that is not there (`compactShows`, from when the film outlines each column: `events`, given with the film's second `t` by the mobile frame)
export const COMPACT = {x: 370, y: 6, w: 860, row: 72, rows: 13, n: 3, col: 190, lead: 0.45, fade: 0.2}; // the card in the film's px: its left, top and width; a row's height; how many rows are seen; how many columns beside the names, each one's width; a change of columns: how long before its outline, its fade
const TREE = {pad: 18, box: 26, reach: 16}; // the names' cell: its left padding, a group's blue square, how far an L goes to the right
const AT = {person: TREE.pad + TREE.box / 2, nested: TREE.pad + TREE.box / 2 + TREE.reach + TREE.box / 2}; // the middle of a person's square, of a nested group's: where their lines go down
const INTRO = {hold: 1.0, morph: 0.6}; // (the card is there 1.6 s after the board is introduced: the film's first outline on it comes about a second in. It was 1.5 and 0.8)
const DESK = {y: 170, bezel: 14}; // the monitor: its top, its frame
const FILL = ['open', 'claimed', 'duration']; // what a board shows beside the names when its film outlines fewer than three columns

// The columns the card shows over the film: [{at, cols}], `COMPACT.n` of the kept ones (`keys`, in the board's order) at a time, side by side as on the board; it starts with the
// first ones and moves, as little as it has to, when the film outlines a column that is not shown (`events`: [{at, col}], in order)
export function compactShows(keys, events, n = COMPACT.n) {
  const out = [{at: -Infinity, cols: keys.slice(0, n)}];
  let from = 0;
  if (keys.length > n) for (const e of events ?? []) {
    const i = keys.indexOf(e.col);
    if (i < 0) continue;
    const to = i < from ? i : i >= from + n ? i - n + 1 : from;
    if (to !== from) { from = to; out.push({at: e.at - COMPACT.lead, cols: keys.slice(from, from + n)}); }
  }
  return out;
}
// the columns of the card at the film's second `t`: the names, then the ones the film is about then, in the board's own order -> {cols: [[key, width]], fade: how much the
// columns beside the names are seen (they go and come back as they change)}
export function compactColumns(columns, keep, events = null, t = 0) {
  const keys = columns.map(([key]) => key).filter(key => key !== 'name'), on = keys.filter(key => keep.includes(key));
  for (const key of FILL) if (on.length < COMPACT.n && keys.includes(key) && !on.includes(key)) on.push(key);
  const shows = compactShows(keys.filter(key => on.includes(key)), events);
  let now = shows[0], fade = 1;
  for (const s of shows) { if (s.at <= t) now = s; if (Number.isFinite(s.at)) fade = Math.min(fade, Math.abs(t - s.at) / COMPACT.fade); }
  return {cols: [['name', COMPACT.w - now.cols.length * COMPACT.col], ...now.cols.map(key => [key, COMPACT.col])], fade: Math.min(1, fade)};
}

const Dash = () => <span className="mcb-dash">-</span>;
const Pill = ({t, target}) => (t ? <span className={`mcb-pill is-${t[1] ?? 'green'}`} data-iq-target={target}>{t[0]}</span> : <Dash/>);
const total = n => (n == null ? <Dash/> : <span className="mcb-total">{n}</span>);
// the tree's lines in a row's name cell: an L from the line of the group it is under (`from`: that group's middle) into the row, and, for an open group, the line going down from its square (`down`)
const Lines = ({from = null, down = null}) => <>
  {from != null && <i className="mcb-l" aria-hidden="true" style={{left: from, width: TREE.reach}}/>}
  {down != null && <i className="mcb-stem" aria-hidden="true" style={{left: down}}/>}
</>;
const Chevron = ({open, target}) => <span className={`mcb-chevron${open ? '' : ' is-shut'}`} data-iq-target={target}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></span>;
const timeOf = text => (typeof text === 'string' ? text.split(' ').slice(-2).join(' ') : text); // ("10/20/2026 08:18 AM": the time; the card has no room for the day)

// a cell's content, by the row's kind (as the board's own rows have it: MonitoringStage.jsx PersonRow, CourseRow, ItemRow). A NAME IS ON ONE LINE (the user, 2026-11-23: "make these
// names smaller for one line on all"): the films' rows have short names (the same on the horizontal board); where a name is the product's own and too long for the card (a
// group: "Organization Missions"; a film's own announcement), the row says a `short` one, which only the card shows
function cellOf(row, key) {
  if (row.kind === 'person') {
    if (key === 'name') return <><Lines down={row.open !== false ? AT.person : null}/><span className="mcb-name is-group" data-iq-target={`person-${row.id}`}><Chevron open={row.open !== false}/><span className="mcb-label">{row.short ?? row.label}</span><span className="mcb-count">{row.count}</span></span></>;
    return row.totals && ['open', 'claimed', 'closed'].includes(key) && row.totals[key] != null ? total(row.totals[key]) : <Dash/>;
  }
  if (row.kind === 'course') {
    if (key === 'name') return <><Lines from={AT.person} down={row.shut ? null : AT.nested}/><span className="mcb-name is-group" style={{paddingLeft: AT.nested - TREE.box / 2 - TREE.pad}}><Chevron open={!row.shut} target={`toggle-course-${row.id}`}/><span className="mcb-label" data-iq-target={`course-${row.id}`}>{row.short ?? row.label}</span><span className="mcb-count">{row.count}</span></span></>;
    if (row.plain) return row.totals && row.totals[key] != null && ['open', 'claimed', 'closed'].includes(key) ? total(row.totals[key]) : <Dash/>;
    return {state: <span className={`mcb-state${row.state === 'Closed' ? ' is-closed' : ''}`}><i/>{row.state}</span>, triggered: timeOf(row.triggered), open: <Pill t={row.open}/>, claimed: total(row.claimed ?? 0), duration: <Pill t={row.duration}/>,
      closed: row.closedAt ? timeOf(row.closedAt) : <Dash/>, type: 'Course'}[key] ?? <Dash/>;
  }
  if (key === 'name') { const from = row.shallow ? AT.person : AT.nested; return <><Lines from={from}/><span className="mcb-name is-item" style={{paddingLeft: from + TREE.reach + 8 - TREE.pad}}><span className="mcb-title" data-iq-target={`item-${row.id}`}>{row.short ?? row.name}</span></span></>; }
  return {ref: <Dash/>, state: <span className={`mcb-state is-${String(row.state).toLowerCase()}`}><i/>{row.state}</span>, triggered: timeOf(row.triggered), by: row.by ?? <Dash/>, open: <Pill t={row.open}/>, claimed: <Pill t={row.claimed}/>,
    duration: <Pill t={row.duration}/>, closed: row.closed ? timeOf(row.closed) : <Dash/>, type: row.type, position: row.position ?? <Dash/>}[key] ?? <Dash/>;
}

// `columns`, `rows`, `labels`: the board's own (its columns [key, width], its rows, its columns' names); `title`: the board and its view; `children`: the board itself, for the desktop
// `age`: the seconds since the film's dashboard was introduced (the film's clock, given by the mobile frame): the desktop is seen for the first `INTRO.hold` of them, never again.
// (THE DESKTOP CAME BACK IN THE MIDDLE OF A SCENE: the user, 2026-11-23, with a picture of it at Live Monitoring's "Delay alerts": "sometimes I see this, please fix it I don't
// wanna see it". The intro was counted from the first picture the board was in, kept while it stayed mounted: a board reached by going BACK into the film from after it, while it
// was fading out, took that for its coming in and showed the desktop again. It is now a matter of the film's second only: the same picture however it is reached)
export function CompactBoard({keep, events = null, t = 0, age = Infinity, columns, rows, labels, title, children}) {
  const root = useRef(null), card = useRef(null), desk = useRef(null);
  const {cols, fade} = compactColumns(columns, keep, events, t), group = <colgroup>{cols.map(([key, w]) => <col key={key} style={{width: w}}/>)}</colgroup>;
  const screenW = COMPACT.w - 2 * DESK.bezel, k = screenW / 1600; // the board, 1600 px wide, on the monitor's screen
  useLayoutEffect(() => {
    const el = root.current, c = card.current, d = desk.current;
    if (!el || !c || !d) return;
    // how much of the board is seen (its own layers' opacity, up to the film's layer)
    let op = 1;
    for (let n = el; n && !n.classList.contains('rc-stage'); n = n.parentElement) op *= Number(getComputedStyle(n).opacity) || 0;
    // WHAT IS UNDER IT GOES AS IT COMES: the board's window was a white page as big as the film's picture, which covered the page or the cards before it; the card does not, so the
    // layers before the board's own (`data-rc-layer`, its earlier siblings) are seen as much as the board is not. Put back when the board leaves the film
    const layer = el.closest('[data-rc-layer]'), under = [];
    for (let n = layer?.previousElementSibling; n; n = n.previousElementSibling) if (n.hasAttribute('data-rc-layer')) under.push(n);
    for (const n of under) n.style.opacity = (1 - op).toFixed(3);
    const x = Math.min(1, Math.max(0, (age - INTRO.hold) / INTRO.morph)), q = x * x * (3 - 2 * x); // (0: the desktop; 1: the card; by the film's clock)
    d.style.display = q >= 1 ? 'none' : 'block';
    d.style.opacity = (1 - q).toFixed(3);
    d.style.transform = `scale(${(1 + 0.45 * q).toFixed(4)})`;
    c.style.display = q <= 0 ? 'none' : 'block';
    c.style.opacity = q.toFixed(3);
    c.style.transform = `scale(${(0.9 + 0.1 * q).toFixed(4)})`;
    return () => { for (const n of under) n.style.opacity = ''; };
  });
  return <div ref={root} className="mcb">
    <div ref={card} className="mcb-card" data-cut-part="Board" data-cut-compact="" style={{left: COMPACT.x, top: COMPACT.y, width: COMPACT.w, '--mcb-cols': fade.toFixed(3)}}>
      <header className="mcb-top"><Img src="/mission-logo.png" alt=""/><b>{title}</b></header>
      <div className="ow-table-scroll mcb-scroll">
        <table className="mcb-table mcb-head">{group}
          <thead><tr>{cols.map(([key]) => <th key={key} className={key === 'name' ? 'is-name' : undefined} data-iq-col={key}><div><span>{labels[key]}</span><i aria-hidden="true">⋮</i></div></th>)}</tr></thead>
        </table>
        <div className="iq-ow-rows mcb-rows" style={{maxHeight: COMPACT.rows * (COMPACT.row + 1)}}><table className="mcb-table">{group}
          <tbody>{rows.map(row => {
            const folds = row.kind !== 'person' && row.folded != null;
            // (`row.openTarget`: what a film outlines of this row: on the desktop board its Open timer; HERE THE WHOLE MISSION, from its name to its last timer: the user, 2026-11-23,
            // of Live Monitoring's lesson that waited too long: "when you highlight drawer setup, I want you to highlight the whole mission ... from drawer setup to the red timer,
            // orange timer, and the dark gray timer")
            return <tr key={row.id} className={`mcb-row is-${row.kind}${folds ? ' sec-lm-fold' : ''}`} data-sec-row={row.id} data-row-h={COMPACT.row} data-iq-target={row.openTarget ?? undefined}>{cols.map(([key]) => <td key={key} className={key === 'name' ? 'is-name' : undefined} style={folds ? {borderBottomWidth: row.folded ? 0 : 1} : undefined}>
              {folds ? <div className={`sec-lm-cell mcb-cell${key === 'name' ? '' : ' is-center'}`} style={{height: row.folded ? 0 : COMPACT.row, opacity: row.folded ? 0 : 1}}>{cellOf(row, key)}</div> : <div className={`mcb-cell${key === 'name' ? '' : ' is-center'}`} style={{height: COMPACT.row}}>{cellOf(row, key)}</div>}
            </td>)}</tr>;
          })}</tbody>
        </table></div>
      </div>
    </div>
    {/* the desktop: the board itself, whole, on a monitor (after the card in the page: what a film looks for is found in the card) */}
    <div ref={desk} className="mcb-desk" data-cut-part="Desktop" style={{left: COMPACT.x, top: DESK.y, width: COMPACT.w}}>
      <div className="mcb-screen" style={{width: screenW, height: Math.round(744 * k), borderWidth: DESK.bezel}}><div className="mcb-page" style={{transform: `scale(${k.toFixed(5)})`}}>{children}</div></div>
      <i className="mcb-stand" aria-hidden="true"/>
    </div>
  </div>;
}
