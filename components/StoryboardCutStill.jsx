'use client';
// THE EDITABLE VERSION OF A FILM, ABOVE ITS VIDEO (the user, 2026-12-07, on Website videos: "when I double click the video it opens up an editable version of the
// video above, where it doesn't have the motion but every assets used in video", "I should be able to edit everything, replace images, and change text", "do it just
// for training innovation"; written, NOT tested: no browser was opened).
//
// A double-click on the video (components/StoryboardRemotionCut.jsx, a film of `EDITABLE_FILMS`) holds it and opens this over the video's title: THE SAME FRAME AS A
// STILL (Remotion's Thumbnail: the film's own composition at that frame, so every text and picture of it is there, each its own piece of the page), with no motion.
//   - the pointer lights up what is under it;
//   - a click on a TEXT retypes it in place (Enter keeps, Esc leaves, emptied: the film's own text back);
//   - a click on a PICTURE opens "Replace picture" (a file from the computer; a file can also be dropped on the picture) and, once replaced, "Put the original back";
//   - the still follows the video while it is held: move the video's bar, or use the two scene buttons here, to get to another moment.
// What is changed is THE FILM'S: kept with its words (lib/remotion/cutReplaced.mjs), drawn by the film's frame (CutParts.jsx `useReplaced`) in the video under it, on
// the landing page and in a render. A replaced text is replaced everywhere the film writes exactly that text, a replaced picture everywhere the film shows that file.
// The film's own words (title, key words, labels, the narrator's lines) are retyped with their own keys, as a double-click on the video did; a timer or a count is
// the film's and is not retyped. Videos inside the film are not replaced here.
import {useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState} from 'react';
import {Thumbnail} from '@remotion/player';
import {STAGE_H, STAGE_W} from '@/lib/storyboardLayers.mjs';
import {linesOfWords} from '@/lib/remotion/cutCore.mjs';
import {wrapVoice} from '@/lib/remotion/cutTitles.mjs';
import {imageKey, pathOfSrc, replacedOf, replacedValue, textKey, urlIn} from '@/lib/remotion/cutReplaced.mjs';
import './StoryboardCutStill.css';

const LIVE = /^[\d\s:.,%+\-–/×()#]*$/; // (a timer, a count, a date's digits: it follows the film)
const within = (v, a, b) => Math.max(a, Math.min(b, v));
const tidy = s => String(s ?? '').replace(/\s+/g, ' ').trim();
const fine = seconds => { const c = Math.max(0, Math.round(seconds * 100)); return `${Math.floor(c / 6000)}:${String(Math.floor(c / 100) % 60).padStart(2, '0')}.${String(c % 100).padStart(2, '0')}`; };
// how much of an element is seen through what it is in (a layer the film keeps at no opacity is not there)
const seen = (el, root) => { let o = 1; for (let n = el; n && n !== root && o >= 0.05; n = n.parentElement) { const s = getComputedStyle(n); if (s.visibility === 'hidden' || s.display === 'none') return 0; o *= Number(s.opacity); } return o; };
// an element that hides what is under it (a card's white, a page): the pointer is on IT, not on a text behind it
const solid = el => { const s = getComputedStyle(el), m = /rgba?\(([^)]+)\)/.exec(s.backgroundColor), p = m ? m[1].split(/[,/ ]+/).filter(Boolean).map(Number) : null; return !!(p && (p.length < 4 || p[3] >= 0.6)) || s.backgroundImage !== 'none'; };
// the picture an element shows: {path: the film's own path in public/, replaced}
const pictureOf = el => {
  if (el.tagName === 'IMG') { const path = pathOfSrc(el.__rc?.orig ?? el.getAttribute('src'), document.baseURI); return path ? {path, replaced: !!el.__rc} : null; }
  const bg = el.style?.backgroundImage;
  if (!bg || !bg.includes('url(')) return null;
  const path = pathOfSrc(urlIn(el.__rcBg?.orig ?? bg), document.baseURI);
  return path ? {path, replaced: !!el.__rcBg} : null;
};
// What of the film is under the pointer, the topmost first (the still's own stylesheet lets every piece of the film answer the pointer; `hit` is this component's
// layer over the film, taken out of the way for the question): the film's own words, a picture, a text
function assetAt(root, hit, x, y) {
  hit.style.pointerEvents = 'none';
  const under = document.elementsFromPoint(x, y);
  hit.style.pointerEvents = '';
  for (const el of under) {
    if (el === root || !root.contains(el) || seen(el, root) < 0.05) continue;
    const word = el.closest('[data-rc-text]');
    if (word && root.contains(word)) return {kind: 'word', id: word, key: word.dataset.rcText, rect: word.getBoundingClientRect()};
    if (el.tagName === 'IMG') { const p = pictureOf(el); return p ? {kind: 'image', id: el, ...p, rect: el.getBoundingClientRect()} : null; }
    if (el.tagName === 'VIDEO' || el.tagName === 'CANVAS') return null;
    for (const n of el.childNodes) {
      if (n.nodeType !== 3 || !n.data.trim()) continue;
      const range = document.createRange();
      range.selectNodeContents(n);
      const lines = [...range.getClientRects()];
      if (!lines.some(r => x >= r.left - 3 && x <= r.right + 3 && y >= r.top - 3 && y <= r.bottom + 3)) continue;
      const original = tidy(n.__rc?.orig ?? n.data);
      if (LIVE.test(original)) return null;
      return {kind: 'text', id: n, shown: tidy(n.data), original, replaced: !!n.__rc, rect: range.getBoundingClientRect(), line: lines[0]?.height ?? 0};
    }
    const p = pictureOf(el);
    if (p) return {kind: 'image', id: el, ...p, rect: el.getBoundingClientRect()};
    if (solid(el)) return null;
  }
  return null;
}
const LABEL = {word: 'The film’s words · click to retype', text: 'Text · click to retype', image: 'Picture · click to replace'};

export default function StoryboardCutStill({board, cut, Comp, plan, size, words, layout, captions, frame, stops, onCutText, onSeek, onClose, onReveal}) {
  const box = useRef(null), screen = useRef(null), hit = useRef(null), area = useRef(null), fileEl = useRef(null), raf = useRef(0), last = useRef(null), hoverId = useRef(null);
  const [hover, setHover] = useState(null), [edit, setEdit] = useState(null), [pick, setPick] = useState(null), [busy, setBusy] = useState(false), [note, setNote] = useState('');
  const editRef = useRef(null), pickRef = useRef(null); editRef.current = edit; pickRef.current = pick;
  const replaced = useMemo(() => replacedOf(words), [words]), now = frame / cut.fps;
  const inputProps = useMemo(() => ({words, layout, hide: edit?.kind === 'word' ? edit.key : null, captions, only: null}), [words, layout, edit, captions]);
  // a box of the page (client px) in the still's own px
  const boxOf = useCallback(r => { const S = screen.current.getBoundingClientRect(), k = S.width / STAGE_W || 1; return {x: (r.left - S.left) / k, y: (r.top - S.top) / k, w: r.width / k, h: r.height / k}; }, []);
  const find = useCallback((x, y) => (screen.current && hit.current ? assetAt(screen.current, hit.current, x, y) : null), []);

  useEffect(() => { onReveal?.(box.current); }, []); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => () => cancelAnimationFrame(raf.current), []);
  useEffect(() => { hoverId.current = null; setHover(null); setPick(null); }, [frame]); // (another moment: what was lit is no longer there)

  // the pointer lights up what is under it
  const move = event => {
    if (editRef.current || pickRef.current) return;
    last.current = {x: event.clientX, y: event.clientY};
    if (raf.current) return;
    raf.current = requestAnimationFrame(() => {
      raf.current = 0;
      const at = last.current, a = at && find(at.x, at.y);
      if ((a?.id ?? null) === hoverId.current) return;
      hoverId.current = a?.id ?? null;
      setHover(a ? {kind: a.kind, box: boxOf(a.rect)} : null);
    });
  };
  const leave = () => { last.current = null; hoverId.current = null; setHover(null); };

  // a click: a text is retyped, a picture is replaced
  const click = event => {
    if (busy) return;
    if (pickRef.current) { setPick(null); return; }
    const a = find(event.clientX, event.clientY);
    setNote('');
    if (!a) return;
    const b = boxOf(a.rect);
    hoverId.current = null; setHover(null);
    if (a.kind === 'image') { setPick({path: a.path, replaced: a.replaced, box: b}); return; }
    if (a.kind === 'word') {
      const text = plan.textOf?.(a.key);
      if (!text) return;
      const lines = text.voice ? linesOfWords(text.lines.join(' ')) : text.lines, x = within(b.x - 16, 10, STAGE_W - 330), w = within(b.w + 160, 320, STAGE_W - 10 - x);
      setEdit({kind: 'word', key: a.key, lines, original: text.original, voice: !!text.voice, box: {x, y: within(b.y - 10, 0, STAGE_H - 80), w, h: b.h + 20}, size: 30});
      return;
    }
    const k = (screen.current.getBoundingClientRect().width / STAGE_W) || 1, size = within(Math.round((a.line / k) * 0.74), 15, 64), x = within(b.x - 10, 4, STAGE_W - 244), w = within(b.w + 90, 240, STAGE_W - 4 - x);
    setEdit({kind: 'text', original: a.original, lines: [a.shown], box: {x, y: within(b.y - 8, 0, STAGE_H - 60), w, h: b.h + 16}, size});
  };
  useLayoutEffect(() => { // (the box takes the keyboard, its words picked, as tall as they are)
    const el = area.current;
    if (!edit || !el) return;
    el.focus({preventScroll: true}); el.select();
    el.style.height = 'auto'; el.style.height = `${Math.max(el.scrollHeight, edit.box.h)}px`;
  }, [edit]);
  const keep = useCallback(() => {
    const ed = editRef.current;
    if (!ed) return;
    editRef.current = null; setEdit(null);
    const typed = area.current?.value ?? ed.lines.join('\n');
    if (ed.kind === 'word') { onCutText(cut.id, ed.key, ed.voice ? wrapVoice(typed) : typed, ed.voice ? [wrapVoice(ed.original.join(' '))] : ed.original); return; }
    const to = tidy(typed);
    onCutText(cut.id, textKey(ed.original), !to || to === ed.original ? '' : replacedValue(ed.original, to), []); // (emptied, or the film's own text typed again: the film's own)
  }, [cut.id, onCutText]);
  const editKey = event => {
    event.stopPropagation();
    if (event.key === 'Escape') { event.preventDefault(); editRef.current = null; setEdit(null); }
    else if (event.key === 'Enter' && !event.shiftKey) { event.preventDefault(); keep(); }
  };
  const grow = event => { const el = event.currentTarget; el.style.height = 'auto'; el.style.height = `${el.scrollHeight}px`; };

  // a picture replaced by a file: the file is kept by the site, then the film is told
  const replaceWith = useCallback(async (path, file) => {
    if (!file || !path) return;
    setBusy(true); setNote('');
    try {
      const body = new FormData();
      body.append('file', file); body.append('board', board);
      const res = await fetch('/api/storyboard/asset', {method: 'POST', body}), json = await res.json().catch(() => ({}));
      if (!res.ok || !json.path) throw new Error(json.error || (res.status === 404 ? 'A picture can be replaced on the local site only.' : 'The picture could not be kept.'));
      onCutText(cut.id, imageKey(path), replacedValue(path, json.path), []);
      setNote(json.renders ? 'Picture replaced.' : 'Picture replaced on the site. The render project was not found: a render would still show the old picture.');
    } catch (error) { setNote(error.message || 'The picture could not be replaced.'); }
    setBusy(false); setPick(null);
  }, [board, cut.id, onCutText]);
  const onFile = event => { const file = event.target.files?.[0], p = pickRef.current; event.target.value = ''; if (file && p) replaceWith(p.path, file); };
  const putBack = () => { const p = pickRef.current; if (p) onCutText(cut.id, imageKey(p.path), '', []); setPick(null); };
  const allBack = () => { for (const key of replaced.keys) onCutText(cut.id, key, '', []); setNote(''); setPick(null); };

  // a file dropped on a picture replaces it (listened to on the layer itself, so the page under it does not also take the file as a reference)
  useEffect(() => {
    const el = hit.current;
    if (!el) return undefined;
    const files = event => [...(event.dataTransfer?.types ?? [])].includes('Files');
    const over = event => { if (!files(event)) return; event.preventDefault(); event.stopPropagation(); event.dataTransfer.dropEffect = 'copy'; };
    const drop = event => {
      if (!files(event)) return;
      event.preventDefault(); event.stopPropagation();
      const file = [...event.dataTransfer.files].find(f => /^image\//.test(f.type)), a = find(event.clientX, event.clientY);
      if (file && a?.kind === 'image') replaceWith(a.path, file); else setNote('Drop a picture file on a picture of the film to replace it.');
    };
    el.addEventListener('dragover', over); el.addEventListener('drop', drop);
    return () => { el.removeEventListener('dragover', over); el.removeEventListener('drop', drop); };
  }, [find, replaceWith]);

  // Esc closes (first the picture's menu), before the page takes the key
  useEffect(() => {
    const key = event => {
      if (event.key !== 'Escape' || editRef.current) return;
      const el = event.target;
      if (el instanceof Element && el.matches('input, textarea, select, [contenteditable]')) return;
      event.stopPropagation();
      if (pickRef.current) setPick(null); else onClose();
    };
    window.addEventListener('keydown', key, true);
    return () => window.removeEventListener('keydown', key, true);
  }, [onClose]);

  // the scenes: each one a little before its end, where all of it is on the picture
  const next = stops.find(s => s > now + 0.06), prev = [...stops].reverse().find(s => s < now - 0.06);
  const stopAll = event => event.stopPropagation();
  const menu = pick && {x: within(pick.box.x, 8, STAGE_W - 568), y: pick.box.y + pick.box.h + 14 > STAGE_H - 120 ? Math.max(8, pick.box.y - 118) : pick.box.y + pick.box.h + 14};
  return <div ref={box} className="sb-st" data-sb-ui="" onDoubleClick={stopAll} onContextMenu={event => { event.preventDefault(); event.stopPropagation(); }}>
    <div className="sb-st-bar">
      <b>Editable version</b>
      <span className="sb-st-time">{fine(now)}</span>
      <button type="button" disabled={prev == null} onClick={() => onSeek(prev)} title="The scene before">‹ Scene</button>
      <button type="button" disabled={next == null} onClick={() => onSeek(next)} title="The next scene">Scene ›</button>
      <span className="sb-st-hint">{busy ? 'Keeping the picture…' : note || 'Click a text to retype it · click a picture to replace it'}</span>
      {replaced.n ? <button type="button" className="is-quiet" onClick={allBack} title="Every replaced text and picture of this film goes back to the film’s own">{replaced.n} replaced · put all back</button> : null}
      <button type="button" className="is-close" onClick={onClose} title="Close (Esc)">Close</button>
    </div>
    <div ref={screen} className="sb-st-screen" style={{width: STAGE_W, height: STAGE_H}}>
      <Thumbnail component={Comp} inputProps={inputProps} frameToDisplay={within(frame, 0, plan.frames - 1)} durationInFrames={plan.frames} fps={cut.fps} compositionWidth={size.width} compositionHeight={size.height}
        style={{position: 'absolute', inset: 0, width: '100%', height: '100%'}}/>
      <div ref={hit} className={`sb-st-hit${hover ? ' is-on' : ''}`} onPointerMove={move} onPointerLeave={leave} onClick={click}/>
      {hover && !edit && !pick ? <i className={`sb-st-lit is-${hover.kind}`} style={{left: hover.box.x, top: hover.box.y, width: hover.box.w, height: hover.box.h}}><em style={hover.box.y < 60 ? {top: '100%', bottom: 'auto', marginTop: 8} : undefined}>{LABEL[hover.kind]}</em></i> : null}
      {pick ? <>
        <i className="sb-st-lit is-image is-picked" style={{left: pick.box.x, top: pick.box.y, width: pick.box.w, height: pick.box.h}}/>
        <div className="sb-st-menu" style={{left: menu.x, top: menu.y}} onPointerDown={stopAll} onClick={stopAll}>
          <button type="button" disabled={busy} onClick={() => fileEl.current?.click()}>Replace picture…</button>
          {pick.replaced ? <button type="button" disabled={busy} className="is-quiet" onClick={putBack}>Put the original back</button> : null}
        </div>
      </> : null}
      {edit ? <>
        <textarea ref={area} className={`sb-st-edit is-${edit.kind}`} style={{left: edit.box.x, top: edit.box.y, width: edit.box.w, minHeight: edit.box.h, fontSize: edit.size}} defaultValue={edit.lines.join('\n')} rows={Math.max(1, edit.lines.length)}
          spellCheck={false} aria-label="Retype the text" onKeyDown={editKey} onInput={grow} onBlur={keep} onPointerDown={stopAll} onClick={stopAll} onDoubleClick={stopAll}/>
        <span className="sb-st-tip" style={{left: edit.box.x, top: edit.box.y}}>{edit.kind === 'word' ? 'Enter: keep · Shift+Enter: a new line · Esc: leave it' : 'Enter: keep · Esc: leave it · empty: the film’s own text'}</span>
      </> : null}
      <input ref={fileEl} type="file" accept="image/png,image/jpeg,image/webp,image/gif,image/avif" hidden onChange={onFile}/>
    </div>
  </div>;
}
