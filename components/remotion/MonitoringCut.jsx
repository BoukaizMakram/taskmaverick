'use client';
// Live Monitoring, the Remotion cut: a Remotion composition (1600 x 900 drawn, scaled to the video's size) made of the section's own page and cards, set by lib/remotion/monitoringCut.mjs as a
// function of the time (why it is told this way: the top of that file). Played on the All videos page by Remotion's Player (components/StoryboardRemotionCut.jsx) when live-monitoring-v2's
// variation is a Remotion cut, and rendered to an MP4 by the Remotion project D:\Documents\Saas\videos (composition LM-Cut, LM-Cut-Narrator).
// Props (Remotion's input props): `words`, the words retyped ({key: text}, lib/remotion/cutWords.mjs: the cut is made from them, `makeMonitoringCut`), `hide`, the key of the text being
// retyped, `layout` (the variation's; 'narrator': the same film with the narrator's voice).
// The frame, the title, the band and the outlines of single things are every cut's (components/remotion/CutParts.jsx). The art:
//   - ONE big board, edge to edge over the band: the web app's Overview › Personal Board (the user, 2026-11-20: it was the Course board; components/sections/MonitoringStage.jsx in its `bare` way), the FILM'S OWN ROWS
//     (lib/remotion/monitoringCut.mjs `monitoringRows`: every person collapsed, then ONE opened, her lessons in steps of three: the user, 2026-11-23) as they are at that second (`runRows`: every
//     timer a second a second). What is done on the page as it is drawn is every dashboard's (components/remotion/BoardParts.jsx; lib/remotion/boardCore.mjs says the way): the opened person's
//     rows unfold (`RowsFold`), the list goes down three rows between two columns (`ListScroll`), a column's three missions are outlined as a VERTICAL block with its title (`BoardMarks`)
//   - then, with no board: the lesson that waited too long on its own card and the alert ticket it raises, an arrow between them (the section films' pieces, components/remotion/SectionParts.jsx)
// Classes of its own: .rc-lm-* (components/remotion/MonitoringCut.css).
import {useMemo, useRef} from 'react';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import {CutFrame, MobileBox} from './CutParts';
import {Arrow, ArrowDown, Card, Layer} from './SectionParts';
import {BoardMarks, ListScroll, RowsFold} from './BoardParts';
import MonitoringStage, {runRows} from '../sections/MonitoringStage';
import {BOARD, makeMonitoringCut, monitoringRows} from '@/lib/remotion/monitoringCut.mjs';
import {CARD} from '@/lib/remotion/sectionCore.mjs';
import {MOBILE, isMobile} from '@/lib/remotion/mobileCore.mjs';
import '../EfficiencyStoryDemo.css';       // (the films' shared pieces the sections' art leans on, as components/sections/SectionStage.jsx imports them)
import '../ImprovedQualityDemo.css';
import '../ImprovedQualityV2Demo.css';     // .iq2-report (the web window)
import '../LiveOversightDemo.css';         // .iq-ow-*, .iq-ol-page (the Overview)
import '../EfficiencyV2Demo.css';
import '../web/web.css';                   // .ow-* (the workspace)
import '../sections/sections.css';
import '../sections/sectionStyles';        // .sec-lm-* (the Course board)
import './OversightCut.css';               // .rc-lo-board, .rc-lo-page: the page edge to edge, no border, corners or shadow
import './MonitoringCut.css';

// THE MOBILE FILM (a vertical picture; the user, 2026-11-23: "when you go to a different scene, it's like you zoom in on something, then you zoom out, then you move left ... I don't
// want that ... just like you change to the drawer setup mission with the ticket in a view that doesn't zoom in and zoom out whatsoever ... the drawer setup on top, then the tickets
// on the bottom"; written, NOT looked at): the film is laid out in the mobile stage (`MobileBox`: the camera looks at that box and never moves). The board is its smaller self there
// (CompactBoard.jsx) and does not go off to the left: it fades where it is as the lesson's card comes in ITS place, at the top; the ticket it raises pops UNDER it, the arrow going
// down from the lesson to it (`STACK`: the cards `k` times the board's, `gap` px between them, the two centered in the stage). The plan is the horizontal film's: the same seconds.
const STACK = (() => {
  const k = 2.1, gap = 104, w = CARD.w * k, top = CARD.h * k, under = CARD.ticket * k, F = MOBILE.frame;
  const x = F.x + (F.w - w) / 2, y = F.y + (F.h - (top + gap + under)) / 2;
  return {k, x, y, under: y + top + gap, mid: x + w / 2, from: y + top + 14, to: y + top + gap - 14};
})();
export default function MonitoringCut({words = null, hide = null, layout = null}) { // (`layout`: the variation's; 'narrator': the same film with the narrator's voice)
  const frame = useCurrentFrame(), config = useVideoConfig(), {fps} = config, stage = useRef(null), mobile = isMobile(config);
  const cut = useMemo(() => makeMonitoringCut(words ?? undefined, {layout}), [words, layout]), t = cut.planAt ? cut.planAt(frame / fps) : frame / fps;
  const s = cut.stateAt(t), b = s.board, c = s.cards;
  // (the mobile film: the lesson's card at the top of the stage, the ticket under it, where they stay; the horizontal film: side by side, the lesson's card coming in from the right)
  const lesson = mobile ? {...c.lesson, x: STACK.x, y: STACK.y, k: STACK.k} : c.lesson, ticket = c.ticket && mobile ? {...c.ticket, x: STACK.x, y: STACK.under, k: STACK.k} : c.ticket;
  // the board's rows at this second: they change with the whole seconds and with the person that is opened, not with every picture
  const rows = useMemo(() => runRows(monitoringRows(b.opened), {elapsed: b.elapsed}), [b.elapsed, b.opened]);
  return <CutFrame cut={cut} t={t} hide={hide} stage={stage} over={<BoardMarks cut={cut} t={t} stage={stage}/>}>
    {/* 1 to 6 · the Personal Board, edge to edge over the band (on the board All storyboards the page is one piece, "Board": MonitoringStage names it in its `bare` way; the camera's move
        away from it is on that piece itself) */}
    {mobile && <MobileBox/>}
    {b.op > 0.001 && <div className="rc-lm-page" data-rc-layer="page">
      <MonitoringStage bare={{...BOARD, x: mobile ? 0 : b.x, op: b.op}} rows={rows}/>
      <RowsFold open={b.fold.open} rows={b.fold.rows}/>
      <ListScroll scroll={b.scroll}/>
    </div>}
    {/* 6, 7 · the lesson that waited too long on its own card, the Performance Delays ticket it raises at its right, the arrow from the lesson to it */}
    {c.op > 0.001 && <Layer id="cards" op={c.op}>
      {c.arrows.map(a => (mobile ? <ArrowDown key={a.id} a={{from: [STACK.mid, STACK.from], to: [STACK.mid, STACK.to], op: a.op}} s={1.7}/> : <Arrow key={a.id} a={a}/>))}
      <Card c={lesson} name={`Lesson ${lesson.mission.title}`}/>
      {ticket && <Card c={ticket} name={ticket.mission.title}/>}
    </Layer>}
  </CutFrame>;
}
