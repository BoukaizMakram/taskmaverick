'use client';
// Data & AI (Training), the Remotion cut: a Remotion composition (1600 x 900 drawn, scaled to the video's size) made of the section's own pages, set by
// lib/remotion/trainingDataCut.mjs as a function of the time (why it is told this way: the top of that file). Played on the All videos page by Remotion's Player
// (components/StoryboardRemotionCut.jsx) when training-data-ai-v2's variation is a Remotion cut, and rendered to an MP4 by the Remotion project D:\Documents\Saas\videos
// (composition TD-Cut, TD-Cut-Narrator).
// Props (Remotion's input props): `words`, the words retyped ({key: text}, lib/remotion/cutWords.mjs: the cut is made from them, `makeTrainingDataCut`), `hide`, the key of the text
// being retyped, `layout` (the variation's; 'narrator': the same film with the narrator's voice).
// The frame, the title, the band, the cursor and the outlines of single things are every cut's (components/remotion/CutParts.jsx). The art is ONE web app, edge to edge over the
// band: the Reports page, the Training Summary report and the Overview › Course board's History (components/sections/TrainingDataStage.jsx in its `bare` way: each page 1600 px
// across, a px for a px), each coming in OVER the one before (its opacity, by the clock). Each page says its name (`data-rc-layer`: list, report, history): what the cursor presses
// and what is outlined is found in it; on the board All storyboards each page is one piece, "Board". Three things are done here, by the clock, on the pages as they are drawn:
//   - the rows of Anna Fischer's trainings come in one after the other as she is opened (`RowPop`, as Reporting & AI's)
//   - History's lessons unfold under their course, the list goes down three rows between two columns, and a column's three lessons are outlined as a VERTICAL block with its
//     title: every dashboard's way (components/remotion/BoardParts.jsx `RowsFold`, `ListScroll`, `BoardMarks`; lib/remotion/boardCore.mjs says it: the user, 2026-11-23)
// Classes of its own: .rc-td-* (components/remotion/TrainingDataCut.css).
import {useLayoutEffect, useMemo, useRef} from 'react';
import {BoardMarks, ListScroll, RowsFold} from './BoardParts';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import {CutFrame, MobileBox} from './CutParts';
import {ReportsCard, SummaryCard} from './TrainingDataCompact'; // (the mobile film's smaller Reports page and Training Summary)
import TrainingDataStage from '../sections/TrainingDataStage';
import {BOARD, TONES, makeTrainingDataCut} from '@/lib/remotion/trainingDataCut.mjs';
import {OUT, clamp} from '@/lib/remotion/cutCore.mjs';
import {isMobile} from '@/lib/remotion/mobileCore.mjs';
import '../EfficiencyStoryDemo.css';       // (the films' shared pieces the sections' art leans on, as components/sections/SectionStage.jsx imports them)
import '../ImprovedQualityDemo.css';
import '../ImprovedQualityV2Demo.css';     // .iq2-report (the web window), .iq2-reveal
import '../LiveOversightDemo.css';         // .iq-ow-*, .iq-ol-page (the Overview), .iq-ur-*, .iq-dr-* (the Data Board)
import '../EfficiencyV2Demo.css';
import '../web/web.css';                   // .ow-* (the workspace)
import '../sections/sections.css';
import '../sections/sectionStyles';        // .sec-td-* (Data & AI's pages), .sec-lm-* (the Overview's board)
import './OversightCut.css';               // .rc-lo-board, .rc-lo-page: a page edge to edge, no border, corners or shadow
import './TrainingDataCut.css';

// ---- the rows of the level that opens (Anna Fischer's trainings) come in one after the other (a short rise and a fade, the way out), as Reporting & AI's do: by the clock, like the
// folding. `rows`: how far they have come in, a straight 0 to 1; however many there are, the last one is in by the end. Drawn after the page, in its layer ----
// (`sel`: what a row is in its block; the page's by default. The mobile film's smaller report has its own rows: components/remotion/TrainingDataCompact.jsx)
function RowPop({rows, sel = ':scope > .iq-dr-row'}) {
  const me = useRef(null);
  useLayoutEffect(() => {
    const box = me.current?.parentElement?.querySelector('[data-iq-target="missions-block"]');
    if (!box) return;
    const list = [...box.children].map(el => el.querySelector(sel)).filter(Boolean), gap = Math.min(0.12, 0.5 / Math.max(1, list.length - 1));
    list.forEach((row, i) => {
      const q = clamp((rows - 0.04 - i * gap) / 0.42);
      row.style.opacity = q < 1 ? OUT(q).toFixed(3) : '';
      row.style.transform = q < 1 ? `translateY(${((1 - OUT(q)) * 12).toFixed(2)}px)` : '';
    });
  });
  return <i ref={me} hidden/>;
}

// THE MOBILE FILM (a vertical picture; the user, 2026-11-23: "a view that doesn't zoom in and zoom out whatsoever", "all dashboard have a smaller version where we use vertical
// space more ... clean and clear", "first show a desktop with the dashboard view then morph it into something smaller that has what we need", "don't scroll down in mobile in
// dashboard"; written, NOT looked at). The film is laid out in the mobile stage (`MobileBox`: the camera looks at that box and never moves). Its three pages come in over one
// another WHERE THEY STAND, as on the horizontal film; each is first the desktop page on a monitor for a second, then its smaller self, 860 px wide at the stage's top:
//   the Reports page and the Training Summary: components/remotion/TrainingDataCompact.jsx (`ReportsCard`, `SummaryCard`), by the film's clock from the second each comes in
//     (`B.board`, `B.open`); the page itself is given to them for the monitor. A card does not cover the page under it as a white page does, so the Reports page goes as the
//     report comes (its layer's opacity)
//   History: the Overview's board, which has the approved card by itself (components/remotion/CompactBoard.jsx), and takes the report away under it by itself
// The plan is the horizontal film's, untouched: the same seconds, words, voice, presses and outlines (each has its element in the cards, under the pages' own names).
export default function TrainingDataCut({words = null, hide = null, layout = null}) { // (`layout`: the variation's; 'narrator': the same film with the narrator's voice)
  const frame = useCurrentFrame(), config = useVideoConfig(), {fps} = config, stage = useRef(null), mobile = isMobile(config); // (a portrait picture: the mobile film, lib/remotion/mobileCore.mjs)
  const cut = useMemo(() => makeTrainingDataCut(words ?? undefined, {layout}), [words, layout]), t = cut.planAt ? cut.planAt(frame / fps) : frame / fps;
  const s = cut.stateAt(t), l = s.list, r = s.report, h = s.history;
  const since = at => (cut.since ? cut.since(t, at) : t - at); // (the mobile film: the film's real seconds since a page came in: its desktop, then its card)
  // (the mobile film: the report's ten people are outlined half a second after it comes in, while it is still the desktop: the outline is drawn ON the desktop, and the card
  // comes only once that outline has gone, an outline fading 0.3 s after its `to`, lib/remotion/cutCore.mjs `marksAt`; never sooner than the usual second)
  const deskHold = useMemo(() => {
    const gone = Math.max(0, ...cut.marks.filter(m => m.targets.some(sel => sel.includes('"people-block"'))).map(m => m.to + 0.3));
    return gone ? Math.max(1, (cut.since ? cut.since(gone, cut.B.open) : gone - cut.B.open) + 0.03) : undefined;
  }, [cut]);
  return <CutFrame cut={cut} t={t} hide={hide} stage={stage} over={<BoardMarks cut={cut} t={t} stage={stage} layer="history"/>}>
    {mobile && <MobileBox/>}
    {/* 1 · the Reports page: the saved reports; the side panel of the one that was picked slides in (it stays under the report until the cursor that pressed Open has gone) */}
    {l && <div className="rc-td-page" data-rc-layer="list" style={mobile && r ? {opacity: 1 - r.op} : undefined}>
      {mobile
        ? <ReportsCard age={since(cut.B.board)} panel={l.panel}><TrainingDataStage state={{page: 'list', panel: l.panel}} bare={{...BOARD, op: l.op}}/></ReportsCard>
        : <TrainingDataStage state={{page: 'list', panel: l.panel}} bare={{...BOARD, op: l.op}}/>}
    </div>}
    {/* 1, 2 · the Training Summary, over the list: ten people; Anna Fischer opened to her ten trainings, their rows coming in one after the other */}
    {r && <div className="rc-td-page" data-rc-layer="report">
      {mobile
        ? <SummaryCard age={since(cut.B.open)} hold={deskHold} op={r.op} level={r.level}><TrainingDataStage state={{page: 'report', level: r.level}} bare={{...BOARD, op: 1}}/></SummaryCard>
        : <TrainingDataStage state={{page: 'report', level: r.level}} bare={{...BOARD, op: r.op}}/>}
      <RowPop rows={r.rows} sel={mobile ? ':scope > .tdc-row' : undefined}/>
    </div>}
    {/* 3 · the Overview › Course board's History, over the report: her course opened to each lesson she took, its Open (aging) and Claimed (execution) timers */}
    {h && <div className="rc-td-page" data-rc-layer="history">
      <TrainingDataStage state={{page: 'history', open: h.open, tones: TONES}} bare={{...BOARD, op: h.op}}/>
      <RowsFold open={h.open} rows={h.rows}/>
      <ListScroll scroll={h.scroll}/>
    </div>}
  </CutFrame>;
}
