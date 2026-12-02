'use client';
// Requesting Support, the Remotion cut: a Remotion composition (1600 x 900 drawn, scaled to the video's size) made of the product's own pieces, each set by lib/remotion/supportCut.mjs as a
// function of the time (why it is told this way: the top of that file). Played on the All videos page by Remotion's Player (components/StoryboardRemotionCut.jsx) when
// requesting-support-v2's variation is the look `remotion`, and rendered to an MP4 by the Remotion project D:\Documents\Saas\videos (composition RS-Cut).
// Props (Remotion's input props): `words`, the words retyped ({key: text}, lib/remotion/cutWords.mjs: the cut is made from them, `makeSupportCut`), `hide`, the key of the text being retyped.
// The frame, the title, the band, the cursor and the outlines are every cut's (components/remotion/CutParts.jsx); the pieces are the section films' (components/remotion/SectionParts.jsx:
// a section's tab, a card on its own, an arrow, the tablet when the story needs its plus, the avatar that takes a card). The art has NO TABLET, as Requesting Maintenance's, but where
// the request is made (the user, 2026-11-19: "fix this plus button when we reach it show a tablet then open knowledge base, like take those missions with the open to the tablet and
// then open the knowledge base"):
//   - the Front Desk's Open section by itself: its tab, its missions' cards under it (no plus beside it)
//   - THE TABLET, which comes in round that section as the film reaches the plus: the tab and the cards glide into its Open column, then its own plus is pressed, the On-Demand list
//     opens on it, the request is picked and pops into Open, and is opened there (SectionParts `SectionTablet`; the boards it shows: the section's own, `missionsOf`, their timers running)
//   - the request, opened INSIDE THE PRODUCT'S PHONE (the user, 2026-11-23: the Training films' phone in the Operations films: SectionParts `Device` round a PhoneShell, the
//     section's panel, components/sections/SupportStage.jsx `RequestPanel`, its `overlay` in a `.rc-sp-inphone` box, as wide as the phone's screen: `IN_PHONE`), Anna F's face on
//     the phone's island; it stays open while the card it is posted as pops at its right and ages. It was a bare 9:16 panel
//   - ONE card for the whole story (the request posted to the team that answers, that team's name over it), the escalation alert it raises, and that team's three sections as their tabs only
//   - the responder's avatar, which takes the card and closes it
//   - the request's QR card, the sign and the package that carry it (the section's own pieces), the phone that scans it (the same product's phone, nobody's face on it; its
//     camera and its form are the section's: `ScanScreens`), and the web Overview edge to edge (Live Oversight's board)
// Classes of its own: .rc-rs-* (components/remotion/SupportCut.css).
import {useMemo, useRef} from 'react';
import {Img, useCurrentFrame, useVideoConfig} from 'remotion';
import {CutFrame, MobileBox} from './CutParts';
import {Arrow, ArrowDown, Card, Device, Layer, Name, Rider, SectionTablet, Tab} from './SectionParts';
import {running} from './MotionBoard';
import OverviewScene from '../OverviewScene';
import PhoneShell from '../PhoneShell';
import {AVATAR} from '../sections/parts';
import {SUPPORT_BASE, RequestPanel, QrCard, Placed, ScanScreens, missionsOf} from '../sections/SupportStage';
import {BOARD, DATA, IN_PHONE, PHONE, PLACED, QR, SEAT, TABLET, makeSupportCut} from '@/lib/remotion/supportCut.mjs';
import {MOBILE, isMobile} from '@/lib/remotion/mobileCore.mjs';
import {MOBILE_ARROW, phoneIn, requestAt, requestStage} from './requestMobile.mjs';
import SupportBoardCard from './SupportBoardCard';
import '../EfficiencyStoryDemo.css';       // (the films' shared pieces the sections' art leans on, as components/sections/SectionStage.jsx imports them)
import '../ImprovedQualityDemo.css';
import '../ImprovedQualityV2Demo.css';    // .iq2-report (the web window), .iq2-rating-label (a card's label)
import '../LiveOversightDemo.css';        // .iq-ow-*, .iq-ol-page (the Overview)
import '../EfficiencyV2Demo.css';
import '../web/web.css';                  // .ow-* (the workspace)
import '../sections/sections.css';        // .sec-qrcard, .sec-sign, .sec-box, .sec-cam, .sec-form (the QR card, the sign, the package, the phone's camera and form)
import '../sections/sectionStyles';
import './OversightCut.css';              // .rc-lo-board, .rc-lo-page: the web page edge to edge, no border, corners or shadow
import './SupportCut.css';

const d = DATA;
const title = s => s[0].toUpperCase() + s.slice(1);
const placed = p => ({left: p.left, top: p.top, transform: `scale(${p.scale})`, transformOrigin: '0 0'}); // (a piece of the section stood where the cut wants it, drawn `scale` times from its corner)
// the Front Desk's board the tablet shows, before and after the request is posted (it comes at the BOTTOM of Open, as a mission that is posted does), its timers RUNNING (`running`: the
// request starts at 00:00:00 when it is posted); the same objects each frame, made for a cut once
const boardsOf = runs => ({base: running(missionsOf('base', {bottom: true}).list, runs), requested: running(missionsOf('requested', {bottom: true}).list, runs)});
// the board behind what is opened in the request's phone (never seen: the request covers the screen): the one request she has just made
const TABS = [{label: 'Open - 1', active: true}, {label: 'Claimed - 0'}, {label: 'Closed - 0'}];
// ---- whose phone it is: her face ON the phone, over its island (as the Training films' are): `f` {x, y, s, name, src} ----
function Face({f, op = 1}) {
  return <div className="sec-tr-face rc-rs-face" data-cut-part={`Person ${f.name}`} style={{left: f.x, top: f.y, width: f.s, opacity: op < 1 ? op.toFixed(3) : undefined}}><Img className="adx-avatar" src={f.src} alt="" style={{width: f.s, height: f.s}}/></div>;
}

// THE MOBILE FILM (a vertical picture; the user, 2026-11-23: "a view that doesn't zoom in and zoom out whatsoever", "use the vertical space instead of just using the horizontal
// one, so that if a mission ... is on the right in the desktop version ... move it down", "the drawer setup on top, then the tickets on the bottom"; written, the places checked
// as data in node, NOT looked at): the film is laid out in the mobile stage (`MobileBox`: the camera looks at that box and never moves), every piece in it, one thing under the
// other. Where the request's pieces stand is components/remotion/requestMobile.mjs (Requesting Maintenance's film has the same, with its ticket): `STAGE`. Scene by scene:
//   1 · the Front Desk's Open section by itself, twice the board's size (cards 668 px wide), in the middle; the tablet comes in round it, its black frame as wide as the stage
//   2 · the request in Anna F's phone BY ITSELF, 1040 px tall
//   3 · the card it is posted as pops UNDER the phone (668 px wide, at the stage's bottom; the team's name over it, bigger: `LABEL`), an arrow DOWN from the phone to it; the
//       phone, still open, has gone up to the top, smaller (712 px tall: what the card leaves)
//   4 · the card turns orange, then red, there; then, where the camera panned to the right: the phone fades WHERE IT IS, the card goes up to the top and the escalation alert
//       pops under it, an arrow down between them
//   5, 6 · Housekeeping's three sections are STACKED (Open, Claimed, Closed: their tabs as wide as the card, one under the other), the card under Open; the responder's avatar
//       pops over them, at the right, and comes straight down to the card's edge; claimed, the card goes down one tab, past the Claimed tab, which goes up over it; closed,
//       the same past the Closed tab
//   7 · the QR card as a PORTRAIT card (560 px of its 940 wide: the same logo, title, code and words, one under the other as they are), 1.45 times: 812 x 957 (`M_QR`)
//   8 · the sign OVER the package, not beside it, each 1.15 times the section's (`M_PLACED`)
//   9 · the outsider's phone by itself, 1040 px tall
//   10 · the dashboard: the desktop page whole on a monitor for a second, then its smaller self, a card of the same rows with three columns (components/remotion/SupportBoardCard.jsx);
//       never scrolled
// The plan is the horizontal film's: the same seconds, words, timers, opacities and pops (`s`); only the places are these. Every outline and every press is measured on the
// picture, so they follow.
const STAGE = requestStage({card: 'mission', room: 90, label: 56});
const LABEL = {up: 38, k: 1.5}; // the team's name over its card: how far over the card's top its middle is, how many times bigger it is drawn (`.rc-rs-m-label`)
const M_QR = (() => { const F = MOBILE.frame, w = 560, h = 660, k = 1.45; return {left: F.x + (F.w - w * k) / 2, top: F.y + (F.h - h * k) / 2, width: w, transform: `scale(${k})`, transformOrigin: '0 0'}; })();
const M_PLACED = (() => {
  const F = MOBILE.frame, k = 1.15, gap = 36, sign = {width: 360 * k, height: 520 * k}, box = {width: 420 * k, height: 360 * k}, y = F.y + (F.h - (sign.height + gap + box.height)) / 2, mid = F.x + F.w / 2;
  return {sign: {...sign, left: mid - sign.width / 2, top: y}, box: {...box, left: mid - box.width / 2, top: y + sign.height + gap}};
})();
function mobileOf(cut, t, s) {
  const m = requestAt(STAGE, cut.B, t), c = s.cards, op = id => c.arrows.find(a => a.id === id)?.op ?? 0;
  return {
    ...s,
    open: {...s.open, ...m.landing.tab, chips: s.open.chips.map((x, i) => ({...x, ...m.landing.slot(i)}))},
    request: phoneIn(s.request, PHONE.k, m.phone),
    cards: {...c, post: {...c.post, ...m.card}, escalation: c.escalation && {...c.escalation, ...m.second}, label: {...c.label, x: m.card.x, y: m.card.y - LABEL.up},
      arrows: [{id: 'posted', ...STAGE.arrows.first, op: op('posted')}, {id: 'escalated', ...STAGE.arrows.second, op: op('escalated')}].filter(a => a.op > 0.001)},
    tabs: {...s.tabs, k: STAGE.k, list: s.tabs.list.map(x => ({...x, x: STAGE.x, y: m.tabs[x.status]}))},
    phone: {...s.phone, x: STAGE.alone.x, y: STAGE.alone.y, k: STAGE.alone.k},
  };
}

export default function SupportCut({words = null, hide = null, layout = null}) { // (`layout`: the variation's; 'narrator': the same film with the narrator's voice)
  const frame = useCurrentFrame(), config = useVideoConfig(), {fps} = config, stage = useRef(null), mobile = isMobile(config); // (a portrait picture: the mobile film, lib/remotion/mobileCore.mjs)
  const cut = useMemo(() => makeSupportCut(words ?? undefined, {layout}), [words, layout]), t = cut.planAt ? cut.planAt(frame / fps) : frame / fps, boards = useMemo(() => boardsOf(cut.runs), [cut]);
  const s0 = cut.stateAt(t), s = mobile ? mobileOf(cut, t, s0) : s0, o = s.open, tb = s.tablet, r = s.request, c = s.cards, p = c.post, w = s.web; // (the mobile film: the same state, at its places in the mobile stage)
  return <CutFrame cut={cut} t={t} hide={hide} stage={stage}>
    {mobile && <MobileBox/>}
    {/* 1, 2 · THE TABLET (the Front Desk's board, whole): it comes in round the Open section as the film reaches the plus; its own plus is pressed, the On-Demand list opens on it, the
        request pops into its Open column and is opened there. Drawn first: the section's tab and cards land ON it */}
    {tb.op > 0.001 && <Layer id="tablet" op={tb.op} part="Tablet" box=".rc-device">
      <SectionTablet tab={mobile ? STAGE.tablet : TABLET} title={d.team} to={boards[tb.to]} from={boards[tb.from]} p={tb.p} pops={tb.pops} elapsed={tb.elapsed} column={tb.column} drawer={tb.drawer} department={d.team} items={d.demand} picked={tb.picked}/>
    </Layer>}
    {/* 1 · the Front Desk's Open section by itself: its tab and its missions; as the tablet comes they glide and shrink into their places in its Open column, then go */}
    {o.op > 0.001 && <Layer id="open" op={o.op}>
      <Tab x={o.x} y={o.y} k={o.k} label={`Open - ${o.count}`} name="Column Open"/>
      {o.chips.map(m => <Card key={m.id} c={m} name={`Mission ${m.mission.title}`}/>)}
    </Layer>}
    {/* 2 to 4 · the request, opened in Anna F's phone (the product's: one piece on the board All storyboards, with all that is in it; her face on its island): it stays open
        while the card it is posted as pops at its right */}
    {r.op > 0.001 && <Layer id="request">
      <Device x={r.x} y={r.y} k={r.k} op={r.op} name={`Phone ${r.face.name}`}>
        <PhoneShell title="Personal Board" tabs={TABS} overlay={<div className="rc-sp-inphone"><RequestPanel s={{...SUPPORT_BASE, expand: r.expand, typed: r.typed, doc: r.doc, timer: r.timer, place: IN_PHONE}}/></div>}/>
      </Device>
      <Face f={r.face} op={r.op}/>
    </Layer>}
    {/* 5, 6 · the three sections of the team that answers, their tabs only */}
    {s.tabs.op > 0.001 && <Layer id="tabs" op={s.tabs.op} group="Sections">
      {s.tabs.list.map(x => <Tab key={x.status} x={x.x} y={mobile ? x.y : s.tabs.y} k={s.tabs.k} label={`${title(x.status)} - ${x.n}`} name={`Column ${title(x.status)}`}/>)}{/* (the mobile film: the three tabs one under the other, each at its own height) */}
    </Layer>}
    {/* 3 to 6 · the one card (the request posted to the team that answers, its name over it), the escalation alert it raises and their arrows (`is-bare`: the card's own avatar keeps the
        performer's place and is never seen: the responder's sits there) */}
    {c.op > 0.001 && <Layer id="cards" op={c.op} className="is-bare">
      {c.arrows.map(a => (mobile ? <ArrowDown key={a.id} a={a} s={MOBILE_ARROW}/> : <Arrow key={a.id} a={a}/>))}{/* (the mobile film: what a thing raises is UNDER it, the arrow goes down) */}
      {c.label.op > 0.001 && (mobile
        ? <div className="rc-rs-m-label" style={{left: c.label.x, top: c.label.y, transform: `scale(${LABEL.k})`}}><Name x={0} y={0} op={c.label.op} text={c.label.text} part="Team label"/></div> /* (the mobile film: the same name, bigger as its card is) */
        : <Name x={c.label.x} y={c.label.y} op={c.label.op} text={c.label.text} part="Team label"/>)}{/* (the team the request is posted to: white on the dark, SectionParts `Name`) */}
      {c.escalation && <Card c={c.escalation} name="Escalation alert"/>}
      {p.pop > 0 && <Card c={{...p, mission: {...p.mission, avatar: p.mission.claimed ? AVATAR.carla : null}}} name="Request posted" pill={p.pillPop}/>}
    </Layer>}
    {/* 5, 6 · the responder's avatar, the same one to the end; it goes with the board */}
    {s.rider > 0.001 && <Layer id="rider" op={s.rider}>
      <Rider face={s.face} seat={mobile ? STAGE.seat : SEAT} src={AVATAR.carla} on={'[data-rc-layer="cards"] [data-sec-chip="post"] .chip'}/>{/* (the mobile film: it pops over the sections, at the right, and comes straight down to the card's edge) */}
    </Layer>}
    {/* 7 · the request's QR card by itself (the mobile film: a portrait card, narrower and bigger: `M_QR`) */}
    {s.qr.op > 0.001 && <Layer id="qr" op={s.qr.op} part="QR card" box=".sec-qrcard"><QrCard place={mobile ? M_QR : placed(QR)}/></Layer>}
    {/* 8 · the sign and the package that carry the code (each a piece of its own on the board All storyboards: the layer only holds them). The mobile film: the same two pictures,
        the sign OVER the package (the section's own boxes, `.sec-sign` and `.sec-box`, each at its own place and size: `M_PLACED`; what `Placed` draws, side by side, is the section's) */}
    {s.placed.op > 0.001 && <Layer id="placed" op={s.placed.op} group="Signs">{mobile
      ? <div className="sec-placed" data-sec-part="Layer" style={{left: 0, top: 0, width: 1600, height: 0}}>
          <div className="sec-sign" data-iq-target="sign" data-cut-part="Sign" role="img" aria-label="Need something? Scan to request support. Room 12" style={M_PLACED.sign}/>
          <div className="sec-box" data-iq-target="package" data-cut-part="Package" role="img" aria-label="Package 4821: scan to report a problem" style={M_PLACED.box}/>
        </div>
      : <Placed place={placed(PLACED)}/>}</Layer>}
    {/* 9 · the phone that scans the code (the product's, an outsider's: no face): its camera, then the form coming in over it */}
    {s.phone.op > 0.001 && <Layer id="phone">
      <Device x={s.phone.x} y={s.phone.y} k={s.phone.k} op={s.phone.op} name="Phone"><PhoneShell title="Scan" tabs={[]} overlay={<ScanScreens s={{...SUPPORT_BASE, scan: s.phone.scan}}/>}/></Device>
    </Layer>}
    {/* 10, 11 · the web Overview, edge to edge over the band (Live Oversight's board: components/remotion/OversightCut.jsx). The mobile film (the user, 2026-11-23: "first show a
        desktop with the dashboard view then morph it into something smaller that has what we need", "don't scroll down in mobile in dashboard since we have the vertical space";
        written, NOT looked at): the same page, whole and NOT scrolled, on a monitor for a second, then its smaller self, the card (SupportBoardCard.jsx: the same rows, their
        timers at the same second), by the film's clock: the real seconds since the page came (`cut.since`) */}
    {w.op > 0.001 && <Layer id="web" op={w.op}>{mobile
      ? <SupportBoardCard age={cut.since(t, cut.B.web)} time={w.overview.time}>
          <div className="iq2-report rc-lo-board" style={{left: 0, top: 0, width: BOARD.w, height: BOARD.h}}>
            <div className="iq2-report-page rc-lo-page" style={{height: BOARD.h}}><div className="iq-ol-page"><OverviewScene frame={{...w.overview, scroll: 0}} playing speed={1}/></div></div>
          </div>
        </SupportBoardCard>
      : <div className="iq2-report rc-lo-board" data-cut-part="Board" style={{left: 0, top: 0, width: BOARD.w, height: BOARD.h}}>
        <div className="iq2-report-page rc-lo-page" style={{height: BOARD.h}}><div className="iq-ol-page"><OverviewScene frame={w.overview} playing speed={1}/></div></div>
      </div>}
    </Layer>}
  </CutFrame>;
}
