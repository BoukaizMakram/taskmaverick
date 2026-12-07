'use client';
// Automated Certification's art for the section videos (lib/sections/automated-certification.mjs). ONLY the product's own screens (the user, 2026-10-20: "use real mission's UI"; nothing
// invented): the mission cards (MissionChip, as FlowPart draws them), the phone's Personal Board (PhoneShell), the Mission Details of a phone (MissionPanel's look), Certifications
// (tm/31, tm/33: Certificate › Courses › missions, Validity, Notification Period) and People › People Certifications (tm/39). The certificate itself is a DOCUMENT, not the product:
// it is drawn as a paper certificate, on its own, outside any Taskmaverick screen (the business that issues it, not the product, at its top). What joins them (the purple arrows, the
// dates written on them, the check and the X) is the diagram's own, as the other sections' FlowPart draws its connectors and labels.
// The diagram is ONE layer whose pieces are all always drawn (what a scene does not show is faded out where it will come): the video moves it from one scene to the next.
import {Fragment, useLayoutEffect, useRef} from 'react';
import PhoneShell, {IconBack} from '../PhoneShell';
import MissionChip from '../MissionChip';
import {AVATAR} from './parts';
import {NAV} from '../DataReport';
import './automated-certification.css';

export const CERTIFICATION_BASE = {view: 'cert', scene: 'cert', date: 0, phone: 'empty', certBadge: null, courseBadge: null, missed: false, doc: 'ask', scrollTo: 'top', expand: 1, level: 0, openB: true, renewTitle: 'Renew Certificate', renewKind: 'Task'};

// ---- the certificate: a paper document (also drawn by Learning Efficiency: LearningStage.jsx). The paper, its border and its seal are a photograph (automated-certification.css) ----
const Tick = () => <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5.5 12.5 4.3 4.3L18.5 8" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/></svg>;
const Cross = () => <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m7 7 10 10M17 7 7 17" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round"/></svg>;
// the check (kept) and the X (expired) of the diagram: both always there, one shown
// (`pop` {o, s}: how much the one shown is seen and how big it is, by the clock, and `part`: it names itself for the board All storyboards: the Remotion cut, components/remotion/CertificationCut.jsx)
export function Badges({mark, prefix, pop = null, part = false}) {
  const o = pop ? pop.o : 1, k = pop ? pop.s : 1;
  return <>
    <span className="sec-ac-badge is-ok" data-t={`${prefix}-ok`} data-cut-part={part && mark === 'ok' ? 'Check' : undefined} style={{opacity: mark === 'ok' ? o : 0, transform: `scale(${mark === 'ok' ? k : 0.4})`}}><Tick/></span>
    <span className="sec-ac-badge is-x" data-t={`${prefix}-x`} data-cut-part={part && mark === 'x' ? 'Cross' : undefined} style={{opacity: mark === 'x' ? o : 0, transform: `scale(${mark === 'x' ? k : 0.4})`}}><Cross/></span>
  </>;
}
// (`named`: its parts say their names themselves, what the cursor and the outlines look for: the diagram of the slides names them in an effect of its own; `pop`: its badge by the clock.
// Both are the Remotion cut's, components/remotion/CertificationCut.jsx)
// The certificate is the product's own card (the user, 2026-11-18, with its picture: "fix certificates ... for both video and slides"): the logo and CERTIFICATE, its state (Active,
// green; Expired, red), its title, who it is issued to, a strip with Term / Issued / Expires / Days Left, and the issuer's pictures down its right side (the picture's own panel,
// public/storyboard-art/certificate-side.png). 560 x 316 (`.sec-ac-card`; the paper of before, `.sec-ac-cert` 560 x 396, is kept in the CSS for the boards captured with it).
export function Certificate({name = 'Anna F', title = 'Food Safety Certification', term = '365 Days', issued = '09-23-26', expires = '09-23-27', daysLeft = 365, badge = null, expired = false, prefix = 'cert', named = false, pop = null}) {
  const t = key => (named ? key : undefined);
  // (expired: no red X on it (the user, 2026-11-18: "remove this X", "maybe put a red line on it while graying out"): the card grays out and a red line is drawn across it,
  // `gone` 0 to 1, by the clock where the X used to pop: the Remotion cut's `pop`; the check stays)
  const gone = badge === 'x' ? (pop ? pop.o : 1) : expired ? 1 : 0;
  return <div className={`sec-ac-card${expired ? ' is-expired' : ''}`} data-t={prefix} data-iq-target={t(prefix)} style={{'--gone': gone}}>
    <div className="sec-ac-card-face">
      <div className="sec-ac-card-main">
        <header><img src="/mission-logo.png" alt=""/><b>CERTIFICATE</b><span className="sec-ac-card-state" data-t={`${prefix}-state`}><i/>{expired ? 'Expired' : 'Active'}</span></header>
        <h2>{title}</h2>
        <p className="sec-ac-card-to"><span>Issued to</span><b>{name}</b></p>
        <footer>
          <div><small>Term</small><b>{term}</b></div>
          <div data-t={`${prefix}-issued`} data-iq-target={t(`${prefix}-issued`)}><small>Issued</small><b>{issued}</b></div>
          <div className="is-expires" data-t={`${prefix}-expires`} data-iq-target={t(`${prefix}-expires`)}><small>{expired ? 'Expired' : 'Expires'}</small><b>{expires}</b></div>
          <div className="is-left"><small>Days Left</small><b>{expired ? 0 : daysLeft}</b></div>
        </footer>
      </div>
      <div className="sec-ac-card-side"/>
    </div>
    <i className="sec-ac-card-strike" data-t={`${prefix}-x`}/>
    <Badges mark={badge === 'x' ? null : badge} prefix={prefix} pop={pop} part={named}/>
  </div>;
}

// ---- the pieces of the diagram ----
// a mission card on its own (the cards of FlowPart: the board's chip, the same wrapper)
function Card({m}) {
  return <div className="mi-interactive mi-interactive--tablet mi-reference iq2-iso sec-ac-chip"><div className="mi-tablet-board iq2-iso-board"><div className="iq2-iso-stack" style={{width: 334}}>
    <MissionChip kind={m.kind} points={m.points ?? null} title={m.title} who={m.who} avatar={m.avatar} date={m.date ?? '09-23-26'} time={m.time ?? '08:00 AM'} showExec={m.exec != null} execTime={m.exec} pillTime={m.pill ?? '00:00:00'} pillClass={`chip--${m.tone ?? 'green'}`}/>
  </div></div></div>;
}
const Arrow = ({dir}) => <svg className="sec-ac-head" viewBox="0 0 12 12" style={{transform: `rotate(${{right: 0, down: 90, left: 180, up: 270}[dir] ?? 0}deg)`}} aria-hidden="true"><path d="M1.5 1.5 10 6l-8.5 4.5" fill="none" stroke="#7b3cf0" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/></svg>;

// ---- what the diagram holds, and where each piece is in each scene ----
const CERT = {w: 560, h: 316}, CHIP = {w: 334, h: 130}, PHONE = {w: 300, h: 627};
export const COURSE_A = {title: 'Course A: Food Handling', missions: {
  a1: {kind: 'Media', points: 10, title: 'Handwashing Basics'},
  a2: {kind: 'Media', points: 10, title: 'Safe Food Temperatures'},
  a3: {kind: 'Test', points: 20, title: 'Cross-Contamination'},
}};
const ITEMS = ['cert', 'renew', 'renew-when', 'course', 'a1', 'a2', 'a3', 'when', 'phone'];
const LINES = ['renew', 'to-course', 'assign'];
const HEADS = {renew: 'right', 'to-course': 'down', assign: 'right'};
const SCENES = ['cert', 'renew', 'assignC', 'assignL'];
function sceneLayout(scene) {
  const P = {}, L = {};
  const put = (id, x, y, s = 1) => { P[id] = {x, y, s}; };
  if (scene === 'cert') put('cert', 0, 0, 1);
  if (scene === 'renew') { // the certificate, an arrow with the date it is raised on, the renewal mission
    const k = 0.64, w = CERT.w * k, mid = CERT.h * k / 2, chipX = w + 250, ck = 1.1, a = w + 16, b = chipX - 12;
    put('cert', 0, 0, k); put('renew', chipX, mid - CHIP.h * ck / 2, ck); put('renew-when', (a + b) / 2 - 110, mid - 64);
    L.renew = [a, mid, b, mid];
  }
  if (scene === 'assignC' || scene === 'assignL') { // the certificate over Course A and its missions, the date on the arrow, the phone
    const mk = 0.66, cw = CHIP.w * mk, ch = CHIP.h * mk, lx = cw / 2, ck = 0.42, top = CERT.h * ck, label = top + 46, y0 = label + 40;
    put('cert', lx - CERT.w * ck / 2, 0, ck); put('course', lx - 140, label);
    L['to-course'] = [lx, top + 8, lx, label - 8];
    ['a1', 'a2', 'a3'].forEach((id, i) => put(id, 0, y0 + i * 96, mk));
    const my = scene === 'assignL' ? y0 + 96 + ch / 2 : y0 + (192 + ch) / 2, a = cw + 14, px = cw + 270;
    L.assign = [a, my, px - 14, my];
    put('when', (a + px - 14) / 2 - 115, my - 72); put('phone', px, my - PHONE.h / 2);
  }
  return {P, L};
}
const LAYOUTS = Object.fromEntries(SCENES.map(s => [s, sceneLayout(s)]));
// Each scene's pieces, and the ones it does not show where they come next (or were last): they fade in and out in place, moved with the rest
function layoutOf(s) {
  const own = LAYOUTS[s.scene] ?? LAYOUTS.cert, i = SCENES.indexOf(s.scene), order = [...SCENES.slice(i + 1), ...SCENES.slice(0, i).reverse()];
  const lesson = s.scene === 'assignL';
  const shown = id => { // 1 shown, 0.4 shown faintly (the course's other missions while one lesson is reassigned), 0 not
    if (!own.P[id]) return 0;
    if (/^assign/.test(s.scene) && id === 'when') return s.date ? 1 : 0;
    if (lesson && (id === 'a1' || id === 'a3')) return 0.4;
    return 1;
  };
  const P = {}, L = {};
  for (const id of ITEMS) { const from = own.P[id] ? own : LAYOUTS[order.find(k => LAYOUTS[k].P[id])] ?? own; P[id] = {...(from.P[id] ?? {x: 0, y: 0, s: 1}), o: shown(id)}; }
  for (const id of LINES) { const from = own.L[id] ? own : LAYOUTS[order.find(k => LAYOUTS[k].L[id])] ?? own; L[id] = {seg: from.L[id] ?? [0, 0, 0, 0], o: !own.L[id] ? 0 : id === 'assign' ? (s.date ? 1 : 0) : 1}; }
  return {P, L, lesson};
}

// ---- the phone of the person the course (or the lesson) is assigned to: the Personal Board ----
function Phone({s, lesson}) {
  const list = lesson ? ['a2'] : ['a1', 'a2', 'a3'], st = s.phone, n = st === 'empty' ? 0 : list.length;
  const tabs = [{label: `Open - ${st === 'posted' || st === 'late' ? n : 0}`, active: st !== 'done'}, {label: 'Claimed - 0'}, {label: `Closed - ${st === 'done' ? n : 0}`, active: st === 'done'}];
  const EXEC = ['00:02:41', '00:03:05', '00:04:12'];
  return <div className="ph-fit adx-phone sec-ac-phone"><PhoneShell title="Personal Board" tabs={tabs}>
    {[0, 1, 2].map(j => {
      const id = list[j], m = id ? COURSE_A.missions[id] : null, on = !!m && st !== 'empty';
      const card = !m ? {title: ''} : st === 'done' ? {exec: EXEC[j], pill: ['00:05:12', '00:06:40', '00:07:02'][j], tone: 'gray', avatar: AVATAR.anna, who: 'Anna F'} : st === 'late' ? {pill: '04:12:09', tone: 'red', days: 30} : {pill: '00:00:00', tone: 'green'};
      return <div className="es-phone-mission sec-ac-phone-card" key={j} data-t={`phone-${j}`} style={{opacity: on ? 1 : 0, transform: `translateY(${on ? 0 : 14}px) scale(${on ? 1 : 0.92})`, height: on ? 'auto' : 0, overflow: 'hidden'}}>
        <MissionChip kind={m?.kind ?? 'Media'} points={m?.points ?? 10} title={m?.title ?? ''} who={card.who} avatar={card.avatar} date={lesson ? '12-08-26' : '08-24-27'} time="08:00 AM" showExec={card.exec != null} execTime={card.exec} pillTime={card.pill ?? '00:00:00'} pillClass={`chip--${card.tone ?? 'green'}`} days={card.days ?? 0}/>
      </div>;
    })}
  </PhoneShell></div>;
}

function Diagram({s}) {
  const root = useRef(null);
  const {P, L, lesson} = layoutOf(s);
  // the shown pieces are one group, centered on the plate (x 521, y 450), again in every scene
  useLayoutEffect(() => {
    const el = root.current, inner = el?.querySelector('.sec-ac-inner');
    if (!inner) return;
    inner.style.transform = 'none';
    const K = el.getBoundingClientRect().width / (el.offsetWidth || 1) || 1, o = el.getBoundingClientRect();
    let l = Infinity, t = Infinity, r = -Infinity, b = -Infinity;
    for (const n of inner.querySelectorAll('[data-on="1"]')) { const q = (n.dataset.chip ? n.querySelector('.chip') ?? n : n).getBoundingClientRect(); // (a card is as wide as its chip: its wrapper is the 1080 px board it is drawn on)
      if (q.width < 2 && q.height < 2) continue; l = Math.min(l, q.left); t = Math.min(t, q.top); r = Math.max(r, q.right); b = Math.max(b, q.bottom); }
    if (!isFinite(l)) return;
    const dx = 521 - ((l + r) / 2 - o.left) / K, dy = 450 - ((t + b) / 2 - o.top) / K;
    inner.style.transform = `translate(${Math.round(dx * 10) / 10}px, ${Math.round(dy * 10) / 10}px)`;
  });
  useLayoutEffect(() => { // (what the cursor goes to or an outline goes round has its name only while it is shown: a piece faded out where it will come is not pointed at)
    const el = root.current;
    if (!el) return;
    el.querySelectorAll('[data-chip]').forEach(n => { const chip = n.querySelector('.chip'); if (chip) chip.dataset.t = n.dataset.chip; });
    el.querySelectorAll('[data-t]').forEach(n => { if (n.closest('[data-on]')?.dataset.on === '0') n.removeAttribute('data-iq-target'); else n.setAttribute('data-iq-target', n.dataset.t); });
  });
  const at = id => { const p = P[id]; return {'data-on': p.o ? '1' : '0', style: {left: p.x, top: p.y, transform: `scale(${p.s * (p.o ? 1 : 0.94)})`, opacity: p.o, visibility: p.o ? 'visible' : 'hidden'}}; };
  const renew = {kind: s.renewKind, points: 10, title: s.renewTitle, who: 'Anna F', avatar: AVATAR.anna, pill: '00:00:00', tone: 'green', date: '08-24-27'};
  return <div ref={root} className="iq2-iso-layer sec-ac-diagram" data-sec-part="Layer">
    <div className="sec-ac-inner">
      {LINES.map(id => { const {seg: [x1, y1, x2, y2], o} = L[id]; return <div key={id} className="sec-ac-line" data-line={id}>
        <i style={{left: Math.min(x1, x2) - 1.5, top: Math.min(y1, y2) - 1.5, width: Math.abs(x2 - x1) + 3, height: Math.abs(y2 - y1) + 3, opacity: o}}/>
        <span className="sec-ac-headbox" style={{left: x2, top: y2, opacity: o}}><Arrow dir={HEADS[id]}/></span>
      </div>; })}
      <div className="sec-ac-item" {...at('cert')}><Certificate badge={s.certBadge} expired={s.certBadge === 'x'}/></div>
      <div className="sec-ac-item" data-chip="renew" {...at('renew')}><Card m={renew}/></div>
      <div className="sec-ac-item sec-ac-label" data-t="renew-when" {...at('renew-when')}><b>08-24-2027</b><small>30 days before it expires</small></div>
      <div className="sec-ac-item sec-ac-label sec-ac-course-label" data-t="course" {...at('course')}><b>{COURSE_A.title}</b><Badges mark={s.courseBadge} prefix="course"/></div>
      {Object.entries(COURSE_A.missions).map(([id, m]) => <div key={id} className="sec-ac-item" data-chip={id} {...at(id)}><Card m={m}/></div>)}
      <div className="sec-ac-item sec-ac-label" data-t="when" {...at('when')}>
        <b>{lesson ? '12-08-2026' : '08-24-2027'}</b>
        <small className={s.missed ? 'is-missed' : undefined} data-t="due">{s.missed ? 'Missed: due' : 'Due'} {lesson ? '12-22-2026' : '09-23-2027'}</small>
      </div>
      <div className="sec-ac-item" data-t="phone" {...at('phone')}><Phone s={s} lesson={lesson}/></div>
    </div>
  </div>;
}

// ---- Certifications (the web app, tm/31-certifications.png, tm/33-cert-level3.png): a certificate opened to its courses, a course to its missions, each with its Validity ----
// (exported, with COURSES, WIDE_ROWS, PEOPLE, PRIORITY and `day` below: the MOBILE film's smaller dashboards draw THE SAME ROWS, components/remotion/CertificationCompact.jsx, so
// a name changed here is changed there; nothing drawn here changes: the user, 2026-11-23, "changing a name in horizontal version should change the vertical")
export const ROW_ICON = {
  // (the product's certificate icon, the user's picture of 2026-11-18: a card with two lines and a ribbon at its bottom right)
  Certificate: <svg viewBox="0 0 24 24" fill="none" stroke="#2389d7" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12.4 17.5H5.2A2.2 2.2 0 0 1 3 15.3V7.2A2.2 2.2 0 0 1 5.2 5h13.6A2.2 2.2 0 0 1 21 7.2v2.6"/><path d="M6.6 9.2h6M6.6 12.6h3.6"/><circle cx="17" cy="13.6" r="3.1"/><path d="M15.1 16.2v4.6l1.9-1.3 1.9 1.3v-4.6"/></svg>,
  Course: <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 6.5h14v9.5H3z M5 4h10v2.5" fill="none" stroke="#7b3cf0" strokeWidth="1.4" strokeLinejoin="round"/></svg>,
  Media: <svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="7" fill="none" stroke="#d6409f" strokeWidth="1.4"/><path d="M8.5 7.3v5.4l4.3-2.7z" fill="#d6409f"/></svg>,
  Test: <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 3h7.5L15 5.5V17H5z" fill="none" stroke="#e8902c" strokeWidth="1.4" strokeLinejoin="round"/><path d="M7.5 9h5M7.5 12h5" stroke="#e8902c" strokeWidth="1.4" strokeLinecap="round"/></svg>,
  Checklist: <svg viewBox="0 0 20 20" aria-hidden="true"><rect x="3.5" y="3.5" width="13" height="13" rx="3" fill="none" stroke="#3b82c4" strokeWidth="1.4"/><path d="M6.5 8h7M6.5 11.5h7" stroke="#3b82c4" strokeWidth="1.4" strokeLinecap="round"/></svg>,
  // (an uploaded license or credential, an ID card: Certification Tracking's film, a website video, 2026-11-30; added, no other row has this kind)
  License: <svg viewBox="0 0 20 20" aria-hidden="true"><rect x="2.5" y="4.5" width="15" height="11" rx="2" fill="none" stroke="#14866d" strokeWidth="1.4"/><circle cx="7" cy="9.3" r="1.7" fill="none" stroke="#14866d" strokeWidth="1.3"/><path d="M4.6 13.2c.5-1.3 1.3-1.9 2.4-1.9s1.9.6 2.4 1.9M11.5 8.5h3.6M11.5 11.3h2.6" fill="none" stroke="#14866d" strokeWidth="1.3" strokeLinecap="round"/></svg>,
};
const CERT_ROWS = [ // the certificates of the page (the first one is opened in the scenes)
  ['Food Safety Certification', 2, '365 Days', 12],
  ['Forklift Operation', 1, '730 Days', 4],
  ['First Aid & CPR', 2, '730 Days', 9],
  ['Driver’s License', 0, '-', 6],
  ['Allergen Awareness', 1, '180 Days', 7],
  ['Opening Procedures', 1, '365 Days', 11],
];
export const COURSES = [
  {id: 'a', title: 'Course A: Food Handling', validity: '365 Days', notify: '30 Days', missions: [['a1', 'Handwashing Basics', 'Media', '90 Days', '14 Days'], ['a2', 'Safe Food Temperatures', 'Media', '180 Days', '14 Days'], ['a3', 'Cross-Contamination', 'Test', '365 Days', '30 Days']]},
  {id: 'b', title: 'Course B: Allergen Awareness', validity: '180 Days', notify: '14 Days', missions: [['b1', 'Allergen Labels', 'Media', '180 Days', '14 Days'], ['b2', 'Allergen Cleanup', 'Checklist', '180 Days', '14 Days']]},
];
// (`open`: true / false as the slides give it, or how far it is open, 0 to 1, by the clock: the Remotion cut, as PlanningStage's)
const Reveal = ({open, children}) => { const v = open === true ? 1 : open === false || !open ? 0 : open; return <div className="iq2-reveal" style={{gridTemplateRows: `${v}fr`, opacity: v, visibility: v > 0 ? 'visible' : 'hidden'}}><div>{children}</div></div>; };
const howFar = v => (v === true ? 1 : v === false || !v ? 0 : Math.min(1, Math.max(0, v))); // (a flag of the slides, or a number by the clock: how much)
const RowToggle = ({open}) => <span className={`sec-pl-toggle${open ? '' : ' is-closed'}`} aria-hidden="true"><svg viewBox="0 0 16 16"><path d="m4.2 6.2 3.8 3.8 3.8-3.8" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg></span>;
const Kebab = () => <svg className="sec-pl-kebab" viewBox="0 0 6 20" aria-hidden="true"><circle cx="3" cy="4" r="1.6"/><circle cx="3" cy="10" r="1.6"/><circle cx="3" cy="16" r="1.6"/></svg>;
// (`press`: its toggle says its name, toggle-<id>, for the cursor to press it: the Remotion cut)
function CertRow({kind, depth, index, name, count, open, cells, id, last, branch, press = false, extra = '', toggle = false}) { /* (`toggle`: its chevron whatever it holds: EVERY certificate of the page has one, the user, 2026-12-03, with a picture of the page: "add that blue right shevron to all not just to first one") */
  return <div className={`sec-ac-crow is-${kind.toLowerCase()}${open ? ' is-open' : ''}${extra}`} data-iq-target={id ? `row-${id}` : undefined}>
    <span className="sec-ac-cname" style={{paddingLeft: 40 + depth * 17}}>
      {branch && <i className="sec-ac-celbow" style={{left: 3 + depth * 17}}/>}{branch && !last && <i className="sec-ac-cpipe" style={{left: 3 + depth * 17}}/>}
      {(toggle || count > 0) && <span className="sec-ac-ctoggle" data-iq-target={press && id ? `toggle-${id}` : undefined} style={{left: 12 + depth * 17}}><RowToggle open={open}/></span>}<em>{index}.</em><i className="sec-ac-cicon">{ROW_ICON[kind]}</i><b data-iq-target={id ? `name-${id}` : undefined}>{name}</b>{count > 0 && <small>{count}</small>}<Kebab/>
    </span>
    {cells.map(([text, target, style], i) => <span key={i} className={text === '-' ? 'is-dash' : undefined}><span data-iq-target={target} style={style}>{text}</span></span>)}{/* (a cell's third item: its words' own style, the film's: a state bumped by the clock) */}
  </div>;
}
// `bare` {w, h} (the Remotion cut, components/remotion/CertificationCut.jsx: the user, 2026-11-18): the page edge to edge over the band of the words: its 1110 px drawn across a window `w`
// wide (so bigger: 1600 / 1110), `h` high, with no border, corners or shadow (.rc-lo-board), one piece on the board All storyboards ("Board"). `level` can then be a number by the clock
// (0 to 1: the certificate opening to its courses, 1 to 2: a course to its missions) and `openB` how far Course B is open; the slides give whole numbers and a flag, as before.
const PAGE_W = 1110;
const pageBox = (bare, w = PAGE_W) => { const k = bare ? bare.w / w : 1, h = bare ? bare.h / k : 776; return {k, h, box: bare ? {left: 0, top: 0, width: bare.w, height: bare.h} : {left: 24, top: 62, width: PAGE_W, height: 776}, page: {transform: bare ? `scale(${k})` : 'translateX(0px)', transformOrigin: bare ? '0 0' : undefined, height: h, width: bare ? w : PAGE_W}}; };
// The film's Certifications page is the product's as the user's picture of 2026-11-18 has it ("u didn't fix this", "not grouped"): 1440 px across the picture, a FLAT list (a row per
// person's certificate, the certificate icon, Active / Inactive, a Tag), the first row picked (orange) and its details open at the right: Main Info, Description and the Cover, the
// certificate's own card. Only the picked certificate has courses under it (the story opens it); no other row has a toggle or a count.
const WIDE_W = 1440;
export const WIDE_ROWS = [ // [name, courses, expiration period, active persons, status, tag]
  ['Food Safety Certification - Anna F', 2, '365 Days', 1, 'Active', 'Compliance'],
  ['Food Safety Certification - Ben R', 0, '365 Days', 1, 'Active', 'Compliance'],
  ['Forklift Operation - Anna F', 0, '730 Days', 0, 'Inactive', 'Safety'],
  ['Allergen Awareness - Carla M', 0, '180 Days', 0, 'Inactive', 'Training'],
  ['Food Safety Certification - Dan K', 0, '365 Days', 1, 'Active', 'Compliance'],
  ['Driver’s License - Leo T', 0, '1461 Days', 1, 'Active', 'Controls'],
  ['First Aid & CPR - Maya R', 0, '730 Days', 1, 'Active', 'Safety'],
  ['Food Safety Certification - Omar H', 0, '365 Days', 0, 'Inactive', 'Compliance'],
  ['Allergen Awareness - Priya N', 0, '180 Days', 1, 'Active', 'Training'],
  ['Forklift Operation - Sam W', 0, '730 Days', 1, 'Active', 'Safety'],
  ['Allergen Awareness - Tara L', 0, '180 Days', 0, 'Inactive', null],
  ['First Aid & CPR - Victor G', 0, '730 Days', 1, 'Active', 'Safety'],
  ['Food Safety Certification - Maya R', 0, '365 Days', 1, 'Active', 'Compliance'],
  ['Food Safety Certification - Priya N', 0, '365 Days', 1, 'Active', 'Compliance'],
];
const Chip = ({text}) => <i className="sec-ac-tag">{text}</i>;
const SideIcon = ({d}) => <span className="sec-ac-side-ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d}/></svg></span>;
// (`p`: another certificate's details, the film's own: {title, tag, category, issuer, priority, description, cover (the Certificate's props)}; Certification Tracking's film, a
// website video, 2026-11-30. None: Anna F's, as every other film has it)
const PANEL = {title: 'Food Safety Certification - Anna F', tag: 'Compliance', category: 'Food Safety', issuer: 'Taskmaverick', priority: 'Medium', description: 'Anna F Food Safety Certification - Issued 09/23/26', cover: null};
function CertPanel({p = null}) { // the details of the certificate picked (the product's side panel: its title, Actions, its tabs, Main Info, Description, Cover)
  const P = p ? {...PANEL, ...p} : PANEL;
  return <aside className="sec-ac-side" data-iq-target="cert-panel">
    <header><b>{P.title}</b><span className="sec-ac-side-x"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="m4.5 4.5 7 7M11.5 4.5l-7 7" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg></span></header>
    <div className="sec-ac-side-bar">
      <span className="sec-ac-side-btn"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="m3 13 .6-2.8L10.4 3.4l2.2 2.2-6.8 6.8z" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round"/></svg><i/>Actions<i/><svg viewBox="0 0 16 16" aria-hidden="true"><path d="m4.5 6.5 3.5 3.5 3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg></span>
      <span className="sec-ac-side-open"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M9.5 2.5h4v4M13.5 2.5 8 8M11.5 9.5v3a1 1 0 0 1-1 1h-7a1 1 0 0 1-1-1v-7a1 1 0 0 1 1-1h3" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/></svg><i/>Open</span>
    </div>
    <nav><b>Info</b><span>Settings</span><span>History</span><span>People</span></nav>
    <div className="sec-ac-side-body">
      <section><h4><SideIcon d="M5 4h14v16H5zM9 9h6M9 13h6M9 17h3"/>Main Info</h4>
        <dl><dt>Certificate Title</dt><dd>{P.title}</dd><dt>Type</dt><dd>Certificate</dd><dt>Tag</dt><dd><Chip text={P.tag}/></dd><dt>Category</dt><dd><Chip text={P.category}/></dd><dt>Certificate Issuer</dt><dd>{P.issuer}</dd><dt>Priority</dt><dd>{P.priority}</dd></dl>
      </section>
      <section><h4><SideIcon d="M7 3h7l4 4v14H7zM14 3v4h4M10 12h5M10 16h5"/>Description</h4>
        <p><b>Learning Outcomes</b></p><p><b>Description</b></p><p>{P.description}</p>
      </section>
      <section><h4><SideIcon d="M4 6h16v12H4zM4 15l4.5-4 3.5 3 3-2.5 5 4M9 9.5h.01"/>Cover</h4>
        <div className="sec-ac-side-cover"><div><Certificate prefix="cover" {...(P.cover ?? {})}/></div></div>
      </section>
    </div>
  </aside>;
}
// THE PAGE STAYS WHILE THE STORY GOES ON OVER IT (the user, 2026-11-22, comments on the film: "stay here when talking about courses/expiration date and open phone on top of
// dashboard"; written, NOT looked at): the film no longer leaves this page for a diagram, so the picked certificate and Course A show here what happens to them, by the clock:
// `s.live` {cert: {status: 'Active' | 'Inactive', pop}, course: {status: null | 'Inactive', pop}} (`pop`: the scale of the state's words, bumped once as it changes). The
// product's two states (the user, 2026-11-20: "it's either active or inactive, no expired"); a course has none until it expires; an inactive certificate has no active person.
// In the film (`bare`) the states and the Notification Period cells also say their names (status-cert, status-course-a, notify-course-a, notify-a2 ...) for the outlines.
const bumped = v => ({display: 'inline-flex', alignItems: 'center', transform: `scale(${(v ?? 1).toFixed(4)})`});
// ANOTHER FILM'S CERTIFICATE (Certification Tracking's film, a website video, 2026-11-30; written, NOT looked at): every one optional, none given and the page is as it was for
// every other film. `s.rows`: the page's rows (as `WIDE_ROWS`; the film's `bare` page only); `s.courses`: what the picked certificate holds (as `COURSES`; an item may say its
// `kind` (the row's icon, 'Course' when none), its `type` (the Type cell's words, 'Course' when none) and `reveal` (0 to 1: how far its row has come into the certificate, by the
// clock; none: it is there)); `s.panel`: the details panel's words (`CertPanel`); `s.cols`: the columns a film outlines whole, from their title down (status, validity, notify):
// `col-<key>` (nothing is drawn: an outline is measured on them)
const WIDE_COLS = {name: [0, 300], type: [300, 100], status: [400, 95], expiration: [495, 150], validity: [645, 100], notify: [745, 160], persons: [905, 130], tag: [1035, 105]}; // (the wide rows' grid: automated-certification.css .sec-ac-crow.is-wide)
function CertsPage({s, bare = null}) {
  const wide = !!bare, rows = wide ? s.rows ?? WIDE_ROWS : CERT_ROWS, courses = s.courses ?? COURSES, more = wide ? [['-']] : [], flat = wide ? ' is-wide' : '', live = bare ? s.live ?? null : null;
  const {h, box, page} = pageBox(bare, wide ? WIDE_W : PAGE_W), level1 = howFar(s.level), level2 = howFar(s.level - 1), openA = level2, openB = level2 * howFar(s.openB);
  const stateOf = (c, status) => (c === 0 && live?.cert ? live.cert.status : status), gone = id => (id === 'a' && live?.course?.status ? live.course.status : null);
  return <div className={`iq2-report${bare ? ' rc-lo-board' : ''}`} data-sec-part="Report" data-cut-part={bare ? 'Board' : undefined} style={box}>
    <div className={`iq2-report-page${bare ? ' rc-lo-page' : ''}`} style={page}><div className="iq-ol-page">
      <div className={`ow-workspace iq-ow sec-pl sec-ac-web${wide ? ' is-wide' : ''}`} style={bare ? {height: h} : undefined} aria-label="Taskmaverick web: Certifications">
        <WebChrome active="Certifications" tools={<><span className="ow-tool sec-ac-new"><WebIcon d={ICON.plus}/>New Certificate</span><span className="ow-tool"><WebIcon d={ICON.tree}/>Expand/Collapse</span><span className="ow-tool"><WebIcon d={ICON.eye}/>Hide/Show Column</span><span className="ow-tool"><WebIcon d={ICON.cloud}/>Export</span></>}/>
        <div className="sec-ac-table">
          <div className={`sec-ac-crow is-head${flat}`}>{['Name', 'Type', 'Status', 'Expiration Period', 'Validity', 'Notification Period', 'Active Persons', ...(wide ? ['Tag'] : [])].map(h => <span key={h}><b>{h}</b><i>⋮</i></span>)}</div>
          <div className="sec-ac-cbody">
            {rows.map(([name, count, period, persons, status = 'Active', tag = null], c) => <div key={name} className="sec-block" data-iq-target={c === 0 ? 'cert-block' : undefined}>
              <CertRow press={!!bare} toggle kind="Certificate" depth={0} index={c + 1} name={name} count={count} open={c === 0 && level1 > 0} id={c === 0 ? 'cert' : undefined} extra={`${flat}${wide && c === 0 ? ' is-picked' : ''}`}
                cells={[['Certificate'], [<><i className={`sec-ac-dot is-${stateOf(c, status).toLowerCase()}`}/>{stateOf(c, status)}</>, c === 0 && bare ? 'status-cert' : undefined, c === 0 && live?.cert ? bumped(live.cert.pop) : undefined],
                  [period, c === 0 ? 'period-cert' : undefined, c === 0 && live?.cert?.periodPop != null ? bumped(live.cert.periodPop) : undefined], ['-'], ['-'], /* (`live.cert.periodPop`: the Expiration Period popping once as it changes, a film's: Certification Tracking's, 2026-12-06) */ [<u key="u">{c === 0 && live?.cert && live.cert.status !== 'Active' ? 0 : persons}</u>], ...(wide ? [[tag ? <Chip key="t" text={tag}/> : '-']] : [])]}/>
              {c === 0 && <Reveal open={level1}><div className="sec-block" data-iq-target="courses-block">
                {courses.map((course, k) => { const block = <div key={course.id} className="sec-block" data-iq-target={`course-${course.id}`}>
                  <CertRow press={!!bare} kind={course.kind ?? 'Course'} depth={1} index={k + 1} name={course.title} count={course.missions.length} open={(course.id === 'a' ? openA : openB) > 0} id={`course-${course.id}`} branch last={k === courses.length - 1} extra={flat}
                    cells={[[course.type ?? 'Course'], gone(course.id) ? [<><i className="sec-ac-dot is-shown is-inactive"/>{gone(course.id)}</>, `status-course-${course.id}`, bumped(live.course.pop)] : ['-', bare ? `status-course-${course.id}` : undefined],
                      ['-'], [course.validity, `val-course-${course.id}`], [course.notify, bare ? `notify-course-${course.id}` : undefined], ['-'], ...more]}/>
                  <Reveal open={course.id === 'a' ? openA : openB}><div className="sec-block" data-iq-target={`missions-${course.id}`}>
                    {course.missions.map(([id, title, type, validity, notify], j) => <CertRow key={id} kind={type} depth={2} index={j + 1} name={title} count={0} id={id} branch last={j === course.missions.length - 1} extra={flat}
                      cells={[[type], ['-'], ['-'], [validity, `val-${id}`], [notify, bare ? `notify-${id}` : undefined], ['-'], ...more]}/>)}
                  </div></Reveal>
                </div>;
                  return course.reveal == null ? block : <Reveal key={course.id} open={course.reveal}>{block}</Reveal>; })}
              </div></Reveal>}
            </div>)}
          </div>
          {wide && s.cols ? s.cols.map(key => <i key={key} className="sec-ac-col" data-iq-target={`col-${key}`} style={{left: WIDE_COLS[key][0], width: WIDE_COLS[key][1], bottom: bare ? 14 : undefined}}/>) : null}
        </div>
        {wide && <CertPanel p={s.panel ?? null}/>}
      </div>
    </div></div>
  </div>;
}

// ---- a third-party certificate uploaded in a mission (the Mission Details of the phone, as the other sections draw it: components/sections/parts.jsx MissionPanel; the document is
// attached as a proof is: its picture, its file name under it) ----
const DocIcon = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" aria-hidden="true"><path d="M6 3h8.5L19 7.5V21H6Z"/><path d="M14 3v5h5M9 13h7M9 16.5h7" strokeLinecap="round"/></svg>;
// the first page of the PDF: a driver's license (a made-up one). (`head`, `small`, `photo`, `rows`: another document's, the film's: the last row is its expiration)
function License({head = 'DRIVER LICENSE', small = 'CLASS C', photo = AVATAR.leo, rows = [['Name', 'Leo T'], ['License No.', 'D 4471 2093'], ['Expires', '06-30-2029']]}) {
  return <div className="sec-ac-license">
    <header><b>{head}</b><small>{small}</small></header>
    <div className="sec-ac-license-body">
      <span className="sec-ac-license-photo"><img src={photo} alt=""/></span>
      <dl>{rows.map(([key, value], i) => <Fragment key={key}><dt>{key}</dt><dd data-iq-target={i === rows.length - 1 ? 'license-expires' : undefined}>{value}</dd></Fragment>)}</dl>
    </div>
  </div>;
}
// The mission's own words (the slides': Leo T's driver's license). The film gives its own (`s.mission`: any of these; `doc`: the document's first page, `License`'s props):
// there the mission is the ONE the certificate raises, Anna F's Renew Certificate, opened in her phone (the user, 2026-11-22: "open mission down the pop into a phone").
const UPLOAD_MISSION = {kind: 'Checklist', points: 10, title: 'Upload Driver’s License', location: 'Delivery Team / Certifications', who: 'Leo T', date: '09-23-26 09:12 AM',
  brief: 'Upload your current driver’s license. Its expiration date is tracked like any certificate.', attach: '1. Attach your driver’s license', file: 'Driver’s License.pdf',
  field: '2. License expiration date', expires: '06-30-2029', doc: null};
// (`s.place` {left, top, scale, height}: the panel INSIDE THE PRODUCT'S PHONE, as wide as its screen (lib/remotion/sectionCore.mjs `IN_PHONE`; in a `.rc-sp-inphone` box, a
// PhoneShell's `overlay`: components/remotion/CertificationCut.jsx), as the Training films' panels take it (trainingParts.jsx `Panel`); none: the plate's place, 1.5 times its px)
function UploadPhone({s}) {
  const panel = useRef(null), inside = s.place ?? null, K = inside ? inside.scale : 1.5, m = s.mission ? {...UPLOAD_MISSION, ...s.mission} : UPLOAD_MISSION;
  useLayoutEffect(() => { // (MissionPanel's own: the content scrolled under the pinned chip, the card popped then expanded)
    const box = panel.current, content = box.querySelector('.iq2-m-content'), win = box.querySelector('.iq2-m-window'), chip = box.querySelector('.iq2-m-summary');
    const at = key => { if (key === 'top') return 0; const el = content.querySelector(`[data-iq-target="${key}"]`); return el ? el.getBoundingClientRect().top - content.getBoundingClientRect().top : 0; };
    const k = content.getBoundingClientRect().height / content.offsetHeight || 1, max = Math.max(0, content.offsetHeight - win.clientHeight);
    const place = key => Math.min(max, Math.max(0, at(key) / k - chip.offsetHeight - 8));
    // (`scroll` {from, to, p}: on its way from one place to the other, by the clock: the Remotion cut, components/remotion/CertificationCut.jsx; the slides name one place, `scrollTo`)
    const y = s.scroll ? place(s.scroll.from) + (place(s.scroll.to) - place(s.scroll.from)) * s.scroll.p : place(s.scrollTo);
    content.style.transform = `translateY(${-y}px)`; chip.style.transform = `translateY(${y}px)`;
    chip.style.boxShadow = y > 2 ? '0 10px 14px -10px rgb(21 39 54 / 30%)' : 'none';
    const H = box.offsetHeight, top = chip.offsetTop + win.offsetTop, bottom = top + chip.offsetHeight, e = s.expand, shift = (H / 2 - (top + bottom) / 2) * (1 - e);
    box.style.transform = `translateY(${shift * K}px) scale(${K})`;
    box.firstElementChild.style.clipPath = `inset(${top * (1 - e)}px 0px ${(H - bottom) * (1 - e)}px 0px round ${14 + 4 * e}px)`; // (always an inset, never `none`: the video moves from the card to the opened mission, it cannot move to `none`)
  });
  const done = s.doc === 'done';
  return <div ref={panel} className="iq2-mission" data-sec-part="Mission" style={{left: inside ? inside.left : 341, top: inside ? inside.top : 163, width: 360, height: inside ? inside.height : 573, transform: `scale(${K})`}}>
    <div className="iq2-m">
      <header className="iq2-m-head"><span className="iq2-m-back"><IconBack/></span><b>Mission Details</b></header>
      <div className="iq2-m-window" data-sec-window><div className="iq2-m-content">
        <section className="iq2-m-summary" data-iq-target="mission-chip">
          <div className="iq2-m-kind"><img src="/mission-logo.png" alt=""/><span>{m.kind}</span><b>{m.points}</b><em className="sec-timer sec-timer--green" data-iq-target="mission-timer">{s.timer ?? '00:01:24'}</em></div>
          <h3>{m.title}</h3><small>{m.location}</small>
          <div className="iq2-m-meta"><span>{m.who}</span><time>{m.date}</time></div>
        </section>
        <section className="iq2-m-brief"><p data-iq-target="instructions">{m.brief}</p></section>
        <section className="iq2-m-cp" data-iq-target="cp-license"><b>{m.attach}</b>
          {/* (`cut`: the Remotion cut's way: once the document is attached the request is no longer there at all, as MissionPanel's is, so the cursor that pressed it has nothing left to
              stand on and goes; the slides keep both, one hidden, for the video to move from one to the other) */}
          {!(s.cut && done) && <div className="iq-proof-request sec-ac-request" style={{display: done ? 'none' : undefined}}><small>Add at least one document</small><div><span className="iq-proof-add" data-iq-target="add-document"><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true"><circle cx="10" cy="10" r="7.5"/><path d="M10 6.5v7M6.5 10h7"/></svg>Add document</span><span>0/1</span></div></div>}
          <div className="iq2-m-proof" data-iq-target="pdf-license" style={{display: done ? undefined : 'none'}}>
            <div className="iq2-m-frame iq2-m-shot sec-ac-docshot"><License {...(m.doc ?? {})}/></div>
            <div className="iq2-m-file"><DocIcon/><span>{m.file}</span></div>
          </div>
        </section>
        <section className="iq2-m-cp" data-iq-target="cp-expires"><b>{m.field}</b><div className={`sec-field${done ? ' has-value' : ''}`} data-iq-target="field-expires">{done ? m.expires : 'MM-DD-YYYY'}</div></section>
      </div></div>
    </div>
  </div>;
}

// ---- People › People Certifications: the live dashboard of who holds what (the product's own look: tm/39-people-certs.png) ----
export const day = text => { const [m, d, y] = text.split('/').map(Number); return Date.UTC(y, m - 1, d); };
export const PEOPLE = [
  ['Anna F', [['Food Safety Certification', 'Active', '09/23/2026', '09/23/2027', 'Carla M'], ['Allergen Awareness', 'Active', '03/10/2026', '03/10/2027', 'Carla M'], ['Forklift Operation', 'Expired', '08/12/2025', '08/12/2026', 'Dan K']]],
  ['Ben R', [['Food Safety Certification', 'Active', '11/02/2025', '11/02/2026', 'Carla M'], ['First Aid & CPR', 'Failed']]],
  ['Carla M', [['Food Safety Certification', 'Active', '01/15/2026', '01/15/2027', 'Dan K'], ['Allergen Awareness', 'Expired', '07/01/2025', '07/01/2026', 'Dan K']]],
  ['Dan K', [['Food Safety Certification', 'Active', '06/20/2026', '06/20/2027', 'Carla M']]],
  ['Leo T', [['Driver’s License', 'Active', '06/30/2025', '06/30/2029', 'Leo T'], ['Food Safety Certification', 'Expired', '09/01/2025', '09/01/2026', 'Carla M']]],
  ['Maya R', [['Food Safety Certification', 'Active', '12/05/2025', '12/05/2026', 'Carla M'], ['First Aid & CPR', 'Active', '02/14/2026', '02/14/2028', 'Dan K']]],
  ['Omar H', [['Food Safety Certification', 'Expired', '09/18/2025', '09/18/2026', 'Carla M']]],
  ['Priya N', [['Food Safety Certification', 'Active', '04/11/2026', '04/11/2027', 'Dan K'], ['Allergen Awareness', 'Active', '05/02/2026', '11/02/2026', 'Dan K']]],
  ['Sam W', [['Forklift Operation', 'Active', '02/27/2026', '02/27/2028', 'Dan K'], ['Food Safety Certification', 'Failed']]],
  ['Tara L', [['Food Safety Certification', 'Active', '07/08/2026', '07/08/2027', 'Carla M'], ['Allergen Awareness', 'Expired', '03/03/2026', '09/03/2026', 'Carla M']]],
  ['Victor G', [['First Aid & CPR', 'Active', '10/30/2025', '10/30/2027', 'Dan K']]],
];
const WebIcon = ({d}) => <svg className="sec-pl-ic" viewBox="0 0 24 24" aria-hidden="true"><path d={d} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"/></svg>;
const ICON = {
  bell: 'M18 8.5a6 6 0 0 0-12 0v5.2L4.4 16.5h15.2L18 13.7zM9.8 19.2a2.3 2.3 0 0 0 4.4 0',
  list: 'M9 6.5h11M9 12h11M9 17.5h11M4.5 6.5h.01M4.5 12h.01M4.5 17.5h.01',
  tree: 'M2.5 10.2h4.2v4.2H2.5zM15.8 3h4.2v4.2h-4.2zM15.8 10.2h4.2v4.2h-4.2zM15.8 17.4h4.2v4.2h-4.2zM6.7 12.3h4.6M11.3 5.1v14.4M11.3 5.1h4.5M11.3 19.5h4.5M11.3 12.3h4.5',
  cloud: 'M7.5 17.5H7a4.5 4.5 0 1 1 .9-8.9A6 6 0 0 1 19.4 10a3.6 3.6 0 0 1-.9 7.1M12 12.5v8.5M9 18l3 3 3-3',
  plus: 'M12 3.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17zM12 8v8M8 12h8',
  eye: 'M2.5 12s3.5-6.5 9.5-6.5 9.5 6.5 9.5 6.5-3.5 6.5-9.5 6.5S2.5 12 2.5 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z',
  gear: 'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z',
};
export function WebChrome({active, tabs = null, tab, tools, right = null}) { // the web app's top bar, its sub-navigation and the toolbar (Precision Planning's look: .sec-pl, sections.css)
  return <>
    <header className="ow-topbar"><span className="ow-logo"><img src="/logo.svg" alt="taskmaverick"/></span>
      <nav>{NAV.map(n => <span key={n} className={n === active ? 'is-active' : undefined}>{n}</span>)}</nav>
      <div className="ow-account"><span className="ow-icon-button"><WebIcon d={ICON.bell}/></span><span className="ow-icon-button"><WebIcon d={ICON.gear}/></span><span className="ow-avatar">JM</span></div>
    </header>
    {tabs && <div className="ow-subnav"><nav>{tabs.map(n => <span key={n} className={n === tab ? 'is-active' : undefined}>{n}</span>)}</nav>{right}</div>}
    <div className="ow-toolbar">{tools}</div>
  </>;
}
export const TOOL_ICON = ICON;
const Toggle = () => <span className="sec-ac-toggle" aria-hidden="true"><svg viewBox="0 0 16 16"><path d="m4.2 6.2 3.8 3.8 3.8-3.8" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg></span>;
// (`bare`: the page edge to edge, as CertsPage's; `scroll` {to, p}: the list on its way down to the person `to`, `p` of the way, by the clock: the Remotion cut. The slides name one
// place, `scrollTo`.)
// The dashboard is the product's Certifications list as it is (the user, 2026-11-18, with its picture: "dashboard of certification that's how it looks", "not grouped"): ONE flat
// list, a row per person's certificate ("Food Safety Certification - Anna F"), the certificate icon, no person rows and no toggles. A person's rows are still one block
// (`person-<n>`, what the list scrolls to) and a row keeps its name (`cert-<p>-<c>`); the columns outlined are Status and Expiration Period (the Priority column is there, not outlined).
// ON THIS LIST A CERTIFICATE IS ACTIVE OR INACTIVE, AND IT HAS A PRIORITY, NOT DAYS LEFT (the user, 2026-11-20, with a picture of the film's list: "here it's either active or
// inactive, no expired. also there is no days left, call it priority instead of low, medium and high"; written, NOT looked at): a certificate that has expired, or was failed, reads
// Inactive (gray dot); the fifth column is Priority: Low, Medium or High, by the certificate (`PRIORITY`). The certificate's own CARD still says Expired and Days Left: that is
// the product's card, from the user's picture of it.
export const PRIORITY = {'Food Safety Certification': 'High', 'Allergen Awareness': 'Medium', 'Forklift Operation': 'High', 'First Aid & CPR': 'Medium', 'Driver’s License': 'Low'};
const TAGS = {'Food Safety Certification': 'Compliance', 'Allergen Awareness': 'Training', 'Forklift Operation': 'Safety', 'First Aid & CPR': 'Safety', 'Driver’s License': 'Controls'};
const FLAT_COLS = [330, 110, 110, 160, 120, 140, 140];
// IT LOOKS LIKE THE PERSONAL BOARD (the user, 2026-11-20, of this list in the film: "also this dashboard make it look like personal board with the vertical space the gray above
// the name etc..."; written, NOT looked at): the product's own sizes, as measured for Automated Coaching's Timeline (automated-coaching.css, `.sec-co-tl`): the top bar 42, the
// toolbar 46, the header 36 with a gray line over it and the 2 px blue line under it, every row 37, the blue rectangle round the page's name 2 px (`.is-board`,
// automated-certification.css). And in the film (`bare`) the page is drawn a px for a px, 1600 wide (`FULL_W`, `FULL_COLS`: the same columns, wider), as that board is: it was a
// 1110 px page seen 1.44 times bigger, so its rows were 60 px tall on the picture.
const FULL_W = 1600, FULL_COLS = [470, 150, 150, 230, 160, 200, 240];
function PeopleCerts({s, bare = null}) {
  const win = useRef(null), {h, box: frame, page} = pageBox(bare, bare ? FULL_W : PAGE_W), COLS = bare ? FULL_COLS : FLAT_COLS;
  useLayoutEffect(() => { // (the list scrolls inside the window, to the person `scrollTo` names; the window never moves)
    const box = win.current?.querySelector('.sec-scroll');
    if (!box) return;
    box.scrollTop = 0;
    const to = s.scroll ? s.scroll.to : s.scrollTo, el = to && to !== 'top' ? box.querySelector(`[data-iq-target="${to}"]`) : null;
    if (el) { const k = box.getBoundingClientRect().height / (box.offsetHeight || 1) || 1; box.scrollTop = (s.scroll ? s.scroll.p : 1) * Math.min(box.scrollHeight - box.clientHeight, Math.max(0, (el.getBoundingClientRect().top - box.getBoundingClientRect().top) / k)); }
  });
  let n = 0;
  return <div ref={win} className={`iq2-report${bare ? ' rc-lo-board' : ''}`} data-sec-part="Report" data-cut-part={bare ? 'Board' : undefined} style={frame}>
    <div className={`iq2-report-page${bare ? ' rc-lo-page' : ''}`} style={page}><div className="iq-ol-page">
      <div className={`ow-workspace iq-ow sec-pl sec-ac-web is-board${bare ? ' is-full' : ''}`} style={bare ? {height: h} : undefined} aria-label="Taskmaverick web: Certifications">
        <WebChrome active="Certifications" tools={<><span className="ow-tool sec-ac-new"><WebIcon d={ICON.plus}/>New Certificate</span><span className="ow-tool"><WebIcon d={ICON.tree}/>Expand/Collapse</span><span className="ow-tool"><WebIcon d={ICON.eye}/>Hide/Show Column</span><span className="ow-tool"><WebIcon d={ICON.cloud}/>Export</span></>}/>
        <div className="sec-ac-table">
          <div className="sec-ac-crow is-flat is-head">{['Name', 'Type', 'Status', 'Expiration Period', 'Priority', 'Active Persons', 'Tag'].map(h => <span key={h}><b>{h}</b><i>⋮</i></span>)}</div>
          <div className="sec-scroll"><div className="sec-ac-body">
            {PEOPLE.map(([name, certs], p) => <div key={name} className="sec-block" data-iq-target={`person-${p}`}>
              {certs.map(([title, status, issued, expires], c) => {
                const term = issued && expires ? Math.round((day(expires) - day(issued)) / 86400000) : null;
                const state = status === 'Active' ? 'Active' : 'Inactive'; // (expired or failed: Inactive. The list has two states)
                n += 1;
                return <div key={title} className="sec-ac-crow is-flat is-certificate" data-iq-target={`cert-${p}-${c}`}>
                  <span className="sec-ac-cname" style={{paddingLeft: 30}}><em>{n}.</em><i className="sec-ac-cicon">{ROW_ICON.Certificate}</i><b>{title} - {name}</b><Kebab/></span>
                  <span>Certificate</span>
                  <span><i className={`sec-ac-dot is-${state.toLowerCase()}`}/>{state}</span>
                  <span className={term == null ? 'is-dash' : undefined}>{term == null ? '-' : `${term} Days`}</span>
                  <span>{PRIORITY[title] ?? 'Medium'}</span>
                  <span className="is-count"><u>{state === 'Active' ? 1 : 0}</u></span>
                  <span>{TAGS[title] ? <i className="sec-ac-tag">{TAGS[title]}</i> : '-'}</span>
                </div>;
              })}
            </div>)}
          </div></div>
          <i className="sec-ac-col" data-iq-target="col-status" style={{left: COLS[0] + COLS[1], width: COLS[2], bottom: bare ? 14 : undefined}}/>{/* (`bare`: its outline ends over the band of the words) */}
          {/* (the expiration's column: what the film outlines after Status, as the narrator says "its expiration period": the user, 2026-11-20, "expiration date not priority!", then "experiation period sorry") */}
          <i className="sec-ac-col" data-iq-target="col-expiration" style={{left: COLS[0] + COLS[1] + COLS[2], width: COLS[3], bottom: bare ? 14 : undefined}}/>
          <i className="sec-ac-col" data-iq-target="col-priority" style={{left: COLS[0] + COLS[1] + COLS[2] + COLS[3], width: COLS[4], bottom: bare ? 14 : undefined}}/>
        </div>
      </div>
    </div></div>
  </div>;
}

// `bare` {w, h} (the Remotion cut, components/remotion/CertificationCut.jsx): the web pages edge to edge (CertsPage, PeopleCerts)
export default function CertificationStage({state, bare = null}) {
  const s = {...CERTIFICATION_BASE, ...state};
  if (s.view === 'phone') return <UploadPhone s={s}/>;
  if (s.view === 'web') return <PeopleCerts s={s} bare={bare}/>;
  if (s.view === 'certs') return <CertsPage s={s} bare={bare}/>;
  return <Diagram s={s}/>;
}
