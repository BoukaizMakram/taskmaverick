'use client';
// A board's Remotion cut on the All videos page (the user, 2026-11-04: "give me another variation ... in increased efficiency, use remotion for this variation"): when the variation that plays is the look
// `remotion` (lib/storyboardVariations.mjs) and the board has a cut (lib/remotion/cuts.mjs), its video is THIS: Remotion's Player playing the composition (components/remotion/), in the same frame, with the
// same bar (play, the seek bar, the clock) as a stitched video (StoryboardAllVideos.jsx `Stitched`). What the page does with a video works here too: a press selects it, a click plays or pauses, the
// Comment tool (C) puts a pin at the second it is on, a pin shows only in its scene (a sentence of the cut), it is dragged, right-clicked, listed in the inspector; a right-click opens the page's menu.
// A double-click on its words retypes them (the user, 2026-11-05: "is it possible to do it right now in the website double click" -> "Yes, build it"): the sentence, the label over it or the title. The cut
// stops, the words are a text box in their place (Enter keeps them, Shift+Enter a new line, Esc leaves them as they were; emptied, the narration's words come back), and they are kept in the board's file
// (`edits.cuts`, lib/remotion/cutWords.mjs: `onCutText`). The cut is made again from them (`make(words)`), its length too, and the MP4 render reads the same file.
// A NARRATOR'S VARIATION (the plan says `narrated`) has the narrator's script over the picture, in the room under the purple title (the user, 2026-11-18: "add the narator script for each scene on
// top of the video ... in the website UI so I can edit it and generate voice"; written, NOT tested): the line of the scene the video is on, retyped in place, with a Generate voice button
// (components/StoryboardScriptBar.jsx). It is the page's, never in the film.
// `io`: the page's (the Cell's) {commentTool, pinSel, ops, onPin(part, id, fresh), onMenu(event, info), onPinMenu(event, part, c), videos, onTiming, onCutText(cutId, key, text, original)}.
import {useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState} from 'react';
import {Player} from '@remotion/player';
import StoryboardPins from './StoryboardPins';
import StoryboardScriptBar from './StoryboardScriptBar';
import {FullscreenButton, useVideoFullscreen} from './StoryboardFullscreen';
import {VolumeControl, usePlayerVolume} from './StoryboardVolume'; // (the sound's volume on the bar, one for every video of the page: the user, 2026-12-01)
import {CUT_COMPONENTS} from './remotion';
import {commentsOf} from '@/lib/storyboardComments.mjs';
import {ALL_LAYOUT, placeKeyOf, stitchedComments} from '@/lib/storyboardAllVideos.mjs';
import {STAGE_H, STAGE_W} from '@/lib/storyboardLayers.mjs';
import {clock} from '@/lib/storyboardPlayer.mjs';
import {cutAudioTagsOf, cutLayoutOf, cutPartOf, cutSizeOf} from '@/lib/remotion/cuts.mjs';
import {cutWordsOf} from '@/lib/remotion/cutWords.mjs';
import {linesOfWords} from '@/lib/remotion/cutCore.mjs';
import {MOBILE} from '@/lib/remotion/mobileCore.mjs';
import {wrapVoice} from '@/lib/remotion/cutTitles.mjs';
import {leaveFloor, takeFloor} from '@/lib/storyboardOnePlays.mjs';
import {illustrationPart} from '@/lib/storyboardIllustrations.mjs';
import './StoryboardRemotionCut.css';

const Icon = {
  big: <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.2v13.6a1 1 0 0 0 1.5.86l11-6.8a1 1 0 0 0 0-1.72l-11-6.8A1 1 0 0 0 8 5.2Z"/></svg>,
  pause: <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="5" width="4.2" height="14" rx="1.2"/><rect x="13.8" y="5" width="4.2" height="14" rx="1.2"/></svg>,
};
const round2 = n => Math.round(n * 100) / 100;
// where the text box of a retyped text is (stage px), from the box of the words on the picture: a sentence starts where it starts (left-aligned) and has room to grow to the right, the label at its left
// ends where it ends (right-aligned) and grows to the left (the user, 2026-11-05: the label at the left of the sentence), the title the picture's width (a text of the UI: its own box, a little wider)
const editBox = (kind, b) => {
  if (kind === 'ui') return {x: b.x - 6, w: Math.max(b.w + 90, 170), y: b.y - 4, h: b.h + 8};
  if (kind === 'title') return {x: 80, w: 1440, y: b.y - 12, h: b.h + 24};
  if (kind === 'kicker') { const w = Math.max(b.w + 100, 260), right = b.x + b.w + 12; return {x: Math.max(20, right - w), w: Math.min(w, right - 20), y: b.y - 10, h: b.h + 20}; }
  const x = b.x - 12; return {x, w: Math.min(STAGE_W - 20 - x, Math.max(b.w + 120, 560)), y: b.y - 8, h: b.h + 16};
};
// ... on a MOBILE film (a vertical picture in the middle of the page's 16:9 screen, `TALL_K` screen px a px of it): the words are centered there, so the box is centered on them, no wider
// than the picture, and its letters are the film's own size on the page (`tallSize`)
const TALL_K = STAGE_H / MOBILE.h, TALL_W = MOBILE.w * TALL_K;
const tallBox = (kind, b) => { const w = kind === 'ui' ? Math.max(b.w + 60, 140) : Math.min(TALL_W - 16, Math.max(b.w + 80, 300)), x = Math.max((STAGE_W - TALL_W) / 2 + 8, Math.min((STAGE_W + TALL_W) / 2 - 8 - w, b.x + b.w / 2 - w / 2)); return {x, w, y: b.y - 6, h: b.h + 12}; };
const tallSize = kind => (kind === 'ui' ? null : Math.round((kind === 'title' ? 60 : kind === 'kicker' ? 26 : MOBILE.words.size) * TALL_K * 10) / 10);
const UI_KEY = /^(mission|schedule|person|board):/; // (the texts of the UI: one line each, lib/remotion/cutWords.mjs)
const kindOf = key => (UI_KEY.test(key) ? 'ui' : key === 'title' ? 'title' : key.endsWith(':kicker') ? 'kicker' : 'lines');

// `clip` ({id, name, layout}): THE FILM SHOWN AS ONE OF ITS ILLUSTRATIONS (lib/storyboardIllustrations.mjs; the user, 2026-12-01: "alll illustrations in videos put them to the
// right side of the videos ... so I can comment on them"; written, NOT tested): the same composition, in the telling the illustration is drawn in (`clip.layout`, whatever
// variation the board plays), played only from the illustration's first second to its last (the plan's `illustrations`; the Player's `inFrame` / `outFrame`), round and round.
// Its bar is the clip's (its seek bar and its clock are the clip's own seconds), its comments are its own (`illustrationPart`: their seconds are the film's), it has no script
// box and its words are not retyped there. Held, it shows a picture well into it (`CLIP_POSTER` of its way); its first play starts at its beginning.
const CLIP_POSTER = 0.62;
export default function StoryboardRemotionCut({entry, cut, edits, onTotal, io, clip = null}) {
  const board = entry.board, {commentTool, pinSel, ops, onPin, onMenu, onPinMenu, videos, onTiming, onCutText} = io;
  const part = useMemo(() => (clip ? illustrationPart(entry.of ?? entry.name, clip) : cutPartOf(board)), [board, clip, entry.of, entry.name]), Comp = CUT_COMPONENTS[board];
  const player = useRef(null), trackEl = useRef(null), fillEl = useRef(null), knobEl = useRef(null), clockEl = useRef(null), screenEl = useRef(null), pinsEl = useRef(null), scrub = useRef(null), editEl = useRef(null);
  const [playing, setPlaying] = useState(false), [started, setStarted] = useState(false);
  // the cut as the board's file has its words
  const words = useMemo(() => cutWordsOf(edits, cut.id), [edits?.cuts, cut.id]); // eslint-disable-line react-hooks/exhaustive-deps
  const layout = clip ? clip.layout : cutLayoutOf(edits); // (how the variation that plays lays the cut out: Improved Quality's mission words beside it, or 'under' it; a clip: its own telling)
  // (the picture's size: the mobile variation is a vertical picture, 1080 x 1920, lib/remotion/mobileCore.mjs; the Player fits it in the page's 16:9 screen, in its middle, and the
  // film draws itself for a portrait picture. The user, 2026-11-23: "make a mobile variation (vertical videos instead of horizontal)")
  const size = clip ? {width: cut.width, height: cut.height} : cutSizeOf(cut, edits), tall = size.height > size.width;
  const plan = useMemo(() => cut.make(words, {layout}), [cut, words, layout]);
  // the seconds the bar runs over: the whole film, or a clip's own (the film's real seconds: the plan says a clip's in its own, `realAt`)
  const span = useMemo(() => {
    const it = clip ? plan.illustrations?.find(x => x.id === clip.id) : null, real = s => (plan.realAt ? plan.realAt(s) : s);
    return it ? {from: Math.max(0, real(it.from)), to: Math.min(plan.seconds, real(it.to))} : {from: 0, to: plan.seconds};
  }, [clip, plan]);
  const total = span.to - span.from, inFrame = clip ? Math.max(0, Math.round(span.from * cut.fps)) : null, outFrame = clip ? Math.min(plan.frames - 1, Math.max((inFrame ?? 0) + 1, Math.round(span.to * cut.fps))) : null;
  // the text being retyped: {key, kind, lines, original, box}
  const [editing, setEditing] = useState(null), editingRef = useRef(null); editingRef.current = editing;
  // THE CAPTIONS' CONTROL (the user, 2026-11-27: "just a caption control ... like how videos of real softwares do it"; written, NOT tested): a film whose telling has captions
  // (`plan.look.captions`: the key-words variation, lib/remotion/cutCaptions.mjs) has a CC button on its bar; on (the default), the film draws what the voice says at the bottom
  // of the picture (`captions`, an input prop). Remembered by board
  const hasCc = !!plan.look?.captions, [cc, setCc] = useState(true);
  useEffect(() => { try { const kept = localStorage.getItem(`storyboard:cc:${board}`); if (kept != null) setCc(kept !== '0'); } catch {} }, [board]);
  const flipCc = () => setCc(on => { try { localStorage.setItem(`storyboard:cc:${board}`, on ? '0' : '1'); } catch {} return !on; });
  const inputProps = useMemo(() => ({words, layout, hide: editing?.key ?? null, captions: hasCc && cc, only: clip ? [span.from, span.to] : null}), [words, layout, editing?.key, hasCc, cc, clip, span]);
  const comments = commentsOf(edits, part.title), picked = pinSel && pinSel.board === board && pinSel.title === part.title ? pinSel.id : null;
  const numbered = useMemo(() => stitchedComments([part], edits), [part, edits?.comments, edits?.variations]); // eslint-disable-line react-hooks/exhaustive-deps
  // a narrator's variation: the film's scenes in order (the opening title, then each title from the second its label comes in), with what the narrator says for each, and the one the video is on
  // (`titleKey`: the scene is the opening title ('title') or a closing title (its sentence's id, `closing`): what is typed in its script box is the title too, StoryboardScriptBar.jsx)
  const rows = useMemo(() => (plan.narrated && !clip ? [{id: 'title', at: 0, says: plan.voiceTitle ?? '', screen: plan.title.lines.join(' '), label: null, titleKey: 'title'},
    // (the key-words telling, `plan.look.keywords`: the small box over the script has the scene's KEY WORDS, what the film shows of it, not the label it does not show; kept under '<id>:key')
    ...[...plan.captions].sort((a, b) => a.at - b.at).map(c => ({id: c.id, at: plan.realAt ? plan.realAt(c.at) : c.at, says: c.voice ?? '', screen: c.lines.join(' '),
      label: c.closing ? null : plan.look?.keywords ? (c.key ?? []).join(' ') || null : (c.kickerLines ?? [c.kicker ?? '']).join(' ') || null, labelKey: plan.look?.keywords ? `${c.id}:key` : null, titleKey: c.closing ? c.id : null}))] : null), [plan, clip]); // (`realAt`: the video's own second for a plan's; a narrator's film plays each scene in the time his line takes, lib/remotion/cutCore.mjs `FIT`)
  const [scene, setScene] = useState('title'), sceneRef = useRef('title');
  const live = useRef(null); live.current = {comments, picked, started, plan, rows, span};
  useEffect(() => { onTotal?.(total); }, [total]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { if (!clip) onTiming(board, {[part.id]: 0}); }, [board, part]); // eslint-disable-line react-hooks/exhaustive-deps

  const now = useCallback(() => (player.current?.getCurrentFrame() ?? 0) / cut.fps, [cut.fps]);
  // the pins of the scene the video is on (the picked one always), the bar, the knob, the clock. NO PIN WHILE THE FILM PLAYS by itself (the user, 2026-11-19: "don't show comments when
  // playing normal, if I move the timeline manually show it it's fine"; `rolling`): held, or moved by hand on the bar, they are there
  const paint = useCallback(() => {
    const t = now(), {comments: list, picked: id, plan: p, rows: scenes, span: sp} = live.current, root = pinsEl.current, planOf = s => (p.planAt ? p.planAt(s) : s), scene = p.sceneAt(planOf(t)), rolling = !!player.current?.isPlaying() && !scrub.current;
    if (scenes) { let on = scenes[0].id; for (const r of scenes) if (r.at - 0.05 <= t) on = r.id; if (on !== sceneRef.current) { sceneRef.current = on; setScene(on); } } // (the script bar follows the video: drawn again only when the scene changes)
    if (root) for (const el of root.children) { const c = list.find(x => x.id === el.dataset.id); el.hidden = rolling || !(c && !c.done && (c.id === id || p.sceneAt(planOf(c.at)) === scene)); }
    const all = sp.to - sp.from, at = all > 0 ? Math.min(1, Math.max(0, (t - sp.from) / all)) : 0;
    if (fillEl.current) fillEl.current.style.transform = `scaleX(${at})`;
    if (knobEl.current) knobEl.current.style.left = `${at * 100}%`;
    if (clockEl.current) clockEl.current.textContent = `${clock(Math.max(0, t - sp.from))} / ${clock(all)}`;
  }, [now]);
  useLayoutEffect(() => { paint(); }, [comments, picked, playing, plan, paint]);
  const stop = useCallback(() => { if (player.current?.isPlaying()) player.current.pause(); }, []);
  useEffect(() => {
    const p = player.current;
    if (!p) return undefined;
    const onPlay = () => { takeFloor(stop); setPlaying(true); setStarted(true); }, onStop = () => { setPlaying(false); paint(); }; // (`takeFloor`: the video that was playing on the page stops, lib/storyboardOnePlays.mjs)
    p.addEventListener('frameupdate', paint); p.addEventListener('play', onPlay); p.addEventListener('pause', onStop); p.addEventListener('ended', onStop);
    return () => { p.removeEventListener('frameupdate', paint); p.removeEventListener('play', onPlay); p.removeEventListener('pause', onStop); p.removeEventListener('ended', onStop); };
  }, [paint, stop]);
  useEffect(() => () => leaveFloor(stop), [stop]);
  const seekTo = useCallback(seconds => { const {plan: p, span: sp} = live.current, f = Math.round(Math.max(sp.from, Math.min(sp.to, seconds)) * cut.fps); player.current?.seekTo(Math.max(0, Math.min(p.frames - 1, f))); setStarted(true); paint(); }, [cut.fps, paint]);
  // (a clip that was never played starts at its beginning: held, it stands on its poster picture)
  const toggle = () => { const p = player.current; if (!p || editingRef.current) return; if (clip && !live.current.started) seekTo(live.current.span.from); setStarted(true); if (p.isPlaying()) p.pause(); else p.play(); };
  // Fullscreen (the user, 2026-11-23: "add fullscreen button to videos in storyboard", "even for mobile"; components/StoryboardFullscreen.jsx): the picture and its bar; what
  // must fit the screen is the whole 16:9 picture, or the vertical film alone when the mobile variation plays
  const fs = useVideoFullscreen({width: tall ? TALL_W : STAGE_W, height: STAGE_H, play: toggle});
  // THE SOUND'S VOLUME (the user, 2026-12-01: "add sound volume to change it"; components/StoryboardVolume.jsx): the page's one volume on this Player, now and when it changes
  usePlayerVolume(player, Comp);
  // A reload keeps the video on the second it was at (as a stitched video: placeKeyOf)
  useEffect(() => {
    // (a clip: its poster picture, well into it; its place is not kept)
    if (clip) { const sp = live.current.span, f = Math.round((sp.from + (sp.to - sp.from) * CLIP_POSTER) * cut.fps); player.current?.seekTo(Math.max(0, Math.min(live.current.plan.frames - 1, f))); paint(); return undefined; }
    let place = null;
    try { place = JSON.parse(localStorage.getItem(placeKeyOf(board))); } catch {}
    if (place?.part === part.id) seekTo(Number(place.at) || 0);
    const keep = () => { if (!live.current.started) return; try { localStorage.setItem(placeKeyOf(board), JSON.stringify({part: part.id, at: round2(now())})); } catch {} };
    const hide = () => { if (document.visibilityState === 'hidden') keep(); };
    window.addEventListener('pagehide', keep); document.addEventListener('visibilitychange', hide);
    return () => { keep(); window.removeEventListener('pagehide', keep); document.removeEventListener('visibilitychange', hide); };
  }, [board, part, now, seekTo, span.from, span.to]); // eslint-disable-line react-hooks/exhaustive-deps
  // A comment clicked in the inspector: the video stops on it (a clip is known by its board and its part)
  useEffect(() => { const key = clip ? `${board}#${part.id}` : board, go = (id, at) => { if (id !== part.id) return; stop(); seekTo(at); }; videos.set(key, go); return () => { videos.delete(key); }; }, [videos, board, part, stop, seekTo, clip]);

  // the bar
  const secondsAt = event => { const r = trackEl.current.getBoundingClientRect(), sp = live.current.span; return sp.from + Math.min(1, Math.max(0, (event.clientX - r.left) / Math.max(1, r.width))) * (sp.to - sp.from); };
  const pressBar = event => { if (event.button !== 0) return; event.preventDefault(); event.currentTarget.setPointerCapture(event.pointerId); scrub.current = {resume: !!player.current?.isPlaying()}; stop(); seekTo(secondsAt(event)); };
  const dragBar = event => { if (scrub.current) seekTo(secondsAt(event)); };
  const releaseBar = () => { const s = scrub.current; scrub.current = null; if (s?.resume) player.current?.play(); };
  // the picture: a click plays or pauses (with the Comment tool: a comment there, at this second), a right-click opens the page's menu
  const pointOf = event => { const r = screenEl.current.getBoundingClientRect(); return r.width ? {x: round2((event.clientX - r.left) / r.width * STAGE_W), y: round2((event.clientY - r.top) / r.height * STAGE_H)} : null; };
  const click = event => {
    if (event.detail > 1) return;
    if (!commentTool) { toggle(); return; }
    const point = pointOf(event);
    if (!point) return;
    stop();
    const id = ops.addTo(board, part.title, {x: point.x, y: point.y, at: round2(now()), text: ''});
    if (id) onPin(part, id, true);
  };
  const menu = event => { event.preventDefault(); stop(); onMenu(event, {board, name: entry.name, part, at: round2(now()), point: pointOf(event), cut: true, clip: !!clip}); };
  const pickPin = c => { stop(); onPin(part, c.id, false); };

  // ---- retyping a text of the cut ----
  // the text under the pointer: one of the composition's `data-rc-text` (the picture lets every press through to the click layer, so they are found by their boxes), the one on top first, and only one that
  // is seen (its own opacity and its parents': at a new scene the art is there unseen under the words in the middle)
  const seen = (el, root) => { let o = 1; for (let n = el; n && n !== root && o >= 0.05; n = n.parentElement) { const s = getComputedStyle(n); if (s.visibility === 'hidden') return 0; o *= Number(s.opacity); } return o; };
  const textAt = event => {
    const root = screenEl.current;
    if (!root) return null;
    const S = root.getBoundingClientRect(), k = S.width / STAGE_W || 1, pad = 14 * k;
    for (const el of [...root.querySelectorAll('[data-rc-text]')].reverse()) {
      const r = el.getBoundingClientRect();
      if (r.width < 2 || seen(el, root) < 0.05) continue;
      if (event.clientX >= r.left - pad && event.clientX <= r.right + pad && event.clientY >= r.top - pad && event.clientY <= r.bottom + pad) return {key: el.dataset.rcText, box: {x: (r.left - S.left) / k, y: (r.top - S.top) / k, w: r.width / k, h: r.height / k}};
    }
    return null;
  };
  const retype = event => {
    event.preventDefault();
    if (commentTool || clip) return; // (a clip's words are the film's: retyped on the film)
    stop();
    const hit = textAt(event), text = hit && plan.textOf(hit.key);
    if (!text) return;
    const kind = kindOf(hit.key);
    // (the narrator's line, the white words of a narrator's film: one long sentence, shown in the box on lines as the film cuts it; kept as the script box keeps it)
    setEditing({key: hit.key, kind, lines: text.voice ? linesOfWords(text.lines.join(' ')) : text.lines, original: text.original, voice: !!text.voice, box: tall ? tallBox(kind, hit.box) : editBox(kind, hit.box), size: tall ? tallSize(kind) : null});
  };
  useLayoutEffect(() => { // (the box takes the keyboard, its words picked, as tall as they are)
    const el = editEl.current;
    if (!editing || !el) return;
    el.focus({preventScroll: true}); el.select();
    el.style.height = 'auto'; el.style.height = `${Math.max(el.scrollHeight, editing.box.h)}px`;
  }, [editing]);
  const keep = useCallback(() => { const ed = editingRef.current; if (!ed) return; editingRef.current = null; setEditing(null); const typed = editEl.current?.value ?? ed.lines.join('\n'); onCutText(cut.id, ed.key, ed.voice ? wrapVoice(typed) : typed, ed.voice ? [wrapVoice(ed.original.join(' '))] : ed.original); }, [cut.id, onCutText]);
  const leave = () => { editingRef.current = null; setEditing(null); };
  const editKey = event => {
    event.stopPropagation();
    if (event.key === 'Escape') { event.preventDefault(); leave(); }
    else if (event.key === 'Enter' && !event.shiftKey) { event.preventDefault(); keep(); }
  };
  const grow = event => { const el = event.currentTarget; el.style.height = 'auto'; el.style.height = `${el.scrollHeight}px`; };

  // (NO HINT WHEN THE POINTER IS OVER A VIDEO, the user, 2026-12-01: "when I hover over video don't show that play. double click ...": the picture has no `title`; only the comment tool still says what a click does)
  const hint = commentTool ? 'Click to put a comment here' : clip ? `${playing ? 'Pause' : 'Play'} this illustration · C, then a click: a comment on it · right-click: a comment here` : undefined;
  return <div ref={fs.box} className="sb-av-fs">{/* (what goes fullscreen: the picture and its bar; a plain block on the page) */}
    <div ref={screenEl} className={`sb-av-screen sb-av-cut${tall ? ' is-tall' : ''}`} data-sb-ui="">
      {rows && <StoryboardScriptBar board={board} cut={cut} plan={plan} layout={layout} edits={edits} rows={rows} scene={scene} onCutText={onCutText} stop={stop}/>}
      {Comp ? <Player ref={player} component={Comp} inputProps={inputProps} durationInFrames={plan.frames} fps={cut.fps} compositionWidth={size.width} compositionHeight={size.height} style={{position: 'absolute', inset: 0, width: '100%', height: '100%'}}
        controls={false} clickToPlay={false} doubleClickToFullscreen={false} spaceKeyToPlayOrPause={false} numberOfSharedAudioTags={cutAudioTagsOf(board)} inFrame={inFrame} outFrame={outFrame} loop={!!clip}/> : <span className="sb-av-wait">This board has no Remotion cut</span>}
      <div className={`sb-av-hit${commentTool ? ' is-comment' : ''}`} onClick={click} onDoubleClick={retype} onContextMenu={menu} title={hint}/>
      <StoryboardPins rootRef={pinsEl} className="sb-av-pins" screen={() => screenEl.current} list={comments} picked={picked} number={c => numbered.find(r => r.comment.id === c.id)?.number}
        pick={pickPin} move={(c, xy) => ops.changeIn(board, part.title, c.id, xy)} menu={(event, c) => onPinMenu(event, part, c)}/>
      {editing && <>
        <textarea ref={editEl} className={`sb-av-cut-edit is-${editing.kind}`} style={{left: editing.box.x, top: editing.box.y, width: editing.box.w, minHeight: editing.box.h, ...(editing.size ? {fontSize: editing.size, textAlign: 'center'} : null)}} defaultValue={editing.lines.join('\n')} rows={Math.max(1, editing.lines.length)}
          spellCheck={false} aria-label="Retype the words" onKeyDown={editKey} onInput={grow} onBlur={keep} onPointerDown={e => e.stopPropagation()} onClick={e => e.stopPropagation()} onDoubleClick={e => e.stopPropagation()} onContextMenu={e => e.stopPropagation()}/>
        <span className="sb-av-cut-tip" style={{left: editing.box.x + editing.box.w / 2, top: editing.box.y}}>Enter: keep · Shift+Enter: a new line · Esc: leave it · empty: the narration's words</span>
      </>}
      <span className={`sb-av-big${started ? ' is-gone' : ''}`} aria-hidden="true">{Icon.big}</span>
    </div>
    <div className={`sb-pl-bar sb-av-controls has-full has-vol${hasCc ? ' has-cc' : ''}`} data-sb-ui="" style={{marginTop: ALL_LAYOUT.barGap, height: ALL_LAYOUT.bar}}>
      <button type="button" className="sb-pl-play" onMouseDown={e => e.preventDefault()} onClick={toggle} aria-label={playing ? 'Pause the video' : 'Play the video'}>{playing ? Icon.pause : Icon.big}</button>
      <div className="sb-pl-seek" onPointerDown={pressBar} onPointerMove={dragBar} onPointerUp={releaseBar} onPointerCancel={releaseBar} role="slider" aria-label="Video position" aria-valuemin={0} aria-valuemax={Math.round(total)}>
        <div ref={trackEl} className="sb-pl-track"><i ref={fillEl} className="sb-pl-fill"/><i ref={knobEl} className="sb-pl-knob"/></div>
      </div>
      <span ref={clockEl} className="sb-pl-clock"/>
      <VolumeControl/>
      {hasCc && <button type="button" className={`sb-pl-cc${cc ? ' is-on' : ''}`} onMouseDown={e => e.preventDefault()} onClick={flipCc} aria-pressed={cc} aria-label={cc ? 'Turn the captions off' : 'Turn the captions on'} title={cc ? 'Captions: on' : 'Captions: off'}>CC</button>}
      <FullscreenButton fs={fs}/>
    </div>
  </div>;
}
