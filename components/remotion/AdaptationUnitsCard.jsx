'use client';
// CONTENT ADAPTATION'S UNITS PAGE IN THE MOBILE FILM: THE DESKTOP FIRST, THEN A SMALLER CARD MADE FOR THE VERTICAL PICTURE (the user, 2026-11-23: "all dashboard have a smaller
// version where we use vertical space more ... clean and clear", "don't scroll down in mobile in dashboard since we have the vertical space", "first show a desktop with the
// dashboard view then morph it into something smaller that has what we need"; written, NOT looked at). It follows the approved card, components/remotion/CompactBoard.jsx (its
// look is that file's stylesheet, `.mcb-*`: the white round card, the logo and the page's name, the page's own font, Poppins medium 22 px, rows of 72 px, thin gray lines), as
// Learning Efficiency's History card does (components/remotion/LearningBoard.jsx); what is its own is `.rc-ca-uc-*` (components/remotion/AdaptationCut.css).
//   - THE CARD: the web app's Units page with ONLY what the film is about beside the names: State, County, City (`cols`: the film's own order, lib/remotion/adaptationCut.mjs
//     `UNIT_ORDER`, the same as on its horizontal page). THE SAME LOCATIONS and the same columns' names as the horizontal page (components/sections/AdaptationStage.jsx
//     `UNITS`, `UNIT_COLS`): a name changed there is changed here. No number before a name; every name on one line. Never scrolled: its twelve locations all fit.
//   - THE DESKTOP FIRST (`children`: the page itself, 1600 x 744): whole on a monitor for `INTRO.hold` s, then it grows and goes as the card comes (`INTRO.morph` s), BY THE
//     FILM'S CLOCK (`age`: the real seconds since the page came, components/remotion/AdaptationCut.jsx: `cut.since(t, B.web)`), never by when this was mounted: the same
//     picture however it is reached. The film's first outline on the page comes more than two seconds after the page: the card is there by then.
// What the film outlines is found in the card, which is BEFORE the desktop in the page (a selector finds the first match): col-state, col-county, col-city, each a box over its
// column from its title down to the last location, a little inside the column's own lines so that two outlined side by side do not touch. A column's box is only in the page
// once the card is half in (`INTRO.seen`): before that the selector finds the desktop's own, which is then what is seen.
import {Img} from 'remotion';
import {ADAPTATION_UNITS, ADAPTATION_UNIT_COLS} from '../sections/AdaptationStage';
import {MOBILE} from '@/lib/remotion/mobileCore.mjs';
import './CompactBoard.css';  // .mcb-*: the approved card's look (not changed)
import './AdaptationCut.css'; // .rc-ca-uc-*: what this card adds

const F = MOBILE.frame;
// the card in the film's px (the mobile stage's left and width); a row's height; the names' column (the longest, "Santa Monica Store", is about 230 px of its 252); the top bar
// and the header's heights (CompactBoard.css: .mcb-top, .mcb-head th and its lines)
const CARD = {x: F.x, w: F.w, row: 72, name: 280, top: 84, head: 68};
const INTRO = {hold: 0.7, morph: 0.5, seen: 0.5}; // (Learning Efficiency's: the card is there 1.2 s after the page came)
const DESK = {y: 170, bezel: 14};                 // (CompactBoard's monitor: its top, its frame)
const INSET = 10;                                 // a column's box, this far inside its lines
const PAGE = 'Units';                             // (the page's name: the web app's top bar)
const LABELS = Object.fromEntries(ADAPTATION_UNIT_COLS.map(([key, label]) => [key, label]));

// `age`: the real seconds since the page came into the film; `cols`: the column keys shown beside the names, in order; `children`: the page itself, for the desktop
export default function AdaptationUnitsCard({age = Infinity, cols, children}) {
  const x = Math.min(1, Math.max(0, (age - INTRO.hold) / INTRO.morph)), q = x * x * (3 - 2 * x); // (0: the desktop; 1: the card; by the film's clock)
  const screenW = CARD.w - 2 * DESK.bezel, k = screenW / 1600; // the page, 1600 px wide, on the monitor's screen
  const col = (CARD.w - CARD.name) / cols.length, pitch = CARD.row + 1;
  const y = F.y + Math.max(0, (F.h - (CARD.top + CARD.head + ADAPTATION_UNITS.length * pitch)) / 2); // (the card in the middle of the stage's height)
  const group = <colgroup><col style={{width: CARD.name}}/>{cols.map(key => <col key={key} style={{width: col}}/>)}</colgroup>;
  return <div className="mcb rc-ca-uc">
    {q > 0 && <div className="mcb-card" data-cut-part="Board" data-cut-compact="" style={{display: 'block', left: CARD.x, top: y, width: CARD.w, opacity: q < 1 ? q.toFixed(3) : undefined, transform: q < 1 ? `scale(${(0.9 + 0.1 * q).toFixed(4)})` : undefined}}>
      <header className="mcb-top"><Img src="/mission-logo.png" alt=""/><b>{PAGE}</b></header>
      <div className="mcb-scroll rc-ca-uc-scroll">
        <table className="mcb-table mcb-head">{group}
          <thead><tr><th className="is-name"><div><span>{LABELS.name}</span><i aria-hidden="true">⋮</i></div></th>{cols.map(key => <th key={key} data-iq-col={key}><div><span>{LABELS[key]}</span><i aria-hidden="true">⋮</i></div></th>)}</tr></thead>
        </table>
        <div className="mcb-rows" style={{maxHeight: ADAPTATION_UNITS.length * pitch}}>
          <table className="mcb-table">{group}
            <tbody>{ADAPTATION_UNITS.map(r => <tr key={r.loc} className="mcb-row is-item">
              <td className="is-name"><div className="mcb-cell" style={{height: CARD.row}}><span className="mcb-name is-item"><span className="mcb-title" data-iq-target={`unit-${r.loc}`}>{r.name}</span></span></div></td>
              {cols.map(key => <td key={key}><div className="mcb-cell rc-ca-uc-val" style={{height: CARD.row}}><span>{r[key]}</span></div></td>)}
            </tr>)}</tbody>
          </table>
        </div>
        {/* a column the film outlines with its title: a box over it, from its title down to the last location (inside the column's lines: two side by side do not touch) */}
        {q >= INTRO.seen ? cols.map((key, i) => <i key={key} className="rc-ca-uc-col" aria-hidden="true" data-iq-target={`col-${key}`} style={{left: CARD.name + i * col + INSET, width: col - 2 * INSET}}/>) : null}
      </div>
    </div>}
    {/* the desktop: the page itself, whole, on a monitor (after the card in the page: what the film looks for is found in the card) */}
    {q < 1 && <div className="mcb-desk" data-cut-part="Desktop" style={{left: CARD.x, top: DESK.y, width: CARD.w, opacity: (1 - q).toFixed(3), transform: `scale(${(1 + 0.45 * q).toFixed(4)})`}}>
      <div className="mcb-screen" style={{width: screenW, height: Math.round(744 * k), borderWidth: DESK.bezel}}><div className="mcb-page" style={{transform: `scale(${k.toFixed(5)})`}}>{children}</div></div>
      <i className="mcb-stand" aria-hidden="true"/>
    </div>}
  </div>;
}
