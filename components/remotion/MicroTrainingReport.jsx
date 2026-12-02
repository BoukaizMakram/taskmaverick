'use client';
// TRAINING INNOVATION'S REPORT (the user, 2026-11-28: "the report should be from Training records can be readily retrieved, over any time period. also make sure to show multiple
// levels, with different search types and group by like we have in all videos operations"; written, NOT run in a browser, looked at or played). The film's scenes 15 to 17 are
// this one page, set by lib/remotion/microTrainingCut.mjs as a function of the time (`stateAt(t).reports.report`, its numbers: `REPORT_DATA`):
//   TrainingReport      the web app's Data Board (the report's page, with the pieces every Data Board has: components/DataReport.jsx), edge to edge over the band:
//                         - MULTIPLE LEVELS, as Reporting & AI's film opens its report (components/sections/ReportingStage.jsx): the location, its team, the person, his lesson, each
//                           opened by the cursor (`r.open`: how far, 0 to 1), its rows coming in one after the other (`r.rows`); under the lesson, a row each time he took it, with
//                           when and how long (the Data Board's own inner table)
//                         - GROUP BY, as Live Oversight's film has it: the toolbar's button and its menu (components/UsageReport.jsx `GroupMenu`); picked, the list is the lessons
//                           (`r.swap`: the list fades out and comes back grouped)
//                         - SEARCH: the Name column's dots open its menu (`ReportMenu`, over the page), a keyword is typed, Apply: the list is that person's lessons and a Table
//                           Filter line says so (`r.filtered`)
//   ReportMenu          the Name column's menu, in the film's layer over the art, put under that column's dots where the picture has them (measured each frame)
//   TrainingReportCard  the mobile film's smaller report (the desktop first, then a card: components/remotion/TrainingDataCompact.jsx's shell and rows), the same data, the
//                       same names for what the film presses and outlines
// What the film presses and outlines (the page's layer is "report"): range, open-unit, open-team, open-person, open-lesson, col-performed, col-duration, group-by,
// group-<option>, lesson-low, name-dots, lessons-block; in the menu's layer ("rmenu"): kw-name, apply-name.
import {useLayoutEffect, useRef} from 'react';
import {Icon, Sidebar, NAV, HEAD, Toggle, Pct} from '../DataReport';
import {GroupMenu} from '../UsageReport';
import {Shell} from './TrainingDataCompact';
import {COMPACT} from './CompactBoard';
import {boxOn} from './CutParts';
import {CUT_W, OUT, clamp} from '@/lib/remotion/cutCore.mjs';
import {REPORT_DATA as D} from '@/lib/remotion/microTrainingCut.mjs';

const pct = (closed, posted) => (closed / posted) * 100;
const far = v => (v === true ? 1 : !v ? 0 : Math.min(1, Math.max(0, v)));
const TOTAL = [D.units.reduce((n, u) => n + u[3], 0), D.units.reduce((n, u) => n + u[2], 0)]; // closed, posted: the whole report
const MINE = [D.mine.reduce((n, u) => n + u[3], 0), D.mine.reduce((n, u) => n + u[2], 0)];    // the searched person's
const totalText = ([closed, posted]) => `${closed} of ${posted} / ${pct(closed, posted).toFixed(1).replace(/\.0$/, '')}%`;
// which list is shown, and how much of it is seen: each change of list fades it out and in (0 at the middle of the change)
const viewOf = r => { const swap = far(r.swap), filt = far(r.filtered); return {view: filt >= 0.5 ? 'mine' : swap >= 0.5 ? 'lessons' : 'tree', op: Math.abs(2 * swap - 1) * Math.abs(2 * filt - 1)}; };

const Reveal = ({open, children}) => { const v = far(open); return <div className="iq2-reveal" style={{gridTemplateRows: `${v}fr`, opacity: v, visibility: v > 0 ? 'visible' : 'hidden'}}><div>{children}</div></div>; };
const Block = ({id, children}) => <div data-iq-target={id} className="sec-block">{children}</div>;
// the rows of a block coming in one after the other as it opens (`rows` 0 to 1, by the clock): Reporting & AI's film's way
function RowsIn({root, block, rows, sel = ':scope > .sec-block > .iq-dr-row'}) {
  useLayoutEffect(() => {
    const box = root.current?.querySelector(`[data-iq-target="${block}"]`);
    if (!box) return;
    const list = [...box.querySelectorAll(sel)], gap = Math.min(0.12, 0.5 / Math.max(1, list.length - 1));
    list.forEach((row, i) => {
      const q = clamp((rows - 0.04 - i * gap) / 0.42);
      row.style.opacity = q < 1 ? OUT(q).toFixed(3) : '';
      row.style.transform = q < 1 ? `translateY(${((1 - OUT(q)) * 12).toFixed(2)}px)` : '';
    });
  });
  return null;
}
// a group's row (the Data Board's own, components/DataReport.jsx `GroupRow`, with a name on its toggle: what the cursor presses)
const Group = ({depth, index, row, open, position, target}) => <div className={`iq-dr-row is-group depth-${depth}`}>
  <span><span className="sec-td-toggle" data-iq-target={target}><Toggle open={open}/></span><em>{index}.</em><b>{row[0]}</b><small>{row[1]}</small></span><span/>
  <span className="is-num">{row[2]}</span><span className="is-num">{row[3]}</span><span><Pct pct={pct(row[3], row[2])}/></span><span>{position && <i className="iq-dr-chip">{position}</i>}</span><span/><span/><span/><span/>
</div>;
// each time the lesson was taken: when, how long (the Data Board's inner table; its columns are this film's: .rc-wm-records). The two boxes are what the film outlines
const RECORD_COLS = [300, 210, 150, 140, 150];
function Records() {
  return <div className="iq-dr-statements rc-wm-records" data-iq-target="records-block">
    <div className="iq-dr-st-head">{D.recordHead.map(h => <span key={h}>{h}</span>)}</div>
    {D.records.map((r, i) => <div className="iq-dr-st-row" key={r.at}>
      <span className="iq-dr-st-text">{i + 1}. {r.name}</span>
      <span className="is-center"><em>{r.at}</em></span>
      <span className="is-center"><b>{r.duration}</b></span>
      <span className="is-center"><i className="iq-dr-chip">{r.result}</i></span>
      <span className="is-center"><em>{r.language}</em></span>
    </div>)}
    <i className="rc-wm-col" data-iq-target="col-performed" style={{left: RECORD_COLS[0], width: RECORD_COLS[1]}}/>
    <i className="rc-wm-col" data-iq-target="col-duration" style={{left: RECORD_COLS[0] + RECORD_COLS[1], width: RECORD_COLS[2]}}/>
  </div>;
}
// the report by unit: the first of each level opens to the next
function Tree({o}) {
  return <Block id="units-block">
    <Block id="unit-0">
      <Group depth={0} index={1} row={D.units[0]} open={o[0] > 0} target="open-unit"/>
      <Reveal open={o[0]}><Block id="teams-block">{D.teams.map((team, i) => <Block key={team[0]} id={`team-${i}`}>
        <Group depth={1} index={i + 1} row={team} open={i === 0 && o[1] > 0} target={i === 0 ? 'open-team' : undefined}/>
        {i === 0 && <Reveal open={o[1]}><Block id="people-block">{D.people.map((person, j) => <Block key={person[0]} id={`person-${j}`}>
          <Group depth={2} index={j + 1} row={person} open={j === 0 && o[2] > 0} position="Staff" target={j === 0 ? 'open-person' : undefined}/>
          {j === 0 && <Reveal open={o[2]}><Block id="missions-block">{D.lessons.map(([name, type, posted, closed], k) => <Block key={name} id={`mission-${k}`}>
            <div className={`iq-dr-row is-mission${k === 0 && o[3] > 0 ? ' is-expanded' : ''}`}><span>{k === 0 && o[3] > 0 ? <Toggle/> : <i className="iq-dr-branch"/>}<em>{k + 1}.</em><b data-iq-target={k === 0 ? 'open-lesson' : undefined}>{name}</b><small>{posted}</small></span><span/>
              <span className="is-num">{posted}</span><span className="is-num">{closed}</span><span><Pct pct={pct(closed, posted)}/></span><span/><span>{type}</span><span>Training</span><span/><span>{D.course}</span></div>
            {k === 0 && <Reveal open={o[3]}><Records/></Reveal>}
          </Block>)}</Block></Reveal>}
        </Block>)}</Block></Reveal>}
      </Block>)}</Block></Reveal>
    </Block>
    {D.units.slice(1).map((unit, i) => <Block key={unit[0]} id={`unit-${i + 1}`}><Group depth={0} index={i + 2} row={unit} open={false}/></Block>)}
  </Block>;
}
// the report by mission: the lessons (the one fewer people close is `lesson-low`); searched: one person's
const lowOf = rows => rows.findIndex(l => pct(l[3], l[2]) < 80);
// (grouped by mission, `open` > 0: the film's lesson, `D.openLesson`, opens to EVERY PERSON WHO PERFORMED IT, `performers-block`, its toggle `open-mission`; the user, 2026-11-28:
// "u can group by mission, within each u see different performers and show them")
function Lessons({rows, open = 0}) {
  const low = lowOf(rows), at = open > 0 ? rows.findIndex(l => l[0] === D.openLesson) : -1;
  return <Block id="lessons-block">{rows.map((l, i) => <Block key={l[0]} id={i === at ? 'mission-open' : i === low ? 'lesson-low' : `lesson-${i}`}>
    <Group depth={0} index={i + 1} row={l} open={i === at} target={l[0] === D.openLesson ? 'open-mission' : undefined}/>
    {i === at && <Reveal open={open}><Block id="performers-block">{D.performers.map((p, j) => <Block key={p[0]} id={`performer-${j}`}><Group depth={1} index={j + 1} row={p} open={false} position="Staff"/></Block>)}</Block></Reveal>}
  </Block>)}</Block>;
}

// `r`: the plan's `reports.report` ({op, open, rows, group, groupMenu, swap, lessonRows, filtered, mineRows}); `bare` {w, h}: the page's window, edge to edge
export function TrainingReport({r, bare}) {
  const root = useRef(null), {view, op} = viewOf(r), dots = i => (i === 0 ? <span data-iq-target="name-dots" style={{display: 'inline-flex'}}><Icon name="dots"/></span> : <Icon name="dots"/>);
  return <div ref={root} className="iq2-report rc-lo-board" data-cut-part="Board" style={{left: 0, top: 0, width: bare.w, height: bare.h, opacity: r.op != null && r.op < 1 ? r.op : undefined}}>
    <div className="iq2-report-page rc-lo-page" style={{transform: 'translateX(0px)', height: bare.h}}><div className="iq-ol-page">
      <div className="iq-ur iq-dr sec-td" aria-label="Taskmaverick web: Training Summary">
        <header className="iq-ur-topbar"><img src="/logo.svg" alt="taskmaverick"/><nav>{NAV.map(n => <span key={n} className={n === 'Reports' ? 'is-active' : undefined}>{n}</span>)}</nav><div><Icon name="bell"/><Icon name="gear"/><span className="iq-ur-avatar">JM</span></div></header>
        <div className="iq-ur-page"><Sidebar/>
          <main className="iq-ur-main">
            <div className="iq-ur-head"><b>{D.title}</b><span className="iq-ur-link">Show Details</span><span className="iq-ur-range iq-dr-hours"><Icon name="clock"/>12 AM - 12 AM</span><span className="iq-ur-range iq-dr-range" data-iq-target="range">{D.range}<Icon name="chev"/></span><span className="iq-ur-btn iq-dr-btn-muted">Update Default View</span><span className="iq-ur-btn is-primary">Save To My View</span></div>
            <div className="iq-ur-tools"><span><Icon name="view" className="iq-ur-ic is-blue"/>My View:Default</span>
              <span className={`iq-ur-group${r.groupMenu > 0 ? ' is-open' : ''}`} data-iq-target="group-by"><Icon name="group"/>Group by: {r.group}{r.groupMenu > 0 && <GroupMenu open={r.groupMenu} value={r.group} options={D.groups} target="group-"/>}</span>
              <span><Icon name="expand"/>Expand/Collapse</span><span className="iq-ur-gallery"><i className="iq-ur-checkbox"/>Daily Distribution</span><span className="iq-ur-icons"><Icon name="gear"/><Icon name="cloud"/><Icon name="mail"/><Icon name="sync"/></span></div>
            <div className="iq-ur-summary"><span>Total Closed: {totalText(view === 'mine' ? MINE : TOTAL)}</span><span className="iq-ur-pill"><i><Icon name="team"/></i>Team <b>0 of 0 / 0%</b></span><span className="iq-ur-pill is-active"><i><Icon name="person"/></i>Personal <b>{totalText(view === 'mine' ? MINE : TOTAL)}</b></span></div>
            {view === 'mine' && <div className="iq-ur-filters" style={{opacity: op}}>Table Filter: <span>Name</span><em>{D.search} ×</em><u>Clear All</u></div>}
            <div className="iq-dr-table sec-table">
              <div className="iq-dr-row is-head">{HEAD.map((h, i) => <span key={h}>{h}{dots(i)}</span>)}</div>
              <div className="sec-scroll"><div className="iq-dr-body" style={{opacity: op < 1 ? op.toFixed(3) : undefined}}>
                {view === 'tree' ? <Tree o={r.open}/> : <Lessons rows={view === 'mine' ? D.mine : D.byLesson} open={view === 'lessons' ? (r.missionOpen ?? 0) : 0}/>}
              </div></div>
            </div>
          </main>
        </div>
      </div>
    </div></div>
    {view === 'tree' ? <>
      <RowsIn root={root} block="teams-block" rows={r.rows[0]}/><RowsIn root={root} block="people-block" rows={r.rows[1]}/><RowsIn root={root} block="missions-block" rows={r.rows[2]}/>
      <RowsIn root={root} block="records-block" rows={r.rows[3]} sel=":scope > .iq-dr-st-row"/>
    </> : <><RowsIn root={root} block="lessons-block" rows={view === 'mine' ? r.mineRows : r.lessonRows}/>{view === 'lessons' && <RowsIn root={root} block="performers-block" rows={r.performerRows ?? 0}/>}</>}
  </div>;
}

// ---- the Name column's menu (the product's: a column's dots open View Options, its filter with Sort by and Search By Keyword, Apply, Close: components/OverviewScene.jsx
// `ColumnMenu`), over the page, its right edge under the dots. `m` {op, kw (what is typed so far), typing, pressed (Apply)}; `big`: how many times bigger (the mobile film's) ----
const MENU_W = 300;
export function ReportMenu({m, stage, big = 1, min = null}) { // (`min`: the picture's x the menu never goes left of, the mobile film's stage)
  const me = useRef(null);
  useLayoutEffect(() => {
    const el = me.current, at = stage.current?.querySelector('[data-rc-layer="report"] [data-iq-target="name-dots"]');
    if (!el) return;
    if (!at) { el.style.visibility = 'hidden'; return; }
    const S = stage.current.getBoundingClientRect(), k = S.width / CUT_W || 1, b = boxOn(at, S, k);
    el.style.visibility = '';
    // (the menu is drawn `big` times its size about its top RIGHT corner, so its own box stands with its right edge under the dots whatever `big` is; it stood
    // `MENU_W * (big - 1)` too far left, and in the mobile film, 1.7 times as big, it was cut by the picture's left edge: seen on the frames, 2026-12-01. And it is kept
    // inside the picture: never further left than `min`)
    const left = b.x + b.w + 8 - MENU_W;
    el.style.left = `${Math.max(left, min == null ? -Infinity : min + MENU_W * (big - 1)).toFixed(1)}px`;
    el.style.top = `${(b.y + b.h + 12).toFixed(1)}px`;
  });
  return <div ref={me} className="rc-wm-cm" data-rc-layer="rmenu" data-cut-part="Column menu" style={{width: MENU_W, opacity: m.op, transform: `translateY(${((1 - m.op) * -6).toFixed(2)}px) scale(${big})`}}>
    <div className="rc-wm-cm-view">View Options<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l7 6-7 6z" fill="currentColor"/></svg></div>
    <div className="rc-wm-cm-filter"><b>Filter</b><span>Sort by:<i>A-Z</i><i>Z-A</i></span></div>
    <div className={`rc-wm-cm-search${m.kw ? ' has-value' : ''}`} data-iq-target="kw-name"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14M20 20l-4-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/></svg><span>{m.kw || 'Search By Keyword'}</span>{m.typing && <u aria-hidden="true"/>}</div>
    <footer><span className={`rc-wm-cm-apply${m.kw ? ' is-ready' : ''}${m.pressed ? ' is-pressed' : ''}`} data-iq-target="apply-name">Apply</span><span className="rc-wm-cm-close">Close</span></footer>
  </div>;
}

// ---- THE MOBILE FILM'S REPORT: the desktop first (the page itself, `children`), then a card with what the film is about: the names and three columns (Posted, Closed,
// Closed %), the levels opening under one another, the lesson's records as rows of their own (Performed At, Duration), the dates and Group by on a line over the table. The
// same data, and the same names for what is pressed and outlined, so the plan is the horizontal film's. `hold`: how long the desktop is seen ----
const LIST_H = COMPACT.rows * (COMPACT.row + 1), CARD_COLS = '400px 140px 140px 180px', RECORD_CARD = [330, 330, 200];
const IN = [0, 30, 60, 90]; // a level's rows start this much further in
function CardRow({row, depth, open, target, kind = 'group', name = null}) {
  return <div className={`tdc-row is-${kind}`}>
    <span style={{paddingLeft: 18 + IN[depth]}}>{kind === 'group' ? <span className="tdc-toggle" data-iq-target={target}><Toggle open={open}/></span> : <i className="tdc-branch" aria-hidden="true"/>}<b className="tdc-name" data-iq-target={name}>{row[0]}</b><small>{row[1]}</small></span>
    <span className="is-num">{row[2]}</span><span className="is-num">{row[3]}</span><span><Pct pct={pct(row[3], row[2])}/></span>
  </div>;
}
const Fold = ({open, rows, id, children}) => { const v = far(open); return <div className="tdc-reveal" data-iq-target={id} style={{height: `${(v * rows * (COMPACT.row + 1)).toFixed(2)}px`, opacity: v, visibility: v > 0 ? 'visible' : 'hidden'}}>{children}</div>; };
function CardTree({o}) {
  const records = D.records.length + 1, lessons = D.lessons.length + far(o[3]) * records, people = D.people.length + far(o[2]) * lessons, teams = D.teams.length + far(o[1]) * people;
  return <div data-iq-target="units-block">
    <CardRow row={D.units[0]} depth={0} open={o[0] > 0} target="open-unit"/>
    <Fold open={o[0]} rows={teams} id="teams-block">{D.teams.map((team, i) => <div key={team[0]}>
      <CardRow row={team} depth={1} open={i === 0 && o[1] > 0} target={i === 0 ? 'open-team' : undefined}/>
      {i === 0 && <Fold open={o[1]} rows={people} id="people-block">{D.people.map((person, j) => <div key={person[0]}>
        <CardRow row={person} depth={2} open={j === 0 && o[2] > 0} target={j === 0 ? 'open-person' : undefined}/>
        {j === 0 && <Fold open={o[2]} rows={lessons} id="missions-block">{D.lessons.map(([name, , posted, closed], k) => <div key={name}>
          <CardRow row={[name, posted, posted, closed]} depth={3} kind="training" name={k === 0 ? 'open-lesson' : undefined}/>
          {k === 0 && <Fold open={o[3]} rows={records}><div className="rc-wm-cardrecords" data-iq-target="records-block" style={{'--tdc-cols': RECORD_CARD.map(w => `${w}px`).join(' ')}}>
            <div className="tdc-row is-head is-sub">{['Record', 'Performed At', 'Duration'].map(h => <span key={h}>{h}</span>)}</div>
            {D.records.map((rec, n) => <div className="tdc-row is-record" key={rec.at}><span>{n + 1}. {rec.name}</span><span>{rec.at}</span><span>{rec.duration}</span></div>)}
            <i className="rc-wm-col" data-iq-target="col-performed" style={{left: RECORD_CARD[0], width: RECORD_CARD[1]}}/>
            <i className="rc-wm-col" data-iq-target="col-duration" style={{left: RECORD_CARD[0] + RECORD_CARD[1], width: RECORD_CARD[2]}}/>
          </div></Fold>}
        </div>)}</Fold>}
      </div>)}</Fold>}
    </div>)}</Fold>
    {D.units.slice(1).map(unit => <CardRow key={unit[0]} row={unit} depth={0} open={false}/>)}
  </div>;
}
export function TrainingReportCard({r, hold, children}) {
  const {view, op} = viewOf(r), rows = view === 'mine' ? D.mine : D.byLesson, low = lowOf(rows);
  return <Shell age={r.since} hold={hold} op={r.op} title={D.title} desk={children}>
    <div className="rc-wm-cardbar">
      <span data-iq-target="range">{D.range}</span>
      <span className={`rc-wm-cardgroup${r.groupMenu > 0 ? ' is-open' : ''}`} data-iq-target="group-by">Group by: {r.group}{r.groupMenu > 0 && <span className="rc-wm-cardmenu"><GroupMenu open={r.groupMenu} value={r.group} options={D.groups} target="group-"/></span>}</span>
      {view === 'mine' && <em style={{opacity: op}}>{D.search} ×</em>}
    </div>
    <div className="tdc-table is-report" style={{'--tdc-cols': CARD_COLS}}>
      <div className="tdc-row is-head">{[HEAD[0], HEAD[2], HEAD[3], HEAD[4]].map((h, i) => <span key={h}>{h}<i aria-hidden="true" data-iq-target={i === 0 ? 'name-dots' : undefined}>⋮</i></span>)}</div>
      <div className="tdc-list sec-scroll" style={{maxHeight: LIST_H, opacity: op < 1 ? op.toFixed(3) : undefined}}>
        {view === 'tree' ? <CardTree o={r.open}/> : <div data-iq-target="lessons-block">{rows.map((l, i) => { const opened = view === 'lessons' && l[0] === D.openLesson;
          return <div key={l[0]} data-iq-target={opened ? 'mission-open' : i === low ? 'lesson-low' : undefined}><CardRow row={l} depth={0} open={opened && (r.missionOpen ?? 0) > 0} target={opened ? 'open-mission' : undefined}/>
            {opened && <Fold open={r.missionOpen ?? 0} rows={D.performers.length}><div data-iq-target="performers-block">{D.performers.map(p => <CardRow key={p[0]} row={p} depth={1} open={false}/>)}</div></Fold>}</div>; })}</div>}
      </div>
    </div>
  </Shell>;
}
