'use client';
// RISK & LIABILITY'S REPORT IN THE MOBILE FILM: THE DESKTOP FIRST, THEN A SMALLER REPORT MADE FOR THE VERTICAL PICTURE (the user, 2026-11-23: "all dashboard have a smaller
// version where we use vertical space more ... clean and clear", "don't scroll down in mobile in dashboard since we have the vertical space", "first show a desktop with the
// dashboard view then morph it into something smaller that has what we need"; written, NOT looked at). It follows the approved card (components/remotion/CompactBoard.jsx) and
// Reporting & AI's (components/remotion/ReportingCard.jsx) in everything the user said of them: the real dashboard's own tree (a blue #1271b7 square with a white arrow at a
// group, gray L lines into what is under it, pale blue group rows), NO number in front of a name, the page's own font and weight (Poppins medium), every name on ONE line,
// nothing crammed, no cut header.
//   - THE CARD: 860 px wide at the mobile stage's left and top (lib/remotion/mobileCore.mjs `MOBILE.frame`), rows of 72 px, 13 of them (the card is then exactly the stage's
//     1100 px), NEVER SCROLLED: the person's surveys, the answers of the one that is opened and the trainings are all in sight at once, with the person before and the one after.
//     Beside the names ONLY two of the page's ten columns: Closed and Type (a survey, or a training: Media).
//   - THE SAME DATA as the page (components/sections/RiskStage.jsx `RISK_PARTS`: its people, what each one took, the survey's questions; the columns' names are the Data
//     Board's own, components/DataReport.jsx `HEAD`): a name changed there is changed here. A survey's name is shown without its first word here ("Survey · 09/23": the page's
//     "Discrimination Survey · 09/23" has no room on one line beside the tree), a name only this card shortens.
//   - WHAT THE FILM OUTLINES AND PRESSES IS IN THE CARD, under the page's own names (lib/remotion/riskCut.mjs): the cursor's `person-<id>` (a person's name cell: its square is
//     at its left, where the cursor presses) and `survey-0` (a survey's name cell); the outlined `surveys-names`, `answers-given`, `trainings-names` (VERTICAL blocks: the
//     names of the surveys, the Response column of the answers, the names of the trainings). The card is BEFORE the desktop in the page, so it is the one a selector finds; it
//     is only in the page once it starts to come, so anything looked for before that is found on the desktop, which is then what is seen.
//   - THE DESKTOP FIRST (`children`: the page itself, 1600 x 744): whole on a monitor for `INTRO.hold` s, then it grows and goes as the card comes (`INTRO.morph` s), BY THE
//     FILM'S CLOCK (`age`: the real seconds since the page came, components/remotion/RiskCut.jsx: `cut.since(t, B.web)`), never by when this was mounted: the same picture
//     however it is reached. The film's first click on the page comes more than 1.6 s after it: the card is there by then.
// Nothing here animates by itself: every style is a function of what it is given. Classes of its own: .rc-rk-rec-* (components/remotion/RiskCut.css); the card's shell and the
// monitor are the Overview card's (.mcb, .mcb-card, .mcb-top, .mcb-desk, .mcb-screen, .mcb-page, .mcb-stand: CompactBoard.css, not edited).
import {Img} from 'remotion';
import {RISK_PARTS} from '../sections/RiskStage';
import {HEAD} from '../DataReport';
import {MOBILE} from '@/lib/remotion/mobileCore.mjs';
import {clamp} from '@/lib/remotion/cutCore.mjs';
import './CompactBoard.css';
import './RiskCut.css';

const {ROSTER, TAKEN, QUESTIONS} = RISK_PARTS;
// the card in the film's px: its left, top and width (the mobile stage's); the names' column, the Closed column (Type has what is left: 210); a row's height (its line is
// 1 px more); how many rows are seen
export const REC_CARD = {x: MOBILE.frame.x, y: MOBILE.frame.y, w: MOBILE.frame.w, names: 500, num: 150, row: 72, rows: 13};
// the tree, in the names' column (px from the card's left): the middle of a person's blue square (`at`), where a person's name starts (`text`); a mission under a person: how
// far its L goes to the right (`reach`), where its name starts (`item`); the survey that opens: its square's middle, where its name is (`open`). (Poppins medium 22 px is
// about 13 px a letter: "Respect In The Workplace", the longest name, ends at about 370 of 500)
const TREE = {box: 26, at: 24, text: 45, reach: 22, item: 58, open: {at: 62, text: 84}};
const INTRO = {hold: 0.8, morph: 0.5}; // (the card is there 1.3 s after the page comes. The Overview card's are 1.0 and 0.6)
const DESK = {y: 170, bezel: 14};      // the monitor: its top, its frame (the Overview card's)
const COLS = [['Closed', 3], ['Type', 6]]; // (the page's own names for them: `HEAD`)
const short = label => label.replace(/^Discrimination /, ''); // (a survey's name on this card: one line beside the tree)

const Chevron = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>;
// the tree's lines in a row's name cell: the lines that go on down past this row (`pipes`), an L from the line of the group it is under into the row (`elbow`: from, to), the
// line going down from an open group's square (`stem`)
const Tree = ({pipes = [], elbow = null, stem = null}) => <>
  {pipes.map(x => <i key={x} className="rc-rk-rec-pipe" aria-hidden="true" style={{left: x}}/>)}
  {elbow && <i className="rc-rk-rec-l" aria-hidden="true" style={{left: elbow[0], width: elbow[1] - elbow[0]}}/>}
  {stem != null && <i className="rc-rk-rec-stem" aria-hidden="true" style={{left: stem}}/>}
</>;
const Fold = ({open, children}) => <div className="rc-rk-rec-fold" style={{gridTemplateRows: `${open}fr`, opacity: open, visibility: open > 0 ? 'visible' : 'hidden'}}><div>{children}</div></div>; // (what is shut is folded to nothing: how far it is open, 0 to 1)
// a person's row: the blue square (shut: white with a blue edge), the name, how many they took, how many were closed. Its name cell is what the cursor presses, at its left
// end, where the square is (`person-<id>`: the page's own name for that cell)
function personRow([id, name, , closed], open) {
  const C = REC_CARD;
  return <div className="rc-rk-rec-row is-grp">
    <span className="rc-rk-rec-name" data-iq-target={`person-${id}`} style={{width: C.names, paddingLeft: TREE.text}}>
      <Tree stem={open ? TREE.at : null}/><span className={`rc-rk-rec-toggle${open ? '' : ' is-shut'}`} aria-hidden="true" style={{left: TREE.at - TREE.box / 2}}><Chevron/></span>
      <b>{name}</b><small>{TAKEN.length}</small>
    </span>
    <span className="rc-rk-rec-num" style={{width: C.num}}>{closed}</span>
    <span className="rc-rk-rec-type"/>
  </div>;
}
// a mission under the person (a survey, a training): an L from the person's line into the row, the line going on down unless it is the `last`; `toggled`: the survey that
// opens has its own square (`on`: how far it is open); `target`: the page's own name for its name cell
function itemRow({label, type, target, last = false, toggled = false, on = 0}) {
  const C = REC_CARD, O = TREE.open;
  return <div key={label} className={`rc-rk-rec-row is-item${on > 0 ? ' is-on' : ''}`}>
    <span className="rc-rk-rec-name" data-iq-target={target} style={{width: C.names, paddingLeft: toggled ? O.text : TREE.item}}>
      <Tree pipes={last ? [] : [TREE.at]} elbow={[TREE.at, TREE.at + TREE.reach]} stem={toggled && on > 0 ? O.at : null}/>
      {toggled && <span className={`rc-rk-rec-toggle${on > 0 ? '' : ' is-shut'}`} aria-hidden="true" style={{left: O.at - TREE.box / 2}}><Chevron/></span>}
      <b>{short(label)}</b>
    </span>
    <span className="rc-rk-rec-num" style={{width: C.num}}>1</span>
    <span className="rc-rk-rec-type">{type}</span>
  </div>;
}

// `open`: [the person, the survey]: how far each level is open, 0 to 1 (the plan's `stateAt`); `person`: the id of the person whose row opens (none: the first); `answered`:
// what was answered in the survey that is opened, where it is not No ({q2: 'Yes'}); `age`: the real seconds since the page came into the film; `children`: the page itself,
// for the desktop
export function RiskRecordsCard({open = [], person = null, answered = null, age = Infinity, title = 'HR Survey Records', children}) {
  const C = REC_CARD, p1 = clamp(open[0] ?? 0), p2 = clamp(open[1] ?? 0), who = Math.max(0, ROSTER.findIndex(r => r[0] === person));
  const x = clamp((age - INTRO.hold) / INTRO.morph), q = x * x * (3 - 2 * x); // (0: the desktop; 1: the card; by the film's clock)
  const screenW = C.w - 2 * DESK.bezel, k = screenW / 1600;                   // the page, 1600 px wide, on the monitor's screen
  const surveys = TAKEN.slice(0, 4), trainings = TAKEN.slice(4), pick = {left: 50, width: C.names - 50 - 8}; // (`pick`: the names of a block's rows, from the L's corner to the column's edge)
  return <div className="mcb rc-rk-rec">
    {q > 0 && <div className="mcb-card" data-cut-part="Board" data-cut-compact="" style={{display: 'block', left: C.x, top: C.y, width: C.w, opacity: q < 1 ? q.toFixed(3) : undefined, transform: q < 1 ? `scale(${(0.9 + 0.1 * q).toFixed(4)})` : undefined}}>
      <header className="mcb-top"><Img src="/mission-logo.png" alt=""/><b>{title}</b></header>
      <div className="rc-rk-rec-head">
        <span style={{width: C.names}}><b>{HEAD[0]}</b><i aria-hidden="true">⋮</i></span>
        {COLS.map(([label, n], i) => <span key={label} style={i < COLS.length - 1 ? {width: C.num} : {flex: 1}}><b>{HEAD[n] ?? label}</b><i aria-hidden="true">⋮</i></span>)}
      </div>
      {/* the list: `rows` rows are seen and it is never scrolled */}
      <div className="rc-rk-rec-rows" style={{maxHeight: C.rows * (C.row + 1)}}>
        {ROSTER.map((one, i) => <div key={one[0]} className="rc-rk-rec-block">
          {personRow(one, i === who && p1 > 0)}
          {i === who && <Fold open={p1}>
            {/* the surveys they took: the first one opens to its answers (the statement, the response); the box over their names is what the film outlines */}
            <div className="rc-rk-rec-block">
              {surveys.map(([label, type], n) => <div key={label} className="rc-rk-rec-block">
                {itemRow({label, type, target: `survey-${n}`, toggled: n === 0, on: n === 0 ? p2 : 0})}
                {n === 0 && <Fold open={p2}><div className="rc-rk-rec-stwrap">
                  <Tree pipes={[TREE.at]}/>
                  <div className="rc-rk-rec-st">
                    <div className="rc-rk-rec-st-head"><span>Statement</span><span>Response</span></div>
                    <div className="rc-rk-rec-block">
                      {QUESTIONS.map(([key, text]) => <div className="rc-rk-rec-st-row" key={key}><span>{text}</span><span className="is-mid"><b>{answered?.[key] ?? 'No'}</b></span></div>)}
                      <i aria-hidden="true" className="rc-rk-rec-pick" data-iq-target="answers-given" style={{right: 6, width: 128}}/>
                    </div>
                  </div>
                </div></Fold>}
              </div>)}
              <i aria-hidden="true" className="rc-rk-rec-pick" data-iq-target="surveys-names" style={pick}/>
            </div>
            {/* the trainings they completed */}
            <div className="rc-rk-rec-block">
              {trainings.map(([label, type], n) => itemRow({label, type, target: `training-${n}`, last: n === trainings.length - 1}))}
              <i aria-hidden="true" className="rc-rk-rec-pick" data-iq-target="trainings-names" style={pick}/>
            </div>
          </Fold>}
        </div>)}
      </div>
    </div>}
    {/* the desktop: the page itself, whole, on a monitor (after the card in the page: what the film looks for is found in the card); not drawn once the card is there */}
    {q < 1 && <div className="mcb-desk" data-cut-part="Desktop" style={{left: C.x, top: DESK.y, width: C.w, opacity: (1 - q).toFixed(3), transform: `scale(${(1 + 0.45 * q).toFixed(4)})`}}>
      <div className="mcb-screen" style={{width: screenW, height: Math.round(744 * k), borderWidth: DESK.bezel}}><div className="mcb-page" style={{transform: `scale(${k.toFixed(5)})`}}>{children}</div></div>
      <i className="mcb-stand" aria-hidden="true"/>
    </div>}
  </div>;
}
