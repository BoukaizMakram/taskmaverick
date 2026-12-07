'use client';
// What the films do ON A DASHBOARD as it is drawn (the Overview's board: components/sections/MonitoringStage.jsx `OverviewBoard`), by the clock, measured on the page each frame.
// The way a dashboard's states are highlighted is ONE for every film (the user, 2026-11-23: lib/remotion/boardCore.mjs says it: vertical blocks of three missions, left to right,
// the list going down three rows between two columns, one person opened); these are its pieces. Live Monitoring's, Mass Broadcasting's and Data & AI's films use them (each had
// its own copies of the first two). Put them in the page's own layer, AFTER the page, in this order: `RowsFold`, `ListScroll` (the list is then where it is going to be when the
// outlines are measured: CutFrame draws `over` after its children); `BoardMarks` is the cut's `over`.
import {useLayoutEffect, useRef} from 'react';
import {CUT_W, OUT, clamp, mix} from '@/lib/remotion/cutCore.mjs';
import {useCompactBoard} from './CompactBoard';

const ROW_H = 41;                 // a row of the Overview's board (MonitoringStage.jsx)
const INSET = {x: 10, y: 3};      // a block of cells is outlined this far inside its column and its rows: two columns side by side never touch

// ---- the rows of a group that opens unfold by the clock. The board folds a row by a flag (each cell's content is in a box, `.sec-lm-cell`, whose height is 0 or a row's): the
// film gives the rows unfolded and sets that height itself, `open` of the way (0 to 1), and how much each row is seen as they come in one after the other (`rows`, a straight 0
// to 1). At 1 it is what the board draws by itself ----
export function RowsFold({open, rows}) {
  const me = useRef(null);
  useLayoutEffect(() => {
    const root = me.current?.parentElement;
    if (!root) return;
    const list = [...root.querySelectorAll('tr.sec-lm-fold')], gap = Math.min(0.08, 0.5 / Math.max(1, list.length - 1)), there = open > 0.001;
    list.forEach((tr, i) => {
      const q = there ? OUT(clamp((rows - 0.04 - i * gap) / 0.42)) : 0;
      for (const td of tr.children) {
        td.style.borderBottomWidth = there ? '1px' : '0px';
        const cell = td.querySelector(':scope > .sec-lm-cell');
        if (!cell) continue;
        cell.style.height = `${((Number(tr.dataset.rowH) || ROW_H) * clamp(open)).toFixed(2)}px`; // (`data-row-h`: a row of the mobile film's smaller board is taller, components/remotion/CompactBoard.jsx)
        cell.style.opacity = q.toFixed(3);
      }
    });
  });
  return <i ref={me} hidden/>;
}

// ---- the board's list, scrolled by the clock: `scroll` {from, to, p}, each a place: 'top'; a row's id (that row at the list's top); or {row, level}: the row `row` at the
// level the row `level` has with the list at its top (the next block of three where the one before was: boardCore `stairsOf`). Measured on the rows as they are now. Where the
// list ends before that, the rest is a move of the table itself (the product would stop: the film goes on, so that a block is always at its level) ----
export function ListScroll({scroll}) {
  const me = useRef(null), compact = useCompactBoard();
  useLayoutEffect(() => {
    const root = me.current?.parentElement, win = root?.querySelector('.iq-ow-rows'), body = win?.querySelector('table');
    if (!win || !body) return;
    body.style.transform = '';
    // (THE MOBILE FILM'S BOARD IS NOT SCROLLED: the user, 2026-11-23, "don't scroll down in mobile in dashboard since we have the vertical space": its card shows the opened person's
    // missions all at once, so each column is outlined where it is, components/remotion/CompactBoard.jsx)
    if (compact) { win.scrollTop = 0; return; }
    const k = body.getBoundingClientRect().width / (body.offsetWidth || 1) || 1;
    const top = id => { const el = body.querySelector(`tr[data-sec-row="${id}"]`); return el ? (el.getBoundingClientRect().top - body.getBoundingClientRect().top) / k : 0; };
    const place = key => (key == null || key === 'top' ? 0 : typeof key === 'object' ? top(key.row) - top(key.level) : top(key));
    const y = Math.max(0, mix(place(scroll.from), place(scroll.to), scroll.p)), max = Math.max(0, body.offsetHeight - win.clientHeight), inside = Math.min(max, y);
    win.scrollTop = inside;
    if (y - inside > 0.01) body.style.transform = `translateY(${(inside - y).toFixed(2)}px)`;
  });
  return <i ref={me} hidden/>;
}

// ---- the outlines of the board's table, measured each frame (so they follow the list and the camera); they pop in as every outline does. A cut's `boardMarksAt(t)` gives them:
//   {kind: 'column', col, last}  THE WHOLE COLUMN `col`, ONE outline: from its title down to the bottom of the row `last` (the opened person's last mission), as far as the
//                                list shows it (the user, 2026-11-23: "highlight the whole thing not just three missions same for others"): what boardCore `stairsOf` gives
//   {kind: 'cells', col, rows}   a block of cells only: the column `col` in the rows `rows` (their ids, one under the other); {kind: 'head', col}: that column's title
//                                `upto`: the block runs from `col` on to the column `upto`: a mission's WHOLE ROW, as far as that column (Monitoring Live's durations: the
//                                user, 2026-12-06, "highlight the whole row of mission we are highlighting not just duration"); additive: no other film says it
//   {kind: 'union', targets}     one outline round several things together (selectors in the stage)
//   {kind: 'col', col}           a whole column, from its title to the bottom of the list
// `layer`: the page's name (`data-rc-layer`) ----
export function BoardMarks({cut, t, stage, layer = 'page'}) {
  const list = cut.boardMarksAt(t), box = useRef(null);
  useLayoutEffect(() => {
    const el = box.current, root = stage.current;
    if (!el || !root) return;
    const S = root.getBoundingClientRect(), k = S.width / CUT_W || 1, page = root.querySelector(`[data-rc-layer="${layer}"]`);
    [...el.children].forEach((node, i) => {
      const m = list[i];
      let r = null;
      if (page && m && m.kind === 'union') {
        const q = m.targets.map(sel => root.querySelector(sel)).filter(Boolean).map(n => n.getBoundingClientRect()).filter(b => b.width > 1 && b.height > 1);
        if (q.length) r = {left: Math.min(...q.map(b => b.left)), top: Math.min(...q.map(b => b.top)), right: Math.max(...q.map(b => b.right)), bottom: Math.max(...q.map(b => b.bottom))};
      } else if (page && m) {
        const th = page.querySelector(`th[data-iq-col="${m.col}"]`), area = th?.closest('.ow-table-scroll')?.querySelector('.iq-ow-rows');
        if (th && area) {
          const A = area.getBoundingClientRect(), head = th.getBoundingClientRect();
          if (m.kind === 'column') {
            // THE WHOLE COLUMN, ONE OUTLINE: from its title down to the bottom of the opened person's last mission (`last`: that row), never under the list's window
            const q = area.querySelector(`tr[data-sec-row="${m.last}"]`)?.getBoundingClientRect();
            if (q && q.height > 1) r = {left: head.left, top: head.top, right: head.right, bottom: Math.max(head.bottom, Math.min(A.bottom - (m.pad + 3) * k, q.bottom))};
          } else if (m.kind === 'head') r = {left: head.left, top: head.top, right: head.right, bottom: head.bottom};
          else if (m.kind === 'cells') {
            const seen = m.rows.map(id => area.querySelector(`tr[data-sec-row="${id}"]`)).filter(Boolean).map(tr => tr.getBoundingClientRect()).filter(q => q.height > 1 && q.bottom > A.top + 1 && q.top < A.bottom - 1);
            const end = (m.upto && page.querySelector(`th[data-iq-col="${m.upto}"]`)?.getBoundingClientRect()) || head; // (`upto`: the block runs on to that column's right edge: A WHOLE ROW, or a part of one)
            if (seen.length) r = {left: head.left + INSET.x * k, right: end.right - INSET.x * k, top: Math.max(A.top, Math.min(...seen.map(q => q.top))) + INSET.y * k, bottom: Math.min(A.bottom, Math.max(...seen.map(q => q.bottom))) - INSET.y * k};
          } else r = {left: head.left, top: head.top, right: head.right, bottom: A.bottom - (m.pad + 8) * k}; // (a whole column: its bottom edge stays over the band of the words)
        }
      }
      if (!r || r.right - r.left < 2 || r.bottom - r.top < 2) { node.style.visibility = 'hidden'; return; }
      const x = (r.left - S.left) / k, y = (r.top - S.top) / k, w = (r.right - r.left) / k, h = (r.bottom - r.top) / k;
      node.style.visibility = '';
      node.style.width = `${(w + 2 * m.pad).toFixed(2)}px`; node.style.height = `${(h + 2 * m.pad).toFixed(2)}px`;
      node.style.transform = `translate(${(x - m.pad).toFixed(2)}px, ${(y - m.pad).toFixed(2)}px) scale(${m.pop.toFixed(4)})`;
    });
  });
  return <div ref={box} className="rc-marks">{list.map(m => <i key={`${m.kind}:${(m.rows ?? m.targets ?? []).join('+')}:${m.col ?? ''}`} className="iq2-mark rc-mark" data-cut-part="Yellow outline" style={{opacity: m.op}}/>)}</div>;
}
