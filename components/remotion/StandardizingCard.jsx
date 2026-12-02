'use client';
// STANDARDIZING ENTERPRISE'S TWO WEB PAGES IN THE MOBILE FILM, AND WHAT BOTH FILMS SHARE OF THEM (the user, 2026-11-23, of the vertical films: "all dashboard have a smaller
// version where we use vertical space more ... clean and clear", "changing a name in horizontal version should change the vertical only the space usage is different", "first
// show a desktop with the dashboard view then morph it into something smaller that has what we need", "don't scroll down in mobile in dashboard since we have the vertical
// space"; written, NOT looked at or played). They follow the approved card, components/remotion/CompactBoard.jsx (its shell and its monitor are that file's stylesheet,
// `.mcb-*`, not changed); what is their own is `.rc-se-*` (components/remotion/StandardizingCut.css).
//   libraryRows   the library's rows AS THE FILM NAMES THEM (the section's own `LIBRARY_ROWS`, the five missions of the film under their short names): the horizontal page
//                 and the card are both given them, so a name changed there is changed here
//   Builder       the web app's mission builder with the mission's title as the film has it at that second (the product's own, components/web/WebMissionBuilder.jsx: it is
//                 made again when the title changes, as the section's stage does); its Title field says its name for the cursor: field-title. Both films
//   LibraryCard   Missions › Main Library as a card: ONLY the columns the film is about beside the names (Type, which it outlines; Category), big rows, THE PAGE'S OWN FONT AND
//                 WEIGHTS (Poppins medium, 22 px for its 13), its own type icons and tags, its own color for the row that is picked; no number before a name; every name on
//                 ONE line; never scrolled: the 13 rows the stage's height has room for.
//                 THE MISSION'S SIDE PANEL IS PART OF THE CARD: on the page it slides in from the right; here it comes UP from the card's bottom as a sheet (what is at the
//                 right there is under here). It is the page's own panel (`panel`: the very `MissionSidePanel` the horizontal page is given), `SHEET.k` times bigger, so
//                 its tabs, its Actions button and its People / Team Boards counts are the same elements, under the same names.
//                 THE DESKTOP FIRST (`children`: the page itself, 1600 x 744): whole on a monitor for `INTRO.hold` s, then it grows and goes as the card comes
//                 (`INTRO.morph` s), BY THE FILM'S CLOCK (`age`: the real seconds since the page came: components/remotion/StandardizingCut.jsx gives `cut.since(t, B.web)`),
//                 never by when this was mounted: the same picture however it is reached.
//   BuilderCard   the mission builder as a card, in the library card's place (a change in place, no desktop again: it is the same web app, a click further): the product's
//                 own builder in a box 500 px wide, seen `EDIT.k` times bigger, its Mission Attributes (the Title the film types) filling the card; its phone preview and
//                 the buttons the film does not use are not shown (StandardizingCut.css)
// WHAT THE FILM PRESSES AND OUTLINES IS IN THE CARDS under the page's own names, and a card is BEFORE the desktop in the page (a selector finds the first match):
// th[data-iq-col="type"] in an .ow-table-scroll with its .iq-ow-rows (the column's outline: BoardParts `BoardMarks`), lib-<id> (a mission's name), panel-tab-assigned,
// assigned-people, assigned-teams, panel-actions (the sheet), field-title (the builder).
import {useLayoutEffect, useMemo, useRef} from 'react';
import {Img} from 'remotion';
import WebMissionBuilder from '../web/WebMissionBuilder';
import {Ico, LIBRARY_ROWS, LIB_COLS, OPENING, TypeIcon, builderMissionOf} from '../sections/StandardizingStage';
import {MOBILE} from '@/lib/remotion/mobileCore.mjs';
import './CompactBoard.css';     // .mcb-*: the approved card's look (not changed)
import './StandardizingCut.css'; // .rc-se-*: what these cards add

const F = MOBILE.frame;
const CARD = {x: F.x, y: F.y, w: F.w, row: 72, rows: 13, col: 190}; // a card in the film's px (the mobile stage's left, top and width); a row's height; how many rows are seen; a column's width beside the names
const SHOWN = ['title', 'type', 'category'];                        // of the page's columns (`LIB_COLS`): the names, then what the film is about
const NAME_W = CARD.w - (SHOWN.length - 1) * CARD.col;              // the names have what is left: 480 px
const labelOf = key => LIB_COLS.find(([k]) => k === key)?.[1] ?? key;
// THE DESKTOP, THEN THE CARD: the page comes in on the monitor (the film's own 0.4 s), is whole until `hold` s after it came, then changes into the card in `morph` s: the
// card is there 1.1 s after the page came (the approved card's are 1.0 and 0.6: this film outlines the five missions about a second after the page comes, the moment its
// words are written, and the card is then nearly in)
const INTRO = {hold: 0.6, morph: 0.5};
const DESK = {y: 170, bezel: 14};                  // (CompactBoard's monitor: its top, its frame)
export const SHEET = {k: CARD.w / 500, h: 575};    // the side panel as a sheet: the page's panel is 500 px wide, here as wide as the card; the sheet's height (the panel's header, its buttons, its tabs and what the Assigned tab shows)
const EDIT = {k: CARD.w / 500, top: 84, h: 1014};  // the builder in its card: a box 500 px wide seen as wide as the card, under the card's header (84), down to the stage's bottom
const PAGE = 'Missions · Main Library', EDITING = 'Missions · Edit Mission';

// the library's rows as the film names them: `names` {a row's id: its name in the film} (lib/remotion/standardizingCut.mjs `LIBRARY_NAMES`)
export const libraryRows = names => LIBRARY_ROWS.map(row => (names[row.id] ? {...row, title: names[row.id]} : row));

// ---- the mission builder, the mission's title as it is typed (both films) ----
export function Builder({title}) {
  const root = useRef(null);
  useLayoutEffect(() => { root.current?.querySelector('.wa-builder-form input')?.setAttribute('data-iq-target', 'field-title'); }); // (its first field is the Title: what the cursor clicks)
  const mission = useMemo(() => builderMissionOf({...OPENING, title}), [title]);
  return <div ref={root} className="sec-se-builder rc-se-builder"><WebMissionBuilder key={title} mission={mission} type={mission.type}/></div>;
}

// ---- the library as a card. `age`: the real seconds since the page came into the film; `op`: how much of it is seen (the phones take its place, then the builder);
// `rows`: the library's rows; `pulled`: the id of the row whose panel is open; `sheet`: how far that panel is in (0 to 1, by the clock); `panel`: the panel itself;
// `children`: the page itself, for the desktop ----
export function LibraryCard({age = Infinity, op = 1, rows, pulled = null, sheet = 0, panel = null, children}) {
  const x = Math.min(1, Math.max(0, (age - INTRO.hold) / INTRO.morph)), q = x * x * (3 - 2 * x); // (0: the desktop; 1: the card; by the film's clock)
  const screenW = CARD.w - 2 * DESK.bezel, k = screenW / 1600;                                    // the page, 1600 px wide, on the monitor's screen
  const group = <colgroup><col style={{width: NAME_W}}/>{SHOWN.slice(1).map(key => <col key={key} style={{width: CARD.col}}/>)}</colgroup>;
  const v = Math.min(1, Math.max(0, sheet));
  return <div className="mcb rc-se-lib" style={op < 1 ? {opacity: op.toFixed(3)} : undefined}>
    {q > 0 && <div className="mcb-card" data-cut-part="Board" data-cut-compact="" style={{display: 'block', left: CARD.x, top: CARD.y, width: CARD.w, opacity: q < 1 ? q.toFixed(3) : undefined, transform: q < 1 ? `scale(${(0.9 + 0.1 * q).toFixed(4)})` : undefined}}>
      <header className="mcb-top"><Img src="/mission-logo.png" alt=""/><b>{PAGE}</b></header>
      {/* (`ow-table-scroll`, `iq-ow-rows`: the page's own names for its table and its rows' window: the column's outline is measured between them) */}
      <div className="ow-table-scroll mcb-scroll">
        <table className="mcb-table mcb-head">{group}
          <thead><tr>{SHOWN.map(key => <th key={key} className={key === 'title' ? 'is-name' : undefined} data-iq-col={key}><div><span>{labelOf(key)}</span><i aria-hidden="true">⋮</i></div></th>)}</tr></thead>
        </table>
        <div className="iq-ow-rows mcb-rows" style={{maxHeight: CARD.rows * (CARD.row + 1)}}><table className="mcb-table">{group}
          <tbody>{rows.slice(0, CARD.rows).map(row => <tr key={row.id} className={`mcb-row rc-se-lib-row${pulled === row.id ? ' is-pulled' : ''}`} data-iq-target={`row-${row.id}`}>
            <td className="is-name"><div className="mcb-cell" style={{height: CARD.row}}><span className="mcb-name is-item">
              {row.folder ? <Ico d="folder" className="sec-se-folder-ic"/> : <TypeIcon type={row.type}/>}
              <span className="mcb-title" data-iq-target={`lib-${row.id}`}>{row.title}</span>{row.folder ? <span className="mcb-count">{row.count}</span> : null}
            </span></div></td>
            <td><div className="mcb-cell is-center" style={{height: CARD.row}}><span>{row.folder ? 'Folder' : row.type}</span></div></td>
            <td><div className="mcb-cell is-center" style={{height: CARD.row}}><span className="rc-se-lib-tag">{row.category}</span></div></td>
          </tr>)}</tbody>
        </table></div>
      </div>
      {/* the mission's side panel, as a sheet from the card's bottom: the page's own panel, bigger (it is always there, unseen under the card's edge until it comes) */}
      <div className="rc-se-sheet" data-cut-part="Side window" style={{height: SHEET.h, transform: `translateY(${((1 - v) * 104).toFixed(2)}%)`, opacity: Math.min(1, v / 0.25).toFixed(3)}}>
        <div className="rc-se-sheet-in" style={{width: CARD.w / SHEET.k, height: SHEET.h / SHEET.k, transform: `scale(${SHEET.k})`}}><div className="ow-workspace iq-ow sec-pl sec-se-web">{panel}</div></div>
      </div>
    </div>}
    {/* the desktop: the page itself, whole, on a monitor (after the card in the page: what the film looks for is found in the card once it is there) */}
    {q < 1 && <div className="mcb-desk" data-cut-part="Desktop" style={{left: CARD.x, top: DESK.y, width: CARD.w, opacity: (1 - q).toFixed(3), transform: `scale(${(1 + 0.45 * q).toFixed(4)})`}}>
      <div className="mcb-screen" style={{width: screenW, height: Math.round(744 * k), borderWidth: DESK.bezel}}><div className="mcb-page" style={{transform: `scale(${k.toFixed(5)})`}}>{children}</div></div>
      <i className="mcb-stand" aria-hidden="true"/>
    </div>}
  </div>;
}

// ---- the mission builder as a card, in the library card's place. `op`: how far it is in over the library; `title`: the mission's title as it is typed ----
export function BuilderCard({op = 1, title}) {
  return <div className="mcb rc-se-edit" style={op < 1 ? {opacity: op.toFixed(3)} : undefined}>
    <div className="mcb-card" data-cut-part="Mission builder" data-cut-compact="" style={{display: 'block', left: CARD.x, top: CARD.y, width: CARD.w, height: EDIT.top + EDIT.h}}>
      <header className="mcb-top"><Img src="/mission-logo.png" alt=""/><b>{EDITING}</b></header>
      <div className="rc-se-edit-in" style={{top: EDIT.top, width: CARD.w / EDIT.k, height: EDIT.h / EDIT.k, transform: `scale(${EDIT.k})`}}><div className="ow-workspace iq-ow sec-pl sec-se-web"><Builder title={title}/></div></div>
    </div>
  </div>;
}
