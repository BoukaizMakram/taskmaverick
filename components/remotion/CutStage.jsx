'use client';
// A board's Remotion cut drawn at one second, for scripts/capture-cuts.mjs (the board "All storyboards": the user, 2026-11-06, "put the increased efficiency video variation 4 in that storyboard by
// just putting what's in the video scene by scene"). Development only (/cut-stage). The script asks `window.__cut.show(board, seconds, words, layout)`, which resolves once the frame is drawn, its
// outlines placed and its pictures and fonts in; then it takes the frame apart (its pieces say their names: `data-cut-part`).
// (`size`, a fifth argument, 2026-12-01: {width, height, shown: [w, h]}, the composition's own size and how big it is drawn here, for looking at a film's MOBILE picture, a portrait
// composition, lib/remotion/mobileCore.mjs `MOBILE.video`; none: the cut's own 1600 x 900, as before)
// (`split`, a sixth argument, 2026-12-09: one of the film's shorter videos, the key in its plan's `splits` (lib/remotion/cutSplit.mjs); `seconds` is then THE SPLIT'S OWN second)
import {useEffect, useRef, useState} from 'react';
import {Thumbnail} from '@remotion/player';
import {CUT_COMPONENTS} from './index';
import {cutFor} from '@/lib/remotion/cuts.mjs';
import CutSplit from './CutSplit';
import {splitOf} from '@/lib/remotion/cutSplit.mjs';

const twoFrames = () => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));

export default function CutStage() {
  const [shot, setShot] = useState(null), done = useRef(null);
  useEffect(() => {
    window.__cut = {show: (board, seconds, words = {}, layout = null, size = null, split = null) => new Promise(resolve => { done.current = resolve; setShot({board, seconds, words, layout, size, split, n: Date.now()}); })};
    return () => { delete window.__cut; };
  }, []);
  useEffect(() => {
    if (!shot) return undefined;
    let live = true;
    (async () => {
      await twoFrames();
      const pictures = [...document.querySelectorAll('#cut-stage img')];
      await Promise.all(pictures.map(img => (img.complete ? null : new Promise(r => { img.addEventListener('load', r, {once: true}); img.addEventListener('error', r, {once: true}); }))));
      await document.fonts?.ready;
      await twoFrames();
      if (live && done.current) { const resolve = done.current; done.current = null; resolve(true); }
    })();
    return () => { live = false; };
  }, [shot]);
  const cut = shot && cutFor(shot.board, shot.layout), Comp = shot && CUT_COMPONENTS[shot.board]; // (a layout can be a cut of its own: Increased Efficiency's 'storyboard')
  if (!cut || !Comp) return <div id="cut-stage" style={{width: 1600, height: 900}}/>;
  const plan = cut.make(shot.words, {layout: shot.layout}), frame = Math.max(0, Math.min(plan.frames - 1, Math.round((plan.realAt ? plan.realAt(shot.seconds) : shot.seconds) * cut.fps)));
  const [w, h] = shot.size?.shown ?? [1600, 900];
  const sp = shot.split ? splitOf(plan, shot.split) : null;
  if (sp) return <div id="cut-stage" style={{position: 'relative', width: w, height: h, overflow: 'hidden'}}>
    <Thumbnail component={CutSplit} compositionWidth={cut.width} compositionHeight={cut.height} frameToDisplay={Math.max(0, Math.min(sp.frames - 1, Math.round(shot.seconds * cut.fps)))} durationInFrames={sp.frames} fps={cut.fps}
      inputProps={{board: shot.board, split: shot.split, words: shot.words, layout: shot.layout, hide: null, captions: false}} style={{width: w, height: h}}/>
  </div>;
  return <div id="cut-stage" style={{position: 'relative', width: w, height: h, overflow: 'hidden'}}>
    <Thumbnail component={Comp} compositionWidth={shot.size?.width ?? cut.width} compositionHeight={shot.size?.height ?? cut.height} frameToDisplay={frame} durationInFrames={plan.frames} fps={cut.fps}
      inputProps={{words: shot.words, layout: shot.layout, hide: null}} style={{width: w, height: h}}/>
  </div>;
}
