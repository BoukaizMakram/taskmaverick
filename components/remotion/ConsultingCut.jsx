'use client';
// Innovating Consulting, the Remotion cut: a Remotion composition (1600 x 900 drawn, scaled to the video's size) made of the product's own pieces, each set by
// lib/remotion/consultingCut.mjs as a function of the time (why it is told this way: the top of that file). To be played on the All videos page by Remotion's Player
// (components/StoryboardRemotionCut.jsx) when innovating-consulting-v2's variation is a Remotion cut, and rendered to an MP4 by the Remotion project D:\Documents\Saas\videos
// (composition IC-Cut; IC-Cut-Narrator is the same film with the narrator's voice): it is registered by someone else (lib/remotion/cuts.mjs, components/remotion/index.js).
// Props (Remotion's input props): `words`, the words retyped ({key: text}, lib/remotion/cutWords.mjs: the cut is made from them, `makeConsultingCut`), `hide`, the key of the
// text being retyped, `layout` ('narrator': the same film with the narrator's voice).
// The frame, the title, the words, the cursor and the outlines are every cut's (components/remotion/CutParts.jsx); the layer, the cards and the names are the section films'
// (components/remotion/SectionParts.jsx); a dashboard's fold, scroll and column outlines are every dashboard's (components/remotion/BoardParts.jsx). The art, one layer a kind of
// scene (the section's own pieces: components/sections/ConsultingStage.jsx and what it is made of):
//   market   the web app's Missions › Marketplace, edge to edge over the band: the consultant's catalogs (FranchisingStage's `MarketplacePage`); its second coming has the
//            new catalog popping in its row
//   flow     the consultant's standards (four mission cards, two groups, a name over each) and the catalog they go into (the marketplace's own `CatalogCard`), purple lines
//            out of the cards into it
//   masses   outside the product: that catalog, a light out of it, the crowd (the section's photograph), the coins, the monthly revenue
//   builder  the web app's mission builder, edge to edge (components/web/WebMissionBuilder.jsx under the web app's bars), its Title retyped by the clock
//   tree     the marketplace's mission on its card and the same mission at the three clients, a purple line to each, each client's name at its card's right
//   board    the client's Team Board, edge to edge: the Overview's board the dashboard films draw (components/sections/MonitoringStage.jsx `OverviewBoard`) with the film's rows
//   report   the Data Board, edge to edge (components/sections/ReportingStage.jsx in its `bare` way), opened level by level; its rows come in and its list goes to the row
//            that was opened, by the clock (`RowsIn`, `ReportScroll`: Reporting & AI's film's ways)
//   value    outside the product: the BI report on its monitor (the section's photograph), its chart drawn by the clock
// On the board All storyboards every piece is a layer of its own (`data-cut-part`). Classes of its own: .rc-ic-* (components/remotion/ConsultingCut.css).
// IN THE MOBILE FILM (a vertical picture, `isMobile`) the same pieces, in the same states at the same seconds, are laid out in the mobile stage, one thing under the other:
// `MOB` below; every web page is then a card of its own (components/remotion/ConsultingMobile.jsx; the Team Board: the approved card, CompactBoard.jsx; the Data Board:
// Reporting & AI's, ReportingCard.jsx). Written, NOT looked at or played.
import {useLayoutEffect, useMemo, useRef} from 'react';
import {Img, useCurrentFrame, useVideoConfig} from 'remotion';
import {CutFrame, MobileBox} from './CutParts';
import {Card, Layer, Name} from './SectionParts';
import {BoardMarks, ListScroll, RowsFold} from './BoardParts';
import {ReportingCard} from './ReportingCard';                     // (the Data Board's smaller card: the mobile film only)
import {BuilderCard, MarketCard, ValueCard} from './ConsultingMobile'; // (the marketplace's, the builder's and the BI report's: the mobile film only)
import WebMissionBuilder from '../web/WebMissionBuilder';
import {OverviewBoard, runRows} from '../sections/MonitoringStage';  // (the Overview's board given its rows as data, and its rows as they are `elapsed` s later)
import ReportingStage from '../sections/ReportingStage';
import {CatalogCard, MarketplacePage} from '../sections/FranchisingStage';
import {Ico, WebChrome, builderMissionOf} from '../sections/StandardizingStage';
import {CONSULTING_PARTS, SUMMIT, ValueReport} from '../sections/ConsultingStage';
import {BOARD, BOARD_COLUMNS, CATALOG, MASSES, coinsIn, consultingRows, makeConsultingCut} from '@/lib/remotion/consultingCut.mjs';
import {OUT, POP, clamp, mix} from '@/lib/remotion/cutCore.mjs';
import {CARD} from '@/lib/remotion/sectionCore.mjs';
import {MOBILE, isMobile} from '@/lib/remotion/mobileCore.mjs';
import '../EfficiencyStoryDemo.css';       // (the films' shared pieces the sections' art leans on, as components/sections/SectionStage.jsx imports them)
import '../ImprovedQualityDemo.css';       // .iq-ur-*, .iq-dr-* (the Data Board)
import '../ImprovedQualityV2Demo.css';     // .iq2-report (the web window)
import '../LiveOversightDemo.css';         // .iq-ow-*, .iq-ol-page (the Overview)
import '../EfficiencyV2Demo.css';
import '../web/web.css';                   // .ow-* (the workspace), .wa-* (the mission builder)
import '../sections/sections.css';
import '../sections/sectionStyles';        // .sec-pf-* (the marketplace), .sec-se-* (the web window's bars, a client's head), .sec-ic-* (the crowd, the money, the BI report), .sec-lm-* (the board)
import './OversightCut.css';               // .rc-lo-board, .rc-lo-page: a web page edge to edge, no border, corners or shadow
import './ConsultingCut.css';

const PURPLE = '#7b3cf0'; // (the arrows of the flows: components/sections/parts.jsx)
const round = n => Math.round(n * 100) / 100;
// THE NAMES ARE ONE LINE, NEVER CUT: the consultant is the section's (Summit Ops Consulting: its mark, its color), by its short name, which fits the page's Vendor filter
// ("Vendor: Summit Ops Consulting" is cut with dots there); the marketplace's catalogs are the page's own (the stage's), their names without the vendor's (its mark is
// beside each name: "Summit Ops – Retail Excellence" is cut with dots on the page's card); the missions listed under them
const VENDOR = {...SUMMIT, name: 'Summit Ops'};
const short = c => ({...c, name: c.name.replace(/^Summit Ops\s*[–-]\s*/, '')});
const CATALOGS = CONSULTING_PARTS.CATALOGS.map(short), LEAN = short(CONSULTING_PARTS.LEAN);
const LISTED = ['Prep Station Setup', 'Kitchen Line Check', 'Waste Log', 'Shift Huddle'];
// The pictures the art draws as CSS backgrounds (a catalog's picture, the coin, the BI report's monitor: the sections' own styles): a render waits for an <Img>, not for a
// background, so each is also held here, unseen, for the whole film: by the time its scene comes it is loaded
const HELD = [...CATALOGS.map(c => c.img), LEAN.img, '/storyboard-art/coin.webp', '/storyboard-art/bi-monitor.webp'];
const Held = () => <div className="rc-ic-held" aria-hidden="true">{HELD.map(src => <Img key={src} src={src} alt=""/>)}</div>;

// THE MOBILE FILM (a vertical picture; the user, 2026-11-23: "a view that doesn't zoom in and zoom out whatsoever", "use the vertical space instead of just using the horizontal
// one, so that if a mission ... is on the right in the desktop version ... move it down", "I want you to make sure everything looks good"; written, NOT looked at): the film is
// laid out in the mobile stage (`MobileBox`: the camera looks at that box, x 370 to 1230 and y 6 to 1106 of the film's px, and never moves). The plan is the horizontal film's:
// the same seconds, words and states; only where things stand changes, here (`MOB`, the film's px). A scene changes where it stands (the layers fade over each other, as the
// plan has them); nothing slides to a side.
//   market   its card (ConsultingMobile.jsx `MarketCard`): the desktop on a monitor first, then the Vendor filter and the catalogs two a row, 400 px wide each
//   flow     ONE THING UNDER THE OTHER: the four standards two a row at the top (`k` 1.155: 386 x 149), a name over each row; their lines go into the gap between the two
//            columns and DOWN it, one arrow into the catalog UNDER them (`k` 1.5: 429 x 420), in the stage's middle
//   masses   the catalog at the top (`k` 1.4: 400 x 392), the light going DOWN out of it, the monthly revenue under it, the crowd as wide as the stage on its bottom edge,
//            the coins over its heads, bigger
//   builder  its card (`BuilderCard`): the product's own builder, its form 1.43 times bigger
//   tree     the marketplace's mission at the top, the three clients' UNDER it one under the other, further in as a tree's rows are (`k` 1.55: 518 x 200); the purple line
//            goes DOWN out of the source and turns into each; a client's name is OVER its card, in one line
//   board    the approved card (CompactBoard.jsx), which the Overview's board draws by itself in a mobile film: never scrolled, three columns at a time
//   report   Reporting & AI's card (ReportingCard.jsx): the levels fold open one under the other, never scrolled
//   value    its card (`ValueCard`): the monitor first, as wide as the stage, then the report's four numbers two a row and its chart under them
const MOB = (() => {
  const F = MOBILE.frame, mid = F.x + F.w / 2;
  // the standards and their catalog
  const fk = 1.155, fw = CARD.w * fk, fh = CARD.h * fk, gut = 60, fx = [mid - gut / 2 - fw, mid + gut / 2], name = 38, ftop = F.y + 84, between = 26, ck = 1.5;
  const rowY = [ftop + name, ftop + name + fh + between + name], ctop = rowY[1] + fh + 110;
  const flow = {k: fk, w: fw, h: fh, x: fx, rowY, nameX: fx[0], nameY: [ftop + 16, rowY[0] + fh + between + 16], mid, pad: 8, to: ctop - 14, catalog: {cx: mid, cy: ctop + (CATALOG.h * ck) / 2, k: ck}};
  // the catalog open to everyone
  const mk = 1.4, crowd = {x: F.x, y: F.y + F.h - 387, w: F.w, h: 387}, cardTop = F.y + 24, cardBottom = cardTop + CATALOG.h * mk;
  const masses = {card: {cx: mid, cy: cardTop + (CATALOG.h * mk) / 2, k: mk}, crowd, coins: coinsIn(crowd), coin: 1.5, revenue: {x: mid, y: 510, k: 1.6},
    beam: {deg: 180, pts: [[mid - 90, cardBottom + 10], [mid + 90, cardBottom + 10], [mid + 330, crowd.y + 47], [mid - 330, crowd.y + 47]]}};
  // the mission and its three copies
  const tk = 1.55, tw = CARD.w * tk, th = CARD.h * tk, label = 40, under = 34, head = 54, gap = 14, side = 20;
  const ttop = F.y + (F.h - (label + th + under + 3 * (head + th) + 2 * gap)) / 2, sy = ttop + label, sx = F.x + side, rx = F.x + F.w - side - tw;
  const ys = [0, 1, 2].map(i => sy + th + under + head + i * (head + th + gap));
  const tree = {k: tk, w: tw, h: th, pad: 12, sx, sy, rx, ys, bus: (sx + rx) / 2, from: sy + th + 12, label: {x: sx, y: ttop + 18}, clientY: i => ys[i] - head / 2, client: 1.15};
  return {flow, masses, tree, arrow: 1.6}; // (`arrow`: how many times bigger the lines are drawn, as the cards are)
})();

// ---- a web page of the product edge to edge over the band: the web window with no border, corners or shadow (OversightCut.css), its 1600 px across the picture; one piece on
// the board All storyboards (`name`) ----
function Page({name, children}) {
  return <div className="iq2-report rc-lo-board" data-cut-part={name} style={{left: 0, top: 0, width: BOARD.w, height: BOARD.h}}>
    <div className="iq2-report-page rc-lo-page" style={{height: BOARD.h}}><div className="iq-ol-page">{children}</div></div>
  </div>;
}
// the web app's workspace, as the sections' web window has it (components/sections/StandardizingStage.jsx `WebWindow`)
const Web = ({children}) => <div className="ow-workspace iq-ow sec-pl sec-se-web" aria-label="Taskmaverick web">{children}</div>;

// ---- the consultant's marketplace: `second`: its second coming, with the new catalog (`lean`: how far it has popped in its row) ----
const catalogsAt = m => (m.second ? [...CATALOGS, {...LEAN, pop: m.lean ?? 1}] : CATALOGS);
function Marketplace({catalogs}) {
  return <Page name="Marketplace"><Web><MarketplacePage vendor={VENDOR} catalogs={catalogs} bundles={CONSULTING_PARTS.BUNDLES} missions={LISTED}/></Web></Page>;
}

// ---- a catalog by itself, as the marketplace shows it: placed by its middle (`at` {cx, cy, k}), scaled about it; one that is made pops in (`at.pop`); `label`: whose it is,
// over it ----
function Catalog({at, label = null}) {
  const p = clamp(at.pop ?? 1), q = POP(p);
  return <div className="rc-ic-catalog" data-cut-part="Catalog" style={{left: at.cx, top: at.cy, opacity: p < 1 ? clamp(p / 0.6).toFixed(3) : undefined, transform: `translate(-50%, -50%) scale(${(at.k * (p < 1 ? mix(0.86, 1, q) : 1)).toFixed(4)})`}}>
    {label ? <span className="rc-ic-catalog-label">{label}</span> : null}
    <CatalogCard vendor={VENDOR} c={LEAN}/>
  </div>;
}

// ---- a purple line through `pts` ([[x, y], ...], the film's px), drawn like a trim path (`p` 0 to 1); `head`: an arrow's head at its end once it is there (its last stretch
// goes to the right or down); `s`: how many times bigger it is drawn (the mobile film's cards are bigger). Its own svg, the picture's size ----
function Line({pts, p, head = false, s = 1}) {
  if (!(p > 0.001)) return null;
  const d = pts.map(([x, y], i) => `${i ? 'L' : 'M'}${round(x)} ${round(y)}`).join(''), [x, y] = pts.at(-1), [px, py] = pts.at(-2), down = Math.abs(y - py) > Math.abs(x - px);
  const tip = down ? `M${round(x - 10 * s)} ${round(y - 18 * s)}L${round(x)} ${round(y)}L${round(x + 10 * s)} ${round(y - 18 * s)}` : `M${round(x - 18 * s)} ${round(y - 10 * s)}L${round(x)} ${round(y)}L${round(x - 18 * s)} ${round(y + 10 * s)}`;
  return <svg className="rc-ic-lines" data-cut-part="Arrow" viewBox="0 0 1600 900" fill="none" stroke={PURPLE} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={d} pathLength="1" strokeDasharray="1" strokeDashoffset={(1 - clamp(p)).toFixed(4)} strokeWidth={3 * s}/>
    {head && p > 0.96 && <path d={tip} strokeWidth={4.5 * s} opacity={((clamp(p) - 0.96) / 0.04).toFixed(3)}/>}
  </svg>;
}

// ---- outside the product: the catalog open to everyone. `m`: the plan's state (how far the light is on, the crowd in, each coin and the revenue popped); `at`: where things
// stand (the plan's `MASSES`, or the mobile film's): the catalog, the light (`beam`: its four corners and where it shines to), the crowd's box, the coins, the revenue ----
function Masses({m, at}) {
  const b = at.beam, xs = b.pts.map(p => p[0]), ys = b.pts.map(p => p[1]), bx = Math.min(...xs), by = Math.min(...ys), cr = at.crowd, rv = at.revenue, pop = clamp(m.revenue.pop);
  return <div className="sec-ic-masses rc-ic-masses">
    {m.light > 0.001 && <div className="rc-ic-beam" data-cut-part="Light" aria-hidden="true" style={{left: bx, top: by, width: Math.max(...xs) - bx, height: Math.max(...ys) - by, opacity: m.light.toFixed(3),
      background: `linear-gradient(${b.deg}deg, rgb(255 255 255 / 38%), rgb(255 255 255 / 4%))`, clipPath: `polygon(${b.pts.map(([x, y]) => `${round(x - bx)}px ${round(y - by)}px`).join(', ')})`}}/>}
    <Catalog at={at.card}/>
    {m.crowd.op > 0.001 && <Img className="sec-ic-crowd-photo" data-cut-part="Crowd" src="/storyboard-art/crowd.webp" alt="" style={{left: cr.x, top: cr.y, width: cr.w, height: cr.h, opacity: m.crowd.op.toFixed(3), transform: `translateY(${m.crowd.rise.toFixed(2)}px)`}}/>}
    {at.coins.map((c, i) => { const p = clamp(m.coins[i].pop), z = POP(p); return p > 0.001 ? <span key={i} className="sec-ic-coin" data-cut-part="Coin" style={{left: c.x - 15, top: c.y - 15, opacity: clamp(p / 0.6).toFixed(3), transform: `translateY(${((1 - z) * 12).toFixed(2)}px) scale(${(at.coin * mix(0.6, 1, z)).toFixed(4)})`}}/> : null; })}
    {pop > 0.001 && <div className="sec-ic-revenue" data-iq-target="revenue" data-cut-part="Revenue" style={{left: rv.x, top: rv.y, opacity: clamp(pop / 0.6).toFixed(3), transform: `translateX(-50%) scale(${(rv.k * mix(0.85, 1, POP(pop))).toFixed(4)})`}}><b>+$18,400</b><span>a month · 312 businesses</span></div>}
  </div>;
}

// ---- the mission builder: the web app's own (components/web/WebMissionBuilder.jsx), the catalog's mission with the title it has at that second (it is made again for each
// letter: its fields are its own state); its Title is named for the cursor (field-title), as the sections' stage names it; `typing`: the field is clicked (its focus ring) ----
function Builder({title, typing}) {
  const root = useRef(null);
  useLayoutEffect(() => { root.current?.querySelector('.wa-builder-form input')?.setAttribute('data-iq-target', 'field-title'); });
  const mission = useMemo(() => builderMissionOf({...CONSULTING_PARTS.PREP_CONTENT, folder: LEAN.name, title}), [title]);
  return <div ref={root} className={`sec-se-builder rc-ic-builder${typing ? ' is-typing' : ''}`}><WebMissionBuilder key={title} mission={mission} type={mission.type}/></div>;
}
function BuilderPage({b}) {
  return <Page name="Mission builder"><Web><WebChrome tab="Marketplace"/><Builder title={b.title} typing={b.typing}/></Web></Page>;
}

// ---- a client: the section's own head (a store's sign, the client's name), its left at `c.x`, its middle at `c.y`; `k`: how many times bigger (the mobile film's) ----
function Client({c, k = 1}) {
  return <div className="sec-se-head rc-ic-client" data-cut-part={`Client ${c.name}`} style={{left: c.x, top: c.y, transform: `translateY(-50%) scale(${k})`}}>
    <span className="sec-se-place"><Ico d="store" className="sec-se-ic" sw={1.6}/></span><span className="sec-se-who"><b>{c.name}</b><small>Client</small></span>
  </div>;
}

// ---- the Data Board's rows and list, by the clock (Reporting & AI's film's ways, components/remotion/ReportingCut.jsx `RowPop`, `ListScroll`: put after the page, in its
// layer): the rows of a level that opens come in one after the other (`rows`: how far each level's have come, a straight 0 to 1) ----
const LEVELS = [['teams-block', true], ['people-block', true], ['missions-block', true]]; // (a block of blocks, each with its row first)
function RowsIn({rows}) {
  const me = useRef(null);
  useLayoutEffect(() => {
    const root = me.current?.parentElement;
    if (!root) return;
    LEVELS.forEach(([key, nested], n) => {
      const box = root.querySelector(`[data-iq-target="${key}"]`);
      if (!box) return;
      const list = [...box.children].map(el => (nested ? el.querySelector(':scope > .iq-dr-row') : el)).filter(Boolean), gap = Math.min(0.12, 0.5 / Math.max(1, list.length - 1)), p = rows[n] ?? 0;
      list.forEach((row, i) => {
        const q = clamp((p - 0.04 - i * gap) / 0.42);
        row.style.opacity = q < 1 ? OUT(q).toFixed(3) : '';
        row.style.transform = q < 1 ? `translateY(${((1 - OUT(q)) * 12).toFixed(2)}px)` : '';
      });
    });
  });
  return <i ref={me} hidden/>;
}
// ... and the list is where the plan says: from the place it was to the one it names (a row's top, measured on the rows as they are now), kept inside the list
function ReportScroll({scroll}) {
  const me = useRef(null);
  useLayoutEffect(() => {
    const root = me.current?.parentElement, win = root?.querySelector('.sec-scroll'), body = win?.querySelector('.iq-dr-body');
    if (!win || !body) return;
    const k = body.getBoundingClientRect().width / (body.offsetWidth || 1) || 1;
    const place = key => { if (key === 'top') return 0; const el = body.querySelector(`[data-iq-target="${key}"]`); return el ? (el.getBoundingClientRect().top - body.getBoundingClientRect().top) / k - 4 : 0; };
    const max = Math.max(0, body.offsetHeight - win.clientHeight);
    win.scrollTop = Math.min(max, Math.max(0, mix(place(scroll.from), place(scroll.to), scroll.p)));
  });
  return <i ref={me} hidden/>;
}

export default function ConsultingCut({words = null, hide = null, layout = null}) { // (`layout`: the variation's; 'narrator': the same film with the narrator's voice)
  const frame = useCurrentFrame(), config = useVideoConfig(), {fps} = config, stage = useRef(null), mobile = isMobile(config); // (a portrait picture: the mobile film, lib/remotion/mobileCore.mjs)
  const cut = useMemo(() => makeConsultingCut(words ?? undefined, {layout}), [words, layout]), t = cut.planAt ? cut.planAt(frame / fps) : frame / fps;
  const s = cut.stateAt(t), mk = s.market, fl = s.flow, ms = s.masses, bu = s.builder, tr = s.tree, bd = s.board, rp = s.report, va = s.value;
  const age = at => (cut.since ? cut.since(t, at) : t - at); // (the film's real seconds since a beat of its plan: a mobile card's desktop is seen first, by this)
  // the Team Board's rows at this second: they change with the whole seconds and with the unit that is opened, not with every picture
  const rows = useMemo(() => runRows(consultingRows(bd.opened), {elapsed: bd.elapsed}), [bd.elapsed, bd.opened]);
  const catalogs = catalogsAt(mk), F = MOB.flow, T = MOB.tree, arrow = mobile ? MOB.arrow : 1;
  // (THE MOBILE FILM, `MOB`: the same pieces in the same states, where the mobile stage has them. The horizontal film: the plan's own places, as they are)
  const cards = mobile ? fl.cards.map(c => ({...c, x: F.x[c.n % 2], y: F.rowY[c.n >> 1], k: F.k})) : fl.cards;
  const names = mobile ? fl.names.map((n, i) => ({...n, x: F.nameX, y: F.nameY[i]})) : fl.names;
  const stems = mobile ? fl.stems.map((l, i) => ({...l, pts: [[i % 2 ? F.x[1] - F.pad : F.x[0] + F.w + F.pad, F.rowY[i >> 1] + F.h / 2], [F.mid, F.rowY[i >> 1] + F.h / 2]]})) : fl.stems;
  const trunk = mobile ? {...fl.trunk, pts: [[F.mid, F.rowY[0] + F.h / 2], [F.mid, F.to]]} : fl.trunk;
  const made = mobile ? {...fl.catalog, ...F.catalog} : fl.catalog;
  const source = mobile ? {...tr.source, x: T.sx, y: T.sy, k: T.k} : tr.source, label = mobile ? {...tr.label, ...T.label} : tr.label;
  const copies = mobile ? tr.copies.map((c, i) => ({...c, card: {...c.card, x: T.rx, y: T.ys[i], k: T.k}, client: {...c.client, x: T.rx, y: T.clientY(i)},
    pts: [[T.bus, T.from], [T.bus, T.ys[i] + T.h / 2], [T.rx - T.pad, T.ys[i] + T.h / 2]]})) : tr.copies.map(c => ({...c, pts: [c.line.from, [c.line.bus, c.line.from[1]], [c.line.bus, c.line.to[1]], c.line.to]}));
  return <CutFrame cut={cut} t={t} hide={hide} stage={stage} over={<BoardMarks cut={cut} t={t} stage={stage} layer="board"/>}>
    {/* (the mobile film: the mobile stage, the one box the camera looks at: it never moves) */}
    {mobile && <MobileBox/>}
    <Held/>
    {/* 1, 2 · the consultant's marketplace, edge to edge over the band; its second coming has the new catalog (one piece on the board All storyboards: "Marketplace") */}
    {/* (the mobile film: the page on a desktop first, then its card, the Vendor filter and the catalogs two a row: ConsultingMobile.jsx. Its clock is the film's: the real
        seconds since the page first came, `B.board`) */}
    {mk.op > 0.001 && <Layer id="market" op={mk.op}>
      {mobile ? <MarketCard age={age(cut.B.board)} vendor={VENDOR} catalogs={catalogs}><Marketplace catalogs={catalogs}/></MarketCard> : <Marketplace catalogs={catalogs}/>}
    </Layer>}
    {/* 2 · the standards and the catalog they go into: the lines, the groups' names, the four cards, the catalog */}
    {/* (the mobile film: the cards two a row, the lines into the gap between the columns and down it, the catalog UNDER them: `MOB.flow`; no name over the catalog there, where
        the arrow comes down into it) */}
    {fl.op > 0.001 && <Layer id="flow" op={fl.op}>
      {stems.map(l => <Line key={l.id} pts={l.pts} p={l.p} s={arrow}/>)}
      <Line pts={trunk.pts} p={trunk.p} head s={arrow}/>
      {names.map(n => (n.op > 0.001 ? <Name key={n.text} x={n.x} y={n.y} op={n.op} text={n.text} part="Group name"/> : null))}
      {cards.map(c => <Card key={c.id} c={c} name={`Standard ${c.mission.title}`}/>)}
      {made.pop > 0.001 && <Catalog at={made} label={mobile ? null : `Marketplace · ${VENDOR.name}`}/>}
    </Layer>}
    {/* 3, 4 · outside the product: the catalog open to everyone, the light, the crowd, the coins, the monthly revenue */}
    {/* (the mobile film: the catalog at the top, the light going down, the crowd on the stage's bottom edge: `MOB.masses`) */}
    {ms.op > 0.001 && <Layer id="masses" op={ms.op}><Masses m={ms} at={mobile ? MOB.masses : MASSES}/></Layer>}
    {/* 5 · the mission builder, edge to edge over the band, its Title retyped (one piece: "Mission builder") */}
    {/* (the mobile film: the page on a desktop first, then its card with the product's own builder, bigger: its clock, the real seconds since the builder came, `B.builder`) */}
    {bu.op > 0.001 && <Layer id="builder" op={bu.op}>
      {mobile ? <BuilderCard age={age(cut.B.builder)} body={<Builder title={bu.title} typing={bu.typing}/>}><BuilderPage b={bu}/></BuilderCard> : <BuilderPage b={bu}/>}
    </Layer>}
    {/* 5, 6 · the marketplace's mission and the same mission at the three clients: the lines, the source's name and card, the clients' cards and names */}
    {/* (the mobile film: the source at the top, the three clients' UNDER it, the line going down out of the source and into each, a client's name OVER its card: `MOB.tree`) */}
    {tr.op > 0.001 && <Layer id="tree" op={tr.op}>
      {copies.map(c => <Line key={`line-${c.card.id}`} pts={c.pts} p={c.line.p} head s={arrow}/>)}
      <Name x={label.x} y={label.y} text={label.text} part="Source name"/>
      <Card c={source} name="Marketplace mission"/>
      {copies.map(c => <Card key={c.card.id} c={c.card} name={`Mission at ${c.client.name}`}/>)}
      {copies.map(c => <Client key={`client-${c.card.id}`} c={c.client} k={mobile ? T.client : 1}/>)}
    </Layer>}
    {/* 7, 8 · the client's Team Board, edge to edge over the band (one piece: "Team Board"): its unit unfolds, its list goes down three rows between two columns, by the clock;
        its columns are outlined by `BoardMarks` (the frame's `over`) */}
    {/* (the mobile film: the Overview's board draws its smaller card by itself there, the desktop first: CompactBoard.jsx; `ListScroll` does not move it) */}
    {bd.op > 0.001 && <Layer id="board" op={bd.op}>
      <div className="iq2-report rc-lo-board" data-cut-part="Team Board" style={{left: 0, top: 0, width: BOARD.w, height: BOARD.h}}>
        <div className="iq2-report-page rc-lo-page" style={{height: BOARD.h}}><div className="iq-ol-page"><OverviewBoard board="Team Board" view="Running" groupBy="Unit" tools="running" columns={BOARD_COLUMNS} rows={rows}/></div></div>
      </div>
      <RowsFold open={bd.fold.open} rows={bd.fold.rows}/>
      <ListScroll scroll={bd.scroll}/>
    </Layer>}
    {/* 9 · the Data Board, edge to edge over the band, opened level by level (the section's page names itself "Board" in its `bare` way) */}
    {/* (the mobile film: Reporting & AI's card, with the page itself as its desktop, by the real seconds since the page came, `B.report`; its rows come in and fold by the
        card's own styles, and it is not scrolled) */}
    {rp.op > 0.001 && <Layer id="report" op={rp.op}>
      {mobile
        ? <ReportingCard open={rp.open} rows={rp.rows} viewer={null} age={age(cut.B.report)}><ReportingStage state={{open: rp.open}} bare={BOARD}/></ReportingCard>
        : <ReportingStage state={{open: rp.open}} bare={BOARD}/>}
      {!mobile && <RowsIn rows={rp.rows}/>}
      {!mobile && <ReportScroll scroll={rp.scroll}/>}
    </Layer>}
    {/* 10, 11 · outside the product: the BI report on its monitor, its chart drawn by the clock (one piece: "Value report") */}
    {/* (the mobile film: the monitor first, as wide as the stage, then the report by itself in a card, its numbers two a row: `ValueCard`, by the real seconds since it came) */}
    {va.op > 0.001 && (mobile
      ? <Layer id="value" op={va.op}><ValueCard age={age(cut.B.value)} chart={va.chart}/></Layer>
      : <Layer id="value" op={va.op} part="Value report" box=".sec-ic-monitor" className="rc-ic-value"><ValueReport chart={va.chart} monitor={va.monitor}/></Layer>)}
  </CutFrame>;
}
