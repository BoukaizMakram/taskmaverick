'use client';
// RISK PREVENTION IN THE MOTION LOOK: its four scenes that are not the product (the user, 2026-12-05: "do all the videos from Risk Prevention to Knowledge Continuity, and
// put them in website"; the motion look built the accepted way from the start: lib/remotion/motionCore.mjs, Auditing Effectively's AuditingWebMotion.jsx is the nearest
// model and these are in its language: the same capsules, discs, tones and shadows).
//   1 · THE RISKS, round the opening title ("HR risks can cause significant legal liability, and increase insurance costs"; NO WORDS: a title alone in the middle gets a
//       drawing of what it says round it, the user's rule of 2026-12-03): five people pop over the title; "risks ... cause": a red flag on three of them, one after the
//       other; "legal liability": a gavel under the title, at its left, red rings beating out of it; "insurance costs": a bill at its right whose bars grow, the last red
//   2 · THE RISKS FOUND AND RESOLVED EARLY ("Detecting and resolving HR risks early is key"; every other telling types this line as a title in the middle): a blue lens
//       pops in the middle; six risks fly out of it, each a ghost nobody has seen yet; "detecting": the lens's beam goes round and finds each, which turns solid, flagged
//       red; "resolving": each gets its green check, a green ring closing round the lens; "early": the lens becomes a clock whose hand has hardly moved. THE CAMERA GOES
//       INTO THE LENS until it is the whole picture: its blue is the next scene's backdrop (the plan's camera)
//   3 · THE RECORDS KEPT (lines 10 and 11, one scene: "Maintaining detailed records minimizes future liability, and reduces insurance costs", "HR records can also deter
//       bad actors from fabricating malicious accusations in the future"): the records pop as a hand of cards, each with Taskmaverick's own mark, its date and its
//       resolution; "minimizes future liability": the first meter comes down, red to green; "reduces insurance costs": the second. Then the meters go; "bad actors": a
//       false accusation comes at the records; "fabricating": their dates light, a shield stands before them, and the accusation breaks on it, gray, and falls
//   4 · THE PROTECTION (line 13, "Combining HR training with HR risk detection provides an effective protection against legal liability, while also demonstrating a
//       commitment to a clean work environment"): "combining": two cards come in from the sides and stand side by side, a plus between them; "HR training": his lessons
//       counted on the first; "HR risk detection": the surveys on record counted on the second; "effective protection": the two part and the shield stands between them,
//       a line from each to it; "legal liability": a lawsuit, then a false accusation, each named, come down on it, break and slide off; "a commitment to a clean work
//       environment": the team under it, a person at a time
// All four are placed by the clock from the plan's beats (`look.motion.scenes`: lib/remotion/riskWebCut.mjs `motionScenes`). Classes: .rc-rpm-* (RiskWebMotion.css).
import {Img} from 'remotion';
import {clamp, mix} from '@/lib/remotion/cutCore.mjs';
import {inOut, spring} from '@/lib/remotion/motionCore.mjs';
import {HUB, MONTHS} from '@/lib/remotion/riskWebCut.mjs';
import {AVATAR} from '../sections/parts';
import './RiskWebMotion.css';

const ICON = {
  person: <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8.2" r="4.1" fill="currentColor"/><path d="M4.2 20.6c.5-4.4 3.7-7 7.8-7s7.3 2.6 7.8 7z" fill="currentColor"/></svg>,
  bang: <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v8.4" fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round"/><circle cx="12" cy="18.4" r="2" fill="currentColor"/></svg>,
  ask: <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8.3 9.2a3.8 3.8 0 1 1 5.6 3.3c-1.2.7-1.9 1.4-1.9 2.7" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round"/><circle cx="12" cy="19.1" r="1.8" fill="currentColor"/></svg>,
  check: <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 12.5l4 4 8-9" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  gavel: <svg viewBox="0 0 24 24" aria-hidden="true"><g fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M13.2 4.2l5.4 5.4M8.2 9.2l5.4 5.4M14.6 5.6l-5 5M17.2 8.2l-5 5M11 12.6l-7 7M13.6 20.4h7"/></g></svg>,
  lens: <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.6" cy="10.6" r="6" fill="none" stroke="currentColor" strokeWidth="2.4"/><path d="M15.2 15.2l5 5" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round"/></svg>,
  up: <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V6M6.4 11.2L12 5.6l5.6 5.6" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  down: <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v13M6.4 12.8L12 18.4l5.6-5.6" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  shield: <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.6l7.6 2.8v6c0 4.7-3 8.3-7.6 10-4.6-1.7-7.6-5.3-7.6-10v-6z" fill="currentColor"/><path d="M8.2 11.9l2.8 2.8 4.9-5.5" fill="none" stroke="var(--rpm-check, #fff)" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  lesson: <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2.6 9.4L12 5l9.4 4.4L12 13.8z" fill="currentColor"/><path d="M6.6 12.2v4.1c1.5 1.4 3.4 2.1 5.4 2.1s3.9-.7 5.4-2.1v-4.1M21 9.6v5.2" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  survey: <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4.9" y="3.4" width="14.2" height="17.2" rx="2.4" fill="none" stroke="currentColor" strokeWidth="2"/><path d="M8.2 8.6l1.3 1.3 2.3-2.6M8.2 14.4l1.3 1.3 2.3-2.6M14 9h2.2M14 14.8h2.2" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  bolt: <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13.6 2.6L5.4 13.4h5.2l-1.2 8 8.2-10.8h-5.2z" fill="currentColor"/></svg>,
};
const pop = (since, d = 0.6) => mix(0.4, 1, spring(since / d)).toFixed(4);

// ---- 1 · the risks (round the opening title; no words) ----
// five people over the title; under it, the law at the left, the cost at the right (stage px)
export const RISKS = {xs: [480, 640, 800, 960, 1120], y: 196, s: 108, flagged: [1, 2, 4], law: {x: 548, y: 664, r: 66}, cost: {x: 1052, y: 664, w: 176, h: 136}};
// `sc`: {tiles: [a second a person pops], flags: [a second a flag], legal, cost, out}
export function MotionRisks({sc, t}) {
  if (t > sc.out + 0.35) return null;
  const away = 1 - clamp((t - sc.out) / 0.3), L = RISKS.law, C = RISKS.cost, law = t - sc.legal, cost = t - sc.cost;
  return <div className="rc-rpm-scene" data-cut-part="HR risks" style={{opacity: away.toFixed(3)}}>
    {RISKS.xs.map((x, i) => {
      const since = t - sc.tiles[i], n = RISKS.flagged.indexOf(i), flag = n < 0 ? -1 : t - sc.flags[n], hot = clamp(flag / 0.3);
      if (since <= 0) return null;
      const shake = flag > 0 && flag < 0.6 ? Math.sin(flag * 34) * 5 * (1 - flag / 0.6) : 0;
      return <div key={i} className="rc-rpm-tile" style={{left: x - RISKS.s / 2, top: RISKS.y - RISKS.s / 2, width: RISKS.s, height: RISKS.s, opacity: clamp(since / 0.12),
        transform: `translateX(${shake.toFixed(2)}px) scale(${pop(since)})`, '--rpm-hot': hot.toFixed(3)}}>
        {ICON.person}
        {flag > 0 ? <b style={{transform: `scale(${spring(flag / 0.5).toFixed(4)})`}}>{ICON.bang}</b> : null}
      </div>;
    })}
    {/* the law: a gavel on a navy disc, red rings beating out of it */}
    {law > 0 && <>
      {[0, 0.45].map(d => { const b = law - 0.15 - d, p = clamp(b / 1.1); return b > 0 && p < 1
        ? <i key={d} className="rc-rpm-beat" style={{left: L.x - L.r, top: L.y - L.r, width: 2 * L.r, height: 2 * L.r, opacity: (0.6 * (1 - p)).toFixed(3), transform: `scale(${(1 + 0.75 * p).toFixed(4)})`}}/> : null; })}
      <div className="rc-rpm-law" style={{left: L.x - L.r, top: L.y - L.r, width: 2 * L.r, height: 2 * L.r, opacity: clamp(law / 0.12), transform: `scale(${pop(law)}) rotate(${(law < 0.7 ? Math.sin(law * 18) * 9 * (1 - law / 0.7) : 0).toFixed(2)}deg)`}}>{ICON.gavel}</div>
    </>}
    {/* the cost: a bill whose bars grow, the last one red, an arrow up on its corner */}
    {cost > 0 && <div className="rc-rpm-cost" style={{left: C.x - C.w / 2, top: C.y - C.h / 2, width: C.w, height: C.h, opacity: clamp(cost / 0.12), transform: `scale(${pop(cost)})`}}>
      {[0.34, 0.52, 0.74, 1].map((h, i) => <i key={i} className={i === 3 ? 'is-hot' : ''} style={{height: `${(h * 100 * inOut(clamp((cost - 0.15 - i * 0.14) / 0.5))).toFixed(2)}%`}}/>)}
      {cost > 0.75 ? <b style={{transform: `scale(${spring((cost - 0.75) / 0.5).toFixed(4)})`}}>{ICON.up}</b> : null}
    </div>}
  </div>;
}

// ---- 2 · the risks found and resolved early ----
// [the risk, its middle (stage px), its turn (degrees), its tone, where the lens's beam is when it finds it (degrees from 12 o'clock, clockwise, going on past 360)], in the
// order the beam finds them: clockwise from the upper left. Clear of the lens, of its ring and of the words under
export const EARLY = [
  ['Discrimination', 346, 150, -6, 'white', 296], ['Harassment', 1252, 146, 5, 'navy', 423], ['Retaliation', 1304, 380, -4, 'white', 449],
  ['Wage Disputes', 1226, 598, -5, 'soft', 478], ['Unsafe Conditions', 372, 592, 6, 'navy', 603], ['Unfair Treatment', 292, 372, 4, 'soft', 630],
];
const BEAM = {r: 560, wide: 46};
// `sc`: {from, hub, pills: [a second a risk], finds: [the same], checks: [the same], clock, push, out} (the plan's seconds)
export function MotionEarly({sc, t}) {
  if (t < sc.from || t > sc.out) return null;
  const into = clamp((t - sc.push) / 0.3), hub = spring((t - sc.hub) / 0.7);                    // (the camera goes into the lens: what is drawn on it goes)
  const closed = clamp((t - sc.checks[0]) / (sc.checks.at(-1) + 0.35 - sc.checks[0])), R = HUB.r + 20, C = 2 * Math.PI * R;
  // the beam: where it points at `t` (it is on each risk at the second it finds it), and how much of it is seen
  const F = sc.finds, last = F.length - 1;
  let angle = EARLY[0][5] - 50 * clamp((F[0] - t) / 0.4);
  for (let i = 0; i < last; i++) if (t >= F[i]) angle = mix(EARLY[i][5], EARLY[i + 1][5], clamp((t - F[i]) / (F[i + 1] - F[i])));
  if (t > F[last]) angle = EARLY[last][5] + 40 * clamp((t - F[last]) / 0.35);
  const beam = clamp((t - F[0] + 0.4) / 0.25) * (1 - clamp((t - F[last] - 0.1) / 0.3)), tick = clamp((t - sc.clock) / 0.3), hand = inOut(clamp((t - sc.clock - 0.1) / 0.6));
  return <div className="rc-rpm-scene" data-cut-part="Risks resolved early">
    {beam > 0.001 && <i className="rc-rpm-beam" style={{left: HUB.x - BEAM.r, top: HUB.y - BEAM.r, width: 2 * BEAM.r, height: 2 * BEAM.r, opacity: (beam * (1 - into)).toFixed(3),
      background: `conic-gradient(from ${(angle - BEAM.wide).toFixed(2)}deg, rgb(18 113 183 / 0) 0deg, rgb(18 113 183 / .3) ${BEAM.wide}deg, rgb(18 113 183 / 0) ${BEAM.wide + 0.6}deg)`}}/>}
    {/* the ring round the lens: it closes, green, as the risks are resolved */}
    <svg className="rc-rpm-ring" viewBox="0 0 1600 900" aria-hidden="true" style={{opacity: clamp((t - sc.hub - 0.2) / 0.3) * (1 - into)}}>
      <circle cx={HUB.x} cy={HUB.y} r={R}/>
      <circle className="is-on" cx={HUB.x} cy={HUB.y} r={R} transform={`rotate(-90 ${HUB.x} ${HUB.y})`} strokeDasharray={C.toFixed(2)} strokeDashoffset={(C * (1 - inOut(closed))).toFixed(2)}/>
    </svg>
    {EARLY.map(([name, x, y, turn, tone], i) => {
      const since = t - sc.pills[i];
      if (since <= 0) return null;
      const p = spring(since / 0.6), k = 0.3 + 0.7 * p, found = t - sc.finds[i], ok = t - sc.checks[i], seen = clamp(found / 0.2);
      return <div key={name} className="rc-rpm-risk" data-cut-part={`Risk ${name}`} style={{left: mix(HUB.x, x, k), top: mix(HUB.y, y, k), opacity: clamp(since / 0.12),
        transform: `translate(-50%, -50%) rotate(${(turn + (1 - p) * 14).toFixed(2)}deg) scale(${(mix(0.4, 1, p) * (found > 0 && found < 0.35 ? 1 + 0.07 * Math.sin((found / 0.35) * Math.PI) : 1)).toFixed(4)})`}}>
        <div className={`rc-rpm-pill is-${tone}${found > 0 ? '' : ' is-ghost'}${ok > 0 ? ' is-ok' : ''}`} style={{'--rpm-seen': seen.toFixed(3)}}>
          <em>{ok > 0 ? ICON.check : found > 0 ? ICON.bang : ICON.ask}</em><span>{name}</span>
        </div>
      </div>;
    })}
    {/* the lens: a flat disc of the brand's blue, a magnifier on it, then a clock whose hand has hardly moved; the camera goes into it and its blue is the next backdrop */}
    <div className="rc-rpm-hub" data-cut-part="Lens" style={{left: HUB.x - HUB.r, top: HUB.y - HUB.r, width: 2 * HUB.r, height: 2 * HUB.r, opacity: clamp((t - sc.hub) / 0.12), transform: `scale(${mix(0.3, 1, hub).toFixed(4)})`}}>
      <span style={{opacity: (1 - tick) * (1 - into)}}>{ICON.lens}</span>
      {tick > 0.001 && <span style={{opacity: tick * (1 - into)}}><svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="8.6" fill="none" stroke="currentColor" strokeWidth="2.1"/>
        <path d="M12 12V7" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" transform={`rotate(${(48 * hand).toFixed(2)} 12 12)`}/>
        <path d="M12 12h0" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
        <path d="M12 3.4a8.6 8.6 0 0 1 6.4 2.85" fill="none" stroke="#ffd400" strokeWidth="2.6" strokeLinecap="round" pathLength="1" strokeDasharray="1" strokeDashoffset={(1 - hand).toFixed(3)}/>
      </svg></span>}
    </div>
  </div>;
}

// ---- 3 · the records kept: liability and insurance costs come down; a false accusation breaks on them ----
// the hand of cards (their middles, their turn), a card's size; the two meters (their middles, the track's top and height); the shield before the records; the accusation's
// way: where it comes from, where it hits, where it lies afterwards (stage px)
export const KEPT = {
  cards: [['06/23/2026', 171, 398, -5], ['07/23/2026', 407, 382, -2], ['08/23/2026', 643, 382, 2], ['09/23/2026', 879, 398, 5]], w: 222, h: 280,
  meters: [['Liability', 1180], ['Insurance Costs', 1410]], top: 202, tall: 330, wide: 104, levels: [0.84, 0.3],
  shield: {x: 1085, y: 386, s: 200}, claim: {from: [1660, 170], hit: [1217, 360], rest: [1360, 640], w: 250, h: 150},
};
// `sc`: {from, cards: [a second a record], gauges, down: [a second a meter], claim, hit, out, gone}
export function MotionRecords({sc, t}) {
  if (t < sc.from || t > sc.gone) return null;
  const K = KEPT, away = 1 - clamp((t - sc.out) / 0.3), meters = clamp((t - sc.gauges) / 0.3) * (1 - clamp((t - sc.claim + 0.5) / 0.3));
  const lit = clamp((t - sc.hit + 0.35) / 0.25), guard = t - (sc.claim + 0.15), flown = clamp((t - sc.claim) / (sc.hit - sc.claim)), after = t - sc.hit, C = K.claim;
  // the accusation: in from the right, faster and faster; it hits the shield, is thrown back and falls, gray, a line struck through it
  const fall = clamp(after / 0.75), fe = fall * fall;
  const cx = after <= 0 ? mix(C.from[0], C.hit[0], flown * flown) : mix(C.hit[0], C.rest[0], 1 - (1 - fall) ** 2), cy = after <= 0 ? mix(C.from[1], C.hit[1], flown * flown) : mix(C.hit[1], C.rest[1], fe) - 70 * Math.sin(fall * Math.PI);
  const turn = after <= 0 ? -8 : -8 + 34 * fall, dead = clamp(after / 0.3);
  return <div className="rc-rpm-scene" data-cut-part="Records kept" style={{opacity: away.toFixed(3)}}>
    {/* the records: a hand of cards, Taskmaverick's mark, what it is, its date, its resolution */}
    {K.cards.map(([date, x, y, tilt], i) => {
      const since = t - sc.cards[i];
      if (since <= 0) return null;
      const p = spring(since / 0.65);
      return <div key={date} className="rc-rpm-rec" data-cut-part={`Record ${date}`} style={{left: x - K.w / 2, top: y - K.h / 2 + (1 - p) * 40, width: K.w, height: K.h, zIndex: 1 + i, opacity: clamp(since / 0.12),
        transform: `rotate(${(tilt + (1 - p) * -8).toFixed(2)}deg) scale(${mix(0.6, 1, p).toFixed(4)})`, '--rpm-lit': lit.toFixed(3)}}>
        <header><Img src="/mission-logo.png" alt=""/><b>Survey</b></header>
        <strong>Discrimination Survey</strong>
        <time>{date}</time>
        <em>{ICON.check}{i === 3 ? 'Resolved' : 'No Violation'}</em>
      </div>;
    })}
    {/* the meters: each comes down as its words are said, red to green */}
    {meters > 0.001 && K.meters.map(([name, x], i) => {
      const d = inOut(clamp((t - sc.down[i]) / 0.9)), level = mix(K.levels[0], K.levels[1], d), since = t - sc.gauges - i * 0.12;
      if (since <= 0) return null;
      return <div key={name} className="rc-rpm-meter" data-cut-part={`Meter ${name}`} style={{left: x - 150, top: K.top, width: 300, opacity: (meters * clamp(since / 0.12)).toFixed(3), transform: `scale(${pop(since)})`}}>
        <div className="rc-rpm-track" style={{width: K.wide, height: K.tall}}><i style={{height: `${(level * 100).toFixed(2)}%`, '--rpm-good': d.toFixed(3)}}/></div>
        <b>{name}</b>
        {t > sc.down[i] + 0.1 ? <u style={{transform: `scale(${spring((t - sc.down[i] - 0.1) / 0.5).toFixed(4)})`}}>{ICON.down}</u> : null}
      </div>;
    })}
    {/* the shield before the records, and the false accusation that breaks on it */}
    {guard > 0 && <div className="rc-rpm-guard" style={{left: K.shield.x - K.shield.s / 2, top: K.shield.y - K.shield.s / 2, width: K.shield.s, height: K.shield.s, opacity: clamp(guard / 0.12),
      transform: `scale(${(Number(pop(guard, 0.7)) * (after > 0 && after < 0.4 ? 1 + 0.1 * Math.sin((after / 0.4) * Math.PI) : 1)).toFixed(4)})`}}>{ICON.shield}</div>}
    {t > sc.claim && <div className={`rc-rpm-claim${after > 0 ? ' is-dead' : ''}`} data-cut-part="False accusation" style={{left: cx - C.w / 2, top: cy - C.h / 2, width: C.w, height: C.h, opacity: clamp((t - sc.claim) / 0.15),
      transform: `rotate(${turn.toFixed(2)}deg)`, '--rpm-dead': dead.toFixed(3)}}>
      <em>{ICON.bang}</em><span><i/><i/><i/></span>
      {after > 0.05 ? <s style={{transform: `rotate(-14deg) scaleX(${clamp((after - 0.05) / 0.3).toFixed(3)})`}}/> : null}
    </div>}
    {after > 0 && after < 0.5 ? [0, 1, 2, 3, 4].map(i => { const a = (-60 + i * 30) * Math.PI / 180, p = after / 0.5, d = 30 + 70 * p;
      return <i key={i} className="rc-rpm-spark" style={{left: C.hit[0] - 60 + Math.cos(a) * d * 0.4 + 40, top: C.hit[1] + Math.sin(a) * d, opacity: (1 - p).toFixed(3), transform: `rotate(${(a * 180 / Math.PI).toFixed(1)}deg) scaleX(${(1 - 0.5 * p).toFixed(3)})`}}/>; }) : null}
  </div>;
}

// ---- 4 · the protection: training and detection come together, then part to the shield's two sides; what comes at it breaks; the team under it ----
// (the coordinator, 2026-12-05: "make it a scene: the two things that joined stay round the shield with the film's own numbers (his HR trainings, the surveys on record),
// the two claims that break on it readable as what they are, the team under it as now; bigger, using the room; something happening at each part of the long sentence")
// the two cards (`near`: where each stands while the two are side by side, a plus between them; `x`: its place at the shield's side; both their middles), each with the
// film's own count: Ben R's two HR lessons (the report's), the four monthly surveys on record (the plan's `MONTHS`); the shield between them (`edge`: half its width as
// drawn); what comes at it, by name: down from the top between the cards (`from`), onto the shield's shoulder (`hit`), down its face to under it (`rest`); the team (stage px)
export const GUARD = {
  shield: {x: 800, y: 392, s: 400, edge: 124}, y: 392, w: 510, h: 310, up: 48, // (`up`: the row goes up this far as the team comes under it)
  cards: [
    {name: 'HR Training', icon: 'lesson', near: 509, x: 295, n: 2, unit: 'Lessons Completed', rows: ['Respect In The Workplace', 'Harassment Prevention'], grid: false},
    {name: 'HR Risk Detection', icon: 'survey', near: 1091, x: 1305, n: MONTHS.length, unit: 'Surveys On Record', rows: MONTHS, grid: true},
  ],
  claims: [{name: 'Lawsuit', icon: 'gavel', w: 228, from: [600, -70], hit: [705, 262], rest: [700, 590]}, {name: 'False Accusation', icon: 'bang', w: 338, from: [1000, -70], hit: [880, 262], rest: [870, 590]}],
  team: {y: 664, s: 108, gap: 160, who: ['leo', 'ben', 'dan', 'anna', 'carla']}};
// `sc`: {from, cards: [a second a card: it comes in], counts: [the second each one's count runs], join, hits: [a second a claim], team: [a second a person], out, gone}
export function MotionShield({sc, t}) {
  if (t < sc.from || t > sc.gone) return null;
  const G = GUARD, S = G.shield, away = 1 - clamp((t - sc.out) / 0.4), part = inOut(clamp((t - sc.join) / 0.6)), up = t - (sc.join + 0.2), plus = t - (sc.cards[1] + 0.5);
  const knock = sc.hits.reduce((v, at) => { const a = t - at; return a > 0 && a < 0.4 ? v + 0.07 * Math.sin((a / 0.4) * Math.PI) : v; }, 0);
  const lift = -G.up * inOut(clamp((t - (sc.team[0] - 0.4)) / 0.5)); // (the claims have gone by then: the plan keeps the team after them)
  const xOf = (c, i) => mix(mix(i ? 1900 : -300, c.near, spring(clamp((t - sc.cards[i]) / 0.75))), c.x, part);
  return <div className="rc-rpm-scene" data-cut-part="Protection" style={{opacity: away.toFixed(3)}}>
    <div className="rc-rpm-row" style={{transform: lift ? `translateY(${lift.toFixed(2)}px)` : undefined}}>
    {/* "provides an effective protection": the two part, a line from each to the shield that stands between them */}
    {up > 0.1 && G.cards.map((c, i) => {
      const from = xOf(c, i) + (i ? -1 : 1) * (G.w / 2 - 6), to = S.x + (i ? 1 : -1) * S.edge;
      return <i key={c.name} className="rc-rpm-link" style={{left: Math.min(from, to), width: Math.max(0, Math.abs(to - from)), top: G.y - 4, opacity: clamp((up - 0.1) / 0.2).toFixed(3)}}/>;
    })}
    {/* "combining": the two come in from their sides and stand side by side, a plus between them; "HR training" / "HR risk detection": each one's count runs, its rows tick */}
    {G.cards.map((c, i) => {
      const since = t - sc.cards[i];
      if (since <= 0) return null;
      const cnt = t - sc.counts[i], n = cnt <= 0 ? 0 : Math.min(c.n, 1 + Math.floor(cnt / 0.2)), beat = cnt > 0 && cnt < c.n * 0.2 ? 1 + 0.12 * Math.sin(clamp((cnt % 0.2) / 0.2) * Math.PI) : 1;
      return <div key={c.name} className="rc-rpm-side" data-cut-part={c.name} style={{left: xOf(c, i) - G.w / 2, top: G.y - G.h / 2, width: G.w, height: G.h, opacity: clamp(since / 0.15).toFixed(3)}}>
        <header><em>{ICON[c.icon]}</em><b>{c.name}</b><Img src="/mission-logo.png" alt=""/></header>
        <div className="rc-rpm-side-num"><strong style={beat !== 1 ? {transform: `scale(${beat.toFixed(4)})`} : undefined}>{n}</strong><span>{c.unit}</span></div>
        <div className={`rc-rpm-side-rows${c.grid ? ' is-grid' : ''}`}>{c.rows.map((row, k) => <span key={row} className={k < n ? 'is-lit' : undefined}><i>{k < n ? ICON.check : null}</i>{row}</span>)}</div>
      </div>;
    })}
    {plus > 0 && part < 1 ? <b className="rc-rpm-plus" style={{left: S.x - 30, top: G.y - 30, opacity: (clamp(plus / 0.12) * (1 - clamp((t - sc.join) / 0.2))).toFixed(3), transform: `scale(${pop(plus, 0.5)})`}}>+</b> : null}
    {up > 0 && <div className="rc-rpm-shield" data-cut-part="Shield" style={{left: S.x - S.s / 2, top: S.y - S.s / 2, width: S.s, height: S.s, opacity: clamp(up / 0.15),
      transform: `scale(${(mix(0.3, 1, spring(clamp(up / 0.8))) * (1 + knock)).toFixed(4)})`}}>{ICON.shield}</div>}
    </div>
    {/* "against legal liability": what comes at it, by name, down from the top between the two; each stays on the shield long enough to be read, breaks (gray, struck),
        slides down its face and is gone under it */}
    {G.claims.map((b, i) => {
      const a = t - sc.hits[i], fly = clamp((a + 0.7) / 0.7);
      if (a < -0.7 || a > 1.4) return null;
      const fall = clamp((a - 0.25) / 0.8), x = a <= 0 ? mix(b.from[0], b.hit[0], 1 - (1 - fly) ** 2) : mix(b.hit[0], b.rest[0], fall), y = a <= 0 ? mix(b.from[1], b.hit[1], fly * fly) : mix(b.hit[1], b.rest[1], fall * fall);
      const turn = (i ? -1 : 1) * (a <= 0 ? 14 : 14 - 20 * fall);
      return <div key={b.name} className="rc-rpm-tag" data-cut-part={b.name} style={{left: x - b.w / 2, top: y - 34, width: b.w, opacity: (clamp((a + 0.7) / 0.12) * (1 - clamp((a - 0.95) / 0.4))).toFixed(3), transform: `rotate(${turn.toFixed(2)}deg)`, '--rpm-dead': clamp((a - 0.1) / 0.25).toFixed(3)}}>
        <em>{ICON[b.icon]}</em><b>{b.name}</b>
        {a > 0.12 ? <s style={{transform: `scaleX(${clamp((a - 0.12) / 0.25).toFixed(3)})`}}/> : null}
      </div>;
    })}
    {sc.hits.map((at, i) => { const a = t - at, b = G.claims[i], cx = b.hit[0] + (i ? -50 : 50), cy = b.hit[1] + 34;
      return a > 0 && a < 0.5 ? [0, 1, 2, 3].map(k => { const ang = ((i ? -55 : 235) + (k - 1.5) * 30) * Math.PI / 180, q = a / 0.5, d = 30 + 70 * q;
        return <i key={`${i}-${k}`} className="rc-rpm-spark" style={{left: cx + Math.cos(ang) * d, top: cy + Math.sin(ang) * d, opacity: (1 - q).toFixed(3), transform: `rotate(${(ang * 180 / Math.PI).toFixed(1)}deg) scaleX(${(1 - 0.5 * q).toFixed(3)})`}}/>; }) : null; })}
    {/* "a commitment to a clean work environment": the team under it, a person at a time, a green check on each */}
    {G.team.who.map((who, i) => {
      const since = t - sc.team[i], x = S.x + (i - (G.team.who.length - 1) / 2) * G.team.gap;
      if (since <= 0) return null;
      return <div key={who} className="rc-rpm-mate" style={{left: x - G.team.s / 2, top: G.team.y - G.team.s / 2, width: G.team.s, height: G.team.s, opacity: clamp(since / 0.12), transform: `scale(${pop(since)})`}}>
        <Img src={AVATAR[who]} alt=""/>
        {since > 0.3 ? <b style={{transform: `scale(${spring(clamp((since - 0.3) / 0.5)).toFixed(4)})`}}>{ICON.check}</b> : null}
      </div>;
    })}
  </div>;
}
