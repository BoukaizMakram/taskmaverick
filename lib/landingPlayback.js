// THE LANDING PAGE'S PLAYBACK, ONE PLACE (the user, 2026-11-27: "place a blue circle play button in the beginning of each subsection and turns red pause button on click and plays
// video automatically ... when video ends scroll to next automatically, maybe a small 1 second countdown to play next or user clicks on it"; written, NOT tested).
// What ties the outline's play buttons (components/LandingToc.jsx) to the films of the reel (components/LandingFilm.jsx), which do not know each other:
//   - a film says it is there (`register(id, api)`: `api` {play(), pause(), shown()}; the desktop reel and the mobile reel each have one for the same chapter: the one that is
//     SHOWN is the one that plays), and says what it does (`setPlaying(id, on)`)
//   - the page says how to go to a chapter (`setNavigator(fn)`: components/Landing.jsx `goToChapter`)
//   - anyone asks for a chapter to be played (`requestPlay(id)`: the page goes to it, then its film starts by itself) or held (`requestPause(id)`)
//   - `usePlayingId()`: the chapter whose film is playing now (null: none), for the button that is a red pause
// A chapter's id is its number on the reel (lib/landingDefaults.js `buildLandingChapters`). Client only; no React but the hook.
import { useSyncExternalStore } from 'react';

const films = new Map(); // chapter id -> the films of that chapter that are mounted (a Set of their `api`)
const listeners = new Set();
let playing = null; // the chapter id whose film is playing (or being loaded to play)
let navigate = null;

const tell = () => { for (const fn of listeners) fn(); };
const shownOf = (id) => [...(films.get(id) ?? [])].find((api) => api.shown()) ?? null;

// A film is there (-> a function to call when it is not any more)
export function register(id, api) {
  if (!films.has(id)) films.set(id, new Set());
  films.get(id).add(api);
  return () => {
    films.get(id)?.delete(api);
    if (playing === id && !shownOf(id)) { playing = null; tell(); }
  };
}
// A film says it plays (or has stopped)
export function setPlaying(id, on) {
  const next = on ? id : playing === id ? null : playing;
  if (next === playing) return;
  playing = next;
  tell();
}
export const setNavigator = (fn) => { navigate = fn; return () => { if (navigate === fn) navigate = null; }; };

// Go to a chapter and play its film. The page jumps there first (an instant jump: the film's page is in view when it starts, so it is not stopped as a page scrolled
// away is); the film that is shown is asked on the next picture, once the jump has happened
export function requestPlay(id) {
  if (id == null) return;
  navigate?.(id);
  const go = () => shownOf(id)?.play();
  if (typeof requestAnimationFrame === 'function') requestAnimationFrame(() => requestAnimationFrame(go));
  else go();
}
export function requestPause(id) {
  for (const api of films.get(id) ?? []) api.pause();
}

const subscribe = (fn) => { listeners.add(fn); return () => listeners.delete(fn); };
const none = () => null;
export const usePlayingId = () => useSyncExternalStore(subscribe, () => playing, none);
