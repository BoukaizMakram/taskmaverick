'use client';
// REPLENISHING INVENTORY, THE MOBILE FILM: THE WEB REPORT'S GALLERY AS A CARD MADE FOR THE VERTICAL PICTURE (the user, 2026-11-23: "all dashboard have a smaller version where we
// use vertical space more ... clean and clear", "don't scroll down in mobile in dashboard since we have the vertical space", "first show a desktop with the dashboard view then
// morph it into something smaller that has what we need"; written, NOT run, looked at or played). It follows the approved card of the Overview board
// (components/remotion/CompactBoard.jsx, whose look it takes: `.mcb-*`, CompactBoard.css, not edited) for another page: the Usage Report grouped by checkpoint
// (components/UsageReport.jsx), which the horizontal film shows edge to edge.
//   - THE DESKTOP FIRST (`.mcb-desk`): the report itself, whole, on a monitor (`children`: the horizontal film's own page), then it grows and goes as the card comes (`q` 0 to 1:
//     by the film's clock, given by the film: components/remotion/InventoryCut.jsx)
//   - THE CARD (`.mcb-card`, 860 px wide at the mobile stage's left, as tall as the stage): the logo and the page's name; at their right the one tool the film presses, Gallery
//     View (`data-iq-target="gallery-view"`, as on the page: the cursor finds it here, the card being BEFORE the desktop in the page and only there once it is seen); then only
//     three columns (Name, Proof, Date & Time, the page's own names) in big rows (72 px), the page's own font and weight (Poppins medium; 22 px for its 13), the real product's
//     parts (a blue square with a white arrow at a group, a gray L into each row under it, a group's row pale blue, the gallery's row light blue under its response)
//   - THE SAME DATA as the page: `nodes` is the tree the page draws (lib/replenishProofs.mjs `replenishTree`), flattened; no number before a name; a checkpoint's name is too long
//     for one line of the card, so the card says a short one (`SHORT`: only here; a name it does not know is shown as it is, on one line)
//   - NEVER SCROLLED: as many rows as fit (`CARD.units` rows of 73 px). Gallery View ticked, each response's photo opens under it (`open` 0 to 1, by the clock): a photo's row is
//     three rows tall, so the card then holds the first checkpoint and its first three responses with their photos, exactly; the rows after them go out under the card's edge
// Classes of its own: .rc-ri-* (components/remotion/InventoryCut.css).
import {Img} from 'remotion';
import {proofSrc} from '@/lib/businessProofs.mjs';
import {MOBILE} from '@/lib/remotion/mobileCore.mjs';
import './CompactBoard.css';
import './InventoryCut.css';

const F = MOBILE.frame;
const CARD = {x: F.x, y: F.y, w: F.w, row: 72, units: 13, photo: 3}; // the card in the film's px; a row's height; how many rows it holds; how many rows a photo's row is tall
const COLS = [['name', 'Name', F.w - 130 - 290], ['proof', 'Proof', 130], ['date', 'Date & Time', 290]]; // (the page's own columns' names; the date and the time are on one line: 290 px)
const TREE = {pad: 18, box: 26, reach: 16, step: 29}; // the names' cell (CompactBoard's): its left padding, a group's blue square, how far an L goes to the right, a level's indent
const stemAt = depth => TREE.pad + TREE.box / 2 + depth * TREE.step; // the middle of the square of a group at `depth`: where its line goes down
const DESK = {y: 170, bezel: 14}; // the monitor: its top, its frame (CompactBoard's)
const SHOT = CARD.photo * (CARD.row + 1) - 1; // a photo's row, open (its own bottom line is the 1 left)
const SHORT = {'Take a photo of the shelf.': 'Photo of the shelf', 'Take a photo of the restocked cooler.': 'Photo of the cooler', 'Take a photo of the service station.': 'Photo of the station'};
const VIDEO_POSTER = '/demo-quality/damaged-hinge.png'; // (a response that is a video: the page's own poster)

// the tree as rows, in the page's order: a group, then what is under it
const flat = (nodes, depth = 0, out = []) => { for (const n of nodes) { out.push({n, depth}); if (!n.leaf) flat(n.children, depth + 1, out); } return out; };
const Chevron = () => <span className="mcb-chevron"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></span>;
const Picture = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 5h18v14H3zM8 11a2 2 0 1 0 0-4 2 2 0 0 0 0 4M21 16l-6-6-9 9"/></svg>;

// `q`: 0 the desktop, 1 the card; `gallery`: Gallery View ticked; `open`: how far the photos' rows are open (0 to 1); `nodes`: the report's tree; `title`: the page's name;
// `children`: the page itself, for the desktop
export default function InventoryWebCard({q = 1, gallery = false, open = 0, nodes, title, children}) {
  const rows = flat(nodes).slice(0, CARD.units), group = <colgroup>{COLS.map(([key, , w]) => <col key={key} style={{width: w}}/>)}</colgroup>;
  const screenW = CARD.w - 2 * DESK.bezel, k = screenW / 1600; // the page, 1600 px wide, on the monitor's screen
  return <div className="mcb rc-ri-mcb">
    {/* the card: only there once it starts to be seen, so what the film presses is found on the desktop until then (and on the card from then on: it is first in the page) */}
    {q > 0 && <div className="mcb-card" data-cut-part="Board" data-cut-compact="" style={{display: 'block', left: CARD.x, top: CARD.y, width: CARD.w, opacity: q.toFixed(3), transform: `scale(${(0.9 + 0.1 * q).toFixed(4)})`}}>
      <header className="mcb-top"><Img src="/mission-logo.png" alt=""/><b>{title}</b>
        <span className="rc-ri-gv" data-iq-target="gallery-view"><i className={`rc-ri-gv-box${gallery ? ' is-on' : ''}`}>{gallery && <svg viewBox="0 0 16 16" aria-hidden="true"><path d="m3.5 8.5 3 3 6-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>}</i>Gallery View</span>
      </header>
      <div className="mcb-scroll">
        <table className="mcb-table mcb-head">{group}
          <thead><tr>{COLS.map(([key, label]) => <th key={key} className={key === 'name' ? 'is-name' : undefined} data-iq-col={key}><div><span>{label}</span><i aria-hidden="true">⋮</i></div></th>)}</tr></thead>
        </table>
        <div className="mcb-rows" style={{height: CARD.units * (CARD.row + 1)}}><table className="mcb-table">{group}
          <tbody>{rows.flatMap(({n, depth}, i) => {
            const from = depth > 0 ? stemAt(depth - 1) : null; // (the line of the group it is under)
            if (!n.leaf) return [<tr key={i} className="mcb-row is-course">
              <td className="is-name"><div className="mcb-cell" style={{height: CARD.row}}>
                {from != null && <i className="mcb-l" aria-hidden="true" style={{left: from, width: TREE.reach}}/>}
                <i className="mcb-stem" aria-hidden="true" style={{left: stemAt(depth)}}/>
                <span className="mcb-name is-group" style={{paddingLeft: depth * TREE.step}}><Chevron/><span className="mcb-label rc-ri-one">{SHORT[n.label] ?? n.label}</span><span className="mcb-count">{n.children.length}</span></span>
              </div></td>
              <td><div className="mcb-cell is-center" style={{height: CARD.row}}/></td>
              <td><div className="mcb-cell" style={{height: CARD.row}}/></td>
            </tr>];
            const video = n.media?.kind === 'video', left = from != null ? from + TREE.reach + 8 : TREE.pad;
            return [<tr key={i} className="mcb-row is-item">
              <td className="is-name"><div className="mcb-cell" style={{height: CARD.row}}>
                {from != null && <i className="mcb-l" aria-hidden="true" style={{left: from, width: TREE.reach}}/>}
                <span className="mcb-name is-item" style={{paddingLeft: left - TREE.pad}}><span className="mcb-title rc-ri-one">{n.person}</span></span>
              </div></td>
              <td><div className="mcb-cell is-center" style={{height: CARD.row}}><span className="rc-ri-proof"><Picture/>1</span></div></td>
              <td><div className="mcb-cell" style={{height: CARD.row}}><span className="rc-ri-date">{n.date}</span></div></td>
            </tr>,
            // the response's proof, opened by Gallery View under it (the page's own row: "Images" over the picture, on the gallery's light blue)
            <tr key={`${i}-shot`} className="rc-ri-shot-row"><td colSpan={COLS.length} style={{borderBottomWidth: open > 0 ? 1 : 0}}>
              <div className="rc-ri-shot" style={{height: Math.round(SHOT * open * 100) / 100}}><div className="rc-ri-shot-in" style={{height: SHOT, paddingLeft: left}}>
                <small>{video ? 'Video' : 'Images'}</small><Img src={video ? VIDEO_POSTER : proofSrc(n.media?.name)} alt=""/>
              </div></div>
            </td></tr>];
          })}</tbody>
        </table></div>
      </div>
    </div>}
    {/* the desktop: the report itself, whole, on a monitor (after the card in the page; gone once the card is all there) */}
    {q < 1 && <div className="mcb-desk" data-cut-part="Desktop" style={{left: CARD.x, top: DESK.y, width: CARD.w, opacity: (1 - q).toFixed(3), transform: `scale(${(1 + 0.45 * q).toFixed(4)})`}}>
      <div className="mcb-screen" style={{width: screenW, height: Math.round(744 * k), borderWidth: DESK.bezel}}><div className="mcb-page" style={{transform: `scale(${k.toFixed(5)})`}}>{children}</div></div>
      <i className="mcb-stand" aria-hidden="true"/>
    </div>}
  </div>;
}
