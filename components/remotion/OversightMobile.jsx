'use client';
// Live Oversight, the Remotion cut, IN THE MOBILE FILM (a vertical picture, 1080 x 1920): the film's art laid out FOR that picture, in the mobile stage (`MOBILE.frame`,
// lib/remotion/mobileCore.mjs: 860 x 1100 at (370, 6); the camera looks at that box and never moves: components/remotion/CutParts.jsx `MobileBox`).
// The user, 2026-11-23, of the vertical films: "when you go to a different scene, it's like you zoom in on something, then you zoom out, then you move left ... I don't want
// that ... a view that doesn't zoom in and zoom out whatsoever", "use the vertical space instead of just using the horizontal one", "all dashboard have a smaller version where
// we use vertical space more ... clean and clear", "don't scroll down in mobile in dashboard since we have the vertical space", "first show a desktop with the dashboard view
// then morph it into something smaller that has what we need". WRITTEN, NOT LOOKED AT: nobody has seen a picture of this.
// The plan is the horizontal film's (lib/remotion/oversightCut.mjs: the same seconds, words, beats and data); only where things are is said here. The horizontal film does not
// draw any of this (components/remotion/OversightCut.jsx: `mobile ? <MobilePages/> : <Pages/>`).
//
// THE HORIZONTAL FILM is one web page 1600 px wide whose pages come over each other. HERE EVERY PAGE IS A CARD OF ITS OWN, 860 px wide, one where the other was (a fade, never
// a slide), under a small bar of the web app's navigation:
//   - THE NAVIGATION (`Nav`, y 6 to 60): the web app's top bar and its views, only what the film presses: Overview, Reports; History, Running. The cursor presses them there
//     (in the horizontal film: the page's own top bar), so the hand never vanishes
//   - THE TEAM BOARD (Running): the approved card, components/remotion/CompactBoard.jsx, which the Overview's board draws by itself in a mobile film (the desktop first, on a
//     monitor, then the card; never scrolled). Its layer is `SHIFT` px lower, under the navigation. Long names say a `short` one, which only the card shows (`SHORT`)
//   - THE MISSION'S DETAILS (`Details`): in the horizontal film a panel at the board's RIGHT; here the board's card fades and the details are where it was
//   - THE PHOTO AND VIDEO VIEWER (`Viewer`): over the details, where they are
//   - THE DATA BOARD (`DataCard`): the desktop first (the real page on a monitor, `DATA_INTRO`), then its card: the tree down to the mission, and its answers
//   - HISTORY (`History`): the Team Board's other view: its card where the Running one was, with the Name column's menu and Group by, big
//   - THE USAGE REPORT (`Usage`): its card, with Group by, Gallery View and the week's dates; in Gallery View the week's pictures are seen at once (not scrolled)
// Each card is made from THE SAME DATA as its page (lib/liveOversightData.mjs: DETAIL, REPORT, historyByUnit / historyByPerson, reportTree; the board's rows: the plan's
// `oversightRows`), has the marks the plan's outlines and cursor look for (`data-iq-target`, under its page's name, `data-rc-lo`), and is BEFORE any desktop copy in the page
// (the desktops here say no page's name at all, so nothing is ever found in them).
import {useLayoutEffect, useMemo, useRef} from 'react';
import {Img} from 'remotion';
import {CutVideo} from './CutParts';
import {ListScroll, RowsFold} from './BoardParts';
import {COMPACT, CompactBoardContext, useCompactBoard} from './CompactBoard';
import DataReport, {HEAD, Pct} from '../DataReport';
import {OverviewBoard, runRows} from '../sections/MonitoringStage';
import {DETAIL, REPORT, REPORT_GROUPS, historyByPerson, historyByUnit, reportTree, storageSrc} from '@/lib/liveOversightData.mjs';
import {proofSrc} from '@/lib/businessProofs.mjs';
import {formatTimer} from '@/lib/overviewModel.mjs';
import {BOARD, BOARD_COLUMNS, CLIP, RANGE, REC, oversightRows} from '@/lib/remotion/oversightCut.mjs';
import {MOBILE} from '@/lib/remotion/mobileCore.mjs';
import {clamp} from '@/lib/remotion/cutCore.mjs';
import './CompactBoard.css';   // .mcb-*: the approved card's header, tables, rows, tree, timers and monitor, shared by the cards here
import './OversightMobile.css';

// ---- WHERE THINGS ARE (the film's px). The stage is x 370 to 1230, y 6 to 1106 ----
const F = MOBILE.frame;
const NAV = {x: F.x, y: F.y, w: F.w, h: 54};          // the navigation: y 6 to 60
const TOP = NAV.y + NAV.h + 10;                       // 70: every card's top (10 px under the navigation)
const ROOM = F.y + F.h - TOP;                         // 1036: the height a card can have (down to y 1106)
const SHIFT = TOP - COMPACT.y;                        // 64: the Team Board's card is at y 6 in its own layer (CompactBoard.jsx COMPACT.y): the layer is this much lower
const ROW = COMPACT.row + 1;                          // 73: a row and its line
const HEAD_H = 84, TOOLS_H = 64, TH_H = 68;           // a card's header (.mcb-top), its toolbar (.lom-tools), a table's header (.mcb-head th, with its lines)
const FIT = Math.floor((ROOM - HEAD_H - TOOLS_H - TH_H) / ROW); // 11: the rows a card with a toolbar shows (11 x 73 = 803: such a card is 1019 tall, y 70 to 1089); never scrolled
// THE DESKTOP FIRST, BY THE FILM'S CLOCK (seconds since the page was introduced): the real page on a monitor for `hold` s, then it grows and goes as the card comes, `morph` s.
//   - the Team Board: CompactBoard's own (1 s, 0.6 s: its `INTRO`, not exported: KEEP `INTRO` THE SAME), counted HERE from the second the board comes in (`B.board`), not from
//     the film's first outline on it as the mobile frame does: the cursor opens West Location 1.9 s after the board comes, on the card, so the card has to be there by then
//   - the Data Board: 0.6 s only: the film outlines its three statements from 0.36 s after the click on Reports (the film's own seconds), one after the other, and they
//     go 1.7 s after it; with a whole second of desktop they would never be seen on the card. As it is, the first one is there as the card comes (from 0.6 s), the card
//     is whole at 1.2 s, and the three stay half a second more
//   - History is the Team Board's other view, not another page: no desktop. THE USAGE REPORT HAS NONE EITHER: the cursor goes to its Group by 0.18 s after the click on Reports
//     and presses it 0.54 s after; a desktop there would leave the hand with nothing to press
const INTRO = {hold: 1.0, morph: 0.6}, DATA_INTRO = {hold: 0.6, morph: 0.6};
const DESK = {y: 170 + SHIFT, bezel: 14};             // the monitor (CompactBoard's own DESK, as low as the Team Board's is here): y 234 to 707
const VIEWER = {h: 1000, photo: {w: 500, h: 780, y: 84}, clip: {h: 513}}; // the viewer's card (y 70 to 1070: it covers the details, 912 tall); the picture; the clip and its bar
const morphOf = (age, intro) => { const x = clamp((age - intro.hold) / intro.morph); return x * x * (3 - 2 * x); }; // 0: the desktop; 1: the card

// The Team Board's names on the card, ONE LINE EACH (the user, 2026-11-23, of Live Monitoring's card: "can you make these names smaller for one line on all"): the card has
// room for about 15 letters (196 px at 22 px); the plan's rows keep their names (the horizontal board, the desktop here), the card shows these. By the row's id
// (lib/remotion/oversightCut.mjs MISSIONS). "Check equipment" is 15 letters but wide ones (about 192 px by the letters' widths: no room to spare), so it has one too;
// "Check work area" (about 182 px) and "Tidy work area" keep theirs
const SHORT = {equipment: 'Equipment', review: 'Review tasks', customer: 'Customer area', update: 'Update tasks', storage: 'Storage Check', confirm: 'Confirm tasks', files: 'Organize files'};
const KEEP = ['by', 'open', 'claimed', 'duration', 'closed']; // (the columns the film outlines: only used if the mobile frame gives none)

// ---- the product's own icons (components/OverviewScene.jsx ICON, components/UsageReport.jsx path) ----
const ICON = {
  close: 'M6 6l12 12M18 6 6 18', check: 'm5 12.5 4.5 4.5L19 7.5', photo: 'M3 5h18v14H3zM8 11a2 2 0 1 0 0-4 2 2 0 0 0 0 4M21 16l-6-6-9 9', video: 'M3 6h13v12H3zM16 10l5-3v10l-5-3',
  left: 'm15 5-7 7 7 7', right: 'm9 5 7 7-7 7', down: 'm6 9 6 6 6-6', list: 'M9 6h11M9 12h11M9 18h11M4.5 6h.01M4.5 12h.01M4.5 18h.01', search: 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14M20 20l-4-4',
  az: 'M7 4v16m-3-3 3 3 3-3M14 4h5l-5 7h5M14 15h5M14 19h5', za: 'M7 20V4m-3 3 3-3 3 3M14 4h5l-5 7h5M14 15h5M14 19h5',
};
const Svg = ({d, w = 1.7}) => <svg viewBox="0 0 24 24" aria-hidden="true"><path d={ICON[d]} fill="none" stroke="currentColor" strokeWidth={w} strokeLinecap="round" strokeLinejoin="round"/></svg>;
const Logo = () => <Img src="/mission-logo.png" alt=""/>;
const Dash = () => <span className="mcb-dash">-</span>;
const dayOf = text => String(text ?? '').split(',')[0]; // ("09/28/2026, 09:30 AM": the day; a card has no room for both)

// ---- the tree, as the Team Board's card draws it (CompactBoard.jsx TREE, Lines, Chevron: a blue square with a white arrow at a group, a thin gray line down from it, an L
// into each row under it): a group `depth` levels in has its square's middle at `centerOf(depth)` ----
const TREE = {pad: 18, box: 26, reach: 16, step: 29};
const centerOf = depth => TREE.pad + TREE.box / 2 + depth * TREE.step;
const Lines = ({from = null, down = null}) => <>
  {from != null && <i className="mcb-l" aria-hidden="true" style={{left: from, width: TREE.reach}}/>}
  {down != null && <i className="mcb-stem" aria-hidden="true" style={{left: down}}/>}
</>;
const Chevron = () => <span className="mcb-chevron"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></span>;
// a group's name cell: `depth` levels in; `more`: it is not the last of its group (the line it hangs from goes on down past it); `rails`: the lines of the groups over it that go on
const GroupName = ({depth, label, count, more = false, rails = null}) => <div className="lom-cell">
  {rails?.map(x => <i key={x} className="lom-rail" aria-hidden="true" style={{left: x}}/>)}
  <Lines from={depth ? centerOf(depth - 1) : null} down={centerOf(depth)}/>
  {more && depth > 0 && <i className="lom-rail is-more" aria-hidden="true" style={{left: centerOf(depth - 1)}}/>}
  <span className="mcb-name is-group" style={{paddingLeft: depth * TREE.step}}><Chevron/><span className="mcb-label">{label}</span><span className="mcb-count">{count}</span></span>
</div>;
// a row's name cell under a group `under` levels in
const ItemName = ({under, name, count = null, rails = null}) => <div className="lom-cell">
  {rails?.map(x => <i key={x} className="lom-rail" aria-hidden="true" style={{left: x}}/>)}
  <Lines from={centerOf(under)}/>
  <span className="mcb-name is-item" style={{paddingLeft: centerOf(under) + TREE.reach + 8 - TREE.pad}}><span className="mcb-title">{name}</span>{count != null && <span className="mcb-count">{count}</span>}</span>
</div>;
const Cols = ({cols}) => <colgroup>{cols.map(([key, w]) => <col key={key} style={{width: w}}/>)}</colgroup>;
const cardAt = {left: F.x, top: TOP, width: F.w};

// ---- THE NAVIGATION: the web app's top bar (Overview, Reports) and, on the Overview, its views (History, Running): only what the film presses, where the cursor finds it.
// The plan looks for Reports and History under the Overview's name and for Overview under the Data Board's (the page each is pressed FROM): the bar says the first, the
// Overview tab alone is also under the second (a wrapper that draws nothing) ----
function Nav({op, reports, history}) {
  return <div className="lom-nav" data-rc-lo="overview" data-cut-part="Navigation" style={{left: NAV.x, top: NAV.y, width: NAV.w, height: NAV.h, opacity: op < 1 ? op : undefined}}>
    <nav>
      <span className="lom-wrap" data-rc-lo="data"><span className={`lom-tab${reports ? '' : ' is-active'}`} data-iq-target="nav-Overview">Overview</span></span>
      <span className={`lom-tab${reports ? ' is-active' : ''}`} data-iq-target="nav-Reports">Reports</span>
    </nav>
    {!reports && <nav>
      <span className={`lom-view${history ? ' is-active' : ''}`} data-iq-target="view-History">History</span>
      <span className={`lom-view${history ? '' : ' is-active'}`} data-iq-target="view-Running">Running</span>
    </nav>}
  </div>;
}

// ---- what the film sets on the Team Board's card as it is drawn (the horizontal film's `BoardLook`, for the card): its table dipping as the view goes to History, and the
// row of the mission whose details are opening, in the product's orange ----
function CardLook({dip, selected}) {
  const me = useRef(null);
  useLayoutEffect(() => {
    const root = me.current?.parentElement;
    if (!root) return;
    const table = root.querySelector('.ow-table-scroll'); // (the card's: it is before the desktop's in the page)
    if (table) table.style.opacity = dip > 0 ? (1 - 0.7 * dip).toFixed(3) : '';
    root.querySelectorAll('tr.mcb-row').forEach(tr => tr.classList.toggle('lom-picked', !!selected && tr.dataset.secRow === selected));
  });
  return <i ref={me} hidden/>;
}

// ---- THE MISSION'S DETAILS (the web app's panel, components/OverviewScene.jsx DetailPanel; DETAIL): its name, its chips, the Response tab, who performed it, a card a
// checkpoint. The three numbers say their names (data-height ...: what the film outlines); the photo and the video proofs are what the cursor presses ----
function Details({op, pop}) {
  return <div className="lom-card" data-cut-part="Mission details" style={{...cardAt, opacity: op, transform: `scale(${(0.94 + 0.06 * pop).toFixed(4)})`}}>
    <header className="mcb-top"><Logo/><b>{DETAIL.name}</b><span className="lom-od-x"><Svg d="close"/></span></header>
    <div className="lom-od-chips">{DETAIL.chips.map(c => <span key={c}>{c}</span>)}</div>
    <nav className="lom-od-tabs"><span className="is-active">Response</span><span>Info</span><span>Content</span></nav>
    <div className="lom-od-body">
      <div className="lom-od-who"><i><Svg d="check" w={2.4}/></i>{DETAIL.performer}</div>
      {DETAIL.responses.map((r, i) => <section key={r.key} className="lom-od-card" data-iq-target={r.proof ? undefined : `data-${r.key}`}>
        <div className="lom-od-q"><span><small>{i + 1}.</small>{r.question}</span><em>{r.type}</em></div>
        <small className="lom-od-label">Response</small>
        <div className="lom-od-value"><b>{r.value}</b>{r.proof && <span className="lom-od-proof" data-iq-target={`file-${r.proof.kind}`}><Svg d={r.proof.kind}/>{r.proof.count}</span>}</div>
      </section>)}
    </div>
  </div>;
}

// ---- THE PHOTO AND VIDEO VIEWER (the web app's, OverviewScene.jsx MediaViewer): over the details. The photo between its two arrows (the right one is what the cursor
// presses), the other photos under it; the video with its bar, played by the cut's clock; Close (`.iq-mv-close`: what the plan looks for) ----
function Viewer({viewer, op}) {
  const video = viewer.kind === 'video', photo = DETAIL.photos[viewer.index] || DETAIL.photos[0];
  const t = clamp(viewer.live, 0, REC), running = viewer.live > 0 && viewer.live < REC, P = VIEWER.photo;
  return <div className="lom-card lom-mv" data-cut-part="Viewer" style={{...cardAt, height: VIEWER.h, opacity: op}}>
    <header><b>{video ? DETAIL.video.file : photo.file}</b><span className="iq-mv-close lom-mv-close">Close</span></header>
    <div className="lom-mv-media" style={{top: video ? 76 + (VIEWER.h - 76 - VIEWER.clip.h) / 2 : P.y, transform: `scale(${(0.94 + 0.06 * viewer.in).toFixed(4)})`}}>
      {video ? <>
        <div className="lom-mv-clip"><CutVideo time={t} playing={running} src={CLIP}/></div>
        <div className="lom-mv-player"><span>{running ? '❚❚' : '▶'}</span><i><em style={{width: `${(t / REC) * 100}%`}}/></i><time>00:0{Math.floor(t)} / 00:0{REC}</time></div>
      </> : <span className="lom-mv-photo" role="img" aria-label="The storage room today" style={{width: P.w, height: P.h, backgroundImage: `url('${storageSrc(photo.name)}')`}}/>}
    </div>
    {!video && <>
      <span className="lom-mv-arrow" style={{left: 54, top: P.y + P.h / 2 - 52}}><Svg d="left" w={2.4}/></span>
      <span className="lom-mv-arrow" data-iq-target="viewer-next" style={{left: F.w - 54 - 72, top: P.y + P.h / 2 - 52}}><Svg d="right" w={2.4}/></span>
      <div className="lom-mv-thumbs" style={{top: P.y + P.h + 20}}>{DETAIL.photos.map((p, i) => <span key={p.name} className={i === viewer.index ? 'is-active' : undefined} style={{backgroundImage: `url('${storageSrc(p.name)}')`}}/>)}</div>
    </>}
  </div>;
}

// ---- THE DATA BOARD (components/DataReport.jsx; REPORT): the report's tree down to the mission that is open (unit, team, person, mission), with Posted, Closed and Closed %
// (the report's own column names, `HEAD`, and its own number over its bar, `Pct`); then that mission's answers, the report's own table: a statement a row, an answer a line
// with its day, the ones out of range red with the ticket they raised (what the film outlines: stmt-<key>, anomaly-<key>); then the next mission, to say the list goes on ----
const D_COLS = [['name', 470], ['posted', 110], ['closed', 110], ['pct', 170]];
const ST_LEFT = centerOf(2) + TREE.reach; // 105: the answers' table starts at the right of the person's line, which goes on down past it
function DataCard({op, pop}) {
  const {unitRow, teamRow, person, missions, statements} = REPORT;
  const at = Math.max(0, missions.findIndex(m => m[5])), open = missions[at], next = missions.slice(at + 1, at + 2);
  const chain = [{...unitRow, depth: 0}, {...teamRow, depth: 1}, {...person, depth: 2}, {label: open[0], count: 1, posted: open[1], closed: open[2], pct: (open[2] / open[1]) * 100, depth: 3, more: next.length > 0}];
  const numbers = r => <>
    <td><div className="lom-cell is-center">{r.posted}</div></td>
    <td><div className="lom-cell is-center">{r.closed}</div></td>
    <td><div className="lom-cell is-center lom-pct"><Pct pct={r.pct}/></div></td>
  </>;
  return <div className="lom-card" data-cut-part="Data Board" style={{...cardAt, opacity: op, transform: `scale(${(0.9 + 0.1 * pop).toFixed(4)})`}}>
    <header className="mcb-top"><Logo/><b>{REPORT.title}</b></header>
    <table className="mcb-table mcb-head"><Cols cols={D_COLS}/>
      <thead><tr>{[HEAD[0], HEAD[2], HEAD[3], HEAD[4]].map((h, i) => <th key={h} className={i ? undefined : 'is-name'}><div><span>{h}</span></div></th>)}</tr></thead>
    </table>
    <table className="mcb-table"><Cols cols={D_COLS}/>
      <tbody>{chain.map(g => <tr key={g.label} className={`mcb-row ${g.depth ? 'is-course' : 'is-person'}`}><td className="is-name"><GroupName depth={g.depth} label={g.label} count={g.count} more={g.more}/></td>{numbers(g)}</tr>)}</tbody>
    </table>
    <div className="lom-st-wrap" style={{paddingLeft: ST_LEFT}}>
      {next.length > 0 && <i className="lom-rail" aria-hidden="true" style={{left: centerOf(2)}}/>}
      <div className="lom-st">
        {/* (the report's own column names: components/DataReport.jsx Statements, which does not export them) */}
        <div className="lom-st-head">{['Statement', 'Response', 'Responded At', 'Ticket Title'].map(h => <span key={h}>{h}</span>)}</div>
        {statements.map(s => <div className="lom-st-row" key={s.key}>
          {/* (no number before a statement's name, as on the Team Board's card: the user, 2026-11-23, "the number in front of name should be removed") */}
          <span><i className="lom-st-text" data-iq-target={`stmt-${s.key}`}>{s.text}</i></span>
          <span>{s.responses.map(([value, , ticket], j) => <b key={j} className={ticket ? 'is-anomaly' : undefined} data-iq-target={ticket ? `anomaly-${s.key}` : undefined}>{value}</b>)}</span>
          <span>{s.responses.map(([, when], j) => <em key={j}>{dayOf(when)}</em>)}</span>
          <span>{s.responses.map(([, , ticket], j) => <em key={j} className={ticket ? 'is-ticket' : undefined}>{ticket || '-'}</em>)}</span>
        </div>)}
      </div>
    </div>
    {next.length > 0 && <table className="mcb-table"><Cols cols={D_COLS}/>
      <tbody>{next.map(([name, posted, closed]) => <tr key={name} className="mcb-row is-item"><td className="is-name"><ItemName under={2} name={name} count={1}/></td>{numbers({posted, closed, pct: (closed / posted) * 100})}</tr>)}</tbody>
    </table>}
  </div>;
}

// ---- HISTORY (the Overview's other view; components/OverviewScene.jsx HistoryBody, with the same data and the same order: every run a row, newest first, under its unit
// and team, or under who closed it; `filter`: what the Name column's menu keeps). Beside the names: who closed it, the day it was opened, its duration. The Name column's ⋮,
// its menu (the keyword, Apply) and the toolbar's Group by with its menu are what the cursor presses: big, on the card ----
const H_COLS = [['name', 350], ['by', 180], ['triggered', 170], ['duration', 160]];
const H_LABELS = {name: 'Name', by: 'Closed By', triggered: 'Opened At', duration: 'Duration'}; // (History's own column names: OverviewScene.jsx LABELS.History, not exported)
const H_GROUPS = ['Unit', 'Mission', 'Team', 'Person'];                                          // (the toolbar's Group by: OverviewScene.jsx GROUPS, not exported)
const openedAt = row => Date.parse(String(row.opened).replace(',', '')) || 0;
function historyRows(filter, group) {
  const keep = row => (!filter?.name || row.name === filter.name) && (!filter?.by || row.by === filter.by);
  const groups = (group === 'Person' ? historyByPerson() : historyByUnit()).map(g => ({...g, children: g.children.map(c => ({...c, rows: c.rows.filter(keep).sort((a, b) => openedAt(b) - openedAt(a))})).filter(c => c.rows.length)})).filter(g => g.children.length);
  const out = [];
  for (const g of groups) {
    out.push({group: true, depth: 0, label: g.label, count: g.children.length});
    for (const c of g.children) {
      const nested = c.label != null;
      if (nested) out.push({group: true, depth: 1, label: c.label, count: c.rows.length});
      for (const row of c.rows) out.push({under: nested ? 1 : 0, row});
    }
  }
  return out;
}
function History({o}) {
  const name = o.filter?.name ?? null, by = o.filter?.by ?? null;
  const rows = useMemo(() => historyRows({name, by}, o.group), [name, by, o.group]);
  return <>
    <div className="lom-card" data-cut-part="History" style={cardAt}>
      <header className="mcb-top"><Logo/><b>Team Board · History</b></header>
      <div className="lom-tools">
        <span className={`lom-tool${o.groupMenu ? ' is-open' : ''}`} data-iq-target="board-group-by"><Svg d="list"/>Group by: {o.group}</span>
        <span className="lom-range">{RANGE}<Svg d="down"/></span>
      </div>
      {/* (the table dips as the view changes, as the page's does: `historyDip`) */}
      <div style={{opacity: o.historyDip > 0 ? 1 - 0.7 * o.historyDip : undefined}}>
        <table className="mcb-table mcb-head"><Cols cols={H_COLS}/>
          <thead><tr>{H_COLS.map(([key]) => <th key={key} className={key === 'name' ? 'is-name' : undefined}><div><span>{H_LABELS[key]}</span>{key === 'name' && <i className={`lom-dots${o.menu ? ' is-open' : ''}`} data-iq-target="dots-name">⋮</i>}</div></th>)}</tr></thead>
        </table>
        <table className="mcb-table"><Cols cols={H_COLS}/>
          <tbody>{rows.slice(0, FIT).map((r, i) => (r.group
            ? <tr key={`g${i}`} className={`mcb-row ${r.depth ? 'is-course' : 'is-person'}`}><td className="is-name"><GroupName depth={r.depth} label={r.label} count={r.count}/></td>{H_COLS.slice(1).map(([key]) => <td key={key}><div className="lom-cell is-center"><Dash/></div></td>)}</tr>
            : <tr key={`${r.row.name}-${r.row.closed}`} className="mcb-row is-item">
              <td className="is-name"><ItemName under={r.under} name={r.row.name}/></td>
              <td><div className="lom-cell is-center">{r.row.by}</div></td>
              <td><div className="lom-cell is-center">{dayOf(r.row.opened)}</div></td>
              <td><div className="lom-cell is-center"><span className="mcb-pill is-gray">{formatTimer(r.row.open + r.row.claimed)}</span></div></td>
            </tr>))}</tbody>
        </table>
      </div>
    </div>
    {/* the Name column's menu, under its ⋮: the keyword typed by the clock, Apply (blue once there is something to apply), Close */}
    {o.menu && <div className="lom-menu" data-cut-part="Column menu" style={{left: F.x + 14, top: TOP + HEAD_H + TOOLS_H + TH_H + 2, width: 430}}>
      <header><b>Filter</b><span>Sort by:<Svg d="az" w={1.6}/><Svg d="za" w={1.6}/></span></header>
      <div className={`lom-search${o.menu.kw ? ' has-value' : ''}`} data-iq-target={`kw-${o.menu.col}`}><Svg d="search" w={1.8}/>{o.menu.kw || 'Search By Keyword'}</div>
      <footer><span className={`lom-apply${o.menu.kw ? ' is-ready' : ''}`} data-iq-target={`apply-${o.menu.col}`}>Apply</span><span className="lom-shut">Close</span></footer>
    </div>}
    {/* the toolbar's Group by menu, under its button */}
    {o.groupMenu && <GroupMenu value={o.group} options={H_GROUPS} target="board-group-"/>}
  </>;
}
// A Group by menu, under its toolbar's button (the web app's, components/UsageReport.jsx GroupMenu): `open` 0 to 1; its options say their names (`target` + the option)
function GroupMenu({open = 1, value, options, target}) {
  return <div className="lom-menu" data-cut-part="Group by menu" style={{left: F.x + 14, top: TOP + HEAD_H + TOOLS_H - 6, width: 330, opacity: open < 1 ? open : undefined, transform: open < 1 ? `translateY(${((1 - open) * -6).toFixed(2)}px) scale(${(0.96 + 0.04 * open).toFixed(4)})` : undefined}}>
    <header><b>Group by</b></header>
    <div className="lom-opts">{options.map(option => <span key={option} className="lom-opt" data-iq-target={`${target}${option}`}><i>{option === value && <Svg d="check" w={2.2}/>}</i>{option}</span>)}</div>
  </div>;
}

// ---- THE USAGE REPORT (components/UsageReport.jsx with the film's own tree, lib/liveOversightData.mjs `reportTree`): the tree as it is grouped; beside the names, the proof
// and when it was given. The header has the week (what the film outlines: date-range), the toolbar Group by and Gallery View (what the cursor presses).
// GALLERY VIEW, NEVER SCROLLED ("don't scroll down in mobile in dashboard since we have the vertical space"): the horizontal page opens a picture under each answer and then
// goes down through the week; here the first checkpoint's photos are seen at once, a day a picture with its day and who took it, in the order of the days. As the horizontal
// page goes down (`web.scroll`), a blue ring goes from day to day (`RING`: false: no ring, the pictures only) ----
const U_COLS = [['name', 490], ['proof', 110], ['date', 260]];
const U_LABELS = {name: 'Name', proof: 'Proof', date: 'Date & Time'}; // (the report's own column names: UsageReport.jsx, not exported)
const RING = true;
// the tree as rows: a group, then what it holds; `rails`: the lines of the groups a row is under that go on down past it
function treeRows(nodes, depth = 0, rails = [], out = []) {
  nodes.forEach((node, i) => {
    const more = i < nodes.length - 1;
    out.push({node, depth, rails, more});
    if (!node.leaf) treeRows(node.children, depth + 1, depth > 0 && more ? [...rails, centerOf(depth - 1)] : rails, out);
  });
  return out;
}
// what Gallery View shows: the groups down to the first one that holds answers (`path`), and that one's photos (`tiles`)
function galleryOf(nodes) {
  const path = [];
  let list = nodes, depth = 0, rails = [];
  while (list.length && !list[0].leaf) {
    const more = list.length > 1;
    path.push({node: list[0], depth, rails, more});
    if (depth > 0 && more) rails = [...rails, centerOf(depth - 1)];
    list = list[0].children; depth++;
  }
  return {path, tiles: list.filter(n => n.leaf && n.media.kind === 'photo')};
}
const TreeRow = ({r}) => (r.node.leaf
  ? <tr className="mcb-row is-item">
    <td className="is-name"><ItemName under={r.depth - 1} name={r.node.person} rails={r.rails}/></td>
    <td><div className="lom-cell is-center"><span className="lom-proof"><Svg d={r.node.media.kind === 'video' ? 'video' : 'photo'}/>1</span></div></td>
    <td><div className="lom-cell is-center lom-when">{r.node.date}</div></td>
  </tr>
  : <tr className={`mcb-row ${r.depth ? 'is-course' : 'is-person'}`}><td className="is-name" colSpan={U_COLS.length}><GroupName depth={r.depth} label={r.node.label} count={r.node.children.length} more={r.more} rails={r.rails}/></td></tr>);
const rowKey = r => (r.node.leaf ? `${r.node.person}-${r.node.date}-${r.node.checkpoint}` : `g${r.depth}-${r.node.label}`);
function Usage({u}) {
  const nodes = useMemo(() => reportTree(u.groupBy), [u.groupBy]);
  const rows = useMemo(() => treeRows(nodes), [nodes]), gallery = useMemo(() => galleryOf(nodes), [nodes]);
  const g = u.rows, n = gallery.tiles.length, day = RING && u.web.scroll > 0 && n ? Math.min(n - 1, Math.floor(u.web.scroll * n)) : -1;
  return <>
    <div className="lom-card" data-cut-part="Usage Report" style={cardAt}>
      <header className="mcb-top"><Logo/><b>Usage Report</b><span className="lom-range" data-iq-target="date-range">{RANGE}<Svg d="down"/></span></header>
      <div className="lom-tools">
        <span className={`lom-tool${u.menu > 0 ? ' is-open' : ''}`} data-iq-target="group-by"><Svg d="list"/>Group by: {u.groupBy}</span>
        <span className="lom-check" data-iq-target="gallery-view"><i className={u.web.gallery ? 'is-on' : undefined}>{u.web.gallery && <Svg d="check" w={2.6}/>}</i>Gallery View</span>
      </div>
      <table className="mcb-table mcb-head"><Cols cols={U_COLS}/>
        <thead><tr>{U_COLS.map(([key]) => <th key={key} className={key === 'name' ? 'is-name' : undefined}><div><span>{U_LABELS[key]}</span></div></th>)}</tr></thead>
      </table>
      <div className="lom-body" style={{height: FIT * ROW}}>
        {/* the tree (under the gallery once it is there: the gallery comes in over it, so the rows they share never dip) */}
        {g < 1 && <div className="lom-fill"><table className="mcb-table"><Cols cols={U_COLS}/><tbody>{rows.slice(0, FIT).map(r => <TreeRow key={rowKey(r)} r={r}/>)}</tbody></table></div>}
        {g > 0 && <div className="lom-fill" style={{opacity: g < 1 ? g : undefined}}>
          <table className="mcb-table"><Cols cols={U_COLS}/><tbody>{gallery.path.map(r => <TreeRow key={rowKey(r)} r={r}/>)}</tbody></table>
          <div className="lom-tiles">{gallery.tiles.map((leaf, i) => <div key={leaf.date} className={`lom-tile${i === day ? ' is-on' : ''}`}>
            <span className="lom-tile-photo" role="img" aria-label={leaf.media.alt || leaf.checkpoint} style={{backgroundImage: `url('${proofSrc(leaf.media.name)}')`}}/>
            <div className="lom-tile-cap"><b>{dayOf(leaf.date)}</b><span>{leaf.person}</span></div>
          </div>)}</div>
        </div>}
      </div>
    </div>
    {u.menu > 0 && <GroupMenu open={u.menu} value={u.groupBy} options={REPORT_GROUPS} target="group-"/>}
  </>;
}

// ---- the desktop a page is first seen on: the real page, whole (1600 px wide), on a monitor (the Team Board's card's own: .mcb-desk); `grow` 0 to 1: it grows and goes as
// the card comes. It says no page's name: nothing the film looks for is ever found in it ----
function Desk({op, grow, children}) {
  const w = F.w - 2 * DESK.bezel, k = w / BOARD.w;
  return <div className="mcb-desk lom-desk" data-cut-part="Desktop" style={{left: F.x, top: DESK.y, width: F.w, opacity: op, transform: `scale(${(1 + 0.45 * grow).toFixed(4)})`}}>
    <div className="mcb-screen" style={{width: w, height: Math.round(BOARD.h * k), borderWidth: DESK.bezel}}><div className="mcb-page" style={{transform: `scale(${k.toFixed(5)})`}}>{children}</div></div>
    <i className="mcb-stand" aria-hidden="true"/>
  </div>;
}

// ---- THE FILM'S ART IN THE MOBILE FILM, at the plan's second `t` (what each page shows is the plan's own `stateAt`: the horizontal film's) ----
export function MobilePages({cut, t}) {
  const s = cut.stateAt(t), B = cut.B, b = s.board, o = s.overview, u = s.usage;
  const since = at => (cut.since ? cut.since(t, at) : t - at); // the film's own seconds since a beat of the plan
  // the pages on: the one a click went to comes in as the one before goes (the horizontal film lays it over the old one; two cards of two heights cannot cover each other)
  const top = s.pages[s.pages.length - 1], under = s.pages.length > 1 ? s.pages[0] : null;
  const opOf = page => (top.page === page ? (under ? top.op : 1) : under && under.page === page ? 1 - top.op : 0);
  const ov = opOf('overview'), dataOp = opOf('data'), usageOp = opOf('usage');
  const history = !b.on;                                 // the Overview's view: Running until the click on History has done its work, History from then on
  const boardAge = since(B.board), boardIn = morphOf(boardAge, INTRO); // the Team Board: 0 while it is the desktop, 1 once it is the card
  const boardOp = history ? 0 : ov * (1 - o.drawer);     // the board's card goes as the mission's details come where it is
  const dataIn = morphOf(since(B.reports), DATA_INTRO);
  const reports = top.page !== 'overview';               // the navigation: the page a click went to is on from the click
  // the board's rows at this second (they change with the whole seconds and with the unit that is opened), each with its short name for the card
  const rows = useMemo(() => runRows(oversightRows(b.opened), {elapsed: b.elapsed}).map(row => (SHORT[row.id] ? {...row, short: SHORT[row.id]} : row)), [b.elapsed, b.opened]);
  // the Team Board's card: what the mobile frame says of it (the columns the film is about, when it outlines each: components/remotion/CutParts.jsx `boardOf`), with the
  // desktop counted from the second the board comes in (`INTRO` above)
  const frame = useCompactBoard(), compact = useMemo(() => ({keep: KEEP, events: null, ...frame, t, age: boardAge}), [frame, t, boardAge]);
  return <div className="lom">
    <Nav op={boardIn} reports={reports} history={history}/>
    {/* 1 to 8, and again between the Data Board and History · the Team Board, Running: the approved card (the board's window and page are the horizontal film's, so the
        card's own rules find them: CompactBoard.css); its rows unfold by the clock, it is never scrolled; the board's outlines are measured on it (`data-rc-layer`) */}
    {boardOp > 0.001 && <div className="lom-board" data-rc-lo="board" data-rc-layer="board" style={{top: SHIFT, opacity: boardOp < 1 ? boardOp : undefined}}>
      <CompactBoardContext.Provider value={compact}>
        <div className="iq2-report rc-lo-board" style={{left: 0, top: 0, width: BOARD.w, height: BOARD.h}}>
          <div className="iq2-report-page rc-lo-page" style={{height: BOARD.h}}>
            <div className="iq-ol-page"><OverviewBoard board="Team Board" view="Running" groupBy="Unit" tools="running" columns={BOARD_COLUMNS} rows={rows}/></div>
          </div>
        </div>
        <RowsFold open={b.fold.open} rows={b.fold.rows}/>
        <ListScroll scroll={b.scroll}/>
        <CardLook dip={b.dip} selected={b.selected}/>
      </CompactBoardContext.Provider>
    </div>}
    {/* 8 to 12 · the mission's details where the board's card was, and its photo and video viewer over them */}
    {ov > 0.001 && o.drawer > 0.001 && <div className="lom-layer" data-rc-lo="overview">
      <Details op={ov * o.drawer} pop={o.drawer}/>
      {o.viewer.in > 0 && <Viewer viewer={o.viewer} op={ov * Math.min(1, o.viewer.in * 1.4)}/>}
    </div>}
    {/* 14 to 16 · History: the Team Board's other view, its card where the Running one was */}
    {history && ov > 0.001 && <div className="lom-layer" data-rc-lo="overview" style={{opacity: ov < 1 ? ov : undefined}}><History o={o}/></div>}
    {/* 12, 13 · the Data Board: its card (before its desktop in the page), then the desktop it is first seen on */}
    {dataOp > 0.001 && dataIn > 0 && <div className="lom-layer" data-rc-lo="data"><DataCard op={dataOp * dataIn} pop={dataIn}/></div>}
    {dataOp > 0.001 && dataIn < 1 && <Desk op={dataOp * (1 - dataIn)} grow={dataIn}><div className="iq-ol-page"><DataReport/></div></Desk>}
    {/* 17 to 19 · the Usage Report */}
    {usageOp > 0.001 && <div className="lom-layer" data-rc-lo="usage" style={{opacity: usageOp < 1 ? usageOp : undefined}}><Usage u={u}/></div>}
  </div>;
}
