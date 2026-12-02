'use client';
// Live Oversight, the Remotion cut: a Remotion composition (1600 x 900 drawn, scaled to the video's size) made of the web app's own pages, each set by lib/remotion/oversightCut.mjs as a function
// of the time (why it is told this way: the top of that file). Played on the All videos page by Remotion's Player (components/StoryboardRemotionCut.jsx) when live-oversight-v2's variation is the
// look `remotion`, and rendered to an MP4 by the Remotion project D:\Documents\Saas\videos (composition LO-Cut, src/locut/LOCut.jsx).
// Props (Remotion's input props): `words`, the words retyped ({key: text}, lib/remotion/cutWords.mjs: the cut is made from them, `makeOversightCut`), `hide`, the key of the text being retyped.
// The frame, the title, the band, the cursor and the outlines of single things are every cut's (components/remotion/CutParts.jsx). The art is ONE big board, edge to edge over the band: the web
// window's 1600 px page, which is the Overview (components/OverviewScene.jsx: the Team Board, the mission's details, the photo and video viewer), the Data Board (components/DataReport.jsx) or
// the Usage Report (components/UsageReport.jsx), as the section's videos draw them (components/sections/LiveOversightStage.jsx); a page a click goes to comes in over the one before.
// THE TEAM BOARD, WHILE IT IS RUNNING, IS THE FILM'S OWN (the user, 2026-11-23: the Training films' rules applied to Operations; lib/remotion/oversightCut.mjs says them): the
// Overview's board the Training films draw (components/sections/MonitoringStage.jsx `OverviewBoard`: the same bars, the same columns) with the film's rows (`oversightRows`: its
// units collapsed, then ONE opened, its missions in steps of three), and what is done on it as it is drawn is every dashboard's (components/remotion/BoardParts.jsx;
// lib/remotion/boardCore.mjs says the way): the opened unit's rows unfold (`RowsFold`), the list goes down three rows between two columns (`ListScroll`), a column is
// outlined whole, from its title down to that unit's last mission (`BoardMarks`). The web app's own Overview is drawn OVER that board with its bars and its table unseen
// (`.rc-lov-ghost`): it gives the mission's details and the photo and video viewer, and what the cursor presses in its bars is in the same places as the board's own; from the
// History view on it is the page itself, as it was.
// Classes of its own: .rc-lo-* (components/remotion/OversightCut.css, which every page film shares) and .rc-lov-* (components/remotion/OversightOwn.css).
// THE MOBILE FILM (a vertical picture) does not draw `Pages`: its art is components/remotion/OversightMobile.jsx (`MobilePages`, .lom-*), every page a card of its own in the
// mobile stage, from the same plan and the same data (the user, 2026-11-23; written, NOT looked at).
import {Fragment, useLayoutEffect, useMemo, useRef} from 'react';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import {CutFrame, CutVideo, MobileBox} from './CutParts';
import {BoardMarks, ListScroll, RowsFold} from './BoardParts';
import {MobilePages} from './OversightMobile'; // (the film's art in the mobile film: a vertical picture)
import {isMobile} from '@/lib/remotion/mobileCore.mjs';
import OverviewScene from '../OverviewScene';
import DataReport from '../DataReport';
import UsageReport, {ReportTree} from '../UsageReport';
import {OverviewBoard, runRows} from '../sections/MonitoringStage'; // (the Overview's board given its rows as data, and its rows as they are `elapsed` s later)
import {REPORT_GROUPS, reportTree} from '@/lib/liveOversightData.mjs';
import {BOARD, BOARD_COLUMNS, CLIP, RANGE, makeOversightCut, oversightRows} from '@/lib/remotion/oversightCut.mjs';
import '../EfficiencyStoryDemo.css';   // (the films' shared pieces the pages lean on, as components/LiveOversightDemo.jsx and the sections' stage import them)
import '../ImprovedQualityDemo.css';   // .iq-ur-*, .iq-dr-* (the reports), .iq-mv-* (the viewer)
import '../ImprovedQualityV2Demo.css'; // .iq2-report (the web window)
import '../LiveOversightDemo.css';     // .iq-ow-*, .iq-od-*, .iq-ol-page (the Overview, the mission's details)
import '../web/web.css';               // .ow-* (the workspace)
import './OversightCut.css';
import './OversightOwn.css';

// the viewer's video, played by the cut's clock (CutVideo: it runs with the picture while it plays, else it holds its frame)
// CutVideo fills its parent (position absolute), and the viewer's media column sizes itself from its children, so without a box of its own the clip collapsed to a thin strip (the user, 2026-11-12,
// on the Video proof scene): the box is the clip's size in the viewer (components/LiveOversightDemo.css .iq-mv-media video: 760 x 428)
const Clip = props => <div className="rc-lo-clip"><CutVideo {...props} src={CLIP}/></div>;

// ---- the pages: the one on, and for a moment the one a click went to coming in over it ----
// (exported, 2026-11-30: the website video Auditing Effectively shows the same report; `range`, its dates: none, this film's own, as it always was)
export function Usage({usage, range = RANGE}) {
  const nodes = useMemo(() => reportTree(usage.groupBy), [usage.groupBy]);
  return <div className="iq-ol-page iq-lo-usage">
    <UsageReport web={usage.web} range={range} groupBy={usage.groupBy} menu={usage.menu} options={REPORT_GROUPS} dip={0}><ReportTree nodes={nodes} rows={usage.rows}/></UsageReport>
  </div>;
}
// ---- what the film sets on its own board as it is drawn, by the clock: the row of the mission whose details are open (the product's orange, `.ow-data-row.is-open`), and the
// table dipping as the view goes to History (the web app's own Overview dips the same way, and comes back from there). Put after the board, in its page ----
function BoardLook({dip, selected}) {
  const me = useRef(null);
  useLayoutEffect(() => {
    const root = me.current?.parentElement;
    if (!root) return;
    const table = root.querySelector('.ow-table-scroll');
    if (table) table.style.opacity = dip > 0 ? (1 - 0.7 * dip).toFixed(3) : '';
    root.querySelectorAll('tr.ow-data-row').forEach(tr => tr.classList.toggle('is-open', !!selected && tr.dataset.secRow === selected));
  });
  return <i ref={me} hidden/>;
}
function Pages({cut, t}) {
  const s = cut.stateAt(t), b = s.board;
  // the film's board's rows at this second: they change with the whole seconds and with the unit that is opened, not with every picture
  const rows = useMemo(() => runRows(oversightRows(b.opened), {elapsed: b.elapsed}), [b.elapsed, b.opened]);
  return <div className="iq2-report rc-lo-board" data-cut-part="Board" style={{left: 0, top: 0, width: BOARD.w, height: BOARD.h}}>
    {s.pages.map(p => { const op = p.op < 1 ? p.op : undefined; return p.page === 'overview' ? <Fragment key="overview">
      {/* the film's own Team Board, while the view is Running: its units, the one the cursor opens, its columns outlined (it says its name both ways: `data-rc-lo` for the
          cursor and the outlines of single things, `data-rc-layer` for `BoardMarks`) */}
      {b.on && <div className="iq2-report-page rc-lo-page" data-rc-lo="board" data-rc-layer="board" style={{height: BOARD.h, opacity: op}}>
        <div className="iq-ol-page"><OverviewBoard board="Team Board" view="Running" groupBy="Unit" tools="running" columns={BOARD_COLUMNS} rows={rows}/></div>
        <RowsFold open={b.fold.open} rows={b.fold.rows}/>
        <ListScroll scroll={b.scroll}/>
        <BoardLook dip={b.dip} selected={b.selected}/>
      </div>}
      {/* the web app's own Overview: over the film's board with its bars and its table unseen (its details and its viewer are what is seen), then the page itself (History) */}
      <div className={`iq2-report-page rc-lo-page${b.on ? ' rc-lov-ghost' : ''}`} data-rc-lo="overview" style={{height: BOARD.h, opacity: op}}>
        <div className="iq-ol-page"><OverviewScene frame={s.overview} playing speed={1} Video={Clip}/></div>
      </div>
    </Fragment> : <div key={p.page} className="iq2-report-page rc-lo-page" data-rc-lo={p.page} style={{height: BOARD.h, opacity: op}}>
      {p.page === 'data' && <div className="iq-ol-page"><DataReport/></div>}
      {p.page === 'usage' && <Usage usage={s.usage}/>}
    </div>; })}
  </div>;
}

export default function OversightCut({words = null, hide = null, layout = null}) { // (`layout`: the variation's; 'narrator': the same film with the narrator's voice)
  const frame = useCurrentFrame(), config = useVideoConfig(), {fps} = config, stage = useRef(null), mobile = isMobile(config); // (a portrait picture: the mobile film, lib/remotion/mobileCore.mjs)
  const cut = useMemo(() => makeOversightCut(words ?? undefined, {layout}), [words, layout]), t = cut.planAt ? cut.planAt(frame / fps) : frame / fps;
  // THE MOBILE FILM (a vertical picture; the user, 2026-11-23: "a view that doesn't zoom in and zoom out whatsoever", "use the vertical space instead of just using the
  // horizontal one", "all dashboard have a smaller version where we use vertical space more ... clean and clear"; written, NOT looked at): the film is laid out in the mobile
  // stage (`MobileBox`: the camera looks at that box and never moves), every page a card of its own under a small bar of the web app's navigation, one where the other was:
  // components/remotion/OversightMobile.jsx says it whole. The plan is the same: the same seconds, words and data. The horizontal film is `Pages`, as it always was.
  return <CutFrame cut={cut} t={t} hide={hide} stage={stage} over={<BoardMarks cut={cut} t={t} stage={stage} layer="board"/>}>
    {mobile && <MobileBox/>}
    {mobile ? <MobilePages cut={cut} t={t}/> : <Pages cut={cut} t={t}/>}
  </CutFrame>;
}
