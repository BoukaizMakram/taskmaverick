'use client';
// Reactive Training, the Remotion cut: a Remotion composition (1600 x 900 drawn, scaled to the video's size) made of the section's own pieces, each set by lib/remotion/reactiveCut.mjs as a
// function of the time (why it is told this way: the top of that file). Played on the All videos page by Remotion's Player (components/StoryboardRemotionCut.jsx) when
// reactive-training-v2's variation is the look `remotion` (or `remotion-narrator`: the same film, a narrator's voice, `layout`), and rendered to an MP4 by the Remotion project
// D:\Documents\Saas\videos (composition RT-Cut, src/rtcut/RTCut.jsx).
// Props (Remotion's input props): `words`, the words retyped ({key: text}, lib/remotion/cutWords.mjs: the cut is made from them, `makeReactiveCut`), `hide`, the key of the text being retyped.
// The frame, the title, the words, the cursor and the outlines are every cut's (components/remotion/CutParts.jsx); the layer, the cards, THE PHONE and the lesson paged in it are the
// section films' (SectionParts.jsx). The art has NO TABLET and is ONE tree the camera goes over:
//   - the audit INSIDE THE PRODUCT'S PHONE (`Device` round a PhoneShell, the audit's panel its `overlay`; the user, 2026-11-19: "change the phone same way in reactive training": the
//     phone of Automated Coaching's film, big at the left, the words at its right), still open, and the lessons it triggers at its right with purple arrows: the first Fail's,
//     posted to TWO people, a card each, one under the other and then a pile; the second Fail's TWO cards, under them (the user, 2026-11-23, two pins on Variation 4: "show two
//     missions per answer", "show two missions here too"; they were three and then one, from "show three missions per answer ... so 3 then maybe 1" of 2026-11-20; written,
//     NOT looked at). A MISSION'S PERSON IS A FACE AT THE RIGHT OF ITS CARD ("put avatar on the right of the missions")
//   - the lesson of the second Fail's first card (Leo T's), opened INSIDE the same phone over the audit and paged as the real software pages a Media mission
//     (`LessonMission`): Claim, "1/2", the written notice, "2/2 Quiz"; its person's face goes from the card's right to the phone's island
//   - the camera pans to the right to the survey, in Dan K's phone, and the lesson it triggers, his face at its right
// The panels are the section's own (components/sections/ReactiveStage.jsx), made as wide as the phone's screen (`INSIDE`).
// What this file measures on the panels (where a Fail is, how far the window is scrolled) it measures from the picture, as the Rider and the list of Precision Planning do, so a lesson's
// arrow starts at the answer that triggers it and the card it goes to stands level with it. Classes of its own: .rc-rt-* (components/remotion/ReactiveCut.css).
// THE MOBILE FILM (a vertical picture) IS LAID OUT IN THE MOBILE STAGE, ONE THING UNDER THE OTHER: `MobileTree`, at the end of this file (the user, 2026-11-23: "a view that
// doesn't zoom in and zoom out whatsoever", "if a mission ... is on the right in the desktop version ... move it down"; written, NOT looked at). `Tree` is the horizontal film's.
import {useLayoutEffect, useMemo, useRef, useState} from 'react';
import {Img, useCurrentFrame, useVideoConfig} from 'remotion';
import {CutFrame, MobileBox} from './CutParts';
import {Card, Device, Layer, LessonMission, PanelScroll} from './SectionParts';
import {AnswerArrow} from './MobilePhoneStack';
import {PHONE_STACK, onIsland, reactiveMobile} from './phoneStackMobile.mjs';
import PhoneShell from '../PhoneShell';
import {AVATAR} from '../sections/parts';
import {AuditPanel, REACTIVE_BASE, SurveyPanel} from '../sections/ReactiveStage';
import {CUT_W, POP, clamp, clock, mix, prog} from '@/lib/remotion/cutCore.mjs';
import {isMobile} from '@/lib/remotion/mobileCore.mjs';
import {DEVICE} from '@/lib/remotion/sectionCore.mjs';
import {INSIDE, PHONE, TREE as T, makeReactiveCut} from '@/lib/remotion/reactiveCut.mjs';
import '../EfficiencyStoryDemo.css';       // (the films' shared pieces the sections' art leans on, as components/sections/SectionStage.jsx imports them)
import '../ImprovedQualityDemo.css';
import '../ImprovedQualityV2Demo.css';
import '../LiveOversightDemo.css';
import '../EfficiencyV2Demo.css';
import '../web/web.css';
import '../sections/sections.css';
import '../sections/sectionStyles';
import './ReactiveCut.css';

const PURPLE = '#7b3cf0';
// where things are before the first measure (the second render of a frame has the real ones): the door hinges' Fail level with the middle of the first card's place in the plan
const DEFAULT = {hNow: Math.round(T.first + T.h3 / 2), eNow: 520, wTop: 200, wBot: 780, sy: 380};
// a face on a phone, over its island (as Automated Coaching's are): the island's middle, down from the phone's top, in the phone's own px; the face's size there
const ISLAND = DEVICE.bezel + 12 + 17.5, ON_PHONE = 78;
const DROP = 10; // a face stands this much over its card's middle: its name is under it, and the two are centered on the card together

// (The audit's window is scrolled by the clock, ITS OWN CARD GOING UP WITH THE PAGE (the user, 2026-11-20: "when I scroll up in mission in reactive training, the mission itself
// should go up too and show only what's under, instead of things falling under mission name, claimed by etc.."): SectionParts `PanelScroll`, put after the panel in its box. It
// was this file's own `ScrollMix`, written first; the shared piece is the same thing, and puts a checkpoint's top edge at the window's top exactly.)

// ---- a purple arrow out of an answer to the card it triggers, drawn out of the answer like a trim path (`p`: how far), its head once it is there; level when the two are, else with a bend
// half way. Its own svg, the picture's size (a piece of its own on the board All storyboards) ----
function Elbow({from, to, p, op = 1}) {
  const [x1, y1] = from, [x2, y2] = to, mx = (x1 + x2) / 2, round = n => Math.round(n * 100) / 100;
  const d = Math.abs(y1 - y2) < 1 ? `M${round(x1)} ${round(y1)}L${round(x2)} ${round(y2)}` : `M${round(x1)} ${round(y1)}L${round(mx)} ${round(y1)}L${round(mx)} ${round(y2)}L${round(x2)} ${round(y2)}`;
  return <svg className="rc-rt-lines" data-cut-part="Arrow" viewBox="0 0 1600 900" fill="none" stroke={PURPLE} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={op < 1 ? {opacity: op} : undefined}>
    <path d={d} pathLength="1" strokeDasharray="1" strokeDashoffset={(1 - p).toFixed(4)} strokeWidth="3"/>
    {p > 0.96 && <path d={`M${round(x2 - 18)} ${round(y2 - 10)}L${round(x2)} ${round(y2)}L${round(x2 - 18)} ${round(y2 + 10)}`} strokeWidth="4.5" opacity={((p - 0.96) / 0.04).toFixed(3)}/>}
  </svg>;
}

// a lesson's card: an open Media mission, its timer running; ITS PERSON IS NOT ON IT: a face at its right (`Face`)
const lessonOf = l => ({kind: 'Media', points: 10, title: l.title, exec: null, pill: clock(l.since), tone: 'green'});
// ---- a mission's person, AT THE RIGHT OF ITS CARD (the user, 2026-11-20: "put avatar on the right of the missions for this and before"): the avatar's own picture, `s` px, its top
// left at x, y, its name under it (`label`: how much the name is seen); it pops with its card (`pop`) ----
// (`over`: the MOBILE film's way, the avatar and its name side by side in one line, standing OVER its card; `small`: over one of the three small cards that film had)
function Face({who, name, x, y, s, op = 1, pop = 1, label = 1, over = false, small = false}) {
  return <div className={`sec-tr-face rc-rt-face${over ? ' is-over' : ''}${small ? ' is-small' : ''}`} data-cut-part={`Person ${name}`} style={{left: x, top: y, width: s, opacity: (op * clamp(pop / 0.6)).toFixed(3), transform: pop < 1 ? `scale(${mix(0.6, 1, POP(clamp(pop))).toFixed(4)})` : undefined}}>
    <Img className="adx-avatar" src={AVATAR[who]} alt="" style={{width: s, height: s}}/>
    <b style={label < 1 ? {opacity: label.toFixed(3)} : undefined}>{name}</b>
  </div>;
}

// ---- THE TREE: the audit and its lessons, then (the camera pans) the survey and its lesson. Everything is placed in the tree's own space and drawn `cam.x` px to the left of it ----
// (THE HORIZONTAL FILM'S. Since the mobile stage, 2026-11-23, the mobile film has a tree of its own, `MobileTree` below. The `mobile` branches this one had from the first
// mobile change, and `OVER`, were no longer reached; they went when the cards became two per Fail, the same day: every number here is the horizontal film's)
function Tree({s}) {
  const tr = s.tree, cx = tr.cam.x, a = tr.audit, v = tr.survey, group = tr.group, team = tr.team, fire = tr.fire, inform = tr.inform;
  const me = useRef(null), [geo, setGeo] = useState(null), g = geo ?? DEFAULT;
  // what is measured on the panels (in stage px, once they are laid out and scrolled: the scroll is set by the children's effects, which run before this one): where each Fail is now
  // (an arrow starts there, and the card it goes to stands level with it), the window's top and bottom, the survey's answer
  useLayoutEffect(() => {
    const root = me.current, stage = root?.closest('.rc-stage');
    if (!root || !stage) return;
    const S = stage.getBoundingClientRect(), K = S.width / CUT_W || 1, mid = r => Math.round(((r.top + r.bottom) / 2 - S.top) / K), next = {...(geo ?? DEFAULT)};
    const audit = root.querySelector('[data-rc-rt="audit"]'), content = audit?.querySelector('.iq2-m-content'), win = audit?.querySelector('.iq2-m-window'), chip = audit?.querySelector('.iq2-m-summary');
    const hinges = audit?.querySelector('[data-iq-target="hinges-fail"]'), exting = audit?.querySelector('[data-iq-target="extinguishers-fail"]');
    if (content && win && chip && hinges && exting) {
      const hNow = mid(hinges.getBoundingClientRect()), eNow = mid(exting.getBoundingClientRect()), wr = win.getBoundingClientRect(), cb = chip.getBoundingClientRect().bottom;
      Object.assign(next, {hNow, eNow, wTop: Math.round((Math.max(wr.top, cb) - S.top) / K) + 8, wBot: Math.round((wr.bottom - S.top) / K) - 8});
    }
    const stressful = root.querySelector('[data-rc-rt="survey"] [data-iq-target="mood-stressful"]');
    if (stressful) next.sy = mid(stressful.getBoundingClientRect());
    if (JSON.stringify(next) !== JSON.stringify(geo)) setGeo(next);
  });
  // EVERY FAIL RAISES TWO CARDS, ONE A PERSON (the user, 2026-11-23, two pins on Variation 4: "show two missions per answer", "show two missions here too"; written, the
  // places checked as numbers in node, NOT looked at or played. They were three and then one: "show three missions per answer ... so 3 then maybe 1", 2026-11-20). All four
  // are the same size (`T.k3`), each one's person a face at its right.
  // THE FIRST FAIL'S TWO (`team`): one under the other, the first LEVEL WITH ITS FAIL as the picture measures it (its arrow a straight line; the second's arrow branches down
  // from it), never over the room's top nor so low that the second would be in the words' room. As the film goes on to the second Fail they fold into a pile (`f`: 0 one
  // under the other, 1 a pile: the second `T.pile` px down and to the right of the first, the first on top) and their faces, each at its card's right, come into a row at
  // the pile's right. (The layout 'narrator-alone', `tr.alone`: no pile, they fade out where they stand: `team.op`.)
  // THE SECOND FAIL'S TWO (`fire`): one under the other, the same way.
  //   - under the pile (the film, 'narrator'): there is no room to have one of them level with its Fail and the other under it (that Fail is about 170 px over the words'
  //     room; a card and its gap take 156 more). So the two stand ROUND their Fail's level, as near to it as the room between the pile and the words allows, and the arrow
  //     FORKS: out of the Fail, up to the first, down to the second (two `Elbow`s that share their first half). With the Fails where I take them to be (y 223 and 520) the
  //     fork is even: the cards' middles 78 px over and under the Fail
  //   - with no pile ('narrator-alone'): the page has come up until that Fail is level with the first of the two, which stands where the one card stood (`T.two`: the page
  //     comes up as far as it did): the first level with its Fail wherever the picture finds it (a straight arrow), the second under it, its arrow branching down, as the
  //     first Fail's two
  // Nothing scrolls while a card is there, so the cards never move by themselves.
  const n = team.n, span = T.span2, top = T.top, bottom = T.bottom, step = T.h3 + T.list;
  const f = team.fold, c1 = clamp(g.hNow - T.h3 / 2, top, bottom - span);
  const x3 = i => T.cardX + i * T.pile * f, y3 = i => c1 + i * mix(step, T.pile, f);
  const faceX3 = i => mix(T.cardX + T.w3 + T.faceGap, T.cardX + (n - 1) * T.pile + T.w3 + T.faceGap + i * T.row, f); // (in a row at the pile's right: the pile ends `(n - 1) * T.pile` px further than a card)
  const faceY3 = i => mix(c1 + i * step, c1 + ((n - 1) * T.pile) / 2, f) + (T.h3 - T.face3) / 2 - DROP;                // (... level with the pile's middle)
  const pileEnd = c1 + T.h3 + (n - 1) * T.pile;
  const y4 = tr.alone ? clamp(g.eNow - T.h3 / 2, top, bottom - span) : clamp(g.eNow - span / 2, Math.min(pileEnd + T.under, bottom - span), bottom - span), y5 = j => y4 + j * step;
  // where each arrow starts: out of its answer, as far as the audit's window shows it (a Fail scrolled out of it keeps its arrow, from the window's edge)
  const hY = clamp(g.hNow, g.wTop, g.wBot), eY = clamp(g.eNow, g.wTop, g.wBot), fromX = a.right + T.pad - cx;
  // the second Fail's people: each at its card's right. The FIRST one's (Leo T: it is his lesson that is opened) then goes to the phone's island: it is his phone from there
  const faceOf = j => ({x: T.cardX + T.w3 + T.faceGap, y: y5(j) + (T.h3 - T.face3) / 2 - DROP, s: T.face3});
  const faceAt = fire ? (() => {
    const from = faceOf(0), to = {x: a.left + (DEVICE.w / 2) * PHONE.k - ON_PHONE / 2, y: PHONE.y + ISLAND * PHONE.k - ON_PHONE / 2, s: ON_PHONE};
    return {x: mix(from.x, to.x, fire.goes) - cx, y: mix(from.y, to.y, fire.goes), s: mix(from.s, to.s, fire.goes)};
  })() : null;
  // the phone a mission is in: the product's, at the film's one size; the mission is its `overlay` (over an empty board)
  const phone = (name, x, op, inside) => <Device x={x} y={PHONE.y} k={PHONE.k} op={op} name={name}><PhoneShell title="Personal Board" tabs={[{label: 'Open - 0', active: true}, {label: 'Claimed - 1'}, {label: 'Closed - 0'}]} overlay={inside}/></Device>;
  return <div ref={me} className="rc-rt-sub" data-rc-rt="tree">
    {/* 1 to 4 · the audit, still open, the lessons it triggers, and the one that is opened in its phone: they go off to the left, fading, as the camera pans to the survey */}
    {group.mount && group.op > 0.001 && <div className="rc-rt-sub" style={{opacity: group.op < 1 ? group.op : undefined}}>
      {a.op > 0.001 && <div className="rc-rt-sub" data-rc-rt="audit">
        {phone('Audit', a.left - cx, a.op, <>
          <div className="rc-sp-inphone">
            <AuditPanel s={{...REACTIVE_BASE, failed: a.failed, triggered: [], expand: a.expand, scrollTo: 'top', run: a.run, place: INSIDE}}/>
            <PanelScroll scroll={a.scroll}/>
          </div>
          {/* 3, 4 · the second Fail's lesson, opened in this phone over the audit: paged as the real software pages a Media mission */}
          {a.mission ? <LessonMission m={a.mission}/> : null}
        </>)}
      </div>}
      {/* the first Fail's two: their arrows (the lower one goes as the cards fold into a pile), the cards (the first drawn last: it is on top of the pile), the box the two
          are outlined by while they are one under the other, their faces */}
      {team.op > 0.001 && team.cards.map(l => (l.arrow > 0.001 ? <Elbow key={`a-${l.id}`} from={[fromX, hY]} to={[x3(l.nth) - T.pad - cx, y3(l.nth) + T.h3 / 2]} p={l.arrow} op={team.op * (l.nth ? 1 - f : 1)}/> : null))}
      {team.op > 0.001 && [...team.cards].reverse().map(l => <Card key={l.id} c={{id: l.id, x: x3(l.nth) - cx, y: y3(l.nth), k: T.k3, pop: l.pop, op: team.op, mission: lessonOf(l)}} name={`Lesson ${l.title} · ${l.who}`}/>)}
      {team.boxed && <i className="rc-rt-box" data-iq-target="lessons-hinges" style={{left: T.cardX - cx, top: c1, width: T.w3, height: span}}/>}
      {team.op > 0.001 && team.cards.map(l => <Face key={`f-${l.id}`} who={l.avatar} name={l.who} x={faceX3(l.nth) - cx} y={faceY3(l.nth)} s={T.face3} op={team.op} pop={l.pop}/>)}
      {/* the second Fail's two (the user, 2026-11-23: "show two missions here too"; it was one; written, NOT looked at): their arrows out of that Fail, the cards (they go as
          the first one's lesson is opened in the phone), the box the two are outlined by, their people: the first one's goes to the phone's island, the other's goes with the cards */}
      {fire && fire.op > 0.001 && fire.cards.map(l => (l.arrow > 0.001 ? <Elbow key={`a-${l.id}`} from={[fromX, eY]} to={[T.cardX - T.pad - cx, y5(l.nth) + T.h3 / 2]} p={l.arrow} op={fire.op}/> : null))}
      {fire && fire.op > 0.001 && fire.cards.map(l => <Card key={l.id} c={{id: l.id, x: T.cardX - cx, y: y5(l.nth), k: T.k3, pop: l.pop, op: fire.op, mission: lessonOf(l)}} name={`Lesson ${l.title} · ${l.who}`}/>)}
      {fire && fire.boxed && <i className="rc-rt-box" data-iq-target="lessons-extinguishers" style={{left: T.cardX - cx, top: y4, width: T.w3, height: span}}/>}
      {fire && fire.cards.map(l => (l.nth === 0
        ? <Face key={`f-${l.id}`} who={l.avatar} name={l.who} x={faceAt.x} y={faceAt.y} s={faceAt.s} pop={l.pop} label={1 - fire.goes}/>
        : <Face key={`f-${l.id}`} who={l.avatar} name={l.who} x={faceOf(l.nth).x - cx} y={faceOf(l.nth).y} s={T.face3} op={fire.op} pop={l.pop}/>))}
    </div>}
    {/* 5 · the survey, the camera's last stop: its answer ticked and the survey closed, it stays open at the left; the lesson it gives is at its right, an arrow from that answer, its person at its right */}
    {v.mount && <div className="rc-rt-sub" data-rc-rt="survey">
      {phone('Survey', v.left - cx, 1, <div className="rc-sp-inphone"><SurveyPanel s={{...REACTIVE_BASE, view: 'survey', picked: v.picked, closed: v.closed, expand: 1, run: v.run, place: INSIDE}}/></div>)}
    </div>}
    {inform && inform.arrow > 0.001 && <Elbow from={[v.right + T.pad - cx, g.sy]} to={[T.pan + T.cardX - T.pad - cx, T.one + T.h / 2]} p={inform.arrow}/>}
    {inform && <Card c={{id: inform.id, x: T.pan + T.cardX - cx, y: T.one, k: T.k, pop: inform.pop, op: 1, mission: lessonOf(inform)}} name={`Lesson ${inform.title}`}/>}
    {inform && <Face who={inform.avatar} name={inform.who} x={T.pan + T.cardX + T.w + T.faceGap - cx} y={T.one + (T.h - T.face) / 2 - DROP} s={T.face} pop={inform.pop}/>}
  </div>;
}

// ---- THE MOBILE FILM'S TREE (a vertical picture; the user, 2026-11-23: "when you go to a different scene, it's like you zoom in on something, then you zoom out, then you move
// left ... I don't want that ... a view that doesn't zoom in and zoom out whatsoever", "use the vertical space instead of just using the horizontal one, so that if a mission
// ... is on the right in the desktop version ... move it down"; written, the places checked as data in node, NOT looked at or played). The film is laid out in the mobile stage
// (`MobileBox`: the camera looks at that box, x 370 to 1230, y 6 to 1106, and never moves), ONE THING UNDER THE OTHER, the way components/remotion/phoneStackMobile.mjs says
// (Dynamic Testing's film is laid out the same way). The plan is the horizontal film's: the same seconds, words, beats, pops and opacities; only WHERE things are.
//   1 audit   · the audit's phone at the TOP of the stage, in the middle, 401 x 800 (it never changes size or place while its answers raise cards). The first Fail's TWO
//               cards pop one at a time at the row's two places under it, 367 x 142 each, the first at the RIGHT place, each one's person over it (the avatar and the name
//               in one line). ONE PURPLE LINE OUT OF THAT FAIL: out of the phone's right side at the Fail's height, down beside the phone, straight on into the right card;
//               at the bar under the phone it splits, along the bar and down into the left card. The two and their people are outlined as one
//   2 again   · the first two FADE WHERE THEY STAND as the words change (no pile, nothing slides: in every layout); the second Fail's TWO cards take the same two places, one
//               at a time, their people over them, their line out of THAT Fail the same way
//   3 notice  · the cursor presses the first of them (Leo T's, at the right place): it opens INSIDE the phone, which stays as it is (the two cards and their lines go; Leo
//               T's face goes up to the phone's island); Claim; the hand goes with the screen to the written notice and lands on it; outlined
//   4 quiz    · THE PHONE BY ITSELF: as the words change it goes and comes back as tall as the stage (`SOLO_QUIZ`: a fade in place, never a phone that grows; nothing is under
//               it for this whole sentence, and the quiz is what is read). The swipe, the two ticks, Submit & Close
//   5 survey  · the camera's pan is A CHANGE IN PLACE: that phone goes where it stands, the survey's phone comes at the top, the same place and size as the audit's; its
//               lesson pops right under it, as wide as the phone, its person over it; its line out of the answer (out of the phone's left side: that answer is as wide as the
//               screen), down, along the bar and down into the card's middle
// TWO CARDS PER FAIL (the user, 2026-11-23: "show two missions per answer", "show two missions here too"; they were three in a row and then one) AND THE ARROWS OUT OF THE
// ANSWERS (the user, the same evening: "also make sure arrow coming out of the answer not the phone", "in mobile version"; they left the middle of the phone's bottom edge):
// written, the places checked as numbers in node, NOT looked at or played. Where each line starts is MEASURED on the picture, each time it is drawn (`AnswerArrow`,
// components/remotion/MobilePhoneStack.jsx: nothing is kept from one picture to the next); where it runs and ends is components/remotion/phoneStackMobile.mjs.
const MS = PHONE_STACK, MR = reactiveMobile({pile: T.pile});
const SOLO_QUIZ = true; // the quiz's sentence has the phone by itself, as tall as the stage (false: the phone stays at the top, as it is in the scenes before, with nothing under it)
// what an arrow comes out of, and the window its page scrolls in (the audit's Fails, the survey's answer: the plan's own targets)
const IN_AUDIT = '[data-rc-layer="tree"] [data-rc-rt="audit"]', IN_SURVEY = '[data-rc-layer="tree"] [data-rc-rt="survey"]';
const FAIL = {hinges: `${IN_AUDIT} [data-iq-target="hinges-fail"]`, extinguishers: `${IN_AUDIT} [data-iq-target="extinguishers-fail"]`}, STRESSFUL = `${IN_SURVEY} [data-iq-target="mood-stressful"]`;
function MobileTree({s, cut, t}) {
  const tr = s.tree, a = tr.audit, v = tr.survey, team = tr.team, fire = tr.fire, inform = tr.inform, f = team.fold;
  // the camera's pan (`tr.group.op` goes from 1 to 0 with it): the audit's side goes in its first half, the survey's phone comes in its second: never two phones at once
  const pan = 1 - tr.group.op, gone = clamp(pan * 2), come = clamp(pan * 2 - 1);
  // the phone by itself for the quiz: from the second the notice's words start to go (its outline goes with them, in the same 0.3 s) the phone goes (`MS.dip` s), then comes
  // back as tall as the stage (`MS.dip` s): it is there 0.6 s before the cursor comes for its swipe (the cursor sets off once the quiz's words are said: 1.24 s after)
  const notice = SOLO_QUIZ ? cut.captions.find(c => c.id === 'notice') : null, dipAt = notice?.until ?? Infinity;
  const solo = t >= dipAt + MS.dip, dip = t < dipAt ? 1 : solo ? prog(t, dipAt + MS.dip, MS.dip) : 1 - prog(t, dipAt, MS.dip);
  const P = solo ? MS.solo : MS.top, gOp = (1 - gone) * dip;
  // the cards under the phone: a Fail's two at the row's two places (`pair.x(i)`: the first at the right place, under the lane its line comes down), their people over
  // them. THE FIRST FAIL'S TWO FADE WHERE THEY STAND as the film goes on to the second Fail, whose two then take the same places: in the layout 'narrator-alone' the plan
  // fades them (`team.op`); in the others the plan folds them into a pile (`f`), which the vertical film does not have: it takes that fold as their fade (`1 - f`: they are
  // gone before the second Fail is pressed, which is not before the fold is over)
  const Y = MR.cards, pair = MR.pair, firstOp = team.op * (1 - f), faceY = Y - MR.face.up;
  // the second Fail's first person (Leo T): over his card, then (the card opened in the phone) on the phone's island, as big there as in the horizontal film for the phone's size
  const faceAt = fire ? (() => {
    const from = {x: pair.x(0), y: faceY, s: MR.face.s}, to = onIsland(P, ISLAND, (ON_PHONE * P.k) / PHONE.k);
    return {x: mix(from.x, to.x, fire.goes), y: mix(from.y, to.y, fire.goes), s: mix(from.s, to.s, fire.goes)};
  })() : null;
  const box = {left: pair.box.x, top: pair.box.y, width: pair.box.w, height: pair.box.h};
  const phone = (name, at, op, inside) => <Device x={at.x} y={at.y} k={at.k} op={op} name={name}><PhoneShell title="Personal Board" tabs={[{label: 'Open - 0', active: true}, {label: 'Claimed - 1'}, {label: 'Closed - 0'}]} overlay={inside}/></Device>;
  return <div className="rc-rt-sub" data-rc-rt="tree">
    {/* 1 to 4 · the audit in its phone, the lessons it triggers under it, and the one that is opened in the phone: they go where they stand as the film goes on to the survey */}
    {tr.group.mount && gOp > 0.001 && <div className="rc-rt-sub" style={{opacity: gOp < 1 ? gOp : undefined}}>
      {a.op > 0.001 && <div className="rc-rt-sub" data-rc-rt="audit">
        {phone('Audit', P, a.op, <>
          <div className="rc-sp-inphone">
            <AuditPanel s={{...REACTIVE_BASE, failed: a.failed, triggered: [], expand: a.expand, scrollTo: 'top', run: a.run, place: INSIDE}}/>
            <PanelScroll scroll={a.scroll}/>
          </div>
          {a.mission ? <LessonMission m={a.mission}/> : null}
        </>)}
      </div>}
      {/* the first Fail's two: their line OUT OF THAT FAIL (one line down the lane beside the phone; it parts at the bar: straight on to the first card, along the bar to
          the second), the cards, the box the two and their people are outlined by, their people over them. They are AFTER the phone here: each line measures where its Fail
          is once the phone's page has been scrolled (the phone's own effects run first) */}
      {firstOp > 0.001 && team.cards.map(l => <AnswerArrow key={`a-${l.id}`} answer={FAIL.hinges} within={`${IN_AUDIT} .iq2-m-window`} lane={MR.lane} to={pair.to(l.nth)} p={l.arrow} op={firstOp}/>)}
      {firstOp > 0.001 && team.cards.map(l => <Card key={l.id} c={{id: l.id, x: pair.x(l.nth), y: Y, k: pair.k, pop: l.pop, op: firstOp, mission: lessonOf(l)}} name={`Lesson ${l.title} · ${l.who}`}/>)}
      {team.boxed && <i className="rc-rt-box" data-iq-target="lessons-hinges" style={box}/>}
      {firstOp > 0.001 && team.cards.map(l => <Face key={`f-${l.id}`} who={l.avatar} name={l.who} x={pair.x(l.nth)} y={faceY} s={MR.face.s} op={firstOp} pop={l.pop} over/>)}
      {/* the second Fail's two, at the same two places: their line out of THAT Fail, the cards (they go as the first one's lesson is opened in the phone), their box, their
          people: the first one's goes to the phone's island, the other's goes with the cards */}
      {fire && fire.op > 0.001 && fire.cards.map(l => <AnswerArrow key={`a-${l.id}`} answer={FAIL.extinguishers} within={`${IN_AUDIT} .iq2-m-window`} lane={MR.lane} to={pair.to(l.nth)} p={l.arrow} op={fire.op}/>)}
      {fire && fire.op > 0.001 && fire.cards.map(l => <Card key={l.id} c={{id: l.id, x: pair.x(l.nth), y: Y, k: pair.k, pop: l.pop, op: fire.op, mission: lessonOf(l)}} name={`Lesson ${l.title} · ${l.who}`}/>)}
      {fire && fire.boxed && <i className="rc-rt-box" data-iq-target="lessons-extinguishers" style={box}/>}
      {fire && fire.cards.map(l => (l.nth === 0
        ? <Face key={`f-${l.id}`} who={l.avatar} name={l.who} x={faceAt.x} y={faceAt.y} s={faceAt.s} pop={l.pop} label={1 - fire.goes} over/>
        : <Face key={`f-${l.id}`} who={l.avatar} name={l.who} x={pair.x(l.nth)} y={faceY} s={MR.face.s} op={fire.op} pop={l.pop} over/>))}
    </div>}
    {/* 5 · the survey, in Dan K's phone, where the audit's stood: its answer ticked and the survey closed, it stays open; the lesson it gives pops right under it, its person over it */}
    {v.mount && <div className="rc-rt-sub" data-rc-rt="survey" style={{opacity: come < 1 ? come : undefined}}>
      {phone('Survey', MS.top, 1, <div className="rc-sp-inphone"><SurveyPanel s={{...REACTIVE_BASE, view: 'survey', picked: v.picked, closed: v.closed, expand: 1, run: v.run, place: INSIDE}}/></div>)}
    </div>}
    {/* (its line out of the answer: Stressful is as wide as the screen, so out of the phone's left side, down, along the bar, down into the card's middle) */}
    {inform && <AnswerArrow answer={STRESSFUL} within={`${IN_SURVEY} .iq2-m-window`} {...MR.arrow} p={inform.arrow}/>}
    {inform && <Card c={{id: inform.id, x: MR.inform.x, y: Y, k: MR.inform.k, pop: inform.pop, op: 1, mission: lessonOf(inform)}} name={`Lesson ${inform.title}`}/>}
    {inform && <Face who={inform.avatar} name={inform.who} x={MR.inform.x} y={Y - MR.face.up} s={MR.face.s} pop={inform.pop} over/>}
  </div>;
}

export default function ReactiveCut({words = null, hide = null, layout = null}) { // (`layout`: the variation's; 'narrator': the same film with the narrator's voice)
  const frame = useCurrentFrame(), config = useVideoConfig(), {fps} = config, stage = useRef(null), mobile = isMobile(config); // (a portrait picture: the mobile film, lib/remotion/mobileCore.mjs)
  const cut = useMemo(() => makeReactiveCut(words ?? undefined, {layout}), [words, layout]), t = cut.planAt ? cut.planAt(frame / fps) : frame / fps;
  const s = cut.stateAt(t);
  // (the mobile film: `MobileBox` says where the camera looks, the mobile stage, so it never moves; its tree is laid out in that box, `MobileTree`)
  return <CutFrame cut={cut} t={t} hide={hide} stage={stage}>
    {mobile && <MobileBox/>}
    <Layer id="tree">{mobile ? <MobileTree s={s} cut={cut} t={t}/> : <Tree s={s}/>}</Layer>
  </CutFrame>;
}
