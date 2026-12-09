'use client';
// THE CONTACT PAGE'S ILLUSTRATION (the user, 2026-12-08: "add a contact form that looks like the website with a very good design just like the videos we have with good
// illustrations and doesn't look childish nor messy, beautiful and clean"). Drawn in the hand of the landing videos' thumbnails (components/remotion/LandingThumbArt.jsx):
// a halo of hairlines, ONE crafted object set in space with a long soft shadow, two or three satellites tied to it by hairlines, ONE yellow accent. A box of 900 x 640 px,
// scaled to its column by a container query (`.cf-art-fit`, app/globals.css `.cf-*`).
// The story, the product's own: YOUR MESSAGE BECOMES A MISSION ON OUR BOARD.
//   - while you write: the message card (it shows the name and the topic you are typing), our team at its right, a yellow dot going along the line to the one who will
//     answer;
//   - once sent: the card goes and THE PRODUCT'S MISSION CHIP pops in its place (components/MissionChip.jsx, drawn in the wrappers the films and the thumbnails draw it
//     in), Open, its Timer counting up in real time; then that teammate's face glides onto it: Claimed, the execution timer counting from 00:00:00, the face on the card.
// `sentAt`: when the message was sent (ms, null while writing). Everything in the box is drawn left to right whatever the page's language (`dir="ltr"`).
import {useEffect, useState} from 'react';

import MissionChip from './MissionChip';
import './ReferenceBoard.css';          // the chip as the team's board has it (its sizes, its type, its timers)
import './ImprovedQualityV2Demo.css';   // .iq2-iso-*: a chip out of its board
import './sections/sections.css';       // .sec-chip

export const ART = {w: 900, h: 640};

// the halo's middle and its three rings; the team on its middle ring; the card and the chip in front of it
const HALO = {x: 430, y: 322, radii: [188, 290, 386]};
const TEAM = [
  {n: '01', x: 640, y: 118},
  {n: '02', x: 724, y: 322, answers: true}, // (the one the yellow dot goes to, who claims the mission)
  {n: '04', x: 640, y: 526},
];
const FACE = 78;
const CARD = {x: 128, y: 176, w: 408, h: 292};
// the product's chip: 334 x 129 board units, seen `k` times that, in the middle of where the card was
const CHIP = {w: 334, h: 129, k: 1.24};
const CHIP_AT = {x: CARD.x + (CARD.w - CHIP.w * CHIP.k) / 2, y: HALO.y - (CHIP.h * CHIP.k) / 2};
// where the performer's face sits on the chip (its bottom left: 15 units in, 32 units big, on the chip's bottom row)
const SEAT = {x: CHIP_AT.x + 15 * CHIP.k, y: CHIP_AT.y + 86 * CHIP.k, size: 32 * CHIP.k};
// the beats after the message is sent (seconds): the card goes, the chip pops, the face leaves for it, it sits
const BEAT = {post: 0.45, leave: 1.9, sit: 2.85};

// the lines from the card to each face: they start just out of the card's right edge (a small dot there) and end at the face's left
const tieStart = ({y}) => ({x: CARD.x + CARD.w + 9, y: HALO.y + (y - HALO.y) * 0.3});
const lineTo = p => {
  const {x: x0, y: y0} = tieStart(p), x1 = p.x - FACE / 2 - 8;
  return `M ${x0} ${y0} C ${x0 + 64} ${y0}, ${x1 - 64} ${p.y}, ${x1} ${p.y}`;
};

const rad = d => (d * Math.PI) / 180;
const two = n => String(n).padStart(2, '0');
const clock = s => { const v = Math.max(0, Math.floor(s)); return `${two(Math.floor(v / 3600))}:${two(Math.floor(v / 60) % 60)}:${two(v % 60)}`; };
// the product's date and time on a card: 09-23-26, 09:00 AM
const dayOf = d => `${two(d.getMonth() + 1)}-${two(d.getDate())}-${two(d.getFullYear() % 100)}`;
const timeOf = d => `${two(d.getHours() % 12 || 12)}:${two(d.getMinutes())} ${d.getHours() < 12 ? 'AM' : 'PM'}`;

function Halo() {
  const {x, y, radii} = HALO, n = 60, r = radii[1];
  return <svg className="cf-lines cf-halo" viewBox={`0 0 ${ART.w} ${ART.h}`} aria-hidden="true">
    {radii.map((rr, i) => <circle key={rr} cx={x} cy={y} r={rr} className={i === 1 ? 'is-dash' : ''}/>)}
    {Array.from({length: n}, (_, i) => {
      const a = rad((i * 360) / n - 90), big = i % 5 === 0, r0 = r + 10, r1 = r + (big ? 24 : 16);
      return <line key={i} x1={x + r0 * Math.cos(a)} y1={y + r0 * Math.sin(a)} x2={x + r1 * Math.cos(a)} y2={y + r1 * Math.sin(a)} className={big ? 'is-big' : ''}/>;
    })}
  </svg>;
}

// THE PRODUCT'S MISSION CHIP out of its board, in the wrappers the films draw it in (components/remotion/LandingThumbArt.jsx `Chip`)
function Chip({m, k, className = '', style}) {
  return <div className={`cf-chip ${className}`} style={{...style, width: CHIP.w * k, height: CHIP.h * k}}>
    <div className="iq2-iso-layer" style={{transform: `scale(${k})`}}>
      <div className="mi-interactive mi-interactive--tablet mi-reference iq2-iso sec-chip"><div className="mi-tablet-board iq2-iso-board"><div className="iq2-iso-stack" style={{width: CHIP.w}}>
        <MissionChip kind="Task" points={10} title={m.title} avatar={m.avatar} who={m.who} date={m.date} time={m.time}
          showExec={m.exec != null} execTime={m.exec} pillTime={m.pill} pillClass="chip--green"/>
      </div></div></div>
    </div>
  </div>;
}

export default function ContactArt({name = '', topic = '', sentAt = null, t = x => x}) {
  // the clock, only while something counts
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    if (sentAt == null) return undefined;
    setNow(Date.now());
    const id = setInterval(() => setNow(Date.now()), 250);
    return () => clearInterval(id);
  }, [sentAt]);
  const [still, setStill] = useState(false);
  useEffect(() => {
    const q = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    if (!q) return undefined;
    const on = () => setStill(q.matches);
    on();
    q.addEventListener?.('change', on);
    return () => q.removeEventListener?.('change', on);
  }, []);

  const sent = sentAt != null, since = sent ? (now - sentAt) / 1000 : 0;
  // with reduced motion the story is told at once: the mission is claimed as soon as it is sent
  const phase = !sent ? 'draft' : still ? 'claimed' : since < BEAT.post ? 'leaving' : since < BEAT.leave ? 'posted' : since < BEAT.sit ? 'claiming' : 'claimed';
  const first = name.trim().split(/\s+/)[0] ?? '', initial = first ? first[0].toUpperCase() : '';
  const at = sent ? new Date(sentAt) : null;
  const helper = TEAM.find(p => p.answers);
  const chip = {
    title: first ? `${t('Reply To')} ${first}` : t('Reply To Your Message'),
    pill: clock(since - (still ? 0 : BEAT.post)),
    exec: phase === 'claimed' ? clock(since - (still ? 0 : BEAT.sit)) : null,
    avatar: phase === 'claimed' ? `/avatars/${helper.n}.png` : undefined,
    date: at ? dayOf(at) : '', time: at ? timeOf(at) : '',
  };
  // the face that answers: on its seat on the ring, then on the chip
  const onChip = phase === 'claiming' || phase === 'claimed';
  const faceStyle = onChip
    ? {left: SEAT.x, top: SEAT.y, width: SEAT.size, height: SEAT.size, opacity: phase === 'claimed' ? 0 : 1}
    : {left: helper.x - FACE / 2, top: helper.y - FACE / 2, width: FACE, height: FACE};

  return <div className={`cf-art is-${phase}`} dir="ltr" aria-hidden="true">
    <Halo/>
    <svg className="cf-lines cf-ties" viewBox={`0 0 ${ART.w} ${ART.h}`}>
      {TEAM.map(p => <g key={p.n} className={p.answers ? 'is-answers' : ''}>
        <path d={lineTo(p)}/>
        <circle className="cf-tie-end" r="4.5" cx={tieStart(p).x} cy={tieStart(p).y}/>
      </g>)}
      {/* the one yellow accent: a dot going along the line to the one who answers */}
      {phase === 'draft' ? <circle className="cf-dot" r="7" cx={still ? 610 : 0} cy={still ? HALO.y : 0}>
        {still ? null : <animateMotion dur="3.4s" repeatCount="indefinite" path={lineTo(helper)} keyPoints="0;1;1" keyTimes="0;0.72;1" calcMode="spline" keySplines="0.45 0 0.2 1; 0 0 1 1"/>}
      </circle> : null}
    </svg>

    <div className="cf-space">
      {/* the team at the card's right: a face and a small tag each (the product's logo, two lines) */}
      {TEAM.filter(p => !p.answers).map(p => <div key={p.n} className="cf-member" style={{left: p.x - FACE / 2, top: p.y - FACE / 2}}>
        <img className="cf-face" src={`/avatars/${p.n}.png`} alt="" style={{width: FACE, height: FACE}}/>
        <span className="cf-tag"><img src="/mission-logo.png" alt=""/><i/><i/></span>
      </div>)}
      <span className="cf-tag cf-tag-answers" style={{left: helper.x + FACE / 2 + 10, top: helper.y - 23}}><img src="/mission-logo.png" alt=""/><i/><i/></span>

      {/* two earlier messages behind, further away */}
      <div className="cf-paper cf-message is-ghost" style={{left: CARD.x, top: CARD.y, width: CARD.w, height: CARD.h, transform: 'translate(-30px, -26px) rotate(-7deg)', opacity: 0.45}}/>
      <div className="cf-paper cf-message is-ghost" style={{left: CARD.x, top: CARD.y, width: CARD.w, height: CARD.h, transform: 'translate(-14px, -12px) rotate(-3.5deg)', opacity: 0.75}}/>

      {/* THE MESSAGE, as you write it */}
      <div className="cf-paper cf-message" style={{left: CARD.x, top: CARD.y, width: CARD.w, height: CARD.h}}>
        <div className="cf-msg-top">
          <img src="/mission-logo.png" alt="" width="22" height="22"/>
          <span className="cf-caps">{t('New Message')}</span>
          <span className="cf-msg-state"><i/>{sent ? t('Sent') : t('Draft')}</span>
        </div>
        <div className="cf-msg-from">
          <span className="cf-initial">{initial || <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="9" r="4"/><path d="M4.5 20c1.4-3.6 4.2-5.4 7.5-5.4s6.1 1.8 7.5 5.4"/></svg>}</span>
          <span className="cf-msg-who"><small>{t('From')}</small>{name.trim() ? <b>{name.trim()}</b> : <i className="cf-bar" style={{width: 150, height: 12}}/>}</span>
          {topic ? <span className="cf-msg-topic">{topic}</span> : null}
        </div>
        <div className="cf-msg-body">
          <i className="cf-bar" style={{width: '92%'}}/>
          <i className="cf-bar" style={{width: '84%'}}/>
          <i className="cf-bar" style={{width: '58%'}}/>
        </div>
        <span className="cf-send"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h13m-5-5.5L18.5 12 13 17.5"/></svg></span>
      </div>

      {/* THE MISSION it becomes */}
      {phase !== 'draft' && phase !== 'leaving'
        ? <Chip m={chip} k={CHIP.k} className={phase === 'claimed' ? 'is-taken' : ''} style={{left: CHIP_AT.x, top: CHIP_AT.y}}/>
        : null}

      {/* the face that answers (over the chip while it goes to it) */}
      <img className="cf-face cf-helper" src={`/avatars/${helper.n}.png`} alt="" style={faceStyle}/>
    </div>
  </div>;
}
