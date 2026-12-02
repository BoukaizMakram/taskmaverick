'use client';
// Mass Broadcasting, the Remotion cut: a Remotion composition (1600 x 900 drawn, scaled to the video's size) made of the product's own pieces, each set by
// lib/remotion/broadcastCut.mjs as a function of the time (why it is told this way: the top of that file). Played on the All videos page by Remotion's Player
// (components/StoryboardRemotionCut.jsx) when mass-broadcasting-v2's variation is a Remotion cut, and rendered to an MP4 by the Remotion project D:\Documents\Saas\videos
// (composition MB-Cut, MB-Cut-Narrator).
// Props (Remotion's input props): `words`, the words retyped ({key: text}, lib/remotion/cutWords.mjs: the cut is made from them, `makeBroadcastCut`), `hide`, the key of the text
// being retyped, `layout` (the variation's; 'narrator': the same film with the narrator's voice).
// The frame, the title, the band, the cursor and the outlines of single things are every cut's (components/remotion/CutParts.jsx); the cards, the names, the level arrow, THE PHONE
// and the mission paged in it are the section films' (components/remotion/SectionParts.jsx). The art has NO TABLET:
//   - the announcement's card and its five copies, each person a FACE AT THE RIGHT OF ITS CARD (`Face`), purple lines from the one card to the five (`Elbow`)
//   - Carla M's copy opened INSIDE HER PHONE (`Device` round a PhoneShell: her Personal Board, then `LessonMission` over it: Claim, the document, the video, the quiz); her face
//     goes from her card's right to the phone's island and back
//   - the Confirmation Delay ticket the two late copies raise, in the phone's place, a line from each of the two to it
//   - the web app's Overview › Personal Board edge to edge over the band (components/sections/BroadcastStage.jsx in its `bare` way), the FILM'S OWN ROWS
//     (lib/remotion/broadcastCut.mjs `broadcastRows`: every person collapsed, then ONE opened, her announcements in steps of three: the user, 2026-11-23) as they are at that
//     second (MonitoringStage `runRows`: every timer a second a second). What is done on the page as it is drawn is every dashboard's (components/remotion/BoardParts.jsx;
//     lib/remotion/boardCore.mjs says the way): the opened person's rows unfold (`RowsFold`), the list goes down three rows between two columns (`ListScroll`), a column's
//     three announcements are outlined as a VERTICAL block with its title (`BoardMarks`)
// Classes of its own: .rc-mb-* (components/remotion/BroadcastCut.css).
import {useMemo, useRef} from 'react';
import {Img, useCurrentFrame, useVideoConfig} from 'remotion';
import {CutFrame, MobileBox} from './CutParts';
import {Arrow, ArrowDown, Card, Device, Layer, LessonMission, Name} from './SectionParts';
import {BoardMarks, ListScroll, RowsFold} from './BoardParts';
import {CompactBoardContext, useCompactBoard} from './CompactBoard'; // (the mobile film's board: when it is introduced, `BoardFrom`)
import PhoneShell from '../PhoneShell';
import MissionChip from '../MissionChip';
import BroadcastStage from '../sections/BroadcastStage';
import {runRows} from '../sections/MonitoringStage';
import {BOARD, FACE_ON, LATE, PEOPLE, TREE, broadcastRows, makeBroadcastCut} from '@/lib/remotion/broadcastCut.mjs';
import {POP, clamp, mix, prog} from '@/lib/remotion/cutCore.mjs';
import {CARD, DEVICE, XF} from '@/lib/remotion/sectionCore.mjs';
import {MOBILE, isMobile} from '@/lib/remotion/mobileCore.mjs';
import '../EfficiencyStoryDemo.css';       // (the films' shared pieces the sections' art leans on, as components/sections/SectionStage.jsx imports them)
import '../ImprovedQualityDemo.css';
import '../ImprovedQualityV2Demo.css';     // .iq2-report (the web window)
import '../LiveOversightDemo.css';         // .iq-ow-*, .iq-ol-page (the Overview)
import '../EfficiencyV2Demo.css';
import '../web/web.css';                   // .ow-* (the workspace)
import '../sections/sections.css';
import '../sections/sectionStyles';        // .sec-lm-* (the Overview's board), .sec-tr-face
import './OversightCut.css';               // .rc-lo-board, .rc-lo-page: the page edge to edge, no border, corners or shadow
import './BroadcastCut.css';

const PURPLE = '#7b3cf0'; // (the arrows of the flows: components/sections/parts.jsx)

// ---- a purple line out of a card to what it goes to, drawn like a trim path (`p`: how far), its head once it is there: level when the two are, else along `via` (an x: the
// bus the lines share), then up or down, then in. Its own svg, the picture's size (a piece of its own on the board All storyboards): `l` {from: [x, y], via, to: [x, y], p} ----
function Elbow({l}) {
  const [x1, y1] = l.from, [x2, y2] = l.to, r = n => Math.round(n * 100) / 100, p = clamp(l.p ?? 1);
  const d = Math.abs(y1 - y2) < 1 ? `M${r(x1)} ${r(y1)}H${r(x2)}` : `M${r(x1)} ${r(y1)}H${r(l.via)}V${r(y2)}H${r(x2)}`;
  return <svg className="rc-mb-lines" data-cut-part="Arrow" viewBox="0 0 1600 900" fill="none" stroke={PURPLE} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={d} pathLength="1" strokeDasharray="1" strokeDashoffset={(1 - p).toFixed(4)} strokeWidth="3"/>
    {p > 0.96 && <path d={`M${r(x2 - 18)} ${r(y2 - 10)}L${r(x2)} ${r(y2)}L${r(x2 - 18)} ${r(y2 + 10)}`} strokeWidth="4.5" opacity={((p - 0.96) / 0.04).toFixed(3)}/>}
  </svg>;
}

// ---- a mission's person, AT THE RIGHT OF ITS CARD (the user, 2026-11-20, of Reactive Training's film: "put avatar on the right of the missions"): the avatar's own picture,
// `s` px, its top left at x, y, its name under it (`label`: how much the name is seen: none while the face is on a phone's island); it pops with its card (`pop`) ----
function Face({f}) {
  const pop = clamp(f.pop ?? 1), label = f.label ?? 1;
  return <div className="sec-tr-face rc-mb-face" data-cut-part={`Person ${f.name}`} style={{left: f.x, top: f.y, width: f.s, opacity: clamp(pop / 0.6).toFixed(3), transform: pop < 1 ? `scale(${mix(0.6, 1, POP(pop)).toFixed(4)})` : undefined}}>
    <Img className="adx-avatar" src={f.src} alt="" style={{width: f.s, height: f.s}}/>
    <b style={label < 1 ? {opacity: label.toFixed(3)} : undefined}>{f.name}</b>
  </div>;
}

// ---- THE MOBILE FILM (a vertical picture; the user, 2026-11-23, of the vertical films: "when you go to a different scene, it's like you zoom in on something, then you zoom out,
// then you move left ... I don't want that ... a view that doesn't zoom in and zoom out whatsoever ... use the vertical space instead of just using the horizontal one, so that if a
// mission ... is on the right in the desktop version ... move it down", "the drawer setup on top, then the tickets on the bottom", and "when avatars are on the right of the mission
// like in screenshot, put them on top to use space"; written, NOT looked at). The film is laid out in the mobile stage (`MobileBox`: the camera looks at that box, 860 x 1100 at
// 370, 6, and never moves). The plan is the horizontal film's, untouched: the same seconds, words, voice, cards and timers; only WHERE things are is said here (`MB`, film px):
//   1    the announcement at the TOP of the stage (2.1 times the board's, 701 x 271, "From Maria L" over it), where it stays; its five copies UNDER it, two a row with the trunk of
//        the purple lines going DOWN between them, the fifth in the middle under the trunk (1.14 times the board's, 381 x 147: five one under the other would be 300 px wide); each
//        copy's person OVER its card in one line, avatar + name (`FaceOver`), never at its right
//   1-3  the cursor presses Carla M's copy: the tree FADES WHERE IT IS and her phone takes the stage (1.3 times its own px: 521 x 1040), her face going from over her card to
//        its island; nothing glides to a side and there is no arrow from her copy to the phone (the copy is under the phone). The phone gone, the tree comes back where it was
//   4    the two late copies alone, side by side at the top with their people over them (the rest of the tree fades out first: a ticket big enough to be read does not fit under
//        five copies), their timers running to red; the Confirmation Delay ticket pops UNDER them (2.3 times the board's, 768 x 534), an arrow going DOWN from each to it,
//        "To Maria L" between the arrows
//   5-8  the Personal Board is its smaller self (components/remotion/CompactBoard.jsx, by itself), introduced when it comes in (`BoardFrom`)
// Every number: the stage is x 370..1230, y 6..1106. The tree: x 371..1229, y 61 (the sender's name) to 1052; the phone: x 539..1061, y 36..1076; the late view: x 379..1221,
// y 129 (the faces) to 987.
const MB = (() => {
  const F = MOBILE.frame, mid = F.x + F.w / 2, n = PEOPLE.length, rows = Math.ceil(n / 2);
  const over = {s: 46, h: 58, gap: 4};                              // a person over a card: the avatar's size, the room the line takes over the card, how far under that room's top it starts
  const ak = 2.1, aw = CARD.w * ak, ah = CARD.h * ak;               // the announcement (Live Monitoring's lesson card in the mobile film is 2.1 too)
  const gap = 96, ck = 1.14, cw = CARD.w * ck, ch = CARD.h * ck;    // the copies: two columns `gap` px apart (the trunk and its two arrowheads are in that room)
  const label = 47, lead = over.h + 26, pitch = ch + over.h + 16;   // the sender's name over the announcement; from the announcement's bottom to the first row; from a row to the next
  const ay = F.y + (F.h - (label + ah + lead + (rows - 1) * pitch + ch)) / 2 + label; // the whole centered in the stage's height
  const row = r => ay + ah + lead + r * pitch;
  // copy `i`: left then right of the trunk, row after row; an odd last one in the middle, under the trunk (`side`: -1 at the trunk's left, 1 at its right, 0 under it)
  const at = i => (n % 2 && i === n - 1 ? {x: mid - cw / 2, y: row(i >> 1), side: 0} : {x: i % 2 ? mid + gap / 2 : mid - gap / 2 - cw, y: row(i >> 1), side: i % 2 ? 1 : -1});
  const pk = 1.3, pw = DEVICE.w * pk, ph = DEVICE.h * pk;           // the phone: the stage's height less 30 px over and under it
  const lk = 1.2, lw = CARD.w * lk, lh = CARD.h * lk, lgap = 40;    // the two late copies, side by side
  const tk = 2.3, tw = CARD.w * tk, th = CARD.ticket * tk, drop = 116; // the ticket under them; the room between them and it (the arrows, the name it is sent to)
  const ly = F.y + (F.h - (over.h + lh + drop + th)) / 2 + over.h;
  return {mid, over, pad: 12,
    ann: {x: mid - aw / 2, y: ay, k: ak, w: aw, h: ah}, copy: {k: ck, w: cw, h: ch, at},
    phone: {x: mid - pw / 2, y: F.y + (F.h - ph) / 2, k: pk, w: pw, h: ph},
    late: {k: lk, w: lw, h: lh, y: ly, x: j => (j ? mid + lgap / 2 : mid - lgap / 2 - lw)},
    ticket: {x: mid - tw / 2, y: ly + lh + drop, k: tk, w: tw, h: th}};
})();
// a purple line of the mobile film, drawn like a trim path (`p`: how far), its head once it is there: straight DOWN when `to` is under `from`, else down the trunk to `to`'s
// height then in to it. Bigger than the horizontal film's (the cards are). Its own svg, in stage px (it is drawn past the picture's 900 px: the svg does not cut)
function Stem({from, to, p = 1}) {
  const [x1, y1] = from, [x2, y2] = to, r = v => Math.round(v * 100) / 100, q = clamp(p), L = 24, W = 13, down = Math.abs(x2 - x1) < 1, s = Math.sign(x2 - x1);
  const d = down ? `M${r(x1)} ${r(y1)}V${r(y2)}` : `M${r(x1)} ${r(y1)}V${r(y2)}H${r(x2)}`;
  const head = down ? `M${r(x2 - W)} ${r(y2 - L)}L${r(x2)} ${r(y2)}L${r(x2 + W)} ${r(y2 - L)}` : `M${r(x2 - s * L)} ${r(y2 - W)}L${r(x2)} ${r(y2)}L${r(x2 - s * L)} ${r(y2 + W)}`;
  return <svg className="rc-mb-lines" data-cut-part="Arrow" viewBox="0 0 1600 900" fill="none" stroke={PURPLE} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={d} pathLength="1" strokeDasharray="1" strokeDashoffset={(1 - q).toFixed(4)} strokeWidth="4"/>
    {q > 0.96 && <path d={head} strokeWidth="6" opacity={((q - 0.96) / 0.04).toFixed(3)}/>}
  </svg>;
}
// a mission's person in the mobile film: OVER ITS CARD, the avatar and the name side by side in one line (`.rc-mb-face.is-over`), its left at the card's left; `f` as `Face`'s
// (x, y: the line's top left; s: the avatar; `label`: how much the name is seen), `op`: how much of it is seen
function FaceOver({f, op = 1}) {
  const pop = clamp(f.pop ?? 1), label = f.label ?? 1;
  return <div className="sec-tr-face rc-mb-face is-over" data-cut-part={`Person ${f.name}`} style={{left: f.x, top: f.y, width: f.s, opacity: (op * clamp(pop / 0.6)).toFixed(3), transform: pop < 1 ? `scale(${mix(0.6, 1, POP(pop)).toFixed(4)})` : undefined}}>
    <Img className="adx-avatar" src={f.src} alt="" style={{width: f.s, height: f.s}}/>
    <b style={label < 1 ? {opacity: label.toFixed(3)} : undefined}>{f.name}</b>
  </div>;
}
// The tree in the mobile film (what `MB` says, by the film's clock): the plan's own cards, timers, pops and lines' progress, at the mobile places.
//   `dev`     the phone as it is at this second (where the opener's face goes: its island)
//   `opener`  the name of the person whose copy is opened in the phone: her face is not in the tree's group, which fades while she goes to the phone
// The tree's group stays in the page, unseen, while the phone is there: the cursor glides from her copy to the phone's Claim, and where it comes from is measured each picture.
function TreeMobile({cut, t, tr, dev, opener}) {
  const B = cut.B, a = tr.announcement, O = MB.over, confirm = cut.captions.find(c => c.id === 'confirm');
  // the phone's time: the tree goes once her copy is seen pressed, and is gone as the phone pops; it comes back as the phone goes
  const inPhone = prog(t, B.openCopy + 0.1, B.pops - B.openCopy - 0.1) * (1 - prog(t, B.phoneOut, XF));
  // the late copies' time: once the outlines of the closed copies have gone (their words going), the tree fades out and the two late copies come in at the top, before the
  // words about them are written (their timers run to red from there)
  const swap = (confirm ? confirm.until : B.closedMark + 0.7) + 0.15, gone = prog(t, swap, XF), lateOp = prog(t, swap + XF / 2, XF), treeOp = (1 - inPhone) * (1 - gone);
  const nth = id => PEOPLE.findIndex(p => p.id === id), over = (x, y) => ({x, y: y - O.h + O.gap, s: O.s}), y0 = MB.ann.y + MB.ann.h + MB.pad;
  const her = tr.faces.find(f => f.name === opener) ?? null;
  return <>
    {gone < 0.999 && <div className="rc-mb-sub" style={{opacity: treeOp.toFixed(3)}}>
      {tr.feeds.map(l => { const p = MB.copy.at(nth(l.id.slice(3))); return <Stem key={l.id} from={[MB.mid, y0]} to={p.side ? [p.side < 0 ? p.x + MB.copy.w + MB.pad : p.x - MB.pad, p.y + MB.copy.h / 2] : [MB.mid, p.y - MB.pad]} p={l.p}/>; })}
      <div className="rc-mb-up" style={{left: MB.ann.x, top: MB.ann.y - 30, transform: 'translateY(-50%) scale(1.5)', transformOrigin: '0 50%'}}><Name x={0} y={0} text={tr.from.text} part="Sender name"/></div>
      <Card c={{...a, x: MB.ann.x, y: MB.ann.y, k: MB.ann.k}} name={`Announcement ${a.mission.title}`}/>
      {tr.copies.map(c => { const p = MB.copy.at(nth(c.id.slice(5))); return <Card key={c.id} c={{...c, x: p.x, y: p.y, k: MB.copy.k}} name={`Copy ${c.name}`} pill={c.pill}/>; })}
      {tr.faces.filter(f => f.name !== opener).map(f => { const p = MB.copy.at(nth(f.id)); return <FaceOver key={f.id} f={{...f, ...over(p.x, p.y)}}/>; })}
    </div>}
    {/* her face: over her card, then on the phone's island while her copy is open in it (its name is not seen there), and back */}
    {her && gone < 0.999 && (() => {
      const f = 1 - (her.label ?? 1), p = MB.copy.at(nth(her.id)), from = over(p.x, p.y), s = FACE_ON.size * dev.k, to = {x: dev.x + (DEVICE.w * dev.k - s) / 2, y: dev.y + FACE_ON.island * dev.k - s / 2, s};
      return <FaceOver f={{...her, x: mix(from.x, to.x, f), y: mix(from.y, to.y, f), s: mix(from.s, to.s, f)}} op={1 - gone}/>;
    })()}
    {/* 4 · the two late copies at the top, their people over them; the ticket they raise UNDER them, an arrow down from each; who it is sent to, between the arrows */}
    {lateOp > 0.001 && <div className="rc-mb-sub" style={{opacity: lateOp.toFixed(3)}}>
      {tr.delays.map(l => { const x = MB.late.x(LATE.indexOf(l.id.slice(5))) + MB.late.w / 2; return <ArrowDown key={l.id} a={{from: [x, MB.late.y + MB.late.h + 14], to: [x, MB.ticket.y - 14], op: clamp(l.p)}} s={1.7}/>; })}
      {LATE.map((id, j) => { const c = tr.copies.find(x => x.id === `copy-${id}`); return c ? <Card key={c.id} c={{...c, x: MB.late.x(j), y: MB.late.y, k: MB.late.k}} name={`Copy ${c.name}`} pill={c.pill}/> : null; })}
      {tr.ticket && <Card c={{...tr.ticket, x: MB.ticket.x, y: MB.ticket.y, k: MB.ticket.k}} name={tr.ticket.mission.title}/>}
      {tr.to.op > 0.001 && <div className="rc-mb-up" style={{left: MB.mid, top: MB.ticket.y - 44, transform: 'translate(-50%, -50%) scale(1.5)'}}><Name x={0} y={0} op={tr.to.op} text={tr.to.text} part="Sender name" tone="ticket"/></div>}
      {LATE.map((id, j) => { const f = tr.faces.find(x => x.id === id); return f ? <FaceOver key={id} f={{...f, ...over(MB.late.x(j), MB.late.y)}}/> : null; })}
    </div>}
  </>;
}
// THE MOBILE FILM'S BOARD IS INTRODUCED WHEN IT COMES IN (written, NOT looked at). The board's smaller self is the desktop for a second, then the card (CompactBoard.jsx `age`).
// The films' mobile frame counts that from the sentence in which the film first outlines something on its board: here "Which announcements are still open", 4.7 s after the
// board came. But the cursor opens Anna Fischer BEFORE that (the sentence "Dashboards can monitor every announcement, live"), on a card that would not be laid out yet: its
// target would have no place and the hand would fly out of the picture. So this film says when its board is introduced: `at`, the second it comes in (`B.web`), `lead` s
// sooner: the cursor sets off for her name 0.99 s after the board comes, the very moment a card introduced at `B.web` would start to be there; with 0.15 s of lead the card
// is laid out four pictures before the hand is seen. So: the desktop for 0.85 s, the card whole 1.45 s in, the press on her name 2.3 s in (the film's real seconds).
// Everything else of the frame's board is kept (its columns, the film's second).
function BoardFrom({cut, t, at, lead = 0, children}) {
  const board = useCompactBoard();
  const value = useMemo(() => (board ? {...board, age: (cut.since ? cut.since(t, at) : t - at) + lead} : null), [board, cut, t, at, lead]);
  return value ? <CompactBoardContext.Provider value={value}>{children}</CompactBoardContext.Provider> : children;
}

export default function BroadcastCut({words = null, hide = null, layout = null}) { // (`layout`: the variation's; 'narrator': the same film with the narrator's voice)
  const frame = useCurrentFrame(), config = useVideoConfig(), {fps} = config, stage = useRef(null), mobile = isMobile(config); // (a portrait picture: the mobile film, lib/remotion/mobileCore.mjs)
  const cut = useMemo(() => makeBroadcastCut(words ?? undefined, {layout}), [words, layout]), t = cut.planAt ? cut.planAt(frame / fps) : frame / fps;
  const s = cut.stateAt(t), tr = s.tree, ph = s.phone, pg = s.page, a = tr.announcement;
  // the board's rows at this second: they change with the whole seconds and with the person that is opened, not with every picture
  const rows = useMemo(() => runRows(broadcastRows(pg.opened), {elapsed: pg.elapsed}), [pg.elapsed, pg.opened]);
  // (the mobile film: the phone takes the stage, in its middle; it pops as the plan's does: `g`, how far it has grown, from the plan's own phone. The horizontal film: the plan's place)
  const dev = mobile ? (() => { const g = ph.k / TREE.phone.k, P = MB.phone; return {x: P.x + (P.w * (1 - g)) / 2, y: P.y + (P.h * (1 - g)) / 2, k: P.k * g}; })() : ph;
  return <CutFrame cut={cut} t={t} hide={hide} stage={stage} over={<BoardMarks cut={cut} t={t} stage={stage}/>}>
    {mobile && <MobileBox/>}
    {/* 1 to 4 · the tree: the announcement (who it is from over it), the lines from it to the five copies, the copies, each one's face at its right; the arrow from the copy that
        is opened to its phone; then the lines from the two late copies to the ticket they raise for the sender (the mobile film: `TreeMobile`, one thing under the other) */}
    {tr.op > 0.001 && <Layer id="tree" op={tr.op}>
      {mobile ? <TreeMobile cut={cut} t={t} tr={tr} dev={dev} opener={ph.name}/> : <>
      {tr.feeds.map(l => <Elbow key={l.id} l={l}/>)}
      {tr.delays.map(l => <Elbow key={l.id} l={l}/>)}
      {tr.link.op > 0.001 && <Arrow a={tr.link}/>}
      <Name x={tr.from.x} y={tr.from.y} text={tr.from.text} part="Sender name"/>
      <Card c={a} name={`Announcement ${a.mission.title}`}/>
      {tr.copies.map(c => <Card key={c.id} c={c} name={`Copy ${c.name}`} pill={c.pill}/>)}
      {tr.ticket && <Card c={tr.ticket} name={tr.ticket.mission.title}/>}
      {tr.to.op > 0.001 && <Name x={tr.to.x} y={tr.to.y} op={tr.to.op} text={tr.to.text} part="Sender name" tone="ticket"/>}
      {tr.faces.map(f => <Face key={f.id} f={f}/>)}
      </>}
    </Layer>}
    {/* 1 to 3 · the phone her copy is opened in: her Personal Board with the announcement on it, then the announcement opened over it (the mission is INSIDE the phone, paged as
        the real software pages a Media mission). A phone, with all that is in it, is one piece on the board All storyboards */}
    {ph.op > 0.001 && <Layer id="phone">
      <Device x={dev.x} y={dev.y} k={dev.k} op={ph.op} name={`Phone ${ph.name}`}>
        <PhoneShell title="Personal Board" tabs={ph.tabs} overlay={ph.mission ? <LessonMission m={ph.mission}/> : null}>
          {ph.card && <div className="es-phone-mission sec-phone-card"><MissionChip kind="Media" points={null} title={ph.card.title} date="10-20-26" time="09:00 AM" pillTime={ph.card.pill}/></div>}
        </PhoneShell>
      </Device>
    </Layer>}
    {/* 5 to 8 · the Personal Board, edge to edge over the band; it stays while its rows are outlined (on the board All storyboards the page is one piece, "Board"). The mobile
        film: its smaller self (CompactBoard), introduced when it comes in (`BoardFrom`) */}
    {pg.op > 0.001 && <div className="rc-mb-page" data-rc-layer="page">
      {mobile
        ? <BoardFrom cut={cut} t={t} at={cut.B.web} lead={0.15}><BroadcastStage state={{view: 'web'}} bare={{...BOARD, op: pg.op}} rows={rows}/></BoardFrom>
        : <BroadcastStage state={{view: 'web'}} bare={{...BOARD, op: pg.op}} rows={rows}/>}
      <RowsFold open={pg.fold.open} rows={pg.fold.rows}/>
      <ListScroll scroll={pg.scroll}/>
    </div>}
  </CutFrame>;
}
