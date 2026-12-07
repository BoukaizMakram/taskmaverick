'use client';
// PRECISION PLANNING'S DASHBOARD IN THE MOBILE FILM: THE DESKTOP FIRST, THEN A SMALLER TIMELINE MADE FOR THE VERTICAL PICTURE (the user, 2026-11-23: "all dashboard have a smaller version
// where we use vertical space more ... clean and clear", "don't scroll down in mobile in dashboard since we have the vertical space", "first show a desktop with the dashboard view then
// morph it into something smaller that has what we need"; their picture of it for a timeline: a white rounded card, the logo at its top left, the hours across the top, a group and a
// nested group with their totals as big numbers, the missions one a row with the count under each hour, thin gray lines. Written, NOT looked at). It follows the Overview's card
// (components/remotion/CompactBoard.jsx) in everything the user said of that one: the real dashboard's own tree (a blue #1271b7 square with a white arrow at a group, gray L lines into
// what is under it, pale blue group rows, dark names, brown totals #bd4b00), NO number in front of a name, the page's own font and weight (Poppins medium, as the page is drawn:
// PlanningCard.css says why), every name on one line, nothing crammed, no cut header.
//   - THE CARD (`.mplan-card`): 860 px wide at the mobile stage's left and top (lib/remotion/mobileCore.mjs `MOBILE.frame`), rows of 72 px, as many as the stage's height has room for
//     (`rows`: 13, the card is then exactly the stage's 1100 px), NEVER SCROLLED: the page's list goes to the team that was opened, here the rows only fold open and what is pushed
//     under the card's bottom edge is not seen (the other locations). Beside the names ONLY the hours the film is about (`shows`: [{at, hours}], the film's plan seconds; one window
//     for the whole film as it is; a change of window is a short fade of the hours only, as the Overview card's columns: CompactBoard.jsx `compactShows`).
//   - THE SAME DATA as the page (components/sections/PlanningStage.jsx `PLANNING_PARTS`: its teams, their counts by the hour, its hour labels; lib/sections/liveData.mjs): a name or a
//     schedule changed there is changed here.
//   - WHAT THE FILM OUTLINES AND PRESSES IS IN THE CARD, under the page's own names (lib/remotion/planningCut.mjs: `units-block`, `teams-block`, `distribution`, `missions-<team>`,
//     `mission-<id>` and its `.sec-pl-hours`, the window `.sec-scroll`; the cursor's `row-unit`, `row-<team>`), and the card is BEFORE the desktop in the page, so it is the one a
//     selector finds.
//   - THE DESKTOP (`.mcb-desk`, CompactBoard.css): the page itself (`children`), whole, on a monitor, for the first `INTRO.hold` s after the board comes in; then it grows and goes as
//     the card comes (`INTRO.morph` s). BY THE FILM'S CLOCK (`age`: the seconds since the board came in, `cut.since(t, B.board)`): the same picture however it is reached; the page is
//     not even drawn once the card is there.
// Nothing here animates by itself: every style is a function of what it is given. Classes of its own: .mplan-* (PlanningCard.css); the card's shell and the monitor are the Overview
// card's (.mcb, .mcb-card, .mcb-top, .mcb-desk, .mcb-screen, .mcb-page, .mcb-stand: CompactBoard.css, not edited).
import {useMemo} from 'react';
import {Img} from 'remotion';
import {PLANNING_PARTS} from '../sections/PlanningStage';
import {DEFAULTS} from '@/lib/sections/liveData.mjs';
import {MOBILE} from '@/lib/remotion/mobileCore.mjs';
import {OUT, POP, clamp, mix} from '@/lib/remotion/cutCore.mjs';
import './CompactBoard.css';
import './PlanningCard.css';

const {teamsOf, cells, hourLabel} = PLANNING_PARTS;

// the card in the film's px: its left, top and width (the mobile stage's); the names' column (the hours share what is left); a row's height (its line is 1 px more); how many rows are
// seen; the fade of a change of hours
export const PLAN_CARD = {x: MOBILE.frame.x, y: MOBILE.frame.y, w: MOBILE.frame.w, names: 300, row: 72, rows: 13, fade: 0.2};
// the tree, in the names' column (px from the card's left): the middle of a location's blue square, of a team's; the square; where a location's name starts, a team's, a mission's;
// how far a mission's L goes to the right. (Poppins medium 22 px, measured on the font's own widths: "Restroom Cleaning" is 213 px, so the longest mission's name ends at 287 of 300)
const TREE = {x1: 24, x2: 48, box: 26, unit: 45, team: 69, mission: 74, reach: 16};
const INTRO = {hold: 0.8, morph: 0.5}; // (the card is there 1.3 s after the board comes in: the film's first outline on it comes at 1.31 s. The Overview card's are 1.0 and 0.6)
const DESK = {y: 170, bezel: 14};      // the monitor: its top, its frame (the Overview card's)
// The plan's cursor presses a row this share of its width from its left, where the toggle is on the 1600 px page (lib/remotion/planningCut.mjs `TOGGLE.x`). A row here is 860 px, and
// a team's square is further in than a location's, so each row that is pressed has a box of its own for the cursor (`.mplan-hit`, not seen) that starts where that share of it is the
// square's middle
const PRESS = 0.03;
const hit = x => (x - PRESS * PLAN_CARD.w) / (1 - PRESS);

// the hours the card shows at the film's second `t` -> {hours, fade: how much the hours are seen (they go and come back as they change)}
export function hoursAt(shows, t) {
  let now = shows[0], fade = 1;
  for (const s of shows) { if (s.at <= t) now = s; if (Number.isFinite(s.at)) fade = Math.min(fade, Math.abs(t - s.at) / PLAN_CARD.fade); }
  return {hours: now.hours, fade: Math.min(1, fade)};
}
// The rows of a level that opens come in one after the other, and the count in each of their hours pops once (the page's `RowPop`, components/remotion/PlanningCut.jsx, here as
// styles: nothing is kept from one picture to the next). `p`: how far the level is open; `i` of `n`: the row -> [the row's style, its counts' style] (none once it is in)
function comeIn(p, i, n) {
  const gap = Math.min(0.12, 0.46 / Math.max(1, n - 1)), q = clamp((p - 0.04 - i * gap) / 0.42), pop = clamp((p - 0.2 - i * gap) / 0.34);
  return [q < 1 ? {opacity: OUT(q), transform: `translateY(${((1 - OUT(q)) * 20).toFixed(2)}px)`} : undefined, pop < 1 ? {transform: `scale(${mix(0.4, 1, POP(pop)).toFixed(4)})`} : undefined];
}

const Chevron = ({open, x}) => <span className={`mplan-toggle${open ? '' : ' is-shut'}`} style={{left: x - TREE.box / 2}} aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg></span>;
// the tree's lines in a row's name cell: the lines that go on down past this row (`pipes`), an L from the line of the group it is under into the row (`elbow`: from, to), the line
// going down from an open group's square (`stem`)
const Tree = ({pipes = [], elbow = null, stem = null}) => <>
  {pipes.map(x => <i key={x} className="mplan-pipe" aria-hidden="true" style={{left: x}}/>)}
  {elbow && <i className="mplan-l" aria-hidden="true" style={{left: elbow[0], width: elbow[1] - elbow[0]}}/>}
  {stem != null && <i className="mplan-stem" aria-hidden="true" style={{left: stem}}/>}
</>;
// a row's hours: the count in each hour the card shows (`counts`: by the hour of the day, 0 to 23; none: a location's, empty). `className`: `is-total` (a team's: the board's brown),
// `sec-pl-hours` (a mission's: the name the film's outline of a schedule looks for)
function Hours({counts = null, hours, fade, pop, className = ''}) {
  return <div className={`mplan-hours ${className}`} style={{gridTemplateColumns: `repeat(${hours.length}, 1fr)`}}>
    {hours.map(h => <span key={h} data-hour={h}><em style={fade < 1 ? {opacity: fade} : undefined}>{!counts ? null : counts[h] ? <b style={pop}>{counts[h]}</b> : <small>0</small>}</em></span>)}
  </div>;
}

// `state` {unit, ops, kitchen}: how far the location and its first two teams are open, 0 to 1 (the plan's); `t`: the film's plan second (the hours' windows); `age`: the seconds since
// the board came in; `shows`: [{at, hours}]; `children`: the page itself, for the desktop
export function PlanningCard({state, t = 0, age = Infinity, shows, data = DEFAULTS['precision-planning'], title = 'Personal Board · Timeline', children}) {
  const C = PLAN_CARD, TEAMS = useMemo(() => teamsOf(data), [data]), {hours, fade} = hoursAt(shows, t);
  const x = clamp((age - INTRO.hold) / INTRO.morph), q = x * x * (3 - 2 * x); // (0: the desktop; 1: the card)
  const screenW = C.w - 2 * DESK.bezel, k = screenW / 1600;                   // the page, 1600 px wide, on the monitor's screen
  const name = {width: C.names}, grid = {gridTemplateColumns: `repeat(${hours.length}, 1fr)`}, seen = fade < 1 ? {opacity: fade} : undefined;
  const openOf = {ops: state.ops ?? 0, kitchen: state.kitchen ?? 0}, unit = state.unit ?? 0;
  // a location: its blue square, its name, how many teams it holds; no count by the hour (the page has none)
  const unitRow = (label, teams, open = 0, target = null) => <div className="mplan-row is-group">
    {target && <i className="mplan-hit" data-iq-target={target} style={{left: hit(TREE.x1)}}/>}
    <div className="mplan-name" style={{...name, paddingLeft: TREE.unit}}><Tree stem={open > 0.5 ? TREE.x1 : null}/><Chevron open={open > 0.5} x={TREE.x1}/><b>{label}</b><small>{teams}</small></div>
    <Hours hours={hours} fade={fade}/>
  </div>;
  // a team: its row (its missions in each hour, the board's brown) and, opened, its missions (a count in each hour one occurs)
  const team = (tm, i) => {
    const p = openOf[tm.id] ?? 0, is = p > 0.5, lastTeam = i === TEAMS.length - 1, [row, pop] = comeIn(unit, i, TEAMS.length);
    return <div key={tm.id} className="mplan-block" data-iq-target={`team-${tm.id}`}>
      <div className="mplan-row is-group" style={row}>
        <i className="mplan-hit" data-iq-target={`row-${tm.id}`} style={{left: hit(TREE.x2)}}/>
        <div className="mplan-name" style={{...name, paddingLeft: TREE.team}}><Tree pipes={lastTeam ? [] : [TREE.x1]} elbow={[TREE.x1, TREE.x2 - TREE.box / 2]} stem={is ? TREE.x2 : null}/><Chevron open={is} x={TREE.x2}/><b>{tm.name}</b><small>{tm.count}</small></div>
        <Hours counts={tm.perHour} hours={hours} fade={fade} pop={pop} className="is-total"/>
      </div>
      {tm.missions.length > 0 && <div className="mplan-fold" style={{gridTemplateRows: `${p}fr`, opacity: p, visibility: p > 0 ? 'visible' : 'hidden'}}><div><div className="mplan-block" data-iq-target={`missions-${tm.id}`}>
        {tm.missions.map(([id, m], j) => {
          const [mRow, mPop] = comeIn(p, j, tm.missions.length), pipes = [...(lastTeam ? [] : [TREE.x1]), ...(j === tm.missions.length - 1 ? [] : [TREE.x2])];
          return <div key={id} className="mplan-row is-mission" data-iq-target={`mission-${id}`} style={mRow}>
            <div className="mplan-name" style={{...name, paddingLeft: TREE.mission}}><Tree pipes={pipes} elbow={[TREE.x2, TREE.x2 + TREE.reach]}/><span className="mplan-title">{m.short ?? m.name}</span></div>
            <Hours counts={cells(m.hours)} hours={hours} fade={fade} pop={mPop} className="sec-pl-hours"/>
          </div>;
        })}
      </div></div></div>}
    </div>;
  };
  return <div className="mcb mplan">
    {/* (the card is in the page from the start, not laid out while only the desktop is seen: its logo is loaded by then, and nothing is outlined on a card that is not there) */}
    <div className="mcb-card mplan-card" data-cut-part="Board" style={{display: q > 0 ? 'block' : 'none', left: C.x, top: C.y, width: C.w, opacity: q, transform: `scale(${(0.9 + 0.1 * q).toFixed(4)})`}}>
      <header className="mcb-top"><Img src="/mission-logo.png" alt=""/><b>{title}</b></header>
      <div className="mplan-head">
        <div className="mplan-name is-head" style={name}><b>Name</b><i aria-hidden="true">⋮</i></div>
        <div className="mplan-hours is-head" data-iq-target="hours-head" style={grid}>{hours.map(h => { const [hour, half] = hourLabel(h); return <span key={h} data-hour={h}><em style={seen}>{hour}<small>{half}</small></em></span>; })}</div>
      </div>
      {/* the list: its window (`.sec-scroll`: what the film's outlines are cut to) shows `rows` rows and is never scrolled */}
      <div className="sec-scroll mplan-rows" style={{maxHeight: C.rows * (C.row + 1)}}>
        <div className="mplan-block" data-iq-target="units-block">
          <div className="mplan-block" data-iq-target="unit-0">
            {unitRow(data.unit, TEAMS.length, unit, 'row-unit')}
            <div className="mplan-fold" style={{gridTemplateRows: `${unit}fr`, opacity: unit, visibility: unit > 0 ? 'visible' : 'hidden'}}><div><div className="mplan-block" data-iq-target="teams-block">
              <i className="mplan-dist" data-iq-target="distribution" style={{left: C.names}}/>
              {TEAMS.map(team)}
            </div></div></div>
          </div>
          {data.others.map(({name: label, teams}, i) => <div key={`${i}-${label}`} className="mplan-block">{unitRow(label, teams)}</div>)}
        </div>
      </div>
    </div>
    {/* the desktop: the page itself, whole, on a monitor (after the card in the page: what the film looks for is found in the card); not drawn once the card is there */}
    {q < 1 && <div className="mcb-desk" data-cut-part="Desktop" style={{left: C.x, top: DESK.y, width: C.w, opacity: 1 - q, transform: `scale(${(1 + 0.45 * q).toFixed(4)})`}}>
      <div className="mcb-screen" style={{width: screenW, height: Math.round(744 * k), borderWidth: DESK.bezel}}><div className="mcb-page" style={{transform: `scale(${k.toFixed(5)})`}}>{children}</div></div>
      <i className="mcb-stand" aria-hidden="true"/>
    </div>}
  </div>;
}
