'use client';
// TRAINING INNOVATION IN THE MOTION LOOK: its two scenes that are not the product (the user, 2026-12-01, of a first version that was the film on new backdrops: "I want this
// variation to be different totally like the video I sent"). In every other telling the first two sentences are the drawn week (a calendar); here they are told as the
// reference, a product explainer, tells its own problem and its own answer (lib/remotion/motionCore.mjs):
//   1 · THE PILE ("But due to time constraints, training is either postponed, or totally ignored"): the yellow TRAINING pill alone in the middle; the day's work pops round it
//       and over the picture, pill after pill, at every angle; at "postponed" a pill lands where Training is and knocks it away, three times ("No Time Today", "Maybe Next
//       Week", "After The Rush"); at "ignored" it turns gray, is struck through and falls out of the picture. Then THE CAMERA GOES INTO THE BLUE PILL in the middle until it is
//       the whole picture: that pill is the next scene's backdrop (the plan's camera; here its words fade as it goes in)
//   2 · THE LOGO AND ITS LESSONS ("Taskmaverick innovation allows for brief and effective training"): on that blue the logo pops; at "brief" it gives way to a white disc with
//       the product's mark, two rings round it, and the micro-lessons pop on the rings and turn round it: their three kinds (video, text, audio) and what they take ("1 min",
//       "45 sec", "30 sec"); at "effective" each gets its green check
//   3 · THE YEAR ("But over time, this can add up to significant knowledge, without ever disrupting the work"; `MotionYear`, from the plan's state `year`): in place of the
//       row of days and the wall of 276 small cards (the user, of the wall in this look: "change this to a better motion design")
// 1 and 2 are placed by the clock from the plan's beats (`look.motion.scenes`: lib/remotion/microTrainingCut.mjs `motionLook`). Classes: .rc-wmm-* (MicroTrainingMotion.css).
import {Img} from 'remotion';
import {clamp, mix} from '@/lib/remotion/cutCore.mjs';
import {inOut, spring} from '@/lib/remotion/motionCore.mjs';
import './MicroTrainingMotion.css';

// ---- 1 · the pile (stage px: a pill's middle, its turn in degrees, its letters' size) ----
// the day's work, in the order it pops
export const PILE_WORK = [
  ['Team Meeting At 9', 360, 190, -9, 'navy', 44], ['Weekly Report Due', 1190, 170, 7, 'white', 42], ['Inventory Count', 250, 430, 8, 'blue', 44], ['Customer Calls', 1350, 410, -11, 'navy', 44],
  ['Deliveries At 11', 770, 110, 3, 'soft', 40], ['Shift Planning', 1140, 650, -5, 'blue', 42], ['Site Inspection', 420, 660, 6, 'white', 42], ['Staff Huddle', 1440, 620, 12, 'soft', 38],
];
// where Training stands: in the middle, then where each knock sends it (smaller each time)
export const PILE_TRAINING = [{x: 800, y: 400, turn: -2, k: 1}, {x: 560, y: 290, turn: -10, k: 0.8}, {x: 1020, y: 285, turn: 8, k: 0.72}, {x: 790, y: 590, turn: -6, k: 0.66}];
// the pills that knock it away: each lands where Training is at that moment. THE FIRST IS THE ONE THE CAMERA GOES INTO (the brand's blue: it becomes the backdrop)
export const PILE_KNOCKS = [['No Time Today', -4, 'blue', 58], ['Maybe Next Week', -7, 'navy', 48], ['After The Rush', 6, 'white', 46]];
export const PILE_PUSH = {x: PILE_TRAINING[0].x, y: PILE_TRAINING[0].y}; // (the middle of the pill the camera goes into)

const pillStyle = (x, y, turn, k, size) => ({left: x, top: y, fontSize: size, transform: `translate(-50%, -50%) rotate(${turn.toFixed(2)}deg) scale(${k.toFixed(4)})`});
// a pill that pops at `at`: out of nothing, turning into its place, with a spring
function Pill({text, x, y, turn, tone, size, t, at, fade = 0}) {
  const since = t - at;
  if (since <= 0) return null;
  const p = spring(since / 0.6);
  return <div className={`rc-wmm-pill is-${tone}`} style={{...pillStyle(x, y, turn + (1 - p) * 16, mix(0.35, 1, p), size), opacity: clamp(since / 0.12)}}><span style={{opacity: 1 - fade}}>{text}</span></div>;
}
export function MotionPile({sc, t}) {
  if (t < sc.from || t > sc.out) return null;
  // Training: from a place to the next at each knock (a spring), then gray, struck, falling
  let pos = PILE_TRAINING[0];
  sc.knocks.forEach((at, i) => { const p = spring((t - at - 0.05) / 0.55), a = pos, b = PILE_TRAINING[i + 1]; pos = {x: mix(a.x, b.x, p), y: mix(a.y, b.y, p), turn: mix(a.turn, b.turn, p), k: mix(a.k, b.k, p)}; });
  const gray = clamp((t - sc.ignored) / 0.3), fall = clamp((t - sc.ignored - 0.45) / 0.7), drop = fall * fall, came = spring((t - sc.from) / 0.7);
  const into = clamp((t - sc.push) / 0.3); // (the camera goes into the first knock's pill: its words go)
  return <div className="rc-wmm-pile" data-cut-part="Pile">
    {PILE_WORK.map(([text, x, y, turn, tone, size], i) => <Pill key={text} text={text} x={x} y={y} turn={turn} tone={tone} size={size} t={t} at={sc.busy + i * sc.each}/>)}
    {PILE_KNOCKS.map(([text, turn, tone, size], i) => <Pill key={text} text={text} x={PILE_TRAINING[i].x} y={PILE_TRAINING[i].y} turn={turn} tone={tone} size={size} t={t} at={sc.knocks[i]} fade={i === 0 ? into : 0}/>)}
    <div className="rc-wmm-pill is-training" data-cut-part="Training pill" style={{...pillStyle(pos.x, pos.y + drop * 190, pos.turn + drop * 30, pos.k * mix(0.4, 1, came), 60), opacity: clamp((t - sc.from) / 0.15) * (1 - clamp((fall - 0.35) / 0.5)), '--wmm-gray': gray.toFixed(3)}}>
      <span>Training · 1 Hour</span><i style={{transform: `scaleX(${clamp((t - sc.ignored - 0.1) / 0.35).toFixed(3)})`}}/>
    </div>
  </div>;
}

// ---- 2 · the logo and its lessons ----
const ICONS = {
  video: <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l11-6.5z" fill="currentColor"/></svg>,
  text: <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 7h14M5 12h14M5 17h9" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"/></svg>,
  audio: <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 10v4h3.5l4.5 4V6L7.5 10z" fill="currentColor"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>,
};
// the lessons on the rings: [what it is, its ring (0: the inner one), where it starts on it (degrees)]
export const ORBIT = {x: 800, y: 400, disc: 112, rings: [216, 330], turn: [9, -6], // (its middle, the disc's radius, the rings', how fast each turns, degrees a second)
  chips: [['video', 0, 205], ['30 sec', 1, 150], ['text', 0, 325], ['1 min', 1, 268], ['audio', 0, 85], ['45 sec', 1, 28]]};
const KIND = {video: 'Video', text: 'Text', audio: 'Audio'};
export function MotionOrbit({sc, t}) {
  if (t < sc.from || t > sc.out + 0.05) return null;
  const out = clamp((t - (sc.out - 0.4)) / 0.4), away = 1 - out * out;                       // (all of it goes into its middle as his phone comes)
  const logo = spring((t - sc.logo) / 0.7), toDisc = clamp((t - sc.disc) / 0.35), disc = spring((t - sc.disc - 0.1) / 0.7);
  return <div className="rc-wmm-orbit" data-cut-part="Logo and lessons" style={{opacity: 1 - out, transform: `scale(${mix(0.6, 1, away).toFixed(4)})`, transformOrigin: `${ORBIT.x}px ${ORBIT.y}px`}}>
    {/* the logo, white on the blue: it pops, then gives way to the disc where it stands, smaller as it goes */}
    <div className="rc-wmm-logo" style={{left: ORBIT.x, top: ORBIT.y, opacity: clamp((t - sc.logo) / 0.15) * (1 - toDisc), transform: `translate(-50%, -50%) scale(${(mix(0.6, 1, logo) * mix(1, 0.55, toDisc)).toFixed(4)})`}}><Img src="/logo-light.svg" alt=""/></div>
    {ORBIT.rings.map((r, i) => { const p = clamp((t - sc.disc - 0.15 - i * 0.12) / 0.5); return <i key={r} className="rc-wmm-ring" style={{left: ORBIT.x - r, top: ORBIT.y - r, width: 2 * r, height: 2 * r, opacity: p, transform: `scale(${mix(0.7, 1, spring(p)).toFixed(4)})`}}/>; })}
    <div className="rc-wmm-disc" style={{left: ORBIT.x - ORBIT.disc, top: ORBIT.y - ORBIT.disc, width: 2 * ORBIT.disc, height: 2 * ORBIT.disc, opacity: clamp((t - sc.disc - 0.1) / 0.12), transform: `scale(${mix(0.3, 1, disc).toFixed(4)})`}}><Img src="/mission-logo.png" alt=""/></div>
    {ORBIT.chips.map(([what, ring, start], i) => {
      const since = t - sc.chips[i];
      if (since <= 0) return null;
      const p = spring(since / 0.6), a = ((start + ORBIT.turn[ring] * (t - sc.disc)) * Math.PI) / 180, r = ORBIT.rings[ring] * mix(0.55, 1, p);
      const check = spring((t - sc.checks[i]) / 0.5), kind = KIND[what];
      return <div key={what} className={`rc-wmm-chip${kind ? ' is-kind' : ''}`} data-cut-part={`Lesson ${what}`} style={{left: ORBIT.x + r * Math.cos(a), top: ORBIT.y + r * Math.sin(a), opacity: clamp(since / 0.12), transform: `translate(-50%, -50%) scale(${mix(0.3, 1, p).toFixed(4)})`}}>
        {kind ? <>{ICONS[what]}<span>{kind}</span></> : <span>{what}</span>}
        {t > sc.checks[i] ? <b style={{transform: `scale(${check.toFixed(4)})`}}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 12.5l4 4 8-9" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round"/></svg></b> : null}
      </div>;
    })}
  </div>;
}

// ---- 3 · THE YEAR: a board of the year, A LANE A MONTH, each lesson a card of the product dropping into its lane. Seen CLOSE AND FLAT at first, the cards at their own size:
// his first four days' lessons, one under the other ("Day 1" to "Day 4"); then the lessons keep coming, faster and faster, lane after lane, while the board TILTS BACK IN
// SPACE and THE CAMERA PULLS AWAY until the whole year is in the picture (the reference's stack of windows seen from above). At its left, on the clean backdrop, THE COUNT:
// what is being filled ("Day 3", "Month 5", "1 Year"), the lessons in very big figures, the time they took, twelve bars filling. The board fades out before it reaches the
// count at its left and the words under it (a mask). `y`: the plan's `year` {count, n, cols (lessons a month), first, q, full, in, op, each, days, titles} ----
export const YEAR = {cw: 380, rh: 163, card: {w: 334, h: 129}, at: {x: 1160, y: 372}, rx: 52, rz: -22, near: 0.92, far: 0.232, lift: 170};
const two = n => String(n).padStart(2, '0');
export function MotionYear({y}) {
  const {count, n, cols, q} = y, months = Math.round(n / cols), e = inOut(q), tilt = inOut(clamp(q * 1.7)), gone = 1 - y.op;
  const W = months * YEAR.cw - (YEAR.cw - YEAR.card.w), H = cols * YEAR.rh - (YEAR.rh - YEAR.card.h), first = {x: YEAR.card.w / 2, y: (y.first * YEAR.rh - (YEAR.rh - YEAR.card.h)) / 2};
  // what the camera looks at: the first four cards, then the middle of the year; how big it sees them
  const fx = mix(first.x, W / 2, e), fy = mix(first.y, H / 2, e), k = mix(YEAR.near, YEAR.far, e) * (1 + 0.18 * gone), came = spring(y.in / 1);
  const whole = Math.floor(count + 1e-6), shown = Math.min(n, Math.ceil(count - 1e-6)), filled = count / cols, done = filled >= months - 1e-6;
  const secs = whole * y.each, took = secs < 3600 ? [`${Math.max(1, Math.round(secs / 60))} min`, 'of training'] : [`${(secs / 3600).toFixed(1)} hours`, 'of training'];
  const period = q <= 0 ? `Day ${Math.max(1, Math.min(y.first, whole))}` : done ? '1 Year' : `Month ${Math.min(months, Math.floor(filled) + 1)}`, bump = Math.sin(Math.PI * clamp(y.full));
  const rise = i => { const p = spring((y.in * 1.5 - i * 0.16) / 1); return {opacity: clamp((y.in * 1.5 - i * 0.16) * 4) * y.op, transform: `translateY(${((1 - p) * 34 - 16 * gone).toFixed(2)}px)`}; };
  const cards = [];
  for (let i = 0; i < shown; i++) {
    const p = clamp(count - i), m = Math.floor(i / cols), r = i % cols, up = spring(p);
    cards.push(<div key={i} className="rc-wm-mini" style={{left: m * YEAR.cw, top: r * YEAR.rh, opacity: clamp(p * 2.5), transform: p < 1 ? `translateZ(${((1 - up) * YEAR.lift).toFixed(1)}px) scale(${mix(0.84, 1, up).toFixed(4)})` : undefined}}>
      <div className="rc-wm-mini-top"><i/><span>Media</span><u>5</u><em>{`00:00:${two(40 + (i * 7) % 16)}`}</em></div><b>{i < y.first ? y.days[i] : y.titles[i % y.titles.length]}</b><small>{`${two(1 + m)}-${two(1 + r)}-26 09:00 AM`}</small>
    </div>);
  }
  return <div className="rc-wmm-year" data-cut-part="Year of lessons">
    <div className="rc-wmm-year-view" style={{opacity: y.op * clamp(y.in * 3)}}>
      <div className="rc-wmm-plane" style={{transform: `translate(${(YEAR.at.x + (1 - came) * 90).toFixed(2)}px, ${YEAR.at.y}px) rotateX(${(tilt * YEAR.rx).toFixed(3)}deg) rotateZ(${(tilt * YEAR.rz).toFixed(3)}deg) scale(${k.toFixed(5)}) translate(${(-fx).toFixed(2)}px, ${(-fy).toFixed(2)}px)`}}>
        {Array.from({length: months}, (_, m) => { const on = clamp(filled - m + 0.04);
          return <div key={m} className="rc-wmm-lane" style={{left: m * YEAR.cw - 14, top: -84, width: YEAR.card.w + 28, height: H + 98, background: `rgb(255 255 255 / ${mix(5, 13, on).toFixed(1)}%)`}}><span style={{opacity: mix(0.3, 1, on) * clamp(q * 6)}}>{`Month ${m + 1}`}</span></div>; })}
        {y.days.map((_, i) => <span key={i} className="rc-wmm-day" style={{left: -44, top: i * YEAR.rh + YEAR.card.h / 2, opacity: clamp(count - i) * (1 - clamp(q * 6))}}>{`Day ${i + 1}`}</span>)}
        {cards}
      </div>
    </div>
    <div className="rc-wmm-count" data-cut-part="Count">
      <span className={`rc-wmm-count-period${done ? ' is-done' : ''}`} style={rise(0)}>{period}</span>
      <div className="rc-wmm-count-n" style={{...rise(1), transform: `${rise(1).transform} scale(${(1 + 0.07 * bump).toFixed(4)})`}}>{Math.max(1, whole)}</div>{/* (never a big 0 while the first lesson drops in, seen on the frames) */}
      <div className="rc-wmm-count-what" style={rise(2)}>{whole <= 1 ? 'Lesson' : 'Lessons'}</div>
      <div className="rc-wmm-count-time" style={rise(3)}><b>{took[0]}</b> {took[1]}</div>
      <div className="rc-wmm-count-bar" style={rise(4)}>{Array.from({length: months}, (_, m) => <i key={m}><u style={{transform: `scaleX(${clamp(filled - m).toFixed(3)})`}}/></i>)}</div>
    </div>
  </div>;
}


// ---- 4 · WHAT THE RECORDS ARE USEFUL FOR ("Training records can be useful to improve curriculums, and to comply with regulatory audits"; the user, 2026-12-01, of this look:
// "give me a better illustration motion design that looks good for [it] instead of just showing a dashboard"). The report is out of the picture (the plan's `hideAt`) and the
// sentence is DRAWN, in three beats (`sc`: the plan's `look.motion.useful` {from, deck, improve, fix, comply, checks, seal, out}):
//   the records      a small deck of record rows in the middle, under their name: a lesson, when it was taken and how long, "Passed"
//   "improve curriculums"   a line is drawn from the deck to a CURRICULUM card at the left and records go along it; the card's lessons come in, each with how many complete it;
//                    the weak one (the report's own: Ladder Safety, 72 %) is ringed in yellow, then its bar grows to 95 % and turns green, "+23%" popping beside it
//   "comply with regulatory audits"   the same to a REGULATORY AUDIT card at the right: its four lines are ticked green one after the other, then a green "Compliant" seal
//                    is stamped on its corner
// All of it goes as the sentence's words go. Stage px; `.rc-wmm-use*` ----
const USE = {deck: {x: 800, y: 122, w: 430, h: 58}, left: {x: 170, y: 306, w: 560, h: 392}, right: {x: 870, y: 306, w: 560, h: 392}, weak: 2, fan: [[-22, 0, -5], [18, 20, 4], [0, 44, 0]]};
const USE_RECORDS = [['Hand Washing', '09/02 · 00:41'], ['Ladder Safety', '09/23 · 01:48'], ['Fire Safety', '09/05 · 00:52']];
const USE_LESSONS = [['Fire Safety', 99], ['Hand Washing', 98], ['Ladder Safety', 72, 95], ['Safe Lifting', 96]]; // (a lesson, the share that completes it; the weak one: before, after)
const USE_AUDIT = ['Training Completed', 'Records On File', 'Dates And Durations', 'Signed Off'];
const bez = (a, b, c, d, u) => { const v = 1 - u; return v * v * v * a + 3 * v * v * u * b + 3 * v * u * u * c + u * u * u * d; };
// a line from the deck to a card, drawn from `at`, three records going along it
function Flow({from, to, t, at}) {
  const c1 = {x: from.x, y: from.y + 66}, c2 = {x: to.x, y: to.y - 96}, p = clamp((t - at) / 0.45);
  if (p <= 0) return null;
  return <>
    <path d={`M${from.x} ${from.y} C${c1.x} ${c1.y} ${c2.x} ${c2.y} ${to.x} ${to.y}`} pathLength="1" strokeDasharray="1" strokeDashoffset={(1 - inOut(p)).toFixed(4)}/>
    {[0, 1, 2].map(i => { const u = clamp((t - at - 0.12 - i * 0.2) / 0.7); if (u <= 0 || u >= 1) return null; const e = inOut(u);
      return <circle key={i} cx={bez(from.x, c1.x, c2.x, to.x, e).toFixed(1)} cy={bez(from.y, c1.y, c2.y, to.y, e).toFixed(1)} r="10" opacity={Math.min(1, 6 * u, 6 * (1 - u)).toFixed(3)}/>; })}
  </>;
}
// a card popping at `at`: up into its place, growing out of its top
const popCard = (box, t, at) => { const p = spring((t - at) / 0.6); return {left: box.x, top: box.y, width: box.w, height: box.h, opacity: clamp((t - at) / 0.15), transform: `translateY(${((1 - p) * 44).toFixed(2)}px) scale(${mix(0.86, 1, p).toFixed(4)})`}; };
const rowIn = (t, at) => { const p = clamp((t - at) / 0.3); return {opacity: p, transform: `translateX(${((1 - inOut(p)) * -18).toFixed(2)}px)`}; };
export function MotionUseful({sc, t}) {
  if (t < sc.from || t > sc.out + 0.4) return null;
  const gone = clamp((t - (sc.out - 0.05)) / 0.35), e = inOut(clamp((t - sc.fix) / 0.9)), ring = clamp((t - (sc.fix - 0.5)) / 0.2) * (1 - clamp((t - sc.fix - 1.5) / 0.3)), plus = spring((t - sc.fix - 0.7) / 0.5);
  const seal = (t - sc.seal) / 0.5, D = USE.deck, up = inOut(clamp((t - (sc.improve - 0.5)) / 0.5));
  return <div className="rc-wmm-use" data-cut-part="What the records are for" style={{opacity: 1 - gone, transform: `scale(${(1 - 0.04 * gone).toFixed(4)})`}}>
    <svg className="rc-wmm-use-flow" viewBox="0 0 1600 900" aria-hidden="true">
      <Flow from={{x: 700, y: 238}} to={{x: USE.left.x + USE.left.w / 2, y: USE.left.y - 4}} t={t} at={sc.improve - 0.2}/>
      <Flow from={{x: 900, y: 238}} to={{x: USE.right.x + USE.right.w / 2, y: USE.right.y - 4}} t={t} at={sc.comply - 0.2}/>
    </svg>
    {/* the records: their name, then the deck, a row dropping after the other */}
    {/* (alone, the deck is big in the middle of the picture; it goes up to its place, smaller, as the first card comes: `up`. Only its front row has its words: the rows
        behind it showed half a line each, seen on the frames) */}
    <div className="rc-wmm-use-deck" style={{transform: `translateY(${((1 - up) * 215).toFixed(2)}px) scale(${mix(1.5, 1, up).toFixed(4)})`}}>
      <span className="rc-wmm-use-name" style={{left: D.x, top: 72, opacity: clamp((t - sc.deck + 0.1) / 0.2), transform: `translate(-50%, -50%) scale(${mix(0.7, 1, spring((t - sc.deck + 0.1) / 0.5)).toFixed(4)})`}}>Training Records</span>
      {USE_RECORDS.map(([name, when], i) => { const [dx, dy, turn] = USE.fan[i], since = t - sc.deck - i * 0.11, p = spring(since / 0.55), front = i === USE_RECORDS.length - 1;
        return since <= 0 ? null : <div key={name} className={`rc-wmm-use-rec${front ? '' : ' is-behind'}`} style={{left: D.x - D.w / 2 + dx, top: D.y + dy, width: D.w, height: D.h, opacity: clamp(since / 0.12), transform: `translateY(${((1 - p) * -46).toFixed(2)}px) rotate(${(turn + (1 - p) * 8).toFixed(2)}deg)`}}>
          {front ? <><i/><b>{name}</b><span>{when}</span><em>Passed</em></> : null}
        </div>; })}
    </div>
    {/* the curriculum: its lessons, the weak one ringed, then better */}
    {t > sc.improve && <div className="rc-wmm-use-card" style={popCard(USE.left, t, sc.improve)}>
      <div className="rc-wmm-use-head"><i className="is-blue"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4.5h9.5A2.5 2.5 0 0 1 17 7v12.5H7.2A2.2 2.2 0 0 1 5 17.3zM17 8.5h2v11H8" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round"/><path d="M8.2 9h5.6M8.2 12.4h5.6" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round"/></svg></i><b>Curriculum</b><span>Workplace Basics</span></div>
      {USE_LESSONS.map(([name, was, will], i) => { const weak = will != null, now = weak ? Math.round(mix(was, will, e)) : was, good = weak ? e : 1;
        return <div key={name} className={`rc-wmm-use-row${weak ? ' is-weak' : ''}`} style={{...rowIn(t, sc.improve + 0.3 + i * 0.09), '--wmm-good': good.toFixed(3)}}>
          {weak && <u style={{opacity: ring.toFixed(3)}}/>}
          <b>{name}</b><span className="rc-wmm-use-bar"><i style={{width: `${now}%`}}/></span><em>{now}%</em>
          {weak && t > sc.fix + 0.7 && <strong style={{opacity: clamp((t - sc.fix - 0.7) / 0.15), transform: `scale(${mix(0.4, 1, plus).toFixed(4)})`}}>+{will - was}%</strong>}
        </div>; })}
    </div>}
    {/* the audit: its lines ticked one after the other, then the seal */}
    {t > sc.comply && <div className="rc-wmm-use-card" style={popCard(USE.right, t, sc.comply)}>
      <div className="rc-wmm-use-head"><i className="is-green"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.5 5 6v5.6c0 4.2 2.9 7.4 7 8.9 4.1-1.5 7-4.7 7-8.9V6z" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round"/><path d="m8.8 12 2.3 2.3 4.2-4.6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg></i><b>Regulatory Audit</b><span>2026</span></div>
      {USE_AUDIT.map((text, i) => { const on = t >= sc.checks[i], p = spring((t - sc.checks[i]) / 0.45);
        return <div key={text} className={`rc-wmm-use-row is-check${on ? ' is-on' : ''}`} style={rowIn(t, sc.comply + 0.3 + i * 0.09)}>
          <i style={on ? {transform: `scale(${mix(0.5, 1, p).toFixed(4)})`} : undefined}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5.5 12.5 4.3 4.3 8.7-9.4" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round"/></svg></i><b>{text}</b>
        </div>; })}
      {seal > 0 && <div className="rc-wmm-use-seal" style={{opacity: clamp(seal * 5), transform: `rotate(-13deg) scale(${mix(1.9, 1, spring(seal)).toFixed(4)})`}}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5.5 12.5 4.3 4.3 8.7-9.4" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/></svg><span>Compliant</span>
      </div>}
    </div>}
  </div>;
}
