'use client';
// POWERING FRANCHISING'S WEB PAGES IN THE MOBILE FILM: THE DESKTOP FIRST, THEN A SMALLER CARD MADE FOR THE VERTICAL PICTURE (the user, 2026-11-23: "all dashboard have a smaller
// version where we use vertical space more ... clean and clear", "don't scroll down in mobile in dashboard since we have the vertical space", "first show a desktop with the
// dashboard view then morph it into something smaller that has what we need"; WRITTEN, NOT LOOKED AT: nobody has seen a picture of any of this). They follow the approved card,
// components/remotion/CompactBoard.jsx (its look is that file's stylesheet, `.mcb-*`: the white round card, the logo and the page's name, the monitor the page is first seen on);
// what is their own is `.rc-pf-m-*` (components/remotion/FranchisingCut.css). THE PAGE'S OWN FONT in each (Poppins, the web app's), bigger; the real product's own parts and
// colors; the same data as the page (components/sections/FranchisingStage.jsx `FRANCHISE`; the report's own tree), so a name changed there is changed here.
//   MarketCard   Missions › Marketplace: the Vendor and Industry filters, then the franchisor's catalogs ONE UNDER THE OTHER (its picture, its name, its count of missions,
//                its description, Import or Update); never scrolled: the three are all there
//   BuilderCard  the mission builder: its Title field big (what is typed), its Guide, its Alert, its Team and its Category
//   GalleryCard  the Usage Report grouped by checkpoint: Group by and GALLERY VIEW, then Name, Proof and Date & Time; Gallery View ticked, each answer's picture opens UNDER its
//                row and pushes the rows after it out of the card (one checkpoint and its first three answers are left); never scrolled: as the horizontal page goes down
//                through its pictures, a blue ring goes from one picture to the next here
// THE DESKTOP FIRST (`children`: the page itself, 1600 x 744): whole on a monitor for `INTRO.hold` s, then it grows and goes as the card comes (`INTRO.morph` s), BY THE FILM'S
// CLOCK (`age`: the real seconds since the page came into the film, components/remotion/FranchisingCut.jsx: `cut.since(t, B.x)`), never by when this was mounted: the same
// picture however it is reached. A card is only in the page once it starts to come, and it is BEFORE its desktop there: what the film outlines and presses (filter-vendor,
// catalogs, import-<id>, field-title, gallery-view: the page's own names) is found on the card as soon as it is there, on the desktop before that (which is then what is seen).
import {useMemo} from 'react';
import {Img} from 'remotion';
import {reportTree} from '@/lib/liveOversightData.mjs';
import {proofSrc} from '@/lib/businessProofs.mjs';
import {MOBILE} from '@/lib/remotion/mobileCore.mjs';
import {clamp} from '@/lib/remotion/cutCore.mjs';
import './CompactBoard.css';  // .mcb-*: the approved card's look and its monitor (not changed)
import './FranchisingCut.css'; // .rc-pf-m-*: what these cards add

const F = MOBILE.frame; // the mobile stage: x 370 to 1230, y 6 to 1106
// THE DESKTOP, THEN THE CARD: the page is whole on the monitor until `hold` s after it came, then changes into the card in `morph` s: the card is there 1.2 s after the page
// came. (CompactBoard's own are 1.0 and 0.6. In this film the first outline or the cursor's press comes from 1.3 s after a page does, by the plan's numbers.)
const INTRO = {hold: 0.7, morph: 0.5};
const DESK = {y: 170, bezel: 14}; // (CompactBoard's monitor: its top, its frame)
const morphOf = age => { const x = clamp((age - INTRO.hold) / INTRO.morph); return x * x * (3 - 2 * x); }; // 0: the desktop; 1: the card (by the film's clock)
// where each card stands (the film's px): as wide as the stage; the first two in the middle of its height (their heights are their stylesheet's, added up there)
const MARKET = {h: 986}, BUILDER = {h: 726};
const topOf = h => Math.round(F.y + (F.h - h) / 2); // 63 (the marketplace), 193 (the builder)
const cardStyle = (q, top, h) => ({display: 'block', left: F.x, top, width: F.w, height: h, opacity: q < 1 ? q.toFixed(3) : undefined, transform: q < 1 ? `scale(${(0.9 + 0.1 * q).toFixed(4)})` : undefined});

// ---- the desktop a page is first seen on: the page itself, whole (1600 px wide), on the approved card's monitor (.mcb-desk); it grows and goes as the card comes (`q`). It is
// AFTER the card in the page: what the film looks for is found in the card ----
function Desk({q, children}) {
  const w = F.w - 2 * DESK.bezel, k = w / 1600;
  return <div className="mcb-desk" data-cut-part="Desktop" style={{left: F.x, top: DESK.y, width: F.w, opacity: (1 - q).toFixed(3), transform: `scale(${(1 + 0.45 * q).toFixed(4)})`}}>
    <div className="mcb-screen" style={{width: w, height: Math.round(744 * k), borderWidth: DESK.bezel}}><div className="mcb-page" style={{transform: `scale(${k.toFixed(5)})`}}>{children}</div></div>
    <i className="mcb-stand" aria-hidden="true"/>
  </div>;
}
const Logo = () => <Img src="/mission-logo.png" alt=""/>;
// the web app's own line icons (components/sections/StandardizingStage.jsx `Ico`'s paths; components/UsageReport.jsx `path`)
const ICON = {
  down: 'm6 9 6 6 6-6', folder: 'M3.5 6.5h6l2 2h9v10h-17z', check: 'm5 12.5 4.5 4.5L19 7.5', group: 'M8 6h12M8 12h12M8 18h12M4 6h.5M4 12h.5M4 18h.5',
  photo: 'M3 5h18v14H3zM8 11a2 2 0 1 0 0-4 2 2 0 0 0 0 4M21 16l-6-6-9 9', video: 'M3 6h13v12H3zM16 10l5-3v10l-5-3',
};
const Svg = ({d, w = 1.7}) => <svg viewBox="0 0 24 24" aria-hidden="true"><path d={ICON[d]} fill="none" stroke="currentColor" strokeWidth={w} strokeLinecap="round" strokeLinejoin="round"/></svg>;

// ---- MISSIONS › IN MARKETPLACE. `vendor` {name, mark, color, industry}, `catalogs` [{id, name, missions, img, text}] (the stage's own); `pops` {<id>: 0 to 1}: how far each
// catalog has come in; `imported`: the catalogs imported so far (their button says Update, as the page's). The card is 986 px tall (84 + 86 + 56 + 3 x 236 + 2 x 14 + 24), at
// y 63: x 370 to 1230, y 63 to 1049 ----
export function MarketCard({age = Infinity, pops = null, imported = [], vendor, catalogs, children}) {
  const q = morphOf(age);
  return <div className="mcb rc-pf-m">
    {q > 0 && <div className="mcb-card" data-cut-part="Marketplace card" data-cut-compact="" style={cardStyle(q, topOf(MARKET.h), MARKET.h)}>
      <header className="mcb-top"><Logo/><b>Missions · Marketplace</b></header>
      <div className="rc-pf-m-filters">
        <span className="rc-pf-m-select has-value" data-iq-target="filter-vendor"><i>Vendor:</i><b>{vendor.name}</b><Svg d="down" w={2}/></span>
        <span className="rc-pf-m-select has-value"><i>Industry:</i><b>{vendor.industry}</b><Svg d="down" w={2}/></span>
      </div>
      <h3 className="rc-pf-m-h"><Svg d="folder"/>Catalogs</h3>
      <div className="rc-pf-m-list" data-iq-target="catalogs">
        {catalogs.map(c => {
          const pop = pops ? pops[c.id] ?? 1 : 1, done = imported.includes(c.id);
          return <article key={c.id} className="rc-pf-m-cat" data-iq-target={`catalog-${c.id}`} style={pop < 1 ? {opacity: pop.toFixed(3), transform: `scale(${(0.94 + 0.06 * pop).toFixed(4)})`} : undefined}>
            {/* (its picture as the page shows it: a background, so a file that is not there leaves the box gray) */}
            <div className="rc-pf-m-pic" style={{backgroundImage: `url('${c.img}')`}}/>
            <div className="rc-pf-m-text">
              <h4><span className="rc-pf-m-logo" style={{background: vendor.color}}>{vendor.mark}</span><span>{c.name}</span></h4>
              <small><Svg d="folder"/>{c.missions} Missions</small>
              <p>{c.text}</p>
              <footer><span className={`rc-pf-m-import${done ? ' is-done' : ''}`} data-iq-target={`import-${c.id}`}>{done ? 'Update' : <><b>+</b><i/>Import</>}</span></footer>
            </div>
          </article>;
        })}
      </div>
    </div>}
    {q < 1 && <Desk q={q}>{children}</Desk>}
  </div>;
}

// ---- THE MISSION BUILDER (the web app's Edit Mission: components/web/WebMissionBuilder.jsx). `title`: its Title as it is typed; `editing`: the field is in use (the web
// app's own focus ring); `content` {folder, guide, alert, team, category} (the stage's own mission). The card is 726 px tall (84 + 60 + 60 + 120 + 150 + 120 + 106 + 26), at
// y 193: x 370 to 1230, y 193 to 919 ----
const TITLE_MAX = 36; // (the builder's own limit for a title: WebMissionBuilder `titleMax`)
export function BuilderCard({age = Infinity, title, editing = false, content, children}) {
  const q = morphOf(age);
  return <div className="mcb rc-pf-m">
    {q > 0 && <div className="mcb-card" data-cut-part="Builder card" data-cut-compact="" style={cardStyle(q, topOf(BUILDER.h), BUILDER.h)}>
      <header className="mcb-top"><Logo/><b>Edit Mission</b></header>
      <div className="rc-pf-m-crumb"><b>{content.folder} / {title}</b></div>
      <div className="rc-pf-m-sec"><i><Svg d="check" w={2.8}/></i>Mission Attributes</div>
      <div className="rc-pf-m-field"><label>Title*</label>
        <div className={`rc-pf-m-input is-title${editing ? ' is-editing' : ''}`} data-iq-target="field-title"><span>{title}</span><em>{title.length}/{TITLE_MAX}</em></div></div>
      <div className="rc-pf-m-field"><label>Guide</label><div className="rc-pf-m-input is-text" style={{height: 96}}><span>{content.guide}</span></div></div>
      <div className="rc-pf-m-field"><label>Alert</label><div className="rc-pf-m-input is-text" style={{height: 66}}><span>{content.alert}</span></div></div>
      <div className="rc-pf-m-pair">
        <div className="rc-pf-m-field"><label>Team</label><div className="rc-pf-m-chips">{content.team.map(x => <span key={x}>{x}</span>)}</div></div>
        <div className="rc-pf-m-field"><label>Category*</label><div className="rc-pf-m-chips"><span>{content.category}</span></div></div>
      </div>
    </div>}
    {q < 1 && <Desk q={q}>{children}</Desk>}
  </div>;
}

// ---- THE USAGE REPORT'S GALLERY (components/UsageReport.jsx with Live Oversight's own tree, `reportTree('Checkpoint')`: the same rows as the horizontal page). `web`
// {gallery, rows, scroll}: Gallery View ticked, how far the pictures are open, how far down the horizontal page is (here: which picture the ring is on). The card is at the
// stage's top (y 6): 84 + 63 + 67 + at most 12 rows of 73 px = 1089 px: x 370 to 1230, y 6 to 1095 ----
const GALLERY = {row: 72, rows: 12, media: 194, pic: {w: 258, h: 172}, tree: {at: 31, reach: 16, pad: 18}}; // (`tree`: CompactBoard's: the middle of a group's square, how far an L goes, a name cell's left padding)
const SHORT = {'Is the loading door working properly?': 'Is the loading door working?'}; // (a checkpoint too long for the card's one line says a shorter one HERE only)
const VIDEO_POSTER = '/demo-quality/damaged-hinge.png'; // (a video's picture on the report: components/UsageReport.jsx)
export function GalleryCard({age = Infinity, web, children}) {
  const G = GALLERY, q = morphOf(age), open = clamp(web.rows);
  const rows = useMemo(() => reportTree('Checkpoint').flatMap(g => [{group: g}, ...g.children.map(leaf => ({leaf}))]).slice(0, G.rows), [G.rows]);
  const order = new Map(rows.filter(r => r.leaf).map((r, i) => [r.leaf, i])), seen = Math.min(3, order.size); // (three answers are left in the card once their pictures are open)
  const ring = web.gallery && web.scroll > 0 ? Math.min(seen - 1, Math.floor(web.scroll * seen)) : -1;
  return <div className="mcb rc-pf-m">
    {q > 0 && <div className="mcb-card" data-cut-part="Report card" data-cut-compact="" style={cardStyle(q, F.y)}>
      <header className="mcb-top"><Logo/><b>Usage Report</b></header>
      <div className="rc-pf-m-tools">
        <span><Svg d="group"/>Group by: Checkpoint</span>
        <span className="rc-pf-m-check" data-iq-target="gallery-view"><i className={web.gallery ? 'is-on' : undefined}>{web.gallery && <Svg d="check" w={3}/>}</i>Gallery View</span>
      </div>
      <div className="rc-pf-m-head">{['Name', 'Proof', 'Date & Time'].map(h => <span key={h}><b>{h}</b><i aria-hidden="true">⋮</i></span>)}</div>
      <div className="rc-pf-m-rows" style={{maxHeight: G.rows * (G.row + 1) - 1}}>
        {rows.map(({group, leaf}) => (group
          ? <div key={group.label} className="rc-pf-m-row is-group">
            <div className="mcb-cell" style={{height: G.row}}><i className="mcb-stem" aria-hidden="true" style={{left: G.tree.at}}/>
              <span className="mcb-name is-group"><span className="mcb-chevron"><Svg d="down" w={2.6}/></span><span className="mcb-label">{SHORT[group.label] ?? group.label}</span><span className="mcb-count">{group.children.length}</span></span></div>
            <div className="mcb-cell is-center" style={{height: G.row}}/><div className="mcb-cell is-center" style={{height: G.row}}/>
          </div>
          : <div key={`${leaf.checkpoint}-${leaf.person}-${leaf.date}`}>
            <div className="rc-pf-m-row">
              <div className="mcb-cell" style={{height: G.row}}><i className="mcb-l" aria-hidden="true" style={{left: G.tree.at, width: G.tree.reach}}/>
                <span className="mcb-name is-item" style={{paddingLeft: G.tree.at + G.tree.reach + 8 - G.tree.pad}}><span className="mcb-title">{leaf.person}</span></span></div>
              <div className="mcb-cell is-center" style={{height: G.row}}><span className="rc-pf-m-proof"><Svg d={leaf.media.kind === 'video' ? 'video' : 'photo'}/>1</span></div>
              <div className="mcb-cell is-center" style={{height: G.row}}><span className="rc-pf-m-date">{String(leaf.date).split(',')[0]}</span></div>
            </div>
            {/* its picture, under its row once Gallery View is ticked (it opens by the plan's clock); the ring: the picture the horizontal page has got to */}
            {open > 0.001 && <div className="rc-pf-m-media" style={{height: Math.round(G.media * open * 10) / 10}}><div style={{height: G.media}}>
              <small>{leaf.media.kind === 'video' ? 'Video' : 'Images'}</small>
              <span className={`rc-pf-m-shot${order.get(leaf) === ring ? ' is-on' : ''}`} style={{width: G.pic.w, height: G.pic.h}}><Img src={leaf.media.kind === 'video' ? VIDEO_POSTER : proofSrc(leaf.media.name)} alt=""/></span>
            </div></div>}
          </div>))}
      </div>
    </div>}
    {q < 1 && <Desk q={q}>{children}</Desk>}
  </div>;
}
