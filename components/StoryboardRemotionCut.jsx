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
import StoryboardCutStill from './StoryboardCutStill'; // (the editable version of a film, above its video: the user, 2026-12-07)
import {useVideoFullscreen} from './StoryboardFullscreen';
import {usePlayerVolume} from './StoryboardVolume'; // (the sound's volume, one for every video of the page: the user, 2026-12-01)
import VideoMenu, {useSpeed} from './StoryboardVideoMenu'; // (volume, speed, captions and fullscreen in ONE menu on the bar: the user, 2026-12-02)
import {CUT_COMPONENTS} from './remotion';
import {commentsOf} from '@/lib/storyboardComments.mjs';
import {ALL_LAYOUT, placeKeyOf, stitchedComments} from '@/lib/storyboardAllVideos.mjs';
import {STAGE_H, STAGE_W} from '@/lib/storyboardLayers.mjs';
import {cutAudioTagsOf, cutLayoutOf, cutPartOf, cutSizeOf} from '@/lib/remotion/cuts.mjs';
import {cutWordsOf} from '@/lib/remotion/cutWords.mjs';
import {EDITABLE_FILMS} from '@/lib/remotion/cutReplaced.mjs';
import {linesOfWords} from '@/lib/remotion/cutCore.mjs';
import {MOBILE} from '@/lib/remotion/mobileCore.mjs';
import {wrapVoice} from '@/lib/remotion/cutTitles.mjs';
import {voiceLinesOf} from '@/lib/remotion/efficiencyVoice.mjs';
import {leaveFloor, takeFloor} from '@/lib/storyboardOnePlays.mjs';
import {illustrationPart} from '@/lib/storyboardIllustrations.mjs';
import CutSplit from './remotion/CutSplit';
import {SPLIT, splitOf} from '@/lib/remotion/cutSplit.mjs'; // (a film's shorter videos, each a clip under the film: lib/storyboardIllustrations.mjs `SPLITS`)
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
const CLIP_POSTER = 0.62, SPLIT_POSTER = 3.2;
// THE BAR IS PLAY, THE SEEK BAR AND ONE MENU (the user, 2026-12-02: "put all properties like volume caption whatever as expandable menu and the time make it also outside that
// place, since I need to make the timeline much more precise, in order for me to go over every scene slowely"; written, NOT run in a browser). The volume, the speed, the
// captions and fullscreen are in the menu at the bar's end (components/StoryboardVideoMenu.jsx); THE TIME IS UNDER THE BAR, at its right end (over it in fullscreen), to the
// hundredth of a second (`fine`); so the seek bar has the bar's whole width, more than twice what it had. TO GO OVER A SCENE SLOWLY:
//   - the menu's Speed (0.25x, 0.5x ...): the Player's `playbackRate`;
//   - SHIFT WHILE DRAGGING on the seek bar: the video moves ten times less than the pointer (`FINE`), from where Shift was pressed;
//   - with the video selected (not while a text is typed): , and . a frame back and on (Shift: ten), the left and right arrows a second (Shift: five).
const fine = seconds => { const c = Math.max(0, Math.round(seconds * 100)); return `${Math.floor(c / 6000)}:${String(Math.floor(c / 100) % 60).padStart(2, '0')}.${String(c % 100).padStart(2, '0')}`; };
const FINE = 0.1;
// AFTER A VOICE IS MADE THE VIDEO GOES BACK TO A LITTLE BEFORE THAT LINE (the user, 2026-12-02: "when I generate audio take the timeline a little bit before where I generated
// the audio so that we play and I hear the whole new generated audio without me going and taking a step back"; written, NOT run in a browser): the video is held `VOICE_LEAD`
// seconds before the line's start (its label's second, or its voice's if that is earlier), so Play says the whole new line. It does not start by itself. The film's seconds
// change once the new audio's length is known (the plan is made again a moment after the voice): for `VOICE_AGAIN` ms the video is put there again when that happens, unless it
// was played or moved by hand meanwhile. Should the page reload itself in between, the line is remembered for a minute (sessionStorage `VOICED_KEY`) and the video opens
// there instead of where it was. While it is held there the script box stays on the line just made, not on the scene before it.
const VOICE_LEAD = 1, VOICE_AGAIN = 8000, VOICED_KEY = board => `storyboard:voiced:${board}`;
export default function StoryboardRemotionCut({entry, cut, edits, onTotal, io, clip = null, selected = false}) {
  const board = entry.board, {commentTool, pinSel, ops, onPin, onMenu, onPinMenu, videos, onTiming, onCutText, reveal} = io;
  // (A SPLIT, `clip.split`: one of the film's shorter videos, the user, 2026-12-09. A clip as an illustration is, its own bar and comments, no script box; but it is not a
  // stretch of the film: components/remotion/CutSplit.jsx plays the film's stretches the plan lists for it, `sp`, so its seconds are ITS OWN, from 0; it does not loop)
  const part = useMemo(() => (clip ? illustrationPart(entry.of ?? entry.name, clip) : cutPartOf(board)), [board, clip, entry.of, entry.name]), Comp = clip?.split ? CutSplit : CUT_COMPONENTS[board];
  const player = useRef(null), trackEl = useRef(null), fillEl = useRef(null), knobEl = useRef(null), clockEl = useRef(null), screenEl = useRef(null), pinsEl = useRef(null), scrub = useRef(null), editEl = useRef(null);
  const again = useRef(null), rate = useSpeed(); // (`again`: the line whose voice was just made {id, till}; `rate`: the page's playback speed, the menu's)
  const [playing, setPlaying] = useState(false), [started, setStarted] = useState(false);
  // the cut as the board's file has its words
  const words = useMemo(() => cutWordsOf(edits, cut.id), [edits?.cuts, cut.id]); // eslint-disable-line react-hooks/exhaustive-deps
  const layout = clip ? clip.layout : cutLayoutOf(edits); // (how the variation that plays lays the cut out: Improved Quality's mission words beside it, or 'under' it; a clip: its own telling)
  // (the picture's size: the mobile variation is a vertical picture, 1080 x 1920, lib/remotion/mobileCore.mjs; the Player fits it in the page's 16:9 screen, in its middle, and the
  // film draws itself for a portrait picture. The user, 2026-11-23: "make a mobile variation (vertical videos instead of horizontal)")
  const size = clip ? {width: cut.width, height: cut.height} : cutSizeOf(cut, edits), tall = size.height > size.width;
  const plan = useMemo(() => cut.make(words, {layout}), [cut, words, layout]);
  // the seconds the bar runs over: the whole film, or a clip's own (the film's real seconds: the plan says a clip's in its own, `realAt`)
  const sp = useMemo(() => (clip?.split ? splitOf(plan, clip.key) : null), [clip, plan]), frames = sp ? sp.frames : plan.frames;
  const span = useMemo(() => {
    if (sp) return {from: 0, to: sp.seconds};
    const it = clip ? plan.illustrations?.find(x => x.id === clip.id) : null, real = s => (plan.realAt ? plan.realAt(s) : s);
    return it ? {from: Math.max(0, real(it.from)), to: Math.min(plan.seconds, real(it.to))} : {from: 0, to: plan.seconds};
  }, [clip, plan, sp]);
  const total = span.to - span.from, inFrame = clip && !sp ? Math.max(0, Math.round(span.from * cut.fps)) : null, outFrame = clip && !sp ? Math.min(plan.frames - 1, Math.max((inFrame ?? 0) + 1, Math.round(span.to * cut.fps))) : null;
  // the text being retyped: {key, kind, lines, original, box}
  const [editing, setEditing] = useState(null), editingRef = useRef(null); editingRef.current = editing;
  // THE EDITABLE VERSION (components/StoryboardCutStill.jsx; a film of `EDITABLE_FILMS`, the horizontal film): {frame} while it is open above the video. It shows the
  // frame the video is HELD on: it follows the bar and the keys, not a video that plays
  const [still, setStill] = useState(null), stillRef = useRef(null); stillRef.current = still;
  // THE CAPTIONS' CONTROL (the user, 2026-11-27: "just a caption control ... like how videos of real softwares do it"; written, NOT tested): a film whose telling has captions
  // (`plan.look.captions`: the key-words variation, lib/remotion/cutCaptions.mjs) has a CC button on its bar; on (the default), the film draws what the voice says at the bottom
  // of the picture (`captions`, an input prop). Remembered by board
  const hasCc = !!plan.look?.captions, [cc, setCc] = useState(true);
  useEffect(() => { try { const kept = localStorage.getItem(`storyboard:cc:${board}`); if (kept != null) setCc(kept !== '0'); } catch {} }, [board]);
  const flipCc = () => setCc(on => { try { localStorage.setItem(`storyboard:cc:${board}`, on ? '0' : '1'); } catch {} return !on; });
  const inputProps = useMemo(() => (sp ? {board, split: clip.key, words, layout, hide: null, captions: hasCc && cc} : {words, layout, hide: editing?.key ?? null, captions: hasCc && cc, only: clip ? [span.from, span.to] : null}), [board, sp, words, layout, editing?.key, hasCc, cc, clip, span]);
  const comments = commentsOf(edits, part.title), picked = pinSel && pinSel.board === board && pinSel.title === part.title ? pinSel.id : null;
  const numbered = useMemo(() => stitchedComments([part], edits), [part, edits?.comments, edits?.variations]); // eslint-disable-line react-hooks/exhaustive-deps
  // a narrator's variation: the film's scenes in order (the opening title, then each title from the second its label comes in), with what the narrator says for each, and the one the video is on
  // (`titleKey`: the scene is the opening title ('title') or a closing title (its sentence's id, `closing`): what is typed in its script box is the title too, StoryboardScriptBar.jsx)
  const rows = useMemo(() => (plan.narrated && !clip ? [{id: 'title', at: 0, says: plan.voiceTitle ?? '', screen: plan.title.lines.join(' '), label: null, titleKey: 'title'},
    // (the key-words telling, `plan.look.keywords`: the small box over the script has the scene's KEY WORDS, what the film shows of it, not the label it does not show; kept under '<id>:key')
    ...[...plan.captions].sort((a, b) => a.at - b.at).map(c => ({id: c.id, at: plan.realAt ? plan.realAt(c.at) : c.at, says: c.voice ?? '', screen: c.lines.join(' '),
      label: c.closing ? null : plan.look?.keywords ? (c.key ?? []).join(' ') || null : (c.kickerLines ?? [c.kicker ?? '']).join(' ') || null, labelKey: plan.look?.keywords ? `${c.id}:key` : null, titleKey: c.closing ? c.id : null}))] : null), [plan, clip]); // (`realAt`: the video's own second for a plan's; a narrator's film plays each scene in the time his line takes, lib/remotion/cutCore.mjs `FIT`)
  const [scene, setScene] = useState('title'), sceneRef = useRef('title');
  const live = useRef(null); live.current = {comments, picked, started, plan, rows, span, frames, sp};
  useEffect(() => { onTotal?.(total); }, [total]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { if (!clip) onTiming(board, {[part.id]: 0}); }, [board, part]); // eslint-disable-line react-hooks/exhaustive-deps

  const now = useCallback(() => (player.current?.getCurrentFrame() ?? 0) / cut.fps, [cut.fps]);
  // the pins of the scene the video is on (the picked one always), the bar, the knob, the clock. NO PIN WHILE THE FILM PLAYS by itself (the user, 2026-11-19: "don't show comments when
  // playing normal, if I move the timeline manually show it it's fine"; `rolling`): held, or moved by hand on the bar, they are there
  const paint = useCallback(() => {
    const t = now(), {comments: list, picked: id, plan: p, rows: scenes, span: sp, sp: split} = live.current, root = pinsEl.current, filmOf = s => (split ? split.filmSeconds(s) : s), planOf = s => (p.planAt ? p.planAt(filmOf(s)) : filmOf(s)), scene = p.sceneAt(planOf(t)), rolling = !!player.current?.isPlaying() && !scrub.current;
    if (scenes) { // (the script bar follows the video: drawn again only when the scene changes)
      let on = scenes[0].id; for (const r of scenes) if (r.at - 0.05 <= t) on = r.id;
      // (held a little before the line whose voice was just made: the box stays on THAT line; played past it, it is an ordinary line again)
      const a = again.current, ar = a ? scenes.find(r => r.id === a.id) : null;
      if (ar && t < ar.at - 0.05 && t >= ar.at - VOICE_LEAD - 1.5) on = ar.id; else if (ar && rolling && t >= ar.at + 0.5) again.current = null;
      if (on !== sceneRef.current) { sceneRef.current = on; setScene(on); }
    }
    if (stillRef.current && !rolling) { const f = player.current?.getCurrentFrame() ?? 0; if (f !== stillRef.current.frame) { stillRef.current = {frame: f}; setStill({frame: f}); } } // (the editable still shows the frame the video is held on)
    if (root) for (const el of root.children) { const c = list.find(x => x.id === el.dataset.id); el.hidden = rolling || !(c && !c.done && (c.id === id || p.sceneAt(planOf(c.at)) === scene)); }
    const all = sp.to - sp.from, at = all > 0 ? Math.min(1, Math.max(0, (t - sp.from) / all)) : 0;
    if (fillEl.current) fillEl.current.style.transform = `scaleX(${at})`;
    if (knobEl.current) knobEl.current.style.left = `${at * 100}%`;
    if (clockEl.current) clockEl.current.textContent = `${fine(Math.max(0, t - sp.from))} / ${fine(all)}`;
  }, [now]);
  useLayoutEffect(() => { paint(); }, [comments, picked, playing, plan, paint]);
  const stop = useCallback(() => { if (player.current?.isPlaying()) player.current.pause(); }, []);
  useEffect(() => {
    const p = player.current;
    if (!p) return undefined;
    const onPlay = () => { takeFloor(stop); setPlaying(true); setStarted(true); letGo(true); }, onStop = () => { setPlaying(false); paint(); }; // (`takeFloor`: the video that was playing on the page stops, lib/storyboardOnePlays.mjs)
    p.addEventListener('frameupdate', paint); p.addEventListener('play', onPlay); p.addEventListener('pause', onStop); p.addEventListener('ended', onStop);
    return () => { p.removeEventListener('frameupdate', paint); p.removeEventListener('play', onPlay); p.removeEventListener('pause', onStop); p.removeEventListener('ended', onStop); };
  }, [paint, stop]);
  useEffect(() => () => leaveFloor(stop), [stop]);
  // (the line just voiced is let go: played, the video is no longer put back before it, but the script box holds it until it is passed; moved by hand, it is forgotten)
  const letGo = useCallback(playing => { if (playing) { if (again.current) again.current.till = 0; } else again.current = null; try { sessionStorage.removeItem(VOICED_KEY(board)); } catch {} }, [board]);
  const seekTo = useCallback(seconds => { const {frames: n, span: sp} = live.current, f = Math.round(Math.max(sp.from, Math.min(sp.to, seconds)) * cut.fps); player.current?.seekTo(Math.max(0, Math.min(n - 1, f))); setStarted(true); paint(); }, [cut.fps, paint]);
  // a little before the line `id` (see `VOICE_LEAD`), held
  const backTo = useCallback(id => {
    const {plan: p, rows: scenes, span: sp} = live.current, line = voiceLinesOf(p).find(l => l.id === id), row = scenes?.find(r => r.id === id);
    const at = Math.min(line?.at ?? Infinity, row?.at ?? Infinity);
    if (!Number.isFinite(at)) return;
    stop(); seekTo(Math.max(sp.from, at - VOICE_LEAD));
  }, [seekTo, stop]);
  // the script box and the Titles tab say when a line's voice is asked for ('start'), made ('done') or not ('failed')
  const voicing = useCallback((id, state) => {
    if (!id) return;
    try { if (state === 'failed') sessionStorage.removeItem(VOICED_KEY(board)); else sessionStorage.setItem(VOICED_KEY(board), JSON.stringify({id, t: Date.now()})); } catch {}
    if (state === 'done') { again.current = {id, till: Date.now() + VOICE_AGAIN}; backTo(id); }
  }, [board, backTo]);
  useEffect(() => { const a = again.current; if (a && Date.now() <= a.till && !player.current?.isPlaying()) backTo(a.id); }, [plan, backTo]); // (the plan was made again with the new audio's length: there again)
  useEffect(() => { if (clip) return undefined; const key = `${board}@voiced`; videos.set(key, voicing); return () => { videos.delete(key); }; }, [videos, board, clip, voicing]); // (the Titles tab reaches it through the page)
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
    // (a split's poster: its opening title, `SPLIT_POSTER` seconds in, or the second its row says, `clip.poster`)
    if (clip) { const sp = live.current.span, f = Math.round((live.current.sp ? Math.min(sp.to, clip.poster ?? SPLIT_POSTER) : sp.from + (sp.to - sp.from) * CLIP_POSTER) * cut.fps); player.current?.seekTo(Math.max(0, Math.min(live.current.frames - 1, f))); paint(); return undefined; }
    let place = null;
    try { place = JSON.parse(localStorage.getItem(placeKeyOf(board))); } catch {}
    let voiced = null;
    try { voiced = JSON.parse(sessionStorage.getItem(VOICED_KEY(board))); } catch {}
    if (voiced?.id && Date.now() - voiced.t < 60000) { again.current = {id: voiced.id, till: Date.now() + VOICE_AGAIN}; backTo(voiced.id); } // (a voice was being made as the page reloaded: a little before that line)
    else if (place?.part === part.id) seekTo(Number(place.at) || 0);
    const keep = () => { if (!live.current.started) return; try { localStorage.setItem(placeKeyOf(board), JSON.stringify({part: part.id, at: round2(now())})); } catch {} };
    const hide = () => { if (document.visibilityState === 'hidden') keep(); };
    window.addEventListener('pagehide', keep); document.addEventListener('visibilitychange', hide);
    return () => { keep(); window.removeEventListener('pagehide', keep); document.removeEventListener('visibilitychange', hide); };
  }, [board, part, now, seekTo, backTo, span.from, span.to]); // eslint-disable-line react-hooks/exhaustive-deps
  // A comment clicked in the inspector: the video stops on it (a clip is known by its board and its part)
  useEffect(() => { const key = clip ? `${board}#${part.id}` : board, go = (id, at) => { if (id !== part.id) return; stop(); seekTo(at); }; videos.set(key, go); return () => { videos.delete(key); }; }, [videos, board, part, stop, seekTo, clip]);

  // the bar
  const secondsAt = event => { const r = trackEl.current.getBoundingClientRect(), sp = live.current.span; return sp.from + Math.min(1, Math.max(0, (event.clientX - r.left) / Math.max(1, r.width))) * (sp.to - sp.from); };
  const pressBar = event => { if (event.button !== 0) return; event.preventDefault(); event.currentTarget.setPointerCapture(event.pointerId); const t = secondsAt(event); scrub.current = {resume: !!player.current?.isPlaying(), fine: false, x: event.clientX, t}; letGo(false); stop(); seekTo(t); };
  const dragBar = event => {
    const sc = scrub.current;
    if (!sc) return;
    if (!event.shiftKey) { sc.fine = false; seekTo(secondsAt(event)); return; }
    if (!sc.fine) { sc.fine = true; sc.x = event.clientX; sc.t = now(); } // (Shift: from where the video is now, a tenth of the pointer's way)
    const r = trackEl.current.getBoundingClientRect(), sp = live.current.span;
    seekTo(sc.t + (event.clientX - sc.x) / Math.max(1, r.width) * (sp.to - sp.from) * FINE);
  };
  const releaseBar = () => { const s = scrub.current; scrub.current = null; if (s?.resume) player.current?.play(); };
  // the keys of the video that is selected (never a clip's, nor while a text is typed or the script's document is open): a frame, a second
  useEffect(() => {
    if (!selected || clip) return undefined;
    const key = event => {
      const el = event.target;
      if (event.ctrlKey || event.metaKey || event.altKey || editingRef.current || document.body.dataset.sbwOpen || (el instanceof Element && el.matches('input, textarea, select, [contenteditable]'))) return;
      const frames = event.key === ',' || event.key === '<' ? -(event.shiftKey ? 10 : 1) : event.key === '.' || event.key === '>' ? (event.shiftKey ? 10 : 1)
        : event.key === 'ArrowLeft' ? -cut.fps * (event.shiftKey ? 5 : 1) : event.key === 'ArrowRight' ? cut.fps * (event.shiftKey ? 5 : 1) : 0;
      if (!frames) return;
      event.preventDefault(); letGo(false); stop();
      seekTo((Math.round(now() * cut.fps) + frames) / cut.fps);
    };
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, [selected, clip, cut.fps, now, seekTo, stop, letGo]);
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
  // a double-click on a film that has it opens the editable version above the video, on the frame the video is on (it is held); any other film: its words are retyped
  const editable = EDITABLE_FILMS.includes(board) && !clip && !tall && !!Comp;
  const openStill = event => {
    event.preventDefault();
    if (commentTool) return;
    stop();
    const f = player.current?.getCurrentFrame() ?? 0;
    setStarted(true);
    if (stillRef.current) { reveal?.(screenEl.current?.parentElement?.querySelector('.sb-st')); return; } // (it is open: back to it)
    stillRef.current = {frame: f}; setStill({frame: f});
  };
  const closeStill = useCallback(() => { stillRef.current = null; setStill(null); }, []);
  // where the still's two scene buttons go: each scene a little before its end, where all of it is on the picture
  const stops = useMemo(() => { const real = s => (plan.realAt ? plan.realAt(s) : s), at = [0, ...[...(plan.captions ?? [])].map(c => real(c.at)).sort((a, b) => a - b)]; return at.map((a, i) => a + ((at[i + 1] ?? plan.seconds) - a) * 0.85); }, [plan]);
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
  const hint = commentTool ? 'Click to put a comment here' : clip ? `${playing ? 'Pause' : 'Play'} this ${sp ? 'video' : 'illustration'} · C, then a click: a comment on it · right-click: a comment here` : undefined;
  return <div ref={fs.box} className="sb-av-fs">{/* (what goes fullscreen: the picture and its bar; a plain block on the page) */}
    {still && editable ? <StoryboardCutStill board={board} cut={cut} Comp={Comp} plan={plan} size={size} words={words} layout={layout} captions={hasCc && cc} frame={still.frame} stops={stops}
      onCutText={onCutText} onSeek={seconds => { stop(); seekTo(seconds); }} onClose={closeStill} onReveal={reveal}/> : null}
    <div ref={screenEl} className={`sb-av-screen sb-av-cut${tall ? ' is-tall' : ''}`} data-sb-ui="">
      {rows && <StoryboardScriptBar board={board} cut={cut} plan={plan} layout={layout} edits={edits} rows={rows} scene={scene} onCutText={onCutText} stop={stop} voicing={voicing}/>}
      {/* (A FILM THAT HAS PLAYED TO ITS END STAYS ON ITS LAST FRAME, `moveToBeginningWhenEnded` false: the user, 2026-12-07, of the Website videos page: "when video is done
          playing ... stop at last frame do not reset". Play pressed there starts it again from the beginning, as the Player does by itself; an illustration's clip loops) */}
      {Comp ? <Player ref={player} component={Comp} inputProps={inputProps} durationInFrames={frames} fps={cut.fps} compositionWidth={size.width} compositionHeight={size.height} style={{position: 'absolute', inset: 0, width: '100%', height: '100%'}}
        controls={false} clickToPlay={false} doubleClickToFullscreen={false} spaceKeyToPlayOrPause={false} numberOfSharedAudioTags={sp ? SPLIT.tags : cutAudioTagsOf(board)} inFrame={inFrame} outFrame={outFrame} loop={!!clip && !sp} moveToBeginningWhenEnded={false} playbackRate={rate}/> : <span className="sb-av-wait">This board has no Remotion cut</span>}
      <div className={`sb-av-hit${commentTool ? ' is-comment' : ''}`} onClick={click} onDoubleClick={editable ? openStill : retype} onContextMenu={menu} title={hint}/>
      <StoryboardPins rootRef={pinsEl} className="sb-av-pins" screen={() => screenEl.current} list={comments} picked={picked} number={c => numbered.find(r => r.comment.id === c.id)?.number}
        pick={pickPin} move={(c, xy) => ops.changeIn(board, part.title, c.id, xy)} menu={(event, c) => onPinMenu(event, part, c)}/>
      {editing && <>
        <textarea ref={editEl} className={`sb-av-cut-edit is-${editing.kind}`} style={{left: editing.box.x, top: editing.box.y, width: editing.box.w, minHeight: editing.box.h, ...(editing.size ? {fontSize: editing.size, textAlign: 'center'} : null)}} defaultValue={editing.lines.join('\n')} rows={Math.max(1, editing.lines.length)}
          spellCheck={false} aria-label="Retype the words" onKeyDown={editKey} onInput={grow} onBlur={keep} onPointerDown={e => e.stopPropagation()} onClick={e => e.stopPropagation()} onDoubleClick={e => e.stopPropagation()} onContextMenu={e => e.stopPropagation()}/>
        <span className="sb-av-cut-tip" style={{left: editing.box.x + editing.box.w / 2, top: editing.box.y}}>Enter: keep · Shift+Enter: a new line · Esc: leave it · empty: the narration's words</span>
      </>}
      <span className={`sb-av-big${started ? ' is-gone' : ''}`} aria-hidden="true">{Icon.big}</span>
    </div>
    {/* (Play, the seek bar across the bar, the menu; the time is under the bar's right end, drawn by the bar's own stylesheet: `is-lean`) */}
    <div className="sb-pl-bar sb-av-controls is-lean" data-sb-ui="" style={{marginTop: ALL_LAYOUT.barGap, height: ALL_LAYOUT.bar}}>
      <button type="button" className="sb-pl-play" onMouseDown={e => e.preventDefault()} onClick={toggle} aria-label={playing ? 'Pause the video' : 'Play the video'}>{playing ? Icon.pause : Icon.big}</button>
      <div className="sb-pl-seek" onPointerDown={pressBar} onPointerMove={dragBar} onPointerUp={releaseBar} onPointerCancel={releaseBar} role="slider" aria-label="Video position (Shift while dragging: ten times finer)" aria-valuemin={0} aria-valuemax={Math.round(total)}>
        <div ref={trackEl} className="sb-pl-track"><i ref={fillEl} className="sb-pl-fill"/><i ref={knobEl} className="sb-pl-knob"/></div>
      </div>
      <VideoMenu fs={fs} hasCc={hasCc} cc={cc} flipCc={flipCc}/>
      <span ref={clockEl} className="sb-pl-clock"/>
    </div>
  </div>;
}
