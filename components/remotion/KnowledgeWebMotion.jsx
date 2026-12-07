'use client';
// KNOWLEDGE CONTINUITY: its scenes that are not the product (lib/remotion/knowledgeWebCut.mjs). Certification Tracking's and Auditing Effectively's drawn scenes are the
// model (pills, discs, a mark the camera goes into: components/remotion/CertTrackingMotion.jsx, AuditingWebMotion.jsx).
//   EVERY TELLING (a sentence about an idea is drawn):
//   2 · `MotionStore`   "Taskmaverick systematically stores and transfers business strategy and information": what is in people's heads, in binders and on loose notes
//       flows into the product's mark ("stores": the ring round it closes, a check), and comes out of it as missions, one to each person of a team ("transfers").
//       The motion look: the camera then goes INTO the mark, whose blue is the next backdrop
//  11 · `MotionRevenue` "... who make their Marketplaces public could generate a recurring revenue from third-party adoption": "Consultants and Franchisors": the
//       vendor's marketplace as a tile, locked, its catalogs coming into it one by one (its missions counting up), its Private pill beating; "their Marketplaces": the
//       third parties' places wait empty round it; "public": it opens, the first third parties take their places; "recurring revenue": a month a bar, a coin a month, the counter counting up; "third-party adoption": more and more of
//       them, the bars and the count growing with them
//   THE MOTION LOOK ONLY, ROUND A TITLE, NO WORDS (the user's rule of 2026-12-03):
//   1 · `MotionTribal`  round the opening title: one person holds what the team needs to know (five tiles tied to him); the team under the title looks up to him; he
//       leaves: the tiles gray and fall, the team is left with nothing
//  12 · `MotionShelf`   round "an innovative mechanism to store and to spread knowledge": over the title missions are filed on a shelf one by one; under it they fan out
//       to five people
//  13 · `MotionKept`    under the closing title: the same five tiles, each checked ("never lost"); the person comes and leaves ("absent"): they stay
// All are placed by the clock from the plan's beats. Classes: .rc-kcm-* (KnowledgeWebMotion.css).
import {Img} from 'remotion';
import {clamp, mix} from '@/lib/remotion/cutCore.mjs';
import {inOut, spring} from '@/lib/remotion/motionCore.mjs';
import {MARKET_IMAGES} from '@/components/sections/FranchisingStage';
import {CATALOGS, HUB, VENDOR} from '@/lib/remotion/knowledgeWebCut.mjs';
import './KnowledgeWebMotion.css';

const ICON = {
  key: <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="8" cy="12" r="4.2" fill="none" stroke="currentColor" strokeWidth="2.2"/><path d="M12.2 12h9M17.4 12v3.4M20.6 12v2.4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"/></svg>,
  bulb: <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.2a6.2 6.2 0 0 0-3.7 11.2c.5.4.8 1 .8 1.6v.6h5.8V16c0-.6.3-1.2.8-1.6A6.2 6.2 0 0 0 12 3.2zM9.6 19.4h4.8M10.4 21.6h3.2" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  book: <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 6.2C9.8 4.6 6.8 4.2 3.4 4.8v13c3.4-.6 6.4-.2 8.6 1.4 2.2-1.6 5.2-2 8.6-1.4v-13c-3.4-.6-6.4-.2-8.6 1.4zM12 6.2v13" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  gear: <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="3.2" fill="none" stroke="currentColor" strokeWidth="2.1"/><path d="M12 2.8v3M12 18.2v3M2.8 12h3M18.2 12h3M5.5 5.5l2.1 2.1M16.4 16.4l2.1 2.1M18.5 5.5l-2.1 2.1M7.6 16.4l-2.1 2.1" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round"/></svg>,
  list: <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8.6 3.2h6.8v3.2H8.6z" fill="currentColor"/><rect x="4.9" y="4.8" width="14.2" height="16.2" rx="2.4" fill="none" stroke="currentColor" strokeWidth="1.9"/><path d="M8.5 11.4h7M8.5 15.4h5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>,
  head: <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8.4" r="4.3" fill="currentColor"/><path d="M3.8 21c.5-4.6 3.9-7.2 8.2-7.2s7.7 2.6 8.2 7.2z" fill="currentColor"/></svg>,
  binder: <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="3" width="14.4" height="18" rx="2.2" fill="none" stroke="currentColor" strokeWidth="2"/><path d="M9 3v18M3.4 7.6h3.2M3.4 12h3.2M3.4 16.4h3.2M12.4 8h4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>,
  note: <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.4 4.4h15.2v10.2l-5 5H4.4zM14.6 19.6v-5h5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/><path d="M8 9h8M8 12.6h4.6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>,
  check: <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 12.5l4 4 8-9" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  lock: <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5.4" y="10.4" width="13.2" height="9.8" rx="2.2" fill="currentColor"/><path d="M8.4 10.4V7.8a3.6 3.6 0 0 1 7.2 0v2.6" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"/></svg>,
  globe: <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.6" fill="none" stroke="currentColor" strokeWidth="2"/><path d="M3.4 12h17.2M12 3.4c2.6 2.4 3.9 5.3 3.9 8.6s-1.3 6.2-3.9 8.6c-2.6-2.4-3.9-5.3-3.9-8.6s1.3-6.2 3.9-8.6z" fill="none" stroke="currentColor" strokeWidth="2"/></svg>,
  store: <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 10.2v9.6h16v-9.6M2.8 10.2l2-5.6h14.4l2 5.6zM9.6 19.8v-5.4h4.8v5.4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/></svg>,
  loop: <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 8.6A7.6 7.6 0 0 0 5.2 9.4M5 15.4a7.6 7.6 0 0 0 13.8-.8M19.4 4.4v4.4H15M4.6 19.6v-4.4H9" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/></svg>,
};
const TILES = ['key', 'bulb', 'book', 'gear', 'list'];
const FACES = ['/avatars/03.png', '/avatars/02.png', '/avatars/01.png', '/avatars/04.png', '/avatars/05.png'];
// a mission as a small card: Taskmaverick's own mark, two lines
const Mini = ({style, className = ''}) => <div className={`rc-kcm-mini ${className}`} style={style}><Img src="/mission-logo.png" alt=""/><i/><i/></div>;
const fade = (t, sc) => (sc.gone > sc.out ? 1 - clamp((t - sc.out) / (sc.gone - sc.out)) : t < sc.out ? 1 : 0);

// ---- 2 · stored, then transferred ----
const STORE = {
  wide: {src: [[250, 202], [250, 372], [250, 542]], team: [[1372, 202], [1372, 372], [1372, 542]], hub: [HUB.x, HUB.y], card: [-180, 0]},
  tall: {src: [[512, 150], [800, 150], [1088, 150]], team: [[540, 950], [800, 950], [1060, 950]], hub: [800, 520], card: [0, -112]}, // (the vertical film: the sources over the mark, the team under it)
};
const SOURCES = [['head', "People's Heads"], ['binder', 'Binders'], ['note', 'Loose Notes']];
export function MotionStore({sc, t, mobile = false}) {
  if (t < sc.from - 0.05 || t > sc.gone) return null;
  const L = mobile ? STORE.tall : STORE.wide, [hx, hy] = L.hub, into = clamp((t - sc.push) / 0.3), all = fade(t, sc), rest = all * (1 - into);
  const hub = spring((t - sc.hub) / 0.7), stored = clamp((t - sc.flowIn) / 0.95), R = HUB.r + 20, C = 2 * Math.PI * R, okAt = sc.flowIn + 0.95;
  return <div className="rc-kcm-scene" data-cut-part="Knowledge stored and transferred" style={{opacity: all.toFixed(3)}}>
    <svg className="rc-kcm-svg" viewBox="0 0 1600 1200" aria-hidden="true" style={{opacity: rest.toFixed(3)}}>
      {L.src.map(([x, y], i) => <path key={`s${i}`} className="rc-kcm-way" d={`M${x} ${y}L${hx} ${hy}`} opacity={clamp((t - sc.srcs[i] - 0.2) / 0.3)}/>)}
      {L.team.map(([x, y], i) => <path key={`t${i}`} className="rc-kcm-way" d={`M${hx} ${hy}L${x} ${y}`} opacity={clamp((t - sc.team[i] - 0.2) / 0.3)}/>)}
      <circle className="rc-kcm-ring" cx={hx} cy={hy} r={R} opacity={clamp((t - sc.hub - 0.2) / 0.3)}/>
      <circle className="rc-kcm-ring is-on" cx={hx} cy={hy} r={R} transform={`rotate(-90 ${hx} ${hy})`} strokeDasharray={C.toFixed(2)} strokeDashoffset={(C * (1 - inOut(stored))).toFixed(2)}/>
    </svg>
    {/* what flows in: three dots a source, one after the other, from the source to the mark */}
    {L.src.flatMap(([x, y], i) => [0, 1, 2].map(j => { const p = clamp((t - sc.flowIn - i * 0.08 - j * 0.2) / 0.5);
      return p > 0 && p < 1 ? <i key={`d${i}${j}`} className="rc-kcm-dot" style={{left: mix(x, hx, inOut(p)), top: mix(y, hy, inOut(p)), opacity: (rest * Math.min(1, 4 * p, 4 * (1 - p))).toFixed(3)}}/> : null; }))}
    {SOURCES.map(([icon, label], i) => { const since = t - sc.srcs[i], p = spring(since / 0.6), given = clamp((t - sc.flowIn - 0.5) / 0.5);
      return since > 0 ? <div key={icon} className="rc-kcm-pill" style={{left: L.src[i][0], top: L.src[i][1], opacity: clamp(since / 0.12) * rest * (1 - 0.45 * given), transform: `translate(-50%, -50%) scale(${mix(0.5, 1, p).toFixed(4)})`}}><em>{ICON[icon]}</em><span>{label}</span></div> : null; })}
    {/* the team, and the mission each one gets out of the mark */}
    {L.team.map(([x, y], i) => { const since = t - sc.team[i], out = clamp((t - sc.flowOut - i * 0.16) / 0.6), q = inOut(out), [cx, cy] = L.card;
      return since > 0 ? <div key={`p${i}`} className="rc-kcm-member" style={{opacity: rest.toFixed(3)}}>
        <Img className="rc-kcm-ava" src={FACES[i]} alt="" style={{left: x, top: y, opacity: clamp(since / 0.12), transform: `translate(-50%, -50%) scale(${mix(0.5, 1, spring(since / 0.6)).toFixed(4)})`}}/>
        {out > 0 ? <Mini style={{left: mix(hx, x + cx, q), top: mix(hy, y + cy, q), opacity: Math.min(1, out * 4), transform: `translate(-50%, -50%) scale(${mix(0.5, 1, q).toFixed(4)})`}}/> : null}
      </div> : null; })}
    {/* the product's mark: a blue disc (the next backdrop's blue), Taskmaverick's own mark on it */}
    <div className="rc-kcm-hub" style={{left: hx - HUB.r, top: hy - HUB.r, width: 2 * HUB.r, height: 2 * HUB.r, opacity: clamp((t - sc.hub) / 0.12), transform: `scale(${mix(0.3, 1, hub).toFixed(4)})`}}>
      <span style={{opacity: (1 - into).toFixed(3)}}><Img src="/mission-logo.png" alt=""/></span>
      {t > okAt ? <b style={{opacity: (1 - into).toFixed(3), transform: `scale(${spring((t - okAt) / 0.5).toFixed(4)})`}}>{ICON.check}</b> : null}
    </div>
  </div>;
}

// ---- 11 · a public marketplace, its adopters, the revenue a month ----
const RING = Array.from({length: 16}, (_, i) => { const a = ((i < 8 ? i * 45 + 22 : (i - 8) * 45) * Math.PI) / 180, rx = i < 8 ? 236 : 352, ry = i < 8 ? 178 : 262; return [Math.round(rx * Math.cos(a)), Math.round(ry * Math.sin(a))]; });
const ORDER = [1, 5, 3, 0, 7, 2, 6, 4, 9, 13, 11, 15, 8, 12, 10, 14]; // (who adopts first: spread round the tile)
const WAVES = [3, 5, 8], PRICE = 99, MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
// (`first`: where the marketplace stands, with the places round it, until the revenue comes: in the middle, as big as the ring allows; it glides to `tile` as the panel pops)
const REV = {wide: {first: [800, 372, 1.2], tile: [470, 372, 1.14], panel: [1196, 372, 1.2]}, tall: {first: [800, 540, 1.05], tile: [800, 318, 0.86], panel: [800, 846, 1.12]}};
const STOCK = CATALOGS.map(c => ({...c, img: MARKET_IMAGES[c.pic]}));
export function MotionRevenue({sc, t, mobile = false}) {
  if (t < sc.from - 0.05 || t > sc.gone) return null;
  const L = mobile ? REV.tall : REV.wide, all = clamp((t - sc.from) / 0.3) * fade(t, sc), open = clamp((t - sc.pub) / 0.3);
  // when each adopter comes (its wave's second, one after the other), how many there are now, and at each month
  const at = ORDER.map((_, n) => { const w = n < 3 ? 0 : n < 8 ? 1 : 2, first = w === 0 ? 0 : w === 1 ? 3 : 8; return sc.waves[w] + (n - first) * (w === 2 ? 0.07 : 0.1); });
  const countAt = s => at.filter(a => s >= a).length, now = countAt(t), shown = at.reduce((sum, a) => sum + clamp((t - a) / 0.35), 0);
  const panel = spring((t - sc.panel) / 0.7), peak = WAVES.reduce((a, b) => a + b, 0);
  const move = inOut(clamp((t - sc.panel + 0.45) / 0.75)), T = [0, 1, 2].map(i => mix(L.first[i], L.tile[i], move));
  // its catalogs so far and their missions; the Private pill's beat (until it opens); each third party's place, empty, one after the other
  const stocked = STOCK.map((_, i) => clamp((t - sc.stocked[i]) / 0.4)), missions = Math.round(STOCK.reduce((sum, c, i) => sum + c.missions * stocked[i], 0));
  const beat = open > 0 || t < sc.tile + 0.7 ? 0 : 0.09 * Math.sin((Math.PI * (t - sc.tile - 0.7)) / 0.75) ** 2;
  return <div className="rc-kcm-scene" data-cut-part="Public marketplace and its revenue" style={{opacity: all.toFixed(3)}}>
    <div className="rc-kcm-group" style={{transform: `translate(${T[0].toFixed(2)}px, ${T[1].toFixed(2)}px) scale(${T[2].toFixed(4)})`}}>
      {RING.map(([x, y], i) => { const n = ORDER.indexOf(i), seat = t - sc.seats - n * 0.045;
        return seat > 0 && t < at[n] + 0.3 ? <i key={`s${i}`} className="rc-kcm-seat" style={{left: x, top: y, opacity: (clamp(seat / 0.2) * (1 - clamp((t - at[n]) / 0.3))).toFixed(3), transform: `translate(-50%, -50%) scale(${mix(0.5, 1, spring(seat / 0.5)).toFixed(4)})`}}/> : null; })}
      {RING.map(([x, y], i) => { const n = ORDER.indexOf(i), since = t - at[n];
        return since > 0 ? <i key={i} className="rc-kcm-adopter" style={{left: x, top: y, opacity: clamp(since / 0.12), transform: `translate(-50%, -50%) scale(${mix(0.3, 1, spring(since / 0.55)).toFixed(4)})`}}>{ICON.store}</i> : null; })}
      <div className="rc-kcm-market" style={{transform: `translate(-50%, -50%) scale(${mix(0.5, 1, spring((t - sc.tile) / 0.7)).toFixed(4)})`, opacity: clamp((t - sc.tile) / 0.12)}}>
        <header><span style={{background: VENDOR.color}}>{VENDOR.mark}</span><b>{VENDOR.name}</b></header>
        <small>Marketplace</small>
        <div className="rc-kcm-stock">{STOCK.map((c, i) => <span key={c.id}>{stocked[i] > 0 ? <Img src={c.img} alt="" style={{opacity: clamp(stocked[i] / 0.5).toFixed(3), transform: `scale(${mix(0.6, 1, spring(stocked[i])).toFixed(4)})`}}/> : null}</span>)}</div>
        <footer><p><Img src="/mission-logo.png" alt=""/>{missions} Missions</p>
          <em className={open > 0.5 ? 'is-public' : ''} style={{transform: `scale(${(1 + beat + 0.35 * Math.sin(Math.PI * open)).toFixed(4)})`}}>{open > 0.5 ? ICON.globe : ICON.lock}{open > 0.5 ? 'Public' : 'Private'}</em></footer>
      </div>
    </div>
    {/* a coin a month, from the marketplace to the revenue */}
    {sc.months.map((m, i) => { const p = clamp((t - m + 0.4) / 0.45), q = inOut(p);
      return p > 0 && p < 1 ? <i key={`c${i}`} className="rc-kcm-coin" style={{left: mix(T[0], L.panel[0], q), top: mix(T[1], L.panel[1], q) - 60 * Math.sin(Math.PI * q), opacity: Math.min(1, 5 * p, 5 * (1 - p)).toFixed(3)}}>$</i> : null; })}
    <div className="rc-kcm-group" style={{transform: `translate(${L.panel[0]}px, ${L.panel[1]}px) scale(${L.panel[2]})`}}>
      <div className="rc-kcm-panel" style={{opacity: clamp((t - sc.panel) / 0.15), transform: `translate(-50%, -50%) scale(${mix(0.6, 1, panel).toFixed(4)})`}}>
        <header><b>Monthly Revenue</b><span>{ICON.loop}Recurring</span></header>
        <strong>${Math.round(shown * PRICE).toLocaleString('en-US')}</strong>
        <small>{now} Third {now === 1 ? 'Party' : 'Parties'}</small>
        <div className="rc-kcm-bars">{sc.months.map((m, i) => { const since = t - m, h = Math.max(0.08, countAt(m + 0.25) / peak);
          return <span key={i}><i style={{height: `calc((100% - 30px) * ${(h * spring(since / 0.6)).toFixed(4)})`, opacity: since > 0 ? 1 : 0}}/><u style={{opacity: since > 0 ? 1 : 0.35}}>{MONTHS[i]}</u></span>; })}</div>
      </div>
    </div>
  </div>;
}

// ---- 1 · round the opening title: one person holds what the team needs to know; he leaves, it is lost (no words) ----
const TRIBAL = {person: [800, 206], tiles: [[536, 232], [650, 126], [800, 84], [950, 126], [1064, 232]], team: [560, 720, 880, 1040], teamY: 690};
export function MotionTribal({sc, t}) {
  if (t > sc.gone) return null;
  const away = fade(t, sc), left = clamp((t - sc.leave) / 0.7), lost = clamp((t - sc.leave - 0.25) / 0.6), need = clamp((t - sc.need) / 0.4), [px, py] = TRIBAL.person, who = 1; // (he is there from the first frame: the film's first picture is not an empty backdrop)
  return <div className="rc-kcm-scene" data-cut-part="Tribal knowledge" style={{opacity: away.toFixed(3)}}>
    <svg className="rc-kcm-svg" viewBox="0 0 1600 1200" aria-hidden="true">
      {TRIBAL.tiles.map(([x, y], i) => <path key={i} className="rc-kcm-tie" d={`M${px} ${py}L${x} ${y}`} opacity={clamp((t - sc.items[i] - 0.15) / 0.3) * (1 - left)}/>)}
    </svg>
    {TRIBAL.tiles.map(([x, y], i) => { const since = t - sc.items[i], fall = inOut(clamp((t - sc.leave - 0.25 - i * 0.06) / 0.6));
      return since > 0 ? <div key={i} className="rc-kcm-tile" style={{left: x, top: y + 34 * fall, opacity: clamp(since / 0.12) * (1 - 0.6 * fall), '--kcm-lost': fall.toFixed(3),
        transform: `translate(-50%, -50%) rotate(${((i - 2) * 7 * fall).toFixed(2)}deg) scale(${mix(0.4, 1, spring(since / 0.6)).toFixed(4)})`}}>{ICON[TILES[i]]}</div> : null; })}
    {/* the one who knows: he slides away and fades, a dashed ring where he stood */}
    <i className="rc-kcm-gone" style={{left: px, top: py, opacity: left.toFixed(3)}}/>
    <div className="rc-kcm-person is-key" style={{left: px + 120 * inOut(left), top: py, opacity: (1 - left).toFixed(3), transform: `translate(-50%, -50%) scale(${mix(0.4, 1, who).toFixed(4)})`}}>{ICON.head}</div>
    {/* the team under the title: each looks up to him (a yellow chevron), then is left with nothing */}
    {TRIBAL.team.map((x, i) => { const since = t - 0.35 - i * 0.08, up = spring((t - sc.need - i * 0.08) / 0.5);
      return since > 0 ? <div key={i} className="rc-kcm-person" style={{left: x, top: TRIBAL.teamY, opacity: clamp(since / 0.12), '--kcm-lost': lost.toFixed(3), transform: `translate(-50%, -50%) scale(${mix(0.4, 1, spring(since / 0.6)).toFixed(4)})`}}>
        {ICON.head}{need > 0 ? <u style={{opacity: (1 - lost).toFixed(3), transform: `translate(-50%, ${(-8 * up).toFixed(2)}px) scale(${up.toFixed(4)})`}}/> : null}
      </div> : null; })}
  </div>;
}

// ---- 12 · round "an innovative mechanism to store and to spread knowledge": filed on a shelf, then fanned out to people (no words) ----
const SHELF = {y: 250, x0: 560, pitch: 120, from: [800, 548], people: [480, 640, 800, 960, 1120], peopleY: 706};
export function MotionShelf({sc, t}) {
  if (t < sc.from || t > sc.gone) return null;
  const away = fade(t, sc), board = clamp((t - sc.from) / 0.4);
  return <div className="rc-kcm-scene" data-cut-part="Stored and spread" style={{opacity: away.toFixed(3)}}>
    <i className="rc-kcm-shelf" style={{left: 800 - 300 * board, top: SHELF.y, width: 600 * board}}/>
    {sc.files.map((at, i) => { const since = t - at, p = spring(since / 0.6);
      return since > 0 ? <Mini key={i} className="is-file" style={{left: SHELF.x0 + i * SHELF.pitch, top: SHELF.y - 66 - 46 * (1 - p), opacity: clamp(since / 0.12), transform: `translate(-50%, -50%) rotate(${((1 - p) * (i % 2 ? 9 : -9)).toFixed(2)}deg)`}}/> : null; })}
    <svg className="rc-kcm-svg" viewBox="0 0 1600 1200" aria-hidden="true">
      {SHELF.people.map((x, i) => { const p = inOut(clamp((t - sc.spread - i * 0.09) / 0.45));
        return <path key={i} className="rc-kcm-fan" d={`M${SHELF.from[0]} ${SHELF.from[1]}L${x} ${SHELF.peopleY - 52}`} pathLength="1" strokeDasharray="1" strokeDashoffset={(1 - p).toFixed(4)} opacity={p > 0 ? 1 : 0}/>; })}
    </svg>
    {SHELF.people.map((x, i) => { const since = t - sc.from - 0.3 - i * 0.07, got = t - sc.spread - i * 0.09 - 0.4;
      return since > 0 ? <div key={i} className="rc-kcm-member">
        <Img className="rc-kcm-ava" src={FACES[i]} alt="" style={{left: x, top: SHELF.peopleY, opacity: clamp(since / 0.12), transform: `translate(-50%, -50%) scale(${mix(0.5, 1, spring(since / 0.6)).toFixed(4)})`}}/>
        {got > 0 ? <Mini className="is-small" style={{left: x + 40, top: SHELF.peopleY - 44, opacity: clamp(got / 0.1), transform: `translate(-50%, -50%) scale(${spring(got / 0.5).toFixed(4)})`}}/> : null}
      </div> : null; })}
  </div>;
}

// ---- 13 · under the closing title: what was lost in the first drawing is kept as the person leaves (no words) ----
const KEPT = {y: 730, x0: 520, pitch: 112, person: 1128, k: 1.25, mid: 824}; // (the whole drawing a quarter bigger, about its middle)
export function MotionKept({sc, t}) {
  if (t < sc.from) return null;
  const left = clamp((t - sc.leave) / 0.7), who = spring((t - sc.person) / 0.6);
  return <div className="rc-kcm-scene" data-cut-part="Knowledge kept" style={{transformOrigin: `${KEPT.mid}px ${KEPT.y}px`, transform: `translate(${800 - KEPT.mid}px, 0) scale(${KEPT.k})`}}>
    {TILES.map((icon, i) => { const since = t - sc.from - i * 0.08, ok = t - sc.checks[i];
      return since > 0 ? <div key={icon} className="rc-kcm-tile is-kept" style={{left: KEPT.x0 + i * KEPT.pitch, top: KEPT.y, opacity: clamp(since / 0.12), transform: `translate(-50%, -50%) scale(${mix(0.4, 1, spring(since / 0.6)).toFixed(4)})`}}>
        {ICON[icon]}{ok > 0 ? <b style={{transform: `scale(${spring(ok / 0.5).toFixed(4)})`}}>{ICON.check}</b> : null}
      </div> : null; })}
    <i className="rc-kcm-gone" style={{left: KEPT.person, top: KEPT.y, opacity: left.toFixed(3)}}/>
    {t > sc.person ? <div className="rc-kcm-person is-key" style={{left: KEPT.person + 220 * inOut(left), top: KEPT.y, opacity: (clamp((t - sc.person) / 0.12) * (1 - left)).toFixed(3), transform: `translate(-50%, -50%) scale(${mix(0.4, 0.86, who).toFixed(4)})`}}>{ICON.head}</div> : null}
  </div>;
}
