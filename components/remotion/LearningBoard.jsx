'use client';
// LEARNING EFFICIENCY'S HISTORY PAGE IN THE MOBILE FILM: THE DESKTOP FIRST, THEN A SMALLER CARD MADE FOR THE VERTICAL PICTURE (the user, 2026-11-23: "all dashboard have a smaller
// version where we use vertical space more ... clean and clear", "don't scroll down in mobile in dashboard since we have the vertical space", "first show a desktop with the
// dashboard view then morph it into something smaller that has what we need"; written, NOT looked at). It follows the approved card, components/remotion/CompactBoard.jsx (its
// look is that file's stylesheet, `.mcb-*`: the white round card, the logo and the page's name, the page's own font, Poppins medium 22 px, rows of 72 px, the real dashboard's
// blue squares and gray L lines, pale blue group rows, the timers as pills); what is its own is `.rc-le-hb-*` (LearningBoard.css).
//   - THE CARD: Overview › Course › History with ONLY what the film is about beside the names, Claimed and Duration (the film outlines Duration, then one lesson's duration), so a
//     lesson's whole name is on ONE line. THE SAME ROWS and the same columns' names as the horizontal page (components/sections/LearningStage.jsx `LESSON_ROWS`, `HISTORY_HEADS`): a
//     name changed there is changed here. No number before a name. Never scrolled: the 13 rows the picture's height has room for.
//   - THE LESSON'S SIDE WINDOW IS PART OF THE CARD: on the horizontal page it slides in from the right over the columns; here it comes up, in place, UNDER the row of the lesson
//     that was clicked (over the rows below it: the person, the course and that lesson stay in sight, so its duration can still be outlined). It is the page's own side window
//     (LearningStage `only="drawer"`: the same element, the same words), `SHEET.k` times bigger. `drawer`: how far it is in, 0 to 1, by the film's clock.
//   - THE DESKTOP FIRST (`children`: the page itself, 1600 x 744): whole on a monitor for `INTRO.hold` s, then it grows and goes as the card comes (`INTRO.morph` s), BY THE FILM'S
//     CLOCK (`age`: the real seconds since the page came, components/remotion/LearningCut.jsx: `cut.since(t, B.web)`), never by when this was mounted: the same picture however
//     it is reached.
// What the film outlines and presses is found in the card, which is BEFORE the desktop in the page (a selector finds the first match): col-duration (the Duration column, from
// its title down), row-<id> (a lesson's name), dur-<id> (its duration), drawer-video and drawer-quiz (the side window's responses). The card is only in the page once it starts
// to come (and its outlined column once it is half in: `INTRO.seen`), so anything outlined before that is found on the desktop, which is then what is seen.
import {Img} from 'remotion';
import LearningStage, {HISTORY_HEADS, LESSON_ROWS} from '../sections/LearningStage';
import {MOBILE} from '@/lib/remotion/mobileCore.mjs';
import './CompactBoard.css';  // .mcb-*: the approved card's look (not changed)
import './LearningBoard.css'; // .rc-le-hb-*: what this card adds

const F = MOBILE.frame;
const CARD = {x: F.x, y: F.y, w: F.w, row: 72, rows: 13, col: 190}; // the card in the film's px (the mobile stage's left, top and width); a row's height; how many rows are seen; a column's width beside the names
// the columns beside the names: where each one's name is in the page's header (`HISTORY_HEADS`) and where its value is in a lesson's row (`LESSON_ROWS`: [id, title, type, opened,
// claimed, duration, closed]); `target`: what the film outlines in it
const COLS = [{head: 2, cell: 4}, {head: 3, cell: 5, target: id => `dur-${id}`, column: 'col-duration'}];
const NAME_W = CARD.w - COLS.length * CARD.col;
const TREE = {pad: 18, box: 26, reach: 16}; // (CompactBoard's: the names' cell: its left padding, a group's blue square, how far an L goes to the right)
const AT = {person: TREE.pad + TREE.box / 2, nested: TREE.pad + TREE.box / 2 + TREE.reach + TREE.box / 2}; // the middle of a person's square, of a course's: where their lines go down
// THE DESKTOP, THEN THE CARD: the page comes in on the monitor (the film's own 0.4 s), is whole until `hold` s after it came, then changes into the card in `morph` s: the card
// is there 1.2 s after the page came. (CompactBoard's are 1.0 and 0.6. This film outlines the Duration column 1.0 s after the page comes, the moment its words are written: with
// those the outline popped round a card that was not there yet; with these the card is two thirds in by then.) `seen`: an outline that comes while the card is less than this
// much in is drawn on the desktop's own column, which is then what is seen (the card's column is not in the page yet, so the selector finds the desktop's)
const INTRO = {hold: 0.7, morph: 0.5, seen: 0.5};
const DESK = {y: 170, bezel: 14};      // (CompactBoard's monitor: its top, its frame)
const SHEET = {after: 3, k: 1.8, rise: 60}; // the side window: it starts under this many rows (the person, the course, the lesson clicked); how many times bigger than on the page; how far it comes up as it fades in
const PAGE = 'Course · History';       // (the page's board and view: LearningStage's History, `tab="Course"`, the view "History")

// the page's rows, one under the other as the page has them: a person, their course, its lessons
const ROWS = LESSON_ROWS.flatMap(([who, course, lessons]) => [
  {kind: 'person', id: `person-${who}`, label: who, count: 1},
  {kind: 'course', id: `course-${who}`, label: course, count: lessons.length},
  ...lessons.map((lesson, i) => ({kind: 'lesson', id: lesson[0], label: lesson[1], cells: lesson, last: i === lessons.length - 1})),
]);

const Chevron = () => <span className="mcb-chevron"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></span>;
// a row's name with the tree's lines: a person (its square, the line down from it), a course (an L from the person's line, its square, its own line down), a lesson (an L from
// the course's line; the line goes on down to the next lesson: `.rc-le-hb-rail`, as the page's own .sec-le-branch does)
function nameOf(row) {
  if (row.kind === 'person') return <><i className="mcb-stem" aria-hidden="true" style={{left: AT.person}}/><span className="mcb-name is-group"><Chevron/><span className="mcb-label">{row.label}</span><span className="mcb-count">{row.count}</span></span></>;
  if (row.kind === 'course') return <><i className="mcb-l" aria-hidden="true" style={{left: AT.person, width: TREE.reach}}/><i className="mcb-stem" aria-hidden="true" style={{left: AT.nested}}/>
    <span className="mcb-name is-group" style={{paddingLeft: AT.nested - TREE.box / 2 - TREE.pad}}><Chevron/><span className="mcb-label">{row.label}</span><span className="mcb-count">{row.count}</span></span></>;
  return <><i className="mcb-l" aria-hidden="true" style={{left: AT.nested, width: TREE.reach}}/>{row.last ? null : <i className="rc-le-hb-rail" aria-hidden="true" style={{left: AT.nested}}/>}
    <span className="mcb-name is-item" style={{paddingLeft: AT.nested + TREE.reach + 8 - TREE.pad}}><span className="mcb-title" data-iq-target={`row-${row.id}`}>{row.label}</span></span></>;
}
// a row's value in a column: a lesson's time as a gray pill (History: every lesson is closed, its timers stopped: the page's own gray), a dash for a person and a course
const valueOf = (row, col) => (row.kind === 'lesson' ? <span className="mcb-pill is-gray" data-iq-target={col.target ? col.target(row.id) : undefined}>{row.cells[col.cell]}</span> : <span className="mcb-dash">-</span>);

// `age`: the real seconds since the page came into the film; `drawer`: how far the lesson's side window is in (0 to 1); `children`: the page itself, for the desktop
export default function LearningBoard({age = Infinity, drawer = 0, children}) {
  const x = Math.min(1, Math.max(0, (age - INTRO.hold) / INTRO.morph)), q = x * x * (3 - 2 * x); // (0: the desktop; 1: the card; by the film's clock)
  const screenW = CARD.w - 2 * DESK.bezel, k = screenW / 1600; // the page, 1600 px wide, on the monitor's screen
  const group = <colgroup><col style={{width: NAME_W}}/>{COLS.map(c => <col key={c.head} style={{width: CARD.col}}/>)}</colgroup>;
  const d = Math.min(1, Math.max(0, drawer)), pitch = CARD.row + 1, sheetH = (CARD.rows - SHEET.after) * pitch;
  return <div className="mcb rc-le-hb">
    {q > 0 && <div className="mcb-card" data-cut-part="Board" data-cut-compact="" style={{display: 'block', left: CARD.x, top: CARD.y, width: CARD.w, opacity: q < 1 ? q.toFixed(3) : undefined, transform: q < 1 ? `scale(${(0.9 + 0.1 * q).toFixed(4)})` : undefined}}>
      <header className="mcb-top"><Img src="/mission-logo.png" alt=""/><b>{PAGE}</b></header>
      <div className="mcb-scroll rc-le-hb-scroll">
        <table className="mcb-table mcb-head">{group}
          <thead><tr><th className="is-name"><div><span>{HISTORY_HEADS[0]}</span><i aria-hidden="true">⋮</i></div></th>{COLS.map(c => <th key={c.head}><div><span>{HISTORY_HEADS[c.head]}</span><i aria-hidden="true">⋮</i></div></th>)}</tr></thead>
        </table>
        <div className="mcb-rows rc-le-hb-rows" style={{maxHeight: CARD.rows * pitch}}>
          <table className="mcb-table">{group}
            <tbody>{ROWS.map(row => <tr key={row.id} className={`mcb-row is-${row.kind}`}>
              <td className="is-name"><div className="mcb-cell" style={{height: CARD.row}}>{nameOf(row)}</div></td>
              {COLS.map(c => <td key={c.head}><div className="mcb-cell is-center" style={{height: CARD.row}}>{valueOf(row, c)}</div></td>)}
            </tr>)}</tbody>
          </table>
          {/* the lesson's side window, under the row of the lesson that was clicked: the page's own, bigger; it comes up a little as it fades in, where it stands */}
          {d > 0.001 && <div className="rc-le-hb-sheet" data-cut-part="Side window" style={{top: SHEET.after * pitch, opacity: Math.min(1, d / 0.6).toFixed(3), transform: d < 1 ? `translateY(${((1 - d) * SHEET.rise).toFixed(2)}px)` : undefined}}>
            <div className="rc-le-hb-sheet-in" style={{width: CARD.w / SHEET.k, height: sheetH / SHEET.k, transform: `scale(${SHEET.k})`}}><LearningStage state={{view: 'web', drawer: 1}} only="drawer"/></div>
          </div>}
        </div>
        {/* a column the film outlines with its title: a box over it, from its title down to the card's last row (a little inside the card's edge, so the outline is on the card) */}
        {COLS.map((c, i) => (c.column && q >= INTRO.seen ? <i key={c.column} className="rc-le-hb-col" aria-hidden="true" data-iq-target={c.column} style={{left: NAME_W + i * CARD.col + 7, width: CARD.col - 14}}/> : null))}
      </div>
    </div>}
    {/* the desktop: the page itself, whole, on a monitor (after the card in the page: what the film looks for is found in the card) */}
    {q < 1 && <div className="mcb-desk" data-cut-part="Desktop" style={{left: CARD.x, top: DESK.y, width: CARD.w, opacity: (1 - q).toFixed(3), transform: `scale(${(1 + 0.45 * q).toFixed(4)})`}}>
      <div className="mcb-screen" style={{width: screenW, height: Math.round(744 * k), borderWidth: DESK.bezel}}><div className="mcb-page" style={{transform: `scale(${k.toFixed(5)})`}}>{children}</div></div>
      <i className="mcb-stand" aria-hidden="true"/>
    </div>}
  </div>;
}
