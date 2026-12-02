'use client';
// Automated Certification, the Remotion cut: a Remotion composition (1600 x 900 drawn, scaled to the video's size) made of the section's own pieces, each set by
// lib/remotion/certificationCut.mjs as a function of the time (why it is told this way: the top of that file). Played on the All videos page by Remotion's Player
// (components/StoryboardRemotionCut.jsx) when automated-certification-v2's variation is the look `remotion`, and rendered to an MP4 by the Remotion project D:\Documents\Saas\videos
// (composition CE-Cut).
// Props (Remotion's input props): `words`, the words retyped ({key: text}, lib/remotion/cutWords.mjs: the cut is made from them, `makeCertificationCut`), `hide`, the key of the text being
// retyped, `layout` ('narrator': the same film with the narrator's voice).
// The frame, the title, the band, the cursor and the outlines are every cut's (components/remotion/CutParts.jsx); the cards, the names, the arrows and THE PHONE are the section films'
// (components/remotion/SectionParts.jsx). The art has NO TABLET (the user's comments of 2026-11-22: lib/remotion/certificationCut.mjs says them):
//   - the certificate (the section's own card, components/sections/CertificationStage.jsx `Certificate`), scaled from its corner by the clock
//   - the renewal mission it raises, UNDER it on Anna F's board, a purple arrow DOWN from the certificate to it with the date beside it
//   - that mission OPENED IN ANNA F'S PHONE at their right (`Device` round a PhoneShell, the section's Mission Details its `overlay` in a `.rc-sp-inphone` box, as wide as the
//     phone's screen: `IN_PHONE`), an arrow from the card to the phone; her face on the phone's island
//   - the web app's Certifications and People Certifications, each edge to edge over the band (the section's pages in their `bare` way: one piece, "Board", on the board All
//     storyboards). Certifications STAYS while the story goes on: the certificate's and Course A's states are its own rows' (`live`)
//   - ANNA F'S PHONE ON TOP OF CERTIFICATIONS, at its right: her Personal Board, where what is assigned again is posted (posted, closed, or left to wait: the timers by the clock),
//     a purple arrow from the row concerned to it (measured on the page: `RowArrow`)
// THE MOBILE FILM (the same film as a vertical picture: lib/remotion/mobileCore.mjs; the user, 2026-11-23; written, NOT looked at) is laid out for that picture HERE, in the mobile
// stage: one thing under the other, the two pages as their own smaller cards (`STACK`, `TALL`, `UNDER`, `vertical` below; components/remotion/CertificationCompact.jsx).
// Classes of its own: .rc-ce-* (components/remotion/CertificationCut.css); the mobile film's two cards: .rc-cem-*.
import {useLayoutEffect, useMemo, useRef} from 'react';
import {Img, useCurrentFrame, useVideoConfig} from 'remotion';
import {CutFrame, MobileBox} from './CutParts';
import {Arrow, ArrowDown, Card, Device, Layer, Name} from './SectionParts';
import {CEM, CertsCard, Compact, PeopleCard, cardBottom} from './CertificationCompact'; // (the mobile film's two dashboards)
import PhoneShell from '../PhoneShell';
import MissionChip from '../MissionChip';
import CertificationStage, {Certificate} from '../sections/CertificationStage';
import {BOARD, CERT, CHAIN, FACE, IN_PHONE, LESSON_DUE, OVER, PERSON, RENEW_MISSION, makeCertificationCut} from '@/lib/remotion/certificationCut.mjs';
import {CUT_W, clamp, mix, prog} from '@/lib/remotion/cutCore.mjs';
import {CARD, DEVICE, step} from '@/lib/remotion/sectionCore.mjs';
import {MOBILE, isMobile} from '@/lib/remotion/mobileCore.mjs';
import '../EfficiencyStoryDemo.css';       // (the films' shared pieces the sections' art leans on, as components/sections/SectionStage.jsx imports them)
import '../ImprovedQualityDemo.css';
import '../ImprovedQualityV2Demo.css';    // .iq2-report (the web window), .iq2-mission (the mission's panel)
import '../LiveOversightDemo.css';
import '../EfficiencyV2Demo.css';
import '../web/web.css';                  // .ow-* (the workspace)
import '../sections/sections.css';
import '../sections/sectionStyles';       // .sec-ac-* (the certificate, the dates, the two pages), .sec-pl-* (the pages' rows), .sec-tr-face
import './OversightCut.css';              // .rc-lo-board, .rc-lo-page: a web page edge to edge, no border, corners or shadow
import './CertificationCut.css';

const PURPLE = '#7b3cf0'; // (the arrows of the flows: components/sections/parts.jsx)

// ---- THE MOBILE FILM (a vertical picture, 1080 x 1920; the user, 2026-11-23: "a view that doesn't zoom in and zoom out whatsoever", "use the vertical space instead of just using
// the horizontal one, so that if a mission ... is on the right in the desktop version ... move it down", "all dashboard have a smaller version where we use vertical space more ...
// clean and clear", "first show a desktop with the dashboard view then morph it into something smaller that has what we need"; written, NOT looked at). The film is laid out in the
// MOBILE STAGE (`MobileBox`: x 370 to 1230, y 6 to 1106 of the film's px; the camera looks at that box and never moves), one thing under the other, each scene changing where it
// stands. THE PLAN IS THE HORIZONTAL FILM'S: the same seconds, words, beats and states (`vertical` only says again WHERE its pieces are); every number below is used only when the
// picture is the mobile one (`mobile`): the horizontal film is what it was.
//   1, 2     the certificate, 1.4 times its px (784 x 442), in the middle of the stage; then it goes up and the mission it raises pops UNDER it (its card 2.1 times the board's,
//            701 x 271, as Live Monitoring's cards), the arrow down and the date between them: `STACK`. (The horizontal film has them one under the other too, smaller.)
//   3        THE PHONE TAKES THE STAGE: the certificate and its mission fade where they stand and Anna F's phone pops in the middle of the stage, 1.3 times its px (521 x 1040);
//            the mission opens in it from its card: `TALL`. They are not kept beside it (the horizontal film glides them to the left, an arrow to the phone at their right):
//            the three do not fit at a good size at once, and the sentence is about what is done IN the mission ("show the one the sentence is about, fade the others out")
//   4 to 10  CERTIFICATIONS IS ITS CARD (CertificationCompact.jsx: the desktop first, on a monitor, then the card), at the stage's top, as tall as the stage. While her phone is
//            there the card is three rows (the certificate, Course A, then Course B or the ONE lesson that is reassigned: the rows under are folded away, THE CARD STAYS) and the
//            PHONE STANDS UNDER THE CARD (318 x 635), not on top of the page at its right, the purple arrow going DOWN from the card to it: `UNDER`. The phone gone, the card
//            has the stage's height again
//   11       THE LIST OF PEOPLE'S CERTIFICATES IS ITS CARD: the desktop first, then the card, thirteen rows, never scrolled (the horizontal page's list goes down)
const F = MOBILE.frame, MX = F.x + F.w / 2; // the mobile stage and its middle
// 1, 2 · the certificate (`k` times its px) over the mission it raises (`rk` times the board's), `drop` px between them for the arrow and the date: centered in the stage together
// (`top`); the certificate by itself first, in the stage's middle (`alone`). `from`, `to`: the arrow's ends; `whenX`, `whenY`: the date beside it; `nameY`: whose board, over the card
const STACK = (() => {
  const k = 1.4, rk = 2.1, drop = 170, cw = CERT.w * k, ch = CERT.h * k, rw = CARD.w * rk, rh = CARD.h * rk, top = F.y + (F.h - (ch + drop + rh)) / 2, cardY = top + ch + drop;
  return {k, rk, x: MX - cw / 2, alone: F.y + (F.h - ch) / 2, top, cardX: MX - rw / 2, cardY, from: top + ch + 16, to: cardY - 16, whenX: MX + 44, whenY: top + ch + drop / 2, nameY: cardY - 28};
})();
// 3 · the phone the mission opens in: the product's, `k` times its px, in the middle of the stage (30 px over it and under it)
const TALL = (() => { const k = 1.3; return {k, x: MX - (DEVICE.w * k) / 2, y: F.y + (F.h - DEVICE.h * k) / 2}; })();
// 5 to 7, 9, 10 · Anna F's phone UNDER the card: the card is `rows` rows then (it ends at `cardBottom(rows)`), 88 px for the arrow, the phone as tall as what is left of the
// stage (6 px under it). `from`, `to`: the arrow down, from under the card to over her face on the phone's island
const UNDER = (() => {
  const rows = 3, end = cardBottom(rows), y = end + 88, k = (F.y + F.h - 6 - y) / DEVICE.h;
  return {rows, k, x: MX - (DEVICE.w * k) / 2, y, from: end + 12, to: y + FACE.island * k - (FACE.size * k) / 2 - 8};
})();
// a dashboard's first second: the real page on a monitor for `hold` s, then it becomes the card in `morph` s (by the film's clock, from the beat the page comes at). The list's is
// shorter: the film outlines Anna F's row a second after the list comes, and that row has to be the card's by then
const INTRO = {certs: {hold: 0.9, morph: 0.6}, people: {hold: 0.7, morph: 0.5}};
// a phone of the plan (`at` {x, y, k}: where it is, popping about its middle; `base`: its place in the plan) put at `to` {x, y, k}, popping the same way; a face on its island
const phoneOn = (at, base, to) => { const g = at.k / base.k; return {x: to.x + (DEVICE.w * to.k * (1 - g)) / 2, y: to.y + (DEVICE.h * to.k * (1 - g)) / 2, k: to.k * g}; };
const faceOn = (f, p) => { const s = FACE.size * p.k; return {...f, x: p.x + (DEVICE.w * p.k - s) / 2, y: p.y + FACE.island * p.k - s / 2, s}; };
// The plan's state `s` at `t`, its pieces where the mobile film has them -> {chain, opened, over: the plan's own, placed again; rowsH: the room of the card's rows (all of the
// stage's height, or three rows while the phone stands under it: it folds just before the phone comes, `B.notify` to `B.phone`, and unfolds as the phone goes); focus: how far
// the course's other lessons are folded away (the second phone, for one lesson); ages: the film's seconds since each page came (the desktop first)}
function vertical(cut, t, s) {
  const B = cut.B, c = s.chain, o = s.opened, v = s.over, since = at => (cut.since ? cut.since(t, at) : t - at);
  const up = step(t, B.up), gone = clamp((t - B.open) / (B.pops - B.open)); // (the certificate goes up as the plan has it; it and its mission have gone when the phone pops, `B.pops`)
  const chain = {...c, op: c.op * (1 - gone),
    cert: {...c.cert, x: STACK.x, y: mix(STACK.alone, STACK.top, up), k: STACK.k},
    down: {...c.down, x: MX, from: STACK.from, to: STACK.to}, when: {...c.when, x: STACK.whenX, y: STACK.whenY}, name: {...c.name, x: STACK.cardX, y: STACK.nameY},
    card: c.card && {...c.card, x: STACK.cardX, y: STACK.cardY, k: STACK.rk}, link: {...c.link, op: 0}}; // (`link`: the arrow to a phone at their right: there is none, the phone takes their place)
  const p3 = phoneOn(o, CHAIN.phone, TALL), opened = {...o, ...p3, face: faceOn(o.face, p3)};
  const p5 = phoneOn(v, OVER, UNDER), over = {...v, ...p5, face: faceOn(v.face, p5)};
  const first = prog(t, B.notify, B.phone - B.notify) * (1 - prog(t, B.web2 + 0.3, 0.5)), second = prog(t, B.notify2, B.phone2 - B.notify2); // (the first phone has all but gone, 0.3 s into its fade, when the rows come back under the card; they are back before the cursor comes, a second after `B.web2`)
  return {chain, opened, over, rowsH: mix(CEM.full, UNDER.rows * CEM.row, clamp(first + second)), focus: second, ages: {certs: since(B.web), people: since(B.web3)}};
}

// ---- the certificate: the section's own card, in a box of its size scaled from its corner (`c` {x, y, k}); its parts name themselves (`named`: cert, cert-expires) ----
function Paper({c}) {
  return <div className="rc-ce-cert" data-cut-part="Certificate" style={{left: c.x, top: c.y, width: CERT.w, height: CERT.h, transform: `scale(${c.k.toFixed(4)})`}}>
    <Certificate badge={null} expired={!!c.expired} named/>
  </div>;
}
// ---- what is written BESIDE the arrow down: the date the mission is raised on, and under it why then: the section's own label, white on the dark; its left at `x`, its middle at `y` ----
function When({w, big = false}) { // (`big`: the mobile film's, in bigger letters: `.rc-ce-label.is-big`)
  return <div className={`sec-ac-label rc-ce-label is-side${big ? ' is-big' : ''}`} data-cut-part="Date" data-iq-target="when" style={{left: w.x, top: w.y, opacity: w.op}}><b>{w.date}</b><small>{w.note}</small></div>;
}
// ---- the purple arrow DOWN from the certificate to the mission it raises (the user, 2026-11-22: "arrow down to a mission"): `a` {x, from, to, op}, upright (SectionParts' `Arrow`
// is level) ----
function Down({a}) {
  const h = Math.max(24, a.to - a.from), W = 28, m = W / 2;
  return <svg className="rc-sp-arrow" data-cut-part="Arrow" viewBox={`0 0 ${W} ${h}`} style={{left: a.x - m, top: a.from, width: W, height: h, opacity: a.op}} fill="none" stroke={PURPLE} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={`M${m} 2V${h - 5}`} strokeWidth="3"/><path d={`M${m - 10} ${h - 21}L${m} ${h - 3}L${m + 10} ${h - 21}`} strokeWidth="4.5"/>
  </svg>;
}
// ---- the purple arrow from a row of Certifications to the phone over the page: it starts at the right of what is outlined in that row (`a.target`, MEASURED on the page each
// frame, so it is level with the row wherever the page's rows are) and ends at the phone's left edge (`a.to`: an x) ----
function RowArrow({a}) {
  const me = useRef(null);
  useLayoutEffect(() => {
    const svg = me.current, stage = svg?.closest('.rc-stage'), el = stage?.querySelector(a.target);
    if (!svg) return;
    if (!el) { svg.style.display = 'none'; return; }
    const S = stage.getBoundingClientRect(), k = S.width / CUT_W || 1, r = el.getBoundingClientRect();
    const x = (r.right - S.left) / k + 20, y = ((r.top + r.bottom) / 2 - S.top) / k, w = Math.max(24, a.to - x), H = 28, m = H / 2;
    svg.style.display = '';
    Object.assign(svg.style, {left: `${x.toFixed(1)}px`, top: `${(y - m).toFixed(1)}px`, width: `${w.toFixed(1)}px`, height: `${H}px`});
    svg.setAttribute('viewBox', `0 0 ${w.toFixed(1)} ${H}`);
    const [line, head] = svg.querySelectorAll('path');
    line.setAttribute('d', `M2 ${m}H${(w - 5).toFixed(1)}`);
    head.setAttribute('d', `M${(w - 21).toFixed(1)} ${m - 10}L${(w - 3).toFixed(1)} ${m}L${(w - 21).toFixed(1)} ${m + 10}`);
  });
  return <svg ref={me} className="rc-sp-arrow" data-cut-part="Arrow" fill="none" stroke={PURPLE} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{opacity: a.op}}><path strokeWidth="3"/><path strokeWidth="4.5"/></svg>;
}
// ---- whose phone it is: her face ON the phone, over its island (as Automated Coaching's and Reactive Training's are): `f` {x, y, s, name, src} ----
function Face({f, op = 1}) {
  return <div className="sec-tr-face rc-ce-face" data-cut-part={`Person ${f.name}`} style={{left: f.x, top: f.y, width: f.s, opacity: op < 1 ? op.toFixed(3) : undefined}}><Img className="adx-avatar" src={f.src} alt="" style={{width: f.s, height: f.s}}/></div>;
}

export default function CertificationCut({words = null, hide = null, layout = null}) { // (`layout`: the variation's; 'narrator': the same film with the narrator's voice)
  const frame = useCurrentFrame(), config = useVideoConfig(), {fps} = config, stage = useRef(null), mobile = isMobile(config); // (a portrait picture: the mobile film, lib/remotion/mobileCore.mjs)
  const cut = useMemo(() => makeCertificationCut(words ?? undefined, {layout}), [words, layout]), t = cut.planAt ? cut.planAt(frame / fps) : frame / fps;
  // (the mobile film: the plan's own state, its certificate, mission and phones placed in the mobile stage, one under the other: `vertical`; the horizontal film: the plan's, as it is)
  const s = cut.stateAt(t), mob = mobile ? vertical(cut, t, s) : null, c = mob ? mob.chain : s.chain, o = mob ? mob.opened : s.opened, w = s.certs, v = mob ? mob.over : s.over, p = s.people;
  return <CutFrame cut={cut} t={t} hide={hide} stage={stage}>
    {/* THE MOBILE FILM is laid out in the mobile stage: the camera looks at that box and never moves (the user, 2026-11-23: "a view that doesn't zoom in and zoom out whatsoever";
        written, NOT looked at) */}
    {mobile && <MobileBox/>}
    {/* 1 to 3 · the certificate (in the middle, then over what it raises), the arrow DOWN and the date beside it, the renewal mission on Anna F's board under it; then, at the left
        of the phone it opens in, an arrow from the card to that phone
        (the mobile film: the same, bigger, in the stage's middle; no arrow to a phone at their right: they fade as the phone pops where they stand) */}
    {c.op > 0.001 && <Layer id="chain" op={c.op}>
      {c.down.op > 0.001 && (mobile ? <ArrowDown a={{from: [c.down.x, c.down.from], to: [c.down.x, c.down.to], op: c.down.op}} s={1.7}/> : <Down a={c.down}/>)}
      {c.link.op > 0.001 && <Arrow a={c.link}/>}
      <Paper c={c.cert}/>
      {c.when.op > 0.001 && <When w={c.when} big={mobile}/>}
      {c.name.op > 0.001 && (mobile ? <span className="rc-sp-name rc-ce-name-big" data-cut-part="Board name" style={{left: c.name.x, top: c.name.y, opacity: c.name.op}}>{c.name.text}</span>
        : <Name x={c.name.x} y={c.name.y} op={c.name.op} text={c.name.text} part="Board name"/>)}
      {c.card && <Card c={c.card} name={`Mission ${c.card.mission.title}`}/>}
    </Layer>}
    {/* 3 · the mission, opened in Anna F's phone (the user, 2026-11-22: "open mission down the pop into a phone"): the section's Mission Details inside the product's phone, as wide
        as its screen, opening from its card; the cursor presses Add document in it. Her face on its island */}
    {o.op > 0.001 && <Layer id="opened">
      <Device x={o.x} y={o.y} k={o.k} op={o.op} name={`Phone ${PERSON.name}`}>
        <PhoneShell title="Personal Board" tabs={[{label: 'Open - 1', active: true}, {label: 'Claimed - 0'}, {label: 'Closed - 0'}]}
          overlay={<div className="rc-sp-inphone"><CertificationStage state={{view: 'phone', cut: true, doc: o.doc, expand: o.expand, timer: o.timer, place: IN_PHONE, mission: RENEW_MISSION}}/></div>}/>
      </Device>
      <Face f={o.face} op={o.op}/>
    </Layer>}
    {/* 4 to 10 · Certifications, edge to edge over the band: the certificate opening to its courses, Course A to its lessons; it STAYS, the certificate's and Course A's states in
        their own rows (`live`) */}
    {/* (THE MOBILE FILM: the page is its card, CertificationCompact.jsx: the user, 2026-11-23, "all dashboard have a smaller version where we use vertical space more ... clean
        and clear", "first show a desktop with the dashboard view then morph it into something smaller that has what we need"; written, NOT looked at. The real page first, on a
        monitor (`desk`: the very page of the horizontal film), then the card: the same rows, the columns the film outlines, what it presses and outlines under the same names.
        The card is BEFORE the desktop in the page. While the phone stands under it the card's rows have less room, `rowsH`, and the course's other lessons fold away, `focus`) */}
    {w.op > 0.001 && <Layer id="certs" op={w.op}>
      {mobile ? <Compact age={mob.ages.certs} intro={INTRO.certs} desk={<CertificationStage state={{view: 'certs', level: w.level, openB: w.openB, live: w.live}} bare={BOARD}/>}>
        {q => <CertsCard q={q} level={w.level} live={w.live} focus={mob.focus} keep={LESSON_DUE.id} rowsH={mob.rowsH}/>}
      </Compact> : <CertificationStage state={{view: 'certs', level: w.level, openB: w.openB, live: w.live}} bare={BOARD}/>}
    </Layer>}
    {/* 5 to 7, 9, 10 · Anna F's phone ON TOP OF THE PAGE, at its right ("open phone on top of dashboard"): the page a little darker under it, the arrow from the row concerned,
        her Personal Board with what is posted to it (a card says its id: post-<lesson>), her face on its island
        (THE MOBILE FILM: the phone stands UNDER the card, which stays, the two sharing the stage's height; no shade, nothing is under the phone; the purple arrow goes DOWN from
        the card to it: the user, 2026-11-23, "if a mission ... is on the right in the desktop version ... move it down"; written, NOT looked at) */}
    {v.op > 0.001 && <Layer id="over" className="rc-ce-over">
      {mobile ? null : <i className="rc-ce-shade" data-cut-part="Phone shade" style={{opacity: v.shade.toFixed(3)}}/>}
      {v.link.op > 0.001 && (mobile ? <ArrowDown a={{from: [MX, UNDER.from], to: [MX, UNDER.to], op: v.link.op}} s={1.5}/> : <RowArrow a={v.link}/>)}
      <Device x={v.x} y={v.y} k={v.k} op={v.op} name={`Phone ${PERSON.name}`}>
        <PhoneShell title="Personal Board" tabs={v.tabs}>
          {v.cards.map(m => <div key={m.id} className="es-phone-mission sec-phone-card rc-ce-post" data-iq-target={m.id} style={{opacity: Math.min(1, m.pop * 1.6), transform: `scale(${(0.86 + 0.14 * m.pop).toFixed(4)})`, '--rc-pop': m.pillPop}}>
            <MissionChip kind={m.kind} points={m.points} title={m.title} who={m.who ?? undefined} avatar={m.avatar ?? undefined} date={m.date} time="08:00 AM" showExec={m.exec != null} execTime={m.exec ?? undefined} pillTime={m.pill} pillClass={`chip--${m.tone}`}/>
          </div>)}
        </PhoneShell>
      </Device>
      <Face f={v.face} op={v.op}/>
    </Layer>}
    {/* 11, 12 · People Certifications, edge to edge over the band, its list going down */}
    {/* (THE MOBILE FILM: the list is its card, the desktop first; it is not scrolled: the user, 2026-11-23, "don't scroll down in mobile in dashboard since we have the vertical
        space"; written, NOT looked at) */}
    {p.op > 0.001 && <Layer id="people" op={p.op}>
      {mobile ? <Compact age={mob.ages.people} intro={INTRO.people} desk={<CertificationStage state={{view: 'web', scroll: p.scroll}} bare={BOARD}/>}>
        {q => <PeopleCard q={q}/>}
      </Compact> : <CertificationStage state={{view: 'web', scroll: p.scroll}} bare={BOARD}/>}
    </Layer>}
  </CutFrame>;
}
