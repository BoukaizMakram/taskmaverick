'use client';
// AUDITING EFFECTIVELY IN THE MOTION LOOK: its four scenes that are not the product (the user, 2026-12-04: "work on Auditing Effectively now on same style, following same
// rules, do motion design graphics, and also follow ceo's notes"; Training Innovation's Variation 7 is the model, lib/remotion/motionCore.mjs; of that look's first version,
// the film on new backdrops, the user had said "I want this variation to be different totally like the video I sent", so the scenes are its own here too, in the pile's
// language: components/remotion/MicroTrainingMotion.jsx, WorkflowMotion.jsx).
//   1 · THE AUDITS THAT TIME LEAVES BEHIND, round the opening title ("Important Audits should never be forgotten or ignored"; NO WORDS: a title alone in the middle gets a
//       drawing of what it says round it, the user's rule of 2026-12-03): five audits pop over the title; under it a line of time, a mark where each is due; a yellow "now"
//       goes along the line as the title is read, and each audit it passes is left behind: IGNORED (a red bell rings on it, nobody comes) or FORGOTTEN (it fades to a ghost)
//   2 · THE AUDITS DONE ON TIME ("Auditing should be performed on time, to maintain the highest standards"; every other telling types this line as a title in the middle): a
//       blue disc pops in the middle; six audits fly out of it, each with its day; "on time": each gets its green check, one after the other, a green ring closing round
//       the disc; "highest standards": five stars, one after the other, over the disc. THE CAMERA GOES INTO THE DISC until it is the whole picture: its blue is the next
//       scene's backdrop (the plan's camera)
//   3 · THE GEOFENCE ON A MAP ("Each Audit can be geofenced to ensure that it can only be performed where intended", "Geofencing prevents the evidence collected from being
//       attributed to the wrong location": no old film has a geofence): the opened mission stays at the left, a map pops at its right; "geofenced": Ben R's pin on a street,
//       the North Building's fence drawn round it; he walks to the building and is inside its fence at "where intended": the fence turns green, a check. "evidence": his
//       photo, then his video, go from him to the building and are pinned on it; "wrong location": the same proof tried on the other building, refused in red
//   4 · THE FOLLOW-UP ON A CALENDAR ("Once the corrective Mission is performed, a follow-up Audit can be automatically scheduled", "Or ... re-scheduled, based on a set grace
//       period"): at the tree's right, two weeks; "performed": the corrective mission's day checked; "follow-up": the audit pops a week later (Taskmaverick's own mark),
//       its day lit at "scheduled"; "re-scheduled": it glides on three days, the days it passes lit one after the other
// All four are placed by the clock from the plan's beats (`look.motion.scenes`: lib/remotion/auditingWebCut.mjs `motionScenes`). Classes: .rc-aem-* (AuditingWebMotion.css).
import {Fragment} from 'react';
import {Img} from 'remotion';
import {clamp, mix} from '@/lib/remotion/cutCore.mjs';
import {inOut, spring} from '@/lib/remotion/motionCore.mjs';
import {HUB, NORTH} from '@/lib/remotion/auditingWebCut.mjs';
import {AVATAR} from '../sections/parts';
import './AuditingWebMotion.css';

const ICON = {
  audit: <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8.6 3.2h6.8v3.2H8.6z" fill="currentColor"/><rect x="4.9" y="4.8" width="14.2" height="16.2" rx="2.4" fill="none" stroke="currentColor" strokeWidth="1.9"/><path d="M8.5 13.6l2.5 2.5 4.6-5.2" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  bell: <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.4a5.3 5.3 0 0 0-5.3 5.3v3.7L4.9 15.7v1.1h14.2v-1.1l-1.8-3.3V8.7A5.3 5.3 0 0 0 12 3.4zM9.8 18.4a2.2 2.2 0 0 0 4.4 0z" fill="currentColor"/></svg>,
  check: <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 12.5l4 4 8-9" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  cross: <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 7l10 10M17 7L7 17" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round"/></svg>,
  star: <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.8l2.75 5.9 6.45.75-4.78 4.4 1.28 6.37L12 17.05l-5.7 3.17 1.28-6.37L2.8 9.45l6.45-.75z"/></svg>,
  building: <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5.4 20.6V4.6h8.8v16M14.2 9.6h4.6v11M3.6 20.6h16.8" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"/><path d="M8.2 8.2h3.2M8.2 11.8h3.2M8.2 15.4h3.2" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round"/></svg>,
  pin: <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-6.5-6.2-6.5-11.2a6.5 6.5 0 0 1 13 0C18.5 14.8 12 21 12 21z" fill="currentColor"/><circle cx="12" cy="9.8" r="2.4" fill="#fff"/></svg>,
  play: <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6.8v10.4l8.4-5.2z" fill="currentColor"/></svg>,
};

// ---- 1 · the audits that time leaves behind (round the opening title; no words) ----
// five audits over the title, the line of time under it (stage px)
export const MISSED = {xs: [480, 640, 800, 960, 1120], y: 196, s: 108, line: 668};
// `sc`: {tiles: [a second an audit pops], go, end (the yellow "now" from the line's start to its end), out}
export function MotionMissed({sc, t}) {
  if (t > sc.out + 0.35) return null;
  const away = 1 - clamp((t - sc.out) / 0.3), x0 = MISSED.xs[0] - 96, x1 = MISSED.xs.at(-1) + 96, run = clamp((t - sc.go) / (sc.end - sc.go)), drawn = clamp((t - 0.15) / 0.5);
  return <div className="rc-aem-scene" data-cut-part="Audits left behind" style={{opacity: away.toFixed(3)}}>
    <i className="rc-aem-time" style={{left: x0, top: MISSED.line - 3, width: (x1 - x0) * drawn}}/>
    {MISSED.xs.map((x, i) => {
      const since = t - sc.tiles[i];
      if (since <= 0) return null;
      // the second "now" passes it: from then it is late. One in two is forgotten (a ghost), the others ignored (a bell rings on it, then it grays)
      const pass = sc.go + ((x - x0) / (x1 - x0)) * (sc.end - sc.go), late = clamp((t - pass) / 0.3), forgot = i % 2 === 1, rung = t - pass;
      const ring = !forgot && rung > 0 && rung < 1.1 ? Math.sin(rung * 26) * 17 * (1 - rung / 1.1) : 0;
      return <Fragment key={i}>
        <div className={`rc-aem-tile ${forgot ? 'is-forgot' : 'is-ignored'}`} style={{left: x - MISSED.s / 2, top: MISSED.y - MISSED.s / 2 + (forgot ? 12 * late : 0), width: MISSED.s, height: MISSED.s,
          opacity: clamp(since / 0.12), transform: `scale(${mix(0.4, 1, spring(since / 0.6)).toFixed(4)})`, '--aem-late': late.toFixed(3)}}>
          {ICON.audit}
          {!forgot && rung > 0 ? <b style={{transform: `scale(${spring(rung / 0.5).toFixed(4)}) rotate(${ring.toFixed(2)}deg)`}}>{ICON.bell}</b> : null}
        </div>
        <i className="rc-aem-due" style={{left: x - 9, top: MISSED.line - 9, opacity: clamp((t - 0.3 - i * 0.07) / 0.2), '--aem-late': late.toFixed(3)}}/>
      </Fragment>;
    })}
    <i className="rc-aem-now" style={{left: mix(x0, x1, run) - 15, top: MISSED.line - 15, opacity: clamp((t - sc.go + 0.25) / 0.2)}}/>
  </div>;
}

// ---- 2 · the audits done on time ----
// [the audit, its day, its middle (stage px), its turn (degrees), its tone], in the order they fly out of the disc. Clear of the disc, of the stars over it and of the words under
export const ON_TIME = [
  ['Fire Safety Audit', 'Mon', 346, 150, -6, 'white'], ['Building Audit', 'Tue', 1252, 146, 5, 'navy'], ['Storage Audit', 'Wed', 292, 372, 4, 'soft'],
  ['Equipment Audit', 'Thu', 1304, 380, -4, 'white'], ['Cleanliness Audit', 'Fri', 372, 592, 6, 'navy'], ['Safety Walk', 'Sat', 1226, 598, -5, 'soft'],
];
const STARS = {r: 192, at: [-58, -29, 0, 29, 58], s: 60}; // the stars: an arc over the disc (degrees from 12 o'clock)
// `sc`: {from, hub, pills: [a second an audit], checks: [the same], stars: [a second a star], push, out} (the plan's seconds)
export function MotionOnTime({sc, t}) {
  if (t < sc.from || t > sc.out) return null;
  const into = clamp((t - sc.push) / 0.3), hub = spring((t - sc.hub) / 0.7);                    // (the camera goes into the disc: what is drawn on it goes)
  const closed = clamp((t - sc.checks[0]) / (sc.checks.at(-1) + 0.35 - sc.checks[0])), R = HUB.r + 20, C = 2 * Math.PI * R;
  return <div className="rc-aem-scene" data-cut-part="Audits done on time">
    {/* the ring round the disc: it closes, green, as the audits are checked */}
    <svg className="rc-aem-ring" viewBox="0 0 1600 900" aria-hidden="true" style={{opacity: clamp((t - sc.hub - 0.2) / 0.3) * (1 - into)}}>
      <circle cx={HUB.x} cy={HUB.y} r={R}/>
      <circle className="is-on" cx={HUB.x} cy={HUB.y} r={R} transform={`rotate(-90 ${HUB.x} ${HUB.y})`} strokeDasharray={C.toFixed(2)} strokeDashoffset={(C * (1 - inOut(closed))).toFixed(2)}/>
    </svg>
    {ON_TIME.map(([name, day, x, y, turn, tone], i) => {
      const since = t - sc.pills[i];
      if (since <= 0) return null;
      const p = spring(since / 0.6), k = 0.3 + 0.7 * p, ok = t - sc.checks[i];
      return <div key={name} className="rc-aem-audit" data-cut-part={`Audit ${name}`} style={{left: mix(HUB.x, x, k), top: mix(HUB.y, y, k), opacity: clamp(since / 0.12),
        transform: `translate(-50%, -50%) rotate(${(turn + (1 - p) * 14).toFixed(2)}deg) scale(${mix(0.4, 1, p).toFixed(4)})`}}>
        <div className={`rc-aem-pill is-${tone}`}><em>{ICON.audit}</em><span>{name}</span><u>{day}</u></div>
        {ok > 0 ? <b className="rc-aem-ok" style={{transform: `scale(${spring(ok / 0.5).toFixed(4)})`}}>{ICON.check}</b> : null}
      </div>;
    })}
    {STARS.at.map((a, i) => {
      const since = t - sc.stars[i], rad = (a * Math.PI) / 180;
      if (since <= 0) return null;
      return <i key={a} className="rc-aem-star" style={{left: HUB.x + STARS.r * Math.sin(rad) - STARS.s / 2, top: HUB.y - STARS.r * Math.cos(rad) - STARS.s / 2, width: STARS.s, height: STARS.s,
        transform: `rotate(${(a * 0.45 + (1 - spring(since / 0.6)) * -40).toFixed(2)}deg) scale(${spring(since / 0.55).toFixed(4)})`}}>{ICON.star}</i>;
    })}
    {/* the disc: a flat disc of the brand's blue, an audit on it; the camera goes into it and its blue is the next backdrop */}
    <div className="rc-aem-hub" data-cut-part="Audit disc" style={{left: HUB.x - HUB.r, top: HUB.y - HUB.r, width: 2 * HUB.r, height: 2 * HUB.r, opacity: clamp((t - sc.hub) / 0.12), transform: `scale(${mix(0.3, 1, hub).toFixed(4)})`}}>
      <span style={{opacity: 1 - into}}>{ICON.audit}</span>
    </div>
  </div>;
}

// ---- 3 · the geofence on a map ----
// the map at the mission's right (stage px), and what is on it (its own px): the streets' middles, the two buildings, the fence round the right one, Ben R's way to it
export const GEO = {x: 803, y: 48, w: 730, h: 570,
  streets: ['M0 104H730', 'M0 470H730', 'M236 0V570', 'M660 0V570'],
  blocks: [[22, 20, 184, 54], [22, 386, 184, 54], [22, 500, 184, 54], [268, 500, 170, 54], [458, 500, 172, 54], [690, 134, 60, 306], [690, 20, 60, 54], [690, 500, 60, 54]],
  park: [268, 20, 362, 54],
  north: {x: 352, y: 196, w: 196, h: 150, name: NORTH.place}, south: {x: 44, y: 184, w: 150, h: 124, name: 'South Building'},
  fence: {x: 450, y: 280, r: 150},
  way: [[70, 470], [236, 470], [236, 290], [340, 290]], inside: 0.72,   // (his walk: he is inside the fence at this share of its time, eased)
  slots: [{x: 432, y: 234, turn: -5}, {x: 512, y: 252, turn: 4}], thumb: {w: 92, h: 62}};
const WAY_LEN = GEO.way.slice(1).map((p, i) => Math.hypot(p[0] - GEO.way[i][0], p[1] - GEO.way[i][1])), WAY_ALL = WAY_LEN.reduce((a, b) => a + b, 0);
// where he is, `p` (0 to 1) of the way along it
function along(p) {
  let left = clamp(p) * WAY_ALL;
  for (let i = 0; i < WAY_LEN.length; i++) {
    if (left <= WAY_LEN[i] || i === WAY_LEN.length - 1) { const k = clamp(left / WAY_LEN[i]); return [mix(GEO.way[i][0], GEO.way[i + 1][0], k), mix(GEO.way[i][1], GEO.way[i + 1][1], k)]; }
    left -= WAY_LEN[i];
  }
  return GEO.way.at(-1);
}
const Block = ({b, className}) => <i className={className} style={{left: b[0], top: b[1], width: b[2], height: b[3]}}/>;
// `sc`: {from, pin, walk, ok, thumbs: [the photo, the video], wrong, out, gone} (the plan's seconds)
export function MotionGeofence({sc, t}) {
  if (t < sc.from || t > sc.gone) return null;
  const pop = spring((t - sc.from) / 0.7), away = clamp((t - sc.out) / 0.3), ok = clamp((t - sc.ok) / 0.3), F = GEO.fence, T = GEO.thumb;
  const walkEnd = sc.walk + (sc.ok - sc.walk) / GEO.inside, walked = inOut(clamp((t - sc.walk) / (walkEnd - sc.walk))), [px, py] = along(walked), moving = walked > 0.001 && walked < 0.999;
  const pinIn = spring((t - sc.pin) / 0.55), fence = spring((t - sc.pin - 0.1) / 0.7), bob = moving ? Math.abs(Math.sin((t - sc.walk) * 9)) * 5 : 0;
  // the radar while he is located: a ring growing out of him, until he is inside
  const radar = t >= sc.pin && ok < 1 ? ((((t - sc.pin) * 0.9) % 1) + 1) % 1 : null;
  const media = [{src: NORTH.shot.src, video: false}, {src: NORTH.film.poster, video: true}];
  // the proof tried on the wrong building: a dashed line to it, a ghost of the photo going along it, then refused (a red cross on the building), and it all goes
  const tried = clamp((t - sc.wrong) / 0.45), refused = spring((t - sc.wrong - 0.35) / 0.5), tryOut = clamp((t - sc.wrong - 1.0) / 0.3), S = GEO.south;
  const from = [GEO.way.at(-1)[0], GEO.way.at(-1)[1] - 34], to = [S.x + S.w - 6, S.y + S.h / 2];
  return <div className="rc-aem-map" data-cut-part="Geofence map" style={{left: GEO.x, top: GEO.y, width: GEO.w, height: GEO.h, opacity: clamp((t - sc.from) / 0.15) * (1 - away),
    transform: `translateY(${(-16 * away).toFixed(2)}px) scale(${(mix(0.86, 1, pop) * (1 - 0.04 * away)).toFixed(4)})`}}>
    <div className="rc-aem-land">
      {GEO.blocks.map((b, i) => <Block key={i} b={b} className="rc-aem-block"/>)}
      <Block b={GEO.park} className="rc-aem-block is-park"/>
      <svg className="rc-aem-streets" viewBox={`0 0 ${GEO.w} ${GEO.h}`} aria-hidden="true">{GEO.streets.map(d => <path key={d} d={d}/>)}{GEO.streets.map(d => <path key={`${d}-mid`} className="is-mid" d={d}/>)}</svg>
      {/* the fence: drawn round the building as his pin comes; blue while he is outside, green once he is in */}
      <svg className={`rc-aem-fence${ok > 0.5 ? ' is-in' : ''}`} viewBox={`0 0 ${GEO.w} ${GEO.h}`} aria-hidden="true" style={{opacity: clamp((t - sc.pin - 0.1) / 0.25)}}>
        <circle cx={F.x} cy={F.y} r={(F.r * mix(0.8, 1, fence)).toFixed(2)}/>
      </svg>
      {[['north', GEO.north], ['south', S]].map(([id, b]) => <Fragment key={id}>
        <div className={`rc-aem-build is-${id}`} style={{left: b.x, top: b.y, width: b.w, height: b.h}}>{ICON.building}</div>
        <b className={`rc-aem-place is-${id}`} style={{left: b.x + b.w / 2, top: b.y + b.h + 12}}>{b.name}</b>
      </Fragment>)}
      {ok > 0.001 ? <b className="rc-aem-in" style={{left: F.x + F.r * 0.707 - 23, top: F.y - F.r * 0.707 - 23, transform: `scale(${spring((t - sc.ok) / 0.5).toFixed(4)})`}}>{ICON.check}</b> : null}
      {/* the wrong building: tried, refused */}
      {t >= sc.wrong && tryOut < 1 ? <svg className="rc-aem-try" viewBox={`0 0 ${GEO.w} ${GEO.h}`} aria-hidden="true" style={{opacity: 1 - tryOut}}>
        <path d={`M${from[0]} ${from[1]}L${mix(from[0], to[0], tried).toFixed(2)} ${mix(from[1], to[1], tried).toFixed(2)}`}/>
      </svg> : null}
      {t >= sc.wrong && tryOut < 1 ? <div className="rc-aem-thumb is-ghost" style={{left: mix(from[0], to[0], tried * 0.8) - T.w * 0.38, top: mix(from[1], to[1], tried * 0.8) - T.h * 0.38, width: T.w * 0.76, height: T.h * 0.76,
        opacity: (0.75 * (1 - tryOut) * clamp(tried * 4)).toFixed(3)}}><Img src={media[0].src} alt=""/></div> : null}
      {refused > 0.001 ? <b className="rc-aem-no" style={{left: S.x + S.w - 26, top: S.y - 20, transform: `scale(${refused.toFixed(4)})`}}>{ICON.cross}</b> : null}
      {/* his proofs: from him to the building, pinned on it */}
      {media.map((m, i) => {
        const since = t - sc.thumbs[i], s = GEO.slots[i];
        if (since <= 0) return null;
        const fly = inOut(clamp((since - 0.25) / 0.6)), x = mix(from[0], s.x, fly), y = mix(from[1] - 20, s.y, fly), stamped = spring((since - 0.9) / 0.5);
        return <div key={i} className="rc-aem-thumb" data-cut-part={m.video ? 'Video proof on the map' : 'Photo proof on the map'} style={{left: x - T.w / 2, top: y - T.h / 2, width: T.w, height: T.h, opacity: clamp(since / 0.12),
          transform: `rotate(${(s.turn * fly).toFixed(2)}deg) scale(${mix(0.5, 1, spring(since / 0.5)).toFixed(4)})`}}>
          <Img src={m.src} alt=""/>
          {m.video ? <em>{ICON.play}</em> : null}
          {stamped > 0.001 ? <u style={{transform: `scale(${stamped.toFixed(4)})`}}>{ICON.pin}</u> : null}
        </div>;
      })}
      {radar != null ? <i className="rc-aem-radar" style={{left: px - 20 - radar * 46, top: py - 34 - 20 - radar * 46, width: 40 + radar * 92, height: 40 + radar * 92, opacity: (0.7 * (1 - radar) * clamp((t - sc.pin) / 0.3) * (1 - ok)).toFixed(3)}}/> : null}
      {/* Ben R: a pin with his face, its tip where he stands */}
      {t >= sc.pin ? <div className="rc-aem-pin" data-cut-part="Ben R on the map" style={{left: px - 30, top: py - 76 - bob, opacity: clamp((t - sc.pin) / 0.12), transform: `scale(${mix(0.3, 1, pinIn).toFixed(4)})`}}>
        <svg viewBox="0 0 60 76" aria-hidden="true"><path d="M30 75C30 75 4 49 4 29a26 26 0 0 1 52 0C56 49 30 75 30 75z"/></svg>
        <Img src={AVATAR.ben} alt=""/>
      </div> : null}
    </div>
  </div>;
}

// ---- 4 · the follow-up on a calendar ----
// two weeks (stage px; a day's cell, the gap between two): the corrective mission's day, the follow-up audit's a week later, then three days on (the plan's `FOLLOW`)
export const CAL = {x: 884, y: 140, w: 676, h: 267, cell: 80, gap: 13, padX: 19, top: 70,
  days: [[21, 22, 23, 24, 25, 26, 27], [28, 29, 30, 1, 2, 3, 4]], heads: ['M', 'T', 'W', 'T', 'F', 'S', 'S'], months: {21: 'Sep', 1: 'Oct'},
  done: [0, 2], due: [1, 2], moved: [1, 5], grace: [[1, 3], [1, 4], [1, 5]]};
const cellAt = ([r, c]) => ({x: CAL.padX + c * (CAL.cell + CAL.gap), y: CAL.top + r * (CAL.cell + CAL.gap)});
const same = (a, b) => a[0] === b[0] && a[1] === b[1];
// `sc`: {from, done, due, ring, move, out, gone} (the plan's seconds)
export function MotionCalendar({sc, t}) {
  if (t < sc.from || t > sc.gone) return null;
  const pop = spring((t - sc.from) / 0.7), moved = inOut(clamp((t - sc.move) / 0.75)), a = cellAt(CAL.due), b = cellAt(CAL.moved), half = CAL.cell / 2;
  const mark = spring((t - sc.due) / 0.55), mx = mix(a.x, b.x, moved) + half, my = mix(a.y, b.y, moved) + half - Math.sin(Math.PI * moved) * 26;
  return <div className="rc-aem-cal" data-cut-part="Follow-up calendar" style={{left: CAL.x, top: CAL.y, width: CAL.w, height: CAL.h, opacity: clamp((t - sc.from) / 0.15), transform: `scale(${mix(0.86, 1, pop).toFixed(4)})`}}>
    {CAL.heads.map((h, c) => <span key={c} className="rc-aem-head" style={{left: CAL.padX + c * (CAL.cell + CAL.gap), width: CAL.cell}}>{h}</span>)}
    {CAL.days.flatMap((row, r) => row.map((d, c) => {
      const at = cellAt([r, c]), here = [r, c], done = same(here, CAL.done) ? clamp((t - sc.done) / 0.25) : 0;
      const lit = same(here, CAL.due) ? clamp((t - sc.ring) / 0.25) * (1 - clamp((t - sc.move - 0.1) / 0.3)) : 0, wasDue = same(here, CAL.due) ? clamp((t - sc.move - 0.1) / 0.3) : 0;
      const g = CAL.grace.findIndex(x => same(x, here)), grace = g >= 0 ? clamp((t - sc.move - 0.12 - g * 0.2) / 0.25) : 0, last = g === CAL.grace.length - 1;
      return <div key={`${r}-${c}`} className={`rc-aem-day${wasDue > 0.5 ? ' is-was' : ''}`} style={{left: at.x, top: at.y, width: CAL.cell, height: CAL.cell, '--aem-done': done.toFixed(3), '--aem-lit': Math.max(lit, last ? grace : 0).toFixed(3), '--aem-grace': (last ? 0 : grace).toFixed(3)}}>
        {CAL.months[d] ? <small>{CAL.months[d]}</small> : null}
        <span>{d}</span>
        {done > 0.001 ? <b className="rc-aem-ok" style={{transform: `scale(${spring((t - sc.done) / 0.5).toFixed(4)})`}}>{ICON.check}</b> : null}
      </div>;
    }))}
    {/* the follow-up audit: Taskmaverick's own mark on its day, gliding on when it is re-scheduled */}
    {t >= sc.due ? <div className="rc-aem-mark" data-cut-part="Follow-up audit on the calendar" style={{left: mx - 28, top: my - 28 + 9, transform: `scale(${mark.toFixed(4)})`}}><Img src="/mission-logo.png" alt=""/></div> : null}
  </div>;
}
