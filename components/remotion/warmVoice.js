// The voice of a film, fetched before the film is played (components/LandingFilm.jsx: as a film's frame comes near the screen; the user, 2026-11-24, of the introduction film on the
// landing page: "still not played same moment as title"). A line's file is otherwise asked for only when its second comes, and is heard late by as long as it takes to come.
// Everything is imported here on demand, so a page that only shows a film's poster does not load Remotion for it. Remotion's `prefetch` keeps each file in memory: the film's
// `<Audio>` of the same file then plays at once (components/remotion/CutParts.jsx `CutVoice` does the same once the film is there). Only the lines whose audio was made for exactly
// their words are fetched, as `CutVoice` plays only those. Kept for the page's life; a film is fetched once.
const held = new Map();
export async function warmVoice(cut) {
  const key = cut?.voiceKey;
  if (!key || held.has(key)) return;
  held.set(key, []);
  const [{prefetch, staticFile}, {voiceLinesOf, voiceHash}, {cutVoiceFile}, {CUT_VOICE_AUDIO}] = await Promise.all([
    import('remotion'), import('@/lib/remotion/efficiencyVoice.mjs'), import('@/lib/remotion/cutVoice.mjs'), import('@/lib/remotion/cutVoiceAudio.mjs'),
  ]);
  const made = CUT_VOICE_AUDIO[key];
  if (!made) return;
  held.set(key, voiceLinesOf(cut).filter(line => made[line.id]?.hash === voiceHash(line.text, key)).map(line => prefetch(staticFile(cutVoiceFile(key, line.id)), {method: 'blob-url'})));
}
