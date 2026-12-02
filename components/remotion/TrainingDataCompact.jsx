'use client';
// DATA & AI'S TWO WEB PAGES IN THE MOBILE FILM: THE DESKTOP FIRST, THEN A SMALLER PAGE MADE FOR THE VERTICAL PICTURE (the user, 2026-11-23: "all dashboard have a smaller version
// where we use vertical space more ... clean and clear", "changing a name in horizontal version should change the vertical only the space usage is different", "maybe first show a
// desktop with the dashboard view then morph it into something smaller that has what we need", "don't scroll down in mobile in dashboard since we have the vertical space";
// written, NOT run, looked at or played). The film's third page, the Overview's History, has the approved card by itself (components/remotion/CompactBoard.jsx); these two are
// that card in spirit, for the two pages it does not draw (components/sections/TrainingDataStage.jsx):
//   ReportsCard   the Reports page: the saved reports, big rows, three columns (Name, Tag, Created By); the side panel of the report that is picked comes UP from the card's
//                 bottom as a sheet (on the desktop it slides in from the right: what is at the right there is under here), with its own Actions, Open and General Information
//   SummaryCard   the Training Summary report: the people, big rows, three columns beside the names (Posted, Closed, Closed %: what the film says of each person and of each
//                 training); the first person opens to her trainings, which unfold under her as on the page
// THE SAME DATA as the horizontal pages (`REPORTS`, `LIST_COLUMNS`, `PEOPLE`, `TRAININGS` of the stage; the Data Board's own `HEAD`, toggle and percentage bar): a name changed
// there is changed here. THE PAGES' OWN FONT AND WEIGHTS (Poppins medium, 22 px for their 13) and their own parts and colors (the picked row's orange, the tag's chip, the blue
// toggle squares, the gray L of a training, the pale blue rows of the people, the green / orange / red bar under a percentage); no number before a name; every name on one line.
// The card's shell and the monitor are the approved card's (.mcb, .mcb-card, .mcb-top, .mcb-desk, .mcb-screen, .mcb-page, .mcb-stand: CompactBoard.css, not changed); what is
// inside is this file's (.tdc-*, TrainingDataCompact.css).
// WHAT THE FILM PRESSES AND OUTLINES IS IN THE CARD, under the page's own names, and the card is BEFORE the desktop in the page (a selector finds the first):
//   report-training, panel-open (the Reports page); toggle-person-0, people-block, missions-block and the list's window `.sec-scroll` (the Training Summary).
// NEVER SCROLLED: as many rows as the stage has room for (13, as the approved card).
// THE DESKTOP FIRST, BY THE FILM'S CLOCK: `age`, the film's real seconds since the page came in (components/remotion/TrainingDataCut.jsx gives it: `cut.since(t, B.board)`,
// `cut.since(t, B.open)`). The desktop (the page itself, whole, on a monitor: `children`) is seen for the first `INTRO.hold` s, then it grows and goes as the card comes
// (`INTRO.morph` s): the same picture however it is reached. UNLIKE THE APPROVED CARD, THIS ONE IS NOT IN THE PAGE AT ALL WHILE ONLY THE DESKTOP IS SEEN: what the film outlines
// then (the Training Summary's ten people, half a second after the report comes in) is found on the desktop and outlined there, on the monitor, instead of not being drawn.
import {Img} from 'remotion';
import {COMPACT} from './CompactBoard';
import {HEAD, Pct, Toggle} from '../DataReport';
import {LIST_COLUMNS, PEOPLE, REPORTS, TRAININGS} from '../sections/TrainingDataStage';
import './CompactBoard.css';
import './TrainingDataCompact.css';

const INTRO = {hold: 1.0, morph: 0.6};                 // the desktop is seen this long, then the change to the card takes this long (the approved card's own: CompactBoard.jsx)
const DESK = {y: 170, bezel: 14};                      // the monitor: its top, its frame (the approved card's own)
const LIST_H = COMPACT.rows * (COMPACT.row + 1);       // the rows' window: 13 rows of 72 px and their lines
const far = v => (v === true ? 1 : v === false || !v ? 0 : Math.min(1, Math.max(0, v))); // how far something is open: a flag of the slides, or a number by the clock (as the stage's `howFar`)
const pct = (closed, posted) => (closed / posted) * 100;
const Svg = ({d, w = 1.7}) => <svg viewBox="0 0 24 24" aria-hidden="true"><path d={d} fill="none" stroke="currentColor" strokeWidth={w} strokeLinecap="round" strokeLinejoin="round"/></svg>;
const Dots = () => <i aria-hidden="true">⋮</i>;

// ---- the shell: the desktop, then the card (`title`: the page's name beside the logo; `children`: what is in the card; `desk`: the page itself, for the monitor; `op`: how
// far the page has come in over the one before; `hold`: how long the desktop is seen, when the film needs it longer than the usual second) ----
export function Shell({age = Infinity, hold = INTRO.hold, op = 1, title, desk, children}) { // (exported: components/remotion/MicroTrainingReport.jsx's card has the same shell)
  const x = Math.min(1, Math.max(0, (age - hold) / INTRO.morph)), q = x * x * (3 - 2 * x); // (0: the desktop; 1: the card; by the film's clock)
  const screenW = COMPACT.w - 2 * DESK.bezel, k = screenW / 1600;                                 // the page, 1600 px wide, on the monitor's screen
  return <div className="mcb tdc" style={op < 1 ? {opacity: op} : undefined}>
    {q > 0 && <div className="mcb-card tdc-card" data-cut-part="Board" data-cut-compact="" style={{display: 'block', left: COMPACT.x, top: COMPACT.y, width: COMPACT.w, opacity: q < 1 ? q.toFixed(3) : undefined, transform: q < 1 ? `scale(${(0.9 + 0.1 * q).toFixed(4)})` : undefined}}>
      <header className="mcb-top"><Img src="/mission-logo.png" alt=""/><b>{title}</b></header>
      {children}
    </div>}
    {/* the desktop: the page itself, whole, on a monitor (after the card in the page: what the film looks for is found in the card once it is there) */}
    {q < 1 && <div className="mcb-desk" data-cut-part="Desktop" style={{left: COMPACT.x, top: DESK.y, width: COMPACT.w, opacity: (1 - q).toFixed(3), transform: `scale(${(1 + 0.45 * q).toFixed(4)})`}}>
      <div className="mcb-screen" style={{width: screenW, height: Math.round(744 * k), borderWidth: DESK.bezel}}><div className="mcb-page" style={{transform: `scale(${k.toFixed(5)})`}}>{desk}</div></div>
      <i className="mcb-stand" aria-hidden="true"/>
    </div>}
  </div>;
}

// ---- the Reports page. `panel`: how far the side panel of the first report is open (0 to 1, by the clock): here a sheet coming up from the card's bottom ----
const LIST_SHOWN = [0, 1, 3]; // of the page's columns (`LIST_COLUMNS`): Name, Tag, Created By
// (`reports`: a film's own saved reports, as the page's; `picks`: an empty box over each of its columns, for the film to outline a column whole: Training Innovation's, 2026-11-30)
export function ReportsCard({age, panel = 0, reports = REPORTS, picks = false, children}) {
  const v = far(panel), [picked, , , by, updated] = reports[0]; // (the report the film picks is the first: the sheet is about it)
  return <Shell age={age} title="Reports" desk={children}>
    <div className="tdc-table" style={{'--tdc-cols': '400px 190px 270px', ...(picks ? {position: 'relative'} : null)}}>
      {picks ? <div aria-hidden="true" style={{position: 'absolute', inset: 0, display: 'grid', gridTemplateColumns: '400px 190px 270px', pointerEvents: 'none'}}>
        {LIST_SHOWN.map(i => <i key={i} data-iq-target={`list-col-${LIST_COLUMNS[i][0].toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}/>)}</div> : null}
      <div className="tdc-row is-head">{LIST_SHOWN.map(i => <span key={i}>{LIST_COLUMNS[i][0]}<Dots/></span>)}</div>
      <div className="tdc-list" style={{maxHeight: LIST_H}}>
        {reports.map(([name, tag, , who], i) => <div key={name} className={`tdc-row${i === 0 && v > 0 ? ' is-picked' : ''}`}>
          <span><b className="tdc-name" data-iq-target={i === 0 ? 'report-training' : undefined}>{name}</b></span>
          <span>{tag ? <i className="tdc-chip">{tag}</i> : null}</span>
          <span>{who}</span>
        </div>)}
      </div>
    </div>
    {/* the report's panel (the page's: its title and its close button, Actions and Open, General Information), as a sheet from the bottom; Open is what the cursor presses */}
    <aside className="tdc-sheet" aria-label="Report details" style={{transform: `translateY(${((1 - v) * 104).toFixed(2)}%)`, opacity: Math.min(1, v / 0.25).toFixed(3)}}>
      <header><h2>{picked}</h2><span className="tdc-x"><Svg d="M6 6l12 12M18 6 6 18" w={1.8}/></span></header>
      <div className="tdc-actions">
        <span className="tdc-actbtn"><Svg d="M4 20h4L19 9l-4-4L4 16zM14 6l4 4"/><i/>Actions<i/><Svg d="m6 9 6 6 6-6" w={1.8}/></span>
        <span className="tdc-open" data-iq-target={v > 0 ? 'panel-open' : undefined}><Svg d="M14 4h6v6M20 4l-8 8M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/><i/>Open</span>
      </div>
      <section className="tdc-info">
        <b><span className="tdc-info-ic"><Svg d="M6 4h12v16H6zM9 8h6M9 12h6M9 16h4" w={1.6}/></span>General Information</b>
        <dl><dt>Report Name</dt><dd>{picked}</dd><dt>{LIST_COLUMNS[3][0]}</dt><dd>{by}</dd><dt>{LIST_COLUMNS[4][0]}</dt><dd>{updated}</dd><dt>{LIST_COLUMNS[5][0]}</dt><dd>{by}</dd></dl>
      </section>
    </aside>
  </Shell>;
}

// ---- the Training Summary. `level`: how far the first person is open (0 to 1, by the clock): her trainings unfold under her; `op`: how far the report has come in over the
// list; `hold`: how long its desktop is seen (the film outlines its people ON the desktop, and the card comes once that outline has gone) ----
const HEAD_SHOWN = [0, 2, 3, 4]; // of the Data Board's columns (`HEAD`): Name, Posted, Closed, Closed %
export function SummaryCard({age, hold, op = 1, level = 0, children}) {
  const v = far(level);
  return <Shell age={age} hold={hold} op={op} title={REPORTS[0][0]} desk={children}>
    <div className="tdc-table is-report" style={{'--tdc-cols': '400px 140px 140px 180px'}}>
      <div className="tdc-row is-head">{HEAD_SHOWN.map(i => <span key={i}>{HEAD[i]}<Dots/></span>)}</div>
      {/* (`sec-scroll`: the page's own name for its list's window: the film cuts its outlines to it) */}
      <div className="tdc-list sec-scroll" style={{maxHeight: LIST_H}}>
        <div data-iq-target="people-block">{PEOPLE.map(([name, count, posted, closed], i) => <div key={name} data-iq-target={`person-${i}`}>
          <div className="tdc-row is-group">
            <span><span className="tdc-toggle" data-iq-target={`toggle-person-${i}`}><Toggle open={i === 0 && v > 0}/></span><b className="tdc-name">{name}</b><small>{count}</small></span>
            <span className="is-num">{posted}</span><span className="is-num">{closed}</span><span><Pct pct={pct(closed, posted)}/></span>
          </div>
          {/* her trainings, unfolding under her: the rows keep their height and the box over them opens, so the people under her are pushed down as on the page */}
          {i === 0 && <div className="tdc-reveal" style={{height: `${(v * TRAININGS.length * (COMPACT.row + 1)).toFixed(2)}px`, opacity: v, visibility: v > 0 ? 'visible' : 'hidden'}}>
            <div data-iq-target="missions-block">{TRAININGS.map(([title, , tPosted, tClosed], n) => <div key={title} data-iq-target={`mission-${n}`}>
              <div className="tdc-row is-training"><span><i className="tdc-branch" aria-hidden="true"/><b className="tdc-name">{title}</b></span><span className="is-num">{tPosted}</span><span className="is-num">{tClosed}</span><span><Pct pct={pct(tClosed, tPosted)}/></span></div>
            </div>)}</div>
          </div>}
        </div>)}</div>
      </div>
    </div>
  </Shell>;
}
