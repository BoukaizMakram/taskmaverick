'use client';
// Risk & Liability's art for the section videos (lib/sections/risk-liability.mjs), drawn from a state given as data:
//   people    three people, a Discrimination Survey for each (the survey as its card), the three surveys opened and answered, the one "Yes" that raises the alert ticket, then the
//             whole art pushed right to left onto the alert opened with the steps that guide the responder. ONE layer with the same DOM in every state (what is not shown is faded), so
//             the video moves from each state to the next: the cards pop, open into the surveys, the answers tick, the ticket pops, the page slides over (`page`).
//   training  a survey opened with its HR training (pressed, it opens the lesson screen of the Improved Quality videos: the notice, then the quiz)
//   report    the web report grouped by person: a person opened to the surveys they took, a survey opened to its answers and the training completed
import {useLayoutEffect, useRef} from 'react';
import {MissionPanel, useCenter, AVATAR} from './parts';
import TicketCard from '../TicketCard';
import {Icon, Sidebar, NAV, Toggle, Pct} from '../DataReport';
import './risk-liability.css';

export const RISK_BASE = {view: 'people', step: 0, expand: 0, answers: 0, alert: 0, page: 'surveys', tExpand: 0, steps: 0, tScroll: 'top', done: false, trScroll: 'top', level: 0, focus: null, pan: 0, scrollTo: null};

const PEOPLE = [{id: 'anna', name: 'Anna F', avatar: AVATAR.anna}, {id: 'ben', name: 'Ben R', avatar: AVATAR.ben}, {id: 'carla', name: 'Carla M', avatar: AVATAR.carla}];
const QUESTIONS = [['q1', 'Have you been treated unfairly at work?'], ['q2', 'Have you witnessed any discrimination?'], ['q3', 'Have you experienced any harassment?']];
const YES = {ben: 'q2'}; // (the one answer that raises the alert: Ben has witnessed discrimination)
const STEPS = [['s0', 'Did you meet the employee in private?'], ['s1', 'Did you document the report?'], ['s2', 'Did you notify Human Resources?'], ['s3', 'Is a follow-up meeting scheduled?']];

// ---- the HR training's thumbnail (its cover: a photograph, scripts/generate-images.mjs `hr-training`; it was a drawn title card) ----
const SLIDE_TITLE = '/storyboard-art/hr-training.jpg';

// ---- the three people, their surveys, the alert, the alert opened (one layer: `page` slides it) ----
const K = 0.85, PH = 573 * K, X = [191, 521, 851]; // (a survey at 0.85: three side by side on the plate, centered on 521)
const OPEN_TOP = 178, CARD_MID = 520, FACE = {open: 46, shut: 296}; // (the surveys' visual top once open; a card's middle before; where the faces are in each)
const SHIFT = 640; // (the alert opened is that far right of the surveys: the art is pushed right to left onto it)
const ticketAt = {x: 521 - 167, y: 600}; // (the alert pops over the empty bottom of the middle survey, Ben's)
const opened = e => (e >= 1 ? 0.9999 : e); // (open, but its clip still a rectangle: the video moves a clip-path from one rectangle to another, not to none)

function Survey({p, i, s}) {
  const shown = s.step > i, open = s.expand >= 1, mid = open ? OPEN_TOP + PH / 2 : CARD_MID;
  const items = QUESTIONS.map(([q, text], n) => ({id: `${p.id}-${q}`, type: 'yesno', q: text, answer: s.answers > n ? (YES[p.id] === q ? 'yes' : 'no') : null}));
  return <div className="sec-rk-pop" style={{opacity: shown ? 1 : 0, transform: `scale(${shown ? 1 : 0.9})`, transformOrigin: `${X[i]}px ${mid}px`}}>
    <MissionPanel kind="Survey" points={10} title="Discrimination Survey" location="Main Street / Front Desk" who={p.name} date="09-23-26 09:00 AM" timer="00:12:40"
      items={items} scrollTo="top" expand={opened(s.expand)} scale={K} left={X[i] - 180} top={mid - 573 / 2} name={`Survey ${p.name}`}/>
  </div>;
}
function Faces({s}) {
  const open = s.expand >= 1, top = open ? FACE.open : FACE.shut;
  return <>{PEOPLE.map((p, i) => <div key={p.id} className="sec-rk-face" data-iq-target={`face-${p.id}`} style={{left: X[i] - 70, top}}><img src={p.avatar} alt=""/><b>{p.name}</b></div>)}
    <svg className="sec-rk-arrows" width="1" height="1" aria-hidden="true" style={{opacity: open ? 0 : 1}}>
      <defs><marker id="sec-rk-arrow" viewBox="0 0 12 12" refX="9" refY="6" markerWidth="9" markerHeight="9" orient="auto"><path d="M1.5 1.5 10 6l-8.5 4.5" fill="none" stroke="#7b3cf0" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/></marker></defs>
      {X.map((x, i) => <path key={i} d={`M${x} ${FACE.shut + 112} L${x} ${CARD_MID - 72}`} fill="none" stroke="#7b3cf0" strokeWidth="3" strokeLinecap="round" markerEnd="url(#sec-rk-arrow)" style={{opacity: s.step > i ? 1 : 0}}/>)}
    </svg></>;
}
function Alert({s}) {
  const on = !!s.alert;
  return <div className="sec-rk-pop iq2-iso-layer" style={{opacity: on ? 1 : 0, transform: `scale(${on ? 1 : 0.86})`, transformOrigin: `${ticketAt.x + 167}px ${ticketAt.y + 116}px`}}>
    <div className="mi-interactive mi-interactive--tablet mi-reference iq2-iso sec-chip sec-rk-ticket" style={{position: 'absolute', left: ticketAt.x, top: ticketAt.y}}><div className="mi-tablet-board iq2-iso-board"><div className="iq2-iso-stack" style={{width: 334}}>
      <TicketCard title="Discrimination Alert" responses={1} response="Have you witnessed any discrimination? Yes." location="Main Street - Human Resources" date="09-23-26" time="09:14 AM" pillTime="00:00:00" pillClass="chip--green" alert/>
    </div></div></div>
  </div>;
}
function Opened({s}) {
  const items = STEPS.map(([id, q], n) => ({id, type: 'yesno', q, answer: s.steps > n ? 'yes' : null}));
  return <MissionPanel kind="Ticket" points={null} title="Discrimination Alert" location="Main Street / Human Resources" who="Dan K" date="09-23-26 09:14 AM" timer="00:01:20"
    brief={{instructions: 'Ben R reported witnessing discrimination. Follow each step to resolve it.', alert: 'Keep this report confidential.'}}
    groupTitle={{name: 'Resolution Steps', count: `${s.steps}/4`}} items={items} scrollTo={s.tScroll} expand={opened(s.tExpand)} left={341 + SHIFT} top={163} name="Alert opened"/>;
}
function People({s}) {
  const root = useRef(null), ticket = s.page === 'ticket';
  useLayoutEffect(() => { // (the names of what the video points at and presses: each survey's card, the alert)
    root.current.querySelectorAll('.sec-rk-left .iq2-mission').forEach((el, i) => el.querySelector('.iq2-m-summary')?.setAttribute('data-iq-target', `card-${PEOPLE[i].id}`));
    root.current.querySelector('.sec-rk-ticket .chip')?.setAttribute('data-iq-target', 'alert');
    root.current.querySelector('.sec-rk-right .iq2-m-summary')?.setAttribute('data-iq-target', 'alert-chip');
  });
  return <div ref={root} className="sec-rk-layer" data-sec-part="Mission" style={{width: 1600, height: 900}}>
    <div className="sec-rk-pan" style={{transform: `translateX(${ticket ? -SHIFT : 0}px)`}}>
      <div className="sec-rk-left" style={{opacity: ticket ? 0 : 1}}>
        <Faces s={s}/>
        {PEOPLE.map((p, i) => <Survey key={p.id} p={p} i={i} s={s}/>)}
        <Alert s={s}/>
      </div>
      <div className="sec-rk-right" style={{opacity: ticket ? 1 : 0}}><Opened s={s}/></div>
    </div>
  </div>;
}

// ---- a survey with its HR training (the Improved Quality film's training tile; pressing it opens the Improved Quality lesson screen, which the video plays: lib/storyboardLesson.mjs,
// the spec's `lessonTopics`) ----
function Training({s}) {
  const items = [{id: 'hr', type: 'training', q: 'Complete this training before you answer.', title: 'Respect In The Workplace', poster: SLIDE_TITLE, meta: 'Text · 1 min', done: !!s.done},
    ...QUESTIONS.map(([q, text]) => ({id: `tr-${q}`, type: 'yesno', q: text, answer: null}))];
  return <MissionPanel kind="Survey" points={10} title="Discrimination Survey" location="Main Street / Front Desk" who="Anna F" date="10-23-26 09:00 AM" timer="00:01:12"
    brief={{instructions: 'Complete the training, then answer each question.'}} items={items} scrollTo={s.trScroll}/>;
}

// ---- THE FILM'S PANELS (the Remotion cut: components/remotion/RiskCut.jsx, lib/remotion/riskCut.mjs; the user, 2026-11-24: "now do risk and knowledge and do their mobile
// version"; written, NOT looked at). An added export: nothing on this stage's own slides uses it, they draw exactly as before. The three missions of the section, each as its
// panel alone, placed and timed by the film (as Exception Management's `CausePanel` is): `s`
//   kind     'survey' (a person's Discrimination Survey), 'alert' (the Discrimination Alert opened: its Resolution Steps), 'training' (a survey that starts with its HR training)
//   place    {left, top, scale, height}: where the panel stands (INSIDE THE PRODUCT'S PHONE: lib/remotion/sectionCore.mjs `IN_PHONE`); `timer`: its timer, by the film's clock
//   who      whose survey it is;  answers  {q1: 'yes' | 'no' | null ...}: what is answered so far;  trigger  the question whose Yes raises the alert: chosen, it is in the
//            ticket's border color (components/sections/parts.jsx `item.trigger`)
//   steps    how many of the alert's steps are answered;  done  the survey's training is done
//   scroll   {from, to, p}: the alert's page between two places, by the film's clock (`MissionPanel`'s `scrollMix`: 'top', 'checklist' = its Resolution Steps under its
//            card): a phone's screen does not hold the alert's brief and its four steps at once
// Every Yes is at the right of its row (`item.flip`), so the answer that raises the alert is on the side the alert pops at ----
export function RiskPanel({s}) {
  const at = s.place ?? {};
  if (s.kind === 'alert') {
    const n = s.steps ?? 0, items = STEPS.map(([id, q], i) => ({id, type: 'yesno', q, answer: n > i ? 'yes' : null, flip: true}));
    return <MissionPanel {...at} kind="Ticket" points={null} title="Discrimination Alert" location="Main Street / Human Resources" who="Dan K" date="09-23-26 09:14 AM" timer={s.timer ?? '00:01:20'}
      brief={{instructions: 'Ben R reported witnessing discrimination. Follow each step to resolve it.', alert: 'Keep this report confidential.'}}
      groupTitle={{name: 'Resolution Steps', count: `${n}/4`}} items={items} scrollTo="top" scrollMix={s.scroll ?? null} name="Alert opened"/>;
  }
  if (s.kind === 'training') {
    const items = [{id: 'hr', type: 'training', q: 'Complete this training before you answer.', title: 'Respect In The Workplace', poster: SLIDE_TITLE, meta: 'Text · 1 min', done: !!s.done},
      ...QUESTIONS.map(([q, text]) => ({id: `tr-${q}`, type: 'yesno', q: text, answer: null, flip: true}))];
    return <MissionPanel {...at} kind="Survey" points={10} title="Discrimination Survey" location="Main Street / Front Desk" who={s.who ?? 'Anna F'} date="10-23-26 09:00 AM" timer={s.timer ?? '00:01:12'}
      brief={{instructions: 'Complete the training, then answer each question.'}} items={items} scrollTo="top" name="Survey with training"/>;
  }
  const answers = s.answers ?? {};
  const items = QUESTIONS.map(([q, text]) => ({id: q, type: 'yesno', q: text, answer: answers[q] ?? null, flip: true, ...(s.trigger === q ? {trigger: 'yes'} : {})}));
  return <MissionPanel {...at} kind="Survey" points={10} title="Discrimination Survey" location="Main Street / Front Desk" who={s.who ?? 'Ben R'} date="09-23-26 09:00 AM" timer={s.timer ?? '00:12:40'}
    items={items} scrollTo="top" name="Survey"/>;
}

// ---- the web report: grouped by person ----
// FOR THE REMOTION CUT (components/remotion/RiskCut.jsx; written, NOT looked at), all of it only when asked for: the slides draw as they did.
//   `bare` {w, h}      the page edge to edge, its whole 1600 px across a window of that size (no border, corners or shadow: .rc-lo-board), one piece on the board All storyboards
//                      ("Board"). In it, the three VERTICAL blocks the film outlines (`PICK`: an empty box over the names of the person's surveys, `surveys-names`; over the
//                      Response column of a survey's answers, `answers-given`; over the names of the person's trainings, `trainings-names`), a little inside their column
//   `state.open`       [the person, the survey]: how far each level is open, 0 to 1, by a clock, instead of `level`
//   `state.person`     the id of the person whose row opens (none: the first, Anna F, as the slides have it)
//   `state.answered`   {q2: 'Yes'}: what that person answered in the survey that is opened, where it is not No
//   `state.triggered`  true: the table has a TRIGGERED column, a date on every row (the user, 2026-12-06, of Monitoring Live's "What risks were identified, when, and by
//                      who", with a picture of the product's column: "when we say when highlight (u need to add the column triggered for dates) the triggered column").
//                      It stands after Position: there its outline runs clear of an opened survey's answers, which end at x 924 of the table. One box over the whole
//                      column, from its title down to the opened person's last row: `triggered-col`. None by default: the slides and Risk Prevention's film draw as they did
const ROSTER = [['anna', 'Anna F', 12, 12], ['ben', 'Ben R', 12, 12], ['carla', 'Carla M', 12, 11], ['leo', 'Leo T', 12, 12], ['dan', 'Dan K', 9, 9], ['maya', 'Maya R', 12, 12], ['sam', 'Sam P', 6, 6], ['nina', 'Nina L', 12, 10], ['omar', 'Omar B', 12, 12], ['tess', 'Tess W', 3, 3]];
const TAKEN = [['Discrimination Survey · 09/23', 'Survey'], ['Discrimination Survey · 08/23', 'Survey'], ['Discrimination Survey · 07/23', 'Survey'], ['Discrimination Survey · 06/23', 'Survey'], ['Respect In The Workplace', 'Media'], ['Harassment Prevention', 'Media']];
const ANSWERS = QUESTIONS.map(([key, q], i) => ({key, q: `${i + 1}. ${q}`, response: 'No', type: 'Yes / No', at: `09/23/2026, 09:0${4 + i} AM`}));
// (for the mobile film's smaller report, components/remotion/RiskRecordsCard.jsx: the very people, surveys, trainings and questions of this page, so a name changed here is
// changed there. An export only)
export const RISK_PARTS = {ROSTER, TAKEN, QUESTIONS};
// the Triggered column (`state.triggered`): when each person's latest mission was triggered, and each of the opened person's missions (the surveys go out on the 23rd of each
// month at 9, as the survey's own card says; the product's format, from the user's picture: 06/22/2026 12:49 PM)
const LAST = {anna: '09/23/2026 09:00 AM', ben: '09/23/2026 09:00 AM', carla: '09/24/2026 10:42 AM', leo: '09/23/2026 09:00 AM', dan: '09/25/2026 03:01 PM', maya: '09/23/2026 09:00 AM', sam: '09/26/2026 11:14 AM', nina: '09/24/2026 10:45 AM', omar: '09/23/2026 09:00 AM', tess: '09/28/2026 12:50 PM'};
const TAKEN_AT = ['09/23/2026 09:00 AM', '08/23/2026 09:00 AM', '07/23/2026 09:00 AM', '06/23/2026 09:00 AM', '07/02/2026 10:15 AM', '08/04/2026 02:30 PM'];
const TRIG_PICK = {position: 'absolute', left: 1044, top: -37, bottom: 3, width: 162, pointerEvents: 'none'}; // (the column, 1040 to 1210 of the table, from its title, which is over the list, down to the opened person's last row; an outline is drawn 5 px outside it)
const PICK = {position: 'absolute', left: 44, top: 5, bottom: 5, width: 368, pointerEvents: 'none'}; // (the names of a block's rows: from where a mission's row starts, under its person, to the Name column's edge, 420; an outline is drawn 5 px outside it)
const Reveal = ({open, children}) => { const v = open === true ? 1 : !open ? 0 : open; return <div className="iq2-reveal" style={{gridTemplateRows: `${v}fr`, opacity: v, visibility: v > 0 ? 'visible' : 'hidden'}}><div>{children}</div></div>; }; // (`open`: yes or no, or how far, 0 to 1: the cut's)
function Row({depth, index, label, count, posted, closed, position, type, open, target, toggle = true, trig}) { // (`trig`: the row's Triggered date, when the table has that column)
  return <div className={`iq-dr-row ${depth < 2 ? 'is-group' : 'is-mission'} depth-${depth}${depth === 2 && open ? ' is-expanded' : ''}`}>
    <span data-iq-target={target}>{toggle ? <Toggle open={open}/> : <i className="iq-dr-branch"/>}<em>{index}.</em><b>{label}</b><small>{count}</small></span><span/>
    <span className="is-num">{posted}</span><span className="is-num">{closed}</span><span><Pct pct={(closed / posted) * 100}/></span><span>{position && <i className="iq-dr-chip">{position}</i>}</span>{trig !== undefined && <span>{trig}</span>}<span>{type}</span><span>HR</span><span/><span/>
  </div>;
}
function Statements({answered = null, pick = false}) { // (`answered`: the cut's, what was answered where it is not No; `pick`: the cut's box over the Response column, 380 to 520 px of the box)
  return <div className="iq-dr-statements sec-rk-st">
    <div className="iq-dr-st-head">{['Statement', 'Response', 'Question Type', 'Responded At'].map(h => <span key={h}>{h}</span>)}</div>
    <div data-iq-target="answers-block" style={pick ? {position: 'relative'} : undefined}>{ANSWERS.map(a => <div className="iq-dr-st-row" key={a.key}><span className="iq-dr-st-text">{a.q}</span><span className="is-center"><b>{answered?.[a.key] ?? a.response}</b></span><span className="is-center"><i className="iq-dr-chip">{a.type}</i></span><span className="is-center"><em>{a.at}</em></span></div>)}
      {pick && <i aria-hidden="true" data-iq-target="answers-given" style={{...PICK, left: 386, width: 128}}/>}</div>
  </div>;
}
function Report({s, bare = null}) {
  const win = useRef(null), L = s.level, who = Math.max(0, ROSTER.findIndex(r => r[0] === s.person)); // (`who`: the row that opens: the cut's person, else the first)
  const trig = !!s.triggered, at = v => (trig ? v : undefined), HEADS = ['Name', 'Reference', 'Posted', 'Closed', 'Closed %', 'Position', ...(trig ? ['Triggered'] : []), 'Type', 'Folder', 'Process', 'Course'];
  const lv = n => (s.open ? s.open[n - 1] ?? 0 : L >= n); // how far level `n` is open: the cut's number (0 to 1), else yes or no from `level`
  useCenter(win, {focus: s.focus, pan: s.pan, scroller: '.sec-rk-scroll', scrollTo: s.scrollTo});
  return <div ref={win} className={`iq2-report${bare ? ' rc-lo-board' : ''}`} data-sec-part="Report" data-cut-part={bare ? 'Board' : undefined} style={bare ? {left: 0, top: 0, width: bare.w, height: bare.h} : {left: 24, top: 62, width: 1110, height: 776}}>
    <div className={`iq2-report-page${bare ? ' rc-lo-page' : ''}`} style={{transform: `translateX(${-s.pan}px)`, height: bare ? bare.h : 760}}><div className="iq-ol-page">
      <div className="iq-ur iq-dr" aria-label="Taskmaverick web: HR Survey Records">
        <header className="iq-ur-topbar"><img src="/logo.svg" alt="taskmaverick"/><nav>{NAV.map(n => <span key={n} className={n === 'Reports' ? 'is-active' : undefined}>{n}</span>)}</nav><div><Icon name="bell"/><Icon name="gear"/><span className="iq-ur-avatar">JM</span></div></header>
        <div className="iq-ur-page"><Sidebar/>
          <main className="iq-ur-main">
            <div className="iq-ur-head"><b>HR Survey Records</b><span className="iq-ur-link">Show Details</span><span className="iq-ur-range iq-dr-hours"><Icon name="clock"/>12 AM - 12 AM</span><span className="iq-ur-range iq-dr-range">01/01/2026 – 09/30/2026<Icon name="chev"/></span><span className="iq-ur-btn iq-dr-btn-muted">Update Default View</span><span className="iq-ur-btn is-primary">Save To My View</span></div>
            <div className="iq-ur-tools"><span><Icon name="view" className="iq-ur-ic is-blue"/>My View:Default</span><span><Icon name="group"/>Group by: Person</span><span><Icon name="expand"/>Expand/Collapse</span><span className="iq-ur-gallery"><i className="iq-ur-checkbox"/>Daily Distribution</span><span className="iq-ur-icons"><Icon name="gear"/><Icon name="cloud"/><Icon name="mail"/><Icon name="sync"/></span></div>
            <div className="iq-ur-summary"><span>Total Closed: 109 of 114 / 95.6%</span><span className="iq-ur-pill is-active"><i><Icon name="team"/></i>Team <b>31 of 33</b></span><span className="iq-ur-pill"><i><Icon name="person"/></i>Personal <b>78 of 81</b></span></div>
            <div className={`iq-dr-table sec-table${trig ? ' sec-rk-trig' : ''}`}>
              <div className="iq-dr-row is-head">{HEADS.map(h => <span key={h}>{h}<Icon name="dots"/></span>)}</div>
              <div className="sec-rk-scroll sec-scroll"><div className="iq-dr-body">
                {(people => (trig ? <><div className="sec-block">{people.slice(0, who + 1)}<i aria-hidden="true" data-iq-target="triggered-col" style={TRIG_PICK}/></div>{people.slice(who + 1)}</> : people))(ROSTER.map(([id, name, posted, closed], i) => <div key={id} className="sec-block" data-iq-target={`person-block-${id}`}>
                  <Row depth={0} index={i + 1} label={name} count={TAKEN.length} posted={posted} closed={closed} position="FD Staff" open={i === who && !!lv(1)} target={`person-${id}`} trig={at(LAST[id])}/>
                  {i === who && <Reveal open={lv(1)}><div className="sec-block" data-iq-target="surveys-block">{TAKEN.slice(0, 4).map(([label, type], k) => <div key={label} className="sec-block">
                    <Row depth={2} index={k + 1} label={label} count={1} posted={1} closed={1} type={type} open={k === 0 && !!lv(2)} toggle={k === 0} target={`survey-${k}`} trig={at(TAKEN_AT[k])}/>
                    {k === 0 && <Reveal open={lv(2)}><Statements answered={s.answered} pick={!!bare}/>{s.after ?? null}{/* (`state.after`: a film's own block under the survey's answers, none by default: Risk Prevention's resolution record, components/remotion/RiskWebCut.jsx; 2026-12-05) */}</Reveal>}
                  </div>)}{bare && <i aria-hidden="true" data-iq-target="surveys-names" style={PICK}/>}</div>
                  <div className="sec-block" data-iq-target="trainings-block">{TAKEN.slice(4).map(([label, type], k) => <Row key={label} depth={2} index={k + 5} label={label} count={1} posted={1} closed={1} type={type} toggle={false} target={`training-${k}`} trig={at(TAKEN_AT[k + 4])}/>)}{bare && <i aria-hidden="true" data-iq-target="trainings-names" style={PICK}/>}</div></Reveal>}
                </div>))}
              </div></div>
            </div>
          </main>
        </div>
      </div>
    </div></div>
  </div>;
}

export default function RiskStage({state, bare = null}) { // (`bare`: the Remotion cut's, the report edge to edge: above)
  const s = {...RISK_BASE, ...state};
  if (s.view === 'training') return <Training s={s}/>;
  if (s.view === 'report') return <Report s={s} bare={bare}/>;
  return <People s={s}/>;
}
