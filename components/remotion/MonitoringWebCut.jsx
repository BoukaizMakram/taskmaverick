'use client';
// Monitoring Live, a website video: a Remotion composition (1600 x 900 drawn, scaled to the video's size) made of the product's own pieces, each set by
// lib/remotion/monitoringWebCut.mjs as a function of the time (the script, the scenes and WHOSE WAY each is: the top of that file). The user, 2026-12-05: "do all the videos
// from Risk Prevention to Knowledge Continuity, and put them in website".
// Props (Remotion's input props): `words`, the words retyped ({key: text}, lib/remotion/cutWords.mjs), `hide`, the key of the text being retyped, `layout` ('narrator': the
// narrator's film; 'narrator-motion': the motion look), `captions` (what the voice says at the bottom of the picture, as every film takes it).
// The frame, the title, the band, the cursor, the outlines are every cut's (CutParts.jsx). The pieces:
//   - THE WEB APP'S PAGES, edge to edge over the band, one over the other as the cursor goes from one to the next (`Page`): the Overview's board (MonitoringStage
//     `OverviewBoard`, the board every dashboard film draws, with this film's rows: four boards on the same page, `Board`; its columns are outlined whole by BoardParts
//     `BoardMarks`), Risk & Liability's report HR Survey Records (RiskStage in its `bare` way), Live Oversight's Usage Report with this film's own rows under it (`ReportRows`:
//     the organization level by level, then the mission's record: the product's STATEMENTS table, its pictures, a training, a ticket)
//   - 7 · THE PHONE AT THE HISTORY'S RIGHT, over the page (`HistoryPhone`: SectionParts `Device` round a PhoneShell, its board the six closed missions; each mission opens
//     in it at its word with its content: a Media mission is the product's `LessonMission`, the others the sections' `Panel` in a `.rc-sp-inphone` box, as wide as the
//     phone's screen), and that mission's row picked on the board (the user, 2026-12-06). Not in the mobile film
//   - what is not the product is DRAWN (MonitoringWebMotion.jsx): the six reasons (`ValueCards`), the old way (`OldWay`), the live dashboard beside the tablet (`LiveFeed`:
//     a row a mission, `feedRows`: the tablet's own names and timers)
//   - THE TEAM'S TABLET AT WORK (Training Innovation's: MotionBoard `MotionTablet`, the team at its left, SectionParts `Crew`), the dashboard at its right
// THE MOBILE FILM (a vertical picture, `isMobile(useVideoConfig())`) is laid out HERE in the mobile stage (`MobileBox`: the camera looks at that box and never moves): the
// Overview's board draws its own smaller card (CompactBoard), the records theirs (RiskRecordsCard), the report a card of this film's (`ReportCard`: the same tree, rows made
// for that picture, never scrolled); the six reasons two by two under the deck; the tablet across the stage, its team on its bezel, the dashboard UNDER it.
// THE MOTION LOOK (the layout 'narrator-motion'; the horizontal film only): the frame is CutParts' `MotionFrame`; here two drawn scenes more (`MotionPulse` round the title,
// `MotionLive` for line 2). Classes of its own: .rc-ml-* (MonitoringWebCut.css), .rc-mlm-* (the drawn scenes).
import {useLayoutEffect, useMemo, useRef} from 'react';
import {Img, useCurrentFrame, useVideoConfig} from 'remotion';
import {CutFrame, MobileBox} from './CutParts';
import {Crew, Device, Layer, LessonMission} from './SectionParts';
import {MotionTablet, running} from './MotionBoard';
import {BoardMarks, ListScroll, RowsFold} from './BoardParts';
import {RiskRecordsCard} from './RiskRecordsCard';                    // (the mobile film's card of Risk & Liability's report)
import {LiveFeed, MotionLive, MotionPulse, OldWay, ValueCards} from './MonitoringWebMotion';
import UsageReport, {Icon as UrIcon, Toggle as UrToggle} from '../UsageReport'; // (Live Oversight's Usage Report page, with this film's own rows under it)
import {OverviewBoard, runRows} from '../sections/MonitoringStage';
import RiskStage from '../sections/RiskStage';
import {LEARNING_MISSIONS} from '../sections/LearningStage';         // (the team board's missions: Training Innovation's tablet)
import {AVATAR} from '../sections/parts';
import {Panel, Question} from '../sections/trainingParts';            // (an opened mission, as the Training films draw one in a phone: Reactive Training's audit and survey)
import PhoneShell from '../PhoneShell';
import MissionChip from '../MissionChip';
import {BOARD, BOARDS, HIST_PHONE, OLD_TEAM, OPENED, REPORT, RISK, TABLET_POST, TABLET_TITLES, TABLET_WORK, boardRows, makeMonitoringWebCut} from '@/lib/remotion/monitoringWebCut.mjs';
import {clamp, clock} from '@/lib/remotion/cutCore.mjs';
import {TABLET as TABLET_PX} from '@/lib/remotion/efficiencyCut.mjs'; // (the tablet as the site draws it: its box and its frame in it)
import {MOBILE, isMobile} from '@/lib/remotion/mobileCore.mjs';
import {IN_PHONE} from '@/lib/remotion/sectionCore.mjs';           // (a section's panel inside the phone's screen)
import {layerMotion} from '@/lib/remotion/motionCore.mjs';
import '../EfficiencyStoryDemo.css';       // (the films' shared pieces the sections' art leans on, as Training Innovation's film imports them)
import '../ImprovedQualityDemo.css';       // .iq-ur-*: the Usage Report
import '../ImprovedQualityV2Demo.css';     // .iq2-report (the web window)
import '../LiveOversightDemo.css';
import '../EfficiencyV2Demo.css';
import '../web/web.css';
import '../sections/sections.css';
import '../sections/sectionStyles';
import './OversightCut.css';               // .rc-lo-board, .rc-lo-page: a web page edge to edge
import './OversightOwn.css';
import './QualityCut.css';                 // .rc-iq-tablet: the tablet's frame
import './CompactBoard.css';               // .mcb-*: the mobile film's cards
import './MonitoringWebCut.css';

// ---- where things stand ----
const F = MOBILE.frame;
// the tablet: in the horizontal film a little to the left of the room's middle, its team at its left and the dashboard at its right; in the mobile film across the stage, at its
// top, the dashboard under it. `u`: a px of the board's 1000; `fx`, `fy`: its frame's corner
const DESK_TAB = {x: 158, y: 18, w: 1000};
const MOB_TAB = (() => { const tw = F.w * TABLET_PX.w / TABLET_PX.frame.w, tk = tw / TABLET_PX.w; return {x: F.x - TABLET_PX.frame.x * tk, y: F.y + 26 - TABLET_PX.frame.y * tk, w: tw}; })();
const frameOf = tab => { const k = tab.w / TABLET_PX.w; return {x: tab.x + TABLET_PX.frame.x * k, y: tab.y + TABLET_PX.frame.y * k, w: TABLET_PX.frame.w * k, h: TABLET_PX.frame.h * k}; };
// the live dashboard: at the tablet's right, AS TALL AS ITS FRAME; the mobile film: under the tablet, down to the stage's end
const FEED_AT = (() => { const d = frameOf(DESK_TAB), m = frameOf(MOB_TAB); return {desk: {x: d.x + d.w + 34, y: d.y, w: Math.min(430, 1600 - (d.x + d.w + 34) - 26), h: d.h},
  mobile: {x: F.x + 40, y: m.y + m.h + 30, w: F.w - 80, h: F.y + F.h - (m.y + m.h + 30) - 2}}; })();
// where a move of the team ends on the board (a row of the dashboard flies in from there): the Claimed column's rows, then Closed's first
const landOf = tab => { const f = frameOf(tab), u = f.w / 1000; return i => ({x: f.x + (i < 3 ? 0.5 : 0.83) * f.w, y: f.y + (220 + 116 * [0, 1, 2, 0][i]) * u}); };

// ---- 2 to 7 · THE OVERVIEW: the board its sentence is about, with this film's rows (their timers `elapsed` s on); the location the cursor opens unfolds (`RowsFold`); a
// board that takes another's place on the page (a tab pressed) is there at once with its rows, and THE TABLE OF THE BOARD BEFORE goes over it (`old`: that board drawn again
// over the page, only its table seen, `--ml-swap` of the way gone: MonitoringWebCut.css): never an empty table. The mobile film: the board draws its own smaller card ----
// 7 · THE WHOLE RIGHT SIDE OF THE PAGE, DIMMED (the user, 2026-12-06: "add the other columns behind the phone just dim down what's next to phone", then, of a veil that
// started at the table's header: "dim the whole right side even up"): a dark veil over the page from `x` (where Duration ends) to its right edge, FROM THE PAGE'S TOP
// (its bars too) down to its bottom; `op`: how far it is there (it comes with the phone and has gone as Reports is pressed)
const SideDim = ({x, op}) => <i className="rc-ml-dim" aria-hidden="true" style={{left: x, opacity: op.toFixed(3)}}/>;
function Board({b, old = false}) {
  const spec = BOARDS[b.key], mobile = isMobile(useVideoConfig());
  const rows = useMemo(() => runRows(boardRows(b.key, b.opened), {elapsed: b.elapsed}), [b.key, b.opened, b.elapsed]);
  // (`spec.wide`: the History's eleven columns, the mobile film's: its card picks from them; the horizontal film's History has five. `b.picked`: the row of the mission that
  // is open in the phone, in the product's picked-row tint: its cells, by the row's own name. 2026-12-06: the History has its other columns after the five, to the page's
// right edge, dimmed from `spec.dim` on: `SideDim`)
  const columns = mobile ? spec.wide ?? spec.columns : spec.columns, narrow = columns.reduce((sum, [, w]) => sum + w, 0) < BOARD.w; // (`is-narrow`: a table of fewer columns than the page is wide stands at the left at its own width, the page's room at its right empty: the History's five columns, for the phone)
  return <div className={`iq2-report rc-lo-board rc-ml-board${old ? ' is-old' : ''}${narrow ? ' is-narrow' : ''}`} data-cut-part={old ? undefined : 'Board'} aria-hidden={old || undefined} style={{left: 0, top: 0, width: BOARD.w, height: BOARD.h, '--ml-swap': b.swap.toFixed(3)}}>
    {b.picked && !old && !mobile ? <style>{`.rc-ml-board:not(.is-old) .iq-ow tr.ow-data-row[data-sec-row="${b.picked}"] > td { background:#fde9d7; border-bottom-color:#f3cfae; }`}</style> : null}
    <div className="iq2-report-page rc-lo-page" style={{height: BOARD.h}}>
      <div className="iq-ol-page"><OverviewBoard board={spec.board} view={spec.view} groupBy={spec.groupBy} tools={spec.tools} columns={columns} rows={rows} range={spec.range}/></div>
      <RowsFold open={b.fold.open} rows={b.fold.rows}/>
      <ListScroll scroll={b.scroll}/>
    </div>
    {spec.dim && !old && !mobile && b.dim > 0.001 ? <SideDim x={spec.dim} op={b.dim}/> : null}
  </div>;
}

// ---- 7 · THE PHONE AT THE HISTORY'S RIGHT (the user, 2026-12-06: "on the right of the board in empty space show a phone with each mission opens up when mentioning it
// with content"): the product's phone over the page (`HIST_PHONE`), its board the day's six closed missions under Closed (gray pills, both timers frozen, who closed each);
// `ph.now`: the nth of `OPENED` that is open in it, `ph.open` how far it has come (the one before is under it until it is there: one screen at a time). Every screen is the
// product's own: a Media mission `LessonMission` (its lessons on one page: its summary, its video, its text), the others the sections' `Panel` as wide as the phone's
// screen (`IN_PHONE`), their steps answered; the header says the TYPE; CLOSED: gray pill, the footer Closed; the times, the name and the person are the board's row's ----
const PHONE_TABS = [{label: 'Open - 0'}, {label: 'Claimed - 0'}, {label: `Closed - ${OPENED.length}`, active: true}];
const IN_SCREEN = {scale: IN_PHONE.scale, left: IN_PHONE.left, top: IN_PHONE.top, height: IN_PHONE.height};
function Opened({m, op}) {
  if (m.kind === 'Media') return <LessonMission m={{op, onePage: true, heading: m.kind, state: 'closed', exec: m.exec, pill: m.timer, title: m.title, description: m.description, lessons: m.lessons, language: null}}/>;
  return <div className="rc-sp-inphone" style={op < 1 ? {opacity: op.toFixed(3), transform: `translateX(${((1 - op) * 26).toFixed(2)}px)`} : undefined}>
    <Panel heading={m.kind} kind={m.kind} points={m.points} title={m.title} location={m.where} who={m.who} date={m.opened} exec={m.exec} timer={m.timer} tone="gray" brief={m.brief}
      footer={{label: 'Closed', target: 'closed', tone: 'closed'}} expand={1} name={`${m.kind} opened`} {...IN_SCREEN}>
      {(m.questions ?? []).map(([id, q, options = m.options, kind = 'pair'], i) => <Question key={id} id={id} n={i + 1} q={q} kind={kind} options={options} answer={0}/>)}
    </Panel>
  </div>;
}
function HistoryPhone({ph}) {
  const shown = [ph.open < 1 ? ph.now - 1 : -1, ph.now].filter(i => i >= 0);
  // (IT SLIDES UP INTO ITS PLACE, `ph.rise`: from under the page's bottom edge, where its layer is cut (`.rc-ml-phoneclip`: it comes out of the band's straight edge), a little
  // past its place, then settling: the user, 2026-12-06, "also animate phone in")
  const drop = (1 - (ph.rise ?? 1)) * (BOARD.h - HIST_PHONE.y + 24);
  return <div className="rc-ml-phoneclip" style={{width: BOARD.w, height: BOARD.h}}><Device x={HIST_PHONE.x} y={HIST_PHONE.y + drop} k={HIST_PHONE.k} name="Phone">
    <PhoneShell title="Team Board" tabs={PHONE_TABS} overlay={shown.length ? <>{shown.map(i => <Opened key={OPENED[i].id} m={OPENED[i]} op={i === ph.now ? ph.open : 1}/>)}</> : null}>
      {OPENED.map(m => <div key={m.id} className="es-phone-mission sec-phone-card" data-iq-target={`phone-${m.id}`}>
        <MissionChip kind={m.kind} title={m.title} points={m.points} who={m.who} date={m.opened.slice(0, 8)} time={m.opened.slice(9)} execTime={m.exec} showExec pillTime={m.timer} pillClass="chip--gray"/>
      </div>)}
    </PhoneShell>
  </Device></div>;
}

// ---- 5 · the records of the risks: Risk & Liability's report, open on Ben R's survey; the mobile film: its own card (the page itself for its desktop, never seen here: the
// card is there from the start, `age`) ----
function Records({r, mobile}) {
  const state = {view: 'report', open: mobile ? [0, 0] : r.open, person: RISK.person, answered: RISK.answered, triggered: true}; // (`triggered`: the report's Triggered column, what "when" outlines: the user, 2026-12-06)
  return mobile ? <RiskRecordsCard open={r.open} person={RISK.person} answered={RISK.answered} age={r.age}><RiskStage state={state} bare={BOARD}/></RiskRecordsCard> : <RiskStage state={state} bare={BOARD}/>;
}

// ---- 8, 9 · THE REPORT'S ROWS (the plan's `REPORT`): the organization level by level, each level's first row the one the cursor opens (`open[i]`, 0 to 1: its rows unfold
// under it); under Ben R his missions: the first opens on its record (the product's STATEMENTS table, measured for Auditing Effectively's report; its pictures and its video),
// then a training and a ticket, whose Response is its resolution. What the cursor presses and what is outlined say their names (`ur-...`) ----
const Fold = ({open, children}) => <div className="rc-ml-fold" style={{gridTemplateRows: `${clamp(open).toFixed(4)}fr`}}><div>{children}</div></div>;
const PAD = lv => 14 + lv * 30;
function Level({lv, n, label, count, type, open = 0, target, kind = 'unit'}) {
  return <div className={`iq-ur-row iq-ur-mission rc-ml-lv is-${kind}`}><span style={{paddingLeft: PAD(lv)}}>{lv > 0 && <i className="iq-ur-branch"/>}<u data-iq-target={target}><UrToggle closed={open < 0.5}/><em>{n}.</em><b>{label}</b></u><small>{count}</small></span><span>{type}</span><span/><span/><span/><span/><span/></div>;
}
function Statements() {
  return <div className="rc-ml-stmts" data-cut-part="Statements" style={{paddingLeft: PAD(4) + 6}}><div className="rc-ml-stmt-table">
    <div className="rc-ml-stmt-row is-head">{REPORT.columns.map(h => <span key={h}>{h}</span>)}</div>
    {REPORT.statements.map((q, i) => <div key={q.q} className="rc-ml-stmt-row"><span><b>{i + 1}. {q.q}</b></span><span>-</span><span>{q.response}</span><span><i>{q.type}</i></span><span>{q.at}</span><span>{q.ticket}</span><span>{q.status}</span></div>)}
    <i className="rc-ml-pick" aria-hidden="true" data-iq-target="ur-answers"/>
  </div></div>;
}
const PlayIcon = () => <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7Z" fill="currentColor"/></svg>;
function Pictures() {
  return <div className="iq-ur-gallery-row" style={{gridTemplateRows: '1fr'}}><div><div className="iq-ur-images" style={{paddingLeft: PAD(4) + 6}}><small>Images</small><div data-iq-target="ur-media">
    {REPORT.photos.map(p => <span key={p} role="img" style={{backgroundImage: `url('${p}')`}}/>)}
    <span className="iq-ur-video" style={{backgroundImage: `url('${REPORT.video}')`}}><i><PlayIcon/></i></span>
  </div></div></div></div>;
}
// a record of his under the mission: a training, a ticket (`fix`: its Response says its own name, the resolution)
function Record({n, r, target, fix = false, anchor = false}) {
  return <div className="iq-ur-row rc-ml-rec" data-iq-target={target} data-ur-anchor={anchor ? '' : undefined}><span style={{paddingLeft: PAD(3)}}><i className="iq-ur-branch"/><UrToggle closed/><em>{n}.</em><b>{r.name}</b></span><span>{r.type}</span><span className="iq-ur-chips"><i>Staff</i></span><span/>
    <span><b data-iq-target={fix ? 'ur-resolution' : undefined}>{r.response}</b></span><span className="iq-ur-proof">{fix ? <><UrIcon name="image"/>1</> : null}</span><span><time>{r.at}</time></span></div>;
}
function ReportRows({open}) {
  const [o1, o2, o3, o4] = open, m = REPORT.mission;
  return <>
    {REPORT.units.map(([unit, count], i) => <div key={unit}>
      <Level lv={0} n={i + 1} label={unit} count={count} open={i ? 0 : o1} target={i ? undefined : 'ur-unit'}/>
      {i === 0 && <Fold open={o1}>{REPORT.teams.map(([team, tc], j) => <div key={team}>
        <Level lv={1} n={j + 1} label={team} count={tc} open={j ? 0 : o2} target={j ? undefined : 'ur-team'} kind="team"/>
        {j === 0 && <Fold open={o2}>{REPORT.people.map(([person, pc], k) => <div key={person}>
          <Level lv={2} n={k + 1} label={person} count={pc} open={k ? 0 : o3} target={k ? undefined : 'ur-person'} kind="person"/>
          {k === 0 && <Fold open={o3}>
            <Level lv={3} n={1} label={m.name} count={m.count} type={m.type} open={o4} target="ur-mission" kind="run"/>
            <Fold open={o4}><Statements/><Pictures/></Fold>
            <Record n={2} r={REPORT.training} target="ur-training"/>
            <Record n={3} r={REPORT.ticket} target="ur-ticket" fix anchor/>
          </Fold>}
        </div>)}</Fold>}
      </div>)}</Fold>}
    </div>)}
  </>;
}
// THE PAGE'S FIXED TOTALS, MADE TO AGREE WITH THIS FILM'S ROWS. Live Oversight's page says its own in fixed words ("Personal 0 of 0", "Tickets Triggered 0"), while this
// film's report shows a personal lesson and a ticket that a statement raised. They are written here, on the page as it is drawn (the page itself is not this film's to
// change), only while its words are the ones known: Team 312 of 968 + Personal 43 of 77 = the page's 355 of 1045; the two tickets of its Ticket card were triggered
const TOTALS = [['.iq-ur-summary .iq-ur-pill.is-active b', '355 of 1045 / 34%', '312 of 968 / 32%'], ['.iq-ur-summary .iq-ur-pill:not(.is-active) b', '0 of 0 / 0%', '43 of 77 / 56%']];
function Usage({w}) {
  const me = useRef(null);
  useLayoutEffect(() => {
    const el = me.current;
    if (!el) return;
    for (const [sel, was, now] of TOTALS) { const n = el.querySelector(sel); if (n && n.textContent === was) n.textContent = now; }
    const stat = [...el.querySelectorAll('.iq-ur-card--response .iq-ur-stat')].find(n => n.firstElementChild?.textContent.startsWith('Tickets Triggered')), b = stat?.querySelector(':scope > b'), pct = b?.querySelector('em');
    if (b?.firstChild?.nodeType === 3 && b.firstChild.data === '0') b.firstChild.data = '2';
    if (pct?.firstChild?.nodeType === 3 && pct.firstChild.data === '0%') pct.firstChild.data = '0.2%';
  });
  return <div ref={me} className="iq2-report rc-lo-board" data-cut-part="Web report" style={{left: 0, top: 0, width: BOARD.w, height: BOARD.h}}>
    <div className="iq2-report-page rc-lo-page" style={{height: BOARD.h}}><div className="iq-ol-page rc-ml-usage">
      <UsageReport web={{gallery: true, scroll: w.scroll}} range={REPORT.range} groupBy={REPORT.groupBy} menu={0} options={[]} dip={0} picker={null}><ReportRows open={w.open}/></UsageReport>
    </div></div>
  </div>;
}
// THE MOBILE FILM'S REPORT: a card of its own, the same tree and the same names (`ur-...`), rows made for the vertical picture, the whole record on it: never scrolled
const Chevron = ({open}) => <i className={`rc-ml-rc-chev${open ? ' is-open' : ''}`} aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round"><path d="m9 6 6 6-6 6"/></svg></i>;
const CardRow = ({lv, label, right, open = 0, target, group = true, rightTarget}) => <div className={`rc-ml-rc-row${group ? ' is-group' : ''}`} style={{paddingLeft: 22 + lv * 30}} data-iq-target={group ? undefined : target}>
  <u data-iq-target={group ? target : undefined}>{group && <Chevron open={open >= 0.5}/>}<b>{label}</b></u><span data-iq-target={rightTarget}>{right}</span></div>;
function ReportCard({w}) {
  const [o1, o2, o3, o4] = w.open, m = REPORT.mission;
  return <div className="mcb rc-ml-rc"><div className="mcb-card" data-cut-part="Web report" data-cut-compact="" style={{display: 'block', left: F.x, top: F.y, width: F.w}}>
    <header className="mcb-top"><Img src="/mission-logo.png" alt=""/><b>Usage Report</b><small>{REPORT.range}</small></header>
    {REPORT.units.slice(0, 4).map(([unit, count], i) => <div key={unit}>
      <CardRow lv={0} label={unit} right={count} open={i ? 0 : o1} target={i ? undefined : 'ur-unit'}/>
      {i === 0 && <Fold open={o1}>{REPORT.teams.map(([team, tc], j) => <div key={team}>
        <CardRow lv={1} label={team} right={tc} open={j ? 0 : o2} target={j ? undefined : 'ur-team'}/>
        {j === 0 && <Fold open={o2}>{REPORT.people.map(([person, pc], k) => <div key={person}>
          <CardRow lv={2} label={person} right={pc} open={k ? 0 : o3} target={k ? undefined : 'ur-person'}/>
          {k === 0 && <Fold open={o3}>
            <CardRow lv={3} label={m.name} right={m.type} open={o4} target="ur-mission"/>
            <Fold open={o4}>
              <div className="rc-ml-rc-stmts" style={{marginLeft: 22 + 4 * 30}}>{REPORT.statements.map((q, n) => <p key={q.q}><span>{n + 1}. {q.q}</span><b>{q.response}</b></p>)}<i className="rc-ml-pick" aria-hidden="true" data-iq-target="ur-answers"/></div>
              <div className="rc-ml-rc-media" style={{marginLeft: 22 + 4 * 30}}><div data-iq-target="ur-media">{REPORT.photos.map(p => <span key={p} role="img" style={{backgroundImage: `url('${p}')`}}/>)}<span className="is-video" style={{backgroundImage: `url('${REPORT.video}')`}}><i><PlayIcon/></i></span></div></div>
            </Fold>
            <CardRow lv={3} label={REPORT.training.name} right={REPORT.training.response} target="ur-training" group={false}/>
            <CardRow lv={3} label={REPORT.ticket.name} right={REPORT.ticket.response} target="ur-ticket" group={false} rightTarget="ur-resolution"/>
          </Fold>}
        </div>)}</Fold>}
      </div>)}</Fold>}
    </div>)}
  </div></div>;
}

// ---- 12 · THE TEAM'S TABLET AT WORK (Training Innovation's tablet, its own missions with this film's names): the board before and after each move of `TABLET_WORK`, the one
// being made played by the clock (MotionBoard `MotionTablet`); a mission claimed keeps its row in Claimed (`lane`), so every move is a straight line; the new mission pops on
// Open's last row ----
function Tablet({k, tab}) {
  const at = k.work.at, posted = k.work.posted, born = k.work.born;
  const boards = useMemo(() => {
    const first = LEARNING_MISSIONS().map(m => ({...m, title: TABLET_TITLES[m.title] ?? m.title}));
    const base = [...first, {...first[1], id: TABLET_POST.id, title: TABLET_POST.title, type: TABLET_POST.type, points: TABLET_POST.points, ageSeconds: 0, openOrder: 9, time: TABLET_POST.time, gone: !posted}];
    const life = {born: {[TABLET_POST.id]: born}}, claimedAt = {}, stoppedAt = {}, out = [running(base, life)];
    let list = base;
    TABLET_WORK.forEach((w, i) => {
      list = list.map(m => (m.id !== w.id ? m : w.to === 'claimed' ? {...m, status: 'claimed', lane: i, performer: w.name, performerAvatar: AVATAR[w.by], executionSeconds: 0} : {...m, status: 'closed', lane: undefined, showPerformerName: true}));
      if (w.to === 'claimed') claimedAt[w.id] = at[i]; else stoppedAt[w.id] = at[i];
      out.push(running(list, {...life, claimedAt: {...claimedAt}, stoppedAt: {...stoppedAt}}));
    });
    return out;
  }, [at, posted, born]);
  const step = Math.min(k.work.step, boards.length - 1);
  return <MotionTablet tab={tab} title="Operations Team" to={boards[step]} from={step ? boards[step - 1] : null} p={k.work.p} pops={{[TABLET_POST.id]: k.work.pop}} elapsed={k.elapsed}/>;
}

// THE LIVE DASHBOARD'S ROWS (MonitoringWebMotion.jsx `LiveFeed`): the tablet's own missions, in its board's order (their names, types and ages are its cards'), and what each
// row says at this moment by the plan's clock (`k`: `stateAt().tablet`): its state and who once a move was written on it, the Timer its card shows on the tablet (stopped
// when it closed) and, once claimed, its execution time: the same seconds as on the tablet
const TABLET_LIST = [...LEARNING_MISSIONS().map(m => ({id: m.id, name: TABLET_TITLES[m.title] ?? m.title, type: m.type, age: m.ageSeconds})), {id: TABLET_POST.id, name: TABLET_POST.title, type: TABLET_POST.type, age: null}];
function feedRows(k) {
  return k.feed.rows.map(r => {
    const m = TABLET_LIST.find(x => x.id === r.id), last = r.moves.filter(v => v.since >= 0).at(-1), claim = r.moves.find(v => v.to === 'claimed'), closed = last?.to === 'closed';
    const now = closed ? last.at : k.elapsed, age = m.age == null ? Math.max(0, now - k.work.born) : m.age + now; // (a mission posted on the way: its Timer started then)
    return {id: r.id, name: m.name, type: m.type, state: !last ? 'Open' : closed ? 'Closed' : 'Claimed', who: last?.by ?? null, pill: clock(age), tone: closed ? 'gray' : 'green',
      exec: last && claim ? clock(Math.max(0, now - claim.at)) : null, born: r.born, since: last ? last.since : -1, dot: r.moves.find(v => v.fly > 0 && v.fly < 1) ?? null};
  });
}

export default function MonitoringWebCut({words = null, hide = null, layout = null, captions = false}) {
  const frame = useCurrentFrame(), config = useVideoConfig(), {fps} = config, stage = useRef(null), mobile = isMobile(config); // (a portrait picture: the mobile film, lib/remotion/mobileCore.mjs)
  const cut = useMemo(() => makeMonitoringWebCut(words ?? undefined, {layout}), [words, layout]), t = cut.planAt ? cut.planAt(frame / fps) : frame / fps;
  const s = cut.stateAt(t);
  const mo = mobile ? null : cut.look?.motion, move = id => layerMotion(mo, id, t); // (the motion look, the horizontal film's: lib/remotion/motionCore.mjs)
  const real = from => Math.max(0, cut.since ? cut.since(t, from) : t - from);       // (the real seconds since a plan second: what a drawn timer shows)
  const tab = mobile ? MOB_TAB : DESK_TAB, team = s.tablet?.team;
  const pageClass = p => `rc-ml-page${p.over ? ' is-over' : ''}`;
  return <CutFrame cut={cut} t={t} hide={hide} stage={stage} captions={captions} over={s.board ? <BoardMarks cut={cut} t={t} stage={stage} layer="board"/> : null}>
    {mobile && <MobileBox/>}
    {/* the motion look · the pulse of the business round the opening title (no words); then line 2's live windows round the manager's screen, the camera going into it */}
    {mo?.scenes && <Layer id="pulse"><MotionPulse sc={mo.scenes.pulse} t={t}/></Layer>}
    {mo?.scenes && <Layer id="live"><MotionLive sc={mo.scenes.live} t={t} secs={real(mo.scenes.live.from)}/></Layer>}
    {/* 2 to 7 · the Overview, edge to edge over the band: the board each sentence is about */}
    {s.board && <Layer id="board" op={s.board.op} className={pageClass(s.board)} move={move('board')}><Board b={s.board}/>
      {/* (a tab was just pressed: the rows of the board before, going; AFTER the board in the page, so that what is named on the page is the new board's) */}
      {s.board.was && !mobile ? <Board b={{...s.board, key: s.board.was, opened: true, fold: {open: 1, rows: 1}}} old/> : null}</Layer>}
    {/* 7 · the phone at the History's right, over the page (a layer above the pages: `.rc-ml-over`); the horizontal film's */}
    {s.phone && !mobile && <Layer id="phone" op={s.phone.op} className="rc-ml-over" part="Phone" box=".ph-phone" move={move('phone')}><HistoryPhone ph={s.phone}/></Layer>}
    {/* 5 · the records of the risks: Risk & Liability's report */}
    {s.records && <Layer id="records" op={s.records.op} className={pageClass(s.records)} move={move('records')}><Records r={s.records} mobile={mobile}/></Layer>}
    {/* 8, 9 · the report, level by level, then the record (the mobile film: its card) */}
    {s.usage && <Layer id="usage" op={s.usage.op} className={pageClass(s.usage)} move={move('usage')}>{mobile ? <ReportCard w={s.usage}/> : <Usage w={s.usage}/>}</Layer>}
    {/* 10 · what the detail is valuable for: a record flies to each reason */}
    {s.valued && <Layer id="value" op={s.valued.op} group="Reasons" move={move('value')}><ValueCards v={s.valued} kind={mobile ? 'mobile' : mo ? 'motion' : 'band'}/></Layer>}
    {/* 11 · the old way: three people stopped by a clipboard */}
    {s.old && <Layer id="oldway" group="Old way" move={move('oldway')}><OldWay o={s.old} team={OLD_TEAM} lay={mobile ? 'mobile' : 'wide'}/></Layer>}
    {/* 12 · the team's tablet at work, its team at its left, and the live dashboard at its right, as tall as it (the mobile film: under it) */}
    {s.tablet && <Layer id="tablet" op={s.tablet.op} part="Tablet" box=".rc-device" move={move('tablet')}><Tablet k={s.tablet} tab={tab}/></Layer>}
    {s.tablet && team && <Layer id="crew" op={s.tablet.op * team.op} group="Team"><Crew people={team.people.map(p => ({...p, src: AVATAR[p.who]}))} board={'[data-rc-layer="tablet"]'} inside={mobile} op={team.op} on={team.on}/></Layer>}
    {s.tablet && <Layer id="feed" op={s.tablet.op} group="Live dashboard" move={move('feed')}><LiveFeed pop={s.tablet.feed.pop} rows={feedRows(s.tablet)} box={mobile ? FEED_AT.mobile : FEED_AT.desk} from={landOf(tab)} big={mobile} t={t}/></Layer>}
  </CutFrame>;
}
