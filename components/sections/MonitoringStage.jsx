'use client';
// Live Monitoring's art for the section videos (lib/sections/live-monitoring.mjs): the web app's Overview › PERSONAL BOARD, Running (the user, 2026-11-20: "in live monitoring, we
// should show the personal board, it's the one that has the lessons not courses"; it was the Course board, each person's course a row with its own state and timers): grouped by
// person, each person's group of missions ("Organization Missions", as the product names what is assigned to a person: a plain group, its totals in orange, no state or timer of its
// own) and their lessons (● Open / Claimed / Closed) with their timers (Open, Claimed, Duration, Closed At), the Type and the Position. The window shows 1110 px of
// the 1620 px page, centered on what is outlined (`useCenter`); a video shows the whole page with the words under it. A lesson that has waited too long has its Open timer red (aging); the alert it
// raises is shown OUTSIDE the product window, as the product's own cards on their own (`alert` 1: the lesson's mission card with its red Timer; 2: the Performance Delays ticket popping out of it),
// as Exception Management shows its alerts.
// `OverviewBoard` is the Overview's board itself, given its rows as data, in the views the product has (screenshots 10, 18, 19, 34, 41): Running or History, the Course board (Cancel Course) or
// the Team / Personal Board (Bulk Action, Only Boosted); Mass Broadcasting draws its Personal Board of announcements with it, Data & AI the Course board's History.
import {useRef} from 'react';
import {useCenter, FlowPart, card, across, clock} from './parts';
import {Icon} from '../OverviewWorkspace';
import {CompactBoard, useCompactBoard} from '../remotion/CompactBoard'; // (the board's smaller self in a mobile film: null anywhere else)
import './live-monitoring.css';

const NAV = ['Missions', 'People', 'Teams', 'Units', 'Ticket Boards', 'Groups', 'Certifications', 'Timesheets', 'Reports', 'Dashboards', 'Overview'];
const BOARDS = ['Team Board', 'Personal Board', 'Unit Ticket Board', 'Organization Ticket Board', 'Process', 'Course', 'Certification'];
const LABELS = {name: 'Name', ref: 'Reference', state: 'Activity', triggered: 'Triggered at', by: 'Claimed By', open: 'Open', claimed: 'Claimed', duration: 'Duration', closed: 'Closed At', type: 'Type', position: 'Position'};
const HISTORY_LABELS = {...LABELS, triggered: 'Opened At', by: 'Closed By'}; // (the History view's own names: screenshots 10, 41)
const NO_MENU = ['closed', 'position'];
const P = {
  filter: 'M4 5h16l-6 7.5V18l-4 2v-7.5z', list: 'M9 6h11M9 12h11M9 18h11M4.5 6h.01M4.5 12h.01M4.5 18h.01', eye: 'M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0',
  tree: 'M5 10a2 2 0 1 0 0 4 2 2 0 0 0 0-4M17 4a2 2 0 1 0 0 4 2 2 0 0 0 0-4M17 10a2 2 0 1 0 0 4 2 2 0 0 0 0-4M17 16a2 2 0 1 0 0 4 2 2 0 0 0 0-4M7 12h8M7 11l8-5M7 13l8 5',
  cloud: 'M7.5 18H7a4.5 4.5 0 0 1-.6-8.96 6 6 0 0 1 11.4 1.46A3.75 3.75 0 0 1 17 18h-.5M12 11v10m-3-3 3 3 3-3', sort: 'M12 4v16m-5-5 5 5 5-5',
  gear: 'M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2', down: 'm6 9 6 6 6-6',
};
const Svg = ({d, className = 'ow-icon'}) => <svg className={className} viewBox="0 0 24 24" aria-hidden="true"><path d={P[d]} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"/></svg>;
const Ticked = () => <svg className="ow-icon iq-ow-bulk" viewBox="0 0 24 24" aria-hidden="true"><rect x="2.5" y="2.5" width="19" height="19" rx="5" fill="currentColor"/><path d="m7.5 12.5 3 3 6-7" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/></svg>;
const Dash = () => <span className="sec-lm-dash">-</span>;
const Toggle = ({open = true, target}) => <span className={`ow-collapse-icon${open ? '' : ' sec-lm-shut'}`} data-iq-target={target}><Icon name="chevron"/></span>; // (closed: outlined, pointing right, as the product draws a folded group: screenshot 36)

// ---- a timer: [text, tone] ('green' | 'red' | 'outline' | 'gray'); a running one ticks in the video (the row's state says which run: the timer rules) ----
const Timer = ({t, target}) => (t ? <span className={`ow-timer is-${t[1] ?? 'green'}`} data-iq-target={target}>{t[0]}</span> : <Dash/>);
const total = n => (n == null ? <Dash/> : <span className="ow-total">{n}</span>);
// A row that folds (a group closed: its rows are in the page, folded to nothing, so the page MOVES when the group opens): each cell's content is in a box whose height goes to 0.
const ROW_H = 41;
const Fold = ({folded, children, center}) => (folded == null ? children : <div className={`sec-lm-cell${center ? ' is-center' : ''}`} style={{height: folded ? 0 : ROW_H, opacity: folded ? 0 : 1}}>{children}</div>);
const foldTd = folded => (folded == null ? undefined : {borderBottomWidth: folded ? 0 : 1});

// ---- the rows (a flat list, in order) ----
//   {kind: 'person', id, label, index, count, totals: {open, claimed, closed}, open}            a person (the group): the totals of their lessons, orange (none in History: dashes)
//   {kind: 'course', id, label, index, count, state, triggered, open, claimed, duration, plain, shut}   a course under them (a group of its own, with its timers; `plain`: dashes, as History has it)
//   {kind: 'item', id, name, index, state, triggered, by, open, claimed, duration, closed, type, position, shallow, rail, folded}   a lesson (or a mission right under the person: `shallow`)
function PersonRow({row, columns}) {
  return <tr className="ow-group-row" data-sec-row={row.id}>{columns.map(([key]) => <td key={key} className={key === 'name' ? 'ow-name-cell' : 'iq-ow-center'}>
    {key === 'name' ? <span className="ow-group-button" data-iq-target={`person-${row.id}`}><Toggle open={row.open !== false}/><span className="ow-number">{row.index + 1}.</span><span className="ow-group-label">{row.label}</span><span className="ow-count">{row.count}</span></span>
      : row.totals && ['open', 'claimed', 'closed'].includes(key) && row.totals[key] != null ? total(row.totals[key]) : <Dash/>}
  </td>)}</tr>;
}
function CourseRow({row, columns}) {
  // (`plain`: a group with no state or timer of its own: dashes, as History has it; with `totals` {open, claimed}, how many of its missions are in each state, in orange, as the
  // person's row has them: the Personal Board's group of a person's missions)
  const cell = row.plain ? (row.totals ? Object.fromEntries(['open', 'claimed', 'closed'].filter(k => row.totals[k] != null).map(k => [k, total(row.totals[k])])) : {}) : {
    state: <span className={`ow-state ${row.state === 'Closed' ? 'state-closed' : 'state-open sec-lm-pending'}`}><i/>{row.state}</span>, // (a Pending course runs like an Open mission: its timers tick)
    triggered: row.triggered, open: <Timer t={row.open}/>, claimed: total(row.claimed ?? 0), duration: <Timer t={row.duration}/>, closed: row.closedAt ?? <Dash/>, type: 'Course',
  };
  cell.name = <span className="ow-group-button"><span className={`iq-ow-branch${row.last === false ? '' : ' is-last'}`} aria-hidden="true"/><Toggle open={!row.shut} target={`toggle-course-${row.id}`}/><span className="ow-number">{row.index + 1}.</span><span className={`ow-group-label${row.plain ? '' : ' ow-mission-name'}`} data-iq-target={`course-${row.id}`}>{row.label}</span><span className="ow-count">{row.count}</span><span className="ow-dots">⋮</span></span>;
  // (`folded`: the group's own row folds too, as a lesson's does: the films open ONE person by the clock, its group and its lessons unfolding together, components/remotion/BoardParts.jsx
  // `RowsFold`; the user, 2026-11-23. None given: the row as it always was)
  return <tr className={`ow-group-row is-nested sec-lm-course${row.folded != null ? ' sec-lm-fold' : ''}`} data-sec-row={row.id}>{columns.map(([key]) => <td key={key} style={foldTd(row.folded)} className={key === 'name' ? 'ow-name-cell' : 'iq-ow-center'}><Fold folded={row.folded} center={key !== 'name'}>{cell[key] ?? <Dash/>}</Fold></td>)}</tr>;
}
function ItemRow({row, columns}) {
  const cell = {
    name: <div className="ow-name-content">{row.rail && <span className="iq-ow-rail" aria-hidden="true"/>}<span className="ow-tree"/><span className="ow-number">{row.index + 1}.</span><span className="ow-mission-name" data-iq-target={`item-${row.id}`}>{row.name}</span><span className="ow-dots">⋮</span></div>,
    ref: <Dash/>, state: <span className={`ow-state state-${row.state.toLowerCase()}`}><i/>{row.state}</span>, triggered: row.triggered, by: row.by ?? <Dash/>,
    open: <Timer t={row.open} target={row.openTarget}/>, claimed: <Timer t={row.claimed}/>, duration: <Timer t={row.duration}/>, closed: row.closed ?? <Dash/>, type: row.type,
    position: row.position ? <span className="ow-position">{row.position}</span> : <Dash/>,
  };
  return <tr className={`ow-data-row${row.shallow ? ' sec-lm-shallow' : ''}${row.folded != null ? ' sec-lm-fold' : ''}`} data-sec-row={row.id}>{columns.map(([key]) => <td key={key} style={foldTd(row.folded)} className={key === 'name' ? 'ow-name-cell' : ['open', 'claimed', 'duration'].includes(key) ? 'ow-timer-cell' : 'iq-ow-center'}><Fold folded={row.folded} center={key !== 'name'}>{cell[key]}</Fold></td>)}</tr>;
}

// ---- the board: the top bar, the boards and views, the toolbar, the header (its own table, always seen) and the rows (they scroll under it) ----
// `tools`: 'course' (Cancel Course: the Course board, screenshot 34), 'running' (Bulk Action ▾ … Only Boosted: the Team / Personal Board's Running view), 'history' (no first tool, the dates at the right)
export function OverviewBoard({board = 'Course', view = 'Running', groupBy = 'Person', columns, rows, tools = 'course', range = '10/01/2026 – 10/20/2026'}) {
  const width = columns.reduce((sum, [, w]) => sum + w, 0), labels = view === 'History' ? HISTORY_LABELS : LABELS;
  const views = board === 'Course' ? ['History', 'Running', 'Scheduled'] : ['History', 'Running', 'Scheduled', 'Timeline'];
  const cols = <colgroup>{columns.map(([key, w]) => <col key={key} style={{width: w}}/>)}</colgroup>;
  // IN A MOBILE FILM (a vertical picture) the board is first seen whole on a desktop, then as a smaller board made for that picture: the same rows, only the columns the film is
  // about, big rows, no scroll (components/remotion/CompactBoard.jsx; the user, 2026-11-23). `compact`: given by the films' mobile frame, null anywhere else (the site, the slides,
  // the horizontal films): the board as it always was
  const compact = useCompactBoard();
  const full = <div className="ow-workspace iq-ow sec-lm" aria-label="Taskmaverick Overview">
    <header className="ow-topbar"><span className="ow-logo"><img src="/logo.svg" alt="taskmaverick"/></span><nav>{NAV.map(n => <span key={n} className={n === 'Overview' ? 'is-active' : undefined}>{n}</span>)}</nav><div className="ow-account"><span className="ow-icon-button"><Icon name="bell"/></span><span className="ow-icon-button"><Svg d="gear"/></span><span className="ow-avatar">JM</span></div></header>
    <div className="ow-subnav"><nav>{BOARDS.map(n => <span key={n} className={n === board ? 'is-active' : undefined}>{n}</span>)}</nav><nav className="ow-view-nav">{views.map(n => <span key={n} className={n === view ? 'is-active' : undefined}>{n}</span>)}</nav></div>
    <div className="ow-toolbar">
      {tools === 'course' && <span className="ow-tool"><Ticked/>Cancel Course</span>}
      {tools === 'running' && <span className="ow-tool"><Ticked/>Bulk Action<Svg d="down"/></span>}
      <span className={`ow-tool iq-ow-filter${tools === 'history' ? ' sec-lm-first' : ''}`}><Svg d="filter"/>Filter: New Filter</span>
      <span className="ow-tool iq-ow-group"><Svg d="list"/>Group by: {groupBy}</span>
      <span className="ow-tool"><Svg d="tree"/>Expand/Collapse</span>
      <span className="ow-tool"><Svg d="eye"/>Hide/Show Column</span>
      <span className="ow-tool" data-iq-target="tool-export"><Svg d="cloud"/>Export</span>{/* (named, so a film can outline it: Micro-Training's records, 2026-11-26; the dates too) */}
      {tools === 'running' && <label className="ow-check"><input type="checkbox" readOnly checked={false}/>Only Boosted</label>}
      {tools === 'history' && <span className="sec-lm-range" data-iq-target="range">{range}<Svg d="down"/></span>}
    </div>
    <div className="ow-table-scroll">
      <table className="ow-table iq-ow-head" style={{width}}>{cols}
        <thead><tr>{columns.map(([key]) => <th key={key} className={key === 'name' ? 'ow-name-cell' : ''} data-iq-col={key}><div><span>{labels[key]}</span>{key === 'triggered' && <Svg d="sort" className="iq-ow-sort"/>}{!NO_MENU.includes(key) && <span className="ow-dots">⋮</span>}</div></th>)}</tr></thead>
      </table>
      <div className="iq-ow-rows"><table className="ow-table" style={{width}}>{cols}
        <tbody>{rows.map(row => (row.kind === 'person' ? <PersonRow key={row.id} row={row} columns={columns}/> : row.kind === 'course' ? <CourseRow key={row.id} row={row} columns={columns}/> : <ItemRow key={row.id} row={row} columns={columns}/>))}</tbody>
      </table></div>
    </div>
  </div>;
  return compact ? <CompactBoard keep={compact.keep} events={compact.events} t={compact.t} age={compact.age} columns={columns} rows={rows} labels={labels} title={`${board} · ${view}`}>{full}</CompactBoard> : full;
}

// ---- Live Monitoring's board: the Personal Board, each person's lessons under their group of missions ----
export const MONITORING_BASE = {focus: null, pan: 0, scrollTo: null, alert: 0};
const COLUMNS = [['name', 380], ['ref', 120], ['state', 125], ['triggered', 185], ['open', 120], ['claimed', 120], ['duration', 125], ['closed', 185], ['type', 120], ['position', 140]]; // (1620: Position runs past the page's edge, as in the product)
const DAY = '10/20/2026';
const at = time => `${DAY} ${time}`;
const g = t => [t, 'green'], o = t => [t, 'outline'], gr = t => [t, 'gray'];
const person = (id, index, label, open, claimed) => ({kind: 'person', id, index, label, count: 1, totals: {open, claimed}});
// (a person's group of missions on the Personal Board: the row keeps the kind and the id it had as a course, so what scrolls to it and folds under it still finds it)
const group = (id, count, open, claimed) => ({kind: 'course', id, index: 0, label: 'Organization Missions', count, plain: true, totals: {open, claimed}});
const lesson = (id, index, name, state, time, type, timers, closed = null) => ({kind: 'item', id, index, name, state, triggered: at(time), type, position: 'Staff', closed: closed && at(closed), ...timers});
export const MONITORING_ROWS = [
  person('anna', 0, 'Anna Fischer', 1, 1),
  group('food-safety', 3, 1, 1),
  lesson('handwashing', 0, 'Handwashing Basics', 'Closed', '08:05 AM', 'Media', {open: g('00:04:12'), claimed: g('00:09:30'), duration: gr('00:13:42')}, '08:18 AM'),
  lesson('allergens', 1, 'Allergen Awareness', 'Claimed', '08:05 AM', 'Media', {open: g('00:15:05'), claimed: g('00:08:21'), duration: o('00:23:26')}),
  lesson('storage', 2, 'Safe Food Storage', 'Open', '08:05 AM', 'Test', {open: g('00:31:40'), duration: o('00:31:40')}),
  person('ben', 1, 'Ben Rivera', 0, 1),
  group('service', 3, 0, 1),
  lesson('greeting', 0, 'Greeting Guests', 'Closed', '07:40 AM', 'Media', {open: g('00:03:05'), claimed: g('00:07:44'), duration: gr('00:10:49')}, '07:50 AM'),
  lesson('complaints', 1, 'Handling Complaints', 'Closed', '07:40 AM', 'Media', {open: g('00:12:20'), claimed: g('00:11:02'), duration: gr('00:23:22')}, '08:03 AM'),
  lesson('upselling', 2, 'Upselling With Care', 'Claimed', '07:40 AM', 'Test', {open: g('00:24:31'), claimed: g('00:05:12'), duration: o('00:29:43')}),
  person('carla', 2, 'Carla Mendes', 1, 0),
  group('opening', 2, 1, 0),
  lesson('unlocking', 0, 'Unlocking The Store', 'Closed', '06:10 AM', 'Media', {open: g('00:05:40'), claimed: g('00:06:18'), duration: gr('00:11:58')}, '06:22 AM'),
  {...lesson('cash-drawer', 1, 'Cash Drawer Setup', 'Open', '06:10 AM', 'Test', {open: ['02:26:15', 'red'], duration: o('02:26:15')}), openTarget: 'aged-timer'}, // (it has waited too long: its Open timer is red, the alert's cause)
  person('leo', 3, 'Leo Tran', 2, 0),
  group('safety', 2, 2, 0),
  lesson('lifting', 0, 'Lifting Safely', 'Open', '08:33 AM', 'Media', {open: g('00:03:25'), duration: o('00:03:25')}),
  lesson('fire-exits', 1, 'Fire Exit Drill', 'Open', '08:33 AM', 'Task', {open: g('00:03:25'), duration: o('00:03:25')}),
  person('dan', 4, 'Dan Kowalski', 0, 0),
  group('closing', 2, 0, 0),
  lesson('closing-review', 0, 'Closing Checklist Review', 'Closed', '05:30 AM', 'Media', {open: g('00:02:10'), claimed: g('00:09:05'), duration: gr('00:11:15')}, '05:41 AM'),
  lesson('cash-count', 1, 'Cash Count And Deposit', 'Closed', '05:30 AM', 'Test', {open: g('00:12:05'), claimed: g('00:12:30'), duration: gr('00:24:35')}, '05:55 AM'),
];

// ---- the alert, outside the product window: the lesson's mission card (its Timer red: it has waited too long), then the Performance Delays ticket popping out of it ----
const LESSON_CARD = {kind: 'Test', points: null, title: 'Cash Drawer Setup', who: null, exec: null, pill: '02:26:15', tone: 'red', date: '10-20-26', time: '06:10 AM'};
const TICKET = {kind: 'Ticket', title: 'Performance Delays', response: 'Cash Drawer Setup has been open for too long.', location: 'Main Street - Training', who: null, exec: null, pill: '00:00:00', tone: 'green', date: '10-20-26', time: '08:36 AM'};
function Alert({step}) {
  const left = 70, right = 570, mid = 360, a = {x: left, y: mid}, b = {x: right, y: mid};
  const chips = [card('lesson-card', left, mid, LESSON_CARD)], lines = [];
  if (step >= 2) { lines.push(across('alert-arrow', a, b)); chips.push(card('ticket', right, mid, TICKET)); }
  return <FlowPart chips={chips} lines={lines}/>;
}

// ---- the board as it RUNS (the Remotion cut, components/remotion/MonitoringCut.jsx; the user, 2026-11-18): its rows `elapsed` s later, by the timer rules. An Open lesson's Open timer and
// its Duration go on; a Claimed lesson's Claimed timer and its Duration go on (its Open timer stays); a Pending course's timers go on; what is Closed stays. `close` {id, course, person, at,
// closedAt}: the Claimed lesson `id` was closed `at` s after the board came (null: not yet): its timers stop there, its Duration turns gray, its Closed At is written; its person has one
// lesson less under way; the course it was the last lesson of closes with it. The slides do not use it: they draw MONITORING_ROWS as they are. ----
const secs = text => text.split(':').reduce((n, x) => n * 60 + Number(x), 0);
const later = (timer, s) => (timer ? [clock(secs(timer[0]) + s), timer[1]] : timer);
export function runRows(rows, {elapsed = 0, close = null} = {}) {
  const closed = close?.at != null;
  return rows.map(row => {
    if (row.kind === 'person') return closed && row.id === close.person ? {...row, totals: {...row.totals, claimed: Math.max(0, (row.totals?.claimed ?? 1) - 1)}} : row;
    if (row.state === 'Closed') return row;
    if (row.kind === 'course') {
      // (a person's group of missions, the Personal Board's: no timer to run; one mission less under way once the lesson is closed)
      if (row.plain) return closed && row.id === close.course && row.totals ? {...row, totals: {...row.totals, claimed: Math.max(0, (row.totals.claimed ?? 1) - 1)}} : row;
      if (closed && row.id === close.course) return {...row, state: 'Closed', open: later(row.open, close.at), claimed: 0, duration: [clock(secs(row.duration[0]) + close.at), 'gray'], closedAt: close.closedAt};
      return {...row, open: later(row.open, elapsed), duration: later(row.duration, elapsed)};
    }
    if (closed && row.id === close.id) return {...row, state: 'Closed', claimed: later(row.claimed, close.at), duration: [clock(secs(row.duration[0]) + close.at), 'gray'], closed: close.closedAt};
    if (row.state === 'Claimed') return {...row, claimed: later(row.claimed, elapsed), duration: later(row.duration, elapsed)};
    return {...row, open: later(row.open, elapsed), duration: later(row.duration, elapsed)};
  });
}

// `bare` {w, h, x, op} (the Remotion cut, components/remotion/MonitoringCut.jsx: the user, 2026-11-18): the page edge to edge, its 1600 px across a window of that size (no border, corners or
// shadow: .rc-lo-board; no pan), a piece of its own on the board All storyboards ("Board"); `x`, `op`: the camera's move away from it (px to the side, how much it is seen), put on the window
// itself so the piece carries it. Where the list is scrolled is the cut's own, by its clock (it measures the rows and sets it). `rows`: the board's rows as they are then (`runRows`).
export default function MonitoringStage({state, bare = null, rows = MONITORING_ROWS}) {
  const s = {...MONITORING_BASE, ...state}, win = useRef(null);
  useCenter(win, {focus: s.focus, pan: s.pan, scroller: '.iq-ow-rows', scrollTo: s.scrollTo});
  if (s.alert) return <Alert step={s.alert}/>;
  const box = bare ? {left: 0, top: 0, width: bare.w, height: bare.h, transform: bare.x ? `translateX(${bare.x.toFixed(2)}px)` : undefined, opacity: bare.op != null && bare.op < 1 ? bare.op : undefined} : {left: 24, top: 62, width: 1110, height: 776};
  return <div ref={win} className={`iq2-report${bare ? ' rc-lo-board' : ''}`} data-sec-part="Report" data-cut-part={bare ? 'Board' : undefined} style={box}>
    <div className={`iq2-report-page${bare ? ' rc-lo-page' : ''}`} style={{transform: `translateX(${-s.pan}px)`, height: bare ? bare.h : 760, width: 1620}}>
      <div className="iq-ol-page"><OverviewBoard board="Personal Board" tools="running" groupBy="Person" columns={COLUMNS} rows={rows}/></div>
    </div>
  </div>;
}
