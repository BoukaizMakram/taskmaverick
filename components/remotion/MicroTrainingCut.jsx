'use client';
// Micro-Training ("Training Innovation" on the page), the first of the website's new videos: a Remotion composition (1600 x 900 drawn, scaled to the video's size) made of the
// product's own pieces, each set by lib/remotion/microTrainingCut.mjs as a function of the time (the script, the scenes and why: the top of that file). Played on the page Website
// videos (/storyboard?video=website-videos) by Remotion's Player (components/StoryboardRemotionCut.jsx), and rendered by the Remotion project D:\Documents\Saas\videos (MT-Cut ...).
// LOOKED AT AS STILLS on 2026-12-01 (a frame a second and every change of screen, exports/mt-frames/; docs/storyboard.md, "Training Innovation: the glitch pass on frames");
// NOT played in motion or rendered. The notes below that say "NOT looked at" are older than that pass.
// Props (Remotion's input props): `words`, the words retyped ({key: text}, lib/remotion/cutWords.mjs), `hide`, the key of the text being retyped, `layout` ('narrator': the narrator's film).
// The frame, the title, the band, the cursor, the outlines are every cut's (CutParts.jsx); the pieces are the Training films': the product's phone (`Device` round a PhoneShell) with
// Ben R's face on its island (it was Anna F's: the user, 2026-11-25, "I prefer male") and a Media mission paged inside it (`LessonMission`), the web Timeline (CoachingStage), Automated Coaching's tags (`Tags`), Dynamic Testing's test (trainingParts `Panel`, `Question`) and the lessons its wrong answers raise, Reactive Training's audit (`AuditPanel`) and the two lessons its
// Fail raises, Learning Efficiency's Closing Checklist with its training (LearningStage `Work`) and the team's tablet with its Knowledge Base; the records are the REPORT
// (MicroTrainingReport.jsx: the Data Board's page, since 2026-11-28; they were the Personal Board's History); the two first scenes are DRAWN art, a busy week (`WeekArt`).
// The micro-lesson opens with ITS THREE LESSONS ON ONE PAGE (`LessonMission`'s `onePage`: no page of lessons, no Claim, no swipe); at their words the text is outlined, the audio
// lesson is played and HEARD (`LessonAudio`, in a pause of the narrator's line), the video plays (a tenth comment, the same day, and the user's answer to its first version).
// THE RECORDS ARE THE REPORT, from "Training records can be readily retrieved" on (the user, 2026-11-28; components/remotion/MicroTrainingReport.jsx): opened level by level,
// then grouped by mission and searched by a name; the Personal Board's History is no longer in the film.
// SINCE THE USER'S COMMENTS OF 2026-11-27 (written, NOT looked at or played): every mission is first its CARD on his board, its type outlined by the plan, then opened over the
// board (`BoardCard`, `BOARD_TABS`, `seen`); repetition and the critical lesson are on the Timeline (the two missions side by side are gone); the checklist's lesson is a quiz,
// then a video; and the film shows the REPORTS (TrainingDataStage's Reports page, then the film's own report).
// THE MOBILE FILM (a vertical picture, the look `remotion-mobile`) is laid out in the mobile stage (`MobileBox`: the camera looks at that box and never moves): her phone as tall as
// the stage in its middle; the Timeline as its smaller card (CoachingTimeCard: the desktop first, then the card); the rows as they are (they are inside the stage's width); the
// test's and the audit's phone at the top at its own size and what they raise UNDER it, the arrows out of the answers and down (phoneStackMobile.mjs, Dynamic Testing's and
// Reactive Training's mobile arrangements); the records as the board's own smaller card (CompactBoard.jsx, given by the mobile frame); the week with narrower days and taller
// places (`WEEK_GEO.mobile`); the tablet as wide as the stage; the Timeline's card has the film's day / week / month boxes (`picks`) and, from the repetition on, the days the
// lessons come back on (`MOB.repeat`); the Reports page and the Training Summary are Data & AI's smaller cards (TrainingDataCompact.jsx: the desktop first, `deskHold`).
import {useLayoutEffect, useMemo, useRef, useState} from 'react';
import {Img, useCurrentFrame, useVideoConfig} from 'remotion';
import {CutFrame, CutVideo, MobileBox} from './CutParts';
import {Card, Crew, Device, Layer, LessonAudio, LessonMission, PanelScroll, TagIcon} from './SectionParts';
import {AnswerArrow} from './MobilePhoneStack';
import {PHONE_STACK, reactiveMobile, testingMobile} from './phoneStackMobile.mjs';
import {Tags, Zoomed} from './CoachingCut'; // (Automated Coaching's tags, and its camera on the Timeline: the CEO, 2026-11-30, "I would just zoom")
import {MotionTablet, running} from './MotionBoard';
import {BoardMarks} from './BoardParts'; // (the History board's columns, outlined whole: every dashboard's way)
import {CompactBoardContext, useCompactBoard} from './CompactBoard';
import {OverviewBoard} from '../sections/MonitoringStage'; // (the Overview's board: the Personal Board's History, popped over the report)
import {ReportsCard} from './TrainingDataCompact'; // (the mobile film's smaller Reports page: Data & AI's)
import {ReportMenu, TrainingReport, TrainingReportCard} from './MicroTrainingReport'; // (the film's own report: its levels, its Group by, its column's search)
import {CoachingTimeCard} from './CoachingTimeCard';
import CoachingStage from '../sections/CoachingStage';
import LearningStage, {LEARNING_MISSIONS} from '../sections/LearningStage';
import TrainingDataStage from '../sections/TrainingDataStage'; // (the Reports page: Data & AI's)
import {AuditPanel, REACTIVE_BASE} from '../sections/ReactiveStage';
import {Panel, Question} from '../sections/trainingParts';
import {KnowledgeBase} from '../ImprovedQualityV2Panels';
import PhoneShell from '../PhoneShell';
import MissionChip from '../MissionChip';
import {AVATAR} from '../sections/parts';
import {AUDIT_AT, AUDIT_COPY, AUDIT_TEAM, HIST, HISTORY_COLUMNS, HISTORY_RANGE, HISTORY_SEEN, historyRows, BEN_LESSONS, BOARD, CRITICAL_DAYS, DESK_LESSONS, DESK_PEOPLE, KB, PHONE_AT, LIFT, TABLET_POST, TABLET_WORK, PICKS, REPORT_LIST, STACK, TEST, TEST_ANSWERS, TILE_META, TIMES_AT, TIMELINE_PEOPLE, WEEK, WEEK_TRAINING, WORK_COPY, makeMicroTrainingCut} from '@/lib/remotion/microTrainingCut.mjs';
import {LEVEL as TEST_LEVEL, PEOPLE as TEST_PEOPLE, TREE as TEST_TREE, placesOf as testPlaces} from '@/lib/remotion/testingCut.mjs';
import {CUT_W, OUT, POP, clamp, mix} from '@/lib/remotion/cutCore.mjs';
import {BIG_PHONE, DEVICE, IN_PHONE, TABLET} from '@/lib/remotion/sectionCore.mjs';
import {TABLET as TABLET_PX} from '@/lib/remotion/efficiencyCut.mjs'; // (the tablet as the site draws it: its box and its frame in it, for the mobile film's tablet)
import {MOBILE, isMobile} from '@/lib/remotion/mobileCore.mjs';
import {layerMotion} from '@/lib/remotion/motionCore.mjs'; // (the motion look: how a layer comes in and goes)
import '../EfficiencyStoryDemo.css';       // (the films' shared pieces the sections' art leans on, as Automated Coaching's film imports them)
import '../ImprovedQualityDemo.css';
import '../ImprovedQualityV2Demo.css';
import '../LiveOversightDemo.css';
import '../EfficiencyV2Demo.css';
import '../web/web.css';
import '../sections/sections.css';
import '../sections/sectionStyles';
import './OversightCut.css';               // .rc-lo-board: the web page edge to edge
import './CoachingCut.css';                // .rc-co-*: the tags, the rows, a face on a phone
import './QualityCut.css';                 // .rc-iq-kb, .rc-iq-tablet: the tablet's menu and the Knowledge Base over its board
import './MicroTrainingCut.css';
import {MotionAsk, MotionBoth, MotionEvents, MotionOrbit, MotionPile, MotionSilos, MotionUseful, MotionYear} from './MicroTrainingMotion'; // (the motion look's own scenes: the pile of pills, the logo and its lessons, the year of lessons, what the records are useful for)

const PURPLE = '#7b3cf0'; // (the arrows of the flows: components/sections/parts.jsx)
const round = n => Math.round(n * 100) / 100;

// ---- where the mobile film puts things (the film's px, in the mobile stage `MOBILE.frame`: x 370 to 1230, y 6 to 1106) ----
const MOB = (() => {
  const F = MOBILE.frame, kT = 1.27, cx = F.x + F.w / 2;
  const tw = F.w * TABLET_PX.w / TABLET_PX.frame.w, tk = tw / TABLET_PX.w; // (the tablet's box, so that its frame is as wide as the stage: Learning Efficiency's)
  // (`days`: the days the Timeline's card shows: the first eight, a day and a week of them outlined; `repeat`: from the repetition on, the days the critical lesson comes back on,
  // so that both lessons' days are all there: the one that repeats on five of them, the critical one on every one; `swap`: the days going and coming back, plan seconds)
  return {tall: {k: kT, x: cx - (DEVICE.w * kT) / 2, y: F.y + 24}, days: Array.from({length: 8}, (_, i) => i + 1), repeat: CRITICAL_DAYS, swap: 0.5, cardY: PHONE_STACK.top.bottom + 110,
    tablet: {x: F.x - TABLET_PX.frame.x * tk, y: F.y + (F.h - TABLET_PX.frame.h * tk) / 2 - TABLET_PX.frame.y * tk, w: tw}};
})();
const MT = testingMobile(TEST_PEOPLE), MR = reactiveMobile(); // (the test's and the audit's places under their phone: Dynamic Testing's and Reactive Training's mobile films)
// the Timeline as this film has it: Ben R's group open with his own lessons, Anna F's folded, the day / week / month outlines (`PICKS`)
// (the film's own Timeline: its people, ten to fill the page, no Positions column, Ben R's lessons, the day / week / month boxes: the user, 2026-11-28)
// (since 2026-11-30 the page is full to its bottom edge with ONE person's timeline: Ben R first and opened with his twelve lessons, Anna F and Carla M closed, the last two lines:
// the plan's `DESK_PEOPLE`)
const TIMELINE = {view: 'timeline', picks: PICKS, annaP: 0, benP: 1, lessons: {...DESK_LESSONS, ben: BEN_LESSONS}, staff: DESK_PEOPLE, positions: false};
// (the mobile film's card: its eight people and Ben R's first FOUR lessons, the ones the film is about: twelve would not fit its frame)
const CARD_LESSONS = {ben: BEN_LESSONS.slice(0, 4)};
const FOLD = 12; // (the room between two cards on the phone's board: a card that folds away takes it with it)
const IN_TEST = '[data-rc-layer="test"]', IN_AUDIT = '[data-rc-layer="audit"]';

// a face on a phone, over its island (as Automated Coaching's are)
export function Face({at, size}) {
  const s = size * at.k / PHONE_AT.k;
  return <div className="sec-tr-face rc-co-face" data-cut-part="Person Ben R" style={{left: at.x + (DEVICE.w * at.k - s) / 2, top: at.y + PHONE_AT.island * at.k - s / 2, opacity: (at.op ?? 1).toFixed(3)}}>
    <Img className="adx-avatar" src={AVATAR.ben} alt="" style={{width: s, height: s}}/>
  </div>;
}
// a mission's person, AT THE RIGHT OF ITS CARD (Reactive Training's): the avatar, `s` px, its top left at x, y, its name under it; it pops with its card. `over`: the mobile film's
// way, the avatar and the name side by side in one line, OVER its card
export function Person({who, x, y, s, pop = 1, over = false}) { // (exported, 2026-11-30: Auditing Effectively's tree has the same people at the right of their cards)
  return <div className={`sec-tr-face rc-wm-person${over ? ' is-over' : ''}`} data-cut-part={`Person ${who.name}`} style={{left: x, top: y, width: s, opacity: clamp(pop / 0.6).toFixed(3), transform: pop < 1 ? `scale(${mix(0.6, 1, POP(clamp(pop))).toFixed(4)})` : undefined}}>
    <Img className="adx-avatar" src={AVATAR[who.key]} alt="" style={{width: s, height: s}}/><b>{who.name}</b>
  </div>;
}
// a purple line out of an answer to a card: straight when the two are level, else along to `bus` (an x), up or down to the card's level, into its left edge; drawn like a trim
// path (`p`), its head once it is there. Its own svg, the picture's size
export function Elbow({from, bus, to, p = 1}) { // (exported, 2026-11-30: the same)
  const [x1, y1] = from, [x2, y2] = to;
  const d = Math.abs(y1 - y2) < 1 ? `M${round(x1)} ${round(y1)}L${round(x2)} ${round(y2)}` : `M${round(x1)} ${round(y1)}L${round(bus)} ${round(y1)}L${round(bus)} ${round(y2)}L${round(x2)} ${round(y2)}`;
  return <svg className="rc-wm-lines" data-cut-part="Arrow" viewBox="0 0 1600 900" fill="none" stroke={PURPLE} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={d} pathLength="1" strokeDasharray="1" strokeDashoffset={(1 - p).toFixed(4)} strokeWidth="3"/>
    {p > 0.96 && <path d={`M${round(x2 - 18)} ${round(y2 - 10)}L${round(x2)} ${round(y2)}L${round(x2 - 18)} ${round(y2 + 10)}`} strokeWidth="4.5" opacity={((p - 0.96) / 0.04).toFixed(3)}/>}
  </svg>;
}

// ---- 1 and 2 · THE DRAWN WEEK (the user, 2026-11-26, of the two photographs that were here: "the images looks really bad, make some sort of art instead of images"; written, NOT
// looked at). Not the product's UI: five days, a column each (`WEEK.days`) with four places; the week's work is slate blocks that drop into them; the one yellow block is
// Training. Everything is set by the plan's clock (`w`, lib/remotion/microTrainingCut.mjs `week`): the block hops from a day to another as work takes its place, falls out under
// the week gray and struck through, then comes back yellow and breaks into five small lessons, each sliding into the little room a task gives up, a check popping on each.
// Where things stand (the film's px): `desk`, over the band (the columns x 260 to 1340, y 96 to 584; the fallen block down to y 706); `mobile`, in the mobile stage (narrower
// columns, taller places). The film's own colors: the caption's yellow (#ffec00) on its dark, the product's red for the strike ----
// (SINCE THE CEO'S REVIEW OF 2026-11-30, docs/meetings/2026-11-30-ceo-review.md: a CALENDAR, four days, narrower so that it fits the phone's picture too; a white column under a
// blue header with its day in strong white; every task a white box with its NAME and its HOUR; only Training is yellow, "Training · 1 hour", then the small "Micro training · 2 min".
// The desk's columns x 378 to 1222, y 96 to 580. `.rc-wm-*` in MicroTrainingCut.css)
const WEEK_GEO = {
  desk: (() => { const n = WEEK.days.length, cw = 196, gap = 20, w = n * cw + (n - 1) * gap; return {x: Math.round((CUT_W - w) / 2), y: 96, cw, gap, head: 52, place: 96, pg: 12, inset: 12, pill: 26, font: 20, day: 16, name: 16, hour: 12, small: 12, micro: 14}; })(),
  mobile: (() => {
    const F = MOBILE.frame, n = WEEK.days.length, cw = 196, gap = 14, head = 60, place = 150, pg = 14, inset = 10, w = n * cw + (n - 1) * gap, h = head + WEEK.places * place + (WEEK.places - 1) * pg + inset + 26 + place;
    return {x: F.x + (F.w - w) / 2, y: F.y + (F.h - h) / 2, cw, gap, head, place, pg, inset, pill: 38, font: 22, day: 19, name: 19, hour: 15, small: 15, micro: 15.5};
  })(),
};
const smooth = p => p * p * (3 - 2 * p);
function WeekArt({w, mobile}) {
  const G = mobile ? WEEK_GEO.mobile : WEEK_GEO.desk, last = WEEK.places - 1;
  const colX = d => G.x + d * (G.cw + G.gap), placeY = p => G.y + G.head + p * (G.place + G.pg), wide = G.cw - 2 * G.inset;
  // (the small lessons land in the LAST place, HALF a task's height (`small`); the days then end under them: `w.shrink` 0 to 1 takes the other half off. "make the
  // microtraining last and make all of them missions same size, and only keep microtraining half size", 2026-12-01. The fallen block lies where the days ended before)
  const small = G.place / 2, bottom0 = placeY(last) + G.place + G.inset, bottom = bottom0 - (w.shrink ?? 0) * (G.place - small), fallY = bottom0 + 26;
  // the Training block: on the last place of the day it is at, in the air between two days, then fallen under the week
  const b = w.block, slot = d => ({x: colX(d) + G.inset, y: placeY(last)});
  let at = slot(WEEK.hops[0][0]);
  for (const h of b.hops) if (h.p > 0) { const from = slot(h.from), to = slot(h.to), e = smooth(h.p); at = {x: mix(from.x, to.x, e), y: mix(from.y, to.y, e) - Math.sin(Math.PI * h.p) * G.place * 0.6}; }
  const fall = smooth(b.fall), gray = b.fall * (1 - b.back), blockY = mix(at.y, fallY, fall);
  return <div className="rc-wm-week" data-cut-part="Week" style={{opacity: w.op < 1 ? w.op.toFixed(3) : undefined}}>
    {w.days.map((d, i) => <div key={d.name} className="rc-wm-day" style={{left: colX(i), top: G.y, width: G.cw, height: bottom - G.y, opacity: d.in.toFixed(3), transform: `translateY(${((1 - d.in) * 18).toFixed(2)}px)`}}>
      <b style={{height: G.head, fontSize: G.day}}>{d.name}</b>
    </div>)}
    {w.work.map(k => { const q = POP(clamp(k.pop));
      return <div key={`${k.day}-${k.place}`} className="rc-wm-task" data-cut-part={`Task ${k.name}`} style={{left: colX(k.day) + G.inset, top: placeY(k.place), width: wide, height: G.place,
        opacity: clamp(k.pop * 1.6).toFixed(3), transform: `translateY(${(-(1 - q) * 26).toFixed(2)}px)`}}><b style={{fontSize: G.name}}>{k.name}</b><small style={{fontSize: G.hour}}>{k.hour}</small></div>; })}
    {/* the small lessons: out of the fallen block, each to its day's LAST place, half a task's height; its check, then a short glow */}
    {w.lessons.map(l => { const e = smooth(l.fly), from = {x: at.x, y: fallY + (G.place - small) / 2}, to = {x: colX(l.day) + G.inset, y: placeY(last)};
      return <div key={l.day} className="rc-wm-lesson" data-cut-part={`Small lesson ${w.days[l.day].name}`} style={{left: mix(from.x, to.x, e), top: mix(from.y, to.y, e), width: wide, height: small, opacity: clamp(l.fly * 3).toFixed(3),
        transform: `scale(${(mix(0.7, 1, e) * (1 + 0.06 * l.glow)).toFixed(4)})`, boxShadow: `0 0 ${(10 + 22 * l.glow).toFixed(1)}px rgb(255 236 0 / ${(0.25 + 0.45 * l.glow).toFixed(3)})`}}>
        <b style={{fontSize: G.micro}}>{WEEK_TRAINING.small}</b><small style={{fontSize: G.hour}}>{WEEK_TRAINING.short}</small>
        <u style={{transform: `scale(${POP(clamp(l.check)).toFixed(4)})`, opacity: clamp(l.check * 2).toFixed(3)}}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg></u>
      </div>; })}
    {b.gone < 1 && <div className="rc-wm-training" data-cut-part="Training block" style={{left: at.x, top: blockY, width: wide, height: G.place, fontSize: G.font,
      opacity: (clamp(b.pop * 1.6) * mix(1, 0.5, gray) * (1 - b.gone)).toFixed(3), filter: gray > 0.001 ? `grayscale(${gray.toFixed(3)})` : undefined,
      transform: `rotate(${(-5 * fall * (1 - b.back)).toFixed(2)}deg) scale(${(mix(0.86, 1, POP(clamp(b.pop))) * (1 - 0.25 * b.gone)).toFixed(4)})`}}>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 6.5C10 5 7 4.5 4 5v13c3-.5 6 0 8 1.5 2-1.5 5-2 8-1.5V5c-3-.5-6 0-8 1.5zM12 6.5v13"/></svg>
      <b>{WEEK_TRAINING.name}</b><small>{WEEK_TRAINING.long}</small>
      {b.strike > 0 && b.back < 1 && <i className="rc-wm-strike" style={{transform: `scaleX(${b.strike.toFixed(4)})`, opacity: (1 - b.back).toFixed(3)}}/>}
    </div>}
  </div>;
}

// 1 to 4 · Anna F's Personal Board: each card can fold away (`fold`: 1 there, 0 gone, the room it took going with it), pop in, gray out and be struck through; the opened mission
// is the board's `overlay`, paged as the real software pages a Media mission
function Board({ph}) {
  return <PhoneShell title="Personal Board" tabs={[{label: `Open - ${ph.counts.open}`, active: true}, {label: `Claimed - ${ph.counts.claimed}`}, {label: 'Closed - 0'}]} overlay={ph.mission ? <LessonMission m={ph.mission}/> : null}>
    {ph.cards.map(c => { const v = clamp(c.fold), q = POP(clamp(c.pop));
      return <div key={c.id} className="rc-wm-fold" style={{gridTemplateRows: `${v.toFixed(4)}fr`, marginBottom: v < 1 ? `${(-(1 - v) * FOLD).toFixed(2)}px` : undefined, opacity: v < 1 ? v.toFixed(3) : undefined}}>
        <div style={{overflow: v < 1 ? 'hidden' : undefined}}>
          <div className={`es-phone-mission sec-phone-card rc-wm-card${c.pressed ? ' is-pressed' : ''}`} data-iq-target={c.id}
            style={{opacity: Math.min(1, c.pop * 1.6) * mix(1, 0.55, c.dim ?? 0), filter: c.dim ? `grayscale(${c.dim.toFixed(3)})` : undefined, transform: `scale(${((0.86 + 0.14 * q) * (1 + 0.035 * (c.bump ?? 0))).toFixed(4)})`}}>
            <MissionChip kind={c.kind} title={c.title} points={c.points} date={c.date} time={c.time} pillTime={c.pill} pillClass={`chip--${c.tone}`}/>
            {c.strike > 0 && <i className="rc-wm-strike" data-cut-part="Strike" style={{transform: `scaleX(${c.strike.toFixed(4)})`}}/>}
          </div>
        </div>
      </div>; })}
  </PhoneShell>;
}

// ---- A MISSION IS FIRST ITS CARD ON HIS BOARD (the user, 2026-11-27, a comment on the film: "show the mission and highlight it's type before going inside it, always in all
// videos we have to be clear ... we show the mission highlight what matters then get inside"; written, NOT looked at): the test, the audit and the checklist are each a card on
// his Personal Board (the product's own card: its type, "Test", is what the plan outlines, `.chip-kind`), pressed by the cursor; the mission then comes in over the board
// (`open`: 0 to 1: its panel's opacity). `BoardCard`: the card; `BOARD_TABS`: the board with that one mission on it ----
export const BOARD_TABS = [{label: 'Open - 1', active: true}, {label: 'Claimed - 0'}, {label: 'Closed - 0'}];
export function BoardCard({c}) {
  return <div className={`es-phone-mission sec-phone-card rc-wm-card${c.pressed ? ' is-pressed' : ''}`} data-iq-target={c.id}>
    <MissionChip kind={c.kind} title={c.title} points={c.points} date={c.date} time={c.time} pillTime={c.pill} pillClass={`chip--${c.tone}`}/>
  </div>;
}
// ---- A MISSION OPENS OUTSIDE THE PHONE (the user, 2026-11-28: "when going to a different mission make it look better, like a clear transition ... in between show nothing",
// then "show the mission chip in a phone but on click show a mission outside phone"; written, NOT looked at): the card is on his board, in his phone; pressed, the phone goes
// (`board`: 1 to 0), there is nothing for a moment, and the mission comes in by itself at the same place, no phone round it (`open`: 0 to 1; SectionParts `Device bare`).
// The plan says the two (`board`, `open`: lib/remotion/microTrainingCut.mjs `SWAP`). `children`: the opened mission (what a PhoneShell's overlay takes) ----
// (SINCE 2026-11-30, the user: "a cursor comes click on mission then the phone fully disappears then the mission chip itself expands to the mission, also fix the issue in image,
// move it up to be same as phone covering the whole space", then of the mission's own summary standing in for the card: "this mission chips has a different position, I want to
// be exactly the one we click it is the one I want it to be expanded"): THE CARD THAT IS CLICKED IS WHAT EXPANDS. Over the phone, a copy of the very same card in the very
// same place (the phone drawn again with only its card seen, `.rc-wm-cardonly`) stays while the phone fades out under it; then the card's box grows into the whole mission
// (a box AS BIG AS THE PHONE, `.rc-wm-full`, its panel laid out to fill it, `FULL`): the mission is clipped to the card's box, measured on the copy each picture, and the clip
// opens to the phone's whole box as `expand` goes from 0 to 1, its corners from the card's to the mission's, while the card fades out over the first part of it
// (a panel is scaled about its MIDDLE, as `IN_PHONE` has it: its box is put so that, scaled, it is the phone's own box. It was put at 0, 0, so it stood 41 px too high and
// 20 px too far left, cut by the picture's top: the user, 2026-11-30, "fix it it looks trimmed")
export const FULL = (() => { const scale = DEVICE.w / 360, height = DEVICE.h / scale; return {left: (DEVICE.w - 360) / 2, top: (DEVICE.h - height) / 2, scale, height}; })();
const LSN_FULL = (() => { const k = DEVICE.w / (DEVICE.w - 2 * DEVICE.bezel); return {k, devH: DEVICE.h / k + 2 * DEVICE.bezel + DEVICE.status}; })(); // (the product's Media mission filling a box as big as the phone: how many times bigger, and the phone it is laid out for)
const MORPH = {card: 10, full: 20, fade: 0.45}; // the card's corners and the mission's (the phone's px); the card is gone once `expand` is at `fade`
export function Swap({at, board, open, expand = 1, name, card, cardId, anchor = false, plain = false, tabs = BOARD_TABS, children}) { /* (`tabs`: the board's own counts, Certification Tracking's renewal: nothing is posted until it is; 2026-12-03, additive) */ // (`plain`: the opened mission has NO CARD OF ITS OWN AT ITS TOP, its header says what it is; the user, 2026-12-01, a cross on the checklist's summary: "u see how missions shows up with no mission at the top, do it for all of them"; what starts under the clicked card is then its header) // (`anchor`: the mission's summary starts under the card, below; this film asks for it, the other website videos have not yet) // (exported for the other website videos: the same opening, 2026-11-30)
  const op = at.op ?? 1, mop = op * open, e = clamp(expand), box = useRef(null), only = useRef(null);
  useLayoutEffect(() => {
    const el = box.current;
    if (!el) return;
    const chip = only.current?.querySelector(`[data-iq-target="${cardId}"]`), inner = anchor ? [...el.children] : [];
    for (const n of inner) n.style.transform = '';
    if (e >= 1 || !chip) { el.style.clipPath = ''; return; }
    const B = el.getBoundingClientRect(), C = chip.getBoundingClientRect(), s = B.width / DEVICE.w || 1, f = 1 - e; // (the box's own px: the phone's)
    const inset = [C.top - B.top, B.right - C.right, B.bottom - C.bottom, C.left - B.left].map(v => `${(Math.max(0, v / s) * f).toFixed(2)}px`).join(' ');
    el.style.clipPath = `inset(${inset} round ${(MORPH.card + (MORPH.full - MORPH.card) * e).toFixed(2)}px)`;
    // (WHAT IS UNDER THE CARD AS IT GROWS IS THE MISSION'S OWN SUMMARY, the same mission's type, name and timer (2026-12-01, seen on the frames: the box opened on whatever
    // part of the mission happened to lie where the card was, a step's question and half an answer, the card fading over it). The mission is drawn lower by as much as its
    // summary is over the card, so the summary starts exactly under the card, and it comes up to its own place as the box opens; its header comes out from over the card)
    const sum = anchor ? el.querySelector(plain ? '.iq2-m-head' : '.iq2-m-summary')?.getBoundingClientRect() : null, dy = sum ? ((C.top - sum.top) / s) * f : 0;
    for (const n of inner) n.style.transform = `translateY(${dy.toFixed(2)}px)`;
  });
  const cardOp = mop * (1 - clamp(e / MORPH.fade));
  return <>
    {board > 0.001 && <><Face at={{...at, op: op * board}} size={PHONE_AT.face}/>
      <Device x={at.x} y={at.y} k={at.k} op={op * board} name={`Phone ${name}`}><PhoneShell title="Personal Board" tabs={tabs}>{card}</PhoneShell></Device></>}
    {open > 0.001 && <div ref={box} className={`rc-wm-full${plain ? ' is-plain' : ''}`} data-cut-part={name} style={{width: DEVICE.w, height: DEVICE.h, transform: `translate(${at.x.toFixed(2)}px, ${at.y.toFixed(2)}px) scale(${at.k.toFixed(4)})`, opacity: mop < 1 ? mop.toFixed(3) : undefined}}>{children}</div>}
    {open > 0.001 && e < 1 && <div ref={only} className="rc-wm-cardonly" aria-hidden="true" style={{opacity: cardOp.toFixed(3)}}>
      <Device x={at.x} y={at.y} k={at.k} op={1} name={`Card ${name}`}><PhoneShell title="Personal Board" tabs={tabs}>{card}</PhoneShell></Device></div>}
  </>;
}

// ---- 6 · THE LESSONS OF A DAY AS THEIR CARDS, in a dark panel at the right of the Timeline (the CEO's review of 2026-11-30: "use the chips, use the times, day one, day two, day
// three, day four, how it accumulates"; written, NOT looked at): its title (the day, or "Day by day"), a row a card (the product's mission card, SectionParts `Card`, its timer
// the time the lesson takes, popping as he says "less than one minute"; "Day 1" ... at its left once the days are counted), the total under them counting up. All in stage px
// (`STACK`); the horizontal film only (the mobile film's card stays as it was) ----
function DayStack({st}) {
  const S = STACK, h = 129 * S.k, x = st.rows.some(r => r.label) ? S.x + S.pad + S.label : S.x + (S.w - 334 * S.k) / 2, y0 = S.y + S.pad + S.head; // (the cards in the middle, or at the right of their days)
  const height = S.pad * 2 + S.head + Math.max(1, st.rows.length) * (h + S.gap) + (st.total.op > 0.001 ? S.total : 0); // (no empty room under the cards while the total is not shown, seen 2026-12-01)
  return <div className="rc-wm-stack-layer" style={{opacity: st.op < 1 ? st.op.toFixed(3) : undefined}}>
    <div className="rc-wm-stack" data-cut-part="Lessons of the day" style={{left: S.x, top: S.y, width: S.w, height}}>
      <b className="rc-wm-stack-title" style={{height: S.head}}>{st.title}</b>
      <div className="rc-wm-stack-total" style={{opacity: st.total.op.toFixed(3)}}><span>Total time</span><time>{st.total.text}</time></div>
    </div>
    {st.rows.map((r, i) => <div key={r.id} className="rc-wm-stack-row">
      {r.label && <span className="rc-wm-stack-day" style={{left: S.x + S.pad, top: y0 + i * (h + S.gap) + h / 2, opacity: Math.min(1, r.mission.pop * 1.6).toFixed(3)}}>{r.label}</span>}
      <Card c={{id: r.id, x, y: y0 + i * (h + S.gap), k: S.k, pop: r.mission.pop, mission: r.mission}} name={`Card ${r.mission.title}`} pill={r.pill}/>
    </div>)}
  </div>;
}

// ---- 6, 7 · THE LESSONS AS CARDS IN THE MIDDLE, THE DASHBOARD GONE (the user, 2026-12-01: "fade out the board and make the missions in middle of screen and show next also without
// dashboard"; written, NOT looked at): a set of cards in a row (or rows) in the middle of the picture, each card at its own SLOT so that the row does not move as they come
// (`slot` of `n`), a day's or a week's name over each (`label`, the site's blue), "x2" on a card that came back again that week (`badge`, the caption's yellow), and a line under
// them (`note`: the total, a month and a year, how many times). The pair glides out of the panel it was in to its place (`glide`, the horizontal film). The mobile film: two
// columns (one for the pair), in the middle of its stage ----
// (ONE UNDER THE OTHER, BIGGER, since the CEO's review of 2026-12-02: "we got a lot of space, we can make them bigger ... vertically, one on top of each other": the pair, the
// weeks and the critical lesson's weeks are ONE COLUMN in the middle of the room over the words (`col`: its cards' size, the room between two), each one's label at its LEFT and
// the count at the column's RIGHT (under it in the mobile film); the four days stay a row, four across)
const LINE = {
  desk: {cx: CUT_W / 2, cy: 340, gap: 40, rowGap: 34, label: 44, note: 62, k: {pair: 1.15, days: 1, weeks: 1, critical: 0.8}, // (days: the cards at their own size, four across the picture)
    cols: {pair: 2, days: 4, weeks: 4, critical: 5}, col: {pair: {k: 1.6, gap: 46}, weeks: {k: 1.2, gap: 22}, critical: {k: 0.97, gap: 16}}, top: 30, bottom: 730},
  mobile: {cx: MOBILE.frame.x + MOBILE.frame.w / 2, cy: MOBILE.frame.y + MOBILE.frame.h / 2 - 30, gap: 28, rowGap: 36, label: 52, note: 76, k: {pair: 1.45, days: 1.12, weeks: 1.12, critical: 1.12}, cols: {pair: 1, days: 2, weeks: 2, critical: 2},
    col: {weeks: {k: 1.5, gap: 30}, critical: {k: 1.2, gap: 20}}},
};
function Lineup({l, mobile}) {
  const G = mobile ? LINE.mobile : LINE.desk, C = G.col?.[l.id] ?? null;
  if (C && !(mobile && l.id === 'pair')) return <Column l={l} G={G} C={C} mobile={mobile}/>;
  const k = G.k[l.id] ?? 1, cols = Math.min(l.n, G.cols[l.id] ?? l.n), rows = Math.ceil(l.n / cols), w = 334 * k, h = 129 * k;
  const lab = l.items.some(r => r.label) || l.id !== 'pair' ? G.label : 0, cellH = lab + h, H = rows * cellH + (rows - 1) * G.rowGap + G.note, top = G.cy - H / 2;
  const at = slot => { const r = Math.floor(slot / cols), inRow = Math.min(cols, l.n - r * cols), c = slot - r * cols, rowW = inRow * w + (inRow - 1) * G.gap;
    return {x: G.cx - rowW / 2 + c * (w + G.gap), y: top + r * (cellH + G.rowGap) + lab}; };
  const S = STACK, from = i => ({x: S.x + (S.w - 334 * S.k) / 2, y: S.y + S.pad + S.head + i * (129 * S.k + S.gap), k: S.k}); // (the pair: where it was in the panel)
  const noteY = top + rows * cellH + (rows - 1) * G.rowGap + 22;
  return <div className="rc-wm-line" style={{opacity: l.op < 1 ? l.op.toFixed(3) : undefined}}>
    {l.items.map(r => { const to = at(r.slot), e = !mobile && l.glide != null ? l.glide : 1, a = mobile || l.glide == null ? to : from(r.slot);
      const x = mix(a.x, to.x, e), y = mix(a.y, to.y, e), kk = mix(a.k ?? k, k, e), pop = clamp(r.mission.pop ?? 1);
      return <div key={r.id} className="rc-wm-line-item">
        {r.label && <span className="rc-wm-line-label" data-cut-part={`Label ${r.label}`} style={{left: x + w / 2, top: y - 12, opacity: clamp(pop * 1.6).toFixed(3), fontSize: mobile ? 20 : 16}}>{r.label}</span>}
        <Card c={{id: r.id, x, y, k: kk, pop, mission: r.mission}} name={`Card ${r.mission.title}`} pill={r.pill}/>
        {r.badge && <span className="rc-wm-line-badge" data-cut-part="Twice this week" style={{left: x + w - 2, top: y - (mobile ? 30 : 26), opacity: clamp(r.badge.pop * 1.6).toFixed(3), transform: `translate(-50%, 0) scale(${mix(0.6, 1, POP(clamp(r.badge.pop))).toFixed(4)})`, fontSize: mobile ? 22 : 18}}>{r.badge.text}</span>}
      </div>; })}
    {l.note && <div className="rc-wm-line-note" data-cut-part="Count" style={{left: G.cx, top: noteY, opacity: l.note.op.toFixed(3), fontSize: mobile ? 30 : 24}}><span>{l.note.label}</span><b>{l.note.value}</b></div>}
  </div>;
}
// a line-up as ONE COLUMN: every card at its own slot from the top (the column does not move as they come), its label at its left, level with its middle; the count at the
// column's right, level with its middle (the mobile film: under it). The pair glides out of the panel it was in to its two places
function Column({l, G, C, mobile}) {
  const k = C.k, w = 334 * k, h = 129 * k, H = l.n * h + (l.n - 1) * C.gap, note = mobile && l.note ? G.note : 0;
  const top = mobile ? G.cy - (H + note) / 2 : (G.top + G.bottom - H) / 2, x0 = G.cx - w / 2 + (mobile ? 40 : 0);
  const S = STACK, from = i => ({x: S.x + (S.w - 334 * S.k) / 2, y: S.y + S.pad + S.head + i * (129 * S.k + S.gap), k: S.k});
  return <div className="rc-wm-line is-column" style={{opacity: l.op < 1 ? l.op.toFixed(3) : undefined}}>
    {l.items.map(r => { const to = {x: x0, y: top + r.slot * (h + C.gap)}, e = !mobile && l.glide != null ? l.glide : 1, a = mobile || l.glide == null ? to : from(r.slot);
      const x = mix(a.x, to.x, e), y = mix(a.y, to.y, e), kk = mix(a.k ?? k, k, e), pop = clamp(r.mission.pop ?? 1);
      return <div key={r.id} className="rc-wm-line-item">
        {r.label && <span className="rc-wm-line-label is-left" data-cut-part={`Label ${r.label}`} style={{left: x - (mobile ? 16 : 26), top: y + h / 2, opacity: clamp(pop * 1.6).toFixed(3), fontSize: mobile ? 22 : 24}}>{r.label}</span>}
        <Card c={{id: r.id, x, y, k: kk, pop, mission: r.mission}} name={`Card ${r.mission.title}`} pill={r.pill}/>
        {r.badge && <span className="rc-wm-line-badge" data-cut-part="Twice this week" style={{left: x + w - 2, top: y - (mobile ? 16 : 14), opacity: clamp(r.badge.pop * 1.6).toFixed(3), transform: `translate(-50%, 0) scale(${mix(0.6, 1, POP(clamp(r.badge.pop))).toFixed(4)})`, fontSize: mobile ? 22 : 20}}>{r.badge.text}</span>}
      </div>; })}
    {l.note && (mobile
      ? <div className="rc-wm-line-note" data-cut-part="Count" style={{left: G.cx, top: top + H + 26, opacity: l.note.op.toFixed(3), fontSize: 30}}><span>{l.note.label}</span><b>{l.note.value}</b></div>
      : <div className="rc-wm-line-note is-side" data-cut-part="Count" style={{left: x0 + w + 64, top: top + H / 2, opacity: l.note.op.toFixed(3)}}><span>{l.note.label}</span><b>{l.note.value}</b></div>)}
  </div>;
}

// ---- 6 · "OVER TIME": MORE AND MORE LESSONS, UP TO YEARS (the user, 2026-12-01: "show moooore missions like years, more and more"; written, NOT looked at). The four cards of his
// first days stay where they were; then the cards keep coming, faster and faster, a row a month (`cols`), the picture pulling back so that all of them are in view, up to
// three years (`n`); under them, the months, then the years, the lessons and the hours they took. Every card is at its cell of one grid (`cell` px apart, in the cards' own
// px), the grid drawn `s` times its size: the first four are the product's cards (`Card`, the same as the row before, so nothing jumps), the others a lighter copy of the same
// card (`.rc-wm-mini`: its kind, its timer, its name, its date; no picture, so that hundreds of them are light). The mobile film: in its stage ----
const WALL_GEO = {
  desk: {box: {x: 50, y: 31, w: 1500, h: 600}, cy: 331, k: 1, line0: 40, note: 24, gap: 26}, // (`k`, `line0`: the first four cards as big and as far apart as the days' row they take over from, `LINE.desk`, so nothing jumps; it was 0.86 when the days' cards were)
  mobile: {box: {x: MOBILE.frame.x + 20, y: MOBILE.frame.y + 40, w: MOBILE.frame.w - 40, h: MOBILE.frame.h - 200}, cy: MOBILE.frame.y + (MOBILE.frame.h - 160) / 2, k: 0.9, line0: 46.5, note: 30, gap: 30},
};
const CELL = {w: 334, h: 129, gap: 46.5}, WALL_LINE = 90, WALL_THICK = 0.56; // (the room between two cards once they are a grid, in the cards' px; how much of it the blue line takes)
const miniTime = i => `00:00:${String(40 + (i * 7) % 16).padStart(2, '0')}`; // (a lesson's timer: under a minute)
function Wall({w, mobile}) {
  const G = mobile ? WALL_GEO.mobile : WALL_GEO.desk, c = Math.max(w.first, w.count);
  // (the room between two cards, the blue line's thickness: the days' row's own at first, then wider, `WALL_LINE`, as the first month fills: a THICK line once they are a grid)
  const line = mix(G.line0, WALL_LINE, clamp((c - w.first) / w.cols)), cw = CELL.w + line, ch = CELL.h + line;
  const W = Math.min(c, w.cols) * cw - line, H = Math.max(1, c / w.cols) * ch - line; // (what is filled so far: a row's length, the rows, a row coming in by parts)
  const s = Math.min(G.k, G.box.w / W, G.box.h / H), cx = G.box.x + G.box.w / 2, tx = cx - (W * s) / 2, ty = Math.max(G.box.y, G.cy - (H * s) / 2);
  // (THICK BLUE LINES BETWEEN THE MISSIONS, A GRID: the CEO, as the user told it on 2026-12-01, and of a first try that put a blue board under the cards: "no he said a
  // thick line not a background". A line down the middle of the room between two columns, as far down as that column goes, and one across between two rows, as far as
  // the lower row has come; `WALL_THICK` of that room wide, round at its ends, the dark showing at both its sides. They come in as the days' names go)
  const full = Math.floor(c / w.cols + 1e-6), part = Math.min(w.cols, c - full * w.cols), half = line / 2, grid = 1 - (w.labels ?? 0), thick = line * WALL_THICK, lines = [];
  if (grid > 0.001) {
    const across = full > 0 ? w.cols : Math.ceil(part - 1e-6); // (the columns there are)
    for (let k = 1; k < across; k++) { const rows = full + (k < part ? 1 : 0); if (rows > 0) lines.push(<i key={`v${k}`} className="rc-wm-wall-line" style={{left: k * cw - half - thick / 2, top: 0, width: thick, height: rows * ch - line}}/>); }
    for (let r = 1; r < full + (part > 0.001 ? 1 : 0); r++) { const wide = (r < full ? w.cols : part) * cw - line; if (wide > thick) lines.push(<i key={`h${r}`} className="rc-wm-wall-line" style={{left: 0, top: r * ch - half - thick / 2, width: wide, height: thick}}/>); }
  }
  const shown = Math.min(w.n, Math.ceil(c) + 1), minis = [];
  for (let i = w.first; i < shown; i++) { const pop = clamp(c - i); if (pop <= 0) continue;
    minis.push(<div key={i} className="rc-wm-mini" style={{left: (i % w.cols) * cw, top: Math.floor(i / w.cols) * ch, opacity: pop < 1 ? pop.toFixed(3) : undefined, transform: pop < 1 ? `scale(${(0.86 + 0.14 * pop).toFixed(3)})` : undefined}}>
      <div className="rc-wm-mini-top"><img src="/mission-logo.png" alt="" aria-hidden="true"/><span>Media</span><u>5</u><em>{miniTime(i)}</em></div><b>{w.titles[i % w.titles.length]}</b><small>{`${String(1 + Math.floor(i / w.cols) % 12).padStart(2, '0')}-${String(1 + (i % w.cols)).padStart(2, '0')}-${26 + Math.floor(i / (w.cols * 12))}`} 09:00 AM</small>
    </div>); }
  return <div className="rc-wm-wall" data-cut-part="Lessons over time" style={{opacity: w.op < 1 ? w.op.toFixed(3) : undefined}}>
    <div className="rc-wm-wall-grid" style={{transform: `translate(${tx.toFixed(2)}px, ${ty.toFixed(2)}px) scale(${s.toFixed(5)})`}}>
      {lines.length > 0 && <div className="rc-wm-wall-lines" style={{opacity: grid.toFixed(3)}}>{lines}</div>}
      {w.days.map((d, i) => <div key={d.id} className="rc-wm-line-item">
        {w.labels > 0.001 && <span className="rc-wm-line-label" style={{left: i * cw + CELL.w / 2, top: -12 / s * G.k, opacity: w.labels.toFixed(3), fontSize: (mobile ? 20 : 16) / G.k}}>{d.label}</span>}
        <Card c={{id: d.id, x: i * cw, y: 0, k: 1, pop: 1, mission: d.mission}} name={`Card ${d.mission.title}`}/>
      </div>)}
      {minis}
    </div>
    <div className="rc-wm-line-note" data-cut-part="Count" style={{left: cx, top: ty + H * s + G.gap, fontSize: G.note, opacity: (w.note.op ?? 1).toFixed(3)}}><span>{w.note.label}</span><b>{w.note.value}</b></div>
  </div>;
}

// ---- 4 · HOW LONG EACH LESSON TOOK HIM (the user, 2026-11-30: "here show some UI on the right showing how much time each one took to complete"): the product's look, a white
// card laid out at the phone's own UI px and seen `k` times that: the mission (its logo, "Media", "Completed", its name), a row a lesson (its count, its name, its kind's colored
// square with its icon, as the lesson page's tags have them, the time it took counting up, a green check), the total in a closed mission's gray pill. `.rc-wm-times`
// (MicroTrainingCut.css). The mobile film: over the empty lower part of his board, centered under his three missions ----
const MOB_TIMES = {k: 1.35, y: 712};
const Check = () => <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5" fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round"/></svg>;
// (SINCE 2026-12-01, the user, of the card that was here, the mission's logo, a row a lesson with its icon, its timer and a check, a total in a gray pill: "here just show how
// much time each mission took to the right, not this weird thing u made, just show 25 seconds, etc..": at the phone's right, a tag a lesson, its name and how long it took him
// in words ("27 seconds"), one under the other, each coming as its turn comes; nothing else. The films' tag look, blue with the number in the caption's yellow, `.rc-wm-secs`)
// (THEN, the same day: "do not show how many seconds until this above show up and the missions in the board show up ... make a line between mission and the time it took, and
// show the time on all three with a white background rectange", "no need for name": once his board is back, a line out of each of its three missions, at its middle, to a
// white box at the phone's right that says only how long it took. Where the cards are is MEASURED on the picture each frame; the boxes stand `gap` px right of the phone)
function LessonTimes({tm, mobile}) {
  const root = useRef(null), gap = mobile ? 18 : 56;
  useLayoutEffect(() => {
    const el = root.current, stage = el?.closest('.rc-stage');
    if (!el || !stage) return;
    const S = stage.getBoundingClientRect(), k = S.width / CUT_W || 1, phone = stage.querySelector('[data-rc-layer="phone"] .ph-phone')?.getBoundingClientRect();
    for (const r of tm.rows) {
      const card = stage.querySelector(`[data-rc-layer="phone"] [data-iq-target="${r.id}"]`), line = el.querySelector(`[data-line="${r.id}"]`), box = el.querySelector(`[data-time="${r.id}"]`);
      // (the line is drawn BEFORE its box pops: it was placed only once the box was there, so for 0.3 s it lay at the picture's top left corner, its round end a white
      // speck in that corner, and it never grew out of the mission: seen on the frames, 2026-12-01)
      const both = [line, box].filter(Boolean);
      if (!both.length) continue;
      if (!card || !phone) { for (const n of both) n.style.visibility = 'hidden'; continue; }
      for (const n of both) n.style.visibility = '';
      const c = card.getBoundingClientRect(), y = ((c.top + c.bottom) / 2 - S.top) / k, x0 = (c.right - S.left) / k - 8, x1 = (phone.right - S.left) / k + gap;
      if (line) Object.assign(line.style, {left: `${x0.toFixed(1)}px`, top: `${y.toFixed(1)}px`, width: `${Math.max(0, (x1 - x0) * r.line).toFixed(1)}px`});
      if (box) Object.assign(box.style, {left: `${x1.toFixed(1)}px`, top: `${y.toFixed(1)}px`});
    }
  });
  return <div ref={root} className={`rc-wm-took${mobile ? ' is-mobile' : ''}`} data-cut-part="Lesson times" style={{opacity: tm.op < 1 ? tm.op.toFixed(3) : undefined}}>
    {tm.rows.map(r => <div key={r.id}>
      {r.line > 0.001 && <i className="rc-wm-took-line" data-line={r.id}/>}
      {r.pop > 0.001 && <span className="rc-wm-took-box" data-time={r.id} style={{opacity: clamp(r.pop * 1.6).toFixed(3), transform: `translateY(-50%) scale(${mix(0.7, 1, POP(clamp(r.pop))).toFixed(4)})`}}>{r.secs} seconds</span>}
    </div>)}
  </div>;
}

// ---- 8, 9 · THE TEST (a Workplace Safety Test, Ben R's: its words are the plan's `TEST`), in his phone: its panel as wide as the phone's screen, its answers as the cursor has given them ----
// (questions 1 and 3: False, True, so that the answer that raises a lesson is at the right)
const ANSWERS = TEST_ANSWERS;
function TestPanel({te}) {
  const [a1, a2, a3] = te.answers;
  return <Panel heading="Test" kind="Test" points={20} title={TEST.title} location={TEST.location} who="Ben R" date="09-23-26 10:00 AM" exec={te.exec} timer={te.timer} scale={FULL.scale} height={FULL.height}
    expand={1} left={FULL.left} top={FULL.top}>
    {TEST.questions.map((q, i) => <Question key={q.id} id={q.id} n={i + 1} q={q.q} kind={q.kind} options={q.options} answer={[a1, a2, a3][i]}/>)}
  </Panel>;
}
// the purple arrows out of the answers: each starts at the PHONE's right edge level with its answer (MEASURED each frame) and goes straight to its card (Dynamic Testing's `Links`)
function Links({links}) {
  const root = useRef(null);
  useLayoutEffect(() => {
    const el = root.current, stage = el?.closest('.rc-stage');
    if (!el || !stage) return;
    // (the test is opened OUTSIDE the phone since 2026-11-30: its box is `.rc-wm-full`. This looked for the phone, which is gone by then, found nothing and hid every arrow:
    // the lessons popped with no arrow from their answers, seen on the frames, 2026-12-01)
    const S = stage.getBoundingClientRect(), k = S.width / CUT_W || 1, full = stage.querySelector(`${IN_TEST} .rc-wm-full`) ?? stage.querySelector(`${IN_TEST} .is-bare .ph-screen`);
    const pr = (full ?? stage.querySelector(`${IN_TEST} .ph-phone`))?.getBoundingClientRect(), edge = full ? 0 : BIG_PHONE.edge;
    for (const l of links) {
      const svg = el.querySelector(`[data-link="${l.id}"]`), answer = stage.querySelector(`${IN_TEST} [data-iq-target="${l.q}"]`);
      if (!svg) continue;
      if (!pr || !answer) { svg.style.display = 'none'; continue; }
      svg.style.display = '';
      const a = answer.getBoundingClientRect(), sx = (pr.right - S.left) / k + edge + l.pad, sy = ((a.top + a.bottom) / 2 - S.top) / k, [ex, ey] = l.to, bx = (sx + ex) / 2;
      const d = Math.abs(sy - ey) < 2 ? `M${sx.toFixed(1)} ${sy.toFixed(1)}H${ex.toFixed(1)}` : `M${sx.toFixed(1)} ${sy.toFixed(1)}H${bx.toFixed(1)}V${ey.toFixed(1)}H${ex.toFixed(1)}`;
      const x0 = Math.min(sx, ex) - 4, y0 = Math.min(sy, ey) - 16, w = Math.max(24, Math.abs(ex - sx) + 8), h = Math.abs(ey - sy) + 32;
      Object.assign(svg.style, {left: `${x0.toFixed(1)}px`, top: `${y0.toFixed(1)}px`, width: `${w.toFixed(1)}px`, height: `${h.toFixed(1)}px`});
      svg.setAttribute('viewBox', `${x0.toFixed(1)} ${y0.toFixed(1)} ${w.toFixed(1)} ${h.toFixed(1)}`);
      const [line, head] = svg.querySelectorAll('path');
      line.setAttribute('d', d);
      head.setAttribute('d', `M${(ex - 18).toFixed(1)} ${(ey - 10).toFixed(1)}L${ex.toFixed(1)} ${ey.toFixed(1)}L${(ex - 18).toFixed(1)} ${(ey + 10).toFixed(1)}`);
    }
  });
  return <div ref={root} style={{display: 'contents'}}>
    {links.map(l => <svg key={l.id} className="rc-wm-link" data-link={l.id} data-cut-part="Arrow" fill="none" stroke={PURPLE} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{opacity: l.op}}>
      <path strokeWidth="3"/><path strokeWidth="4.5"/>
    </svg>)}
  </div>;
}
// the test's phone, its arrows and its lessons. The horizontal film: the test scrolled up to question 1, this MEASURES where the answers then are and puts each lesson level with
// its own (`placesOf`), so every arrow is straight (before the first measure: `LEVEL`). The mobile film: the phone at the top of the stage, the two lessons in the row under it,
// each arrow out of its answer and down beside the phone (`testingMobile`)
function Test({te, mobile, move, level = false}) {
  const me = useRef(null), [geo, setGeo] = useState(null);
  useLayoutEffect(() => {
    const stage = me.current?.closest('.rc-stage');
    if (mobile || !stage || te.expand < 1) return;
    const S = stage.getBoundingClientRect(), k = S.width / CUT_W || 1;
    const next = ANSWERS.map(key => { const r = stage.querySelector(`${IN_TEST} [data-iq-target="${key}"]`)?.getBoundingClientRect(); return r ? Math.round(((r.top + r.bottom) / 2 - S.top) / k) : null; });
    if (next.some(y => y == null)) return;
    if (!geo || next.some((y, i) => y !== geo[i])) setGeo(next);
  });
  // (`level`, the motion look: "No Training Needed" is LEVEL WITH ITS ANSWER, its arrow a straight line as the two lessons' are. Dynamic Testing's `placesOf` keeps the label
  // over the words that stand down right of the mission: the narrator's telling has its words there and keeps that; the motion look has no words at that moment, and its label
  // stood 110 px over its answer with a bent arrow, seen on the frames, 2026-12-03)
  const q = geo ?? TEST_LEVEL, placed = testPlaces(q), at = level ? {...placed, none: Math.max(placed.none, q[2])} : placed, phone = mobile ? PHONE_STACK.top : {x: te.x, y: te.y, k: te.k};
  const lessons = te.lessons.map(c => (mobile ? {...c, x: PHONE_STACK.row.x[MT.place[c.id] ?? 0], y: MT.cards, k: PHONE_STACK.row.k} : {...c, y: at.y[c.id === 'lesson-2' ? 1 : 0]}));
  const links = te.links.map(l => ({...l, to: [l.to[0], l.i === 2 ? at.none : at.y[l.i] + TEST_TREE.h / 2]})); // (the third answer's goes to "No Training Needed")
  return <>
    <i ref={me} hidden/>
    <Layer id="test" op={te.op} className="rc-wm-test" move={move}>
      <Swap at={phone} board={te.board} open={te.open} expand={te.expand} name="Test" card={<BoardCard c={te.card}/>} cardId={te.card.id} anchor plain>
        <div className="rc-sp-inphone"><TestPanel te={te}/><PanelScroll scroll={te.scroll}/></div>
      </Swap>
    </Layer>
    {links.length > 0 && <Layer id="tlinks" op={te.op} group="Arrows">{mobile
      ? links.map(l => <AnswerArrow key={l.id} answer={`${IN_TEST} [data-iq-target="${l.q}"]`} within={`${IN_TEST} .iq2-m-window`} {...MT.links[l.i]} op={l.op}/>)
      : <Links links={links}/>}</Layer>}
    {/* (a RIGHT answer raises nothing: "No Training Needed", a white pill level with it, the user's line of 2026-12-02, "no micro-trainings are assigned when they answer correctly") */}
    {(lessons.length > 0 || te.none) && <Layer id="tlessons" op={te.op}>{lessons.map(c => <Card key={c.id} c={c} name={c.name}/>)}
      {te.none && <span className="rc-wm-none" data-iq-target="no-training" data-cut-part="No training label" style={mobile
        ? {left: PHONE_STACK.mid, top: MT.none.y, opacity: clamp(te.none.pop * 1.6).toFixed(3), transform: `translate(-50%, -50%) scale(${mix(0.7, 1, POP(clamp(te.none.pop))).toFixed(4)})`}
        : {left: TEST_TREE.cardX, top: at.none, opacity: clamp(te.none.pop * 1.6).toFixed(3), transform: `translateY(-50%) scale(${mix(0.7, 1, POP(clamp(te.none.pop))).toFixed(4)})`}}>No Training Needed</span>}
    </Layer>}
  </>;
}

// ---- 10 · the audit in his phone (Reactive Training's), swiped up to the door hinges, and the two lessons their Fail raises, each to a person. Where the Fail is is MEASURED on
// the picture (the second render of a frame has it; the first takes `failY`'s default): the first card stands level with it (the room over the words kept), the second under it,
// its arrow branching down; each one's person a face at its card's right; the two outlined as one (`audit-lessons`). The mobile film: the phone at the top, the two cards at the
// row's two places under it, each one's person over it, one line out of the Fail splitting at the bar (`reactiveMobile().pair`) ----
const TEAM_AT = {stem: 36, slot: 104, h: 94}; // under the card: the room for the small line down to the people; a person's place, side by side; a face and its name
function Audit({a, mobile}) {
  const me = useRef(null), [failY, setFailY] = useState(260);
  useLayoutEffect(() => {
    const root = me.current, stage = root?.closest('.rc-stage'), el = root?.querySelector('[data-iq-target="hinges-fail"]');
    if (!stage || !el || mobile) return;
    const S = stage.getBoundingClientRect(), K = S.width / CUT_W || 1, r = el.getBoundingClientRect(), y = Math.round(((r.top + r.bottom) / 2 - S.top) / K);
    if (y !== failY) setFailY(y);
  });
  const panel = <div className="rc-sp-inphone">
    <AuditPanel s={{...REACTIVE_BASE, failed: a.failed, triggered: [], expand: 1, scrollTo: 'top', run: a.run, place: FULL, who: 'Ben R', copy: AUDIT_COPY, heading: 'Audit', photo: a.photo}}/>
    <PanelScroll scroll={a.scroll}/>
  </div>;
  const swap = at => <Swap at={at} board={a.board} open={a.open} expand={a.expand} name="Audit" card={<BoardCard c={a.card}/>} cardId={a.card.id} anchor plain>{panel}</Swap>;
  const mission = c => ({kind: c.kind, title: c.title, points: c.points, date: c.date, time: c.time, exec: null, pill: c.pill, tone: 'green'}), card = a.cards[0] ?? null;
  if (mobile) {
    // (the mobile film: the ONE card at the row's first place, under the lane its arrow comes down; everyone who gets it in the other place, two by two, a face and its name)
    const at = PHONE_STACK.top, pair = MR.pair, Y = MR.cards, G = {x: pair.x(1) + 8, w: pair.w / 2, y: Y + (pair.h - 2 * 58) / 2 + 4, h: 58};
    return <div ref={me} className="rc-wm-sub">
      {swap(at)}
      {card && <AnswerArrow answer={`${IN_AUDIT} [data-iq-target="hinges-fail"]`} within={`${IN_AUDIT} .iq2-m-window`} lane={MR.lane} to={pair.to(0)} p={card.arrow}/>}
      {card && <Card c={{id: card.id, x: pair.x(0), y: Y, k: pair.k, pop: card.pop, mission: mission(card)}} name={`Lesson ${card.title}`}/>}
      {a.people.map((who, i) => <Person key={who.key} who={who} x={G.x + (i % 2) * G.w} y={G.y + Math.floor(i / 2) * G.h} s={MR.face.s + 6} pop={who.pop} over/>)}
      {a.boxed && <i className="rc-wm-box" data-iq-target="audit-lessons" style={{left: pair.box.x, top: pair.box.y, width: pair.box.w, height: pair.box.h}}/>}
    </div>;
  }
  // (ONE card, level with the Fail, a straight arrow into it; UNDER it a small line down to everyone who gets the lesson, a face and a name each, side by side: the CEO,
  // 2026-12-03, "have something small come out and put like four or five avatars here ... under this"; the card and its people are what is outlined as one)
  const A = AUDIT_AT, h = A.card.h, N = AUDIT_TEAM.length, T = TEAM_AT, span = h + T.stem + T.h, c1 = clamp(failY - h / 2, A.top, A.bottom - span);
  const lineY = clamp(failY, c1 + 12, c1 + h - 12), from = A.right - DEVICE.bezel * A.k + A.pad, to = A.card.x - 8, bus = (from + to) / 2;
  const x0 = A.card.x + (A.card.w - N * T.slot) / 2, fx = i => x0 + i * T.slot + (T.slot - A.face) / 2, mid = i => (fx(i) + A.face / 2).toFixed(1), fy = c1 + h + T.stem, barY = (fy - 13).toFixed(1);
  return <div ref={me} className="rc-wm-sub">
    {swap({x: A.x, y: A.y, k: A.k, op: 1})}
    {card && card.arrow > 0.001 && <Elbow from={[from, lineY]} bus={bus} to={[to, lineY]} p={card.arrow}/>}
    {card && <Card c={{id: card.id, x: A.card.x, y: c1, k: A.card.k, pop: card.pop, mission: mission(card)}} name={`Lesson ${card.title}`}/>}
    {a.stem > 0.001 && <svg className="rc-wm-stem" viewBox={`0 0 ${CUT_W} 900`} width={CUT_W} height={900} fill="none" stroke={PURPLE} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{opacity: a.stem.toFixed(3)}}>
      <path d={`M${(A.card.x + A.card.w / 2).toFixed(1)} ${(c1 + h + 6).toFixed(1)}V${barY}M${mid(0)} ${barY}H${mid(N - 1)}${Array.from({length: N}, (_, i) => `M${mid(i)} ${barY}v7`).join('')}`}/>
    </svg>}
    {a.people.map((who, i) => <Person key={who.key} who={who} x={fx(i)} y={fy} s={A.face} pop={who.pop}/>)}
    {a.boxed && <i className="rc-wm-box" data-iq-target="audit-lessons" style={{left: A.card.x - 4, top: c1, width: A.card.w + 8, height: span}}/>}
  </div>;
}

// ---- 11 to 14 · the Closing Checklist in his phone: first its card on his board, then, opened, Learning Efficiency's work mission (as wide as the phone's screen, its page
// scrolled by the clock: `PanelScroll`), and the lesson its step 4 opens, over it in the same phone (`LessonMission`: its page of lessons, the quiz, then the video) ----
// (its training opens IN PLACE, the video expanding under step 4's tile, the quiz under it; the ES button at its top turns it Spanish: a Spanish copy fading in over it, in a
// layer of its own, `work-es`, so that what is outlined in Spanish is found there. The user, 2026-11-30: "make it like improved quality ... without going to a different screen")
function Work({w, at}) {
  const state = {view: 'work', expand: 1, scrollTo: 'top', side: 0, place: FULL, timer: w.timer, pressed: w.pressed, tileMeta: TILE_META, answered: w.answered, answering: w.answering, step5: w.step5, pressing5: w.pressing5,
    copy: WORK_COPY, translating: w.translating, video: w.video, quiz: w.quiz, flip: w.flip, fold: w.fold}; // (`flip`: the lesson's card turning over into its quiz and back, the CEO, 2026-11-30)
  const video = w.video.open > 0.001 ? <CutVideo src={LIFT.src} time={w.video.clip} playing={w.video.playing}/> : null;
  return <Swap at={at} board={w.board} open={w.open} expand={w.expand} name="Ben R checklist" card={<BoardCard c={w.card}/>} cardId={w.card.id} anchor plain>
    <div className="rc-sp-inphone">
      <LearningStage state={{...state, videoNode: video}}/>
      <PanelScroll scroll={w.scroll}/>
    </div>
    {/* (the Spanish copy is there, unseen, from the moment the video opens, so that its own video is loaded before the page turns Spanish: mounted at the press it was a
        black picture for the first frames, seen 2026-12-01) */}
    {(w.es > 0.001 || w.video.open > 0.001) && <div className="rc-sp-inphone" style={{opacity: w.es.toFixed(3), visibility: w.es > 0.001 ? undefined : 'hidden'}}><Layer id="work-es">
      <LearningStage state={{...state, lang: 'es', videoNode: w.video.open > 0.001 ? <CutVideo src={LIFT.src} time={w.video.clip} playing={w.video.playing}/> : null}}/>
      <PanelScroll scroll={w.scroll}/>
    </Layer></div>}
    {/* (THE QUIZ SWIPED UP, the layout 'narrator-swipe': the lesson's own screen, the size of the mission, coming up over it from its bottom edge (`up` 0 to 1) and going
        down again when its back arrow is pressed; cut to what of it is inside the mission's box. The move is on a box of its own inside: `Swap` sets its children's own) */}
    {/* (THE LESSON'S SCREEN, Variation 6: THE PRODUCT'S MEDIA MISSION, `LessonMission`, the one the micro-lesson is drawn with in his phone, nothing of it changed: "do not
        change UI please!". It is made for a phone's screen, 383 px wide under a 54 px status bar; here it fills the mission's box, a phone's whole size, so it is drawn
        `LSN_FULL.k` times bigger, for a phone `LSN_FULL.devH` tall, and put up by its status bar's height. It is there, unseen, from the moment the checklist is open, so
        that its video is loaded before it comes) */}
    {w.sheet && (w.sheet.up > 0.001 || w.expand >= 1) && <div className="rc-sp-inphone" style={{visibility: w.sheet.up > 0.001 ? undefined : 'hidden'}}><div className="rc-wm-sheet">
      <Layer id="lesson"><div className="rc-wm-lsn" style={{top: -DEVICE.status * LSN_FULL.k, transform: `scale(${LSN_FULL.k.toFixed(5)})`}}><LessonMission m={{...w.sheet.mission, devH: LSN_FULL.devH}}/></div></Layer>
    </div></div>}
  </Swap>;
}

// ---- 21 · THE HISTORY BOARD, POPPED OVER THE REPORT (the CEO's review of 2026-12-03: "pop the History board on these lessons, so you can do an overlap and show for each
// lesson how long it took ... have the same lessons ... on top of it, with a shadow. Just like you pop it from there"): the Overview's own board (MonitoringStage
// `OverviewBoard`: Personal Board › History, Ben Rivera opened, the plan's `historyRows`), a window `HIST` over the report, growing out of his lessons where the picture has
// them (measured), a deep shadow under it and the report a little dimmed. Its Closed At and Duration columns are outlined whole by `BoardMarks` (over the art, the layer
// 'hist'). The mobile film: the board's own smaller card (CompactBoard), with no desktop first: it is a pop over the report's card, which goes as it comes ----
function HistoryPop({h, mobile}) {
  const me = useRef(null), rows = useMemo(() => historyRows(true, mobile ? HISTORY_SEEN : undefined), [mobile]), compact = useCompactBoard(), p = clamp(h.pop), seen = clamp(p * 2.2) * h.op;
  useLayoutEffect(() => {
    const el = me.current, stage = el?.closest('.rc-stage');
    if (!el || !stage || mobile) return;
    const S = stage.getBoundingClientRect(), k = S.width / CUT_W || 1, r = stage.querySelector('[data-rc-layer="report"] [data-iq-target="missions-block"]')?.getBoundingClientRect(), ok = r && r.height > 1;
    const ox = ok ? ((r.left + r.right) / 2 - S.left) / k - HIST.x : HIST.w / 2, oy = ok ? ((r.top + r.bottom) / 2 - S.top) / k - HIST.y : HIST.h / 2;
    el.style.transformOrigin = `${clamp(ox, 0, HIST.w).toFixed(1)}px ${clamp(oy, 0, HIST.h).toFixed(1)}px`;
  });
  const board = <OverviewBoard board="Personal Board" view="History" groupBy="Person" tools="history" columns={HISTORY_COLUMNS} rows={rows} range={HISTORY_RANGE}/>;
  if (mobile) return <CompactBoardContext.Provider value={compact ? {...compact, age: Infinity} : null}>
    <div className="rc-wm-histm" style={{opacity: seen.toFixed(3), transform: `scale(${mix(0.86, 1, POP(p)).toFixed(4)})`}}>{board}</div>
  </CompactBoardContext.Provider>;
  return <>
    <i className="rc-wm-histshade" style={{opacity: (clamp(p * 1.6) * h.op).toFixed(3)}}/>
    <div ref={me} className="iq2-report rc-wm-hist" data-cut-part="History board" style={{left: HIST.x, top: HIST.y, width: HIST.w, height: HIST.h, opacity: seen.toFixed(3), transform: `scale(${mix(0.5, 1, POP(p)).toFixed(4)})`}}>
      <div className="iq2-report-page rc-wm-histpage" style={{width: HIST.w, height: HIST.h}}><div className="iq-ol-page">{board}</div></div>
    </div>
  </>;
}

// ---- 18 · the team's tablet: the product's board in the flat black frame, its timers running; the menu pops from its corner and the Knowledge Base comes in over its board, by
// the clock (Learning Efficiency's) ----
const TABLET_TITLES = {'Restock Dry Storage': 'Restock Supplies', 'Clean The Slicer': 'Clean The Workspace'};
// (THE WORK IS BEING DONE ON IT FIRST, the CEO, 2026-12-02: "show the work being done, then they go to knowledge": its missions are claimed, then one is closed, the plan's
// `TABLET_WORK`, a board a move, each card gliding to its column (`k.work`: how many moves have started, how far the last one is, the board's second each started at). Then the
// Knowledge Base: an item ABOUT THE COMPANY is opened (a picture and its title), closed, then A TRAINING, whose video plays (`k.item`, `k.viewer`, `k.video`: "the first thing
// should be something about the company, and you close it and you open something that's about the training")
// (2026-12-03: one more mission is POSTED as the first is taken, `TABLET_POST`: it is in the list from the start, not counted and not seen (`gone`, and its pop at 0) until
// it is posted (`k.work.posted`), its timer from 00:00:00 then (`born`). The board's clock runs fast while the team works: `k.elapsed` and `k.work.at` are the plan's)
function Tablet({k, tab}) {
  const at = k.work.at, posted = k.work.posted, born = k.work.born;
  const boards = useMemo(() => {
    const first = LEARNING_MISSIONS().map(m => ({...m, title: TABLET_TITLES[m.title] ?? m.title})); // (this film's names: nothing about food)
    const base = [...first, {...first[1], id: TABLET_POST.id, title: TABLET_POST.title, type: TABLET_POST.type, points: TABLET_POST.points, ageSeconds: 0, openOrder: 9, time: TABLET_POST.time, gone: !posted}];
    const life = {born: {[TABLET_POST.id]: born}}, claimedAt = {}, stoppedAt = {}, out = [running(base, life)];
    let list = base;
    TABLET_WORK.forEach((w, i) => {
      list = list.map(m => (m.id !== w.id ? m : w.to === 'claimed' ? {...m, status: 'claimed', lane: i, performer: w.name, performerAvatar: AVATAR[w.by], executionSeconds: 0} : {...m, status: 'closed', lane: undefined, showPerformerName: true})); // (closed: the card says who did it by NAME, the face is home again at the tablet's left) // (`lane`: it lands under the ones claimed before it, so every move is a straight line: the CEO, 2026-12-03)
      if (w.to === 'claimed') claimedAt[w.id] = at[i]; else stoppedAt[w.id] = at[i];
      out.push(running(list, {...life, claimedAt: {...claimedAt}, stoppedAt: {...stoppedAt}}));
    });
    return out;
  }, [at, posted, born]);
  const step = Math.min(k.work.step, boards.length - 1);
  const item = k.item === 'company' ? {items: KB.items, opened: KB.company, title: KB.companyTitle, node: <Img className="rc-wm-kbpic" src={KB.picture} alt=""/>}
    : {items: KB.items, opened: KB.lesson, title: KB.lessonTitle, src: KB.src, poster: KB.poster, clip: KB.clip};
  const overlay = k.kb > 0.001 ? <div className="rc-iq-kb" style={{'--rc-shade': k.kb.toFixed(3)}}><KnowledgeBase frame={{kb: {reveal: k.kb, since: k.kbSince + 1, viewer: k.viewer, video: k.video}}} playing speed={1} Video={CutVideo} item={item}/></div> : null;
  return <MotionTablet tab={tab} title="Operations Team" to={boards[step]} from={step ? boards[step - 1] : null} p={k.work.p} pops={{[TABLET_POST.id]: k.work.pop}} elapsed={k.elapsed} menuOpen={k.menu} overlay={overlay} vars={{'--rc-menu': k.menuPop.toFixed(3)}}/>;
}

export default function MicroTrainingCut({words = null, hide = null, layout = null, captions = false, only = null}) { // (`only`: [from, to] real seconds, the film shown as a clip of itself: only that part's voice, CutParts `CutVoice`) // (`captions`: what the voice says at the bottom of the picture, the player's CC button or a render's props; the key-words telling, `layout` 'narrator-words')
  const frame = useCurrentFrame(), config = useVideoConfig(), {fps} = config, stage = useRef(null), mobile = isMobile(config); // (a portrait picture: the mobile film, lib/remotion/mobileCore.mjs)
  const cut = useMemo(() => makeMicroTrainingCut(words ?? undefined, {layout}), [words, layout]), t = cut.planAt ? cut.planAt(frame / fps) : frame / fps;
  const s = cut.stateAt(t), ph = s.phone;
  const at = mobile ? {...MOB.tall, op: ph.op} : {x: ph.x, y: ph.y, k: ph.k, op: ph.op};
  const workAt = mobile ? {...MOB.tall, op: 1} : {x: PHONE_AT.x, y: PHONE_AT.y, k: PHONE_AT.k, op: 1};
  const rp = s.reports; // (the Reports page and the report: scenes 15 to 17)
  // (THE MOTION LOOK, `cut.look.motion`, the layout 'narrator-motion': each screen comes in with a spring, the pages and the tablet tilted in space, and shrinks a little as it
  // goes; a transform of its whole layer, only while it comes or goes. The horizontal film only)
  const mo = mobile ? null : cut.look?.motion, move = id => layerMotion(mo, id, t);
  // (the mobile film's Timeline card: its days change as the repetition's words come, `MOB.repeat`: 0 the first eight days, 1 the days the lessons come back on)
  const repeatAt = useMemo(() => cut.captions.find(c => c.id === 'repetition')?.at ?? Infinity, [cut]), turn = clamp((t - repeatAt) / MOB.swap);
  // (the mobile film: the report's dates are outlined while it is still the desktop, and its smaller card comes only once that outline has gone, an outline fading 0.3 s after
  // its `to`; never sooner than the usual second: Data & AI's film's `deskHold`)
  const deskHold = useMemo(() => {
    const gone = Math.max(0, ...cut.marks.filter(m => m.targets.some(sel => sel.includes('"range"'))).map(m => m.to + 0.3));
    return gone ? Math.max(1, (cut.since ? cut.since(gone, cut.B.openReport) : gone - cut.B.openReport) + 0.03) : undefined;
  }, [cut]);
  // (over the art: the tags of the Timeline; the report's Name column's menu, put under that column's dots)
  return <CutFrame cut={cut} t={t} hide={hide} stage={stage} words={words} captions={captions} only={only} over={<>{s.tags.length ? <Tags tags={s.tags} stage={stage} mobile={mobile}/> : null}{rp.report?.menu ? <ReportMenu m={rp.report.menu} stage={stage} big={mobile ? 1.7 : 1} min={mobile ? MOBILE.frame.x + 14 : null}/> : null}<BoardMarks cut={cut} t={t} stage={stage} layer="hist"/></>}>
    {mobile && <MobileBox/>}
    {/* (the micro-lesson's audio lesson, HEARD once the cursor has pressed its play: the plan's `lessonAudio`; the user, 2026-11-27, "play audio and play video") */}
    <LessonAudio clips={cut.lessonAudio}/>
    {/* 1 and 2 · THE DRAWN WEEK (the user, 2026-11-26: "make some sort of art instead of images"; it was two photographs): over the band, the words in the band; it goes as his
        phone comes ("make sure to remove the image behind UI") */}
    {s.week && !mo?.scenes && <Layer id="art"><WeekArt w={s.week} mobile={mobile}/></Layer>}
    {/* (THE MOTION LOOK tells these two sentences its own way, as the reference tells its problem and its answer: the day's work piling up as pills round the Training pill,
        then the logo with the micro-lessons turning round it: MicroTrainingMotion.jsx) */}
    {mo?.scenes && <Layer id="pile"><MotionPile sc={mo.scenes.pile} t={t}/></Layer>}
    {mo?.scenes && <Layer id="orbit"><MotionOrbit sc={mo.scenes.orbit} t={t}/></Layer>}
    {/* 1 to 4 · her phone: her Personal Board (the course, her work, the micro-lesson), the mission opened inside it; her face on its island */}
    {ph.op > 0.001 && <Layer id="phone" move={move('phone')}>
      <Face at={at} size={PHONE_AT.face}/>
      {/* (the micro-lesson opens INSIDE his phone, its overlay: the intro as it was, the user, 2026-11-30; the missions after it open outside the phone: `Swap`) */}
      <Device x={at.x} y={at.y} k={at.k} op={ph.op} name="Phone Ben R"><Board ph={ph}/></Device>
    </Layer>}
    {/* 4 · how long each lesson took him: a card at the phone's right (the mobile film: over his empty board, once Back has been pressed) */}
    {s.times && <LessonTimes tm={s.times} mobile={mobile}/>}
    {/* 5 and 6 · the web Timeline, edge to edge over the band, with the day, the week and the month it outlines (`PICKS`). The mobile film: its smaller card, the desktop first */}
    {s.web.op > 0.001 && <Layer id="web" op={s.web.op} move={move('web')}>
      {mobile
        ? <CoachingTimeCard age={s.web.since} days={turn < 0.5 ? MOB.days : MOB.repeat} fade={Math.abs(2 * turn - 1)} annaP={0} benP={1} lessons={CARD_LESSONS} picks={PICKS} staff={TIMELINE_PEOPLE.slice(0, 8)}><CoachingStage state={TIMELINE} bare={BOARD}/></CoachingTimeCard>
        : s.web.cam ? <Zoomed cam={s.web.cam}><CoachingStage state={TIMELINE} bare={BOARD}/></Zoomed> : <CoachingStage state={TIMELINE} bare={BOARD}/>}
    </Layer>}
    {/* 6 · the lessons of a day as their cards, at the right of the Timeline the camera has gone in on (the CEO, 2026-11-30: "use the chips, use the times") */}
    {!mobile && s.stack && <Layer id="stack"><DayStack st={s.stack}/></Layer>}
    {/* 6, 7 · after "On this day ...", no dashboard: the lessons' cards in the middle (the user, 2026-12-01) */}
    {s.lineups.length > 0 && <Layer id="lineup" className="rc-wm-sub">{s.lineups.map(l => <Lineup key={l.id} l={l} mobile={mobile}/>)}</Layer>}
    {/* 6 · "over time": more and more lessons, up to years (the user, 2026-12-01: "show moooore missions like years, more and more") */}
    {s.wall && <Layer id="wall" className="rc-wm-sub"><Wall w={s.wall} mobile={mobile}/></Layer>}
    {/* (the motion look's own "over time", in place of the row of days and the wall: a board of the year filling month by month, the camera pulling away, a big count) */}
    {s.year && <Layer id="year"><MotionYear y={s.year}/></Layer>}
    {/* (the motion look's "Training records can be useful ...": an illustration, the report away: records flowing into a curriculum that gets better and an audit that is passed) */}
    {mo?.useful && <Layer id="useful"><MotionUseful sc={mo.useful} t={t}/></Layer>}
    {/* (the motion look's two titles in the middle have a drawing round them, with no words: events raising lessons; a week filling with lessons and one event raising two) */}
    {mo?.titleArt && <Layer id="title-events"><MotionEvents sc={mo.titleArt.events} t={t}/></Layer>}
    {mo?.titleArt?.both && <Layer id="title-both"><MotionBoth sc={mo.titleArt.both} t={t}/></Layer>}
    {mo?.titleArt?.ask && <Layer id="title-ask"><MotionAsk sc={mo.titleArt.ask} t={t}/></Layer>}
    {/* (the three shorter videos, the layout 'narrator-motion-split': the drawing round the title the second one opens on) */}
    {mo?.titleArt?.silos && <Layer id="title-silos"><MotionSilos sc={mo.titleArt.silos} t={t}/></Layer>}
    {/* (7 · repetition and the critical lesson are on the same Timeline: the two missions side by side that were here are gone, the user, 2026-11-27: "no need for this art,
        show dashboard") */}
    {/* 8, 9 · the test, the lessons its wrong answers raise and their arrows */}
    {s.test && <Test te={s.test} mobile={mobile} move={move('test')} level={!!mo}/>}
    {/* 10 · the audit and the two lessons its Fail raises, each to a person */}
    {s.audit && <Layer id="audit" op={s.audit.op} move={move('audit')}><Audit a={s.audit} mobile={mobile}/></Layer>}
    {/* 11 to 14 · the Closing Checklist and the lesson its step 4 opens (translated, its quiz failed) */}
    {s.work && <Layer id="work" op={s.work.op} move={move('work')}><Work w={s.work} at={workAt}/></Layer>}
    {/* 15 to 17 · THE REPORT, from "Training records can be readily retrieved" on (the user, 2026-11-28: "the report should be from Training records can be readily retrieved,
        over any time period. also make sure to show multiple levels, with different search types and group by like we have in all videos operations"): the Reports page
        (Data & AI's: components/sections/TrainingDataStage.jsx), the side panel of the report that was picked sliding in; then the report over it, the film's own
        (components/remotion/MicroTrainingReport.jsx): opened level by level, then grouped by mission, then searched. The Personal Board's History that was here is gone.
        The mobile film: the smaller cards, the desktop first */}
    {/* (the mobile film: the whole of it comes in together, the desktop's frame with its page: the frame was there at once, a blank white screen for 0.4 s, seen 2026-12-01) */}
    {rp.list && <Layer id="rlist" op={mobile ? rp.list.op * (rp.report ? 1 - rp.report.op : 1) : 1} move={move('rlist')}>
      {mobile
        ? <ReportsCard age={rp.list.since} panel={rp.list.panel} reports={REPORT_LIST} picks><TrainingDataStage state={{page: 'list', panel: rp.list.panel, reports: REPORT_LIST}} bare={{...BOARD, op: 1}}/></ReportsCard>
        : <TrainingDataStage state={{page: 'list', panel: rp.list.panel, reports: REPORT_LIST, colPicks: true}} bare={{...BOARD, op: rp.list.op}}/>}
    </Layer>}
    {/* (the motion look: the report is out of the picture while its "useful" sentence is an illustration, `mo.hideAt`; it fades, a little smaller, and comes back) */}
    {rp.report && <Layer id="report" op={mo?.hideAt ? 1 - mo.hideAt(t) : 1} move={mo?.hideAt && mo.hideAt(t) > 0.001 ? `translateY(${(26 * mo.hideAt(t)).toFixed(2)}px) scale(${(1 - 0.04 * mo.hideAt(t)).toFixed(4)})` : move('report')}>
      {mobile
        ? <TrainingReportCard r={rp.report} hold={deskHold}><TrainingReport r={{...rp.report, op: 1}} bare={BOARD}/></TrainingReportCard>
        : <TrainingReport r={rp.report} bare={BOARD}/>}
    </Layer>}
    {/* 21 · when and how long: the History board popped over the report, out of his lessons (the CEO, 2026-12-03) */}
    {s.history && <Layer id="hist"><HistoryPop h={s.history} mobile={mobile}/></Layer>}
    {/* 8 · the team's tablet (one piece on the board All storyboards), its menu, the Knowledge Base: since the CEO's review of 2026-11-30 right after the Timeline, before the
        reactive training (it was the last scene) */}
    {s.tablet.op > 0.001 && <Layer id="tablet" op={s.tablet.op} part="Tablet" box=".rc-device" move={move('tablet')}><Tablet k={s.tablet} tab={mobile ? MOB.tablet : TABLET}/></Layer>}
    {/* 8 · its team, a column at its left (on its left bezel in the mobile film): each person takes the mission on their right to the next section and goes back */}
    {s.tablet.op > 0.001 && s.tablet.team && <Layer id="crew" op={s.tablet.op * s.tablet.team.op} group="Team"><Crew people={s.tablet.team.people.map(p => ({...p, src: AVATAR[p.who]}))} board={'[data-rc-layer="tablet"]'} inside={mobile} op={s.tablet.team.op} on={s.tablet.team.on}/></Layer>}
  </CutFrame>;
}
