'use client';
// Powering Franchising, the Remotion cut: a Remotion composition (1600 x 900 drawn, scaled to the video's size) made of the product's own pieces, each set by
// lib/remotion/franchisingCut.mjs as a function of the time (why it is told this way: the top of that file). WRITTEN, NOT LOOKED AT OR PLAYED (the user, 2026-11-24: "now do risk
// and knowledge and do their mobile version"); it is not registered yet (lib/remotion/cuts.mjs, components/remotion/index.js: someone else's to do).
// Props (Remotion's input props): `words`, the words retyped ({key: text}, lib/remotion/cutWords.mjs: the cut is made from them, `makeFranchisingCut`), `hide`, the key of the text
// being retyped, `layout` ('narrator': the same film with the narrator's voice).
// The frame, the title, the words, the cursor and the outlines are every cut's (components/remotion/CutParts.jsx); the layer, the cards, THE PHONE are the section films'
// (components/remotion/SectionParts.jsx); the Team Board is every dashboard's (components/sections/MonitoringStage.jsx `OverviewBoard`, components/remotion/BoardParts.jsx). The
// art, one layer a kind of scene (`data-rc-layer`: what the cursor presses and what is outlined is found in it):
//   market   the web app's Missions › Marketplace, edge to edge over the band (the section's stage in its `bare` way): the franchisor's catalogs coming in, Import pressed
//   cards    ONE MISSION SENT TO MANY: the marketplace's own card, a purple line branching down to each franchisee (a store and its name), each one's copy under it; the second
//            time, the new title on all of them
//   builder  the web app's mission builder, edge to edge (the stage's `bare` way): its Title as it is typed
//   board    the Overview's Team Board, edge to edge: the film's own rows, ONE location opened by the cursor, its rows unfolding (`RowsFold`), its timers running (`runRows`)
//   phone    the auditor's phone (`Device` round a PhoneShell), big, at the left of its words, her face on its island: the brand audits posted on its board, then Main Street's
//            opened in it (the section's `AuditMission`, as wide as the phone's screen: `IN_PHONE`, in a `.rc-sp-inphone` box), its page swiped up, its video played
//   web      the web app's Usage Report, edge to edge: Gallery View ticked, its pictures open, the page going down through them
// On the board All storyboards every piece is a layer of its own (`data-cut-part`). Classes of its own: .rc-pf-* (components/remotion/FranchisingCut.css).
// IN THE MOBILE FILM (a vertical picture, `isMobile`) the same pieces, in the same states at the same seconds, are laid out in the mobile stage, one thing under the other: `MOB`
// below; the three web pages are then their smaller cards (components/remotion/FranchisingMobile.jsx) and the Team Board the approved card (components/remotion/CompactBoard.jsx).
import {useMemo, useRef} from 'react';
import {Img, useCurrentFrame, useVideoConfig} from 'remotion';
import {CutFrame, MobileBox} from './CutParts';
import {Card, Device, Layer, Name} from './SectionParts';
import {RowsFold} from './BoardParts';
import {CompactBoardContext} from './CompactBoard';
import {BuilderCard, GalleryCard, MarketCard} from './FranchisingMobile'; // (the web pages' smaller cards: the mobile film only)
import PhoneShell from '../PhoneShell';
import MissionChip from '../MissionChip';
import UsageReport, {ReportTree} from '../UsageReport';
import FranchisingStage, {AuditMission, FRANCHISE} from '../sections/FranchisingStage';
import {Ico} from '../sections/StandardizingStage';
import {OverviewBoard, runRows} from '../sections/MonitoringStage'; // (the Overview's board given its rows as data, and its rows as they are `elapsed` s later)
import {REPORT_GROUPS, reportTree} from '@/lib/liveOversightData.mjs';
import {BOARD, BOARD_COLUMNS, IN_PHONE, ISLAND, ON_PHONE, RANGE, SPREAD, franchiseRows, makeFranchisingCut} from '@/lib/remotion/franchisingCut.mjs';
import {POP, clamp, mix} from '@/lib/remotion/cutCore.mjs';
import {CARD, DEVICE} from '@/lib/remotion/sectionCore.mjs';
import {MOBILE, isMobile} from '@/lib/remotion/mobileCore.mjs';
import '../EfficiencyStoryDemo.css';       // (the films' shared pieces the sections' art leans on, as components/sections/SectionStage.jsx imports them)
import '../ImprovedQualityDemo.css';       // .iq-ur-* (the Usage Report)
import '../ImprovedQualityV2Demo.css';     // .iq2-report (the web window), .iq2-mission (the audit's panel)
import '../LiveOversightDemo.css';         // .iq-ow-*, .iq-ol-page, .iq-lo-usage (the Overview, the report's gallery)
import '../EfficiencyV2Demo.css';
import '../web/web.css';                   // .ow-* (the workspace), .wa-* (the mission builder)
import '../sections/sections.css';
import '../sections/sectionStyles';        // .sec-pf-* (the marketplace), .sec-se-* (the web window's page, a franchisee's name), .sec-lm-* (the board), .sec-tr-face
import './OversightCut.css';               // .rc-lo-board, .rc-lo-page: a web page edge to edge, no border, corners or shadow
import './FranchisingCut.css';

const PURPLE = '#7b3cf0'; // (the arrows of the flows: components/sections/parts.jsx)
const round = n => Math.round(n * 100) / 100;
const KEEP = ['open', 'claimed', 'duration']; // what the Team Board's mobile card shows beside the names (the film outlines no column: the timers that run)

// THE MOBILE FILM (a vertical picture; the user, 2026-11-23: "a view that doesn't zoom in and zoom out whatsoever", "use the vertical space instead of just using the horizontal
// one, so that if a mission ... is on the right in the desktop version ... move it down", "all dashboard have a smaller version where we use vertical space more ... clean and
// clear", "I want you to make sure everything looks good"; written, NOT looked at): the film is laid out in the mobile stage (`MobileBox`: the camera looks at that box, x 370 to
// 1230 and y 6 to 1106 of the film's px, and never moves). The plan is the horizontal film's: the same seconds, words and states; only where things stand changes, here (`MOB`,
// the film's px). A scene changes where it stands (the layers fade over each other, as the plan has them); nothing slides to a side.
//   market   its smaller card (FranchisingMobile `MarketCard`: the desktop on a monitor first, then the card, 860 x 986 at y 63): the Vendor filter, the three catalogs one
//            under the other, Import on each
//   cards    ONE THING UNDER THE OTHER: the marketplace's card at the top left (`sk` 1.7: 568 x 219, y 56), its three copies UNDER it, further in (`ck` 1.5: 501 x 194 at
//            x 709; y 359, 625, 890), each franchisee OVER its copy in one line (`head` 56 px of room, the store and its name 1.2 times bigger); the purple line goes DOWN
//            out of the marketplace's card (x 549.5) and turns into each copy's left edge (`BranchDown`)
//   builder  its smaller card (`BuilderCard`, 860 x 726 at y 193): the Title field big, the Guide, the Alert, the Team and the Category
//   board    the approved card (CompactBoard: the desktop first, then the card at y 6, thirteen rows: never scrolled), beside the names Open, Claimed, Duration
//   phone    the auditor's phone by itself, as tall as the stage allows (`k` 1.3: 521 x 1040, y 36), in the stage's middle, her face on its island; its words are under the
//            picture (the mobile frame's), not at its right
//   web      its smaller card (`GalleryCard`, 860 wide at y 6): Gallery View ticked there, each answer's picture opening under its row; never scrolled
const MOB = (() => {
  const F = MOBILE.frame, mid = F.x + F.w / 2, side = 20; // (`side`: the stage's margin)
  const sk = 1.7, ck = 1.5, sh = CARD.h * sk, cw = CARD.w * ck, ch = CARD.h * ck, label = 28, under = 28, head = 56, gap = 16, pad = 12;
  const top = F.y + (F.h - (label + sh + under + 3 * (head + ch) + 2 * gap)) / 2, sx = F.x + side, cx = F.x + F.w - side - cw, sy = top + label, first = sy + sh + under;
  const spread = {sk, ck, h: ch, pad, arrow: 1.5, headK: 1.2, labelY: top + 10, source: {x: sx, y: sy}, x: cx, bus: (sx + cx) / 2, from: sy + sh + pad, // (`bus`: the line's x on its way down, half way between the two left edges)
    headY: i => first + i * (head + ch + gap), y: i => first + i * (head + ch + gap) + head};
  const pk = 1.3, pw = DEVICE.w * pk, ph = DEVICE.h * pk, px = mid - pw / 2, py = F.y + (F.h - ph) / 2, fs = ON_PHONE * pk;
  const phone = {x: px, y: py, k: pk, face: {x: px + (pw - fs) / 2, y: py + ISLAND * pk - fs / 2, s: fs}};
  return {spread, phone, lead: 0.3}; // (`lead`: the Team Board's card is counted this much ahead: the cursor opens a location on it, so it has to be whole before the press, whatever the speed the scene is played at)
})();

// ---- a person on a phone's island: the avatar's own picture, `f.s` px, its top left at x, y ----
function Face({f, op = 1}) {
  return <div className="sec-tr-face rc-pf-face" data-cut-part={`Person ${f.name}`} style={{left: f.x, top: f.y, width: f.s, opacity: op < 1 ? op.toFixed(3) : undefined}}>
    <Img className="adx-avatar" src={f.src} alt="" style={{width: f.s, height: f.s}}/>
  </div>;
}

// ---- a franchisee: a store and its name (the section's own head: components/sections/StandardizingStage.jsx CardsSpread, .sec-se-head), over its copy of the mission. The
// horizontal film: centered on `x`, its top at `y`. `line` (the mobile film; the user, 2026-11-23: "when avatars are on the right of the mission ... put them on top to use
// space"): its left at `x`, the name and "Franchisee" side by side in ONE line, `k` times bigger ----
function Place({name, x, y, op = 1, line = false, k = 1}) {
  return <div className={`rc-pf-place${line ? ' is-line' : ''}`} data-cut-part={`Franchisee ${name}`} style={{left: x, top: y, opacity: op < 1 ? op.toFixed(3) : undefined, transform: line ? `scale(${k})` : undefined}}>
    <div className="sec-se-head"><span className="sec-se-place"><Ico d="store" className="sec-se-ic" sw={1.6}/></span><span className="sec-se-who"><b>{name}</b><small>Franchisee</small></span></div>
  </div>;
}

// ---- the purple line out of the marketplace's card to a franchisee: down out of the card (`SPREAD.from`) to the bus, along it to over the franchisee (`x`), down to the
// arrow's tip over its name; drawn like a trim path as the copy comes (`p`), its head once it is there. Its own svg, the picture's size ----
function Branch({x, p}) {
  const S = SPREAD, y = S.tip;
  return <svg className="rc-pf-lines" data-cut-part="Arrow" viewBox="0 0 1600 1200" fill="none" stroke={PURPLE} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={`M${S.mid} ${round(S.from)}L${S.mid} ${round(S.bus)}L${round(x)} ${round(S.bus)}L${round(x)} ${round(y)}`} pathLength="1" strokeDasharray="1" strokeDashoffset={(1 - p).toFixed(4)} strokeWidth="3"/>
    {p > 0.96 && <path d={`M${round(x - 10)} ${round(y - 18)}L${round(x)} ${round(y)}L${round(x + 10)} ${round(y - 18)}`} strokeWidth="4.5" opacity={((p - 0.96) / 0.04).toFixed(3)}/>}
  </svg>;
}
// ---- THE MOBILE FILM's line to a copy that stands UNDER the marketplace's card (the user, 2026-11-23: "if a mission ... is on the right in the desktop version ... move it
// down"; written, NOT looked at): DOWN out of the card's bottom (`from`: [x, y]), straight down to the copy's level, then into the copy's left edge (`to`), which is further in
// than the line; drawn as the copy comes (`p`), its head once it is there; `s` times as thick as the horizontal film's (the cards are bigger). The same svg ----
function BranchDown({from, to, p, s = 1}) {
  const [x1, y1] = from, [x2, y2] = to;
  return <svg className="rc-pf-lines" data-cut-part="Arrow" viewBox="0 0 1600 1200" fill="none" stroke={PURPLE} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={`M${round(x1)} ${round(y1)}L${round(x1)} ${round(y2)}L${round(x2)} ${round(y2)}`} pathLength="1" strokeDasharray="1" strokeDashoffset={(1 - p).toFixed(4)} strokeWidth={3 * s}/>
    {p > 0.96 && <path d={`M${round(x2 - 18 * s)} ${round(y2 - 10 * s)}L${round(x2)} ${round(y2)}L${round(x2 - 18 * s)} ${round(y2 + 10 * s)}`} strokeWidth={4.5 * s} opacity={((p - 0.96) / 0.04).toFixed(3)}/>}
  </svg>;
}

// ---- ONE MISSION SENT TO MANY: the marketplace's card and its name, the line to each franchisee, each franchisee and its copy (the section films' `Card`: each is named by
// its id, its title <id>-title: what the film outlines) ----
function Spread({c, mobile}) {
  if (mobile) {
    const T = MOB.spread;
    return <>
      <Name x={T.source.x} y={T.labelY} text={c.label.text} part="Marketplace name"/>
      {c.copies.map((f, i) => (f.line > 0.001 ? <BranchDown key={`line-${f.id}`} from={[T.bus, T.from]} to={[T.x - T.pad, T.y(i) + T.h / 2]} p={f.line} s={T.arrow}/> : null))}
      <Card c={{...c.source, x: T.source.x, y: T.source.y, k: T.sk}} name="Marketplace mission"/>
      {c.copies.map((f, i) => <Card key={f.id} c={{...f.card, x: T.x, y: T.y(i), k: T.ck}} name={`Mission ${f.name}`}/>)}
      {c.copies.map((f, i) => <Place key={`at-${f.id}`} name={f.name} x={T.x} y={T.headY(i)} op={f.head} line k={T.headK}/>)}
    </>;
  }
  return <>
    <Name x={c.label.x} y={c.label.y} text={c.label.text} part="Marketplace name"/>
    {c.copies.map((f, i) => (f.line > 0.001 ? <Branch key={`line-${f.id}`} x={SPREAD.cx(i)} p={f.line}/> : null))}
    <Card c={c.source} name="Marketplace mission"/>
    {c.copies.map(f => <Card key={f.id} c={f.card} name={`Mission ${f.name}`}/>)}
    {c.copies.map((f, i) => <Place key={`at-${f.id}`} name={f.name} x={SPREAD.cx(i)} y={SPREAD.headY} op={f.head}/>)}
  </>;
}

// ---- the Team Board: the Overview's board the dashboards' films draw, with the film's rows as they are at that second (they change with the whole seconds and with the
// location that is opened, not with every picture), in a web window edge to edge; the opened location's rows unfold by the clock (`RowsFold`, put after the board, in its layer).
// THE MOBILE FILM: the board draws its smaller self by itself when it is told so (`CompactBoardContext`: components/remotion/CompactBoard.jsx, the desktop first, then the
// card). The mobile frame gives that only to a film that outlines columns, and this one outlines none, so it is given here: the columns it keeps (`KEEP`) and the film's
// seconds since the board came (`age`) ----
function Board({b, mobile, t, age}) {
  const rows = useMemo(() => runRows(franchiseRows(b.opened), {elapsed: b.elapsed}), [b.elapsed, b.opened]);
  const compact = useMemo(() => (mobile ? {keep: KEEP, events: null, t, age} : null), [mobile, t, age]);
  const page = <div className="iq2-report rc-lo-board" data-cut-part="Board" style={{left: 0, top: 0, width: BOARD.w, height: BOARD.h}}>
    <div className="iq2-report-page rc-lo-page" style={{height: BOARD.h}}><div className="iq-ol-page">
      <OverviewBoard board="Team Board" view="Running" groupBy="Unit" tools="running" columns={BOARD_COLUMNS} rows={rows}/>
    </div></div>
  </div>;
  return <>
    {mobile ? <CompactBoardContext.Provider value={compact}>{page}</CompactBoardContext.Provider> : page}
    <RowsFold open={b.fold.open} rows={b.fold.rows}/>
  </>;
}

// ---- the auditor's phone: the product's own, her face on its island; the brand audits posted on its board (the board's own cards: each pops as it is posted); the audit that
// is opened is its `overlay`: the section's panel in a `.rc-sp-inphone` box, coming in over the board (its opacity and a short way from the right, by the clock) ----
function Phone({p, at}) {
  const a = p.audit;
  const overlay = a ? <div className="rc-sp-inphone" style={a.op < 1 ? {opacity: a.op.toFixed(3), transform: `translateX(${((1 - a.op) * 26).toFixed(2)}px)`} : undefined}>
    <AuditMission s={{expand: 1, video: a.video, place: IN_PHONE, scrollMix: a.scroll, timer: a.timer}}/>
  </div> : null;
  return <>
    <Device x={at.x} y={at.y} k={at.k} name={`Phone ${p.face.name}`}><PhoneShell title="Brand Audits" tabs={p.tabs} overlay={overlay}>
      {p.cards.map(c => <div key={c.id} className={`es-phone-mission sec-phone-card rc-pf-audit${c.pressed ? ' is-pressed' : ''}`} data-iq-target={c.id} style={{opacity: Math.min(1, c.pop * 1.6), transform: `scale(${mix(0.86, 1, POP(clamp(c.pop))).toFixed(4)})`}}>
        <MissionChip kind="Audit" title={c.title} points={null} date="09-23-26" time="09:00 AM" pillTime={c.pill}/>
      </div>)}
    </PhoneShell></Device>
    <Face f={{...p.face, ...at.face}}/>
  </>;
}

// ---- the web app's Usage Report, grouped by checkpoint (Live Oversight's report, as the section's slides have it), edge to edge over the band: Gallery View, how far its
// pictures are open, how far down it is, by the clock ----
function Web({web}) {
  const nodes = useMemo(() => reportTree('Checkpoint'), []);
  return <div className="iq2-report rc-lo-board" data-cut-part="Web report" style={{left: 0, top: 0, width: BOARD.w, height: BOARD.h}}>
    <div className="iq2-report-page rc-lo-page" style={{height: BOARD.h}}><div className="iq-ol-page iq-lo-usage">
      <UsageReport web={{gallery: web.gallery, scroll: web.scroll}} range={RANGE} groupBy="Checkpoint" menu={0} options={REPORT_GROUPS} dip={0}><ReportTree nodes={nodes} rows={web.rows}/></UsageReport>
    </div></div>
  </div>;
}
const DESK_WEB = {gallery: false, rows: 0, scroll: 0}; // (the mobile film's desktop is only seen before the box is ticked)

export default function FranchisingCut({words = null, hide = null, layout = null}) { // (`layout`: the variation's; 'narrator': the same film with the narrator's voice)
  const frame = useCurrentFrame(), config = useVideoConfig(), {fps} = config, stage = useRef(null), mobile = isMobile(config); // (a portrait picture: the mobile film, lib/remotion/mobileCore.mjs)
  const cut = useMemo(() => makeFranchisingCut(words ?? undefined, {layout}), [words, layout]), t = cut.planAt ? cut.planAt(frame / fps) : frame / fps;
  const s = cut.stateAt(t), B = cut.B, m = s.market, c = s.cards, b = s.builder, o = s.board, p = s.phone, w = s.web;
  const since = at => (cut.since ? cut.since(t, at) : t - at); // the film's real seconds since a beat of the plan (the mobile cards' desktop is counted by them)
  return <CutFrame cut={cut} t={t} hide={hide} stage={stage}>
    {/* (the mobile film: the mobile stage, the one box the camera looks at: it never moves) */}
    {mobile && <MobileBox/>}
    {/* 1, 2 · Missions › Marketplace, edge to edge over the band (one piece on the board All storyboards: "Marketplace"): its catalogs coming in, Import pressed on two */}
    {/* (the mobile film: the page on a desktop first, then its smaller card, where the same things are outlined and pressed: FranchisingMobile.jsx. Its clock is the film's:
        the real seconds since the page came, `B.board`) */}
    {m.op > 0.001 && <Layer id="market" op={m.op}>
      {mobile
        ? <MarketCard age={since(B.board)} pops={m.pops} imported={m.imported} vendor={FRANCHISE.vendor} catalogs={FRANCHISE.catalogs}><FranchisingStage state={{view: 'web', imported: m.imported}} bare={{...BOARD, part: 'Marketplace', pops: m.pops}}/></MarketCard>
        : <FranchisingStage state={{view: 'web', imported: m.imported}} bare={{...BOARD, part: 'Marketplace', pops: m.pops}}/>}
    </Layer>}
    {/* 2 to 4 · one mission sent to many: the marketplace's card, the line to each franchisee, each one's copy (the mobile film: one under the other, `MOB.spread`) */}
    {c.op > 0.001 && <Layer id="cards" op={c.op}><Spread c={c} mobile={mobile}/></Layer>}
    {/* 3 · the mission builder, edge to edge over the band (one piece: "Mission builder"): its Title as it is typed. What runs by itself in its phone preview is not seen
        (`.rc-pf-builder`, FranchisingCut.css) */}
    {/* (the mobile film: the page on a desktop first, then its smaller card with the Title field big: by the film's seconds since it came, `B.builder`) */}
    {b.op > 0.001 && <Layer id="builder" op={b.op}>
      {mobile
        ? <BuilderCard age={since(B.builder)} title={b.title} editing={b.editing} content={FRANCHISE.content}><div className="rc-pf-builder"><FranchisingStage state={{view: 'builder'}} bare={{...BOARD, part: 'Mission builder', title: b.title}}/></div></BuilderCard>
        : <div className={`rc-pf-builder${b.editing ? ' is-editing' : ''}`}><FranchisingStage state={{view: 'builder'}} bare={{...BOARD, part: 'Mission builder', title: b.title}}/></div>}
    </Layer>}
    {/* 5 · the Overview's Team Board, edge to edge over the band: ONE location opened by the cursor (the mobile film: its approved card, the desktop first) */}
    {o.op > 0.001 && <Layer id="board" op={o.op}><Board b={o} mobile={mobile} t={t} age={since(B.overview) + MOB.lead}/></Layer>}
    {/* 6 · the auditor's phone, big, at the left of its words: the audits posted, Main Street's opened in it, its video (the mobile film: by itself in the stage's middle) */}
    {p.op > 0.001 && <Layer id="phone" op={p.op}><Phone p={p} at={mobile ? MOB.phone : {x: p.x, y: p.y, k: p.k, face: p.face}}/></Layer>}
    {/* 7 · the Usage Report, edge to edge over the band (one piece: "Web report"): Gallery View */}
    {/* (the mobile film: the page on a desktop first, then its smaller card, Gallery View ticked there: by the film's seconds since it came, `B.web`) */}
    {w.op > 0.001 && <Layer id="web" op={w.op}>
      {mobile ? <GalleryCard age={since(B.web)} web={w}><Web web={DESK_WEB}/></GalleryCard> : <Web web={w}/>}
    </Layer>}
  </CutFrame>;
}
