'use client';
// THE VIDEO'S MENU: EVERY SETTING OF A FILM'S BAR IN ONE EXPANDABLE MENU (the user, 2026-12-02: "put all properties like volume caption whatever as expandable menu and the
// time make it also outside that place, since I need to make the timeline much more precise, in order for me to go over every scene slowely"; written, NOT run in a browser).
// The bar of a Remotion film (components/StoryboardRemotionCut.jsx) is Play, the seek bar and ONE button: this menu. A click opens it over the button (over the picture's
// bottom right corner), a click on the button again, a press anywhere else or Esc closes it. In it:
//   - Volume: the speaker (mute) and a slider, the page's one volume (components/StoryboardVolume.jsx);
//   - Speed: 0.25x, 0.5x, 1x, 1.5x, 2x, the Player's own `playbackRate`, to go over a scene slowly; one for every video of the page, kept between visits
//     (localStorage `storyboard:speed`), and written on the button while it is not 1x, so a slow video is never a surprise;
//   - Captions, when the film has them (`hasCc`);
//   - Fullscreen (components/StoryboardFullscreen.jsx).
// The page only: nothing here changes the film, a render or an export. Classes `.sb-pl-menu*` (components/Storyboard.css).
import {useEffect, useRef, useState, useSyncExternalStore} from 'react';
import {VolumeRow} from './StoryboardVolume';

export const SPEEDS = [0.25, 0.5, 1, 1.5, 2];
const KEY = 'storyboard:speed', store = {v: 1, read: false, subs: new Set()};
function load() {
  if (store.read || typeof window === 'undefined') return;
  store.read = true;
  try { const kept = Number(localStorage.getItem(KEY)); if (SPEEDS.includes(kept)) store.v = kept; } catch { /* nothing kept */ }
}
export function setSpeed(v) {
  load();
  store.v = SPEEDS.includes(v) ? v : 1;
  try { localStorage.setItem(KEY, String(store.v)); } catch { /* not kept: still changed */ }
  store.subs.forEach(f => f());
}
const subscribe = f => { store.subs.add(f); return () => store.subs.delete(f); };
export const useSpeed = () => useSyncExternalStore(subscribe, () => { load(); return store.v; }, () => 1);
const speedName = v => `${String(v).replace(/^0\./, '.')}×`;

const Sliders = <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M4 7h9M17 7h3M4 12h3M11 12h9M4 17h11M19 17h1"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="12" r="2"/><circle cx="17" cy="17" r="2"/></svg>;
const ENTER = 'M4 9V5a1 1 0 0 1 1-1h4M15 4h4a1 1 0 0 1 1 1v4M20 15v4a1 1 0 0 1-1 1h-4M9 20H5a1 1 0 0 1-1-1v-4';
const EXIT = 'M9 4v4a1 1 0 0 1-1 1H4M20 9h-4a1 1 0 0 1-1-1V4M15 20v-4a1 1 0 0 1 1-1h4M4 15h4a1 1 0 0 1 1 1v4';

// `fs`: what `useVideoFullscreen` gives; `hasCc`, `cc`, `flipCc`: the film's captions, when it has them
export default function VideoMenu({fs, hasCc = false, cc = false, flipCc = null}) {
  const rate = useSpeed(), [open, setOpen] = useState(false), root = useRef(null);
  useEffect(() => {
    if (!open) return undefined;
    const away = event => { if (!root.current?.contains(event.target)) setOpen(false); };
    const key = event => { if (event.key !== 'Escape') return; event.stopPropagation(); setOpen(false); }; // (Esc closes the menu and nothing else: the page's own Esc would let the video go)
    window.addEventListener('pointerdown', away, true); window.addEventListener('keydown', key, true);
    return () => { window.removeEventListener('pointerdown', away, true); window.removeEventListener('keydown', key, true); };
  }, [open]);
  return <div ref={root} className={`sb-pl-menu${open ? ' is-open' : ''}`} onPointerDown={e => e.stopPropagation()} onDoubleClick={e => e.stopPropagation()} onContextMenu={e => e.stopPropagation()}>
    {open && <div className="sb-pl-menu-pop" role="group" aria-label="Video settings">
      <div className="sb-pl-menu-row"><span className="sb-pl-menu-name">Volume</span><VolumeRow/></div>
      <div className="sb-pl-menu-row"><span className="sb-pl-menu-name">Speed</span>
        <div className="sb-pl-menu-seg" role="radiogroup" aria-label="Playback speed">{SPEEDS.map(s => <button key={s} type="button" role="radio" aria-checked={s === rate} className={s === rate ? 'is-on' : ''} onMouseDown={e => e.preventDefault()} onClick={() => setSpeed(s)}>{speedName(s)}</button>)}</div>
      </div>
      {hasCc && <button type="button" className="sb-pl-menu-item" role="switch" aria-checked={cc} onMouseDown={e => e.preventDefault()} onClick={flipCc}><span className="sb-pl-menu-name">Captions</span><i className={`sb-pl-menu-switch${cc ? ' is-on' : ''}`}/></button>}
      {fs?.can && <button type="button" className="sb-pl-menu-item" onMouseDown={e => e.preventDefault()} onClick={() => { setOpen(false); fs.toggle(); }}><span className="sb-pl-menu-name">{fs.full ? 'Leave fullscreen' : 'Fullscreen'}</span>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={fs.full ? EXIT : ENTER}/></svg></button>}
    </div>}
    <button type="button" className="sb-pl-menu-btn" onMouseDown={e => e.preventDefault()} onClick={() => setOpen(o => !o)} aria-haspopup="true" aria-expanded={open} aria-label="Video settings: volume, speed, captions, fullscreen">
      {Sliders}{rate !== 1 && <i className="sb-pl-menu-badge">{speedName(rate)}</i>}
    </button>
  </div>;
}
