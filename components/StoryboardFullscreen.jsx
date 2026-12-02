'use client';
// A video of the All videos page in FULLSCREEN (the user, 2026-11-23: "add fullscreen button to videos in storyboard", "even for mobile"; written, NOT tested): a button at
// the end of the video's bar (`FullscreenButton`) and what makes it work (`useVideoFullscreen`). Both kinds of video use it: a board's Remotion film
// (components/StoryboardRemotionCut.jsx; its mobile variation too, the vertical film) and a stitched video (components/StoryboardAllVideos.jsx `Stitched`).
//
// WHAT GOES FULLSCREEN is one box round the video's picture and its bar (`box`: put the ref on it; class `sb-av-fs`). On the page it is a plain block: nothing moves. In
// fullscreen (Storyboard.css, `.sb-av-fs.is-full`): black; the picture, still its own 1600 x 900 world px, is put in the middle and SCALED to fit the screen
// (`--sb-fs-k`), so everything measured on it (a click's point, the pins, a text being retyped) works as it does at any zoom of the board; the bar is laid over the
// picture's bottom, small, and shows while the pointer moves (`is-awake`: 2.5 s after the last move it goes, the cursor with it).
//   width, height   the size of what must fit, in the picture's own px: the whole 16:9 picture (1600 x 900), or, for a vertical film, the film alone (it stands in the
//                   middle of the picture), so on a phone held upright it fills the screen instead of being a strip in a 16:9 box
//   play            the video's play / pause: Space does it in fullscreen (the page's own Space, the hand tool, does not get it)
// Esc leaves, as in every browser. A right-click leaves too: the page's menu is drawn on the page, which fullscreen hides.
// `is-full` and `is-awake` are set on the box itself, not by React, so the look is there in the very picture the browser goes fullscreen in.
import {useCallback, useEffect, useRef, useState} from 'react';

const current = () => document.fullscreenElement ?? document.webkitFullscreenElement ?? null;
const leave = () => (document.exitFullscreen ?? document.webkitExitFullscreen)?.call(document);
const AWAKE = 2500; // ms: how long the bar and the cursor stay after the pointer's last move

export function useVideoFullscreen({width = 1600, height = 900, play = null} = {}) {
  const box = useRef(null), live = useRef(null);
  const [full, setFull] = useState(false), [can, setCan] = useState(true);
  live.current = {width, height, play};
  // the picture's scale for a screen `w` x `h`
  const fit = useCallback((w = window.innerWidth, h = window.innerHeight) => {
    const el = box.current, size = live.current;
    if (el) el.style.setProperty('--sb-fs-k', String(Math.min(w / size.width, h / size.height)));
  }, []);
  useEffect(() => {
    const el = box.current;
    setCan(!!(el && (el.requestFullscreen || el.webkitRequestFullscreen))); // (an iPhone has no fullscreen for a page's element: no button there)
    if (!el) return undefined;
    let timer = 0;
    const on = () => current() === el;
    const wake = () => { if (!on()) return; el.classList.add('is-awake'); clearTimeout(timer); timer = setTimeout(() => el.classList.remove('is-awake'), AWAKE); };
    const change = () => {
      const now = on();
      el.classList.toggle('is-full', now);
      setFull(now);
      if (now) { fit(); wake(); } else { clearTimeout(timer); el.classList.remove('is-awake'); el.style.removeProperty('--sb-fs-k'); }
    };
    const resize = () => { if (on()) fit(); };
    const key = event => { // Space: play / pause (only while this video is the one in fullscreen, and not while a text is typed in it)
      if (!on() || event.code !== 'Space' || event.target.closest?.('input, textarea, [contenteditable]')) return;
      event.preventDefault(); event.stopImmediatePropagation();
      live.current.play?.();
      wake();
    };
    const wheel = event => { if (on()) event.stopPropagation(); };              // (the board under it is not zoomed or moved by a wheel it cannot be seen answering)
    const menu = () => { if (on()) leave(); };                                   // (the page's menu is on the page: back to it)
    document.addEventListener('fullscreenchange', change); document.addEventListener('webkitfullscreenchange', change);
    window.addEventListener('resize', resize); window.addEventListener('keydown', key, true);
    el.addEventListener('pointermove', wake); el.addEventListener('pointerdown', wake); el.addEventListener('wheel', wheel); el.addEventListener('contextmenu', menu, true);
    return () => {
      clearTimeout(timer);
      document.removeEventListener('fullscreenchange', change); document.removeEventListener('webkitfullscreenchange', change);
      window.removeEventListener('resize', resize); window.removeEventListener('keydown', key, true);
      el.removeEventListener('pointermove', wake); el.removeEventListener('pointerdown', wake); el.removeEventListener('wheel', wheel); el.removeEventListener('contextmenu', menu, true);
      if (on()) leave();
    };
  }, [fit]);
  // what must fit changed while in fullscreen (the vertical film picked, or left)
  useEffect(() => { if (full) fit(); }, [full, width, height, fit]);
  const toggle = useCallback(() => {
    const el = box.current;
    if (!el) return;
    if (current() === el) { leave(); return; }
    fit(window.screen?.width || window.innerWidth, window.screen?.height || window.innerHeight); // (the scale for the screen it is about to fill: right from its first picture; set again once it is there)
    const asked = (el.requestFullscreen ?? el.webkitRequestFullscreen)?.call(el);
    asked?.catch?.(() => el.style.removeProperty('--sb-fs-k'));
  }, [fit]);
  return {box, full, can, toggle};
}

const ENTER = 'M4 9V5a1 1 0 0 1 1-1h4M15 4h4a1 1 0 0 1 1 1v4M20 15v4a1 1 0 0 1-1 1h-4M9 20H5a1 1 0 0 1-1-1v-4';
const EXIT = 'M9 4v4a1 1 0 0 1-1 1H4M20 9h-4a1 1 0 0 1-1-1V4M15 20v-4a1 1 0 0 1 1-1h4M4 15h4a1 1 0 0 1 1 1v4';
// The button, at the end of the video's bar (the bar says it has one: `has-full`, a fourth column): `fs`, what the hook gives
export function FullscreenButton({fs, disabled = false}) {
  if (!fs.can) return null;
  const label = fs.full ? 'Leave fullscreen' : 'Fullscreen';
  return <button type="button" className="sb-pl-full" onMouseDown={e => e.preventDefault()} onClick={fs.toggle} disabled={disabled} aria-label={label} title={label}>
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={fs.full ? EXIT : ENTER}/></svg>
  </button>;
}
