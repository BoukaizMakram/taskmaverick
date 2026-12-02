// HOW A DASHBOARD'S STATES ARE HIGHLIGHTED, IN EVERY FILM (the user, 2026-11-23, with a picture of Data & AI's two tall columns and one of Live Monitoring's row outlined across
// the board: "when showing any dashboard, and highlighting somethings like open, claim, closed, etc.. the highlight should be this way: first column to highlight on the left
// always. first column always has a higher by 3 missions so open 3 missions higher than claim. when u go to the second column to highlight scroll down to the level u were
// before so in our case 3 levels down, then next column same thing 3 levels down, better if you show first column first 3 green then some random ones orange/red, same for the
// claimed etc.. do not highlight horizontally, highlight vertically, and also for live monitoring highlight only missions in one person not showing the others so one person one
// location that you should expand, the others keep them collapsed ... don't make it confusing"; written, NOT looked at or played):
//   - VERTICAL, never across, and THE WHOLE COLUMN: ONE outline from the column's title down to the opened person's last mission (the user, the same day, of a first version
//     that outlined the title and only the three missions of the step, drawing the whole column in red on its picture: "highlight the whole thing not just three missions same
//     for others")
//   - LEFT TO RIGHT: the first column highlighted is the leftmost one (Open, then Claimed, then Closed At)
//   - A STAIRCASE: the board's rows are in steps of three (ONE person opened, the others collapsed): the three Open missions first, the three Claimed ones under them, the three
//     Closed ones under those, so the first column's block is three missions higher than the second's, and so on
//   - THE LIST GOES DOWN THREE ROWS between two columns, so each column's own three missions are AT THE SAME LEVEL of the picture as the ones of the column before
//   - THE COLORS: in a column the three highlighted timers are green; the ones under them are orange or red (the film's rows say so: a board's data, not this file)
// One place for it: this file (the plan's side, pure) and components/remotion/BoardParts.jsx (`BoardMarks`, `ListScroll`, `RowsFold`: measured on the board each frame). Live
// Monitoring's, Mass Broadcasting's and Data & AI's films use it; a new film with a dashboard must too.
import {OUT, prog} from './cutCore.mjs';

export const STAIR = {rows: 3, scroll: 0.6}; // a step's missions; how long the list takes to go down to the next step
export const headOf = (layer, col) => `[data-rc-layer="${layer}"] th[data-iq-col="${col}"]`; // a column's title, on the page `layer` (the Overview's board: MonitoringStage.jsx `OverviewBoard`)

// The steps of a board, for a plan. `shown(c, at)`: the tellers' (lib/remotion/sectionCore.mjs: the sentence's action ends once what it shows is there). `last`: the id of the
// opened person's LAST mission: every column is outlined from its title down to it (none: only down to the step's own missions).
//   step(c, at, col, ids, {scroll})  the sentence `c` highlights the column `col`, whose own missions are `ids` (the board's own row ids, one under the other). The FIRST step
//                                    is where the list is; each next one first takes the list down (`STAIR.scroll` s, from `at`) until its first mission is at the level the
//                                    first step's was, then highlights (`scroll: false`: the same missions as the step before, another column: no move). What was highlighted
//                                    before goes as the list starts to move. -> when the column is outlined
//   union(c, at, targets, pad)       one outline round several things together (selectors): the people who are training, one under the other
//   scrollAt(t)                      where the list is at `t`, for `ListScroll`: {from, to, p}
//   marksAt(t)                       the outlines on at `t`, for `BoardMarks` (as `marksAt`'s: {..., op, pop})
export function stairsOf({shown, last = null}) {
  const marks = [], scrolls = [];
  let level = null; // the first step's first mission: the level every step's missions are brought to
  const step = (c, at, col, ids, {scroll = true} = {}) => {
    const moves = scroll && level != null, on = moves ? at + STAIR.scroll : at;
    if (level == null) level = ids[0];
    if (moves) { scrolls.push({at, row: ids[0]}); for (const m of marks) if (m.to > at - 0.05) m.to = at - 0.05; } // (nothing stays outlined while the list moves)
    shown(c, on);
    marks.push({from: on, to: c.until, kind: 'column', col, rows: ids, last: last ?? ids.at(-1), pad: 5}); // (ONE outline: the title and the column under it, down to the last mission)
    return on;
  };
  const union = (c, at, targets, pad = 6) => { shown(c, at); marks.push({from: at, to: c.until, kind: 'union', targets, pad}); return at; };
  const placeOf = s => (s ? {row: s.row, level} : 'top');
  const scrollAt = t => {
    let i = -1;
    while (i + 1 < scrolls.length && t >= scrolls[i + 1].at) i++;
    return i < 0 ? {from: 'top', to: 'top', p: 0} : {from: placeOf(scrolls[i - 1]), to: placeOf(scrolls[i]), p: prog(t, scrolls[i].at, STAIR.scroll)};
  };
  const marksAt = t => marks.filter(m => t >= m.from && t < m.to + 0.3).map(m => ({...m, op: prog(t, m.from, 0.38, OUT) * (1 - prog(t, m.to, 0.3, OUT)), pop: 1.04 - 0.04 * prog(t, m.from, 0.38, OUT)}));
  return {step, union, scrollAt, marksAt, marks, scrolls};
}
