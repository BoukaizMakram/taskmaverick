'use client';
// AUTOMATED COACHING'S TIMELINE IN THE MOBILE FILM: THE DESKTOP FIRST, THEN A SMALLER TIMELINE MADE FOR THE VERTICAL PICTURE (the user, 2026-11-23: "all dashboard have a smaller
// version where we use vertical space more like what I sent, like clean and clear", "first show a desktop with the dashboard view then morph it into something smaller that has what
// we need", "changing a name in horizontal version should change the vertical only the space usage is different", "don't scroll down in mobile in dashboard"; of the first cards:
// "real dashboard has blue with L shapes", "the number in front of name should be removed", "do not change font"; written, NOT run, looked at or played).
// It follows components/remotion/CompactBoard.jsx (the Overview board's card, the approved one) for a page that is a TIMELINE OF DAYS (components/sections/CoachingStage.jsx
// `Timeline`: the web app's Overview, Personal Board, Timeline over 31 days, by person), which that card cannot draw:
//   - THE CARD (`.mcb-card.rc-cot-card`): white, round corners, the logo and the page's name, "31D" in its blue rectangle and the dates as the page's toolbar has them; a bold
//     header with the blue line; big rows (72 px); beside the names ONLY THE DAYS THE FILM IS ABOUT AT THAT MOMENT (`days`: a few of the 31, as big as the room allows; they change
//     by the film's clock with a short fade of the days only, `fade`); a person, their group of lessons with how many fall on each day in the totals' brown, then a lesson a row
//     with its count under each day; thin gray lines. THE TREE IS THE REAL DASHBOARD'S (blue squares with a white arrow, gray L lines, pale blue group rows), no number before a
//     name, the page's own font and weights (Poppins: names medium, a lesson regular; 22 px for the page's 13), every name on one line. Never scrolled: every row is seen.
//   - THE SAME DATA AS THE PAGE: its days, people, lessons and group name (CoachingStage.jsx exports them), and the film's own lessons for a person (`lessons`, as `state.lessons`
//     there); a person's rows fold and unfold by the same numbers (`annaP`, `benP`).
//   - WHAT THE FILM OUTLINES, UNDERLINES, TAGS AND PRESSES IS HERE under the page's own names, and this card is BEFORE the desktop in the page, so it is what a selector finds:
//     day-<n> (a day's header), <person>-day-<n> (a group's count on a day), days-<person> (a group's days), total-<person>, <person>-right (the group's days: what the tag that
//     counts stands over), <lesson>-<n> (a lesson's count on a day), name-<lesson>, toggle-<person>, pick-1 / pick-2 (a day's column from the header down to the first group's
//     row). A row is a `.sec-pl-row` as on the page: the film's underlines lie on the bottom line of the row their target is in (a mark's `line`).
//   - THE DESKTOP (`.mcb-desk`): the page itself (`children`), whole, on a monitor: what is seen first (`INTRO.hold` s), then it grows and goes as the card comes (`INTRO.morph`).
//     By the film's clock (`age`: the seconds since the film went to the dashboard), never by when this was mounted: the same picture however it is reached.
// Its look is CompactBoard.css's where a piece is the same (.mcb-*: that file is not changed); what is its own is .rc-cot-* (CoachingTimeCard.css), a prefix no other file has.
import {Img} from 'remotion';
import {TIMELINE_DAYS as DAYS, TIMELINE_GROUP as GROUP, TIMELINE_LESSONS as LESSONS, TIMELINE_STAFF as STAFF} from '../sections/CoachingStage';
import {MOBILE} from '@/lib/remotion/mobileCore.mjs';
import './CompactBoard.css';
import './CoachingTimeCard.css';

// the card in the film's px: as wide as the mobile stage; its top bar, its header and a row (their heights, lines included); the names' column (what is left is the days');
// `y`: its top, so that the card with the first person's group open (its tallest) is in the middle of the stage's height
export const TIME_CARD = (() => {
  const F = MOBILE.frame, top = 84, head = 67, row = 72, rows = STAFF.length + 1 + (LESSONS[STAFF[0][0]]?.length ?? 0), h = top + head + rows * row;
  return {x: F.x, w: F.w, top, head, row, names: 356, h, y: Math.round(F.y + (F.h - h) / 2)};
})();
// the days the film outlines as a whole column, from the header down to the first group's row (the page's own two: CoachingStage.jsx `<Pick id="pick-1" from={1}>`, `pick-2`
// from 9: change both)
export const TIME_PICKS = {'pick-1': 1, 'pick-2': 9};
const TREE = {pad: 18, box: 26, reach: 16, gap: 8}; // the names' cell: its left padding, a group's blue square, how far an L goes to the right, the room before a lesson's name
const X1 = TREE.pad + TREE.box / 2, X2 = X1 + TREE.reach + TREE.box / 2; // the middle of a person's square, of their group's: where their lines go down
const INTRO = {hold: 1.0, morph: 0.6}; // the desktop, then the card: CompactBoard.jsx's own seconds
const DESK = {bezel: 14, stand: 58};   // the monitor: its frame, its stand's height (.mcb-stand)

const Chevron = ({open, target}) => <span className={`mcb-chevron${open ? '' : ' is-shut'}`} data-iq-target={target}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></span>;
const on = (days, key) => days.filter(d => d === key).length; // how many times a lesson is posted on a day
const count = (n, total = false) => (n ? <b className={total ? 'mcb-total' : undefined}>{n}</b> : <small/>); // (a day with nothing: a small ring, as on the page)

// a person: their row; under it (unfolded by `p`, 0 to 1, as the page's rows are) their group of lessons with its count a day, then a lesson a row
function Person({id, name, lessons, p, last, shown, col}) {
  const C = TIME_CARD, open = p > 0.5, total = lessons.reduce((n, [, , days]) => n + days.length, 0), cell = {width: col};
  return <div data-iq-target={`person-${id}`}>
    <div className="rc-cot-row sec-pl-row is-person" data-iq-target={`row-${id}`}>
      <div className="rc-cot-name" style={{width: C.names, paddingLeft: TREE.pad}}>
        {open && <i className="mcb-stem" aria-hidden="true" style={{left: X1}}/>}
        <Chevron open={open} target={`toggle-${id}`}/><b>{name}</b><span className="mcb-count">{lessons.length ? 1 : 0}</span>
      </div>
      <div className="rc-cot-days">{shown.map(d => <i key={d.key} style={cell}/>)}</div>
    </div>
    {lessons.length > 0 && <div className="rc-cot-fold" style={{height: p * (lessons.length + 1) * C.row, opacity: p, visibility: p > 0 ? 'visible' : 'hidden'}}>
      <div className="rc-cot-row sec-pl-row is-group" data-iq-target={`group-${id}`}>
        <div className="rc-cot-name" style={{width: C.names, paddingLeft: X2 - TREE.box / 2}}>
          {!last && <i className="rc-cot-pipe" aria-hidden="true" style={{left: X1}}/>}
          <i className="mcb-l" aria-hidden="true" style={{left: X1, width: TREE.reach}}/><i className="mcb-stem" aria-hidden="true" style={{left: X2}}/>
          <Chevron open/><b>{GROUP}</b><span className="mcb-count" data-iq-target={`total-${id}`}>{total}</span>
        </div>
        <div className="rc-cot-days" data-iq-target={`days-${id}`}>{shown.map(d => { const n = lessons.reduce((m, [, , days]) => m + on(days, d.key), 0); return <i key={d.key} data-iq-target={n ? `${id}-day-${d.key}` : undefined} style={cell}>{count(n, true)}</i>; })}</div>
        {/* (the group's days as one box: what the film's tag that counts stands over. On the page it is the month's second half; here, the days that are shown) */}
        <i className="rc-cot-pick" aria-hidden="true" data-iq-target={`${id}-right`} style={{left: C.names, right: 0, top: 0, bottom: 0}}/>
      </div>
      {lessons.map(([key, title, days], j) => <div key={key} className="rc-cot-row sec-pl-row is-lesson" data-iq-target={`lesson-${key}`}>
        <div className="rc-cot-name" style={{width: C.names, paddingLeft: X2 + TREE.reach + TREE.gap}}>
          {!last && <i className="rc-cot-pipe" aria-hidden="true" style={{left: X1}}/>}
          {j < lessons.length - 1 && <i className="rc-cot-pipe" aria-hidden="true" style={{left: X2}}/>}
          <i className="mcb-l" aria-hidden="true" style={{left: X2, width: TREE.reach}}/>
          <span className="rc-cot-lesson" data-iq-target={`name-${key}`}>{title}</span>
        </div>
        <div className="rc-cot-days">{shown.map(d => { const n = on(days, d.key); return <i key={d.key} data-iq-target={n ? `${key}-${d.key}` : undefined} style={cell}>{count(n)}</i>; })}</div>
      </div>)}
    </div>}
  </div>;
}

// `age`: the film's seconds since it went to the dashboard (the desktop is seen for the first `INTRO.hold` of them, never again); `days`: the days shown beside the names (their
// keys, 1 to 31: the ones the film is about now); `fade`: how much the days are seen (0 to 1: they go and come back as they change); `annaP`, `benP`: how far each one's group is
// unfolded; `lessons` {<person>: [[key, title, days]]}: the film's own lessons for a person, in place of the page's; `children`: the page itself, for the desktop;
// `picks` [{id, from, to}]: a film's own boxes of days (the page's `state.picks`: a day, a week, the month), each round the days SHOWN that are in it, the table's whole height
// (Training Innovation's film: components/remotion/MicroTrainingCut.jsx; none: only the page's two, `TIME_PICKS`)
// `staff` [[id, name]]: a film's own people, in place of the page's five (Training Innovation's: "add more people to fill the dashboard"); the card is then as tall as they make it
// (them, a group's row and the longest group's lessons), still in the middle of the stage's height
export function CoachingTimeCard({age = Infinity, days, fade = 1, annaP = 1, benP = 0, lessons = null, picks = null, staff = null, children}) {
  const people = staff ?? STAFF, data = lessons ? {...LESSONS, ...lessons} : LESSONS, shown = DAYS.filter(d => days.includes(d.key));
  const tall = TIME_CARD.top + TIME_CARD.head + (people.length + 1 + Math.max(0, ...people.map(([id]) => (data[id] ?? []).length))) * TIME_CARD.row;
  const C = staff ? {...TIME_CARD, h: tall, y: Math.round(MOBILE.frame.y + (MOBILE.frame.h - tall) / 2)} : TIME_CARD, col = (C.w - C.names) / Math.max(1, shown.length);
  const x = Math.min(1, Math.max(0, (age - INTRO.hold) / INTRO.morph)), q = x * x * (3 - 2 * x); // (0: the desktop; 1: the card; by the film's clock)
  const screenW = C.w - 2 * DESK.bezel, k = screenW / 1600, screenH = Math.round(744 * k), deskY = Math.round(C.y + C.h / 2 - (screenH + 2 * DESK.bezel + DESK.stand) / 2); // the page, 1600 x 744, on the monitor's screen; the monitor in the middle of where the card will be
  return <div className="mcb rc-cot">
    {/* the card (not laid out while only the desktop is seen: nothing is outlined on a card that is not there) */}
    <div className="mcb-card rc-cot-card" data-cut-part="Board" data-cut-compact="" style={{display: q > 0 ? 'block' : 'none', left: C.x, top: C.y, width: C.w, opacity: q < 1 ? q.toFixed(3) : undefined, transform: q < 1 ? `scale(${(0.9 + 0.1 * q).toFixed(4)})` : undefined, '--rc-cot-days': fade.toFixed(3)}}>
      <header className="mcb-top"><Img src="/mission-logo.png" alt=""/><b>Personal Board · Timeline</b>
        <span className="rc-cot-period"><i>{DAYS.length}D</i>{DAYS[0].date} – {DAYS[DAYS.length - 1].date}</span></header>
      <div className="rc-cot-table">
        <div className="rc-cot-row sec-pl-row is-top">
          <div className="rc-cot-name" style={{width: C.names, paddingLeft: TREE.pad}}><b>Name</b></div>
          <div className="rc-cot-days">{shown.map(d => <i key={d.key} data-iq-target={`day-${d.key}`} style={{width: col}}><u>{d.num}</u></i>)}</div>
        </div>
        {people.map(([id, name], i) => <Person key={id} id={id} name={name} lessons={data[id] ?? []} p={id === 'anna' ? annaP : id === 'ben' ? benP : 0} last={i === people.length - 1} shown={shown} col={col}/>)}
        {Object.entries(TIME_PICKS).map(([id, day]) => { const i = shown.findIndex(d => d.key === day); return i < 0 ? null : <i key={id} className="rc-cot-pick" aria-hidden="true" data-iq-target={id} style={{left: C.names + i * col, width: col, top: 0, height: C.head + 2 * C.row}}/>; })}
        {(picks ?? []).map(p => { const at = shown.map((d, i) => (d.key >= p.from && d.key <= p.to ? i : -1)).filter(i => i >= 0);
          return at.length ? <i key={p.id} className="rc-cot-pick" aria-hidden="true" data-iq-target={p.id} style={{left: C.names + at[0] * col, width: (at.at(-1) - at[0] + 1) * col, top: 0, bottom: 0}}/> : null; })}
      </div>
    </div>
    {/* the desktop: the page itself, whole, on a monitor (after the card in the page: what the film looks for is found in the card) */}
    {q < 1 && <div className="mcb-desk" data-cut-part="Desktop" style={{left: C.x, top: deskY, width: C.w, opacity: (1 - q).toFixed(3), transform: `scale(${(1 + 0.45 * q).toFixed(4)})`}}>
      <div className="mcb-screen" style={{width: screenW, height: screenH, borderWidth: DESK.bezel}}><div className="mcb-page" style={{transform: `scale(${k.toFixed(5)})`}}>{children}</div></div>
      <i className="mcb-stand" aria-hidden="true"/>
    </div>}
  </div>;
}
