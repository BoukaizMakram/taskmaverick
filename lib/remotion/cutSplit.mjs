// A FILM IN SHORTER VIDEOS (the user, 2026-12-09, of Training Innovation: "split training into 3 videos that are talking each about one specific idea ... so we can have
// less time per video, more engaging, and more fun to watch. the split doesn't have to be like the video's sequencing, so a part can be from a slide in first 30 seconds then
// a 10 seconds scene from elsewhere ... keep the main video same so I can compare it to the splits under it"; looked at as stills, NOT played in motion).
// A split is NOT a film made again: it is the film itself, played in stretches. The film's plan says them, in its own seconds (`plan.splits[<id>]`: {parts: [{from, to}],
// hold}; lib/remotion/microTrainingCut.mjs, the layout `SPLIT_LAYOUT`), and components/remotion/CutSplit.jsx plays the film's own component over each stretch, one after the
// other, so every picture of a split is a picture of the film: what is fixed in the film is fixed in its splits, its words and its voice are the film's.
// BETWEEN TWO STRETCHES THE PICTURE DIPS INTO THE BACKDROP'S COLOR (`SPLIT.dip` s in, then out): the color the next stretch stands on, so nothing of the scene before is seen
// over the next one; a split that does not start at the film's first second comes out of that color the same way. Where a stretch starts while the film's backdrop is still
// turning from one color to the other, the dip stays closed until that turn is over (`clear`).
// `splitOf(plan, id)` -> {frames, seconds, segs: [{i, at, from, frames, tone, clear}] (frames: where the stretch stands in the split, where it starts in the film, how long),
// hold (frames the last picture is held), filmFrame(f), filmSeconds(T): the film's frame / real second shown at a split's, coverAt(f): the dip {tone, op} or null}
// Pure: no React, no Remotion.
import {MOTION, TONES, irisOf} from './motionCore.mjs';

export const SPLIT = {dip: 0.3, tags: 8}; // (`tags`: the Player's shared audio tags for a split: a stretch got ready ahead of its turn has its own)
const smooth = x => (x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x));

export function splitOf(plan, id) {
  const def = plan?.splits?.[id];
  if (!def?.parts?.length) return null;
  const fps = plan.fps, real = t => (plan.realAt ? plan.realAt(t) : t), tones = plan.look?.motion?.tones ?? null, dip = Math.round(SPLIT.dip * fps), segs = [];
  let at = 0;
  def.parts.forEach((p, i) => {
    const from = Math.max(0, Math.min(plan.frames - 1, Math.round(real(p.from) * fps))), to = Math.max(from + 1, Math.min(plan.frames, Math.round(real(p.to) * fps)));
    // the color it comes out of (none: the film's own first second), and how long that color stays closed: until the backdrop has finished turning
    let tone = null, clear = 0;
    if (from > 0 || i > 0) {
      const k = tones ? irisOf(tones, p.from + 0.01) : null;
      tone = k?.cur.tone ?? 'pale';
      if (k && k.p < 1) clear = Math.max(0, Math.round((real(k.cur.at + (k.cur.dur ?? MOTION.iris)) - real(p.from)) * fps));
    }
    segs.push({i, at, from, frames: to - from, tone, clear});
    at += to - from;
  });
  const hold = Math.max(0, Math.round((def.hold ?? 0) * fps)), frames = at + hold, last = segs.at(-1);
  const filmFrame = f => { for (const s of segs) if (f < s.at + s.frames) return s.from + Math.max(0, f - s.at); return last.from + last.frames - 1; };
  const coverAt = f => {
    for (const s of segs) {
      const rel = f - s.at, next = segs[s.i + 1];
      if (rel < 0 || rel >= s.frames) continue;
      if (s.tone && rel < s.clear + dip) return {tone: s.tone, op: rel < s.clear ? 1 : 1 - smooth((rel - s.clear) / dip)};
      if (next && rel >= s.frames - dip) return {tone: next.tone, op: smooth((rel - (s.frames - dip) + 1) / dip)};
    }
    return null;
  };
  return {id, fps, segs, hold, frames, seconds: frames / fps, filmFrame, filmSeconds: T => filmFrame(Math.round(T * fps)) / fps, coverAt};
}
export const splitBackground = tone => TONES[tone]?.bg ?? TONES.pale.bg;
