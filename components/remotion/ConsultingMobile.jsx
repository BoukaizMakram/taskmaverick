'use client';
// INNOVATING CONSULTING'S WEB PAGES IN THE MOBILE FILM: THE DESKTOP FIRST, THEN A CARD MADE FOR THE VERTICAL PICTURE (the user, 2026-11-23, of the vertical films: "all dashboard
// have a smaller version where we use vertical space more ... clean and clear", "don't scroll down in mobile in dashboard since we have the vertical space", "first show a desktop
// with the dashboard view then morph it into something smaller that has what we need"; then, 2026-11-24: "now do risk and knowledge and do their mobile version". Written, NOT
// looked at). They follow the approved card, components/remotion/CompactBoard.jsx (its shell is that file's stylesheet, `.mcb-*`, not changed: a white round card as wide as
// the mobile stage, the logo and the page's name on top, the page's own font; the page itself whole on a monitor first, then the card). What is in a card is THE REAL
// PRODUCT'S OWN PART, bigger, never a drawing of it:
//   - `MarketCard`   Missions › Marketplace: its Vendor filter, then its catalogs as two columns of the page's own cards (components/sections/FranchisingStage.jsx
//                    `CatalogCard`, 1.4 times: 400 px wide), the very ones the page is given: a name changed there is changed here
//   - `BuilderCard`  the mission builder: the product's own builder (components/web/WebMissionBuilder.jsx, given by the film: `body`), laid out 600 px wide (its form alone)
//                    and seen 1.43 times bigger: the Title the cursor clicks is its own input
//   - `ValueCard`    the BI report, OUTSIDE the product (no Taskmaverick logo on it): the section's photograph of a monitor first, as wide as the stage, then the report by
//                    itself (components/sections/ConsultingStage.jsx `ValueReport`, `bare`), laid out narrow: its four numbers two a row, its chart under them
// (The Team Board is the approved card itself, which the Overview's board draws in any mobile film; the Data Board is Reporting & AI's card, components/remotion/ReportingCard.jsx.)
// What the film outlines and presses is found in the card (the same `data-iq-target`s as the page), and the card is BEFORE the desktop in the page (a selector finds the
// first match); before it starts to come it is not in the page at all, so anything looked for then is found on the desktop, which is what is seen.
// THE DESKTOP IS BY THE FILM'S CLOCK (`age`: the real seconds since the page came into the film, `cut.since(t, B.x)`), never by when this was mounted: the same picture
// however it is reached. Nothing here animates by itself. Classes of its own: .rc-ic-m-* (components/remotion/ConsultingCut.css).
import {Img} from 'remotion';
import {CatalogCard} from '../sections/FranchisingStage';
import {Ico} from '../sections/StandardizingStage';
import {ValueReport} from '../sections/ConsultingStage';
import {MOBILE} from '@/lib/remotion/mobileCore.mjs';
import {CATALOG} from '@/lib/remotion/consultingCut.mjs';
import './CompactBoard.css';  // .mcb-*: the approved card's shell and its monitor (not changed)
import './ConsultingCut.css'; // .rc-ic-m-*: what these cards add

const F = MOBILE.frame; // the mobile stage: x 370 to 1230, y 6 to 1106 (the film's px)
const TOP = 84;         // a card's header (.mcb-top)
const DESK = {y: 170, bezel: 14}; // the monitor a page is first seen on (CompactBoard's: its top, its frame)
// THE DESKTOP, THEN THE CARD: a page is whole on the monitor until `hold` s after it came, then changes into the card in `morph` s (CompactBoard's are 1.0 and 0.6):
//   - the marketplace: the film outlines its Vendor filter 1.3 s after it comes (the moment its words are written): the card is there by then
//   - the builder: the cursor sets off for its Title 1.0 s after it comes and clicks it 0.9 s later: the card has started to come when it sets off, and is whole at 1.2 s
//   - the BI report: its chart starts to be drawn 1.1 s after it comes (on the monitor, going on in the card), its numbers are outlined 3 s after: on the card
const INTRO = {market: {hold: 0.8, morph: 0.5}, builder: {hold: 0.7, morph: 0.5}, value: {hold: 0.8, morph: 0.5}};
const morphOf = (age, intro) => { const x = Math.min(1, Math.max(0, (age - intro.hold) / intro.morph)); return x * x * (3 - 2 * x); }; // 0: the desktop; 1: the card
const TILE = {w: 400, k: 400 / CATALOG.w, h: (CATALOG.h * 400) / CATALOG.w}; // a catalog's card in the marketplace's card: 400 x 392 (1.4 times its own px)
const BUILDER = {w: 600};                                                  // the builder's own width in its card (seen F.w / 600 = 1.43 times bigger)
// the BI report in its card: laid out `w` x `h` px (its chart is 636 px wide: it fits with its panel's paddings), seen F.w / w = 1.21 times bigger: the card is 908 px tall,
// in the stage's middle; its monitor, first: as wide as the stage (the photograph's 1000 x 700), in the stage's middle
const VALUE = {w: 712, h: 752, desk: {x: F.x, y: F.y + (F.h - 602) / 2, w: F.w, h: 602}};

// a card's place and how far it has come (`q`): the approved card's own way (CompactBoard.jsx: it fades in, growing from 0.9)
const cardAt = (q, extra = null) => ({display: 'block', left: F.x, top: F.y, width: F.w, opacity: q < 1 ? q.toFixed(3) : undefined, transform: q < 1 ? `scale(${(0.9 + 0.1 * q).toFixed(4)})` : undefined, ...extra});
// the desktop: the page itself (`children`, 1600 x 744), whole, on a monitor; it grows and goes as the card comes
function Desk({q, children}) {
  const screenW = F.w - 2 * DESK.bezel, k = screenW / 1600;
  return <div className="mcb-desk" data-cut-part="Desktop" style={{left: F.x, top: DESK.y, width: F.w, opacity: (1 - q).toFixed(3), transform: `scale(${(1 + 0.45 * q).toFixed(4)})`}}>
    <div className="mcb-screen" style={{width: screenW, height: Math.round(744 * k), borderWidth: DESK.bezel}}><div className="mcb-page" style={{transform: `scale(${k.toFixed(5)})`}}>{children}</div></div>
    <i className="mcb-stand" aria-hidden="true"/>
  </div>;
}

// ---- Missions › Marketplace. `vendor`, `catalogs`: the page's own (a catalog that pops says how far: `pop`); `age`: the seconds since the page first came into the film;
// `children`: the page itself, for the desktop. The card is 1031 px tall: header 84, filter 62, "Catalogs" 60, two rows of catalogs (392 each, 18 between), 24 under ----
export function MarketCard({age = Infinity, vendor, catalogs, children}) {
  const q = morphOf(age, INTRO.market);
  return <div className="mcb rc-ic-m">
    {q > 0 && <div className="mcb-card" data-cut-part="Marketplace" data-cut-compact="" style={cardAt(q)}>
      <header className="mcb-top"><Img src="/mission-logo.png" alt=""/><b>Missions · Marketplace</b></header>
      <div className="rc-ic-m-filter"><span className="rc-ic-m-select" data-iq-target="filter-vendor"><i>Vendor:</i><b>{vendor.name}</b><Ico d="down" className="rc-ic-m-ic"/></span></div>
      <h4 className="rc-ic-m-h"><Ico d="folder" className="rc-ic-m-ic"/>Catalogs</h4>
      <div className="rc-ic-m-grid" data-iq-target="catalogs">
        {catalogs.map(c => <div key={c.id} className="rc-ic-m-tile" style={{width: TILE.w, height: TILE.h}}><div className="rc-ic-m-zoom" style={{transform: `scale(${TILE.k.toFixed(5)})`}}>
          <CatalogCard vendor={vendor} c={c} style={c.pop != null ? {opacity: c.pop, transform: `scale(${0.9 + 0.1 * c.pop})`} : undefined}/>
        </div></div>)}
      </div>
    </div>}
    {q < 1 && <Desk q={q}>{children}</Desk>}
  </div>;
}

// ---- the mission builder. `body`: the product's own builder, as the film draws it (its Title named for the cursor); `age`: the seconds since the builder came into the film;
// `children`: the page itself, for the desktop. The card takes the stage's height: its header, then the builder's form as far as it goes (never scrolled) ----
export function BuilderCard({age = Infinity, body, children}) {
  const q = morphOf(age, INTRO.builder), k = F.w / BUILDER.w, room = F.h - TOP;
  return <div className="mcb rc-ic-m">
    {q > 0 && <div className="mcb-card" data-cut-part="Mission builder" data-cut-compact="" style={cardAt(q, {height: F.h})}>
      <header className="mcb-top"><Img src="/mission-logo.png" alt=""/><b>Missions · Edit Mission</b></header>
      <div className="rc-ic-m-builder" style={{height: room}}><div className="ow-workspace iq-ow sec-pl sec-se-web" style={{width: BUILDER.w, height: room / k, transform: `scale(${k.toFixed(5)})`}}>{body}</div></div>
    </div>}
    {q < 1 && <Desk q={q}>{children}</Desk>}
  </div>;
}

// ---- the BI report, outside the product. `chart`: how far its chart is drawn (0 to 1); `age`: the seconds since it came into the film. No logo and no name of ours on its
// card: the report's own bar says what it is ----
export function ValueCard({age = Infinity, chart = 1}) {
  const q = morphOf(age, INTRO.value), k = F.w / VALUE.w, h = VALUE.h * k, D = VALUE.desk;
  return <div className="mcb rc-ic-m">
    {q > 0 && <div className="mcb-card rc-ic-m-value" data-cut-part="Value report" data-cut-compact="" style={cardAt(q, {top: F.y + (F.h - h) / 2, height: h})}>
      <ValueReport chart={chart} bare={{left: 0, top: 0, width: VALUE.w, height: VALUE.h, transform: `scale(${k.toFixed(5)})`, transformOrigin: '0 0', borderRadius: 0, boxShadow: 'none'}}/>
    </div>}
    {q < 1 && <div className="rc-ic-m-monitor" data-cut-part="Monitor" data-cut-box=".sec-ic-monitor" style={{opacity: (1 - q).toFixed(3), transform: `scale(${(1 + 0.3 * q).toFixed(4)})`, transformOrigin: `${D.x + D.w / 2}px ${D.y + D.h * 0.4}px`}}>
      <ValueReport chart={chart} monitor={D}/>
    </div>}
  </div>;
}
