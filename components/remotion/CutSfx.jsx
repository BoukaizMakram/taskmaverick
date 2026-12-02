'use client';
// A film's sound effects (lib/remotion/sfx.mjs: real CC0 recordings from Openverse / Freesound, public/sfx/): `cues` [{id, file (under public/), from (the film's REAL second), seconds,
// volume}], a plan's `sfx` (none: nothing). Put it anywhere in the film; nothing is drawn. Micro-Training's sound-effects variation, 2026-11-25.
import {Audio, Sequence, staticFile, useVideoConfig} from 'remotion';

export default function CutSfx({cues}) {
  const {fps} = useVideoConfig();
  return (cues ?? []).map(c => <Sequence key={c.id} from={Math.round(c.from * fps)} durationInFrames={Math.max(1, Math.ceil(c.seconds * fps))} layout="none">
    <Audio src={staticFile(c.file)} volume={c.volume}/>
  </Sequence>);
}
