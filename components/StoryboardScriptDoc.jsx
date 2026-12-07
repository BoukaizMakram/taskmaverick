'use client';
// THE SCRIPT OF THE SELECTED VIDEO AS A WORD DOCUMENT (the user, 2026-12-02, with a picture of Word's window: "when I select a video, on the right side I can see a document,
// it's suppose to be a word document I can download and it will give me the whole script in video, and if I click on it should show a window that looks exactly like word with
// all formatting like image I sent, and if I right click a line I can have a preview from video on that specific line"; written, files parse, NOT run in a browser or looked at).
//   - `ScriptDocTile`: in the inspector of a selected film (the All videos and Website videos pages, under its name): the document, "<film> - Script.docx". A click opens the
//     window; the arrow at its right downloads the .docx (made in the browser, lib/storyboardScriptDoc.mjs: no server, so the deployed site has it too).
//   - `ScriptDocWindow`: Word's window, drawn from the user's picture: the title bar (the W, Save = download, undo, redo; minimize, maximize, close), the tabs (File, Home ...),
//     the Home ribbon (Clipboard, Font, Paragraph), the two rulers in centimetres with the indent markers, the A4 pages on gray (the script laid out in pages by measuring it),
//     the status bar (Section, Page n of N, words, Focus, the three views, the zoom). THE RIBBON IS A PICTURE OF WORD'S: its buttons do nothing, but the pilcrow, which shows and
//     hides the paragraph marks. What works: File (save a copy, close), Save and Ctrl+S (download), maximize, close and Esc, the zoom (- + and the slider), the text can be
//     selected and copied. THE DOCUMENT IS A COPY: nothing done here changes the film's script (that is retyped in the script box over the video, or in the Titles tab).
//   - A RIGHT-CLICK ON A LINE (a scene: its time and label, and what is said) opens a menu: "Preview this line in the video" plays that line alone, with its sound, in a small
//     player in the window's corner (the film's own composition over that line's seconds, as an illustration's clip is: `inFrame` / `outFrame`); "Go to this line on the video"
//     closes the window and holds the film there; "Copy the line".
// While the window is open the page's own keys are off (`document.body.dataset.sbwOpen`, read by the page and by the film's frame keys). Classes `.sbw-*`, and the tile's
// `.sb-av-doc*` (components/StoryboardScriptDoc.css).
import {useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState} from 'react';
import {createPortal} from 'react-dom';
import {Player} from '@remotion/player';
import {CUT_COMPONENTS} from './remotion';
import {usePlayerVolume} from './StoryboardVolume';
import {cutAudioTagsOf, cutLayoutOf, cutSizeOf} from '@/lib/remotion/cuts.mjs';
import {cutWordsOf} from '@/lib/remotion/cutWords.mjs';
import {activeVariation, variationsOf} from '@/lib/storyboardVariations.mjs';
import {DOCX_TYPE, docxOf, paragraphsOf, scriptClock, scriptDocOf} from '@/lib/storyboardScriptDoc.mjs';
import {leaveFloor, takeFloor} from '@/lib/storyboardOnePlays.mjs';
import './StoryboardScriptDoc.css';

// the film's plan as its board's file has it, and its script
function useScript(name, cut, edits) {
  const words = useMemo(() => cutWordsOf(edits, cut.id), [edits?.cuts, cut.id]); // eslint-disable-line react-hooks/exhaustive-deps
  const layout = cutLayoutOf(edits);
  const plan = useMemo(() => cut.make(words, {layout}), [cut, words, layout]);
  const variation = variationsOf(edits).length > 1 ? activeVariation(edits).name : '';
  const doc = useMemo(() => scriptDocOf({name, plan, variation}), [name, plan, variation]);
  return {words, layout, plan, doc};
}
export function downloadScript(doc) {
  const url = URL.createObjectURL(new Blob([docxOf(doc)], {type: DOCX_TYPE})), a = document.createElement('a');
  a.href = url; a.download = doc.file; document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
}

const WordMark = <svg viewBox="0 0 20 20" aria-hidden="true"><rect x="1.5" y="2.5" width="17" height="15" rx="3" fill="#185abd"/><path d="M5.4 6.6l1.5 6.8 1.9-6.8h2.4l1.9 6.8 1.5-6.8" fill="none" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>;
const FileIcon = <svg viewBox="0 0 32 40" aria-hidden="true"><path d="M3 1.5h17l9 9V37a1.5 1.5 0 0 1-1.5 1.5h-23A1.5 1.5 0 0 1 3 37z" fill="#fff" stroke="#c8c8c8"/><path d="M20 1.5v9h9" fill="#eee" stroke="#c8c8c8"/><rect x="0" y="17" width="19" height="15" rx="2.5" fill="#185abd"/><path d="M3.6 20.6l1.5 7.6 2.2-7.6h2.2l2.2 7.6 1.5-7.6" fill="none" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>;
const DownIcon = <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M10 3v9M6.2 8.6L10 12.4l3.8-3.8M4 16h12"/></svg>;

export function ScriptDocTile({name, cut, edits, onOpen}) {
  const {doc} = useScript(name, cut, edits);
  return <div className="sb-av-doc">
    <button type="button" className="sb-av-doc-open" onClick={onOpen} title="Open the script as a Word document · right-click a line there to preview it in the video">
      <span className="sb-av-doc-icon">{FileIcon}</span>
      <span className="sb-av-doc-text"><b>{doc.file}</b><small>Word document · {doc.scenes.length} lines · {doc.words} words</small></span>
    </button>
    <button type="button" className="sb-av-doc-get" onClick={() => downloadScript(doc)} title="Download the Word document (.docx)" aria-label={`Download ${doc.file}`}>{DownIcon}</button>
  </div>;
}

// ---- Word's window ----
const PAGE = {w: 794, h: 1123, pad: 96}, ROOM = PAGE.h - 2 * PAGE.pad, CM = 96 / 2.54; // (A4 at 96 px an inch, margins of an inch: the .docx's own page)
const TABS = ['File', 'Home', 'Insert', 'Design', 'Layout', 'References', 'Mailings', 'Review', 'View'];
const clampZoom = z => Math.min(200, Math.max(40, Math.round(z / 10) * 10));
// small line drawings for the ribbon (20 x 20)
const P = (d, more = {}) => <path d={d} fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" {...more}/>;
const S = (children, size = 20) => <svg viewBox={`0 0 ${size} ${size}`} aria-hidden="true">{children}</svg>;
const rows = (list, x0 = 3) => list.map(([y, x1, from = x0], i) => <path key={i} d={`M${from} ${y}H${x1}`} fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>);
const ICON = {
  paste: S(<><rect x="6" y="5" width="16" height="20" rx="2" fill="#f4d9a8" stroke="#a97b2d"/><rect x="10" y="3" width="8" height="5" rx="1.5" fill="#8a8a8a"/><rect x="12" y="13" width="13" height="14" rx="1" fill="#fff" stroke="#6b6b6b"/><path d="M15 17h7M15 20h7M15 23h5" stroke="#6b6b6b" strokeWidth="1.1" fill="none"/></>, 30),
  cut: S(<>{P('M6 3l7.2 10.2M14 3L6.8 13.2')}<circle cx="5.6" cy="15" r="2.1" fill="none" stroke="currentColor" strokeWidth="1.3"/><circle cx="14.4" cy="15" r="2.1" fill="none" stroke="currentColor" strokeWidth="1.3"/></>),
  copy: S(<><rect x="7" y="6.5" width="9" height="11" rx="1.3" fill="none" stroke="currentColor" strokeWidth="1.3"/>{P('M4.5 13.5V4a1.3 1.3 0 0 1 1.3-1.3h6.7')}</>),
  painter: S(<><rect x="3" y="3" width="11" height="4.6" rx="1" fill="none" stroke="currentColor" strokeWidth="1.3"/>{P('M14 5.3h2.5v4H9.5v2.2')}<rect x="8.3" y="11.5" width="2.4" height="6" rx=".8" fill="#e8a33d" stroke="#a97b2d" strokeWidth=".8"/></>),
  bullets: S(<><circle cx="4" cy="5" r="1.2" fill="currentColor"/><circle cx="4" cy="10" r="1.2" fill="currentColor"/><circle cx="4" cy="15" r="1.2" fill="currentColor"/>{rows([[5, 17], [10, 17], [15, 17]], 8)}</>),
  numbers: S(<><text x="2" y="6.6" fontSize="5" fill="currentColor" fontFamily="Segoe UI, sans-serif">1</text><text x="2" y="11.6" fontSize="5" fill="currentColor" fontFamily="Segoe UI, sans-serif">2</text><text x="2" y="16.6" fontSize="5" fill="currentColor" fontFamily="Segoe UI, sans-serif">3</text>{rows([[5, 17], [10, 17], [15, 17]], 8)}</>),
  levels: S(<><circle cx="3.5" cy="5" r="1.1" fill="currentColor"/><circle cx="6.5" cy="10" r="1.1" fill="currentColor"/><circle cx="9.5" cy="15" r="1.1" fill="currentColor"/>{rows([[5, 17, 7], [10, 17, 10], [15, 17, 13]])}</>),
  outdent: S(<>{rows([[4, 17, 3], [8, 17, 10], [12, 17, 10], [16, 17, 3]])}{P('M7 10H3M5 8l-2 2 2 2')}</>),
  indent: S(<>{rows([[4, 17, 3], [8, 17, 10], [12, 17, 10], [16, 17, 3]])}{P('M3 10h4M5 8l2 2-2 2')}</>),
  left: S(rows([[4, 17], [8, 12], [12, 17], [16, 10]])),
  center: S(rows([[4, 17, 3], [8, 14, 6], [12, 17, 3], [16, 13, 7]])),
  right: S(rows([[4, 17, 3], [8, 17, 8], [12, 17, 3], [16, 17, 10]])),
  justify: S(rows([[4, 17], [8, 17], [12, 17], [16, 17]])),
  spacing: S(<>{P('M4.5 4v12M2.6 6l1.9-2 1.9 2M2.6 14l1.9 2 1.9-2')}{rows([[5, 17], [10, 17], [15, 17]], 9.5)}</>),
  ltr: S(<><text x="8" y="12" fontSize="11" fill="currentColor" fontFamily="Segoe UI, sans-serif">¶</text>{P('M3 16h7M8 14l2 2-2 2')}</>),
  rtl: S(<><text x="4" y="12" fontSize="11" fill="currentColor" fontFamily="Segoe UI, sans-serif">¶</text>{P('M17 16h-7M12 14l-2 2 2 2')}</>),
  shading: S(<>{P('M9.5 3.5l5.5 5.5-5 5a1.4 1.4 0 0 1-2 0L4.5 10.5a1.4 1.4 0 0 1 0-2l5-5z')}{P('M16 12.5c.9 1.3 1.3 2 1.3 2.6a1.3 1.3 0 0 1-2.6 0c0-.6.4-1.3 1.3-2.6z', {fill: '#7a7a7a', stroke: 'none'})}<rect x="3" y="16.6" width="14" height="2" fill="#bdbdbd"/></>),
  borders: S(<><rect x="3.5" y="3.5" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="1.3"/>{P('M10 3.5v13M3.5 10h13', {strokeDasharray: '1.5 1.5', strokeWidth: 1})}</>),
  sort: S(<><text x="2.5" y="8.4" fontSize="7" fontWeight="600" fill="currentColor" fontFamily="Segoe UI, sans-serif">A</text><text x="2.5" y="17.4" fontSize="7" fontWeight="600" fill="currentColor" fontFamily="Segoe UI, sans-serif">Z</text>{P('M13.5 3.5v13M11 14l2.5 2.5L16 14')}</>),
  launch: S(<>{P('M2 2h3M2 2v3', {strokeWidth: 1})}{P('M5 5l4 4M9 5.5V9H5.5', {strokeWidth: 1})}</>, 11),
  undo: S(P('M7 5L3.5 8.5 7 12M3.8 8.5h7.4a4 4 0 0 1 0 8H8')),
  redo: S(P('M13 5l3.5 3.5L13 12M16.2 8.5H8.8a4 4 0 0 0 0 8H12')),
  save: S(<>{P('M4 3.5h9.5L16.5 6.5V16a.6.6 0 0 1-.6.6H4.1a.6.6 0 0 1-.6-.6V4a.5.5 0 0 1 .5-.5z', {stroke: '#7b4fc4'})}{P('M6.5 3.8v3.7h6V3.8M6.5 16.4v-5h7v5', {stroke: '#7b4fc4'})}</>),
  focus: S(<>{P('M3 7V4.5A1.5 1.5 0 0 1 4.5 3H7M13 3h2.5A1.5 1.5 0 0 1 17 4.5V7M17 13v2.5a1.5 1.5 0 0 1-1.5 1.5H13M7 17H4.5A1.5 1.5 0 0 1 3 15.5V13')}<rect x="7" y="7" width="6" height="6" rx="1" fill="none" stroke="currentColor" strokeWidth="1.2"/></>),
  read: S(<>{P('M10 5.5c-1.6-1.2-3.8-1.6-6.5-1.4v10.6c2.7-.2 4.9.2 6.5 1.4 1.6-1.2 3.8-1.6 6.5-1.4V4.1c-2.7-.2-4.9.2-6.5 1.4zM10 5.5v10.6')}</>),
  print: S(<><rect x="4.5" y="2.5" width="11" height="15" rx="1" fill="none" stroke="currentColor" strokeWidth="1.3"/>{rows([[6.5, 13, 7], [9.5, 13, 7], [12.5, 11, 7]])}</>),
  web: S(<><circle cx="10" cy="10" r="7" fill="none" stroke="currentColor" strokeWidth="1.3"/>{P('M3 10h14M10 3c2.2 2.3 2.2 11.7 0 14M10 3c-2.2 2.3-2.2 11.7 0 14')}</>),
  play: S(<path d="M6.5 4.3v11.4a.8.8 0 0 0 1.2.7l9-5.7a.8.8 0 0 0 0-1.4l-9-5.7a.8.8 0 0 0-1.2.7z" fill="currentColor"/>),
  pause: S(<><rect x="5" y="4" width="3.6" height="12" rx="1" fill="currentColor"/><rect x="11.4" y="4" width="3.6" height="12" rx="1" fill="currentColor"/></>),
  goto: S(P('M4 10h11M11 6l4 4-4 4M17 4v12')),
};
const Caret = <svg className="sbw-caret" viewBox="0 0 8 8" aria-hidden="true"><path d="M1.2 2.6L4 5.4l2.8-2.8" fill="none" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round"/></svg>;
// a button of the ribbon: a picture of Word's (it does nothing), `on`: drawn pressed, `drop`: with its little arrow
const B = ({children, on = false, drop = false, wide = false, label}) => <span className={`sbw-b${on ? ' is-on' : ''}${wide ? ' is-wide' : ''}`} title={label}>{children}{drop && Caret}</span>;
const Group = ({name, children}) => <div className="sbw-group"><div className="sbw-group-body">{children}</div><div className="sbw-group-name"><span>{name}</span><i>{ICON.launch}</i></div></div>;

function Ribbon({marks, flipMarks}) {
  return <div className="sbw-ribbon" aria-label="Home">
    <Group name="Clipboard">
      <span className="sbw-paste" title="Paste"><i>{ICON.paste}</i><b>Paste</b>{Caret}</span>
      <div className="sbw-stack"><B label="Cut">{ICON.cut}</B><B label="Copy">{ICON.copy}</B><B label="Format Painter">{ICON.painter}</B></div>
    </Group>
    <Group name="Font">
      <div className="sbw-rows">
        <div className="sbw-row"><span className="sbw-box is-font">Aptos (Body){Caret}</span><span className="sbw-box is-size">12{Caret}</span>
          <B label="Increase Font Size"><span className="sbw-t is-grow">A<sup>^</sup></span></B><B label="Decrease Font Size"><span className="sbw-t is-shrink">A<sup>˅</sup></span></B><B label="Change Case" drop><span className="sbw-t">Aa</span></B><B label="Clear All Formatting"><span className="sbw-t is-clear">A<i/></span></B></div>
        <div className="sbw-row"><B label="Bold"><span className="sbw-t is-b">B</span></B><B label="Italic"><span className="sbw-t is-i">I</span></B><B label="Underline" drop><span className="sbw-t is-u">U</span></B><B label="Strikethrough"><span className="sbw-t is-s">ab</span></B>
          <B label="Subscript"><span className="sbw-t">x<sub>2</sub></span></B><B label="Superscript"><span className="sbw-t">x<sup>2</sup></span></B><span className="sbw-sep"/>
          <B label="Text Effects" drop><span className="sbw-t is-fx">A</span></B><B label="Text Highlight Color" drop><span className="sbw-t is-hl">ab<i/></span></B><B label="Font Color" drop><span className="sbw-t is-color">A<i/></span></B></div>
      </div>
    </Group>
    <Group name="Paragraph">
      <div className="sbw-rows">
        <div className="sbw-row"><B label="Bullets" drop>{ICON.bullets}</B><B label="Numbering" drop>{ICON.numbers}</B><B label="Multilevel List" drop>{ICON.levels}</B><span className="sbw-sep"/><B label="Decrease Indent">{ICON.outdent}</B><B label="Increase Indent">{ICON.indent}</B><span className="sbw-sep"/>
          <B label="Left-to-Right Text Direction" on>{ICON.ltr}</B><B label="Right-to-Left Text Direction">{ICON.rtl}</B><span className="sbw-sep"/><B label="Sort">{ICON.sort}</B>
          <button type="button" className={`sbw-b is-live${marks ? ' is-on' : ''}`} onClick={flipMarks} aria-pressed={marks} title="Show/Hide ¶ (the paragraph marks)"><span className="sbw-t is-pil">¶</span></button></div>
        <div className="sbw-row"><B label="Align Left" on>{ICON.left}</B><B label="Center">{ICON.center}</B><B label="Align Right">{ICON.right}</B><B label="Justify">{ICON.justify}</B><span className="sbw-sep"/><B label="Line and Paragraph Spacing" drop>{ICON.spacing}</B><span className="sbw-sep"/>
          <B label="Shading" drop>{ICON.shading}</B><B label="Borders" drop>{ICON.borders}</B></div>
      </div>
    </Group>
    <span className="sbw-ribbon-fold" title="Collapse the Ribbon">{Caret}</span>
  </div>;
}

// the two rulers, in centimetres from the page's margins (numbers every centimetre, a tick at each half)
function ruler(length) {
  const out = [];
  for (let k = -Math.floor(PAGE.pad / (CM / 2)); PAGE.pad + k * CM / 2 < length - 2; k++) {
    const at = PAGE.pad + k * CM / 2;
    if (k === 0 || at < 4) continue;
    out.push({at, n: k % 2 === 0 ? Math.abs(k / 2) : null});
  }
  return out;
}
const H_MARKS = ruler(PAGE.w), V_MARKS = ruler(PAGE.h);

// One line of the film, played alone (its own Player over that line's seconds, with its sound)
function LinePreview({board, cut, edits, words, layout, plan, scene, onClose}) {
  const Comp = CUT_COMPONENTS[board], player = useRef(null), fill = useRef(null), clockEl = useRef(null), [playing, setPlaying] = useState(false);
  const size = cutSizeOf(cut, edits), tall = size.height > size.width;
  const from = Math.max(0, Math.round(Math.max(0, scene.at - 0.1) * cut.fps)), to = Math.min(plan.frames - 1, Math.max(from + 2, Math.round(scene.to * cut.fps)));
  const inputProps = useMemo(() => ({words, layout, hide: null, captions: !!plan.look?.captions, only: [from / cut.fps, to / cut.fps]}), [words, layout, plan, from, to, cut.fps]);
  usePlayerVolume(player, Comp);
  const stop = useCallback(() => { if (player.current?.isPlaying()) player.current.pause(); }, []);
  useEffect(() => {
    const p = player.current;
    if (!p) return undefined;
    const paint = () => { const f = p.getCurrentFrame(); if (fill.current) fill.current.style.transform = `scaleX(${Math.min(1, Math.max(0, (f - from) / Math.max(1, to - from)))})`; if (clockEl.current) clockEl.current.textContent = `${scriptClock(f / cut.fps)} / ${scriptClock(to / cut.fps)}`; };
    const onPlay = () => { takeFloor(stop); setPlaying(true); }, onStop = () => { setPlaying(false); paint(); };
    p.addEventListener('frameupdate', paint); p.addEventListener('play', onPlay); p.addEventListener('pause', onStop); p.addEventListener('ended', onStop);
    p.seekTo(from); paint();
    try { p.play(); } catch { /* held: Play starts it */ }
    return () => { p.removeEventListener('frameupdate', paint); p.removeEventListener('play', onPlay); p.removeEventListener('pause', onStop); p.removeEventListener('ended', onStop); leaveFloor(stop); };
  }, [from, to, cut.fps, stop]);
  const toggle = () => { const p = player.current; if (!p) return; if (p.isPlaying()) { p.pause(); return; } if (p.getCurrentFrame() >= to - 1) p.seekTo(from); p.play(); };
  const again = () => { const p = player.current; if (!p) return; p.seekTo(from); p.play(); };
  return <div className={`sbw-preview${tall ? ' is-tall' : ''}`} role="dialog" aria-label="Preview of this line" onContextMenu={e => e.preventDefault()}>
    <div className="sbw-preview-head"><b>{scene.label || 'Line'}</b><span>{scriptClock(scene.at)} – {scriptClock(scene.to)}</span><button type="button" onClick={onClose} aria-label="Close the preview" title="Close (Esc)">×</button></div>
    <div className="sbw-preview-screen" onClick={toggle}>
      {Comp ? <Player ref={player} component={Comp} inputProps={inputProps} durationInFrames={plan.frames} fps={cut.fps} compositionWidth={size.width} compositionHeight={size.height} style={tall ? {height: '100%'} : {width: '100%'}}
        controls={false} clickToPlay={false} doubleClickToFullscreen={false} spaceKeyToPlayOrPause={false} numberOfSharedAudioTags={cutAudioTagsOf(board)} inFrame={from} outFrame={to} loop={false}/> : <span>This video has no film to preview</span>}
    </div>
    <div className="sbw-preview-bar">
      <button type="button" onClick={toggle} aria-label={playing ? 'Pause' : 'Play'}>{playing ? ICON.pause : ICON.play}</button>
      <div className="sbw-preview-track"><i ref={fill}/></div>
      <span ref={clockEl} className="sbw-preview-clock"/>
      <button type="button" className="is-text" onClick={again}>Replay</button>
    </div>
  </div>;
}

// `board`, `name`: the film's; `cut`, `edits`: its cut and its board's file; `onClose()`; `onGoTo(seconds)`: the film on the page stops there
export function ScriptDocWindow({board, name, cut, edits, onClose, onGoTo}) {
  const {words, layout, plan, doc} = useScript(name, cut, edits);
  const blocks = useMemo(() => { // what is never cut by a page: the title, the line under it, each scene (its time and label with what is said)
    const out = [];
    for (const p of paragraphsOf(doc)) { if (p.kind === 'line' && out.length && out[out.length - 1].scene === p.scene) out[out.length - 1].paras.push(p); else out.push({key: `${p.kind}:${p.scene ?? ''}`, scene: p.kind === 'head' ? p.scene : null, paras: [p]}); }
    return out;
  }, [doc]);
  const [max, setMax] = useState(false), [zoom, setZoom] = useState(100), [marks, setMarks] = useState(true), [pages, setPages] = useState(null), [page, setPage] = useState(1);
  const [menu, setMenu] = useState(null), [file, setFile] = useState(false), [preview, setPreview] = useState(null), [mounted, setMounted] = useState(false);
  const measure = useRef(null), scroller = useRef(null), live = useRef(null);
  live.current = {menu, file, preview, doc, onClose};
  useEffect(() => { setMounted(true); try { const kept = localStorage.getItem('storyboard:word:marks'); if (kept != null) setMarks(kept !== '0'); const z = Number(localStorage.getItem('storyboard:word:zoom')); if (z) setZoom(clampZoom(z)); } catch {} }, []);
  const flipMarks = () => setMarks(on => { try { localStorage.setItem('storyboard:word:marks', on ? '0' : '1'); } catch {} return !on; });
  const zoomTo = z => { const next = clampZoom(z); setZoom(next); try { localStorage.setItem('storyboard:word:zoom', String(next)); } catch {} };
  // the page's own keys are off while the window is open; Esc closes what is on top, Ctrl+S downloads
  useEffect(() => {
    document.body.dataset.sbwOpen = '1';
    const key = event => {
      const now = live.current;
      if (event.key === 'Escape') { event.preventDefault(); if (now.menu) setMenu(null); else if (now.file) setFile(false); else if (now.preview) setPreview(null); else now.onClose(); }
      else if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 's') { event.preventDefault(); downloadScript(now.doc); }
    };
    const away = event => { if (!event.target.closest?.('.sbw-ctx, .sbw-file-menu, .sbw-tab.is-file')) { setMenu(null); setFile(false); } };
    window.addEventListener('keydown', key); window.addEventListener('pointerdown', away, true);
    return () => { delete document.body.dataset.sbwOpen; window.removeEventListener('keydown', key); window.removeEventListener('pointerdown', away, true); };
  }, []);
  // the script in pages: each block's height is measured on a hidden copy as wide as a page's text
  useLayoutEffect(() => {
    const el = measure.current;
    if (!el) return;
    const kids = [...el.children], list = [[]];
    let used = 0;
    blocks.forEach((b, i) => { const h = kids[i]?.offsetHeight ?? 0; if (used + h > ROOM && list[list.length - 1].length) { list.push([]); used = 0; } list[list.length - 1].push(i); used += h; });
    setPages(list);
  }, [blocks, marks, mounted]);
  const sheets = pages ?? [blocks.map((b, i) => i)];
  const onScroll = () => {
    const el = scroller.current;
    if (!el) return;
    const mid = el.getBoundingClientRect().top + el.clientHeight / 2;
    let on = 1;
    el.querySelectorAll('.sbw-page').forEach((s, i) => { if (s.getBoundingClientRect().top <= mid) on = i + 1; });
    setPage(on);
    setMenu(null);
  };
  const sceneOf = id => doc.scenes.find(s => s.id === id) ?? null;
  const openMenu = (event, id) => { const scene = sceneOf(id); if (!scene) return; event.preventDefault(); setFile(false); setMenu({x: Math.min(event.clientX, window.innerWidth - 300), y: Math.min(event.clientY, window.innerHeight - 150), scene}); };
  const copyLine = scene => { try { navigator.clipboard.writeText(scene.says).catch(() => {}); } catch { /* no clipboard: nothing copied */ } };
  const block = (b, i) => <div key={b.key} className={`sbw-block${b.scene ? ' is-scene' : ''}${b.scene && (menu?.scene.id === b.scene || preview?.id === b.scene) ? ' is-picked' : ''}`} data-scene={b.scene ?? undefined} onContextMenu={b.scene ? e => openMenu(e, b.scene) : undefined}>
    {b.paras.map((p, k) => (p.kind === 'head' ? <p key={k} className="sbw-para sbw-p-head"><span className="sbw-p-time">{p.time}</span>{p.label ? `   ${p.label}` : ''}</p> : <p key={k} className={`sbw-para sbw-p-${p.kind}`}>{p.text}</p>))}
  </div>;
  if (!mounted) return null;
  return createPortal(<div className="sbw-backdrop" data-sb-ui="" onPointerDown={e => { if (e.target === e.currentTarget) onClose(); }}>
    <div className={`sbw-win${max ? ' is-max' : ''}`} role="dialog" aria-modal="true" aria-label={`${doc.file} - Word`}>
      <header className="sbw-title" onDoubleClick={e => { if (e.target === e.currentTarget) setMax(m => !m); }}>
        <div className="sbw-title-left"><i className="sbw-w">{WordMark}</i>
          <button type="button" className="sbw-tb" onClick={() => downloadScript(doc)} title="Save a copy (.docx) · Ctrl+S" aria-label="Save a copy as a Word document">{ICON.save}</button>
          <span className="sbw-tb is-still" title="Undo">{ICON.undo}{Caret}</span><span className="sbw-tb is-still is-dim" title="Redo">{ICON.redo}</span></div>
        <div className="sbw-title-name">{doc.file}<span> · Read-Only</span></div>
        <div className="sbw-title-right">
          <span className="sbw-win-b is-still" title="Minimize"><svg viewBox="0 0 10 10" aria-hidden="true"><path d="M1 5h8" stroke="currentColor" strokeWidth="1" fill="none"/></svg></span>
          <button type="button" className="sbw-win-b" onClick={() => setMax(m => !m)} title={max ? 'Restore Down' : 'Maximize'} aria-label={max ? 'Restore the window' : 'Maximize the window'}><svg viewBox="0 0 10 10" aria-hidden="true">{max ? <path d="M1 3h6v6H1zM3 3V1h6v6H7" stroke="currentColor" strokeWidth="1" fill="none"/> : <rect x="1" y="1" width="8" height="8" stroke="currentColor" strokeWidth="1" fill="none"/>}</svg></button>
          <button type="button" className="sbw-win-b is-close" onClick={onClose} title="Close" aria-label="Close the document"><svg viewBox="0 0 10 10" aria-hidden="true"><path d="M1 1l8 8M9 1l-8 8" stroke="currentColor" strokeWidth="1" fill="none"/></svg></button>
        </div>
      </header>
      <nav className="sbw-tabs" aria-label="Ribbon tabs">
        {TABS.map(t => (t === 'File' ? <button key={t} type="button" className={`sbw-tab is-file${file ? ' is-open' : ''}`} onClick={() => setFile(f => !f)} aria-haspopup="menu" aria-expanded={file}>File</button> : <span key={t} className={`sbw-tab${t === 'Home' ? ' is-on' : ''}`}>{t}</span>))}
        {file && <div className="sbw-file-menu" role="menu">
          <button type="button" role="menuitem" onClick={() => { downloadScript(doc); setFile(false); }}>{DownIcon}<span>Save a Copy (.docx)</span><kbd>Ctrl+S</kbd></button>
          <button type="button" role="menuitem" onClick={onClose}><span className="sbw-file-gap"/><span>Close</span><kbd>Esc</kbd></button>
        </div>}
      </nav>
      <Ribbon marks={marks} flipMarks={flipMarks}/>
      <div ref={scroller} className="sbw-scroll" onScroll={onScroll}>
        <div className="sbw-canvas" style={{zoom: zoom / 100}}>
          <div className="sbw-vcol"><div className="sbw-corner"/>{sheets.map((s, i) => <div key={i} className="sbw-vruler" style={{height: PAGE.h}}><i className="sbw-vruler-white" style={{top: PAGE.pad, height: ROOM}}/>{V_MARKS.map(m => <span key={m.at} className={m.n == null ? 'is-tick' : undefined} style={{top: m.at}}>{m.n}</span>)}</div>)}</div>
          <div className="sbw-sheets">
            <div className="sbw-hruler-row"><div className="sbw-hruler" style={{width: PAGE.w}}><i className="sbw-hruler-white" style={{left: PAGE.pad, width: PAGE.w - 2 * PAGE.pad}}/>{H_MARKS.map(m => <span key={m.at} className={m.n == null ? 'is-tick' : undefined} style={{left: m.at}}>{m.n}</span>)}
              <b className="sbw-ind is-first" style={{left: PAGE.pad}}/><b className="sbw-ind is-hang" style={{left: PAGE.pad}}/><b className="sbw-ind is-right" style={{left: PAGE.w - PAGE.pad}}/></div></div>
            {sheets.map((list, i) => <div key={i} className="sbw-page" style={{width: PAGE.w, height: PAGE.h, padding: PAGE.pad}}><div className={`sbw-doc${marks ? ' has-marks' : ''}`}>{list.filter(n => blocks[n]).map(n => block(blocks[n], n))}</div></div>)}{/* (`filter`: the script changed while the window is open, the pages are cut again right after) */}
          </div>
        </div>
      </div>
      <footer className="sbw-status">
        <span>Section: 1</span><span>Page {Math.min(page, sheets.length)} of {sheets.length}</span><span>{doc.words} words</span><span className="sbw-status-hint">Right-click a line to preview it in the video</span>
        <span className="sbw-status-gap"/>
        <span className="sbw-status-b">{ICON.focus}Focus</span><span className="sbw-status-b is-icon" title="Read Mode">{ICON.read}</span><span className="sbw-status-b is-icon is-on" title="Print Layout">{ICON.print}</span><span className="sbw-status-b is-icon" title="Web Layout">{ICON.web}</span>
        <button type="button" className="sbw-zoom-b" onClick={() => zoomTo(zoom - 10)} aria-label="Zoom out">−</button>
        <input type="range" className="sbw-zoom" min="40" max="200" step="10" value={zoom} onChange={e => zoomTo(Number(e.target.value))} aria-label="Zoom"/>
        <button type="button" className="sbw-zoom-b" onClick={() => zoomTo(zoom + 10)} aria-label="Zoom in">+</button>
        <button type="button" className="sbw-zoom-pct" onClick={() => zoomTo(100)} title="Zoom to 100%">{zoom}%</button>
      </footer>
      {preview && <LinePreview key={preview.id} board={board} cut={cut} edits={edits} words={words} layout={layout} plan={plan} scene={preview} onClose={() => setPreview(null)}/>}
      <div ref={measure} className={`sbw-doc sbw-measure${marks ? ' has-marks' : ''}`} style={{width: PAGE.w - 2 * PAGE.pad}} aria-hidden="true">{blocks.map((b, i) => block(b, i))}</div>
    </div>
    {menu && <div className="sbw-ctx" role="menu" style={{left: menu.x, top: menu.y}} onContextMenu={e => e.preventDefault()}>
      <button type="button" role="menuitem" onClick={() => { setPreview(menu.scene); setMenu(null); }}>{ICON.play}<span>Preview this line in the video</span><kbd>{scriptClock(menu.scene.at)}</kbd></button>
      <button type="button" role="menuitem" onClick={() => { const at = menu.scene.at; setMenu(null); onGoTo?.(at); onClose(); }}>{ICON.goto}<span>Go to this line on the video</span></button>
      <hr/>
      <button type="button" role="menuitem" onClick={() => { copyLine(menu.scene); setMenu(null); }}>{ICON.copy}<span>Copy the line</span></button>
    </div>}
  </div>, document.body);
}
