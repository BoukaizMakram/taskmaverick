'use client';
// MONITORING LIVE: ITS DRAWN SCENES, what is not the product (the user, 2026-12-05: "do all the videos from Risk Prevention to Knowledge Continuity"; the motion look's
// recipe: Certification Tracking's and Auditing Effectively's, lib/remotion/motionCore.mjs). Each is placed by the clock from the plan's beats
// (lib/remotion/monitoringWebCut.mjs): nothing here animates by itself. Classes: .rc-mlm-* (MonitoringWebMotion.css).
//   THE MOTION LOOK ONLY (`look.motion.scenes`):
//     MotionPulse  round the opening title, NO WORDS: the business's sites pop over the title; under it a heartbeat is drawn from the left as the title is read, each site
//                  beating as the line passes under it, and it ends in the manager's phone, at the right: a finger on the pulse, from anywhere
//     MotionLive   line 2: the manager's screen, a blue disc in the middle, and four LIVE windows fanning out of it (actions, trainings, risks, breaks: every aspect), each
//                  joined to it by a line, its rows' timers running; rings go out of the disc at "constant visibility"; then the camera goes INTO the disc (the plan's
//                  camera; here what is drawn on it fades as it goes in), whose blue is the next backdrop
//   EVERY TELLING (the plan's `stateAt`):
//     ValueCards   line 10: a deck of records at the left; at each of the six reasons a record flies from the deck to that reason's card, which resolves: a green check
//                  (Training Innovation's `MotionUseful` is its model). `kind`: where its pieces stand: 'motion' (the whole picture), 'band' (over the band of the words),
//                  'mobile' (the vertical film: the deck on top, the cards two by two under it)
//     OldWay       line 11: three people at work, their work moving; a clipboard comes down among them; a question lands on each and their work stops; all of it gray,
//                  struck, falling. Drawn in the picture's own px for the whole picture; the film scales it where it has less room
//     LiveFeed     line 12, beside the tablet, as tall as it: the live dashboard, a row a mission of the tablet's board, there as the card comes; each move of the team is
//                  written on its row the moment the mission lands (its state, who, its execution time), a dot flying to it from where it landed
import {Img} from 'remotion';
import {clamp, clock, mix} from '@/lib/remotion/cutCore.mjs';
import {spring} from '@/lib/remotion/motionCore.mjs';
import {HUB, LIVE, PEOPLE} from '@/lib/remotion/monitoringWebCut.mjs';
import {AVATAR} from '../sections/parts';
import './MonitoringWebMotion.css';

const Glyph = ({d, w = 1.9}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d}/></svg>;
const ICON = {
  building: 'M5 20.5V5.5l8-2v17M13 9l6 2v9.5M3.5 20.5h17M8 8.5h2M8 12h2M8 15.5h2M16 14h.5M16 17h.5',
  monitor: 'M3.5 5h17v11h-17zM9 20h6M12 16v4M7 12.5l2.4-3 2.4 2 2.2-3.5 3 4',
  check: 'm5 12.5 4.5 4.5L19 7.5', play: 'M8 5.5v13l10.5-6.5z', alert: 'M12 4 2.8 19.5h18.4zM12 10v4.5M12 17.2v.3', cup: 'M5 8h11v6a4.5 4.5 0 0 1-4.5 4.5h-2A4.5 4.5 0 0 1 5 14zM16 9.5h1.5a2.5 2.5 0 0 1 0 5H16M8 3.5v2M12 3.5v2',
  clipboard: 'M9 4h6v3H9zM7.5 5.5H5.5v15h13v-15h-2M8.5 13.5l2.4 2.4 4.6-5', landmark: 'M3 9.5 12 4l9 5.5M5 10v8M9.6 10v8M14.4 10v8M19 10v8M3.5 20.5h17',
  ribbon: 'M12 3.5a5.5 5.5 0 1 1 0 11 5.5 5.5 0 0 1 0-11M8.6 13.4 7 21l5-2.6 5 2.6-1.6-7.6', coins: 'M12 4v12.5M7 11.5l5 5 5-5M5 20.5h14',
  heart: 'M12 20s-7.2-4.5-7.2-10.2a4.1 4.1 0 0 1 7.2-2.6 4.1 4.1 0 0 1 7.2 2.6C19.2 15.5 12 20 12 20z', shield: 'M12 3.5 5 6v5.6c0 4.4 3 7.5 7 8.9 4-1.4 7-4.5 7-8.9V6zM9 12l2.2 2.2 4-4.2',
  pause: 'M9 6v12M15 6v12',
};
const CHECK = <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 12.5l4 4 8-9" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round"/></svg>;

// ---- THE TITLE'S DRAWING. `sc`: {from, sites: [a second a site], go, end, out} (the plan's seconds) ----
const SITES = [300, 550, 800, 1050, 1300], SITE_Y = 196, BEAT_Y = 660, LINE = {x0: 110, x1: 1352}, PHONE = {x: 1448, y: 656, w: 112, h: 196};
// the heartbeat: flat, a beat under each site: its points, how far along it each is, and where the line has got to at `p` of its length
const PTS = (() => { const out = [[LINE.x0, BEAT_Y]]; for (const x of SITES) out.push([x - 46, BEAT_Y], [x - 30, BEAT_Y - 16], [x - 14, BEAT_Y + 34], [x + 4, BEAT_Y - 78], [x + 22, BEAT_Y + 44], [x + 36, BEAT_Y - 10], [x + 50, BEAT_Y]); out.push([LINE.x1, BEAT_Y]); return out; })();
const LEN = PTS.reduce((out, q, i) => (i ? [...out, out[i - 1] + Math.hypot(q[0] - PTS[i - 1][0], q[1] - PTS[i - 1][1])] : [0]), []);
const BEAT = PTS.map(([x, y], i) => `${i ? 'L' : 'M'}${x} ${y}`).join(' ');
const beatAt = p => { const d = clamp(p) * LEN.at(-1); let i = 1; while (i < LEN.length - 1 && LEN[i] < d) i++; const q = (d - LEN[i - 1]) / Math.max(1e-6, LEN[i] - LEN[i - 1]); return {x: mix(PTS[i - 1][0], PTS[i][0], q), y: mix(PTS[i - 1][1], PTS[i][1], q)}; };
export function MotionPulse({sc, t}) {
  if (!sc || t < sc.from || t > sc.out + 0.4) return null;
  const p = clamp((t - sc.go) / Math.max(0.5, sc.end - sc.go)), head = beatAt(p), headX = head.x, gone = 1 - clamp((t - sc.out) / 0.3);
  const phone = spring((t - sc.from - 0.2) / 0.7), got = clamp((t - sc.end) / 0.35); // (the line has reached the phone: its screen lights)
  return <div className="rc-mlm-pulse" data-cut-part="Pulse of the business" style={{opacity: gone}}>
    <svg className="rc-mlm-beat" viewBox="0 0 1600 900" aria-hidden="true">
      <path d={`M${LINE.x0} ${BEAT_Y} L${LINE.x1} ${BEAT_Y}`} className="is-rail"/>
      <path d={BEAT} pathLength="1" strokeDasharray="1" strokeDashoffset={(1 - p).toFixed(4)}/>
    </svg>
    {SITES.map((x, i) => {
      const since = t - (sc.sites[i] ?? 0), on = clamp((headX - x + 20) / 40), ring = clamp((headX - x) / 240);
      if (since <= 0) return null;
      return <div key={x} className="rc-mlm-site" data-cut-part={`Site ${i + 1}`} style={{left: x, top: SITE_Y, opacity: clamp(since / 0.12), transform: `translate(-50%, -50%) scale(${(mix(0.3, 1, spring(since / 0.6)) * (1 + 0.14 * Math.sin(Math.PI * clamp(on * 1.2)) * (on < 1 ? 1 : 0))).toFixed(4)})`, '--mlm-on': on.toFixed(3)}}>
        {on > 0 && ring < 1 ? <i style={{opacity: (1 - ring) * 0.6, transform: `scale(${mix(1, 1.9, ring).toFixed(3)})`}}/> : null}
        <span><Glyph d={ICON.building}/></span>
      </div>;
    })}
    {p > 0.001 && p < 1 ? <b className="rc-mlm-head" style={{left: head.x, top: head.y}}/> : null}
    <div className="rc-mlm-phone" data-cut-part="Manager's phone" style={{left: PHONE.x - PHONE.w / 2, top: PHONE.y - PHONE.h / 2, width: PHONE.w, height: PHONE.h, opacity: clamp((t - sc.from - 0.2) / 0.15), transform: `scale(${mix(0.4, 1, phone).toFixed(4)})`, '--mlm-on': got.toFixed(3)}}>
      <svg viewBox="0 0 80 40" aria-hidden="true"><path d="M2 22h14l5-9 8 20 9-28 7 22 5-5h28" pathLength="1" strokeDasharray="1" strokeDashoffset={(1 - got).toFixed(4)}/></svg>
      {got > 0 ? <i style={{opacity: got * (0.55 + 0.45 * Math.sin((t - sc.end) * 7))}}/> : null}
    </div>
  </div>;
}

// ---- LINE 2: THE LIVE WINDOWS. `sc`: {from, hub, pops: [a second a window], beat, push, out}; `secs`: the real seconds since the scene began (the timers) ----
const WIN = {w: 336, h: 214}, WIN_AT = [[296, 214], [1304, 214], [296, 584], [1304, 584]];
const ROWS = [[['g', 0.62, 250], ['g', 0.48, 505], ['o', 0.7, 931], ['b', 0.54, 1270]], [['g', 0.5, 372], ['b', 0.66, 650], ['g', 0.58, 1105], ['o', 0.44, 1442]],
  [['r', 0.6, 268], ['o', 0.5, 1110], ['g', 0.68, 1930], ['g', 0.46, 2545]], [['g', 0.56, 370], ['g', 0.64, 485], ['o', 0.5, 1940], ['b', 0.6, 2210]]];
const RINGS = [1, 2];
export function MotionLive({sc, t, secs = 0}) {
  if (!sc || t < sc.from || t > sc.out + 0.1) return null;
  const into = clamp((t - sc.push) / 0.3), hub = spring((t - sc.hub) / 0.7);
  return <div className="rc-mlm-live" data-cut-part="Live dashboards">
    <svg className="rc-mlm-links" viewBox="0 0 1600 900" aria-hidden="true">
      {WIN_AT.map(([x, y], i) => { const p = clamp((t - (sc.pops[i] ?? sc.pops.at(-1)) - 0.15) / 0.45); return p > 0 ? <path key={i} d={`M${HUB.x} ${HUB.y} L${x} ${y}`} pathLength="1" strokeDasharray="1" strokeDashoffset={(1 - p).toFixed(4)} style={{opacity: 1 - into}}/> : null; })}
    </svg>
    {RINGS.map(n => { const p = clamp((t - sc.beat - (n - 1) * 0.28) / 1.1); return p > 0 && p < 1 ? <i key={n} className="rc-mlm-ring" style={{left: HUB.x - HUB.r, top: HUB.y - HUB.r, width: 2 * HUB.r, height: 2 * HUB.r, opacity: (1 - p) * 0.5 * (1 - into), transform: `scale(${mix(1, 2.5, p).toFixed(3)})`}}/> : null; })}
    {LIVE.map((w, i) => {
      const [x, y] = WIN_AT[i], since = t - (sc.pops[i] ?? sc.pops.at(-1));
      if (since <= 0) return null;
      const p = spring(since / 0.7);
      return <div key={w.id} className="rc-mlm-win" data-cut-part={`Window ${w.id}`} style={{left: mix(HUB.x, x, p) - WIN.w / 2, top: mix(HUB.y, y, p) - WIN.h / 2, width: WIN.w, height: WIN.h, opacity: clamp(since / 0.12) * (1 - into), transform: `scale(${mix(0.25, 1, p).toFixed(4)})`}}>
        <header><em><Glyph d={ICON[w.icon]} w={2.4}/></em><u/><u/><b style={{opacity: 0.45 + 0.55 * Math.abs(Math.sin((t - sc.from) * 3.2 + i))}}/></header>
        {ROWS[i].map(([tone, wide, base], n) => <div key={n} className="rc-mlm-row"><i className={`is-${tone}`}/><s style={{width: `${Math.round(wide * 100)}%`}}/><span className={`is-${tone}`}>{clock(base + Math.floor(secs))}</span></div>)}
      </div>;
    })}
    {/* the manager's screen: the brand's blue, flat; the camera goes into it and its blue is the next backdrop */}
    <div className="rc-mlm-hub" data-cut-part="Manager's screen" style={{left: HUB.x - HUB.r, top: HUB.y - HUB.r, width: 2 * HUB.r, height: 2 * HUB.r, opacity: clamp((t - sc.hub) / 0.12), transform: `scale(${mix(0.3, 1, hub).toFixed(4)})`}}>
      <span style={{opacity: 1 - into}}><Glyph d={ICON.monitor} w={1.6}/></span>
    </div>
  </div>;
}

// ---- LINE 10: THE SIX REASONS. `v`: the plan's `stateAt().valued` {deck, cards: [{id, verb, what, icon, pop, fly, ok}]}; `kind`: 'motion' | 'band' | 'mobile' ----
const VALUE_AT = {
  motion: {deck: {x: 262, y: 428, k: 1}, card: {w: 300, h: 236}, at: i => ({x: 566 + (i % 3) * 326, y: 150 + Math.floor(i / 3) * 290})},
  band: {deck: {x: 258, y: 372, k: 0.94}, card: {w: 300, h: 226}, at: i => ({x: 566 + (i % 3) * 326, y: 118 + Math.floor(i / 3) * 268})},
  mobile: {deck: {x: 800, y: 150, k: 0.86}, card: {w: 410, h: 236}, at: i => ({x: 380 + (i % 2) * 430, y: 318 + Math.floor(i / 2) * 262})},
};
const DECK = [[-10, -16, -7], [8, -6, 5], [-4, 6, -3], [0, 16, 0]]; // (each record of the deck: how far from its middle, its turn)
function Record({small = false}) {
  return <div className={`rc-mlm-rec${small ? ' is-small' : ''}`}><header><Img src="/mission-logo.png" alt=""/><u/></header><s/><s/><p><i/><i/><b>{CHECK}</b></p></div>;
}
export function ValueCards({v, kind = 'motion'}) {
  const L = VALUE_AT[kind] ?? VALUE_AT.motion, deck = spring(v.deck * 1.2);
  return <div className="rc-mlm-value" data-cut-part="What the detail is valuable for" style={{opacity: v.op < 1 ? v.op : undefined}}>
    <div className="rc-mlm-deck" data-cut-part="Records" style={{left: L.deck.x, top: L.deck.y, opacity: clamp(v.deck * 4), transform: `translate(-50%, -50%) scale(${(L.deck.k * mix(0.5, 1, deck)).toFixed(4)})`}}>
      {DECK.map(([dx, dy, turn], i) => <div key={i} style={{transform: `translate(${dx}px, ${dy}px) rotate(${turn}deg)`}}><Record/></div>)}
    </div>
    {v.cards.map((c, i) => {
      const at = L.at(i), p = spring(c.pop * 1.15), fly = c.fly, ok = spring(c.ok * 1.1), to = {x: at.x + L.card.w - 45, y: at.y + 45};
      // its record on its way from the deck: an arc, smaller as it lands in the card's corner
      const fx = mix(L.deck.x, to.x, fly * fly * (3 - 2 * fly)), fy = mix(L.deck.y, to.y, fly) - Math.sin(Math.PI * fly) * 70;
      return <div key={c.id}>
        <div className="rc-mlm-card" data-cut-part={`Reason ${c.what}`} style={{left: at.x, top: at.y, width: L.card.w, height: L.card.h, opacity: clamp(c.pop * 4), transform: `scale(${mix(0.7, 1, p).toFixed(4)})`, '--mlm-ok': clamp(c.ok).toFixed(3), '--mlm-lit': clamp(c.fly * 3).toFixed(3)}}>
          <em><Glyph d={ICON[c.icon]}/></em>
          <small>{c.verb}</small>
          <strong>{c.what}</strong>
          <u><i style={{transform: `scaleX(${clamp(c.fly * 0.55 + c.ok * 0.45).toFixed(3)})`}}/></u>
          {c.ok > 0 ? <b style={{transform: `scale(${ok.toFixed(4)})`}}>{CHECK}</b> : null}
        </div>
        {fly > 0 && fly < 1 ? <div className="rc-mlm-fly" style={{left: fx, top: fy, transform: `translate(-50%, -50%) scale(${mix(0.62, 0.3, fly).toFixed(3)}) rotate(${(fly * 14).toFixed(1)}deg)`, opacity: fly < 0.85 ? 1 : (1 - fly) / 0.15}}><Record small/></div> : null}
      </div>;
    })}
  </div>;
}

// ---- LINE 11: THE OLD WAY. `o`: the plan's `stateAt().old` {since, work, clip, ask, strike}: the seconds since the scene began, and when each thing happens in it ----
// `lay`: where its pieces stand: 'wide' (the picture: the three people in a row, the clipboard under them, all over the band of the words) or 'mobile' (the vertical film's stage)
const CLIP_BOX = {w: 236, h: 300};
const OLD_AT = {wide: {workers: [[330, 246], [800, 246], [1270, 246]], clip: {x: 800, y: 566}, wk: 1, ck: 1}, mobile: {workers: [[514, 262], [800, 262], [1086, 262]], clip: {x: 800, y: 742}, wk: 1, ck: 1.42}};
export function OldWay({o, team = ['ben', 'leo', 'carla'], lay = 'wide'}) {
  const L = OLD_AT[lay] ?? OLD_AT.wide, WORKERS = L.workers, CLIP = {...L.clip, w: CLIP_BOX.w * L.ck, h: CLIP_BOX.h * L.ck};
  const t = o.since, clip = spring((t - o.clip) / 0.75), gray = clamp((t - o.strike) / 0.25), strike = clamp((t - o.strike - 0.05) / 0.3), fall = clamp((t - o.strike - 0.42) / Math.max(0.5, (o.gone ?? 0) - o.strike - 0.42)), drop = fall * fall;
  const ask = i => clamp((t - o.ask - i * 0.16) / 0.3);
  return <div className="rc-mlm-old" data-cut-part="The old way" style={{opacity: (o.op < 1 ? o.op : 1) * (1 - clamp((fall - 0.4) / 0.6)), filter: gray > 0 ? `grayscale(${gray.toFixed(3)})` : undefined}}>
    <svg className="rc-mlm-asks" viewBox="0 0 1600 900" aria-hidden="true">
      {WORKERS.map(([x, y], i) => { const p = ask(i); return p > 0 ? <path key={i} d={`M${CLIP.x + (i - 1) * 70} ${CLIP.y - CLIP.h / 2 + 10 + drop * 240} L${x} ${y + 96 + drop * 240}`} pathLength="1" style={{opacity: p * (1 - fall), strokeDasharray: `${p.toFixed(3)} 1`}}/> : null; })}
    </svg>
    {WORKERS.map(([x, y], i) => {
      const since = t - o.work - i * 0.1, a = ask(i), stopAt = o.ask + i * 0.16;
      if (since <= 0) return null;
      const done = clamp((Math.min(t, stopAt) - o.work) / 5.5 + 0.22 + i * 0.12, 0, 0.92), shake = a > 0 && a < 1 ? Math.sin(a * Math.PI * 4) * 7 * (1 - a) : 0;
      return <div key={i} className="rc-mlm-worker" data-cut-part={`At work ${PEOPLE[team[i]] ?? ''}`} style={{left: x + shake, top: y + drop * 240, opacity: clamp(since / 0.12), transform: `translate(-50%, -50%) scale(${(L.wk * mix(0.6, 1, spring(since / 0.6))).toFixed(4)}) rotate(${(drop * (i - 1) * 9).toFixed(2)}deg)`, '--mlm-stop': a.toFixed(3)}}>
        <Img src={AVATAR[team[i]]} alt=""/>
        <div><header><Img src="/mission-logo.png" alt=""/><u/></header><s/><p><i style={{transform: `scaleX(${done.toFixed(3)})`}}/></p></div>
        {a > 0 ? <b style={{transform: `scale(${spring(a).toFixed(4)})`}}>?</b> : null}
        {a > 0.5 ? <em><Glyph d={ICON.pause} w={2.8}/></em> : null}
      </div>;
    })}
    <div className="rc-mlm-clip" data-cut-part="Clipboard" style={{left: CLIP.x - CLIP_BOX.w / 2, top: CLIP.y - CLIP_BOX.h / 2 - (1 - clip) * 520 + drop * 260, width: CLIP_BOX.w, height: CLIP_BOX.h, opacity: clamp((t - o.clip) / 0.12), transform: `scale(${L.ck}) rotate(${((1 - clip) * -9 + drop * 12).toFixed(2)}deg)`}}>
      <i/>
      <div>{[0.86, 0.7, 0.8, 0.62, 0.76, 0.58].map((w, n) => <p key={n}><b/><s style={{width: `${Math.round(w * 100)}%`}}/></p>)}</div>
      {strike > 0.001 ? <u style={{transform: `rotate(-24deg) scaleX(${strike.toFixed(3)})`}}/> : null}
    </div>
  </div>;
}

// ---- LINE 12: THE LIVE DASHBOARD BESIDE THE TABLET (the main session, 2026-12-05, of a first one that was a small card filling with a row a move: "a small card in a lot
// of blue: make it as tall as the tablet allows, its rows readable, each row written as its move lands", "the rows are there as the card comes"): a row a mission of the
// tablet's board, ALL THERE AS THE CARD COMES, each with what the tablet's own card says (its type, its name, its Timer); a move of the team is WRITTEN on its row the moment
// the mission lands on the tablet: its state turns, who took it comes in, its execution time starts, the row lit yellow for a moment, a dot flying to it from where the
// mission landed. `pop`: the card's; `rows` [{id, name, type, state, who, pill, tone, exec, born, since, dot}] (components/remotion/MonitoringWebCut.jsx `feedRows`);
// `box` {x, y, w, h}: where the card stands, as tall as the tablet's frame; `from(i)`: where the move `i` landed (the picture's px); `big`: the mobile film's bigger letters ----
export function LiveFeed({pop, rows, box, from, big = false, t = 0}) {
  // (the rows share the card's height: the ones there from the start fill it, and make room as a mission that is posted on the tablet comes in under them)
  const p = spring(pop * 1.1), head = big ? 60 : 62, n = rows.reduce((sum, r) => sum + (r.born >= 1 ? 1 : spring(clamp(r.born) * 1.05)), 0), rowH = (box.h - head - 12) / Math.max(1, n), rowY = i => head + 6 + i * rowH;
  return <div className={`rc-mlm-feedwrap${big ? ' is-big' : ''}`}>
    <div className="rc-mlm-feed" data-cut-part="Live dashboard" style={{left: box.x, top: box.y, width: box.w, height: box.h, opacity: clamp(pop * 4), transform: `scale(${mix(0.8, 1, p).toFixed(4)})`}}>
      <header style={{height: head}}><Img src="/mission-logo.png" alt=""/><strong>Overview</strong><em><b style={{opacity: 0.45 + 0.55 * Math.abs(Math.sin(t * 3.4))}}/>Live</em></header>
      {rows.map((r, i) => {
        if (r.born <= 0) return null;
        const wrote = r.since >= 0, turn = wrote ? spring(clamp(r.since / 0.45) * 1.1) : 1, lit = wrote ? 1 - clamp((r.since - 0.2) / 0.9) : 0; // (a move just written: its state and its face pop, the row is lit, then settles)
        return <div key={r.id} className={`rc-mlm-feedrow is-${r.state.toLowerCase()}`} style={{top: rowY(i), height: rowH - 8, opacity: clamp(r.born * 3), '--mlm-lit': lit.toFixed(3)}}>
          <u>{r.who ? <Img src={AVATAR[r.who]} alt="" style={{transform: `scale(${mix(0.4, 1, turn).toFixed(4)})`}}/> : null}</u>
          <div><small><Img src="/mission-logo.png" alt=""/>{r.type}</small><strong>{r.name}</strong><span><i style={{transform: `scale(${mix(1.3, 1, turn).toFixed(4)})`}}>{r.state}</i>{r.who ? PEOPLE[r.who] : 'Not claimed yet'}</span></div>
          <aside><time className={`is-${r.tone}`}>{r.pill}</time><s>{r.exec ?? ''}</s></aside>
        </div>;
      })}
    </div>
    {from ? rows.map((r, i) => { const d = r.dot, s = d ? from(d.i) : null, q = d?.fly ?? 0; if (!s || q <= 0 || q >= 1) return null; const to = {x: box.x + (big ? 50 : 44), y: box.y + rowY(i) + (rowH - 8) / 2};
      return <i key={r.id} className="rc-mlm-feeddot" style={{left: mix(s.x, to.x, q * q * (3 - 2 * q)), top: mix(s.y, to.y, q) - Math.sin(Math.PI * q) * 46, opacity: q < 0.8 ? 1 : (1 - q) / 0.2}}/>; }) : null}
  </div>;
}
