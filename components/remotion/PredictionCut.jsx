'use client';
// Prediction & AI, the Remotion cut: a Remotion composition (1600 x 900 drawn, scaled to the video's size) made of the section's own page, set by lib/remotion/predictionCut.mjs
// as a function of the time (why it is told this way: the top of that file). Written, NOT looked at or played, and NOT REGISTERED YET: it is meant to be played on the All
// videos page by Remotion's Player (components/StoryboardRemotionCut.jsx) when prediction-ai-v2's variation is a Remotion cut, and rendered to an MP4 by the Remotion project
// D:\Documents\Saas\videos (composition PA-Cut; PA-Cut-Narrator is the same film with the narrator's voice).
// Props (Remotion's input props): `words`, the words retyped ({key: text}, lib/remotion/cutWords.mjs: the cut is made from them, `makePredictionCut`), `hide`, the key of the
// text being retyped, `layout` (the variation's; 'narrator': the same film with the narrator's voice).
// The frame, the title, the band, the cursor and the outlines are every cut's (components/remotion/CutParts.jsx). The art is ONE page, edge to edge over the band: the web app's
// Risk Data report (components/sections/PredictionStage.jsx in its `bare` way: the whole 1600 px across, a px for a px; West Location open to its teams, Operations to its
// people, Emily Carter to her missions; the first mission open by a number). It says its name (`data-rc-layer="page"`): what the cursor presses and what is outlined is found
// in it; on the board All storyboards the page is one piece, "Board" (the stage names it in its `bare` way). NOTHING MOVES THE PAGE: it is never scrolled and never zoomed. One
// thing is done here, by the clock, on the page as it is drawn: the answers of the mission that opens come in one after the other (`RowPop`, as Reporting & AI's do).
// Classes of its own: .rc-pa-* (components/remotion/PredictionCut.css; the mobile film's card: components/remotion/PredictionCard.css).
import {useLayoutEffect, useMemo, useRef} from 'react';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import {CutFrame, MobileBox} from './CutParts';
import {PredictionCard} from './PredictionCard'; // (the page's smaller card: the mobile film only)
import PredictionStage from '../sections/PredictionStage';
import {BOARD, makePredictionCut} from '@/lib/remotion/predictionCut.mjs';
import {OUT, clamp} from '@/lib/remotion/cutCore.mjs';
import {isMobile} from '@/lib/remotion/mobileCore.mjs';
import '../EfficiencyStoryDemo.css';       // (the films' shared pieces the sections' art leans on, as components/sections/SectionStage.jsx imports them)
import '../ImprovedQualityDemo.css';       // .iq-ur-* (the web app's chrome)
import '../ImprovedQualityV2Demo.css';     // .iq2-report (the web window), .iq2-reveal (what folds open)
import '../LiveOversightDemo.css';         // .iq-dr-* (the Data Board), .iq-ol-page
import '../EfficiencyV2Demo.css';
import '../web/web.css';
import '../sections/sections.css';         // .sec-table, .sec-scroll, .sec-block
import '../sections/sectionStyles';        // .sec-pr-* (Prediction & AI's page)
import './OversightCut.css';               // .rc-lo-board, .rc-lo-page: the page edge to edge, no border, corners or shadow
import './PredictionCut.css';

// ---- the answers of the mission that opens come in one after the other (a short rise and a fade, the way out), as Reporting & AI's rows do: by the clock, like the folding.
// `rows`: how far they have come in, a straight 0 to 1 (the plan's); however many there are, the last one is in by the end. Drawn after the page, in its layer: the rows are
// the answers' box's own children (its header, then an answer a row). Nothing is kept from one picture to the next: each row's style is set, or cleared, from `rows` alone ----
function RowPop({rows}) {
  const me = useRef(null);
  useLayoutEffect(() => {
    const box = me.current?.parentElement?.querySelector('[data-iq-target="statements"]');
    if (!box) return;
    const list = [...box.children], gap = Math.min(0.12, 0.5 / Math.max(1, list.length - 1));
    list.forEach((row, i) => {
      const q = clamp((rows - 0.04 - i * gap) / 0.42);
      row.style.opacity = q < 1 ? OUT(q).toFixed(3) : '';
      row.style.transform = q < 1 ? `translateY(${((1 - OUT(q)) * 12).toFixed(2)}px)` : '';
    });
  });
  return <i ref={me} hidden/>;
}

// THE MOBILE FILM (a vertical picture; the user, 2026-11-23, of the vertical films: "a view that doesn't zoom in and zoom out whatsoever", "use the vertical space instead of
// just using the horizontal one", "all dashboard have a smaller version where we use vertical space more ... clean and clear", "don't scroll down in mobile in dashboard since
// we have the vertical space", "first show a desktop with the dashboard view then morph it into something smaller that has what we need"; written, NOT looked at). The film is
// laid out in the mobile stage (`MobileBox`: the camera looks at that box, x 370 to 1230 and y 6 to 1106 of the film's px, and never moves). Its ONE page is its smaller self
// there (components/remotion/PredictionCard.jsx): the page itself whole on a monitor for the first 0.8 s after it comes in, then a white card as wide and as tall as the stage
// (860 x 1100) with the names and only the page's Posted, Closed and Closed %; the mission's answers unfold IN the card, under its row, as a box of three columns (the
// statement, the response, the ticket). It is never scrolled and nothing moves it: the scenes change in place. The plan is the horizontal film's: the same seconds, words,
// outlines and cursor, which find their targets in the card (it is before the page in the document, and has the page's own names).
export default function PredictionCut({words = null, hide = null, layout = null}) { // (`layout`: the variation's; 'narrator': the same film with the narrator's voice)
  const frame = useCurrentFrame(), config = useVideoConfig(), {fps} = config, stage = useRef(null), mobile = isMobile(config); // (a portrait picture: the mobile film, lib/remotion/mobileCore.mjs)
  const cut = useMemo(() => makePredictionCut(words ?? undefined, {layout}), [words, layout]), t = cut.planAt ? cut.planAt(frame / fps) : frame / fps;
  const s = cut.stateAt(t);
  return <CutFrame cut={cut} t={t} hide={hide} stage={stage}>
    {/* (the mobile film: the mobile stage, the one box the camera looks at: it never moves) */}
    {mobile && <MobileBox/>}
    {/* 1, 2 · the Risk Data report, edge to edge over the band: the levels down to Emily Carter's missions, the first mission opening to its answers */}
    <div className="rc-pa-page" data-rc-layer="page">
      {/* (the mobile film: the card, with the page itself as its desktop, by the film's real seconds since the page came in, `B.board`; the answers fold open and come in by
          the card's own styles) */}
      {mobile
        ? <PredictionCard open={s.open} rows={s.rows} age={cut.since ? cut.since(t, cut.B.board) : t - cut.B.board}><PredictionStage state={{open: s.open}} bare={BOARD}/></PredictionCard>
        : <PredictionStage state={{open: s.open}} bare={BOARD}/>}
      {!mobile && <RowPop rows={s.rows}/>}
    </div>
  </CutFrame>;
}
