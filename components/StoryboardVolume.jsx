'use client';
// THE SOUND'S VOLUME ON A VIDEO'S BAR (the user, 2026-12-01, once Training Innovation had its new narrator: "add sound volume to change it"; written, NOT tested). A speaker
// button on the bar of a Remotion film (components/StoryboardRemotionCut.jsx: the All videos and Website videos pages): a click mutes and unmutes; the pointer over it, or the
// keyboard on it, opens a vertical slider over the button (as a video player's), dragged or clicked from 0 to 100 %, arrows by 5 %. ONE VOLUME FOR EVERY VIDEO OF THE PAGE,
// kept between visits (localStorage `storyboard:volume`): a change on one video is heard on the others at once (`useVolume`, a small store with its subscribers). It is the
// Remotion Player's own volume (`setVolume`, `mute`), so it changes what is HEARD on the page, every sound of the film (the narrator, a lesson heard in it), never the film
// itself nor an export (the voice's loudness in a render is the film's `VOICE_GAIN`, lib/remotion/efficiencyVoice.mjs). Classes `.sb-pl-vol*` (components/Storyboard.css).
import {useCallback, useEffect, useRef, useState, useSyncExternalStore} from 'react';

const KEY = 'storyboard:volume', SERVER = {v: 1, m: false};
const store = {snap: SERVER, read: false, subs: new Set()};
const clamp01 = n => Math.min(1, Math.max(0, n));
function load() {
  if (store.read || typeof window === 'undefined') return;
  store.read = true;
  try { const k = JSON.parse(localStorage.getItem(KEY)); if (k && Number.isFinite(k.v)) store.snap = {v: clamp01(k.v), m: !!k.m}; } catch { /* nothing kept */ }
}
// the volume {v: 0 to 1, m: muted} changed for every video of the page, and kept
export function setVolume(next) {
  load();
  store.snap = {...store.snap, ...next, v: clamp01(next.v ?? store.snap.v)};
  try { localStorage.setItem(KEY, JSON.stringify(store.snap)); } catch { /* not kept: still changed */ }
  store.subs.forEach(f => f());
}
const subscribe = f => { store.subs.add(f); return () => store.subs.delete(f); };
export const useVolume = () => useSyncExternalStore(subscribe, () => { load(); return store.snap; }, () => SERVER);

// Puts the page's volume on a Remotion Player (`player`: its ref), now and whenever it changes; `ready`: something that changes when the Player is there (it mounts later)
export function usePlayerVolume(player, ready) {
  const {v, m} = useVolume();
  useEffect(() => {
    const p = player.current;
    if (!p) return;
    p.setVolume(clamp01(v));
    if (m || v <= 0) p.mute(); else p.unmute();
  }, [player, v, m, ready]);
}

const Speaker = ({level}) => <svg viewBox="0 0 24 24" aria-hidden="true">
  <path d="M4 9.5h3.4L12.5 5v14l-5.1-4.5H4z" fill="currentColor"/>
  {level <= 0
    ? <path d="M16 9.5l5 5M21 9.5l-5 5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
    : <><path d="M15.6 9.3a3.8 3.8 0 0 1 0 5.4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
      {level > 0.5 ? <path d="M18.2 6.7a7.4 7.4 0 0 1 0 10.6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/> : null}</>}
</svg>;

// The control on the bar: the speaker button, and the slider over it
export function VolumeControl() {
  const {v, m} = useVolume(), shown = m ? 0 : v, track = useRef(null), drag = useRef(false), [open, setOpen] = useState(false);
  const at = useCallback(event => { const r = track.current.getBoundingClientRect(); return clamp01((r.bottom - event.clientY) / Math.max(1, r.height)); }, []);
  const press = event => { if (event.button !== 0) return; event.preventDefault(); event.stopPropagation(); event.currentTarget.setPointerCapture(event.pointerId); drag.current = true; setOpen(true); setVolume({v: at(event), m: false}); };
  const move = event => { if (drag.current) setVolume({v: at(event), m: false}); };
  const release = () => { drag.current = false; };
  const keys = event => {
    const step = {ArrowUp: 0.05, ArrowRight: 0.05, ArrowDown: -0.05, ArrowLeft: -0.05, PageUp: 0.2, PageDown: -0.2}[event.key];
    if (step == null && event.key !== 'Home' && event.key !== 'End') return;
    event.preventDefault(); event.stopPropagation();
    setVolume({v: event.key === 'Home' ? 0 : event.key === 'End' ? 1 : shown + step, m: false});
  };
  // (the speaker: muted, back to what it was; at 0, back to 60 %)
  const flip = () => setVolume(shown > 0 ? {m: true} : {m: false, v: v > 0 ? v : 0.6});
  useEffect(() => { if (!open) return undefined; const t = setTimeout(() => { if (!drag.current) setOpen(false); }, 1600); return () => clearTimeout(t); }, [open, v, m]);
  return <div className={`sb-pl-vol${open ? ' is-open' : ''}`} onMouseEnter={() => setOpen(true)} onPointerDown={e => e.stopPropagation()} onDoubleClick={e => e.stopPropagation()} onContextMenu={e => e.stopPropagation()}>
    <div className="sb-pl-vol-pop">
      <div className="sb-pl-vol-panel">
        <span className="sb-pl-vol-pct">{Math.round(shown * 100)}%</span>
        <div className="sb-pl-vol-seek" role="slider" tabIndex={0} aria-label="Volume" aria-orientation="vertical" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(shown * 100)}
          onPointerDown={press} onPointerMove={move} onPointerUp={release} onPointerCancel={release} onKeyDown={keys} onFocus={() => setOpen(true)}>
          <div ref={track} className="sb-pl-vol-track"><i className="sb-pl-vol-fill" style={{transform: `scaleY(${shown.toFixed(3)})`}}/><i className="sb-pl-vol-knob" style={{bottom: `${(shown * 100).toFixed(2)}%`}}/></div>
        </div>
      </div>
    </div>
    <button type="button" className="sb-pl-vol-btn" onMouseDown={e => e.preventDefault()} onClick={flip} onKeyDown={keys} onFocus={() => setOpen(true)}
      aria-label={shown > 0 ? 'Mute the sound' : 'Turn the sound on'} title={`Volume ${Math.round(shown * 100)}% · click: ${shown > 0 ? 'mute' : 'sound on'} · arrows: louder, quieter`}><Speaker level={shown}/></button>
  </div>;
}

// The same volume as one ROW of the video's menu (components/StoryboardVideoMenu.jsx; the user, 2026-12-02: "put all properties like volume caption whatever as expandable
// menu"): the speaker (a click mutes and unmutes), a slider from left to right, the percentage. Arrows by 5 % with the keyboard in the slider
export function VolumeRow() {
  const {v, m} = useVolume(), shown = m ? 0 : v, track = useRef(null), drag = useRef(false);
  const at = event => { const r = track.current.getBoundingClientRect(); return clamp01((event.clientX - r.left) / Math.max(1, r.width)); };
  const press = event => { if (event.button !== 0) return; event.preventDefault(); event.stopPropagation(); event.currentTarget.setPointerCapture(event.pointerId); drag.current = true; setVolume({v: at(event), m: false}); };
  const move = event => { if (drag.current) setVolume({v: at(event), m: false}); };
  const release = () => { drag.current = false; };
  const keys = event => {
    const step = {ArrowUp: 0.05, ArrowRight: 0.05, ArrowDown: -0.05, ArrowLeft: -0.05, PageUp: 0.2, PageDown: -0.2}[event.key];
    if (step == null && event.key !== 'Home' && event.key !== 'End') return;
    event.preventDefault(); event.stopPropagation();
    setVolume({v: event.key === 'Home' ? 0 : event.key === 'End' ? 1 : shown + step, m: false});
  };
  const flip = () => setVolume(shown > 0 ? {m: true} : {m: false, v: v > 0 ? v : 0.6});
  return <div className="sb-pl-volrow">
    <button type="button" className="sb-pl-volrow-btn" onMouseDown={e => e.preventDefault()} onClick={flip} aria-label={shown > 0 ? 'Mute the sound' : 'Turn the sound on'}><Speaker level={shown}/></button>
    <div className="sb-pl-volrow-seek" role="slider" tabIndex={0} aria-label="Volume" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(shown * 100)}
      onPointerDown={press} onPointerMove={move} onPointerUp={release} onPointerCancel={release} onKeyDown={keys}>
      <div ref={track} className="sb-pl-volrow-track"><i className="sb-pl-volrow-fill" style={{transform: `scaleX(${shown.toFixed(3)})`}}/><i className="sb-pl-volrow-knob" style={{left: `${(shown * 100).toFixed(2)}%`}}/></div>
    </div>
    <span className="sb-pl-volrow-pct">{Math.round(shown * 100)}%</span>
  </div>;
}
