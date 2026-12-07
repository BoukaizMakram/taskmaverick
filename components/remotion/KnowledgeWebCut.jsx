'use client';
// KNOWLEDGE CONTINUITY, the website's film (lib/remotion/knowledgeWebCut.mjs: its plan, and whose way each scene is). Every piece of the product drawn here is an old film's
// own, exported: Standardizing Enterprise's Library page, side panel and mission builder, Powering Franchising's Marketplace, Training Innovation's tablet with its team and
// its Knowledge Base, the section films' cards, phones and arrows. What is this film's: the two drawn scenes and the titles' drawings (KnowledgeWebMotion.jsx), the three
// sources and a Media mission's lesson badge of scene 4, and where each thing stands in the vertical film (`MOB`: one thing under the other, the camera never moves).
import {Fragment, useLayoutEffect, useMemo, useRef} from 'react';
import {Img, useCurrentFrame, useVideoConfig} from 'remotion';
import {CutFrame, CutVideo, MobileBox} from './CutParts';
import {BoardMarks} from './BoardParts';
import {Arrow, ArrowDown, Card, Crew, Device, Layer, Name} from './SectionParts';
import {LibraryCard} from './StandardizingCard';
import {MarketCard} from './FranchisingMobile';
import {MotionTablet, running} from './MotionBoard';
import {MotionKept, MotionRevenue, MotionShelf, MotionStore, MotionTribal} from './KnowledgeWebMotion';
import PhoneShell from '../PhoneShell';
import MissionChip from '../MissionChip';
import WebMissionBuilder from '../web/WebMissionBuilder';
import {KnowledgeBase} from '../ImprovedQualityV2Panels';
import {Ico, LibraryPage, MissionSidePanel, WebChrome, builderMissionOf} from '../sections/StandardizingStage';
import {MARKET_IMAGES, MarketplacePage} from '../sections/FranchisingStage';
import {LEARNING_MISSIONS} from '../sections/LearningStage';
import {AVATAR} from '../sections/parts';
import {BOARD, BUNDLES, CATALOGS, ISLAND, KB, KINDS, LAP, LIBRARY_ROWS, MARKET_MISSIONS, MISSION_DATA, ON_PHONE, OVER, SPREAD, TABLET, TABLET_TITLES, TABLET_WORK, VENDOR, makeKnowledgeWebCut} from '@/lib/remotion/knowledgeWebCut.mjs';
import {POP, clamp, mix} from '@/lib/remotion/cutCore.mjs';
import {CARD, DEVICE} from '@/lib/remotion/sectionCore.mjs';
import {layerMotion} from '@/lib/remotion/motionCore.mjs';
import {MOBILE, isMobile} from '@/lib/remotion/mobileCore.mjs';
import {TABLET as TABLET_PX} from '@/lib/remotion/efficiencyCut.mjs';
import '../EfficiencyStoryDemo.css';
import '../ImprovedQualityDemo.css';
import '../ImprovedQualityV2Demo.css';     // .iq2-report (the web window)
import '../LiveOversightDemo.css';         // .iq-ow-*, .iq-ol-page (the web app's table)
import '../EfficiencyV2Demo.css';
import '../web/web.css';                   // .ow-* (the workspace), .wa-* (the mission builder)
import '../sections/sections.css';
import '../sections/sectionStyles';        // .sec-se-* (the library, the side panel), .sec-pf-* (the marketplace)
import './OversightCut.css';               // .rc-lo-board, .rc-lo-page: a web page edge to edge
import './QualityCut.css';                 // .rc-iq-kb, .rc-iq-tablet: the tablet's menu and the Knowledge Base over its board
import './StandardizingCut.css';           // .rc-se-builder, .rc-se-edit*: the mission builder
import './KnowledgeWebCut.css';

const PURPLE = '#7b3cf0';
const round = n => Math.round(n * 100) / 100;
const PICS = {retail: MARKET_IMAGES.retail, consulting: MARKET_IMAGES.consulting, audits: MARKET_IMAGES.audits};
const CATS = CATALOGS.map(c => ({...c, img: PICS[c.pic]}));

// ---- where each thing stands in the vertical film (the mobile stage, `MOBILE.frame`: x 370 to 1230, y 6 to 1106) ----
const MOB = (() => {
  const F = MOBILE.frame, mid = F.x + F.w / 2;
  // 4 · the three sources in a row at the top, an arrow down, the eight cards two a row under them
  const kk = 1.22, kw = CARD.w * kk, kh = CARD.h * kk, kgap = 14, pill = {w: 272, h: 70}, srcY = F.y + 26, gy = srcY + pill.h + 96, gx = mid - (2 * kw + 16) / 2;
  const kinds = {k: kk, srcAt: i => ({x: mid - (3 * pill.w + 2 * 16) / 2 + i * (pill.w + 16), y: srcY}), at: i => ({x: gx + Math.floor(i / 4) * (kw + 16), y: gy + (i % 4) * (kh + kgap)}),
    arrow: {from: [mid, srcY + pill.h + 12], to: [mid, gy - 12]}, pill};
  // 5 · the tablet, its frame as wide as the stage (Training Innovation's)
  const tw = F.w * TABLET_PX.w / TABLET_PX.frame.w, tk = tw / TABLET_PX.w;
  const tablet = {x: F.x - TABLET_PX.frame.x * tk, y: F.y + (F.h - TABLET_PX.frame.h * tk) / 2 - TABLET_PX.frame.y * tk, w: tw};
  // 6 · the two phones side by side (Standardizing's)
  // (0.9 of their size, 60 px clear of the picture's sides, the faces on their islands whole)
  const ok = 0.9, between = 24, ox = mid - (2 * DEVICE.w * ok + between) / 2, over = {k: ok, y: F.y + (F.h - DEVICE.h * ok) / 2, xs: [ox, ox + DEVICE.w * ok + between]};
  // 7, 9, 10 · a mission and its copies: the source at the top left, its copies UNDER it at the right, a line down out of the source into each, who each is for OVER its card
  const stack = n => { const side = 20, sk = n > 2 ? 1.7 : 2.0, ck = n > 2 ? 1.5 : 1.8, sh = CARD.h * sk, cw = CARD.w * ck, ch = CARD.h * ck, label = 28, under = 28, head = 56, gap = n > 2 ? 16 : 30, pad = 12;
    const top = F.y + (F.h - (label + sh + under + n * (head + ch) + (n - 1) * gap)) / 2, sx = F.x + side, cx = F.x + F.w - side - cw, sy = top + label, first = sy + sh + under;
    return {sk, ck, pad, sx, sy, labelY: top + 10, cx, cw, ch, head, bus: sx + 64, from: sy + sh + pad, headY: i => first + i * (head + ch + gap), y: i => first + head + i * (head + ch + gap)}; };
  // the mission builder's card (Standardizing's `BuilderCard`: a box 500 px wide seen as wide as the card)
  const edit = {x: F.x, y: F.y, w: F.w, k: F.w / 500, top: 84, h: 1014};
  return {kinds, tablet, over, stack, edit, arrow: 1.7};
})();

// ---- the purple lines (the flows'): out of a mission, along a bus, into its copy ----
function Fork({l}) { // (Standardizing's: level out of the source, up or down the bus, level into the copy)
  const [x1, y1] = l.from, [x2, y2] = l.to, b = l.bus;
  return <svg className="rc-kc-lines" data-cut-part="Arrow" viewBox="0 0 1600 900" fill="none" stroke={PURPLE} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={`M${round(x1)} ${round(y1)}L${round(b)} ${round(y1)}L${round(b)} ${round(y2)}L${round(x2)} ${round(y2)}`} pathLength="1" strokeDasharray="1" strokeDashoffset={(1 - l.p).toFixed(4)} strokeWidth="3"/>
    {l.p > 0.96 && <path d={`M${round(x2 - 18)} ${round(y2 - 10)}L${round(x2)} ${round(y2)}L${round(x2 - 18)} ${round(y2 + 10)}`} strokeWidth="4.5" opacity={((l.p - 0.96) / 0.04).toFixed(3)}/>}
  </svg>;
}
function Branch({x, p}) { // (Franchising's: down out of the source to a bus, along it, down to the copy)
  const S = SPREAD, y = S.tip;
  return <svg className="rc-kc-lines" data-cut-part="Arrow" viewBox="0 0 1600 900" fill="none" stroke={PURPLE} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={`M${S.mid} ${round(S.from)}L${S.mid} ${round(S.bus)}L${round(x)} ${round(S.bus)}L${round(x)} ${round(y)}`} pathLength="1" strokeDasharray="1" strokeDashoffset={(1 - p).toFixed(4)} strokeWidth="3"/>
    {p > 0.96 && <path d={`M${round(x - 10)} ${round(y - 18)}L${round(x)} ${round(y)}L${round(x + 10)} ${round(y - 18)}`} strokeWidth="4.5" opacity={((p - 0.96) / 0.04).toFixed(3)}/>}
  </svg>;
}
function ForkDown({from, to, p, s = 1}) { // (the vertical film: down out of the source, level into the copy)
  const [x1, y1] = from, [x2, y2] = to;
  return <svg className="rc-kc-lines" data-cut-part="Arrow" viewBox="0 0 1600 900" fill="none" stroke={PURPLE} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={`M${round(x1)} ${round(y1)}L${round(x1)} ${round(y2)}L${round(x2)} ${round(y2)}`} pathLength="1" strokeDasharray="1" strokeDashoffset={(1 - p).toFixed(4)} strokeWidth={3 * s}/>
    {p > 0.96 && <path d={`M${round(x2 - 18 * s)} ${round(y2 - 10 * s)}L${round(x2)} ${round(y2)}L${round(x2 - 18 * s)} ${round(y2 + 10 * s)}`} strokeWidth={4.5 * s} opacity={((p - 0.96) / 0.04).toFixed(3)}/>}
  </svg>;
}

// ---- who a copy is for: a person's or a team's faces and name (Standardizing's), or a client's place and name (Franchising's) ----
const Faces = ({faces, s}) => <span className="rc-kc-faces">{faces.map((src, i) => <Img key={src} className="rc-kc-face" src={src} alt="" style={{width: s, height: s, marginLeft: i ? -s * LAP : 0}}/>)}</span>;
function Who({who, f, over = false}) {
  return <div className={`rc-kc-who${over ? ' is-over' : ''}`} data-cut-part={`${who.faces.length > 1 ? 'Team' : 'Person'} ${who.name}`} style={over ? {left: f.x, top: f.y, height: f.h} : {left: f.x, top: f.mid, width: f.w}}>
    <Faces faces={who.faces} s={f.s}/><b>{who.name}</b>{over ? null : <small>{who.sub}</small>}
  </div>;
}
function Place({name, role, x, y, op = 1, line = false, k = 1}) {
  return <div className={`rc-kc-place${line ? ' is-line' : ''}`} data-cut-part={`${role} ${name}`} style={{left: x, top: y, opacity: op < 1 ? op.toFixed(3) : undefined, transform: line ? `scale(${k})` : undefined}}>
    <div className="sec-se-head"><span className="sec-se-place"><Ico d="store" className="sec-se-ic" sw={1.6}/></span><span className="sec-se-who"><b>{name}</b><small>{role}</small></span></div>
  </div>;
}
function IslandFaces({who, x, y, k}) {
  const s = ON_PHONE * k, n = who.faces.length, w = s * (n - (n - 1) * LAP);
  return <div className="rc-kc-faces is-island" data-cut-part={`${n > 1 ? 'Team' : 'Person'} ${who.name}`} style={{left: x + (DEVICE.w * k - w) / 2, top: y + ISLAND * k - s / 2}}>
    {who.faces.map((src, i) => <Img key={src} className="rc-kc-face" src={src} alt="" style={{width: s, height: s, marginLeft: i ? -s * LAP : 0}}/>)}
  </div>;
}
// a mission on a phone's board (Standardizing's)
function BoardCard({c}) {
  const pop = c.pop ?? 1;
  return <div className="es-phone-mission sec-phone-card rc-kc-posted" data-iq-target={c.id} style={pop < 1 ? {opacity: Math.min(1, pop * 1.6).toFixed(3), transform: `scale(${(0.86 + 0.14 * POP(clamp(pop))).toFixed(4)})`} : undefined}>
    <MissionChip kind={c.kind} points={c.points} title={c.title} date="09-23-26" time={c.time ?? '08:00 AM'} pillTime={c.pill}/>
  </div>;
}

// ---- 4 · what was learned: a source (mine), and a Media mission's lesson (a badge on its card's corner) ----
const SRC_ICON = {
  strategy: <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.2" fill="none" stroke="currentColor" strokeWidth="2"/><circle cx="12" cy="12" r="3.4" fill="currentColor"/><path d="M12 1.8v4M12 18.2v4M1.8 12h4M18.2 12h4" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>,
  experience: <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.8l2.75 5.9 6.45.75-4.78 4.4 1.28 6.37L12 17.05l-5.7 3.17 1.28-6.37L2.8 9.45l6.45-.75z" fill="currentColor"/></svg>,
  knowledge: <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 6.2C9.8 4.6 6.8 4.2 3.4 4.8v13c3.4-.6 6.4-.2 8.6 1.4 2.2-1.6 5.2-2 8.6-1.4v-13c-3.4-.6-6.4-.2-8.6 1.4zM12 6.2v13" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>,
};
const LESSON_ICON = {
  Audio: <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5v5h3.6l4.9 4V5.5l-4.9 4zM15.6 8.6a5 5 0 0 1 0 6.8M18 6a8.6 8.6 0 0 1 0 12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  Video: <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2.8" y="5.4" width="18.4" height="13.2" rx="3" fill="none" stroke="currentColor" strokeWidth="2"/><path d="M10 9v6l5-3z" fill="currentColor"/></svg>,
  Image: <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4.6" width="18" height="14.8" rx="2.6" fill="none" stroke="currentColor" strokeWidth="2"/><circle cx="8.6" cy="9.6" r="1.7" fill="currentColor"/><path d="M4.4 17.2l5-5.2 3.6 3.6 2.6-2.4 4 4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>,
};
function Source({s, at, k = 1}) {
  const q = POP(clamp(s.pop));
  return <div className="rc-kc-src" data-cut-part={`Source ${s.label}`} style={{left: at.x, top: at.y, width: KINDS.pill.w, height: KINDS.pill.h, opacity: clamp(s.pop / 0.6).toFixed(3), transform: `scale(${(k * mix(0.8, 1, q)).toFixed(4)})`}}>
    <em>{SRC_ICON[s.id]}</em><b>{s.label}</b>
  </div>;
}
function Lesson({c, at, k}) {
  const q = POP(clamp((c.pop - 0.35) / 0.65)), h = CARD.h * k;
  return <span className="rc-kc-lesson" data-cut-part={`Lesson ${c.lesson}`} style={{left: at.x + 15 * k, top: at.y + h - 13 * k, opacity: clamp((c.pop - 0.35) / 0.3).toFixed(3), transform: `translate(0, -100%) scale(${(k * mix(0.6, 1, q)).toFixed(4)})`}}>{LESSON_ICON[c.lesson]}{c.lesson}</span>;
}

// ---- 5 · the team's tablet (Training Innovation's `Tablet`, with this film's one move): its board, the mission Anna F takes gliding to Claimed, its menu, the Knowledge
// Base over its board and the item that is opened, a photograph ----
function Tablet({k, tab}) {
  const at = k.work.at;
  const boards = useMemo(() => {
    const first = LEARNING_MISSIONS().map(m => ({...m, title: TABLET_TITLES[m.title] ?? m.title}));
    const taken = first.map(m => (m.id !== TABLET_WORK.id ? m : {...m, status: 'claimed', lane: 0, performer: TABLET_WORK.name, performerAvatar: AVATAR[TABLET_WORK.by], executionSeconds: 0}));
    return [running(first), running(taken, {claimedAt: {[TABLET_WORK.id]: at}})];
  }, [at]);
  const step = Math.min(k.work.step, 1);
  const item = {items: KB.items, opened: KB.opened, title: KB.title, node: <Img className="rc-kc-kbpic" src={KB.picture} alt=""/>};
  const overlay = k.kb > 0.001 ? <div className="rc-iq-kb" style={{'--rc-shade': k.kb.toFixed(3)}}><KnowledgeBase frame={{kb: {reveal: k.kb, since: k.kbSince + 1, viewer: k.viewer, video: 0}}} playing speed={1} Video={CutVideo} item={item}/></div> : null;
  return <MotionTablet tab={tab} title="Operations Team" to={boards[step]} from={step ? boards[0] : null} p={k.work.p} elapsed={k.elapsed} menuOpen={k.menu} overlay={overlay} vars={{'--rc-menu': k.menuPop.toFixed(3)}}/>;
}

// ---- the web pages: one page edge to edge over the band (Standardizing's `Page`) ----
function Page({part = 'Board', label, op = 1, children}) {
  return <div className="iq2-report rc-lo-board" data-cut-part={part} style={{left: 0, top: 0, width: BOARD.w, height: BOARD.h, opacity: op < 1 ? op.toFixed(3) : undefined}}>
    <div className="iq2-report-page rc-lo-page" style={{transform: 'translateX(0px)', width: BOARD.w, height: BOARD.h}}><div className="iq-ol-page">
      <div className="ow-workspace iq-ow sec-pl sec-se-web" aria-label={label}>{children}</div>
    </div></div>
  </div>;
}
// the product's mission builder with the film's mission (Standardizing's `Builder`, whose mission has the section's own teams): its first field is the Title, what the cursor clicks
function Builder({title}) {
  const root = useRef(null);
  useLayoutEffect(() => { root.current?.querySelector('.wa-builder-form input')?.setAttribute('data-iq-target', 'field-title'); });
  const mission = useMemo(() => builderMissionOf({...MISSION_DATA, title}), [title]);
  return <div ref={root} className="sec-se-builder rc-se-builder"><WebMissionBuilder key={title} mission={mission} type={mission.type}/></div>;
}
// (the vertical film: the builder in a card, Standardizing's `BuilderCard` with this film's builder)
// THE VERTICAL FILM: a page's card says the page's name in its header, and what the plan outlines on the page's TAB is outlined there: the header is given the tab's name.
// (The card is before the desktop in the page, so it is the one found once it is there; this stands in the art, so it is done before the frame measures its outlines)
function CardTab({target}) {
  const ref = useRef(null);
  useLayoutEffect(() => { ref.current?.parentElement?.querySelector('.mcb-card .mcb-top b')?.setAttribute('data-iq-target', target); });
  return <i ref={ref} hidden/>;
}
function BuilderCardM({op = 1, title}) {
  const E = MOB.edit;
  return <div className="mcb rc-se-edit" style={op < 1 ? {opacity: op.toFixed(3)} : undefined}>
    <div className="mcb-card" data-cut-part="Mission builder" data-cut-compact="" style={{display: 'block', left: E.x, top: E.y, width: E.w, height: E.top + E.h}}>
      <header className="mcb-top"><Img src="/mission-logo.png" alt=""/><b>Missions · Edit Mission</b></header>
      <div className="rc-se-edit-in" style={{top: E.top, width: E.w / E.k, height: E.h / E.k, transform: `scale(${E.k})`}}><div className="ow-workspace iq-ow sec-pl sec-se-web"><Builder title={title}/></div></div>
    </div>
  </div>;
}
const panelOf = (w, open) => <MissionSidePanel mission={MISSION_DATA} tab={w.tab} people={w.assigned} teams={w.assigned} open={open}/>;
const libraryOf = (w, open) => <Page label="Taskmaverick web: Missions, Main Library"><LibraryPage rows={LIBRARY_ROWS} pulled={w.pulled} panel={panelOf(w, open)}/></Page>;
const marketOf = m => <Page part="Marketplace" label="Taskmaverick web: Missions, Marketplace">
  <MarketplacePage vendor={VENDOR} catalogs={CATS.map(c => ({...c, pop: m.pops[c.id] ?? 1}))} bundles={BUNDLES} imported={m.imported} missions={MARKET_MISSIONS}/>
</Page>;

// ---- a mission and its copies in the vertical film (the tree's and the spread's): `heads[i]` who a copy is for, over its card ----
function Stack({n, label, source, copies, lines, heads}) {
  const T = MOB.stack(n);
  return <>
    <Name x={T.sx} y={T.labelY} text={label} part="Label"/>
    {copies.map((c, i) => (lines[i] > 0.001 ? <ForkDown key={`line-${c.id}`} from={[T.bus, T.from]} to={[T.cx - T.pad, T.y(i) + T.ch / 2]} p={lines[i]} s={MOB.arrow}/> : null))}
    <Card c={{...source, x: T.sx, y: T.sy, k: T.sk}} name="Source mission"/>
    {copies.map((c, i) => <Card key={c.id} c={{...c, x: T.cx, y: T.y(i), k: T.ck}} name={`Copy ${i + 1}`}/>)}
    {heads.map((h, i) => <Fragment key={i}>{h({x: T.cx, y: T.headY(i), h: T.head})}</Fragment>)}
  </>;
}

export default function KnowledgeWebCut({words = null, hide = null, layout = null, captions = false}) {
  const frame = useCurrentFrame(), config = useVideoConfig(), {fps} = config, stage = useRef(null), mobile = isMobile(config);
  const cut = useMemo(() => makeKnowledgeWebCut(words ?? undefined, {layout}), [words, layout]), t = cut.planAt ? cut.planAt(frame / fps) : frame / fps;
  const s = cut.stateAt(t), w = s.web, kd = s.kinds, o = s.over, tr = s.tree, cd = s.cards;
  const mo = mobile ? null : cut.look?.motion, move = id => layerMotion(mo, id, t);
  const KP = mobile ? MOB.kinds : KINDS;
  // (the vertical film: the phones take the card's place, they do not stand over it: the card goes first, then they come, and back the same way; one screen at a time)
  const cardOut = Math.min(1, o.op / 0.4), phonesOp = mobile ? Math.max(0, (o.op - 0.4) / 0.6) : o.op;
  return <CutFrame cut={cut} t={t} hide={hide} stage={stage} captions={captions}>
    {mobile && <MobileBox/>}
    {/* the titles' drawings (the motion look only; no words): round the opening title, round "an innovative mechanism", under the closing title */}
    {mo?.scenes && <Layer id="tribal"><MotionTribal sc={mo.scenes.tribal} t={t}/></Layer>}
    {mo?.scenes && <Layer id="shelf"><MotionShelf sc={mo.scenes.shelf} t={t}/></Layer>}
    {mo?.scenes && <Layer id="kept"><MotionKept sc={mo.scenes.kept} t={t}/></Layer>}
    {/* 2 · what is in heads, binders and notes flows into the product's mark and out to a team (drawn; every telling) */}
    <Layer id="store"><MotionStore sc={cut.drawn.store} t={t} mobile={mobile}/></Layer>
    {/* 3, 6 to 8, 10 · the web pages, edge to edge over the band: the Library (its side panel; the builder over it), the Marketplace, the Marketplace's builder */}
    {/* (the vertical film: each page's smaller card, the desktop first; the side panel a sheet in the card; the builder's card) */}
    {w.op > 0.001 && <Layer id="web" op={w.op}>
      {w.page === 'library' ? (mobile ? <>
        <LibraryCard age={w.since} op={(1 - cardOut) * (1 - w.builder)} rows={LIBRARY_ROWS} pulled={w.pulled} sheet={w.panel} panel={panelOf(w, 1)}>{libraryOf({...w, pulled: null}, 0)}</LibraryCard>
        <CardTab target="tab-main-library"/>
        {w.builder > 0.001 && <BuilderCardM op={w.builder} title={w.title}/>}
      </> : <>
        {libraryOf(w, w.panel)}
        {w.builder > 0.001 && <Page part="Mission builder" label="Taskmaverick web: Edit Mission" op={w.builder}><WebChrome tab="Main Library"/><Builder title={w.title}/></Page>}
      </>) : w.page === 'market' ? (mobile
        ? <><MarketCard age={w.market.since} pops={w.market.pops} imported={w.market.imported} vendor={VENDOR} catalogs={CATS}>{marketOf(w.market)}</MarketCard><CardTab target="tab-marketplace"/></>
        : marketOf(w.market))
        : (mobile ? <BuilderCardM title={w.edit.title}/> : <Page part="Mission builder" label="Taskmaverick web: Edit Mission"><WebChrome tab="Marketplace"/><Builder title={w.edit.title}/></Page>)}
      {w.page === 'library' && <BoardMarks cut={cut} t={t} stage={stage} layer="web"/>}{/* (the vertical film: the card's own Title column) */}
    </Layer>}
    {/* 4 · the three sources, the arrow, the eight kinds of mission (a Media mission's lesson on its corner) */}
    {kd.op > 0.001 && <Layer id="kinds" op={kd.op} move={move('kinds')}>
      {kd.arrow.op > 0.001 && (mobile ? <ArrowDown a={{...MOB.kinds.arrow, op: kd.arrow.op}} s={MOB.arrow}/> : <Arrow a={kd.arrow}/>)}
      {kd.srcs.map((src, i) => (src.pop > 0.001 ? <Source key={src.id} s={src} at={KP.srcAt(i)} k={mobile ? MOB.kinds.pill.w / KINDS.pill.w : 1}/> : null))}
      {kd.cards.map(c => <Card key={c.id} c={mobile ? {...c, ...MOB.kinds.at(c.n), k: MOB.kinds.k} : c} name={`Mission ${c.mission.title}`}/>)}
      {kd.cards.map(c => (c.lesson ? <Lesson key={`l-${c.id}`} c={c} at={mobile ? MOB.kinds.at(c.n) : c} k={mobile ? MOB.kinds.k : KINDS.k}/> : null))}
    </Layer>}
    {/* 5 · the team's tablet, its team at its left, the Knowledge Base over its board */}
    {s.tablet.op > 0.001 && <Layer id="tablet" op={s.tablet.op} part="Tablet" box=".rc-device" move={move('tablet')}><Tablet k={s.tablet} tab={mobile ? MOB.tablet : TABLET}/></Layer>}
    {s.tablet.op > 0.001 && s.tablet.team && <Layer id="crew" op={s.tablet.op * s.tablet.team.op} group="Team"><Crew people={s.tablet.team.people.map(p => ({...p, src: AVATAR[p.who]}))} board={'[data-rc-layer="tablet"]'} inside={mobile} op={s.tablet.team.op} on={s.tablet.team.on}/></Layer>}
    {/* 6 · the two phones the mission is assigned to, ON TOP OF THE PAGE (the page dimmed under them, its side panel not) */}
    {phonesOp > 0.001 && <Layer id="people" op={phonesOp} className="rc-kc-over" move={move('people')}>
      {!mobile && <div className="rc-kc-shade" style={{width: OVER.room, height: BOARD.h}}/>}
      {o.phones.map((ph, i) => { const x = mobile ? MOB.over.xs[i] : ph.x, y = mobile ? MOB.over.y : ph.y, k = mobile ? MOB.over.k : ph.k;
        return <Fragment key={ph.who.id}>
          <Device x={x} y={y} k={k} name={`Phone ${ph.who.name}`}>
            <PhoneShell title={ph.who.board} tabs={[{label: `Open - ${ph.cards.length}`, active: true}, {label: 'Claimed - 0'}, {label: 'Closed - 1'}]}>
              {ph.cards.map(c => <BoardCard key={c.id} c={c}/>)}
            </PhoneShell>
          </Device>
          <IslandFaces who={ph.who} x={x} y={y} k={k}/>
        </Fragment>; })}
    </Layer>}
    {/* 7 · the library's mission and its two copies (Standardizing's tree) */}
    {tr.op > 0.001 && <Layer id="tree" op={tr.op}>
      {mobile ? <Stack n={2} label={tr.label.text} source={tr.source} copies={tr.copies.map(c => c.card)} lines={tr.copies.map(c => c.line.p)}
        heads={tr.copies.map(c => f => <Who who={c.who} f={{...f, s: 48}} over/>)}/> : <>
        {tr.copies.map(c => (c.line.p > 0.001 ? <Fork key={`line-${c.who.id}`} l={c.line}/> : null))}
        <Name x={tr.label.x} y={tr.label.y} text={tr.label.text} part="Label"/>
        <Card c={tr.source} name="Library mission"/>
        {tr.copies.map(c => <Card key={c.card.id} c={c.card} name={`Copy ${c.who.name}`}/>)}
        {tr.copies.map(c => <Who key={`who-${c.who.id}`} who={c.who} f={c.face}/>)}
      </>}
    </Layer>}
    {/* 9, 10 · the marketplace's mission and each client's copy (Franchising's spread) */}
    {cd.op > 0.001 && <Layer id="cards" op={Math.min(1, cd.op)}>
      {mobile ? <Stack n={3} label={cd.label.text} source={cd.source} copies={cd.copies.map(c => c.card)} lines={cd.copies.map(c => c.line)}
        heads={cd.copies.map(c => f => <Place name={c.name} role={c.role} x={f.x} y={f.y + 4} op={c.head} line k={1.15}/>)}/> : <>
        <Name x={cd.label.x} y={cd.label.y} text={cd.label.text} part="Marketplace name"/>
        {cd.copies.map((f, i) => (f.line > 0.001 ? <Branch key={`line-${f.id}`} x={SPREAD.cx(CD_AT[f.id])} p={f.line}/> : null))}
        <Card c={cd.source} name="Marketplace mission"/>
        {cd.copies.map(f => <Card key={f.id} c={f.card} name={`Mission ${f.name}`}/>)}
        {cd.copies.map(f => <Place key={`at-${f.id}`} name={f.name} role={f.role} x={SPREAD.cx(CD_AT[f.id])} y={SPREAD.headY} op={f.head}/>)}
      </>}
    </Layer>}
    {/* 11 · the marketplace made public, its adopters, the revenue a month (drawn; every telling) */}
    <Layer id="revenue"><MotionRevenue sc={cut.drawn.revenue} t={t} mobile={mobile}/></Layer>
  </CutFrame>;
}
const CD_AT = {harbor: 0, north: 1, main: 2};
