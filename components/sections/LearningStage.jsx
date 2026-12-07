'use client';
// Learning Efficiency's art for the section videos (lib/sections/learning-efficiency.mjs): the lesson on the phone (its video playing, then skipped by a swipe up to the quiz, the quiz
// failed and the lesson repeated), the Overview's Course board in its History view (how long each lesson took) with the side window of one lesson (its budget, its execution), the work
// mission whose 4th step is a training that pops out as a video beside it, the audit and the test that trigger trainings, the Knowledge Base on the tablet, and the certificate that
// leads to a training. Each is a state given as data; what moves between two states is the same DOM, so the video moves it.
// The quiz is the Improved Quality one (lib/storyboardLesson.mjs: the video plays the lesson screen with this section's topic, `lessonTopics` in the spec): the quiz page here is drawn
// exactly as that screen is, so the one is put in the place of the other without a seam.
import {useLayoutEffect, useRef} from 'react';
import {TabletPart, FlowPart, mission, card, AVATAR, FLOW} from './parts';
import {IconBack} from '../PhoneShell';
import {KnowledgeBase} from '../ImprovedQualityV2Panels';
import AuditingStage from './AuditingStage';
import CertificationStage, {WebChrome, TOOL_ICON} from './CertificationStage';
import {BOARDS} from '@/lib/overviewModel.mjs';
import spec from '@/lib/sections/learning-efficiency.mjs';
import './learning-efficiency.css';

export const LEARNING_BASE = {view: 'lesson', page: 0, t: 1, ticks: '00', failed: false, sent: false, drawer: 0, expand: 1, scrollTo: 'top', side: 0, flowStep: 1, menu: false, kb: false, certScene: 'cert'};
const FIRST = '/demo-quality/shelving.png', LENGTH = 6; // (the training's picture: the first one of the shelving clip, public/demo-quality/shelving-training.mp4; a still, the bar under it moves)
// The lesson's quiz: the spec's own topic (the video plays the Improved Quality lesson screen with the same words)
export const TOPIC = spec.lessonTopics['learning-shelves'];

// ---- the lesson on the phone: the Improved Quality lesson screen (lib/storyboardLesson.mjs: its video on top, playing, with its own track; the Quiz bar; the quiz), and under it the
// same screen once the video is skipped (its written notice in the place of the video: the topic the video plays). The bar's down arrow goes to it: the screen scrolls up. When the quiz
// is failed, the product's own words ("The lesson will repeat until you pass.", components/sim/SimLayers.jsx) are under the quiz and the video starts again ----
const Up = () => <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 16V4M4.8 9.2 10 4l5.2 5.2" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"/></svg>;
const Down = () => <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 4v12M4.8 10.8 10 16l5.2-5.2" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"/></svg>;
const Tick = () => <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4.6 10.6 8.4 14.4 15.6 6.2" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"/></svg>;
const Bar = ({label, down}) => <div className="sec-le-lq-bar"><b>{label}</b><span className="sec-le-lq-arrows"><i><Up/></i><i data-iq-target={down}><Down/></i></span></div>; // (`down`: the arrow to the next page has a name: the cursor presses it to skip)
function Lesson({s}) {
  const left = Math.max(0, LENGTH - s.t), fill = Math.min(1, s.t / LENGTH) * 100;
  return <div className="iq2-mission" data-sec-part="Mission" style={{left: 341, top: 163, width: 360, height: 573, transform: 'scale(1.5)'}}>
    <div className="iq2-m sec-le-lq" lang="en" style={{clipPath: 'inset(0px round 18px)'}}>
      <div className="sec-le-pager" style={{transform: `translateY(${-573 * s.page}px)`}}>
        <section className="sec-le-page" data-iq-target="video-page">
          <div className="sec-le-lq-video" data-iq-target="lesson-video"><span className="sec-le-picture" style={{backgroundImage: `url('${FIRST}')`}}/><div className="sec-le-lq-track"><span className="sec-le-lq-rail"><i style={{width: `${fill}%`}}/></span><time>0:0{Math.ceil(left)}</time></div></div>
          <Bar label="Quiz" down="skip"/>
          <div className="sec-le-lq-body"><p className="sec-le-lq-q"><b>1. Please select ALL of the correct statements.</b><small>*select the correct options</small></p>
            {TOPIC.statements.map((text, i) => <div key={i} className="sec-le-lq-opt"><span className="sec-le-lq-box"/><span className="sec-le-lq-text">{text}</span></div>)}
            <p className="sec-le-sfailed" data-iq-target="failed" style={{opacity: s.failed ? 1 : 0}}>The lesson will repeat until you pass.</p>
          </div>
          <div className="sec-le-lq-submit">Submit &amp; Close</div>
        </section>
        <section className="sec-le-page" data-iq-target="quiz-page">
          <div className="sec-le-lq-video is-notice"><div className="sec-le-lq-notice"><b>{TOPIC.title}</b>{TOPIC.notice.map(p => <p key={p}>{p}</p>)}</div></div>
          <Bar label="Quiz"/>
          <div className="sec-le-lq-body"><p className="sec-le-lq-q"><b>1. Please select ALL of the correct statements.</b><small>*select the correct options</small></p>
            {TOPIC.statements.map((text, i) => <div key={i} className={`sec-le-lq-opt${s.ticks[i] === '1' ? ' is-on' : ''}`}><span className="sec-le-lq-box" data-iq-target={`lq-box-${i + 1}`}>{s.ticks[i] === '1' ? <Tick/> : null}</span><span className="sec-le-lq-text">{text}</span></div>)}
          </div>
          <div className={`sec-le-lq-submit${s.sent ? ' is-sent' : ''}`} data-iq-target="lq-submit">Submit &amp; Close</div>
        </section>
      </div>
    </div>
  </div>;
}

// ---- Overview › Course › History: how long each lesson took, and the side window of one ----
// (`LESSON_ROWS` and `HISTORY_HEADS` are exported for the MOBILE film's smaller card of this page, components/remotion/LearningBoard.jsx: the same rows and the same columns' names,
// so a name changed here is changed there. Nothing else changed: the page is drawn from them as it always was)
export const HISTORY_HEADS = ['Name', 'Closed By', 'Claimed', 'Duration', 'Closed At', 'Type', 'Position - Closed by'];
export const LESSON_ROWS = [
  ['Ben R', 'Food Safety Basics', [['stocking', 'Stocking Shelves Safely', 'Media', '09/21/2026 08:00 AM', '00:01:46', '00:02:10', '09/21/2026 08:02 AM'], ['temps', 'Safe Food Temperatures', 'Media', '09/21/2026 08:03 AM', '00:02:31', '00:02:52', '09/21/2026 08:06 AM'], ['hands', 'Handwashing Basics', 'Media', '09/21/2026 08:06 AM', '00:01:58', '00:02:14', '09/21/2026 08:08 AM'], ['quiz', 'Food Safety Test', 'Test', '09/21/2026 08:09 AM', '00:01:12', '00:01:33', '09/21/2026 08:10 AM']]],
  ['Carla M', 'Food Safety Basics', [['c1', 'Stocking Shelves Safely', 'Media', '09/22/2026 07:30 AM', '00:02:05', '00:02:21', '09/22/2026 07:32 AM'], ['c2', 'Safe Food Temperatures', 'Media', '09/22/2026 07:33 AM', '00:01:51', '00:02:09', '09/22/2026 07:35 AM'], ['c3', 'Handwashing Basics', 'Media', '09/22/2026 07:36 AM', '00:01:37', '00:01:58', '09/22/2026 07:38 AM'], ['c4', 'Food Safety Test', 'Test', '09/22/2026 07:39 AM', '00:01:24', '00:01:41', '09/22/2026 07:41 AM']]],
  ['Leo T', 'Forklift Safety', [['l1', 'Pre-Use Inspection', 'Media', '09/22/2026 09:00 AM', '00:02:44', '00:03:02', '09/22/2026 09:03 AM'], ['l2', 'Safe Loading', 'Media', '09/22/2026 09:04 AM', '00:02:12', '00:02:30', '09/22/2026 09:06 AM'], ['l3', 'Forklift Test', 'Test', '09/22/2026 09:07 AM', '00:01:49', '00:02:05', '09/22/2026 09:09 AM']]],
];
const Toggle = () => <span className="sec-le-toggle" aria-hidden="true"><svg viewBox="0 0 16 16"><path d="m4.2 6.2 3.8 3.8 3.8-3.8" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg></span>;
const Ic = ({d, className = 'sec-pl-ic'}) => <svg className={className} viewBox="0 0 24 24" aria-hidden="true"><path d={d} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"/></svg>;
const FUNNEL = 'M4 5h16l-6.3 7.2v5.3l-3.4 2v-7.3z', EYE = 'M2.5 12s3.5-6.5 9.5-6.5 9.5 6.5 9.5 6.5-3.5 6.5-9.5 6.5S2.5 12 2.5 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z', CLOSE = 'M6 6l12 12M18 6 6 18', CHECK = 'm5 12.5 4.5 4.5L19 7.5';
// `bare` {w, h} (the Remotion cut, components/remotion/LearningCut.jsx; 2026-11-23, written, NOT looked at): the page edge to edge over the band of the words, a px for a px, 1600
// wide (`.is-full`, learning-efficiency.css: the same seven columns, wider: `FULL_COLS`; the product's own heights, as Automated Coaching's Timeline has them), with no border,
// corners or shadow (.rc-lo-board), one piece on the board All storyboards ("Board"). `s.drawer` can then be a number by the clock (how far the side window is in).
const COLS = [300, 140, 125, 125, 180, 100, 140], FULL_COLS = [430, 200, 180, 180, 260, 150, 200];
// `only` 'drawer' (the MOBILE film, components/remotion/LearningBoard.jsx; 2026-11-23, written, NOT looked at): the lesson's side window BY ITSELF, in the page's own workspace
// (its font, its colors), for the film's smaller card, which shows it under the lesson's row: the same window, the same words. Not given: the page as it always was (the side
// window is the same element, only held in a const).
function History({s, bare = null, only = null}) {
  const cols = bare ? FULL_COLS : COLS, colAt = i => cols.slice(0, i).reduce((n, w) => n + w, 0);
  const drawer = <aside className="iq-od sec-le-drawer" aria-label="Lesson details" style={{transform: `translateX(${(1 - s.drawer) * 104}%)`}}>
          <header><h2>Stocking Shelves Safely</h2><span className="iq-od-close"><Ic d={CLOSE} className=""/></span></header>
          <div className="iq-od-chips"><span>Media</span><span>Food Safety Basics</span></div>
          <nav className="iq-od-tabs"><span className="is-active">Response</span><span>Info</span><span>Content</span></nav>
          <div className="iq-od-body">
            <div className="iq-od-performer"><i><Ic d={CHECK} className=""/></i>Ben R</div>
            <section className="iq-od-card is-data" data-iq-target="drawer-video"><div className="iq-od-q"><span><small>1.</small>Stocking Shelves Safely</span><em>Video</em></div><small className="iq-od-label">Response</small><div className="iq-od-value"><b>Skipped to the quiz at 0:02</b></div></section>
            <section className="iq-od-card is-data" data-iq-target="drawer-quiz"><div className="iq-od-q"><span><small>2.</small>Please select ALL of the correct statements.</span><em>Quiz</em></div><small className="iq-od-label">Response</small><div className="iq-od-value"><b>Passed · 2 of 2 correct</b></div></section>
          </div>
        </aside>;
  if (only === 'drawer') return <div className="ow-workspace iq-ow sec-pl sec-le-web">{drawer}</div>;
  return <div className={`iq2-report${bare ? ' rc-lo-board' : ''}`} data-sec-part="Report" data-cut-part={bare ? 'Board' : undefined} style={bare ? {left: 0, top: 0, width: bare.w, height: bare.h} : {left: 24, top: 62, width: 1110, height: 776}}>
    <div className={`iq2-report-page${bare ? ' rc-lo-page' : ''}`} style={{transform: 'translateX(0px)', height: bare ? bare.h : 776, width: bare ? bare.w : 1110}}><div className="iq-ol-page">
      <div className={`ow-workspace iq-ow sec-pl sec-le-web${bare ? ' is-full' : ''}`} aria-label="Taskmaverick web: Overview, Course, History">
        <WebChrome active="Overview" tabs={BOARDS} tab="Course" right={<nav className="ow-view-nav">{['History', 'Running', 'Scheduled'].map(n => <span key={n} className={n === 'History' ? 'is-active' : undefined}>{n}</span>)}</nav>}
          tools={<><span className="ow-tool"><Ic d={FUNNEL} className="sec-pl-ic is-orange"/>Filter: New Filter</span><span className="ow-tool"><Ic d={TOOL_ICON.list}/>Group by: Person</span><span className="ow-tool"><Ic d={TOOL_ICON.tree}/>Expand/Collapse</span><span className="ow-tool"><Ic d={EYE}/>Hide/Show Column</span><span className="ow-tool"><Ic d={TOOL_ICON.cloud}/>Export</span><span className="sec-le-range">09/01/2026 – 09/30/2026</span></>}/>
        <div className="sec-le-table">
          <div className="sec-le-row is-head">{HISTORY_HEADS.map(h => <span key={h}><b>{h}</b>{h !== 'Closed At' && <i>⋮</i>}</span>)}</div>
          <div className="sec-scroll"><div className="sec-le-body">
            {LESSON_ROWS.map(([who, course, lessons], p) => <div key={who} className="sec-block">
              <div className="sec-le-row is-person"><span className="sec-le-name"><Toggle/><em>{p + 1}.</em><b>{who}</b><small>1</small></span>{[0, 1, 2, 3, 4, 5].map(i => <span key={i} className="is-dash">-</span>)}</div>
              <div className="sec-le-row is-course"><span className="sec-le-name is-course"><i className="sec-le-branch"/><Toggle/><em>1.</em><b>{course}</b><small>{lessons.length}</small></span><span className="is-dash">-</span><span className="is-dash">-</span><span className="is-dash">-</span><span className="is-dash">-</span><span>Course</span><span className="is-dash">-</span></div>
              {lessons.map(([id, title, type, opened, claimed, duration, closed], i) => <div key={id} className="sec-le-row is-lesson">
                <span className="sec-le-name is-lesson"><i className="sec-le-branch is-deep" data-last={i === lessons.length - 1 ? '1' : undefined}/><em>{i + 1}.</em><span data-iq-target={`row-${id}`}>{title}</span></span>
                <span>{who}</span><span className="is-pill"><i>{claimed}</i></span><span className="is-pill"><i data-iq-target={`dur-${id}`}>{duration}</i></span><span>{closed}</span><span>{type}</span><span><i className="sec-pl-tag">Staff</i></span>
              </div>)}
            </div>)}
          </div></div>
          <i className="sec-le-col" data-iq-target="col-claimed" style={{left: colAt(2), width: cols[2], bottom: bare ? 14 : undefined}}/>{/* (`bare`: its outline ends over the band of the words) */}
          <i className="sec-le-col" data-iq-target="col-duration" style={{left: colAt(3), width: cols[3], bottom: bare ? 14 : undefined}}/>
        </div>
        {drawer}
      </div>
    </div></div>
  </div>;
}

// ---- the work mission: its 4th step is a training, which pops out beside it as its lesson screen, the video playing on top ----
const Box = ({checked}) => <span className={`iq-checkbox${checked ? ' is-checked' : ''}`} aria-hidden="true">{checked ? '✓' : ''}</span>;
const Play = () => <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4.5v15l12.5-7.5Z"/></svg>;
const Pause = () => <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="4.5" width="4" height="15" rx="1"/><rect x="14" y="4.5" width="4" height="15" rx="1"/></svg>;
const STEPS = ['Are all surfaces sanitized?', 'Is the walk-in cooler door sealed?', 'Are the floors mopped?'];
// the shelving lesson's own quiz (lib/storyboardLesson.mjs: the Improved Quality lesson screen)
const SHELVING = ['Heavy items are stored on the lower shelves, and lighter items on the upper shelves.', 'Every container is labeled, with its label facing out, and older stock is used first.', 'It is OK to leave boxes on the floor in front of the shelves, when the shelves are full.'];
// (`s.place` {left, top, scale, height}: the mission INSIDE THE PRODUCT'S PHONE, as wide as its screen (lib/remotion/sectionCore.mjs `IN_PHONE`; in a `.rc-sp-inphone` box, a
// PhoneShell's `overlay`: the Remotion cut, components/remotion/LearningCut.jsx), as the Training films' panels take it. It is then a `.sec-tr-panel` too, so that the film can
// scroll its page by the clock, its own card going up with it (SectionParts `PanelScroll`), and the lesson beside it is not drawn: the film opens it in the same phone)
// (`s.copy` {title, location, brief, steps, step4, tile, thumb, step5}: a film's own words and picture for it, the ids unchanged: Training Innovation's closing checklist, its
// step 4's training Safe Lifting with its photograph)
// (`s.lang` 'es' with `copy.es`: the checklist in Spanish; `copy.lesson` + `s.video` {open, clip, playing, share, left, sub} + `s.videoNode` (what plays: the film's own video):
// THE TRAINING OPENS IN PLACE under step 4's tile, a player that expands with a subtitle line under it, then `s.quiz` {open, answers, ready, pressed, choosing, note, passed,
// noteOpen}: a True / False quiz under it, Improved Quality's look (ImprovedQualityV2Demo.css `.iq2-m-player`, `.iq2-bar`, `.iq2-m-quiz`, `.iq2-m-translate`); `s.translating`: the
// header's language button seen pressed. Training Innovation's film, the user, 2026-11-30: "make it like improved quality with a video expanding then the quiz under it, with
// translation on top without going to a different screen")
const Reveal = ({open = 0, children}) => <div className="iq2-reveal" style={{gridTemplateRows: `${open}fr`, opacity: Math.min(1, open * 1.4), visibility: open > 0 ? 'visible' : 'hidden'}}><div>{children}</div></div>;
function Work({s}) {
  const base = s.copy ?? {}, C = s.lang === 'es' && base.es ? {...base, ...base.es, lesson: {...base.lesson, subs: base.es.subs ?? base.lesson?.subs}} : base, steps = C.steps ?? STEPS, thumb = C.thumb ?? FIRST;
  const lesson = C.lesson, v = s.video ?? {}, q = s.quiz ?? {}, press = on => (on ? {filter: 'brightness(.92)'} : undefined);
  const root = useRef(null), side = s.side, inside = s.place ?? null, k = inside ? inside.scale : side ? 1.2 : 1.5, left = inside ? inside.left : side ? 110 : 341; // (with the lesson beside it: the two phones, 1.2 times as big, side by side round x 521)
  const flipBox = useRef(null);
  const doneBox = useRef(null);
  useLayoutEffect(() => { // (the steps done, folding away: as tall as what is left of them, `data-fold`; they go up under what is over them. A measured height: a grid row of a fraction is that fraction of a box already made that fraction, a gap is left)
    const el = doneBox.current;
    if (el?.firstElementChild) el.style.height = `${(el.firstElementChild.offsetHeight * (1 - (Number(el.dataset.fold) || 0))).toFixed(2)}px`;
  });
  useLayoutEffect(() => { // (the turning card's height: from its front's to its back's as it turns, so that what is under it moves with it; BEFORE the scroll below measures the page)
    const el = flipBox.current;
    if (!el) return;
    const card = el.firstElementChild, [front, back] = card.children, f = Number(el.dataset.flip) || 0, e = f * f * (3 - 2 * f);
    card.style.height = `${(front.offsetHeight + (back.offsetHeight - front.offsetHeight) * e).toFixed(2)}px`;
  });
  useLayoutEffect(() => { // (MissionPanel's own: the content scrolled under the pinned chip, the card popped then expanded)
    const box = root.current.querySelector('.iq2-mission'), content = box.querySelector('.iq2-m-content'), win = box.querySelector('.iq2-m-window'), chip = box.querySelector('.iq2-m-summary');
    const at = key => { if (key === 'top') return 0; const el = content.querySelector(`[data-iq-target="${key}"]`); return el ? el.getBoundingClientRect().top - content.getBoundingClientRect().top : 0; };
    const kk = content.getBoundingClientRect().height / content.offsetHeight || 1, max = Math.max(0, content.offsetHeight - win.clientHeight);
    const y = Math.min(max, Math.max(0, at(s.scrollTo) / kk - chip.offsetHeight - 8));
    content.style.transform = `translateY(${-y}px)`; chip.style.transform = `translateY(${y}px)`;
    chip.style.boxShadow = y > 2 ? '0 10px 14px -10px rgb(21 39 54 / 30%)' : 'none';
    const H = box.offsetHeight, top = chip.offsetTop + win.offsetTop, bottom = top + chip.offsetHeight, e = s.expand, shift = (H / 2 - (top + bottom) / 2) * (1 - e);
    box.style.transform = `translateY(${shift * k}px) scale(${k})`;
    box.firstElementChild.style.clipPath = `inset(${top * (1 - e)}px 0px ${(H - bottom) * (1 - e)}px 0px round ${14 + 4 * e}px)`; // (always an inset: the video moves from the card to the opened mission)
  });
  return <div ref={root} className="sec-le-work" data-sec-part="Mission">
    <div className={`iq2-mission${inside ? ' sec-tr-panel' : ''}`} style={{left, top: inside ? inside.top : 163, width: 360, height: inside ? inside.height : 573, transform: `scale(${k})`}}>
      <div className="iq2-m">
        <header className="iq2-m-head"><span className="iq2-m-back"><IconBack/></span><b>{C.details ?? 'Mission Details'}</b>
          {lesson ? <span className="iq2-m-translate" data-iq-target="translate" style={press(s.translating)}>{s.lang === 'es' ? 'EN' : 'ES'}</span> : null}</header>
        <div className="iq2-m-window" data-sec-window><div className="iq2-m-content">
          <section className="iq2-m-summary" data-iq-target="mission-chip">
            <div className="iq2-m-kind"><img src="/mission-logo.png" alt=""/><span>{C.kind ?? 'Checklist'}</span><b>25</b><em className="sec-timer sec-timer--green" data-iq-target="mission-timer">{s.timer ?? '00:06:12'}</em></div>{/* (`s.timer`: its Timer by the clock, the film's) */}
            <h3>{C.title ?? 'Closing Checklist'}</h3><small>{C.location ?? 'Kitchen / Closing'}</small>
            <div className="iq2-m-meta"><span>Ben R</span><time>09-23-26 09:40 PM</time></div>
          </section>
          <section className="iq2-m-brief"><p data-iq-target="instructions">{C.brief ?? 'Close the kitchen step by step. Every step is checked before the next.'}</p></section>
          {/* (`s.answered`: how many of the three steps are answered so far, by the film's clock; Training Innovation's checklist, answered one by one, the user, 2026-11-28:
              "even for checklist ... step by step". None given: all three, as they always were. `s.answering`: the step whose Yes is seen pressed) */}
          {/* (`s.fold` 0 to 1: THE STEPS ALREADY DONE FOLD AWAY as the training opens under step 4 (Training Innovation's film; the user, 2026-12-01, of the whole checklist
              kept on one page by making it smaller, with a picture of the audit beside it: "this is how mission should be not what you did in checklist"): the page
              keeps the audit's size of type, and what is done makes room for the training. None given: the steps as they always were, the same markup) */}
          {s.fold == null ? steps.map((q, i) => { const yes = s.answered == null || i < s.answered; return <section className="iq2-m-cp" key={q} data-iq-target={`cp-${i + 1}`}><b>{i + 1}. {q}</b>
            <div className="iq2-m-options"><span className={yes ? 'is-selected' : undefined} data-iq-target={`yes-${i + 1}`} style={s.answering === i ? {filter: 'brightness(.92)'} : undefined}><Box checked={yes}/>{C.yes ?? 'Yes'}</span><span><Box/>{C.no ?? 'No'}</span></div></section>; })
            : <div className="sec-le-done" ref={doneBox} data-fold={Math.min(1, Math.max(0, s.fold)).toFixed(4)} style={{display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', overflow: 'hidden', visibility: s.fold >= 1 ? 'hidden' : undefined}}><div style={{flex: 'none'}}>{steps.map((q, i) => { const yes = s.answered == null || i < s.answered; return <section className="iq2-m-cp" key={q} data-iq-target={`cp-${i + 1}`}><b>{i + 1}. {q}</b>
            <div className="iq2-m-options"><span className={yes ? 'is-selected' : undefined} data-iq-target={`yes-${i + 1}`} style={s.answering === i ? {filter: 'brightness(.92)'} : undefined}><Box checked={yes}/>{C.yes ?? 'Yes'}</span><span><Box/>{C.no ?? 'No'}</span></div></section>; })}</div></div>}
          <section className="iq2-m-cp" data-iq-target="cp-4"><b>4. {C.step4 ?? 'Restock the dry storage shelves.'}</b>
            <div className={`iq2-m-tile${s.pressed ? ' is-pressed' : ''}`} data-iq-target="training-4">{/* (`s.pressed`: the tile seen pressed by the film's cursor) */}
              <span className="iq2-m-thumb" data-iq-target="play-4" style={{backgroundImage: `url('${thumb}')`}}><i><Play/></i></span>
              <span className="iq2-m-tile-text"><b>{C.tile ?? TOPIC.title}</b><small>{(s.lang === 'es' && C.tileMeta) || s.tileMeta || 'Training · Video · 0:06'}</small></span>{/* (`s.tileMeta`: the film's lesson is the real clip, 0:45) */}
            </div>
            {lesson ? (() => {
              const player = <div className="iq2-m-player" data-iq-target="work-player">
                <div className="iq2-m-frame">{s.videoNode ?? <span className="sec-le-picture" style={{backgroundImage: `url('${thumb}')`}}/>}</div>
                <div className="iq2-bar"><span>{v.playing ? <Pause/> : <Play/>}</span><span className="iq2-bar-track"><i style={{width: `${Math.min(1, v.share ?? 0) * 100}%`}}/></span><time>{v.left ?? '0:06'}</time></div>
                <p className="sec-le-subs" data-iq-target="work-subs">{lesson.subs?.[v.sub ?? 0]}</p>
              </div>;
              const quiz = <div className="iq2-m-quiz" data-iq-target="work-quiz"><header><small>2/2</small><b>{lesson.quizTitle}</b></header>
                {lesson.quiz.map((text, i) => <section key={i}><p><span>{i + 1}.</span>{text}</p><div>{[lesson.true, lesson.false].map((label, o) => <span key={o} role="checkbox" aria-checked={q.answers?.[i] === o} data-iq-target={`work-quiz-${i}-${o}`} style={press(q.choosing === i && q.answers?.[i] === o)}><Box checked={q.answers?.[i] === o}/>{label}</span>)}</div></section>)}
                <Reveal open={q.noteOpen}><p className={`sec-le-qnote${q.passed ? ' is-pass' : ''}`} data-iq-target="work-quiz-note">{q.note}</p></Reveal>
                <span className={`iq2-m-submit${q.ready ? ' is-ready' : ''}`} data-iq-target="work-quiz-submit" style={press(q.pressed)}>{lesson.submit}</span>
              </div>;
              // (`s.flip` 0 to 1: THE LESSON'S CARD TURNS OVER INTO ITS QUIZ, its back, and back again (Training Innovation's film, the CEO's review of 2026-11-30: "flip into the
              // quiz and flip back into the lesson, so it's easier to understand"); its height goes from the one side's to the other's as it turns: `flipBox`. None: the quiz
              // expands under the video, as before)
              if (s.flip == null) return <><Reveal open={v.open}>{player}</Reveal><Reveal open={q.open}>{quiz}</Reveal></>;
              const f = Math.min(1, Math.max(0, s.flip));
              return <Reveal open={v.open}><div className="sec-le-flip" ref={flipBox} data-flip={f.toFixed(4)}>
                <div className="sec-le-flip-card" style={{transform: `rotateY(${(180 * f).toFixed(2)}deg)`}}>
                  <div className="sec-le-flip-face">{player}</div><div className="sec-le-flip-face is-back">{quiz}</div>
                </div>
              </div></Reveal>;
            })() : null}
          </section>
          <section className="iq2-m-cp" data-iq-target="cp-5"><b>5. {C.step5 ?? 'Is the back door locked?'}</b>
            {/* (`s.step5`: its Yes answered once the training is done, `s.pressing5`: seen pressed; Training Innovation, 2026-12-02: "then you can finally hit this". None: as it was) */}
            <div className="iq2-m-options"><span className={s.step5 ? 'is-selected' : undefined} data-iq-target="yes-5" style={s.pressing5 ? {filter: 'brightness(.92)'} : undefined}><Box checked={!!s.step5}/>{C.yes ?? 'Yes'}</span><span><Box/>{C.no ?? 'No'}</span></div></section>
        </div></div>
      </div>
    </div>
    {!inside && <div className="iq2-mission sec-le-side" data-iq-target="side-video" style={{left: 572, top: 163, width: 360, height: 573, opacity: side ? 1 : 0, visibility: side ? 'visible' : 'hidden', transform: `translateX(${side ? 0 : -90}px) scale(${side ? 1.2 : 1.02})`}}>
      <div className="iq2-m sec-le-lq" lang="en" style={{clipPath: 'inset(0px round 18px)'}}>
        <div className="sec-le-lq-video"><span className="sec-le-picture" style={{backgroundImage: `url('${FIRST}')`}}/><div className="sec-le-lq-track"><span className="sec-le-lq-rail"><i style={{width: `${Math.min(1, s.t / LENGTH) * 100}%`}}/></span><time>0:0{Math.max(0, Math.ceil(LENGTH - s.t))}</time></div></div>
        <Bar label="Quiz"/>
        <div className="sec-le-lq-body"><p className="sec-le-lq-q"><b>1. Please select ALL of the correct statements.</b><small>*select the correct options</small></p>
          {SHELVING.map(text => <div key={text} className="sec-le-lq-opt"><span className="sec-le-lq-box"/><span className="sec-le-lq-text">{text}</span></div>)}
        </div>
        <div className="sec-le-lq-submit">Submit &amp; Close</div>
      </div>
    </div>}
  </div>;
}

// ---- a test whose wrong answers assign lessons (the cards on their own, as Dynamic Auditing's audit that assigns trainings) ----
function TestFlow({s}) {
  const left = 70, mid = 360, right = 570, upper = 180, lower = 540, W = FLOW.w, H = FLOW.h, gap = FLOW.gap, bus = left + W + 50;
  const chips = [card('test', left, mid, {kind: 'Test', points: 20, title: 'Food Safety Test', who: 'Ben R', avatar: AVATAR.ben, exec: '00:03:12', pill: '00:03:40', tone: 'gray'})], lines = [], labels = [];
  if (s.flowStep >= 1) {
    chips.push(card('lesson-1', right, upper, {kind: 'Media', points: 10, title: 'Safe Food Temperatures', who: 'Ben R', avatar: AVATAR.ben, exec: null, pill: '00:00:00', tone: 'green'}), card('lesson-2', right, lower, {kind: 'Media', points: 10, title: 'Cross-Contamination', who: 'Ben R', avatar: AVATAR.ben, exec: null, pill: '00:00:00', tone: 'green'}));
    lines.push({id: 'wrong-1', d: `M${left + W + gap} ${mid + H / 2} L${bus} ${mid + H / 2} L${bus} ${upper + H / 2} L${right - gap} ${upper + H / 2}`}, {id: 'wrong-2', d: `M${bus} ${mid + H / 2} L${bus} ${lower + H / 2} L${right - gap} ${lower + H / 2}`});
    labels.push({x: bus - 222, y: upper + H / 2, text: 'Question 2: wrong'}, {x: bus - 222, y: lower + H / 2, text: 'Question 4: wrong'}); // (left of the connector, where the test card leaves room)
  }
  return <FlowPart chips={chips} lines={lines} labels={labels}/>;
}

// ---- the team's tablet and its Knowledge Base ----
const BOARD = [['open-1', 'Opening Checklist', 'Checklist', 25, 1500], ['open-2', 'Restock Dry Storage', 'Task', 10, 1210], ['open-3', 'Clean The Slicer', 'Task', 10, 980], ['open-4', 'Closing Checklist', 'Checklist', 25, 640]];
const missionsOf = () => BOARD.map(([id, title, type, points, age], i) => mission(id, title, type, 'open', {points, ageSeconds: age, openOrder: i, date: '09-23-26', time: '08:00 AM'}));
export const LEARNING_MISSIONS = missionsOf; // (the team board's missions, for the Remotion cut's own tablet: components/remotion/LearningCut.jsx)

// `bare` {w, h} (the Remotion cut): the History page edge to edge (`History`); `only` 'drawer' (the mobile film's card): the History page's side window by itself
export default function LearningStage({state, bare = null, only = null}) {
  const s = {...LEARNING_BASE, ...state};
  if (s.view === 'web') return <History s={s} bare={bare} only={only}/>;
  if (s.view === 'work') return <Work s={s}/>;
  if (s.view === 'audit') return <AuditingStage state={{view: 'flow', flow: 'training', flowStep: s.flowStep}}/>;
  if (s.view === 'test') return <TestFlow s={s}/>;
  if (s.view === 'cert') return <CertificationStage state={{view: 'cert', scene: s.certScene, renewKind: 'Media', renewTitle: 'Food Safety Refresher'}}/>;
  if (s.view === 'board') {
    const overlay = s.kb ? <KnowledgeBase frame={{kb: {reveal: 1, since: 9, viewer: 0, video: 0}}} playing={false} speed={1}/> : null;
    return <TabletPart title="Kitchen Team" missions={missionsOf()} menu={s.menu} overlay={overlay}/>;
  }
  return <Lesson s={s}/>;
}
