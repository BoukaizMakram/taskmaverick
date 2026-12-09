'use client';
// ONE OF A FILM'S SHORTER VIDEOS (lib/remotion/cutSplit.mjs: the user, 2026-12-09, "split training into 3 videos ... keep the main video same so I can compare it to the splits
// under it"; looked at as stills, NOT played in motion). The film's own component, played over each of the split's stretches one after the other: a Sequence a stretch, in
// which the film's clock is moved to that stretch's first frame (a second Sequence with a negative `from`), so the film draws itself, plays its voice and its clips exactly
// as it does there, and knows nothing about it. A stretch is got ready a little ahead of its turn (`premountFor`), so nothing halts at a cut; between two the picture dips
// into the backdrop's color (`coverAt`); the last picture can be held (`hold`: the film frozen on it).
// THE NARRATOR'S VOICE IS THE SPLIT'S OWN (`SplitVoice`), not the films': a line that starts in a stretch is played from there to its end, also over the held last picture
// (sound under a `<Freeze>` halts: a stretch that ends on a picture before its line's last word, as Workflow's scoreboard, would lose that word). The films are told to
// play no line (`NO_VOICE`); what is HEARD inside a scene (a lesson read aloud) is still the film's.
// Props: `board` (the film), `split` (which of its videos: the key in the plan's `splits`), `words`, `layout` (the telling the plan lists the splits in), `captions`.
import {useEffect, useMemo} from 'react';
import {AbsoluteFill, Audio, Freeze, Sequence, getRemotionEnvironment, prefetch, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {CUT_COMPONENTS} from './index';
import {cutFor} from '@/lib/remotion/cuts.mjs';
import {splitBackground, splitOf} from '@/lib/remotion/cutSplit.mjs';
import {VOICE_GAIN, voiceHash, voiceLinesOf} from '@/lib/remotion/efficiencyVoice.mjs';
import {cutVoiceFile} from '@/lib/remotion/cutVoice.mjs';
import {CUT_VOICE_AUDIO} from '@/lib/remotion/cutVoiceAudio.mjs';

const READY = 20; // frames a stretch is mounted before its turn
const NO_VOICE = [-1, -1]; // (a film's `only`: no voice line is in that span, so it plays none)

// The voice lines of the stretches, each where its stretch puts it (as CutParts `CutVoice` plays the film's: made for exactly that text and voice, fetched ahead in a Player)
function SplitVoice({plan, sp}) {
  const {fps} = useVideoConfig(), key = plan.voiceKey ?? null, made = key ? CUT_VOICE_AUDIO[key] : null;
  const lines = useMemo(() => (!made ? [] : voiceLinesOf(plan).filter(line => made[line.id]?.hash === voiceHash(line.text, key)).flatMap(line => {
    const f = Math.round(line.at * fps), s = sp.segs.find(seg => f >= seg.from && f < seg.from + seg.frames);
    return s ? [{id: line.id, at: s.at + f - s.from, frames: Math.ceil(made[line.id].duration * fps) + 2}] : [];
  })), [plan, sp, made, key, fps]);
  useEffect(() => {
    if (!lines.length || !getRemotionEnvironment().isPlayer) return undefined;
    const held = lines.map(line => prefetch(staticFile(cutVoiceFile(key, line.id)), {method: 'blob-url'}));
    return () => { for (const h of held) h.free(); };
  }, [lines, key]);
  return lines.map(line => <Sequence key={line.id} from={line.at} durationInFrames={line.frames} layout="none"><Audio src={staticFile(cutVoiceFile(key, line.id))} volume={VOICE_GAIN}/></Sequence>);
}

export default function CutSplit({board, split, words = null, layout = null, hide = null, captions = false}) {
  const frame = useCurrentFrame(), Film = CUT_COMPONENTS[board], cut = cutFor(board, layout);
  const plan = useMemo(() => cut.make(words ?? undefined, {layout}), [cut, words, layout]), sp = useMemo(() => splitOf(plan, split), [plan, split]);
  if (!sp || !Film) return <AbsoluteFill style={{background: splitBackground('pale')}}/>;
  const cover = sp.coverAt(frame);
  return <AbsoluteFill style={{background: splitBackground(sp.segs[0].tone ?? 'pale')}}>
    {sp.segs.map(s => {
      const last = s.i === sp.segs.length - 1, held = last ? sp.hold : 0;
      const film = <Sequence from={-s.from}><Film words={words} layout={layout} hide={hide} captions={captions} only={NO_VOICE}/></Sequence>;
      return <Sequence key={s.i} from={s.at} durationInFrames={s.frames + held} premountFor={s.i ? READY : 0}>
        {held ? <Freeze frame={s.frames - 1} active={f => f >= s.frames}>{film}</Freeze> : film}
      </Sequence>;
    })}
    {cover && cover.op > 0.001 ? <AbsoluteFill style={{background: splitBackground(cover.tone), opacity: cover.op}}/> : null}
    <SplitVoice plan={plan} sp={sp}/>
  </AbsoluteFill>;
}
