'use client';
// MEAL & REST BREAKS'S REPORT IN THE MOBILE FILM: THE DESKTOP FIRST, THEN A SMALLER REPORT MADE FOR THE VERTICAL PICTURE (the user, 2026-11-23: "all dashboard have a smaller
// version where we use vertical space more ... clean and clear", "don't scroll down in mobile in dashboard since we have the vertical space", "first show a desktop with the
// dashboard view then morph it into something smaller that has what we need"; written, NOT looked at). It follows the approved card (components/remotion/CompactBoard.jsx) and
// Reporting & AI's report card (components/remotion/ReportingCard.jsx) in everything the user said of them: the real dashboard's own tree (a blue square with a white arrow at a
// person, a gray L into each of their breaks, a person's row pale blue), NO number in front of a name, the page's own font and weight (Poppins medium), every name on one line,
// no cut header.
//   - THE CARD: 860 px wide at the mobile stage's left and top (lib/remotion/mobileCore.mjs `MOBILE.frame`), rows of 72 px: the ten people, and the two breaks of the one the
//     cursor opens: twelve rows, 1027 px with its header: NEVER SCROLLED. Beside the names ONLY the columns the film is about: Posted, Closed, Closed % (of the page's ten).
//   - THE SAME DATA as the page (components/sections/BreaksStage.jsx `BREAKS_ROSTER`; the columns' names and the percentage with its bar are the Data Board's own,
//     components/DataReport.jsx): a name or a number changed there is changed here.
//   - WHAT THE FILM OUTLINES AND PRESSES IS IN THE CARD (lib/remotion/breaksCut.mjs `P`): a person's block `person-<id>` with its square `.iq-ur-toggle` (the cursor opens
//     Anna F), and the Closed % column as its title and its last cell (`data-bk-col`: "pct-head", "pct-last": one outline round the two). The card is BEFORE the desktop in the
//     page, so it is the one a selector finds; it is not in the page at all while only the desktop is seen (what the film looks for is then found on the desktop).
//   - THE DESKTOP (`.mcb-desk`, CompactBoard.css): the page itself (`children`), whole, on a monitor, for the first `INTRO.hold` s after the report comes in; then it grows and
//     goes as the card comes (`INTRO.morph` s). BY THE FILM'S CLOCK (`age`: the real seconds since the report came in, `cut.since(t, B.report)`): the same picture however it
//     is reached.
// Nothing here animates by itself: every style is a function of what it is given. Classes of its own: .rc-bk-rep-* (components/remotion/BreaksCut.css); the card's shell and
// the monitor are the approved card's (.mcb, .mcb-card, .mcb-top, .mcb-desk, .mcb-screen, .mcb-page, .mcb-stand: CompactBoard.css, not edited).
import {Img} from 'remotion';
import {BREAKS_ROSTER} from '../sections/BreaksStage';
import {HEAD, Pct} from '../DataReport';
import {MOBILE} from '@/lib/remotion/mobileCore.mjs';
import './CompactBoard.css'; // .mcb-*: the approved card's look (not changed)
import './BreaksCut.css';    // .rc-bk-rep-*: what this card adds

const F = MOBILE.frame;
// the card in the film's px: its left, top and width (the mobile stage's); the names' column, a number's column (Posted, Closed; Closed % has what is left: 220)
export const BREAKS_REPORT = {x: F.x, y: F.y, w: F.w, names: 350, num: 145};
// the tree, in the names' column (px from the card's left): the middle of a person's blue square, where a person's name starts; where a break's L ends and its name starts.
// (Poppins medium 22 px: "Lunch Break 30 min", 18 letters, is about 234 px, so it ends about 284 of the names' 350)
const TREE = {box: 26, at: 24, text: 45, reach: 18, item: 50};
const INTRO = {hold: 0.8, morph: 0.5}; // (the card is there 1.3 s after the report comes in; the cursor presses Anna F's square about 2 s in. The approved card's are 1.0 and 0.6)
const DESK = {y: 170, bezel: 14};      // the monitor: its top, its frame (the approved card's)
const COLS = [2, 3, 4];                // (the page's own names for them: HEAD, components/DataReport.jsx: Posted, Closed, Closed %)
const clamp = n => Math.min(1, Math.max(0, n));
const sum = (list, i) => list.reduce((a, r) => a + r[i], 0);

const Arrow = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>;
// the three columns of a row: what was posted, what was closed, the share closed with its bar (the Data Board's own `Pct`); `mark`: the name the film finds the last cell by
const Numbers = ({posted, closed, mark}) => <>
  <span className="rc-bk-rep-num" style={{width: BREAKS_REPORT.num}}>{posted}</span>
  <span className="rc-bk-rep-num" style={{width: BREAKS_REPORT.num}}>{closed}</span>
  <span className="rc-bk-rep-pct" data-bk-col={mark}><Pct pct={(closed / posted) * 100}/></span>
</>;

// `fold` {open, p}: the person that is opened (an id of the roster) and how far (0 to 1, the film's clock); `age`: the real seconds since the report came into the film;
// `children`: the page itself, for the desktop
export default function BreaksReportCard({age = Infinity, fold = null, title = 'Break Compliance', children}) {
  const C = BREAKS_REPORT, x = clamp((age - INTRO.hold) / INTRO.morph), q = x * x * (3 - 2 * x); // (0: the desktop; 1: the card; by the film's clock)
  const screenW = C.w - 2 * DESK.bezel, k = screenW / 1600;                                      // the page, 1600 px wide, on the monitor's screen
  return <div className="mcb rc-bk-rep">
    {q > 0 && <div className="mcb-card" data-cut-part="Report" data-cut-compact="" style={{display: 'block', left: C.x, top: C.y, width: C.w, opacity: q < 1 ? q.toFixed(3) : undefined, transform: q < 1 ? `scale(${(0.9 + 0.1 * q).toFixed(4)})` : undefined}}>
      <header className="mcb-top"><Img src="/mission-logo.png" alt=""/><b>{title}</b></header>
      <div className="rc-bk-rep-head">
        <span style={{width: C.names}}><b>{HEAD[0]}</b><i aria-hidden="true">⋮</i></span>
        {COLS.map((n, i) => <span key={n} style={i < 2 ? {width: C.num} : undefined} data-bk-col={i === 2 ? 'pct-head' : undefined}><b>{HEAD[n]}</b><i aria-hidden="true">⋮</i></span>)}
      </div>
      <div className="rc-bk-rep-rows">
        {BREAKS_ROSTER.map(([id, name, , breaks], n) => {
          const p = fold && fold.open === id ? clamp(fold.p ?? 0) : 0, last = n === BREAKS_ROSTER.length - 1;
          return <div key={id} className="rc-bk-rep-block" data-iq-target={`person-${id}`}>
            {/* the person: the blue square (what the cursor presses), the name, how many breaks, the numbers of all of them */}
            <div className="rc-bk-rep-row is-grp">
              <span className="rc-bk-rep-name" style={{width: C.names, paddingLeft: TREE.text}}>
                {p > 0 && <i className="rc-bk-rep-stem" aria-hidden="true" style={{left: TREE.at}}/>}
                <span className={`iq-ur-toggle rc-bk-rep-toggle${p > 0 ? '' : ' is-shut'}`} style={{left: TREE.at - TREE.box / 2}}><Arrow/></span>
                <b>{name}</b><small>{breaks.length}</small>
              </span>
              <Numbers posted={sum(breaks, 1)} closed={sum(breaks, 2)} mark={last ? 'pct-last' : undefined}/>
            </div>
            {/* their breaks, unfolding under them by the film's clock */}
            {p > 0 && <div className="rc-bk-rep-fold" style={{gridTemplateRows: `${p}fr`, opacity: p}}><div>
              {breaks.map(([label, posted, closed], i) => <div key={label} className="rc-bk-rep-row">
                <span className="rc-bk-rep-name" style={{width: C.names, paddingLeft: TREE.item}}>
                  {i < breaks.length - 1 && <i className="rc-bk-rep-pipe" aria-hidden="true" style={{left: TREE.at}}/>}
                  <i className="rc-bk-rep-l" aria-hidden="true" style={{left: TREE.at, width: TREE.reach}}/>
                  <b>{label}</b>
                </span>
                <Numbers posted={posted} closed={closed}/>
              </div>)}
            </div></div>}
          </div>;
        })}
      </div>
    </div>}
    {/* the desktop: the page itself, whole, on a monitor (after the card in the page: what the film looks for is found in the card); not drawn once the card is there */}
    {q < 1 && <div className="mcb-desk" data-cut-part="Desktop" style={{left: C.x, top: DESK.y, width: C.w, opacity: (1 - q).toFixed(3), transform: `scale(${(1 + 0.45 * q).toFixed(4)})`}}>
      <div className="mcb-screen" style={{width: screenW, height: Math.round(744 * k), borderWidth: DESK.bezel}}><div className="mcb-page" style={{transform: `scale(${k.toFixed(5)})`}}>{children}</div></div>
      <i className="mcb-stand" aria-hidden="true"/>
    </div>}
  </div>;
}
