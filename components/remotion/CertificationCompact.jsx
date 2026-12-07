'use client';
// AUTOMATED CERTIFICATION'S TWO DASHBOARDS IN THE MOBILE FILM (a vertical picture; the user, 2026-11-23: "all dashboard have a smaller version where we use vertical space more ...
// clean and clear", "don't scroll down in mobile in dashboard since we have the vertical space", "first show a desktop with the dashboard view then morph it into something smaller
// that has what we need", "changing a name in horizontal version should change the vertical only the space usage is different"; written, NOT looked at).
// The film's two web pages (components/sections/CertificationStage.jsx: Certifications, 1440 px, and the flat list of people's certificates, 1600 px) are not the Overview's board,
// so the approved card (components/remotion/CompactBoard.jsx) does not draw them: these are THEIR cards, made the same way and with its look (its `.mcb-*` classes; what is this
// film's own is `.rc-cem-*`, components/remotion/CertificationCut.css):
//   - a white rounded card as wide as the mobile stage (860 px at x 370: lib/remotion/mobileCore.mjs `MOBILE.frame`), the logo and the page's name, then the names and ONLY THE
//     THREE COLUMNS THE FILM IS ABOUT (Certifications: Status, Validity, Notification Period, the ones the plan outlines; the list: Status, Expiration Period, and Priority, its
//     next column), rows of 72 px, THE PAGE'S OWN FONT AND WEIGHTS (Poppins medium: app/globals.css `.ow-workspace`; 22 px, the page's 13 px 1.7 times), the page's own parts: the
//     product's certificate / course / lesson icons, the blue toggle squares, the gray L tree lines, the green and gray state dots, an open group's pale blue row
//   - THE SAME ROWS as the page (`WIDE_ROWS`, `COURSES`, `PEOPLE`, `PRIORITY`: the stage's own, exported): a name changed there is changed here. No number before a name; a name
//     is on ONE line: a certificate's or a course's long name has a `SHORT` one that only these cards show
//   - never scrolled: as many rows as the stage's height has room for (`rowsH`: the film gives the rows less room while Anna F's phone stands under the card)
//   - what the film outlines and presses is IN THE CARD, under the same names (`data-iq-target`: toggle-cert, toggle-course-a, val-*, notify-*, status-*; cert-0-0, col-status,
//     col-expiration), and the card is BEFORE the desktop in the page, so it is what a selector finds
//   - THE DESKTOP FIRST (`Compact`): the real page, whole, on a monitor, then it grows and goes as the card comes: by the film's clock (`age`: the seconds since the page came,
//     components/remotion/CertificationCut.jsx), never by when anything was mounted, so a picture is the same however it is reached. While only the desktop is seen the card is
//     not in the page at all (an outline or the cursor would then be on the desktop's own, small); once the card is whole the desktop is not in the page
import {Img} from 'remotion';
import {COURSES, PEOPLE, PRIORITY, ROW_ICON, WIDE_ROWS, day} from '../sections/CertificationStage';
import {MOBILE} from '@/lib/remotion/mobileCore.mjs';
import './CompactBoard.css';      // .mcb-*: the approved card's look (not edited)
import './CertificationCut.css';  // .rc-cem-*: what these two cards add

// The cards in the film's px: their left, top and width (the mobile stage's); `top`: the logo's bar, `head`: the columns' names, `row`: a row with its line (72 + 1);
// `full`: the rows' room when the card has the stage's height to itself (12.9 rows: the card then ends at y 1102, 4 px short of the stage's bottom); `desk`: the monitor's top
// and frame. (`head` is the header's height as a table lays it out, 64 px and its two lines: an estimate, a px or two either way moves nothing that matters)
const F = MOBILE.frame;
export const CEM = {x: F.x, y: F.y, w: F.w, top: 84, head: 68, row: 73, cell: 72, full: 944, desk: {y: 170, bezel: 14}};
export const cardBottom = rows => CEM.y + CEM.top + CEM.head + rows * CEM.row; // where a card showing `rows` rows ends
const TREE = {pad: 18, box: 26, reach: 16}, AT = {top: TREE.pad + TREE.box / 2, nested: TREE.pad + TREE.box / 2 + TREE.reach + TREE.box / 2}; // (the approved card's tree: a blue square, an L `reach` px to the right)
const CERTS_COLS = [['name', 400], ['status', 140], ['validity', 140], ['notify', 180]]; // 860
const CERTS_HEAD = {name: 'Name', status: 'Status', validity: 'Validity', notify: <>Notification<br/>Period</>}; // (the page's own columns' names: CertificationStage.jsx CertsPage; the long one on two lines, never cut)
const PEOPLE_COLS = [['name', 410], ['status', 140], ['expiration', 170], ['priority', 140]]; // 860
const PEOPLE_HEAD = {name: 'Name', status: 'Status', expiration: <>Expiration<br/>Period</>, priority: 'Priority'}; // (CertificationStage.jsx PeopleCerts)
const PEOPLE_ROWS = 13; // (what the stage's height shows of the list: it is not scrolled)
// A NAME ON ONE LINE: what only these cards show for the page's long names (the page's rows are not touched; a name that is not here is shown as it is). A person's certificate
// is "<certificate> - <person>": its certificate's name is the part that is shortened. The names' column has room for about 300 px of letters beside a certificate's icon (some
// 22 letters of Poppins medium at 22 px), 270 beside a course's or a lesson's, further in
const SHORT = {'Food Safety Certification': 'Food Safety', 'Forklift Operation': 'Forklift', 'Allergen Awareness': 'Allergen', 'First Aid & CPR': 'First Aid',
  'Course A: Food Handling': 'Course A', 'Course B: Allergen Awareness': 'Course B', 'Safe Food Temperatures': 'Food Temperatures'};
// (`extra`: a film's own short names, over these: Certification Tracking's, a website video, 2026-11-30; none: these alone, as every other film has them)
const shortOf = (name, extra = null) => { const S = extra ? {...SHORT, ...extra} : SHORT, at = name.indexOf(' - '); return at < 0 ? S[name] ?? name : `${S[name.slice(0, at)] ?? name.slice(0, at)}${name.slice(at)}`; };
const far = v => (v === true ? 1 : !v ? 0 : Math.min(1, Math.max(0, v))); // (how far something is open: a flag or a number by the clock, as the page's own `howFar`)
const smooth = x => { const p = Math.min(1, Math.max(0, x)); return p * p * (3 - 2 * p); };

// ---- THE DESKTOP FIRST, THEN THE CARD. `age`: the film's seconds since the page came; `intro` {hold, morph}: the desktop is seen for `hold` s, then becomes the card in `morph`
// s; `desk`: the page itself (1600 x 744), `children(q)`: the card, `q` of the way there (0 to 1) ----
export function Compact({age, intro, desk, children}) {
  const q = smooth((age - intro.hold) / intro.morph), screenW = CEM.w - 2 * CEM.desk.bezel, k = screenW / 1600; // the page, 1600 px wide, on the monitor's screen
  return <div className="mcb rc-cem">
    {q > 0 && children(q)}
    {q < 1 && <div className="mcb-desk" data-cut-part="Desktop" style={{left: CEM.x, top: CEM.desk.y, width: CEM.w, opacity: q > 0 ? (1 - q).toFixed(3) : undefined, transform: q > 0 ? `scale(${(1 + 0.45 * q).toFixed(4)})` : undefined}}>
      <div className="mcb-screen" style={{width: screenW, height: Math.round(744 * k), borderWidth: CEM.desk.bezel}}><div className="mcb-page" style={{transform: `scale(${k.toFixed(5)})`}}>{desk}</div></div>
      <i className="mcb-stand" aria-hidden="true"/>
    </div>}
  </div>;
}

// ---- the card: the logo and the page's name, the columns' names, the rows in a window `rowsH` px high (never scrolled). `marks`: what a film outlines that is not a cell, placed
// in the rows' window; `over`: ... over the whole table (a column, from its name down) ----
function Sheet({q, title, cols, labels, rowsH, marks = null, over = null, children}) {
  const group = <colgroup>{cols.map(([key, w]) => <col key={key} style={{width: w}}/>)}</colgroup>;
  return <div className="mcb-card" data-cut-part="Board" data-cut-compact="" style={{display: 'block', left: CEM.x, top: CEM.y, width: CEM.w, opacity: q < 1 ? q.toFixed(3) : undefined, transform: q < 1 ? `scale(${(0.9 + 0.1 * q).toFixed(4)})` : undefined}}>
    <header className="mcb-top"><Img src="/mission-logo.png" alt=""/><b>{title}</b></header>
    <div className="mcb-scroll">
      <table className="mcb-table mcb-head">{group}
        <thead><tr>{cols.map(([key], i) => <th key={key} className={i ? undefined : 'is-name'}><div><span>{labels[key]}</span><i aria-hidden="true">⋮</i></div></th>)}</tr></thead>
      </table>
      <div className="mcb-rows" style={{height: rowsH}}><table className="mcb-table">{group}
        <tbody>{children}</tbody>
      </table>{marks}</div>
      {over}
    </div>
  </div>;
}
// a row: `h`: how far it is unfolded, 0 to 1 (its height and how much it is seen: a certificate's courses, a course's lessons, by the clock; folded, it is not in the page, so
// nothing is outlined in it); `open`: a group that is open (pale blue, as the page's); `name`: its name's cell, `cells`: the three others
// (`target`: the row's own name, what a film outlines; none: no name, as every row had: Certification Tracking's film, 2026-11-30)
function Row({h = 1, open = false, name, cells, target}) {
  if (!(h > 0.001)) return null;
  const cell = h < 1 ? {height: CEM.cell * h, opacity: h} : {height: CEM.cell};
  return <tr className={`mcb-row rc-cem-row${open ? ' is-open' : ''}`} data-iq-target={target}>
    <td className="is-name"><div className="mcb-cell" style={cell}>{name}</div></td>
    {cells.map((c, i) => <td key={i}><div className="mcb-cell is-center" style={cell}>{c}</div></td>)}
  </tr>;
}
const Chevron = ({open, target}) => <span className={`mcb-chevron${open ? '' : ' is-shut'}`} data-iq-target={target}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></span>;
const Icon = ({kind}) => <i className="rc-cem-icon" aria-hidden="true">{ROW_ICON[kind]}</i>; // (the page's own icons: the product's certificate, a course, a lesson's kind)
const Dash = ({target}) => <span className="mcb-dash rc-cem-val" data-iq-target={target}>-</span>;
const Val = ({text, target}) => <span className="rc-cem-val" data-iq-target={target}>{text}</span>;
// a state: the page's dot (green: Active, gray: Inactive) and its word; `pop`: its scale, bumped once by the clock as it changes (the film's `live`)
const State = ({state, target, pop = null}) => <span className={`rc-cem-state is-${String(state).toLowerCase()}`} data-iq-target={target} style={pop != null ? {transform: `scale(${pop.toFixed(4)})`} : undefined}><i aria-hidden="true"/>{state}</span>;
// the tree's lines in a name's cell: an L into the row from the line of what it is under (`.mcb-l`), that line going on down to the next one under the same thing (`pipe`), or
// right through the row when the row is deeper (`thru`); the line down from an open group's own square (`.mcb-stem`)
const Elbow = ({at}) => <i className="mcb-l" aria-hidden="true" style={{left: at, width: TREE.reach}}/>;
const Pipe = ({at, op}) => <i className="rc-cem-pipe" aria-hidden="true" style={{left: at, opacity: op}}/>;
const Thru = ({at}) => <i className="rc-cem-thru" aria-hidden="true" style={{left: at}}/>;
const Stem = ({at}) => <i className="mcb-stem" aria-hidden="true" style={{left: at}}/>;

// ---- CERTIFICATIONS (the page: CertificationStage.jsx `CertsPage` in its `bare` way): the picked certificate first, opened to its courses (`level` 0 to 1), Course A to its
// lessons (1 to 2), as the page; then the other certificates. `live`: the film's own states of the certificate and of Course A (the page's `s.live`).
// `focus` 0 to 1, `keep`: while Anna F's phone stands under the card for ONE lesson, the course's other lessons fold away (the brief of the mobile films: "show the one the
// sentence is about, fade the others out", never shrink everything to fit), so the card is three rows (the certificate, the course, that lesson) and the phone has its room ----
// (ANOTHER FILM'S CERTIFICATE, Certification Tracking's, a website video, 2026-11-30; written, NOT looked at; every one optional, none given and the card is as it was:
// `list`: the page's rows (as `WIDE_ROWS`), `courses`: what the picked certificate holds (as `COURSES`; an item's `kind`, its icon, and `reveal`, 0 to 1, how far its row has
// come into the certificate: the page's own, CertificationStage.jsx `CertsPage`; an item with no lessons has no toggle and no count), `short`: the film's own short names,
// `fold` {<row id>: 0 to 1}: how far a row (an item's or a lesson's) is folded away, by the clock: what the film keeps in the card while a phone stands under it; `named`: each
// row says its name as the page's rows do (row-cert, row-course-<id>, row-<lesson>); `marks`, `over`: what the film outlines that is not a row, placed in the rows' window
// or over the whole table, as the people's card has them (`Sheet`))
export function CertsCard({q, level = 0, live = null, focus = 0, keep = null, rowsH = CEM.full, list = WIDE_ROWS, courses = COURSES, short = null, fold = null, named = false, marks = null, over = null}) {
  const level1 = far(level), level2 = far(level - 1), rows = [], folded = id => 1 - (fold?.[id] ?? 0), shortOf2 = name => shortOf(name, short), nameOf = id => (named ? `row-${id}` : undefined);
  list.forEach(([name, count, , , status = 'Active'], i) => {
    const first = i === 0, open = first && level1 > 0, state = first && live?.cert ? live.cert.status : status;
    rows.push(<Row key={name} open={open} target={first ? nameOf('cert') : undefined}
      name={<>
        {open && <Stem at={AT.top}/>}
        <span className="mcb-name is-group">
          <Chevron open={open} target={first ? 'toggle-cert' : undefined}/>{/* (every certificate has its chevron, as on the page: the user, 2026-12-03) */}
          <Icon kind="Certificate"/><span className="mcb-label">{shortOf2(name)}</span>{count > 0 && <span className="mcb-count">{count}</span>}
        </span>
      </>}
      cells={[<State state={state} target={first ? 'status-cert' : undefined} pop={first && live?.cert ? live.cert.pop : null}/>, <Dash/>, <Dash/>]}/>);
    if (!first) return;
    const shown = courses.filter(c => level1 * (c.reveal ?? 1) * folded(c.id) > 0.001); // (the items whose rows are there: the last one's line does not go on down)
    courses.forEach((course, k) => {
      const isA = course.id === 'a', inside = isA ? level2 : 0, last = course === shown.at(-1), gone = isA ? live?.course?.status ?? null : null; // (Course B stays closed: the film's `openB` is 0)
      rows.push(<Row key={course.id} h={level1 * (course.reveal ?? 1) * folded(course.id)} open={inside > 0} target={nameOf(`course-${course.id}`)}
        name={<>
          <Elbow at={AT.top}/>{!last && <Pipe at={AT.top}/>}{inside > 0 && <Stem at={AT.nested}/>}
          <span className="mcb-name is-group" style={{paddingLeft: AT.nested - TREE.box / 2 - TREE.pad}}>
            {course.missions.length > 0 ? <Chevron open={inside > 0} target={`toggle-course-${course.id}`}/> : <i className="rc-cem-gap" aria-hidden="true"/>}<Icon kind={course.kind ?? 'Course'}/><span className="mcb-label" data-iq-target={named ? `name-course-${course.id}` : undefined}>{shortOf2(course.title)}</span>{/* (its name by itself, as on the page: name-course-<id>, a film's outline; `named` only) */}{course.missions.length > 0 && <span className="mcb-count">{course.missions.length}</span>}
          </span>
        </>}
        cells={[gone ? <State state={gone} target={`status-course-${course.id}`} pop={live.course.pop}/> : <Dash target={`status-course-${course.id}`}/>,
          <Val text={course.validity} target={`val-course-${course.id}`}/>, <Val text={course.notify} target={`notify-course-${course.id}`}/>]}/>);
      if (!isA) return;
      course.missions.forEach(([id, title, type, validity, notify], j) => {
        const kept = keep == null || id === keep, lastOne = j === course.missions.length - 1;
        rows.push(<Row key={id} h={inside * (kept ? 1 : 1 - focus) * folded(id)} target={nameOf(id)}
          name={<>
            {!last && <Thru at={AT.top}/>}<Elbow at={AT.nested}/>{!lastOne && <Pipe at={AT.nested} op={keep != null && kept ? 1 - focus : undefined}/>}
            <span className="mcb-name is-item" style={{paddingLeft: AT.nested + TREE.reach + 8 - TREE.pad}}><Icon kind={type}/><span className="mcb-title">{shortOf2(title)}</span></span>
          </>}
          cells={[<Dash/>, <Val text={validity} target={`val-${id}`}/>, <Val text={notify} target={`notify-${id}`}/>]}/>);
      });
    });
  });
  return <Sheet q={q} title="Certifications" cols={CERTS_COLS} labels={CERTS_HEAD} rowsH={rowsH} marks={marks} over={over}>{rows}</Sheet>;
}

// ---- THE LIST OF PEOPLE'S CERTIFICATES (the page: CertificationStage.jsx `PeopleCerts`): a row per person's certificate, in the page's order, its state (Active / Inactive: the
// list's two), its expiration period (from its two dates, as the page counts it) and its priority. The film outlines Anna F's certificate (the first row: `cert-0-0`), then the
// Status and the Expiration Period columns, each from its name down (`col-status`, `col-expiration`). The page's list goes down in the horizontal film; here it does not ----
export function PeopleCard({q, rowsH = CEM.full}) {
  const rows = [], [[, nameW], [, statusW], [, expirationW], [, priorityW]] = PEOPLE_COLS;
  PEOPLE.forEach(([name, certs], p) => certs.forEach(([title, status, issued, expires], c) => {
    if (rows.length >= PEOPLE_ROWS) return;
    const term = issued && expires ? Math.round((day(expires) - day(issued)) / 86400000) : null, state = status === 'Active' ? 'Active' : 'Inactive';
    rows.push(<Row key={`${p}-${c}`}
      name={<span className="mcb-name is-item"><Icon kind="Certificate"/><span className="mcb-title">{shortOf(`${title} - ${name}`)}</span></span>}
      cells={[<State state={state}/>, term == null ? <Dash/> : <Val text={`${term} Days`}/>, <Val text={PRIORITY[title] ?? 'Medium'}/>]}/>);
  }));
  // (a column's outline has 5 px of room round it and a row's 4: these boxes are that much smaller than what they stand for, so the outline is the column's, or the row's, own edge)
  const col = (target, left, w) => <i className="rc-cem-col" data-iq-target={target} aria-hidden="true" style={{left: left + 5, width: w - 10}}/>;
  return <Sheet q={q} title="People Certifications" cols={PEOPLE_COLS} labels={PEOPLE_HEAD} rowsH={rowsH}
    marks={<i className="rc-cem-first" data-iq-target="cert-0-0" aria-hidden="true"/>}
    over={<>{col('col-status', nameW, statusW)}{col('col-expiration', nameW + statusW, expirationW)}{col('col-priority', nameW + statusW + expirationW, priorityW)}</>}>{rows}</Sheet>;
}
