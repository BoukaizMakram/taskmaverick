'use client';
// Dynamic Testing, the Remotion cut: a Remotion composition (1600 x 900 drawn, scaled to the video's size) made of the product's own pieces, each set by lib/remotion/testingCut.mjs as a
// function of the time (why it is told this way: the top of that file). Played on the All videos page by Remotion's Player (components/StoryboardRemotionCut.jsx) when dynamic-testing-v2's
// variation is the look `remotion`, and rendered to an MP4 by the Remotion project D:\Documents\Saas\videos (composition DT-Cut; DT-Cut-Narrator is the same film with the narrator's voice).
// Props (Remotion's input props): `words`, the words retyped ({key: text}, lib/remotion/cutWords.mjs: the cut is made from them, `makeTestingCut`), `hide`, the key of the text being retyped,
// `layout` ('narrator' for the narrator's variation).
// The frame, the title, the band, the cursor and the outlines are every cut's (components/remotion/CutParts.jsx); the cards and arrows are the section films' (components/remotion/SectionParts.jsx).
// The art has NO TABLET: the test INSIDE THE PRODUCT'S PHONE (the user, 2026-11-20: "dynamic testing fix the mobile there too": SectionParts `Device` round a PhoneShell, the test's
// panel its `overlay` in a `.rc-sp-inphone` box, as Reactive Training's audit is; the panel is the section's, components/sections/trainingParts.jsx `Panel`, `Question`, made as wide
// as the phone's screen: `INSIDE`), big at the left from the start, the words at its right; it stays open while what its answers raise pops at the phone's right (the lessons' cards, a
// purple arrow out of the answer), then the camera goes on to the three people, their scores and their lessons (the words in the band from there).
// What this file measures from the picture: where each answer is in the phone (`Art`: the cards stand level with the answer that raised them, the test having scrolled up to
// question 1 so that they are over the words, which stand down right of the phone) and the phone's right edge (`Links`: the arrows start there). On the board All storyboards every piece is a layer of its own (`data-cut-part`). Classes of its own: .rc-dt-* (components/remotion/TestingCut.css).
// THE MOBILE FILM (a vertical picture) IS LAID OUT IN THE MOBILE STAGE, ONE THING UNDER THE OTHER: `MobileArt`, at the end of this file (the user, 2026-11-23: "a view that
// doesn't zoom in and zoom out whatsoever", "if a mission ... is on the right in the desktop version ... move it down"; written, NOT looked at). `Art` is the horizontal film's.
import {useLayoutEffect, useMemo, useRef, useState} from 'react';
import {Img, useCurrentFrame, useVideoConfig} from 'remotion';
import {CutFrame, MobileBox} from './CutParts';
import {Arrow, Card, Device, Layer, PanelScroll} from './SectionParts';
import {AnswerArrow} from './MobilePhoneStack';
import {PHONE_STACK, testingMobile} from './phoneStackMobile.mjs';
import PhoneShell from '../PhoneShell';
import {Panel, Question} from '../sections/trainingParts';
import {CUT_W, INSIDE, LEVEL, PEOPLE, PHONE, TREE, makeTestingCut, placesOf} from '@/lib/remotion/testingCut.mjs';
import {POP, clamp} from '@/lib/remotion/cutCore.mjs';
import {isMobile} from '@/lib/remotion/mobileCore.mjs';
import '../EfficiencyStoryDemo.css';       // (the films' shared pieces the sections' art leans on, as components/sections/SectionStage.jsx imports them)
import '../ImprovedQualityDemo.css';
import '../ImprovedQualityV2Demo.css';
import '../LiveOversightDemo.css';
import '../EfficiencyV2Demo.css';
import '../web/web.css';
import '../sections/sections.css';
import '../sections/sectionStyles';
import './TestingCut.css';

const PURPLE = '#7b3cf0';
// (question 1 and 3: the two options are False, True, so that the answer that raises a lesson is at the right, as the trigger is in the films that have one; 120°F is the third of question 2's four)
const OPTIONS = ['False', 'True'], TEMPS = ['41°F', '100°F', '120°F', '135°F or above'];

// (the three answers the cursor gives, in the order of the questions: what the picture measures to put each card level with its answer)
const ANSWERS = ['q1-true', 'q2-120-f', 'q3-true'];
const TABS = [{label: 'Open - 0', active: true}, {label: 'Claimed - 1'}, {label: 'Closed - 0'}]; // (Anna F's board behind the test: the test is the one mission she has claimed)

// ---- the test: the Food Safety Test's panel, its answers as the cursor has given them; it stands in the phone's screen, under its status bar (`INSIDE`) ----
function TestPanel({test}) {
  const [a1, a2, a3] = test.answers;
  return <Panel kind="Test" points={20} title="Food Safety Test" location="Kitchen / Training" who="Anna F" date="09-23-26 10:00 AM" exec={test.exec} timer={test.timer} scale={INSIDE.scale} height={INSIDE.height}
    expand={test.expand} left={INSIDE.left} top={INSIDE.top}>
    <Question id="q1" n={1} q="Raw meat is stored above vegetables." options={OPTIONS} answer={a1}/>
    <Question id="q2" n={2} q="Hot food must be held at what temperature?" kind="single" options={TEMPS} answer={a2}/>
    <Question id="q3" n={3} q="Hands are washed after handling raw meat." options={OPTIONS} answer={a3}/>
  </Panel>;
}

// ---- the purple arrows out of the answers: each starts at the PHONE's right edge (its metal edge, `PHONE.edge` outside its body) level with the answer it comes from (MEASURED each
// frame, so it is where the answer is wherever the phone is) and goes to its card, which stands level with that answer, in a straight line (a short elbow only if the two are not
// level: a card kept under the phone's top, a label kept over the words). Each is a piece of its own, sized to its line ----
function Links({links}) {
  const root = useRef(null);
  useLayoutEffect(() => {
    const el = root.current, stage = el?.closest('.rc-stage');
    if (!el || !stage) return;
    const S = stage.getBoundingClientRect(), k = S.width / CUT_W || 1, phone = stage.querySelector('[data-rc-layer="test"] .ph-phone'), pr = phone?.getBoundingClientRect();
    for (const l of links) {
      const svg = el.querySelector(`[data-link="${l.id}"]`), answer = stage.querySelector(`[data-rc-layer="test"] [data-iq-target="${l.q}"]`);
      if (!svg) continue;
      if (!pr || !answer) { svg.style.display = 'none'; continue; }
      svg.style.display = '';
      const a = answer.getBoundingClientRect(), sx = (pr.right - S.left) / k + PHONE.edge + l.pad, sy = ((a.top + a.bottom) / 2 - S.top) / k, [ex, ey] = l.to, bx = (sx + ex) / 2;
      const d = Math.abs(sy - ey) < 2 ? `M${sx.toFixed(1)} ${sy.toFixed(1)}H${ex.toFixed(1)}` : `M${sx.toFixed(1)} ${sy.toFixed(1)}H${bx.toFixed(1)}V${ey.toFixed(1)}H${ex.toFixed(1)}`;
      const x0 = Math.min(sx, ex) - 4, y0 = Math.min(sy, ey) - 16, w = Math.max(24, Math.abs(ex - sx) + 8), h = Math.abs(ey - sy) + 32;
      Object.assign(svg.style, {left: `${x0.toFixed(1)}px`, top: `${y0.toFixed(1)}px`, width: `${w.toFixed(1)}px`, height: `${h.toFixed(1)}px`});
      svg.setAttribute('viewBox', `${x0.toFixed(1)} ${y0.toFixed(1)} ${w.toFixed(1)} ${h.toFixed(1)}`);
      const [line, head] = svg.querySelectorAll('path');
      line.setAttribute('d', d);
      head.setAttribute('d', `M${(ex - 18).toFixed(1)} ${(ey - 10).toFixed(1)}L${ex.toFixed(1)} ${ey.toFixed(1)}L${(ex - 18).toFixed(1)} ${(ey + 10).toFixed(1)}`);
    }
  });
  return <div ref={root} style={{display: 'contents'}}>
    {links.map(l => <svg key={l.id} className="rc-dt-link" data-link={l.id} data-cut-part="Arrow" fill="none" stroke={PURPLE} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{opacity: l.op}}>
      <path strokeWidth="3"/><path strokeWidth="4.5"/>
    </svg>)}
  </div>;
}

// ---- a person: the picture's own octagon avatar, their name, their score ----
function Face({f}) {
  const p = clamp(f.pop);
  return <div className="sec-tr-face" data-cut-part={`Face ${f.name}`} style={{left: f.x, top: f.y, width: f.size, opacity: clamp(p / 0.6), transform: `scale(${(0.6 + 0.4 * POP(p)).toFixed(4)})`, transformOrigin: '50% 40%'}}>
    <Img className="adx-avatar" src={f.src} alt="" style={{width: f.size, height: f.size}}/><b>{f.name}</b><small>{f.note}</small>
  </div>;
}

// ---- the art: the phone with the test, the arrows, the lessons, then the people. THE TEST SCROLLS UP to question 1, its own card going up with its page (`PanelScroll`; the user,
// 2026-11-20: "scroll up to be a straight arrow, mission can go up like in previous video"), and this MEASURES where the three answers then are in the phone (the middle of each,
// in stage px; once the test is open: while it opens its panel is on its way) and puts each card level with the answer that raised it (`placesOf`), so every arrow is a straight
// line; before the first measure they are where the plan has them (`LEVEL`), and the second render of a frame has the real ones (a state set in a layout effect is drawn before
// the frame is seen). The cards pop only once the scroll is over, so they never move ----
function Art({s}) {
  const te = s.test, pe = s.people, me = useRef(null), [geo, setGeo] = useState(null);
  useLayoutEffect(() => {
    const stage = me.current?.closest('.rc-stage');
    if (!stage || !(te.op > 0.5) || te.expand < 1) return;
    const S = stage.getBoundingClientRect(), k = S.width / CUT_W || 1;
    const next = ANSWERS.map(key => { const el = stage.querySelector(`[data-rc-layer="test"] [data-iq-target="${key}"]`), r = el?.getBoundingClientRect(); return r ? Math.round(((r.top + r.bottom) / 2 - S.top) / k) : null; });
    if (next.some(y => y == null)) return;
    if (!geo || next.some((y, i) => y !== geo[i])) setGeo(next);
  });
  const at = placesOf(geo ?? LEVEL), ends = [at.y[0] + TREE.h / 2, at.y[1] + TREE.h / 2, at.none]; // (where each arrow ends: the middle of its card's left edge, the label's middle)
  const lessons = s.lessons.map(c => ({...c, y: at.y[c.id === 'lesson-2' ? 1 : 0]})), links = s.links.map(l => ({...l, to: [l.to[0], ends[l.i]]}));
  return <>
    <i ref={me} hidden/>
    {/* 1 to 3 · the test, in Anna F's phone: at the left from the start (still open while its answers raise the lessons), then off to the left as the camera goes to the people */}
    {te.op > 0.001 && <Layer id="test" op={te.op} className="rc-dt-test">
      <Device x={te.x} y={te.y} k={te.k} name="Test"><PhoneShell title="Personal Board" tabs={TABS} overlay={<div className="rc-sp-inphone"><TestPanel test={te}/><PanelScroll scroll={te.scroll}/></div>}/></Device>
    </Layer>}
    {/* 1 to 3 · the purple arrows out of the answers */}
    {links.length > 0 && <Layer id="links" group="Arrows"><Links links={links}/></Layer>}
    {/* 1 to 3 · the lessons the wrong answers raise (the section's mission cards) and, for the right one, plain words: nothing is triggered */}
    {(lessons.length > 0 || s.none) && <Layer id="lessons">
      {lessons.map(c => <Card key={c.id} c={c} name={c.name}/>)}
      {s.none && <span className="rc-sp-name" data-iq-target="no-training" data-cut-part="No training label" style={{left: s.none.x, top: at.none, opacity: s.none.op}}>No Training Needed</span>}
    </Layer>}
    {/* 4 · the three people: their score, an arrow to their lessons (the mission cards, one over the other) and how many they are */}
    {pe.op > 0.001 && <Layer id="people" op={pe.op}>
      {pe.arrows.map(a => <Arrow key={a.id} a={a}/>)}
      {pe.faces.map(f => <Face key={f.id} f={f}/>)}
      {pe.cards.map(c => <Card key={c.id} c={c} name={c.name}/>)}
      {pe.counts.map(c => <span key={c.id} className="sec-tr-label sec-tr-label--label" data-iq-target={c.id} data-cut-part={c.name} style={{left: c.x, top: c.y, opacity: c.op}}>{c.text}</span>)}
    </Layer>}
  </>;
}

// ---- THE MOBILE FILM'S ART (a vertical picture; the user, 2026-11-23: "when you go to a different scene, it's like you zoom in on something, then you zoom out, then you move
// left ... I don't want that ... a view that doesn't zoom in and zoom out whatsoever", "use the vertical space instead of just using the horizontal one, so that if a mission
// ... is on the right in the desktop version ... move it down"; written, the places checked as data in node, NOT looked at or played). The film is laid out in the mobile stage
// (`MobileBox`: the camera looks at that box, x 370 to 1230, y 6 to 1106, and never moves), ONE THING UNDER THE OTHER, the way components/remotion/phoneStackMobile.mjs says
// (Reactive Training's film is laid out the same way). The plan is the horizontal film's: the same seconds, words, beats, pops and opacities; only WHERE things are.
//   1 wrong   · the test in Anna F's phone at the TOP of the stage, in the middle, 401 x 800 (it never changes size or place). Question 1 answered wrong: its lesson pops at
//               the RIGHT place of the row under the phone, a purple arrow OUT OF THAT ANSWER (out of the phone's right side at its height, down beside the phone, into
//               the card), outlined
//   2 again   · question 2 answered wrong: its lesson pops at the row's LEFT place, its own arrow out of ITS answer (as wide as the screen: out of the phone's left side,
//               down, into the card); the first card stays where it is
//   3 right   · question 3 answered right: an arrow out of that answer (the right side, nearer the phone than question 1's), down, along the bar under the phone to the
//               middle, down between the two cards to "No Training Needed" under the row, outlined
//   4 levels  · the camera's pan is A CHANGE IN PLACE: the phone, the cards and the arrows go where they stand; then the three people come ONE UNDER THE OTHER, each a line
//               (the avatar, the name, the score; the count of lessons at the line's right end) OVER their lessons, the product's cards one over the other, 534 px wide. The
//               horizontal film has the person at the left of their lessons with an arrow to them: over them there is no arrow, as a person over a card has none
// THE ARROWS COME OUT OF THE ANSWERS (the user, 2026-11-23, the same evening: "also make sure arrow coming out of the answer not the phone", "in mobile version", "applies to
// any video has arrow coming out of answers in desktop"; written, the places checked as numbers in node, NOT looked at or played). They left the middle of the phone's bottom
// edge, as one tree. Now each starts at the answer that raised its card, at that answer's height, MEASURED on the picture each time it is drawn (`AnswerArrow`,
// components/remotion/MobilePhoneStack.jsx: nothing is kept from one picture to the next), leaves the phone through the side its answer is on and runs down beside it
// (components/remotion/phoneStackMobile.mjs `testingMobile().links`). ONLY the arrows changed, and with them WHICH PLACE each of the two lessons takes (`MT.place`: question
// 1's at the right, question 2's at the left; they were left then right): with the lines out of the answers the old order cannot be drawn without two lines crossing (that
// file says why, and how to put the cards back). The plan, the cards' sizes, the label, the people, the horizontal film: as they were.
const MS = PHONE_STACK, MT = testingMobile(PEOPLE);
const IN_TEST = '[data-rc-layer="test"]'; // (where an arrow's answer is looked for, and the window its page scrolls in)
// a person OVER their lessons: the avatar, the name and the score side by side in one line (`.rc-dt-who`); it pops from its left
function FaceOver({f, at, size}) {
  const p = clamp(f.pop);
  return <div className="sec-tr-face rc-dt-who" data-cut-part={`Face ${f.name}`} style={{left: at.x, top: at.line, width: size, opacity: clamp(p / 0.6), transform: `scale(${(0.6 + 0.4 * POP(p)).toFixed(4)})`, transformOrigin: '0 50%'}}>
    <Img className="adx-avatar" src={f.src} alt="" style={{width: size, height: size}}/><b>{f.name}</b><small>{f.note}</small>
  </div>;
}
function MobileArt({s}) {
  const te = s.test, pe = s.people, P = MT.people;
  // the two lessons at the row's two places, each UNDER THE SIDE ITS ARROW COMES DOWN (`MT.place`: question 1's at the right, question 2's at the left); where each arrow
  // runs and ends is `MT.links[l.i]` (`l.i`: which, as the plan numbers them; `l.q`: the answer it comes out of, the plan's own target)
  const lessons = s.lessons.map(c => ({...c, x: MS.row.x[MT.place[c.id] ?? 0], y: MT.cards, k: MS.row.k}));
  return <>
    {/* 1 to 3 · the test, in Anna F's phone, at the top of the stage: it stays there, open, while its answers raise the lessons; it goes where it stands as the people come */}
    {te.op > 0.001 && <Layer id="test" op={te.op} className="rc-dt-test">
      <Device x={MS.top.x} y={MS.top.y} k={MS.top.k} name="Test"><PhoneShell title="Personal Board" tabs={TABS} overlay={<div className="rc-sp-inphone"><TestPanel test={te}/><PanelScroll scroll={te.scroll}/></div>}/></Device>
    </Layer>}
    {/* 1 to 3 · the purple arrows, each OUT OF ITS ANSWER (measured each picture; this layer is after the phone's, so the test's page has been scrolled when they measure):
        question 1's down the right side into the right card, question 2's down the left side into the left card, question 3's down the right side, nearer the phone, along
        the bar and down between the two cards to the label */}
    {s.links.length > 0 && <Layer id="links" group="Arrows">{s.links.map(l => <AnswerArrow key={l.id} answer={`${IN_TEST} [data-iq-target="${l.q}"]`} within={`${IN_TEST} .iq2-m-window`} {...MT.links[l.i]} op={l.op}/>)}</Layer>}
    {/* 1 to 3 · the lessons the wrong answers raise, side by side under the phone, and, for the right one, plain words under them: nothing is triggered */}
    {(lessons.length > 0 || s.none) && <Layer id="lessons">
      {lessons.map(c => <Card key={c.id} c={c} name={c.name}/>)}
      {s.none && <span className="rc-sp-name" data-iq-target="no-training" data-cut-part="No training label" style={{left: MS.mid, top: MT.none.y, transform: 'translate(-50%, -50%)', fontSize: MT.none.size, opacity: s.none.op}}>No Training Needed</span>}
    </Layer>}
    {/* 4 · the three people, one under the other: each one's line over their lessons (the mission cards, one over the other), how many they are at the line's right end */}
    {pe.op > 0.001 && <Layer id="people" op={pe.op}>
      {pe.faces.map(f => <FaceOver key={f.id} f={f} at={P.at[f.id.slice(5)]} size={P.face}/>)}
      {pe.cards.map(c => <Card key={c.id} c={{...c, ...P.card[c.id], k: P.k}} name={c.name}/>)}
      {pe.counts.map(c => { const at = P.at[c.id.slice(6)]; return <span key={c.id} className="sec-tr-label sec-tr-label--label" data-iq-target={c.id} data-cut-part={c.name} style={{left: at.right, top: at.mid, transform: 'translate(-100%, -50%)', fontSize: P.count, opacity: c.op}}>{c.text}</span>; })}
    </Layer>}
  </>;
}

export default function TestingCut({words = null, hide = null, layout = null}) { // (`layout`: the variation's; 'narrator': the same film with the narrator's voice)
  const frame = useCurrentFrame(), config = useVideoConfig(), {fps} = config, stage = useRef(null), mobile = isMobile(config); // (a portrait picture: the mobile film, lib/remotion/mobileCore.mjs)
  const cut = useMemo(() => makeTestingCut(words ?? undefined, {layout}), [words, layout]), t = cut.planAt ? cut.planAt(frame / fps) : frame / fps;
  // (the mobile film: `MobileBox` says where the camera looks, the mobile stage, so it never moves; its art is laid out in that box, `MobileArt`)
  return <CutFrame cut={cut} t={t} hide={hide} stage={stage}>{mobile && <MobileBox/>}{mobile ? <MobileArt s={cut.stateAt(t)}/> : <Art s={cut.stateAt(t)}/>}</CutFrame>;
}
