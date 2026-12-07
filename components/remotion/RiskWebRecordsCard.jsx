'use client';
// RISK PREVENTION'S REPORT IN THE MOBILE FILM: THE DESKTOP FIRST, THEN THE SMALLER REPORT MADE FOR THE VERTICAL PICTURE. It is Risk & Liability's own card
// (components/remotion/RiskRecordsCard.jsx: the user's of 2026-11-23, "all dashboard have a smaller version where we use vertical space more ... clean and clear", "don't
// scroll down in mobile in dashboard", "first show a desktop with the dashboard view then morph it into something smaller"), copied here because this film's report has one
// thing more: UNDER THE SURVEY'S ANSWERS, THE ALERT THEY RAISED AND ITS RESOLUTION (lib/remotion/riskWebCut.mjs `RECORD`). Everything the user said of that card holds: the
// real dashboard's tree (a blue square with a white arrow at a group, gray L lines, pale blue group rows), no number before a name, the page's own font and weight, every
// name on one line, never scrolled. Its classes are that card's (.rc-rk-rec-*, components/remotion/RiskCut.css, read only) and the Overview card's shell (.mcb-*,
// CompactBoard.css, read only); what is this film's own is .rc-rp-mrec-* (RiskWebCut.css).
//   - THE SAME DATA as the page (components/sections/RiskStage.jsx `RISK_PARTS`), the same names for what the film presses and outlines: `person-<id>`, `survey-0`,
//     `answers-given`, `surveys-names`, `trainings-names`, and this film's `person-block-<id>`, `record` (the alert and its resolution), `record-times` (when each part of
//     it was performed), `record-evidence` (its notes, photo and video)
//   - NEVER SCROLLED: while the survey is open its three older surveys fold away (`1 - open[1]`), so its answers, the record and the trainings are all in sight; they
//     come back when it folds
//   - THE DESKTOP FIRST (`children`: the page itself): whole on a monitor for `INTRO.hold` s, then the card (`INTRO.morph` s), by the film's clock (`age`)
// Nothing here animates by itself: every style is a function of what it is given.
import {Img} from 'remotion';
import {RISK_PARTS} from '../sections/RiskStage';
import {HEAD} from '../DataReport';
import {MOBILE} from '@/lib/remotion/mobileCore.mjs';
import {clamp} from '@/lib/remotion/cutCore.mjs';
import {RECORD} from '@/lib/remotion/riskWebCut.mjs';
import './CompactBoard.css';
import './RiskCut.css';

const {ROSTER, TAKEN, QUESTIONS} = RISK_PARTS;
const REC_CARD = {x: MOBILE.frame.x, y: MOBILE.frame.y, w: MOBILE.frame.w, names: 500, num: 150, row: 72, rows: 13};
const TREE = {box: 26, at: 24, text: 45, reach: 22, item: 58, open: {at: 62, text: 84}};
const INTRO = {hold: 0.8, morph: 0.5}; // (the card is there 1.3 s after the page comes: the film's first click on it is later than that)
const DESK = {y: 170, bezel: 14};
const COLS = [['Closed', 3], ['Type', 6]];
const short = label => label.replace(/^Discrimination /, '');

const Chevron = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>;
const Tree = ({pipes = [], elbow = null, stem = null}) => <>
  {pipes.map(x => <i key={x} className="rc-rk-rec-pipe" aria-hidden="true" style={{left: x}}/>)}
  {elbow && <i className="rc-rk-rec-l" aria-hidden="true" style={{left: elbow[0], width: elbow[1] - elbow[0]}}/>}
  {stem != null && <i className="rc-rk-rec-stem" aria-hidden="true" style={{left: stem}}/>}
</>;
const Fold = ({open, children}) => <div className="rc-rk-rec-fold" style={{gridTemplateRows: `${open}fr`, opacity: open, visibility: open > 0 ? 'visible' : 'hidden'}}><div>{children}</div></div>;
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
// the alert the survey raised and how it was resolved, under the survey's answers: the ticket's row, then its resolution in two lines (its steps and who answered them;
// its notes, photo and video), each with when it was performed
function Record() {
  const C = REC_CARD, by = RECORD.by;
  return <div className="rc-rk-rec-block" data-iq-target="record">
    <div className="rc-rk-rec-row is-item">
      <span className="rc-rk-rec-name" style={{width: C.names, paddingLeft: TREE.open.text}}><Tree pipes={[TREE.at]}/><i className="rc-rp-mrec-flag" aria-hidden="true"/><b>{RECORD.ticket}</b></span>
      <span className="rc-rk-rec-num" style={{width: C.num}}>1</span>
      <span className="rc-rk-rec-type">{RECORD.type}</span>
    </div>
    <div className="rc-rk-rec-stwrap">
      <Tree pipes={[TREE.at]}/>
      <div className="rc-rk-rec-st">
        <div className="rc-rk-rec-st-head"><span>Resolution</span><span>Performed</span></div>
        <div className="rc-rk-rec-block">
          <div className="rc-rk-rec-st-row"><span>3 Steps Answered · {by}</span><span className="is-mid"><b>10:24 AM</b></span></div>
          <div className="rc-rk-rec-st-row"><span><u className="rc-rp-mrec-proof" data-iq-target="record-evidence">Notes · Photo · Video</u></span><span className="is-mid"><b>10:30 AM</b></span></div>
          <i aria-hidden="true" className="rc-rk-rec-pick" data-iq-target="record-times" style={{right: 6, width: 128}}/>
        </div>
      </div>
    </div>
  </div>;
}

// `open`: [the person, the survey]: how far each level is open, 0 to 1 (the plan's `stateAt`); `person`: whose row opens; `answered`: what was answered where it is not
// No; `age`: the real seconds since the page came into the film; `children`: the page itself, for the desktop
export function RiskWebRecordsCard({open = [], person = null, answered = null, age = Infinity, title = 'HR Survey Records', children}) {
  const C = REC_CARD, p1 = clamp(open[0] ?? 0), p2 = clamp(open[1] ?? 0), who = Math.max(0, ROSTER.findIndex(r => r[0] === person));
  const x = clamp((age - INTRO.hold) / INTRO.morph), q = x * x * (3 - 2 * x); // (0: the desktop; 1: the card; by the film's clock)
  const screenW = C.w - 2 * DESK.bezel, k = screenW / 1600;
  const surveys = TAKEN.slice(0, 4), trainings = TAKEN.slice(4), pick = {left: 50, width: C.names - 50 - 8};
  return <div className="mcb rc-rk-rec">
    {q > 0 && <div className="mcb-card" data-cut-part="Board" data-cut-compact="" style={{display: 'block', left: C.x, top: C.y, width: C.w, opacity: q < 1 ? q.toFixed(3) : undefined, transform: q < 1 ? `scale(${(0.9 + 0.1 * q).toFixed(4)})` : undefined}}>
      <header className="mcb-top"><Img src="/mission-logo.png" alt=""/><b>{title}</b></header>
      <div className="rc-rk-rec-head">
        <span style={{width: C.names}}><b>{HEAD[0]}</b><i aria-hidden="true">⋮</i></span>
        {COLS.map(([label, n], i) => <span key={label} style={i < COLS.length - 1 ? {width: C.num} : {flex: 1}}><b>{HEAD[n] ?? label}</b><i aria-hidden="true">⋮</i></span>)}
      </div>
      <div className="rc-rk-rec-rows" style={{maxHeight: C.rows * (C.row + 1)}}>
        {ROSTER.map((one, i) => <div key={one[0]} className="rc-rk-rec-block" data-iq-target={`person-block-${one[0]}`}>
          {personRow(one, i === who && p1 > 0)}
          {i === who && <Fold open={p1}>
            <div className="rc-rk-rec-block">
              {/* the survey that opens: its answers, then the alert it raised and its resolution */}
              <div className="rc-rk-rec-block">
                {itemRow({label: surveys[0][0], type: surveys[0][1], target: 'survey-0', toggled: true, on: p2})}
                <Fold open={p2}>
                  <div className="rc-rk-rec-stwrap">
                    <Tree pipes={[TREE.at]}/>
                    <div className="rc-rk-rec-st">
                      <div className="rc-rk-rec-st-head"><span>Statement</span><span>Response</span></div>
                      <div className="rc-rk-rec-block">
                        {QUESTIONS.map(([key, text]) => <div className="rc-rk-rec-st-row" key={key}><span>{text}</span><span className="is-mid"><b>{answered?.[key] ?? 'No'}</b></span></div>)}
                        <i aria-hidden="true" className="rc-rk-rec-pick" data-iq-target="answers-given" style={{right: 6, width: 128}}/>
                      </div>
                    </div>
                  </div>
                  <Record/>
                </Fold>
              </div>
              {/* the older surveys: folded away while the first one is open, so nothing is scrolled */}
              <Fold open={1 - p2}>{surveys.slice(1).map(([label, type], n) => itemRow({label, type, target: `survey-${n + 1}`}))}</Fold>
              <i aria-hidden="true" className="rc-rk-rec-pick" data-iq-target="surveys-names" style={pick}/>
            </div>
            <div className="rc-rk-rec-block">
              {trainings.map(([label, type], n) => itemRow({label, type, target: `training-${n}`, last: n === trainings.length - 1}))}
              <i aria-hidden="true" className="rc-rk-rec-pick" data-iq-target="trainings-names" style={pick}/>
            </div>
          </Fold>}
        </div>)}
      </div>
    </div>}
    {q < 1 && <div className="mcb-desk" data-cut-part="Desktop" style={{left: C.x, top: DESK.y, width: C.w, opacity: (1 - q).toFixed(3), transform: `scale(${(1 + 0.45 * q).toFixed(4)})`}}>
      <div className="mcb-screen" style={{width: screenW, height: Math.round(744 * k), borderWidth: DESK.bezel}}><div className="mcb-page" style={{transform: `scale(${k.toFixed(5)})`}}>{children}</div></div>
      <i className="mcb-stand" aria-hidden="true"/>
    </div>}
  </div>;
}
