'use client';
// Precision Planning, the Remotion cut: a Remotion composition (1600 x 900 drawn, scaled to the video's size) made of the section's own page, set by lib/remotion/planningCut.mjs as a function of the
// time (why it is told this way: the top of that file). Played on the All videos page by Remotion's Player (components/StoryboardRemotionCut.jsx) when precision-planning-v2's variation is the look
// `remotion`, and rendered to an MP4 by the Remotion project D:\Documents\Saas\videos (composition PP-Cut, src/ppcut/PPCut.jsx).
// Props (Remotion's input props): `words`, the words retyped ({key: text}, lib/remotion/cutWords.mjs: the cut is made from them, `makePlanningCut`), `hide`, the key of the text being retyped.
// The frame, the title, the band, the cursor and the outlines are every cut's (components/remotion/CutParts.jsx). The art is ONE page, edge to edge over the band: the web app's Overview, Personal
// Board, Timeline (components/sections/PlanningStage.jsx in its `bare` way: the whole 1600 px across, what folds open by numbers). The list is scrolled here, by the clock: the plan names a place
// ({from, to, p}) and this file measures the rows each frame, so the list goes to the team as the rows open. Classes of its own: .rc-pl-* (below, components/remotion/AuditingCut.css's neighbour:
// components/remotion/PlanningCut.css).
import {useLayoutEffect, useMemo, useRef} from 'react';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import {CutFrame, MobileBox} from './CutParts';
import {PlanningCard} from './PlanningCard';
import PlanningStage from '../sections/PlanningStage';
import {BOARD, makePlanningCut} from '@/lib/remotion/planningCut.mjs';
import {OUT, POP, clamp, mix} from '@/lib/remotion/cutCore.mjs';
import {isMobile} from '@/lib/remotion/mobileCore.mjs';
import '../EfficiencyStoryDemo.css';       // (the films' shared pieces the sections' art leans on, as components/sections/SectionStage.jsx imports them)
import '../ImprovedQualityDemo.css';
import '../ImprovedQualityV2Demo.css';
import '../LiveOversightDemo.css';
import '../EfficiencyV2Demo.css';
import '../web/web.css';
import '../sections/sections.css';
import '../sections/sectionStyles';
import './OversightCut.css';               // .rc-lo-board: the page edge to edge, no border, corners or shadow
import './PlanningCut.css';

// the list's scroll: from the place it was to the one the plan names (a row's top, measured on the rows as they are now), clamped to the list. It is a piece of its own, drawn after the page and
// before the outlines and the cursor (CutFrame draws them after its children), so the list is where it is going to be when they are measured
function ListScroll({scroll}) {
  const me = useRef(null);
  useLayoutEffect(() => {
    const root = me.current?.parentElement, win = root?.querySelector('.sec-scroll'), body = root?.querySelector('.sec-pl-body');
    if (!win || !body) return;
    const k = body.getBoundingClientRect().width / (body.offsetWidth || 1) || 1;
    const place = key => { if (key === 'top') return 0; const el = body.querySelector(`[data-iq-target="${key}"]`); return el ? (el.getBoundingClientRect().top - body.getBoundingClientRect().top) / k - 4 : 0; };
    const max = Math.max(0, body.offsetHeight - win.clientHeight), {from, to, p} = scroll;
    win.scrollTop = Math.min(max, Math.max(0, mix(place(from), place(to), p)));
  });
  return <i ref={me} hidden/>;
}

// the motion Increased Efficiency's missions have, for the rows that open (the user, 2026-11-12: "missions popping in ... is not there"): as a location or a team opens, its rows come in one after the
// other (a short rise and a fade, the way out) and the count in each of their hours pops once, the pop curve. By the clock, like the folding (`unit`, `ops`, `kitchen`: how far each is open)
function RowPop({open}) {
  const me = useRef(null);
  useLayoutEffect(() => {
    const root = me.current?.parentElement;
    if (!root) return;
    for (const [key, p] of [['teams-block', open.unit], ['missions-ops', open.ops], ['missions-kitchen', open.kitchen]]) {
      const box = root.querySelector(`[data-iq-target="${key}"]`);
      if (!box) continue;
      // (EVERY row is there, solid, once its group is open: the rows came in 0.12 of the way apart whatever their number, so a sixth row stayed at 72 % for good, seen by the
      // user on Workflow Automation's six teams, 2026-12-03: "sometimes some section are fade out, they should look 100% solid when expanded!")
      const rows = [...box.children].map(block => block.querySelector(':scope > .sec-pl-row')).filter(Boolean), gap = Math.min(0.12, 0.4 / Math.max(1, rows.length - 1));
      rows.forEach((row, i) => {
        const q = clamp((p - 0.04 - i * gap) / 0.5), pop = clamp((p - 0.2 - i * gap) / 0.4);
        row.style.opacity = q < 1 ? OUT(q).toFixed(3) : '';
        row.style.transform = q < 1 ? `translateY(${((1 - OUT(q)) * 12).toFixed(2)}px)` : '';
        row.querySelectorAll('.sec-pl-hours > i > b').forEach(b => { b.style.display = 'inline-block'; b.style.transform = pop < 1 ? `scale(${mix(0.4, 1, POP(pop)).toFixed(4)})` : ''; });
      });
    }
  });
  return <i ref={me} hidden/>;
}

// THE MOBILE FILM (a vertical picture; the user, 2026-11-23: "a view that doesn't zoom in and zoom out whatsoever", "use the vertical space instead of just using the horizontal one",
// "all dashboard have a smaller version where we use vertical space more ... clean and clear", "don't scroll down in mobile in dashboard since we have the vertical space", "first
// show a desktop with the dashboard view then morph it into something smaller that has what we need"; written, NOT looked at). The film is laid out in the mobile stage (`MobileBox`:
// the camera looks at that box and never moves). Its ONE page is its smaller self there (components/remotion/PlanningCard.jsx): the page itself whole on a monitor for the first
// second after it comes in, then a white card as wide as the stage with the names and only the hours the film is about. It is never scrolled (the plan's scroll to the team is the
// horizontal film's: the card shows 13 rows, all the film opens fits in them) and nothing moves it: rows fold open where they are, by the plan's own numbers. The plan is the
// horizontal film's: the same seconds, words, outlines and cursor, which find their targets in the card.
// THE HOURS THE CARD SHOWS: [{at: the plan's second, hours}], one window for the whole film: 09:00 AM to 04:00 PM, the hours the story's missions are scheduled at (the Opening
// Checklist's two set times, 10 and 4; three runs of the Restroom Cleaning that recurs every three hours, 9, 12 and 3; the other team's own two, 10 and 4), in eight columns of
// 70 px. The user's picture of a timeline card has six (07:00 AM to 12:00 PM); with six the mission at set times would show one of its two times and the one that recurs two of its
// runs. To have the picture's six: `[{at: -Infinity, hours: [7, 8, 9, 10, 11, 12]}]`. A second entry changes the hours at that second, with a short fade of the hours only.
const HOURS_SHOWN = [{at: -Infinity, hours: [9, 10, 11, 12, 13, 14, 15, 16]}];

export default function PlanningCut({words = null, hide = null, layout = null}) { // (`layout`: the variation's; 'narrator': the same film with the narrator's voice)
  const frame = useCurrentFrame(), config = useVideoConfig(), {fps} = config, stage = useRef(null), mobile = isMobile(config); // (a portrait picture: the mobile film, lib/remotion/mobileCore.mjs)
  const cut = useMemo(() => makePlanningCut(words ?? undefined, {layout}), [words, layout]), t = cut.planAt ? cut.planAt(frame / fps) : frame / fps;
  const s = cut.stateAt(t);
  const page = <PlanningStage state={{unit: s.unit, ops: s.ops, kitchen: s.kitchen}} bare={BOARD}/>;
  return <CutFrame cut={cut} t={t} hide={hide} stage={stage}>
    {mobile && <MobileBox/>}
    <div className="rc-pl-page" data-rc-pl="page" data-cut-part="Page">
      {/* (the mobile film: the card, with the page itself as its desktop, by the seconds since the board came in; its rows come in and fold by the card's own styles, and it is not scrolled) */}
      {mobile ? <PlanningCard state={s} t={t} age={cut.since ? cut.since(t, cut.B.board) : t - cut.B.board} shows={HOURS_SHOWN}>{page}</PlanningCard> : page}
      {!mobile && <RowPop open={s}/>}
      {!mobile && <ListScroll scroll={s.scroll}/>}
    </div>
  </CutFrame>;
}
