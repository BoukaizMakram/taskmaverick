// THE FILMS' SOUND EFFECTS (the user, 2026-11-25, of Micro-Training: "also add a sfx variation and grab sound effects from something like openverse not made by code"). Real recordings,
// found through Openverse (openverse.org, its audio search), every one CC0 1.0 (public domain: no attribution is required; each is credited here anyway), downloaded from Freesound as
// they are (nothing trimmed or made by code) into public/sfx/, and copied to the videos project's public/sfx/ for the renders. A film that has a sound-effects variation lists its cues
// (`{id, sfx, at}`: which sound, at which of its REAL seconds) and components/remotion/CutSfx.jsx plays them, each at its `volume` here, under the narrator. Pure.
export const SFX = {
  click: {file: 'sfx/click.mp3', volume: 0.55, seconds: 0.24, title: 'Soft UI Button Click', creator: 'Jummit', url: 'https://freesound.org/people/Jummit/sounds/528561/'},           // a press of the cursor
  pop: {file: 'sfx/pop.mp3', volume: 0.35, seconds: 0.14, title: 'Pop 2', creator: 'greenvwbeetle', url: 'https://freesound.org/people/greenvwbeetle/sounds/244654/'},              // a card or a tag that pops in
  whoosh: {file: 'sfx/whoosh.mp3', volume: 0.28, seconds: 0.8, title: 'Whoosh #1', creator: 'Kinoton', url: 'https://freesound.org/people/Kinoton/sounds/427823/'},                // a change of scene
  swipe: {file: 'sfx/swipe.mp3', volume: 0.35, seconds: 0.45, title: 'Swipe Whoosh', creator: 'qubodup', url: 'https://freesound.org/people/qubodup/sounds/60007/'},                // a swipe on a phone's screen
  chime: {file: 'sfx/chime.mp3', volume: 0.45, seconds: 0.32, title: 'Chime Notification', creator: 'Jofae', url: 'https://freesound.org/people/Jofae/sounds/380482/'},             // a lesson posted to someone
  tick: {file: 'sfx/tick.mp3', volume: 0.22, seconds: 0.5, title: '1 Tick soft', creator: 'Duisterwho', url: 'https://freesound.org/people/Duisterwho/sounds/643962/'},             // a day lit, a date moved, an outline that grows
  error: {file: 'sfx/error.mp3', volume: 0.28, seconds: 0.24, title: 'SeriousError01c.aif', creator: 'Kuru23', url: 'https://freesound.org/people/Kuru23/sounds/145284/'},          // a Fail, a training ignored
};
export const SFX_LICENSE = 'CC0 1.0 (https://creativecommons.org/publicdomain/zero/1.0/)';
// The cues as the film plays them: [{id, file, from (the film's REAL second), seconds, volume}], from [{sfx, at (a plan second)}] and the plan's clock (`realAt`); two of the same sound
// closer than `gap` s are one (a run of ticks or pops never stutters)
// AT MOST `SFX_AT_ONCE` SOUND AT ONCE (2026-11-26, the user's Player error: "Tried to simultaneously mount 6 <Html5Audio /> tags at the same time ... limited to 5": the repetition
// scene's ticks, four at once under the narrator, and Remotion's Player needs a spare tag when one sound ends on the frame another starts): a cue that would be one too many is
// left out (none is with the film as it is: its most is four), so whatever a retyped script does to the seconds the Player's tags (`SFX_AUDIO_TAGS`) are enough
export const SFX_AT_ONCE = 6;
// How many shared audio tags Remotion's Player needs for a film with sound effects (its default is 5): the effects at once, the narrator's line (two as one line follows another),
// a spare one for a sound that starts on the frame another ends, and room. The Player's `numberOfSharedAudioTags` (components/StoryboardRemotionCut.jsx, lib/remotion/cuts.mjs
// `cutAudioTagsOf`): it cannot change once a Player is mounted, so it is by BOARD, never by the variation that plays
export const SFX_AUDIO_TAGS = SFX_AT_ONCE + 6;
export function sfxCues(list, realAt = t => t, gap = 0.07) {
  const out = [], last = {};
  for (const [i, c] of [...list].filter(c => SFX[c.sfx] && Number.isFinite(c.at)).sort((a, b) => a.at - b.at).entries()) {
    const from = realAt(c.at), s = SFX[c.sfx];
    if (last[c.sfx] != null && from - last[c.sfx] < gap) continue;
    if (out.filter(o => o.from + o.seconds > from).length >= SFX_AT_ONCE) continue; // (one too many at once: left out)
    last[c.sfx] = from;
    out.push({id: `${c.sfx}-${i}`, file: s.file, from: Math.max(0, from), seconds: s.seconds + 0.2, volume: s.volume * (c.gain ?? 1)});
  }
  return out;
}
