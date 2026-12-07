'use client';
// THE THUMBNAIL OF A LANDING VIDEO (the user, 2026-12-07: "generate a thumbnail for each video using same style of video and give somesort of conclusion/introduction with
// unique illustration to the video and following same style"; then, of a first set whose illustration was a drawn scene taken out of each film: "u took a screen from the
// videos, I want you to recreate them, look artistic and clean and perfect and not childish and unique not just in video"). A picture, made with Remotion by
// scripts/landing-thumbs.mjs and shown by the landing page until Play is pressed (components/LandingFilm.jsx, `thumbOf` in lib/chapters.js). It is in the films' MOTION LOOK:
//   - the backdrop: a flat tone, pale or blue, with the look's two giant outlines (motionCore `TONES`, `DECO`);
//   - THE ILLUSTRATION: an ORIGINAL piece drawn for this thumbnail and found in no film (components/remotion/LandingThumbArt.jsx, `ARTS[art]`, in a box of 900 x 640 px);
//   - THE INTRODUCTION: the section's name as a small label, then the title of the film the section plays, in the title's type, the words that matter bold in the
//     brand's color (`title`: lines of {w, em}).
// Two shapes with the same parts, each laid out in the films' own px:
//   16:9 (1600 x 900): the words at the left, in lines of their own, the illustration at the right;
//   9:16 (900 x 1600, a phone held upright): the illustration on top, the words under it, centred; the two are one group in the middle of the height.
import {AbsoluteFill, useVideoConfig} from 'remotion';

import {DECO, TONES, octagon} from '@/lib/remotion/motionCore.mjs';
import {ART, ARTS} from './LandingThumbArt';
import './LandingThumb.css';

// the two shapes. `art`: where the illustration's box goes (`w`: its width there; wide: `x`, its left edge); `words`: the words' column (wide); the title's biggest type
// (`size`), the width its longest line may take (`across`), how many letters a line may have (`letters`), its line height (`lh`); tall: `gap` between the art and the
// words, `label`: the label's height with its room, `rest`: px left free under the group (the page's play pill is there)
export const THUMB = {
  wide: {w: 1600, h: 900, art: {x: 742, w: 800}, words: {x: 106, w: 620}, size: 76, across: 610, letters: 17, lh: 1.12},
  tall: {w: 900, h: 1600, art: {w: 860}, gap: 84, label: 62, lh: 1.13, top: 90, rest: 110, size: 86, across: 820, letters: 17},
  letter: 0.61, // a letter of the title's type, in em (Montserrat, mixed 500 / 800)
};

// a title's words in lines of about the same length, none longer than `max` letters
export function wrapTitle(words, max) {
  const total = words.reduce((n, x) => n + x.w.length + 1, -1), n = Math.max(1, Math.ceil(total / max)), target = total / n;
  const lines = [[]];
  let len = 0;
  for (const x of words) {
    const cur = lines[lines.length - 1], add = (cur.length ? 1 : 0) + x.w.length;
    if (cur.length && (len + add > max || (lines.length < n && len + add > target + x.w.length / 2))) { lines.push([x]); len = x.w.length; }
    else { cur.push(x); len += add; }
  }
  return lines;
}
const lettersOf = line => line.reduce((n, x) => n + x.w.length + 1, -1);

// the look's two giant outlines, placed for each shape (the films': an octagon and a pill, a little lighter than the tone)
function Deco({tall}) {
  const o = tall ? {x: 770, y: 250, r: 430, turn: 8} : {x: 1250, y: 250, r: 470, turn: 8}, b = tall ? {x: 110, y: 1400, w: 760, h: 300, turn: -18} : DECO[0].b;
  return <svg className="lt-deco" viewBox={tall ? '0 0 900 1600' : '0 0 1600 900'} aria-hidden="true">
    <polygon points={octagon(o.x, o.y, o.r, o.turn)}/>
    <rect x={b.x - b.w / 2} y={b.y - b.h / 2} width={b.w} height={b.h} rx={b.h / 2} transform={`rotate(${b.turn} ${b.x} ${b.y})`}/>
  </svg>;
}

export default function LandingThumb({art, tone = 'pale', title = [], label = '', fonts = null, bare = false}) {
  const {width, height} = useVideoConfig(), tall = height > width, S = tall ? THUMB.tall : THUMB.wide, base = width / S.w, T = TONES[tone] ?? TONES.pale, Art = ARTS[art] ?? (() => null);
  // the title in lines of its own, its type as big as its longest line allows
  const words = title.flat(), lines = words.length ? wrapTitle(words, S.letters) : [];
  const longest = Math.max(1, ...lines.map(lettersOf)), size = Math.min(S.size, Math.floor(S.across / (longest * THUMB.letter)));
  const k = S.art.w / ART.w, artH = ART.h * k;
  // tall: the art and the words are one group in the middle of the height
  const saysH = (label ? S.label : 0) + lines.length * size * S.lh, top = tall ? Math.max(S.top, (S.h - S.rest - (artH + S.gap + saysH)) / 2) : (S.h - artH) / 2;
  const style = {background: T.bg, fontFamily: fonts?.montserrat ?? undefined, '--font-montserrat': fonts?.montserrat, '--font-poppins': fonts?.poppins};
  return <AbsoluteFill className={`lt-root is-${tone}${tall ? ' is-tall' : ' is-wide'}`} style={style}>
    <div className="lt-fit" style={{width: S.w, height: S.h, transform: `scale(${base})`}}>
      <Deco tall={tall}/>
      <div className="lt-art" style={{left: tall ? (S.w - S.art.w) / 2 : S.art.x, top, transform: `scale(${k.toFixed(5)})`}}><Art tone={tone}/></div>
      {bare || !lines.length ? null : <div className="lt-words" style={tall ? {left: 0, right: 0, top: top + artH + S.gap} : {left: S.words.x, width: S.words.w, top: 0, height: S.h}}>
        {label ? <div className="lt-label"><i/>{label}{tall ? <i/> : null}</div> : null}
        <div className="lt-title" style={{fontSize: size, lineHeight: S.lh}}>
          {lines.map((line, i) => <div className="lt-line" key={i}>{line.map((x, j) => <span key={j} className={x.em ? 'is-em' : undefined}>{j ? ' ' : ''}{x.w}</span>)}</div>)}
        </div>
      </div>}
    </div>
  </AbsoluteFill>;
}
