'use client';
// What every Remotion cut draws the same way (lib/remotion/cutCore.mjs; the user, 2026-11-05: Improved Quality's cut "same style as variation 4 increased efficiency"): the stage (1600 x 900, scaled to
// the video), its background, the title, the art as one layer (at a new scene it goes and comes as one, pulled down with the words: `artAt`), the yellow outlines (measured on the picture each frame,
// so they follow what moves), the band of words (the sentence centered and left-aligned, a thin line at its left and the chapter's label at the left of the line; a new scene's words first in the middle)
// and a video played by the cut's clock. Classes: .rc-* (components/remotion/CutParts.css). The texts that can be retyped say so: `data-rc-text` (a sentence's id, '<id>:kicker', 'title').
import {Fragment, useEffect, useLayoutEffect, useMemo, useRef, createContext, useContext, useCallback} from 'react';
import {AbsoluteFill, Audio, Freeze, Img, OffthreadVideo, Sequence, continueRender, delayRender, getRemotionEnvironment, prefetch, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {BAND, CURSOR, CUT_H, CUT_W, GENTLE, MARK, OUT, SAID, SMOOTH, TITLE, WORDS, clamp, mix, prog, wordsOf} from '@/lib/remotion/cutCore.mjs';
import {MOBILE, REST, contentOf, follow, inPicture, isMobile, placeOf, union, viewOf, wrapEven} from '@/lib/remotion/mobileCore.mjs';
import {VOICE_GAIN, voiceHash, voiceLinesOf} from '@/lib/remotion/efficiencyVoice.mjs';
import {cutVoiceFile} from '@/lib/remotion/cutVoice.mjs';
import {CUT_VOICE_AUDIO} from '@/lib/remotion/cutVoiceAudio.mjs';
import {captionCuesOf} from '@/lib/remotion/cutCaptions.mjs';
import {baseOf, isPicturePath, kindOfText, pathOfSrc, placeOf as whereOf, replacedOf, secondsOf, swapPath, timeLike, urlIn} from '@/lib/remotion/cutReplaced.mjs';
import '../DemoHand.css'; // .iq2-mark
import {CompactBoardContext} from './CompactBoard';
import {MotionBackdrop, MotionTitle, MotionWords, keyWordsAt} from './MotionLook'; // (the motion look, a cut that says `look.motion`: `MotionFrame` below)
import {PAGE_H, WHOLE, camAt, camTransform, toneAt} from '@/lib/remotion/motionCore.mjs';
import './CutParts.css';

// The blue label on two lines like the white words (the user, 2026-11-06: "make the blue double decker too"): its words split where the two lines are nearest in length; one word stays one line
export function labelLines(label) {
  const w = String(label ?? '').split(' ').filter(Boolean);
  if (w.length < 2) return [w.join(' ')];
  let best = 1, gap = Infinity;
  for (let i = 1; i < w.length; i++) { const d = Math.abs(w.slice(0, i).join(' ').length - w.slice(i).join(' ').length); if (d < gap) { gap = d; best = i; } }
  return [w.slice(0, best).join(' '), w.slice(best).join(' ')];
}
// a sentence's label as it is drawn: the lines it was typed on when it was retyped with a new line (Shift+Enter in its text box; the user, 2026-11-10), else split in two by itself
const kickerLines = c => c.kickerLines ?? labelLines(c.kicker);
// a word of the band coming in moving to the right, `dist` em
const slideIn = (key, text, p, dist) => <span key={key} className="rc-word" style={{opacity: p, transform: `translateX(${(-(1 - p) * dist).toFixed(3)}em)`}}>{text}</span>;
// a word of the band or of a typed title as it comes in at `at`: written (in WORDS.fade s, moving WORDS.slide em), or, in a narrator's film (`cut.smooth`; the user, 2026-11-18: "the title in video
// should have a smooth animation"), softly: a longer fade on a gentle curve and a shorter move, so several words are coming at once and the sentence washes in (SMOOTH, lib/remotion/cutCore.mjs)
const wrote = (cut, w, t, at) => (cut.smooth ? slideIn('w', w, prog(t, at, SMOOTH.fade, GENTLE), SMOOTH.slide) : slideIn('w', w, prog(t, at, WORDS.fade, OUT), WORDS.slide));
// ---- the white words of a sentence: its lines, written word by word at the pen's pace. In a NARRATOR'S FILM they are what the narrator says for it (`cut.saidOf(c)`, SAID in
// lib/remotion/cutCore.mjs; the user, 2026-11-18: "make title down say what's in narator but like keep same size just show word by word when narator reaches it", "with grayed out a bit on
// what's next"): the same size, the words still to be said grayed out, each turning white as the voice gets to it. SHORT LINES THAT ROLL (the user, the same day: "do not cross a limit ...
// when next line is ahead and we read a line move it up and show next line down while fade in and fade out the other one"): two lines are seen, the one being read and the next one under it;
// when the voice gets to the lower one and another is left, all move up one line: the one read goes up fading out, the next comes up fading in (`pos`: how many lines they have gone up).
// The lines share one box, as wide as the widest and two lines tall, so the label at its left never moves. A double-click on them retypes the narrator's line, not the title ('<id>:voice').
// `style`: the band's own (its fade) ----
// `lines`: the title's words on other lines (the mobile film's, shorter); `lineH`: a line's height when the letters are another size (the mobile film's)
// (`lineH`, NOT `line`: the lines below are mapped with a `line` of their own, which hid a prop of that name: a line's place was then a number times an object, no place at all, and
// the two lines of a narrator's sentence were drawn on each other, in the horizontal films too. The user's picture of 2026-11-23: "there is a weird thing when there is two lines")
function Lines({cut, c, t, hide, style, lines: given = null, lineH = BAND.line}) {
  const said = cut.saidOf ? cut.saidOf(c) : null;
  const lines = useMemo(() => (said ? null : wordsOf(given ?? c.lines, c.pace)), [c, said, given]); // (`c.pace`: a cut's own pace for its words; none: the usual)
  const key = said ? `${c.id}:voice` : c.id, at = c.white ?? c.at;
  if (!said) return <div className="rc-lines" data-rc-text={key} data-cut-part="Sentence" data-cut-pin="" style={{...style, visibility: hide === key ? 'hidden' : undefined}}>
    {lines.map((line, i) => <span key={i} className="rc-line">{line.map(({w, s}, j) => <Fragment key={j}>{j ? ' ' : ''}{wrote(cut, w, t, at + s)}</Fragment>)}</span>)}
  </div>;
  const rel = cut.since ? cut.since(t, at) : t - at, n = said.lines.length, rows = Math.min(SAID.rows, n), come = prog(rel, -SAID.show / 2, SAID.show, GENTLE);
  // THE SECOND LINE IS FILLED BEFORE THE LINES GO UP (the user, 2026-11-24, of every film: "the second line doesn't show until last sentence it shouldn't be the case, fill the
  // second line before it goes up always"; written, NOT looked at): the voice says the first line in the upper place, then the second in the lower place, and only when it gets to
  // a line that has no place yet (the third, then each one after) do the lines go up one, the new line coming into the lower place to be said there. They went up as soon as the
  // voice got to the second line, which was then said in the UPPER place: a word is not seen until it is said, so the lower place stayed empty until the last line.
  let pos = 0; // (a roll for each line the voice gets to once both places are full: half before its first word, half after)
  for (let k = rows; k < n; k++) pos += GENTLE((rel - said.lines[k].from + SAID.roll / 2) / SAID.roll);
  return <div className="rc-lines is-said" data-rc-text={key} data-cut-part="Sentence" data-cut-pin="" style={{...style, height: rows * lineH, visibility: hide === key ? 'hidden' : undefined}}>
    {said.lines.map((line, j) => {
      const d = j - pos, op = come * (d < 0 ? Math.max(0, 1 + d) : d > rows - 1 ? Math.max(0, rows - d) : 1); // (over the top place: going; under the last place: coming)
      return <span key={j} className="rc-line" style={{opacity: op, transform: `translateY(${(d * lineH).toFixed(2)}px)`}}>
        {line.words.map(({w, s}, k) => <Fragment key={k}>{k ? ' ' : ''}<span className="rc-word" style={{opacity: mix(SAID.dim, 1, prog(rel, s - SAID.lead, SAID.fade, GENTLE))}}>{w}</span></Fragment>)}
      </span>;
    })}
  </div>;
}
export const word = (key, text, p, rise) => <span key={key} className="rc-word" style={{opacity: p, transform: `translateY(${((1 - p) * rise).toFixed(3)}em)`}}>{text}</span>;

// ---- the title: word by word, the picture pushing in, its marked words struck through or underlined in yellow, one after the other ----
export function Title({cut, t, hide, lines = null, run = TITLE_RUN.len}) { // (`lines`, `run`: the mobile film's shorter lines and shorter travelling line)
  const a = cut.titleAt(t);
  if (a.op <= 0.001) return null;
  // a cut whose words slide (`story(..., {slide: true})`): written word by word where it stands, as the white words are, with no move (the user, 2026-11-09: "the first title should be typed the same
  // way without moving"), then it fades
  if (cut.slide) return <TypedTitle cut={cut} t={t} hide={hide} op={a.op} y={a.y ?? 0} lines={lines} run={run}/>;
  const marked = cut.title.mark?.words ?? [], kind = cut.title.mark?.kind ?? 'strike';
  const all = cut.title.lines.join(' ').split(' ').filter(Boolean), hits = all.map(w => marked.includes(w)), count = hits.filter(Boolean).length;
  let n = 0, m = 0;
  return <div className="rc-title" data-rc-text="title" data-cut-part="Title" style={{opacity: a.op, transform: `translateY(-50%) scale(${a.scale})`, visibility: hide === 'title' ? 'hidden' : undefined}}>
    {cut.title.lines.map((line, i) => <div key={i} className="rc-title-line">{line.split(' ').filter(Boolean).map((w, j) => {
      const at = n++, p = prog(t, at * TITLE.each, TITLE.fade, OUT);
      if (!hits[at]) return <Fragment key={j}>{j ? ' ' : ''}{word('w', w, p, TITLE.rise)}</Fragment>;
      const k = m++, s = Math.min(1, Math.max(0, a.mark * count - k)), joined = k < count - 1 && hits[at + 1]; // (each marked word's line after the one before; it reaches over the space to the next marked word)
      return <Fragment key={j}>{j ? ' ' : ''}{word('w', <span className={`rc-mark-word is-${kind}${joined ? ' is-joined' : ''}`}>{w}<i style={{transform: `scaleX(${s.toFixed(3)})`}}/></span>, p, TITLE.rise)}</Fragment>;
    })}</div>)}
  </div>;
}

// The one yellow line that travels under a title whose every word is underlined (`TypedTitle`): `len`, how long it is once it has grown (stage px: about 5 cm on a screen, a
// word and a half of the title's letters); `pad`, how far past a line's first and last letter its way goes; `out`, the seconds its tail takes to come up to its head at the end
export const TITLE_RUN = {len: 520, pad: 3, out: 0.3}; // (`len` was 240, then 420: the user, seeing it, "make it longer", then "make it longer a bit more")
// Where that line is at `t`, put on the bars of the title in `el` (one `.rc-title-run` a `.rc-title-line`; a word says where it is: `[data-tw]`, its number in the title).
// `starts`: when the voice gets to each word; `until(i)`: how long it takes it to get from word i to the next. Its HEAD is where the voice is (from a word's left edge to
// the next word's as that word is said: under the word being said), its TAIL `len` px behind: no length at the first letter, growing as the head sets off until it is `len`
// long, that length as it moves, and once the last word is said the tail comes up to the head (`out` s): no length again. A title on several lines is one way for it: the
// end of a line is followed by the start of the next. The words' places are their layout px (no scale changes them), measured each frame; nothing is kept between frames.
function placeRun(el, starts, until, t, len = TITLE_RUN.len) {
  const readBy = starts.length ? starts.at(-1) + until(starts.length - 1) : 0;
  const rows = [...el.querySelectorAll('.rc-title-line')].map(line => ({bar: line.querySelector('.rc-title-run'), ws: [...line.querySelectorAll('[data-tw]')].map(n => ({i: Number(n.dataset.tw), x: n.offsetLeft, w: n.offsetWidth}))})).filter(r => r.bar && r.ws.length);
  // the way: each line from `pad` px before its first word to `pad` px after its last, one line after the other; P[i]: where word i starts on it
  const P = [];
  let way = 0;
  for (const r of rows) {
    const last = r.ws.at(-1);
    r.x0 = r.ws[0].x - TITLE_RUN.pad; r.from = way;
    for (const w of r.ws) P[w.i] = way + (w.x - TITLE_RUN.pad - r.x0);
    way += last.x + last.w + TITLE_RUN.pad - r.x0; r.to = way;
  }
  const at = i => (i < starts.length ? P[i] ?? way : way), share = (v, a, d) => Math.min(1, Math.max(0, (v - a) / d));
  let head = 0;
  for (let i = 0; i < starts.length; i++) if (t >= starts[i]) head = mix(at(i), at(i + 1), share(t, starts[i], until(i)));
  const tail = t <= readBy ? Math.max(0, head - len) : mix(Math.max(0, way - len), way, share(t, readBy, TITLE_RUN.out));
  for (const r of rows) {
    const a = Math.max(tail, r.from), b = Math.min(head, r.to);
    // (the bar is not drawn until it has a length: `display`, set here both ways. It was `visibility`, hidden by the stylesheet and only CLEARED here, which left the
    // stylesheet's hidden in force: the user's picture of 2026-11-20 shows the title with no line at all)
    if (b - a < 0.5) { r.bar.style.display = 'none'; continue; }
    r.bar.style.display = 'block'; r.bar.style.left = `${(r.x0 + a - r.from).toFixed(2)}px`; r.bar.style.width = `${(b - a).toFixed(2)}px`;
  }
}
function TypedTitle({cut, t, hide, op, y = 0, lines: given = null, run = TITLE_RUN.len}) { // (`y`: a narrator's film, the title going up a little as it fades)
  // (a narrator's film: the words come one by one over the whole of his line, each when its share of the title's letters has been said, `cut.titleSaid`: the user, 2026-11-19, "the title
  // should be slowed down, word by word following narator"; else at the pen's pace)
  const said = cut.titleSaid ?? null, from = said?.from, seconds = said?.seconds, heard = said?.starts ?? null;
  const src = given ?? cut.title.lines; // (the same words on other lines: a word's second is its place among the letters, whatever the lines)
  const lines = useMemo(() => {
    const own = wordsOf(src);
    if (seconds == null) return own;
    // (each word where it was measured in his audio, `titleSaid.starts`, when the title has as many words as his line: 2026-12-02; else its share of the letters)
    if (heard && heard.length === own.reduce((n, line) => n + line.length, 0)) { let k = 0; return own.map(line => line.map(({w}) => ({w, s: from + heard[k++]}))); }
    const total = Math.max(1, src.join('').replace(/s+/g, '').length);
    return own.map(line => line.map(({w, s}) => ({w, s: from + ((s * WORDS.lps) / total) * seconds})));
  }, [src, from, seconds, heard]);
  // A TITLE THAT IS THERE FROM THE FIRST FRAME (`cut.title.still`; the user, 2026-11-19, a comment on Automated Coaching's film: "start with this no fade in, and highlight with
  // yellow"): its words are not written, they are all there at once. ITS MARKED WORDS (`cut.title.mark.words`, as the titles that are not typed have them) are underlined in yellow,
  // each as its turn comes (when the narrator gets to it, in his film; else at the pen's pace), drawn from its left; two marked words side by side on a line share one line
  // (`cut.title.mark.all`: EVERY word of the title is underlined, each as the voice gets to it, so the yellow line runs along the title with the narrator: the user, the same
  // evening, of a first try that underlined three words: "yellow line should highlight all title words with voice")
  const still = !!cut.title.still, every = !!cut.title.mark?.all, words = cut.title.mark?.words ?? [], kind = cut.title.mark?.kind ?? 'underline', bare = w => w.replace(/[.,;:!?]+$/, '');
  const marked = {includes: w => every || words.includes(w)};
  // (a word's line is drawn in the time the voice takes to get to the next word, at a steady pace, so the line goes along with the voice and does not come in bursts)
  const starts = lines.flat().map(x => x.s), until = i => Math.min(0.9, Math.max(0.2, (starts[i + 1] ?? starts[i] + 0.5) - starts[i]));
  // A TITLE WHOSE EVERY WORD IS UNDERLINED HAS ONE YELLOW LINE THAT TRAVELS UNDER IT WITH THE VOICE (`TITLE_RUN`, `placeRun`; the user, 2026-11-20, of two tries, a line a
  // word cut at the spaces, then a continuous line fading out two words back: "dude not like this, it should be one line that starts small reach a certain length like 5 cm
  // and keeps it, no fade in just moves then at the end 0 cm"). ONE bar, never faded
  const box = useRef(null);
  useLayoutEffect(() => { if (box.current && every) placeRun(box.current, starts, until, t, run); });
  let nth = 0;
  return <div ref={box} className="rc-title" data-rc-text="title" data-cut-part="Title" style={{opacity: op, transform: y ? `translateY(calc(-50% + ${y.toFixed(2)}px))` : 'translateY(-50%)', visibility: hide === 'title' ? 'hidden' : undefined}}>
    {lines.map((line, i) => <div key={i} className="rc-title-line">{line.map(({w, s}, j) => {
      const at = nth++, text = still ? <span className="rc-word">{w}</span> : wrote(cut, w, t, s);
      // (every word underlined: the words only say where they are, `data-tw`; the one bar of their line is drawn after them, `rc-title-run`)
      if (every) return <Fragment key={j}>{j ? ' ' : ''}<span className="rc-run-word" data-tw={at}>{text}</span></Fragment>;
      if (!marked.includes(bare(w))) return <Fragment key={j}>{j ? ' ' : ''}{text}</Fragment>;
      // (some words marked: each has its own line, drawn from its left as its turn comes; two side by side on a line share one)
      const joined = j + 1 < line.length && marked.includes(bare(line[j + 1].w));
      return <Fragment key={j}>{j ? ' ' : ''}<span className={`rc-mark-word is-${kind}${joined ? ' is-joined' : ''}`}>{text}<i style={{transform: `scaleX(${prog(t, s + 0.05, 0.45, OUT).toFixed(3)})`}}/></span></Fragment>;
    })}{every ? <i className="rc-title-run" aria-hidden="true"/> : null}</div>)}
  </div>;
}

// ---- a CLOSING TITLE: a sentence of the cut drawn as the opening title is (a cut marks it `c.closing`; the user, 2026-11-19, a comment on Automated Coaching's film: "add conclusion:
// Taskmaverick ensures learning, without burdening teams, or disrupting their work ... same style as the first title"): its lines in the middle of the picture, in the title's letters,
// typed word by word where it stands. In a narrator's film each word comes when its share of the letters has been said, over the whole of his line (as the opening title's do,
// `titleSaid`); else at the pen's pace. It fades as it goes (`c.until`). Its words are the sentence's (retyped: `c.id`), so it is in the Titles tab like any other ----
function ClosingTitle({cut, c, t, hide, lines: given = null, run = TITLE_RUN.len}) {
  const said = cut.saidOf ? cut.saidOf(c) : null, seconds = said?.seconds ?? null, at = c.white ?? c.at;
  const src = given ?? c.lines;
  const lines = useMemo(() => {
    const own = wordsOf(src);
    if (seconds == null) return own;
    // (a title that is word for word what he says: each word when he says it, `saidOf`, measured in his audio when it was; else its share of the letters)
    const heard = said.lines.flatMap(line => line.words.map(x => x.s));
    if (heard.length === own.reduce((n, line) => n + line.length, 0)) { let k = 0; return own.map(line => line.map(({w}) => ({w, s: heard[k++]}))); }
    const total = Math.max(1, src.join('').replace(/\s+/g, '').length);
    return own.map(line => line.map(({w, s}) => ({w, s: ((s * WORDS.lps) / total) * seconds})));
  }, [src, seconds, said]);
  const out = c.stays ? 0 : prog(t, c.until, WORDS.out, GENTLE); // (`c.stays`: it does not go: the film ends on it; the user, 2026-11-19, "do not fade out conclusion")
  // THE CLOSING TITLE HAS THE OPENING TITLE'S TRAVELLING LINE (the user, 2026-11-20: "add it to conclusions too"), in a film whose opening title has it (`cut.title.mark.all`):
  // the one yellow bar under the word the voice is saying, as its words are typed (`placeRun`); it has gone once the last word is said, the title staying
  // (the last word takes what is left of the voice's line, so the bar has gone `TITLE_RUN.out` s after the voice ends, before the film's last frame: a flat half second
  // for it left a stub of the bar on Reactive Training's last frame, by the numbers)
  const every = !!cut.title.mark?.all, starts = lines.flat().map(x => at + x.s), ends = seconds != null ? at + seconds : null;
  const until = i => Math.min(0.9, Math.max(0.2, (starts[i + 1] ?? ends ?? starts[i] + 0.5) - starts[i])), box = useRef(null);
  useLayoutEffect(() => { if (box.current && every) placeRun(box.current, starts, until, t, run); });
  let nth = 0;
  return <div ref={box} className="rc-title" data-rc-text={c.id} data-cut-part="Title" style={{opacity: 1 - out, transform: `translateY(calc(-50% - ${(SMOOTH.rise * out).toFixed(2)}px))`, visibility: hide === c.id ? 'hidden' : undefined}}>
    {lines.map((line, i) => <div key={i} className="rc-title-line">{line.map(({w, s}, j) => <Fragment key={j}>{j ? ' ' : ''}<span className="rc-run-word" data-tw={nth++}>{wrote(cut, w, t, at + s)}</span></Fragment>)}{every ? <i className="rc-title-run" aria-hidden="true"/> : null}</div>)}
  </div>;
}

// ---- the words: one band under the picture; the sentence left-aligned and centered on the picture, a thin vertical line at its left and the chapter's label at the left of that (the user, 2026-11-05:
// "basicly left aligned but center horizontally of the comp with a vertical thin line on left and then blue text on its left"); the line grows from its middle as the label comes in. A new scene's words
// are first in the middle of the picture, then pulled down to the band (`bandLift`). Beside tall art (`c.side`: the sentence's left edge at x, its middle at y; Improved Quality's 9:16 mission, the user,
// 2026-11-05) the words are not in the band: in the middle of the picture, they glide to the right to their place (`slideAt`: the group is centered, then moved by the way left to go, its own half
// width included, so nothing is measured). A cut whose words slide (`cut.slide`) has its own band: `SlidingBands` ----
export function Band(props) {
  return props.cut.slide ? <SlidingBands {...props}/> : <WrittenBand {...props}/>;
}
// The words that slide (the user, 2026-11-09: "move the title from left to center then to right"; then "it should move slowely more, and doesn't cross each other, and it should show only the blue
// title at first then the white comes it with the animation we had"): the label and its line come in alone from the left, slowly, the white words are then written word by word (as `WrittenBand`
// writes them), and once the scene is done the whole goes on to the right (`slideOf`); the cut chains two sentences so that the second comes in once the first has gone
function SlidingBands({cut, t, hide}) {
  return cut.captionsAt(t).map(c => (c.closing ? <ClosingTitle key={c.id} cut={cut} c={c} t={t} hide={hide}/> : c.beside ? <BesideBand key={c.id} cut={cut} c={c} t={t} hide={hide}/> : <SlidingBand key={c.id} cut={cut} c={c} t={t} hide={hide}/>));
}
// Words beside the art (`c.beside` {x, y}; the user, 2026-11-11: "title starts on the middle, and then moves right in this scene where we have missions and then fade out to next title or move
// vertically"; written, NOT played): the blue label over the white words, left-aligned on the thin line, the sentence's left edge at x and the block's middle at y. The block is centered on the
// picture by the band's flex, then moved by the way left to go, its own half width included (`go`), so nothing is measured; it comes up into its place and goes up out of it (`besideOf`).
// A cut can have it FOLLOW what it is about (`cut.followOf(c, t)`: the CEO, 2026-11-09, "moving up and down with what they are about"): each frame the block's middle is put at the middle of
// that element as the picture shows it (the part of it seen in its window, when it is in one that scrolls), kept 24 px inside the picture; nothing is kept from one frame to the next
// Or a cut says where the block stands by the clock (`cut.besideAt(c, t)` -> null, or {bottom, y, p}: the block's BOTTOM edge at `bottom`, by its own measured height, so words
// down right of a phone end level with it whatever their lines; `y`: its middle; both: the way `p` from the first to the second. Reactive Training's, the user, 2026-11-20: "put the
// titles down right of the phone ... unless the right side is empty then center it")
function BesideBand({cut, c, t, hide}) {
  const band = useRef(null);
  const g = cut.besideOf(c, t), kKey = `${c.id}:kicker`, b = c.beside, follow = cut.followOf ? cut.followOf(c, t) : null, at = cut.besideAt ? cut.besideAt(c, t) : null;
  useLayoutEffect(() => {
    const el = band.current, root = el?.closest('.rc-stage');
    if (!el) return;
    let y = b.y;
    if (at) {
      const down = at.bottom == null ? null : at.bottom - el.offsetHeight / 2;
      y = down == null ? at.y ?? b.y : at.y == null ? down : mix(down, at.y, at.p ?? 0);
    }
    if (follow && root) {
      const S = root.getBoundingClientRect(), k = S.width / CUT_W || 1, win = follow.within ? root.querySelector(follow.within) : null, W = win ? boxOn(win, S, k) : null;
      const middle = sel => {
        const node = sel ? root.querySelector(sel) : null;
        if (!node) return null;
        const r = boxOn(node, S, k);
        if (!W) return r.y + r.h / 2;
        const top = Math.max(r.y, W.y), bottom = Math.min(r.y + r.h, W.y + W.h);
        return bottom > top ? (top + bottom) / 2 : Math.min(W.y + W.h, Math.max(W.y, r.y + r.h / 2)); // (out of its window: the window's nearest edge)
      };
      const ya = middle(follow.a), yb = follow.b ? middle(follow.b) : null, to = ya == null ? yb : yb == null ? ya : mix(ya, yb, follow.p ?? 1);
      if (to != null) { const half = el.offsetHeight / 2 + 24; y = mix(b.y, Math.min(CUT_H - half, Math.max(half, to)), g.go); } // (`go`: from the picture's middle, where it is written first, to its place)
    }
    el.style.top = `${y.toFixed(2)}px`;
  });
  return <div ref={band} className="rc-band is-beside" style={{top: b.y, opacity: g.op, transform: `translateY(calc(-50% + ${g.y.toFixed(2)}px))`}}>
    <div className="rc-group" style={{transform: `translateX(calc(${(g.go * (b.x - CUT_W / 2)).toFixed(2)}px + ${(g.go * 50).toFixed(3)}%))`}}>
      {c.kicker ? <>
        <span className="rc-kicker" data-rc-text={kKey} data-cut-part="Label" data-cut-pin="" style={{visibility: hide === kKey ? 'hidden' : undefined}}>{(c.kickerLines ?? [c.kicker]).map((l, i) => <span key={i} className="rc-kicker-line">{l}</span>)}</span>
        <i className="rc-rule" aria-hidden="true" data-cut-part="Line" data-cut-pin=""/>
      </> : null}
      <Lines cut={cut} c={c} t={t} hide={hide}/>
    </div>
  </div>;
}
function SlidingBand({cut, c, t, hide}) {
  const g = cut.slideOf(c, t), kKey = `${c.id}:kicker`;
  return <div className="rc-band" style={{opacity: g.op}}>
    <div className="rc-group" style={{transform: `translateX(${g.x.toFixed(2)}px)`}}>
      {c.kicker ? <>
        <span className="rc-kicker" data-rc-text={kKey} data-cut-part="Label" data-cut-pin="" style={{visibility: hide === kKey ? 'hidden' : undefined}}>{kickerLines(c).map((l, i) => <span key={i} className="rc-kicker-line">{l}</span>)}</span>
        <i className="rc-rule" aria-hidden="true" data-cut-part="Line" data-cut-pin=""/>
      </> : null}
      <Lines cut={cut} c={c} t={t} hide={hide}/>
    </div>
  </div>;
}
function WrittenBand({cut, t, hide}) {
  const c = cut.captionAt(t);
  if (!c) return null;
  const gone = 1 - prog(t, c.until, WORDS.out, OUT), kKey = `${c.id}:kicker`, lift = cut.bandLift(c, t), kIn = prog(t, c.at, 0.4, OUT);
  const side = c.side, slide = side ? cut.slideAt(c, t) : 0;
  const bandStyle = side ? {top: side.y} : lift ? {transform: `translateY(${(-lift).toFixed(2)}px)`} : undefined;
  const groupStyle = side ? {transform: `translateX(calc(${(slide * (side.x - CUT_W / 2)).toFixed(2)}px + ${(slide * 50).toFixed(3)}%))`} : undefined;
  return <div className={`rc-band${side ? ' is-side' : ''}`} style={bandStyle}>
    <div className="rc-group" style={groupStyle}>
      {c.kicker ? <>
        <span className="rc-kicker" data-rc-text={kKey} data-cut-part="Label" data-cut-pin="" style={{opacity: kIn * gone, visibility: hide === kKey ? 'hidden' : undefined}}>{kickerLines(c).map((l, i) => <span key={i} className="rc-kicker-line">{l}</span>)}</span>
        <i className="rc-rule" aria-hidden="true" data-cut-part="Line" data-cut-pin="" style={{opacity: kIn * gone, transform: `scaleY(${kIn.toFixed(3)})`}}/>
      </> : null}
      <Lines cut={cut} c={c} t={t} hide={hide} style={{opacity: gone}}/>
    </div>
  </div>;
}

// ---- KEY WORDS IN PLACE OF THE LABEL AND THE WHITE WORDS (the user, 2026-11-27, of the Training Innovation film: "make me a variation where we don't have the title in blue with
// title in white, just a caption control, with some words on the screen like how videos of real softwares do it"; written, NOT looked at or played). A cut that says
// `look.keywords` has no band: each sentence shows only its KEY WORDS (`c.key`: one or two short lines the film gives it; retyped by a double-click, '<id>:key'), big, bold, white,
// with nothing round them, where the sentence's words stood: beside the art (a phone at its left: their left edge at `c.beside.x`, their middle at its `y`, or their bottom
// where the cut says, `besideAt`) or in the middle of the band's room under an edge-to-edge page. They come in word by word, rising a little, and go with the sentence
// (`slideOf` / `besideOf`: the fade only). What the voice SAYS is the captions' (`CutCaptions`): with them on, the key words make room for them (`up`, `clear`).
// The closing title is typed as in every film ----
export const KEYWORDS = {lead: 0.12, each: 0.07, fade: 0.42, rise: 0.32, band: 822, up: 30, clear: 62, beside: 20, wide: 44}; // the first word after the sentence starts, the next ones after each other, a word's fade and its rise (em); their middle in the band's room; how far up they stand there, and how far up their bottom is beside the art, when the captions are on; a line's letters beside the art and in the band, past which it is cut in two
// (key words retyped on one line, the small box over the script or a double-click, are still within the picture: a line too long for its place is cut in two, as a label is)
const keyLines = (lines, max) => lines.flatMap(l => (l.length > max ? labelLines(l) : [l]));
function KeyWords({cut, c, t, hide, captions}) {
  const key = `${c.id}:key`, b = c.beside, lines = keyLines(c.key ?? [], b ? KEYWORDS.beside : KEYWORDS.wide);
  if (!lines.length) return null;
  const op = (b ? cut.besideOf(c, t) : cut.slideOf(c, t)).op, at = b && cut.besideAt ? cut.besideAt(c, t) : null;
  const place = !b ? {left: 0, width: CUT_W, top: KEYWORDS.band - (captions ? KEYWORDS.up : 0), transform: 'translateY(-50%)'}
    : at?.bottom != null ? {left: b.x, top: at.bottom - (captions ? KEYWORDS.clear : 0), transform: 'translateY(-100%)'} : {left: b.x, top: at?.y ?? b.y, transform: 'translateY(-50%)'};
  let n = 0;
  return <div className={`rc-key ${b ? 'is-beside' : 'is-band'}`} data-rc-text={key} data-cut-part="Key words" data-cut-pin="" style={{...place, opacity: op, visibility: hide === key ? 'hidden' : undefined}}>
    {lines.map((line, i) => <span key={i} className="rc-key-line">{line.split(' ').filter(Boolean).map((w, j) => <Fragment key={j}>{j ? ' ' : ''}{word('w', w, prog(t, c.at + KEYWORDS.lead + n++ * KEYWORDS.each, KEYWORDS.fade, GENTLE), KEYWORDS.rise)}</Fragment>)}</span>)}
  </div>;
}
function KeyBands({cut, t, hide, captions}) {
  return cut.captionsAt(t).map(c => (c.closing ? <ClosingTitle key={c.id} cut={cut} c={c} t={t} hide={hide}/> : <KeyWords key={c.id} cut={cut} c={c} t={t} hide={hide} captions={captions}/>));
}
// ---- THE CAPTIONS: what the voice says, a short line at a time at the bottom of the picture, as a video player's are (lib/remotion/cutCaptions.mjs: by the film's REAL second).
// Drawn only when the film is asked for them (`captions`: the page's CC button, components/StoryboardRemotionCut.jsx; a render's props). `mobile`: the vertical picture's ----
export function CutCaptions({cut, mobile = false}) {
  const frame = useCurrentFrame(), {fps} = useVideoConfig(), T = frame / fps;
  const cues = useMemo(() => captionCuesOf(cut), [cut]), cue = cues.find(q => T >= q.from && T < q.to);
  return cue ? <div className={`rc-cc${mobile ? ' is-mobile' : ''}`} data-cut-part="Caption"><span>{cue.text}</span></div> : null;
}

// ---- where things are on the picture (stage px): an element's box, and that box cut to a window's (minus `pad`, so an outline of it stays inside the window; null: nothing of it in the window) ----
export const boxOn = (el, S, k) => { const b = el.getBoundingClientRect(); return {x: (b.left - S.left) / k, y: (b.top - S.top) / k, w: b.width / k, h: b.height / k}; };
export function cutTo(r, win, pad, S, k) {
  if (!win) return r;
  const w = boxOn(win, S, k), x = Math.max(r.x, w.x + pad), y = Math.max(r.y, w.y + pad), right = Math.min(r.x + r.w, w.x + w.w - pad), bottom = Math.min(r.y + r.h, w.y + w.h - pad);
  return right - x < 1 || bottom - y < 1 ? null : {x, y, w: right - x, h: bottom - y};
}

// An underline (a mark of `kind` 'under'): `UNDER` px thick, `UNDER_GAP` px UNDER its target's box, so the space between a text and its line is the same whatever the text (the
// user, 2026-11-19, with a picture of the first ones, drawn along the box's bottom edge: the one under a date lay across its day's name, the one under a count touched the number:
// "fix the highlight under the number to keep same space like main line and fix it to look better"); as wide as its target less `UNDER_IN` px a side, centered under it, so the
// line under a date and the one under its count, in the same column, are the same line twice. `inside`: along the bottom edge INSIDE the box, for a target that is a whole row (its
// box ends where the next row starts). `line` (a selector): the line is not under the target's own box but EXACTLY ON THE BOTTOM LINE of the target's nearest ancestor of that
// selector, a table's row (the user, 2026-11-20, of Automated Coaching's Timeline, with a picture where the yellow stood between a number and its row's line, the line marked in
// red: "can that yellow be on the bottom line exactly"): over a date it covers the header's blue line, over a count its row's line; its width is still its target's
const UNDER = 4, UNDER_GAP = 2, UNDER_IN = 5;

// ---- WHERE AN OUTLINE IS DRAWN ROUND ITS TARGET (`MARK`, lib/remotion/cutCore.mjs; every film, every telling). Two rules, both the user's:
//   IT NEVER LIES ON WHAT IT MARKS  the yellow line is 6 px thick INSIDE its box, and a mark's `pad` was the box's distance from the target: a pad of 4 to 6 put the yellow
//                                   on the target's own edge, over a text that starts there. Now the yellow's INNER edge is at least `MARK.clear` px outside the target on
//                                   every side (a bigger `pad` is kept). The one exception is a side where the target is PACKED against a neighbour (a row among rows, a
//                                   cell among cells: its box ends where the next one starts, and an outline 10 px outside it would lie on the neighbour's words): there
//                                   the outline stays on the boundary, as far as `pad` says, and steps out only as much as its own content (its words, pictures, pills)
//                                   comes nearer than `MARK.clear` to that boundary ("365 Days" at a cell's left). Between two things a small gap apart, it is in the
//                                   middle of the gap
//   IT HAS ITS TARGET'S SHAPE       its corners are the target's own corners, pushed out with it (a phone's, a card's, a pill's), `MARK.soft` round something square: it
//                                   was 18 px whatever it went round. And a target that FILLS a rounded thing it is in (a screen in its phone, a card's content in its
//                                   card) is outlined as that thing: the product's phone with its metal edge, not its screen. Something that only reaches the SIDES of
//                                   a phone's screen (a lesson's page under its header, a play bar at the bottom) stays INSIDE the screen, `MARK.inset` px from its edge,
//                                   and takes the screen's round corners there: it lay on the phone's black edge
// Returns the outline's OUTER box on the stage and its corners, or null ----
const seenOf = (el, r) => (el.offsetWidth ? r.w / el.offsetWidth : 1) || 1; // how big the element is seen on the stage, against its own layout
const ownCorner = (el, r) => {
  const v = (getComputedStyle(el).borderTopLeftRadius || '0').split(' ')[0];
  return v.endsWith('%') ? (parseFloat(v) / 100) * Math.min(r.w, r.h) : (parseFloat(v) || 0) * seenOf(el, r);
};
// the corner of what is seen: the element's own, or that of the one thing that fills it (a picture in its wrapper)
function cornerOf(el, r, S, k) {
  for (let n = el, b = r, deep = 0; n && deep < 4; deep++) {
    const c = ownCorner(n, b);
    if (c > 0.5) return c;
    let next = null, nb = null;
    for (const child of n.children) { const q = boxOn(child, S, k); if (q.w >= b.w * MARK.fill && q.h >= b.h * MARK.fill) { next = child; nb = q; break; } }
    n = next; b = nb;
  }
  return 0;
}
const clearColor = c => c === 'transparent' || /rgba?\([^)]*,\s*0\)$/.test(c);
const paints = cs => cs.backgroundImage !== 'none' || !clearColor(cs.backgroundColor);
// the room to the nearest thing beside the target on each side (its own neighbours in the layout: the row over it, the cell at its right); Infinity: nothing there
function roomAround(el, r, S, k, root, deep = 0) {
  const room = {l: Infinity, t: Infinity, r: Infinity, b: Infinity};
  if (/^table-(row|cell)$/.test(getComputedStyle(el).display) || el.hasAttribute('data-sec-row')) return {l: 0, t: 0, r: 0, b: 0};
  // (a side that is its parent's own side has its parent's neighbours: a cell as tall as its row has the rows over and under it)
  const p = el.parentElement, b = p && p !== root && deep < 3 ? boxOn(p, S, k) : null;
  if (b && b.w > 1 && b.h > 1) {
    const same = {l: Math.abs(b.x - r.x) < 1.5, t: Math.abs(b.y - r.y) < 1.5, r: Math.abs(b.x + b.w - r.x - r.w) < 1.5, b: Math.abs(b.y + b.h - r.y - r.h) < 1.5};
    if (same.l || same.t || same.r || same.b) { const up = roomAround(p, b, S, k, root, deep + 1); for (const side of ['l', 't', 'r', 'b']) if (same[side]) room[side] = up[side]; }
  }
  for (const sib of [el.previousElementSibling, el.nextElementSibling]) {
    if (!sib) continue;
    const cs = getComputedStyle(sib);
    if (cs.display === 'none' || cs.position === 'absolute' || cs.position === 'fixed' || Number(cs.opacity) < 0.05) continue;
    const q = boxOn(sib, S, k);
    if (q.w < 1 || q.h < 1) continue;
    const overX = Math.min(r.x + r.w, q.x + q.w) - Math.max(r.x, q.x) > 1, overY = Math.min(r.y + r.h, q.y + q.h) - Math.max(r.y, q.y) > 1;
    if (overX && !overY) { if (q.y + q.h <= r.y + 1) room.t = Math.min(room.t, Math.max(0, r.y - q.y - q.h)); else if (q.y >= r.y + r.h - 1) room.b = Math.min(room.b, Math.max(0, q.y - r.y - r.h)); }
    if (overY && !overX) { if (q.x + q.w <= r.x + 1) room.l = Math.min(room.l, Math.max(0, r.x - q.x - q.w)); else if (q.x >= r.x + r.w - 1) room.r = Math.min(room.r, Math.max(0, q.x - r.x - r.w)); }
  }
  return room;
}
// how far the target's own content (its words, its pictures, what is painted in it) stands from each side of its box
function contentInsets(el, r, S, k) {
  const own = getComputedStyle(el);
  if (parseFloat(own.borderTopLeftRadius) > 0 && paints(own)) return {l: 0, t: 0, r: 0, b: 0}; // (a box of its own, seen: it is what must be clear)
  const ins = {l: Infinity, t: Infinity, r: Infinity, b: Infinity};
  const take = q => {
    if (q.width < 0.5 || q.height < 0.5) return;
    const x = (q.left - S.left) / k, y = (q.top - S.top) / k, w = q.width / k, h = q.height / k;
    ins.l = Math.min(ins.l, x - r.x); ins.t = Math.min(ins.t, y - r.y); ins.r = Math.min(ins.r, r.x + r.w - x - w); ins.b = Math.min(ins.b, r.y + r.h - y - h);
  };
  const walk = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), range = document.createRange();
  for (let n = walk.nextNode(); n; n = walk.nextNode()) { if (!n.nodeValue.trim()) continue; range.selectNodeContents(n); for (const q of range.getClientRects()) take(q); }
  for (const n of el.querySelectorAll('img, svg, video, canvas, input, button')) take(n.getBoundingClientRect());
  for (const n of el.children) { const cs = getComputedStyle(n); if (paints(cs) && parseFloat(cs.borderTopLeftRadius) > 0) take(n.getBoundingClientRect()); } // (a pill in a cell)
  return ins;
}
export function outlineOf(root, target, {pad = 9, within = null} = {}, S, k) {
  if (!target) return null;
  let el = target, r = boxOn(el, S, k);
  // (a mission card's TYPE, `.chip-kind`: its logo is 6 px at its left and its points 6 px at its right, less than the yellow line itself: outlined by itself, the line lay on
  // both. The type is outlined as the card shows it, with its logo and its points: MissionChip's `.chip-id`)
  if (el.matches('.chip-kind') && el.parentElement?.matches('.chip-id')) { el = el.parentElement; r = boxOn(el, S, k); }
  // the rounded thing the target fills, if any (never for a mark cut to a window that scrolls: it is about a part of that window)
  if (!within) for (let p = el.parentElement; p && p !== root; p = p.parentElement) {
    const b = boxOn(p, S, k);
    if (b.w < 2 || b.h < 2) continue; // (a layer: no box of its own)
    if (r.w < b.w * MARK.fill || r.h < b.h * MARK.fill) break; // (the target is only a part of it)
    const cs = getComputedStyle(p);
    if (parseFloat(cs.borderTopLeftRadius) > 0 && (cs.clipPath || 'none') === 'none' && (cs.overflowX !== 'visible' || paints(cs))) { el = p; r = b; } // (not one that is itself cut: a bare phone's screen)
  }
  const full = r, need = MARK.border + MARK.clear;
  const cut = cutTo(r, within ? root.querySelector(within) : null, Math.max(pad, need), S, k);
  if (!cut) return null;
  r = cut;
  const seen = seenOf(el, full);
  // (the product's phone: its metal edge, 5 px, and its side buttons, 8.5 px, are drawn round its body, outside its box: SectionParts.css `.rc-sp-device > .ph-phone::before`,
  // `.ph-side`; a phone shown `bare` has neither. `data-mark-edge`: what any other thing draws outside its own box)
  const edge = (el.matches('.rc-sp-device:not(.is-bare) > .ph-phone') ? 8 : Number(el.dataset?.markEdge) || 0) * seen;
  const room = roomAround(el, full, S, k, root), packed = Math.min(room.l, room.t, room.r, room.b) < need + MARK.clear;
  const ins = packed ? contentInsets(el, full, S, k) : null;
  const out = side => {
    const g = room[side];
    if (g >= need + MARK.clear) return Math.max(pad, need) + edge; // (free on that side: clear of the target)
    if (g > 1) return MARK.border + Math.min(MARK.clear, Math.max(0, (g - MARK.border) / 2)); // (a small gap to the next thing: in its middle)
    return Math.max(Math.min(pad, MARK.border), need - Math.max(0, ins[side])); // (packed: on the boundary, out only as far as its own content needs)
  };
  const o = {l: out('l'), t: out('t'), r: out('r'), b: out('b')};
  let x0 = r.x - o.l, y0 = r.y - o.t, x1 = r.x + r.w + o.r, y1 = r.y + r.h + o.b;
  const round = Math.max(MARK.soft, cornerOf(el, full, S, k) + Math.max(o.l, o.t, o.r, o.b)), corners = [round, round, round, round]; // (top left, top right, bottom right, bottom left)
  // (inside a phone's screen: a side that would go over the screen's edge, onto the phone's black edge, stays `MARK.inset` px inside it, and a corner that is in one of the
  // screen's round corners takes its shape. A phone shown `bare` has no edge to lie on)
  const screen = el.closest('.ph-screen'), win = screen && screen !== el && !screen.closest('.rc-sp-device.is-bare') ? boxOn(screen, S, k) : null;
  if (win && win.w > 2 && win.h > 2) {
    const R = ownCorner(screen, win), d = MARK.inset;
    x0 = Math.max(x0, win.x + d); y0 = Math.max(y0, win.y + d); x1 = Math.min(x1, win.x + win.w - d); y1 = Math.min(y1, win.y + win.h - d);
    const near = [[x0 - win.x, y0 - win.y], [win.x + win.w - x1, y0 - win.y], [win.x + win.w - x1, win.y + win.h - y1], [x0 - win.x, win.y + win.h - y1]];
    near.forEach(([dx, dy], i) => { if (dx < R && dy < R) corners[i] = Math.max(MARK.soft, R - Math.min(dx, dy)); });
  }
  // (never cut by the edge of what is seen, the picture or the vertical film's window: a side that would leave it stays 2 px inside)
  const V = root.parentElement ? boxOn(root.parentElement, S, k) : {x: 0, y: 0, w: CUT_W, h: CUT_H};
  x0 = Math.max(V.x + 2, x0); y0 = Math.max(V.y + 2, y0); x1 = Math.min(V.x + V.w - 2, x1); y1 = Math.min(V.y + V.h - 2, y1);
  if (x1 - x0 < 4 || y1 - y0 < 4) return null;
  return {x: x0, y: y0, w: x1 - x0, h: y1 - y0, radius: round, corners};
}
// ---- the yellow outlines: round what the words are about, measured on the picture each frame (so they follow what moves); `within`: cut to that element's box (a window that scrolls) ----
// A MARK CAN SAY WHERE IT IS DRAWN, `on` (the user, 2026-12-03, of Certification Tracking, with a picture of a row's outline running across the mission opened at the page's
// right: "the highlight goes over the right side"): the frame's own layer, over all the art, draws the marks that say nothing; a mark `on: 'page'` is drawn by the FILM, in a
// layer of its art between the page and what stands over it (`<Marks ... on="page"/>`), so a phone over the page is over the outline too. `all`: every mark whatever it says
// (the vertical film, where nothing stands over the page: as before).
export function Marks({cut, t, stage, on = null, all = false}) {
  const list = cut.marksAt(t).filter(m => all || (m.on ?? null) === on), layer = useRef(null);
  useLayoutEffect(() => {
    const el = layer.current, root = stage.current;
    if (!el || !root) return;
    const S = root.getBoundingClientRect(), k = S.width / CUT_W || 1;
    el.querySelectorAll('[data-mark]').forEach(n => {
      const target = root.querySelector(n.dataset.mark), pad = Number(n.dataset.pad) || 9;
      if (n.dataset.kind !== 'under') { // (a rectangle round its target: where `outlineOf` says, in its target's shape)
        const q = outlineOf(root, target, {pad, within: n.dataset.within}, S, k);
        if (!q) { n.style.visibility = 'hidden'; return; }
        n.style.visibility = '';
        n.style.width = `${q.w.toFixed(2)}px`; n.style.height = `${q.h.toFixed(2)}px`; n.style.borderRadius = q.corners.map(c => `${c.toFixed(2)}px`).join(' ');
        n.style.transform = `translate(${q.x.toFixed(2)}px, ${q.y.toFixed(2)}px) scale(${n.dataset.pop})`;
        return;
      }
      const r = target && cutTo(boxOn(target, S, k), n.dataset.within ? root.querySelector(n.dataset.within) : null, pad, S, k);
      if (!r) { n.style.visibility = 'hidden'; return; }
      n.style.visibility = '';
      {
        const inside = n.dataset.inside === '1', w = Math.max(8, r.w - 2 * UNDER_IN);
        let y = inside ? r.y + r.h - UNDER - 2 : r.y + r.h + UNDER_GAP, thick = UNDER;
        // ON THE BOTTOM LINE of what the target is in (`line`: a selector, the target's nearest ancestor of it: a table's row): the yellow line lies exactly over that element's
        // bottom border, centered on it and never thinner than it (a page seen bigger by a camera has a thicker line: the border as it is seen)
        const host = n.dataset.line ? target.closest(n.dataset.line) : null;
        if (host) {
          const h = boxOn(host, S, k), seen = h.h / (host.offsetHeight || h.h) || 1, edge = (parseFloat(getComputedStyle(host).borderBottomWidth) || 0) * seen;
          thick = Math.max(UNDER, edge + 2);
          y = h.y + h.h - edge / 2 - thick / 2;
        }
        n.style.width = `${w.toFixed(2)}px`; n.style.height = `${thick.toFixed(2)}px`;
        n.style.transform = `translate(${(r.x + (r.w - w) / 2).toFixed(2)}px, ${y.toFixed(2)}px) scaleX(${n.dataset.grow})`;
      }
    });
  });
  // (`kind` 'under': a yellow UNDERLINE under the target instead of a rectangle round it, drawn from its left to its right as it comes: the user, 2026-11-19, of Automated Coaching's
  // Timeline, "highlight with an underline on both date and the lesson instead of rectangles on each lesson"; a cut pushes such a mark itself: {from, to, targets, kind: 'under'})
  return <div ref={layer} className="rc-marks" data-marks-on={on ?? undefined}>{list.flatMap((m, i) => m.targets.map(sel => (m.kind === 'under'
    ? <i key={`${i}:${sel}`} className="rc-mark rc-under" data-cut-part="Yellow underline" data-kind="under" data-inside={m.inside ? '1' : undefined} data-line={m.line ?? undefined} data-mark={sel} data-pad={0} data-grow={Math.min(1, Math.max(0, (1.06 - m.pop) / 0.06)).toFixed(4)} style={{opacity: m.op}}/>
    : <i key={`${i}:${sel}`} className="iq2-mark rc-mark" data-cut-part="Yellow outline" data-mark={sel} data-pad={m.pad} data-within={m.within ?? undefined} data-pop={m.pop} style={{opacity: m.op}}/>)))}</div>;
}

// ---- the cursor (a cut whose plan has `cursorAt`; the user, 2026-11-05: "add a cursor to these animations"): the demos' yellow hand, as in the storyboard videos. Each frame it is placed between the
// spot it goes from and the one it goes to (measured on the picture: they follow what moves), on a slight arc; pressed, it shrinks a little about its fingertip; a click leaves a yellow ring. A spot:
// {entry} the left of the words (where it comes in from); a click: `anchor` in its target; a point: the outline's bottom right corner (its target's box cut to `within`, plus `pad`); a swipe: near the
// list's right edge until 2026-11-20, now THE MIDDLE of what is swiped, from a little under it to a little over it as it scrolls (`q`); a drag: the middle of what it carries ----
function spotAt(root, spot, S, k, words = null) {
  if (!spot) return null;
  if (spot.entry) {
    const el = root.querySelector('.rc-band .rc-kicker') ?? root.querySelector('.rc-band .rc-lines');
    // (a film laid out in the mobile stage has no words in its layer: the hand comes in from under the stage's bottom edge, at its left third, where the words are on the picture.
    // It came in at (560, 790), which is in the middle of the art there: every film's report said so, 2026-11-23)
    if (!el) {
      if (root.querySelector('[data-cut-frame]')) return {x: MOBILE.frame.x + MOBILE.frame.w * 0.3, y: MOBILE.frame.y + MOBILE.frame.h + 24};
      // (THE MOTION LOOK has no band: its key words are in a layer of their own over the stage, and the hand came in at (560, 790), ON those words, seen on the frames of
      // Certification Tracking and Workflow Automation, 2026-12-03. "The left of the words" is measured there, as it is in the band of every other telling)
      // (2026-12-04: NOT MEASURED any more. The words on the screen change while the hand is on its way, between two sentences, and its starting point jumped with them for
      // two or three frames: the user's "the cursor is glitching out". `words`: where the key words of the sentence the hand goes to stand, from the plan, in the picture's
      // px (MotionLook `keyWordsAt`); put here in the stage's own px, through the camera)
      const P = words && root.classList.contains('is-motion') ? root.parentElement?.getBoundingClientRect() : null, base = P ? P.width / CUT_W || 1 : 1;
      const kr = P ? {x: (P.left + words.x * base - S.left) / k, y: (P.top + words.y * base - S.top) / k, w: 2} : null;
      // (at the words' left AND just over their first line: the hand is 52 x 64 under its fingertip, and from the left at the words' own height it swept over their first
      // letters on its way up to the art: seen on the frame of 27.8 s, "Licenses")
      return kr && kr.w > 1 ? {x: kr.x - 44, y: kr.y - CURSOR.h - 6} : {x: 560, y: 790};
    }
    const r = boxOn(el, S, k);
    return {x: r.x - 40, y: r.y + r.h / 2 + 20};
  }
  const el = root.querySelector(spot.target);
  if (!el) return null;
  const r = boxOn(el, S, k);
  // (pointing: the bottom right corner of the outline as it is drawn, `outlineOf`)
  if (spot.kind === 'point') { const pad = spot.pad ?? 7, q = outlineOf(root, el, {pad, within: spot.within}, S, k); return q ? {x: q.x + q.w - 5, y: q.y + q.h - 5} : {x: r.x + r.w + pad - 5, y: r.y + r.h + pad - 5}; }
  // (a swipe is FROM THE CENTER of what is swiped, in every film: the user, 2026-11-20, "always swipe up from center on all of the videos"; it was 46 px from its right edge)
  if (spot.kind === 'swipe') return {x: r.x + r.w / 2, y: r.y + r.h * mix(0.64, 0.36, spot.q ?? 0)};
  if (spot.kind === 'drag') return {x: r.x + r.w / 2, y: r.y + r.h / 2};
  // (hovering: the fingertip just UNDER the middle of what is hovered, by the size of its type as it is seen, so the hand never covers the number it shows: on the frame of
  // Workflow's scheduling scene the fingertip was on the hovered count, 2026-12-03)
  if (spot.kind === 'hover') { const f = parseFloat(getComputedStyle(el.querySelector('b') ?? el).fontSize) || 13, s = el.offsetWidth ? r.w / el.offsetWidth : 1; return {x: r.x + r.w * (spot.anchor?.x ?? 0.5), y: r.y + r.h / 2 + f * s}; }
  return {x: r.x + r.w * (spot.anchor?.x ?? 0.5), y: r.y + r.h * (spot.anchor?.y ?? 0.55)};
}
// (THE HAND NEVER VANISHES BECAUSE WHAT IT PRESSED IS GONE, 2026-12-04: a button that is replaced by what it asked for, "Add photo" by the photo, was no longer found 0.3 s
// after its click, and the hand was hidden at once, in the middle of its rest; the next move then began ON its target, with no trip. Seen frame by frame on Auditing
// Effectively, exports/mt-frames/cursor-scan.mjs: the user's "the cursor is glitching out". `seen`: where each spot was last measured, and at which second of the film; a
// spot that is not found is where it was, for a few seconds of the film and never from another moment of it: the hand rests there, fades there, and sets off from there)
const HAND_REST = 3;
export function Cursor({cut, t, stage, captions = false}) {
  const c = cut.cursorAt ? cut.cursorAt(t) : null, hand = useRef(null), ring = useRef(null), seen = useRef(new Map());
  const words = c?.from?.entry && cut.look?.motion ? keyWordsAt(cut, c.from.at ?? t, captions) : null; // (the motion look: where the hand comes in from is the plan's)
  useLayoutEffect(() => {
    const h = hand.current, rg = ring.current, root = stage.current;
    if (!h || !rg) return;
    const hide = el => { el.style.opacity = '0'; };
    if (!c || !root || c.op <= 0.001) { hide(h); hide(rg); return; }
    const S = root.getBoundingClientRect(), k = S.width / CUT_W || 1;
    const place = (spot, w = null) => {
      const at = spotAt(root, spot, S, k, w);
      if (!spot || spot.entry) return at;
      const key = `${spot.kind}|${spot.target}`, was = seen.current.get(key);
      if (at) { seen.current.set(key, {at, t}); return at; }
      return was && t >= was.t && t - was.t < HAND_REST ? was.at : null;
    };
    const b = place(c.to), a = place(c.from, words) ?? b;
    if (!b) { hide(h); hide(rg); return; }
    const dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy), bow = d ? (Math.min(46, d * 0.14) * Math.sin(Math.PI * c.p)) / d : 0; // (a slight arc between two spots)
    const x = mix(a.x, b.x, c.p) - dy * bow, y = mix(a.y, b.y, c.p) + dx * bow;
    h.style.opacity = c.op.toFixed(3);
    h.style.transform = `translate(${(x - CURSOR.tip.x).toFixed(2)}px, ${(y - CURSOR.tip.y).toFixed(2)}px) scale(${(1 - 0.12 * c.press).toFixed(3)})`;
    const at = c.ripple && place(c.ripple.spot);
    if (!at) { hide(rg); return; }
    const size = mix(16, 76, OUT(c.ripple.p));
    rg.style.opacity = ((1 - c.ripple.p) * c.op).toFixed(3);
    rg.style.width = rg.style.height = `${size.toFixed(2)}px`;
    rg.style.transform = `translate(${(at.x - size / 2).toFixed(2)}px, ${(at.y - size / 2).toFixed(2)}px)`;
  });
  if (!cut.cursorAt) return null;
  return <><span ref={ring} className="rc-ripple" aria-hidden="true" data-cut-part="Click ring"/><div ref={hand} className="rc-hand" aria-hidden="true" data-cut-part="Cursor" style={{width: CURSOR.w, height: CURSOR.h, transformOrigin: `${CURSOR.tip.x}px ${CURSOR.tip.y}px`}}><Img src="/demo-hand.png" alt=""/></div></>;
}

// ---- a video played by the cut's clock: `time` (seconds into the clip) goes on with the picture while it plays (a Sequence started that long ago), else it holds that frame (Freeze); the same props as the
// demos' DemoVideo (components/ImprovedQualityV2Panels.jsx), so their panels take it as their `Video` ----
const FILL = {position: 'absolute', inset: 0, display: 'block', width: '100%', height: '100%', objectFit: 'cover'};
// (A REPLACED VIDEO, the user, 2026-12-08, of the lesson's video in the editable still: "some things can't be edited, like this picture here": the film's replaced
// pictures, `Replaced` below, say what takes this file's place: a PICTURE, shown where the video played, or another video, played by the same clock)
const Replaced = createContext(null);
function HeldPicture({src}) { const ref = useCallback(el => { if (el && !el.complete) holdFor(el); }, []); return <img ref={ref} src={src} alt="" style={FILL}/>; }
export function CutVideo({time = 0, src: own, playing = false}) {
  const frame = useCurrentFrame(), {fps} = useVideoConfig(), at = Math.max(0, Math.round(time * fps)), rep = useContext(Replaced);
  const to = rep?.images.size ? swapPath(pathOfSrc(own, typeof document === 'undefined' ? undefined : document.baseURI), rep.images) : null, src = to ?? own;
  if (to && isPicturePath(to)) return <HeldPicture src={to}/>;
  const video = <OffthreadVideo src={src} muted style={FILL}/>;
  if (playing) return <Sequence from={frame - at} layout="none">{video}</Sequence>; // (while it plays, `frame - at` stays the same: the video runs on its own)
  return <Freeze frame={at}>{video}</Freeze>;
}

// ---- the frame of a cut: the stage, the title, the art (`children`, as one layer), the outlines, what the cut adds over them (`over`), the band ----
// The voice-over of a cut that has one (the user, 2026-11-16: "add voice over to all videos"; lib/remotion/cutVoice.mjs; a plan made with `story(words, {voice})` says so: `voiceKey`): each line
// (the title, each sentence, a title added on the All videos page) starts where its words do. A line plays only if the audio made for THAT text is there (its hash), so a sentence retyped
// since is silent until its voice is made again, never the wrong words. Drawn by `CutFrame`, so every cut has it; Increased Efficiency's keeps its own (components/remotion/EfficiencyRedo.jsx).
// (`only`: [from, to], the film's real seconds: the film is shown as a clip of itself, an illustration on the page, lib/storyboardIllustrations.mjs: only the lines said in
// those seconds are there, so a page with ten clips of a film does not fetch its whole voice ten times)
export function CutVoice({cut, only = null}) {
  const {fps} = useVideoConfig(), key = cut.voiceKey ?? null, made = key ? CUT_VOICE_AUDIO[key] : null, from = only?.[0] ?? null, to = only?.[1] ?? null;
  const lines = useMemo(() => (made ? voiceLinesOf(cut).filter(line => made[line.id]?.hash === voiceHash(line.text, key) && (from == null || (line.at < to && line.at + made[line.id].duration > from))) : []), [cut, made, key, from, to]);
  // THE VOICE STARTS WITH ITS WORDS (the user, 2026-11-24, of the introduction film on the landing page: "still not played same moment as title"; written, NOT listened to): a
  // line's file was asked for only when its second came, so it was heard as late as the file took to come while the words were already being written. In a Player every line's
  // file is fetched as soon as the film is there (Remotion's `prefetch`: the `<Audio>` of the same file then plays from memory); a render reads its files from disk and needs none
  useEffect(() => {
    if (!lines.length || !getRemotionEnvironment().isPlayer) return undefined;
    const held = lines.map(line => prefetch(staticFile(cutVoiceFile(key, line.id)), {method: 'blob-url'}));
    return () => { for (const h of held) h.free(); };
  }, [lines, key]);
  return lines.map(line => <Sequence key={line.id} from={Math.round(line.at * fps)} durationInFrames={Math.ceil(made[line.id].duration * fps) + 2} layout="none"><Audio src={staticFile(cutVoiceFile(key, line.id))} volume={VOICE_GAIN}/></Sequence>);
}

// (a portrait picture is the film's MOBILE variation: the same film seen through a window, `MobileFrame` below; nothing is passed down for it, the composition's size says so)
export function CutFrame(props) {
  const rep = useReplaced(props.stage, props.words); // (the film's replaced texts and pictures, for a film that passes its `words`: below)
  const frame = isMobile(useVideoConfig()) ? <MobileFrame {...props}/> : props.cut.look?.motion ? <MotionFrame {...props}/> : <WideFrame {...props}/>;
  return <Replaced.Provider value={rep}>{frame}</Replaced.Provider>;
}
// ---- EVERY TEXT AND PICTURE OF A FILM CAN BE REPLACED (the user, 2026-12-07, of Training Innovation: "an editable version of the video ... I should be able to edit
// everything, replace images, and change text"; lib/remotion/cutReplaced.mjs says what is kept and where; written, NOT tested). No film is written for it: what the film
// has drawn is changed ON THE PICTURE, under its root, each time the film draws: a text node that says exactly a replaced text says the new one, an <img> (or an inline
// background-image) that shows a replaced file shows the new one. React does not write a text or a src again unless the film changes it, so a replacement stays; what
// the film mounts or changes later is seen by a MutationObserver and replaced before the picture is painted. Each changed node keeps what the film had (`__rc`,
// `__rcBg`): it is put back when the replacement goes, and the editable still reads it to know what a thing is in the film. A render waits for a replaced picture. ----
const holdFor = img => {
  if (!getRemotionEnvironment().isRendering) return;
  const handle = delayRender('A replaced picture is loading'), go = () => continueRender(handle);
  img.addEventListener('load', go, {once: true}); img.addEventListener('error', go, {once: true});
};
function putReplaced(root, rep) {
  const base = document.baseURI;
  if (rep.texts.size || rep.places.size) {
    // what a text node says: the film's own (`rec.orig`) or what takes its place; the node keeps the film's own while it is replaced
    const write = (n, rec, to) => {
      const out = to == null ? rec.orig : rec.orig.match(/^\s*/)[0] + to + rec.orig.match(/\s*$/)[0];
      if (n.data !== out) n.data = out;
      rec.out = out;
      if (out === rec.orig) { if (n.__rc) delete n.__rc; } else n.__rc = rec;
    };
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), held = [];
    for (let n = walker.nextNode(); n; n = walker.nextNode()) {
      let rec = n.__rc;
      if (!rec || n.data !== rec.out) rec = {orig: n.data, out: n.data}; // (new, or the film wrote it since)
      const said = rec.orig.replace(/\s+/g, ' ').trim(), to = said ? rep.texts.get(said) : undefined;
      // (a timer or a number that may be changed WHERE IT IS: looked at once every text has its film's words, since a place is named by the texts round it)
      if (to == null && said && rep.places.size && rep.leafs.has(baseOf(n.parentElement)) && kindOfText(said) !== 'text') held.push({n, rec, said});
      else write(n, rec, to);
    }
    if (held.length) {
      const at = new Map();
      for (const h of held) { const place = whereOf(h.n, root); if (rep.places.has(place)) (at.get(place) ?? at.set(place, []).get(place)).push(h); else write(h.n, h.rec, undefined); }
      for (const [place, nodes] of at) {
        const list = rep.places.get(place);
        let exact = false;
        for (const h of nodes) { const e = list.find(x => x.from === h.said); if (e) { exact = true; h.to = e.delta != null ? timeLike(secondsOf(e.to), h.said) : e.to; } }
        // (none of them says what was changed: it is a timer that has gone on since, shifted by as much)
        if (!exact) { const e = [...list].reverse().find(x => x.delta != null); if (e) for (const h of nodes) { const sec = secondsOf(h.said); if (sec != null) h.to = timeLike(sec + e.delta, h.said); } }
        for (const h of nodes) write(h.n, h.rec, h.to);
      }
    }
  }
  if (rep.images.size) {
    for (const img of root.querySelectorAll('img')) {
      const now = img.getAttribute('src') ?? '';
      let rec = img.__rc;
      if (!rec || now !== rec.out) rec = {orig: now, out: now};
      const to = swapPath(pathOfSrc(rec.orig, base), rep.images), out = to ?? rec.orig;
      if (now !== out) { holdFor(img); img.setAttribute('src', out); }
      rec.out = out;
      if (out === rec.orig) { if (img.__rc) delete img.__rc; } else img.__rc = rec;
    }
    for (const el of root.querySelectorAll('[style*="url("]')) {
      const now = el.style.backgroundImage;
      let rec = el.__rcBg;
      if (!rec || now !== rec.out) rec = {orig: now, out: now};
      const url = urlIn(rec.orig), to = url ? swapPath(pathOfSrc(url, base), rep.images) : null;
      if (to) { const out = rec.orig.replace(url, to); if (now !== out) el.style.backgroundImage = out; rec.out = el.style.backgroundImage; el.__rcBg = rec; } // (read back: as the browser writes it)
      else if (el.__rcBg) delete el.__rcBg;
    }
  }
}
function takeReplaced(root) {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  for (let n = walker.nextNode(); n; n = walker.nextNode()) { const rec = n.__rc; if (!rec) continue; if (n.data === rec.out) n.data = rec.orig; delete n.__rc; }
  for (const img of root.querySelectorAll('img')) { const rec = img.__rc; if (!rec) continue; if (img.getAttribute('src') === rec.out) img.setAttribute('src', rec.orig); delete img.__rc; }
  for (const el of root.querySelectorAll('[style*="url("]')) { const rec = el.__rcBg; if (!rec) continue; if (el.style.backgroundImage === rec.out) el.style.backgroundImage = rec.orig; delete el.__rcBg; }
}
function useReplaced(stage, words) {
  const rep = useMemo(() => replacedOf(words), [words]);
  useLayoutEffect(() => {
    const root = stage?.current?.closest?.('.rc-root') ?? stage?.current ?? null;
    if (!root || !rep.n) return undefined;
    putReplaced(root, rep);
    const seen = new MutationObserver(() => putReplaced(root, rep));
    seen.observe(root, {subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ['src']});
    return () => { seen.disconnect(); takeReplaced(root); };
  }, [stage, rep]);
  return rep;
}
// ---- THE MOTION LOOK's frame (a cut that says `look.motion`: lib/remotion/motionCore.mjs; the user, 2026-12-01, of Training Innovation: "closely match the motion, the
// morphing the beauty of [a product explainer] while keeping our elements"; the horizontal film only). The same layers as `WideFrame`, in the same order: the art, the
// outlines, what the cut adds, the cursor are the film's own, untouched. What changes is round them: the backdrop is flat, pale or blue, and FLIPS (a circle growing out of a
// point, `MotionBackdrop`); the band's room under an edge-to-edge page is that backdrop drawn again over the art (`shadeAt`, as the band's shade is); the opening title is lit
// word by word (`MotionTitle`); each sentence shows its key words, coming one by one with a spring, and a title in the middle is typed the same way (`MotionWords`). The stage
// says the tone it is in (`is-on-pale` / `is-on-blue`), which gives what is written on the backdrop its colors (MotionLook.css) ----
function MotionFrame({cut, t, hide, stage, over = null, captions = false, only = null, children}) {
  const {width} = useVideoConfig(), art = cut.artAt(t), mo = cut.look.motion, tone = toneAt(mo.tones, t), base = width / CUT_W;
  // THE CAMERA (lib/remotion/motionCore.mjs `camAt`): the film's stage is moved as one, with all that measures itself against it; the backdrop is under it and the words over
  // it, in layers of their own that do not move. `page`: how much of an edge-to-edge page is on: it is a WINDOW (a bar over it, round corners, a shadow: `.rc-mo-window`),
  // and the art is cut where the page ends (what the band's shade covers in every other telling); pushed in to the picture's edges, the bar is out of the picture
  const cam = mo.cams ? camAt(mo.cams, t) : WHOLE, page = mo.pageAt ? mo.pageAt(t) : 0, round = 18 * clamp((1 - cam.z) / 0.08);
  // the words under a page: on the backdrop while the page's bottom edge is over them; once the camera is in closer than that, on a white plate over the page
  // (only once the camera is IN: a window still rising from under the picture has its bottom edge down there too, and the plate showed under it, seen on the frames)
  const plate = page * clamp((cam.y + PAGE_H * cam.z - 756) / 40) * clamp((cam.z - 1.02) / 0.1);
  return <AbsoluteFill className="rc-root is-motion">
    <CutVoice cut={cut} only={only}/>
    <div className={`rc-mo-layer is-motion is-on-${tone}`} style={{transform: `scale(${base})`}}><MotionBackdrop cut={cut} t={t}/></div>
    <div ref={stage} className={`rc-stage is-motion is-on-${tone}${page > 0.02 ? ' is-page' : ''}`} style={{transform: `scale(${base}) ${camTransform(cam)}`, '--mo-r': `${round.toFixed(1)}px`}}>
      {page > 0.001 ? <div className="rc-mo-window" aria-hidden="true" style={{opacity: page}}><i/><i/><i/><b/></div> : null}
      <div className="rc-art" style={{opacity: art.op, transform: art.x || art.y ? `translate(${(art.x ?? 0).toFixed(2)}px, ${(art.y ?? 0).toFixed(2)}px)` : undefined,
        clipPath: page > 0.02 ? `inset(0 0 ${CUT_H - PAGE_H}px 0 round 0 0 var(--mo-r) var(--mo-r))` : undefined}}>{children}</div>
      <Marks cut={cut} t={t} stage={stage}/>
      {over}
      <Cursor cut={cut} t={t} stage={stage} captions={captions}/>
    </div>
    <div className={`rc-mo-layer rc-mo-top is-motion is-on-${tone}`} style={{transform: `scale(${base})`, '--mo-plate': plate.toFixed(3)}}>
      <MotionTitle cut={cut} t={t} hide={hide}/>
      <MotionWords cut={cut} t={t} hide={hide} captions={captions}/>
      {captions ? <CutCaptions cut={cut}/> : null}
    </div>
  </AbsoluteFill>;
}
// (`captions`: the film is asked for its captions, `CutCaptions`; a film passes it on from its props. A cut with `look.keywords` shows key words, not the band: `KeyBands`)
function WideFrame({cut, t, hide, stage, over = null, captions = false, only = null, children}) {
  const {width} = useVideoConfig(), art = cut.artAt(t), shade = cut.shadeAt ? cut.shadeAt(t) : 1;
  return <AbsoluteFill className="rc-root">
    <CutVoice cut={cut} only={only}/>
    <div ref={stage} className={`rc-stage${cut.look?.quiet ? ' is-quiet' : ''}`} style={{transform: `scale(${width / CUT_W})`}}>{/* (`is-quiet`: Increased Efficiency's Variation 8, small words with no solid band under them) */}
      <div className="rc-bg" data-cut-part="Background" data-cut-fixed=""/>{/* (on All storyboards it is fixed in place: its color changes, not its place or size) */}
      <Title cut={cut} t={t} hide={hide}/>
      {/* the art: at a new scene it goes as one, then comes in as one, pulled down with the words (`artAt`) */}
      <div className="rc-art" style={{opacity: art.op, transform: art.x || art.y ? `translate(${(art.x ?? 0).toFixed(2)}px, ${(art.y ?? 0).toFixed(2)}px)` : undefined}}>{children}</div>
      <Marks cut={cut} t={t} stage={stage}/>
      {over}
      <Cursor cut={cut} t={t} stage={stage}/>
      <div className="rc-band-shade" data-cut-part="Band shade" style={shade < 1 ? {opacity: shade} : undefined}/>
      {cut.look?.quiet ? <div className="rc-scrim" aria-hidden="true"/> : null}
      {cut.look?.keywords ? <KeyBands cut={cut} t={t} hide={hide} captions={captions}/> : <Band cut={cut} t={t} hide={hide}/>}
      {captions ? <CutCaptions cut={cut}/> : null}
    </div>
  </AbsoluteFill>;
}

// ---- THE MOBILE FILM: A VERTICAL PICTURE (the user, 2026-11-23: "make a mobile variation (vertical videos instead of horizontal) for all the videos ... make sure it looks good, keep same
// style as horizontal video"; lib/remotion/mobileCore.mjs says the way; written, NOT run, looked at or played). The film is drawn as always, 1600 x 900: its art, its outlines, what the cut
// adds over them and its cursor are in `.rc-stage` as in the horizontal frame, and that layer is SEEN THROUGH A WINDOW (`.rc-m-view`), moved and scaled by a camera. Every film measures
// itself against `.rc-stage` (its box and its width), so nothing in a film knows about it. Under the window, the words: the blue label over a short line over the white words, centered
// (`MobileBand`: every sentence is there, also the ones the horizontal film has beside its art); the opening and closing titles in the middle of the picture, on shorter lines.
// What is under the band's edge on the horizontal picture is not seen here either (the layer is cut there, as far as the band is seen: `shadeAt`). ----
const NOT_ART = new Set(['Background', 'Band shade', 'Yellow outline', 'Yellow underline', 'Cursor', 'Click ring', 'Title', 'Label', 'Line', 'Sentence']);
// What is on the film's layer `el` at `t`: all that is seen (its named pieces, `data-cut-part`, each as much as it is seen and as far as what it is in lets it be seen) and what the film
// is about (what is outlined, what the cursor goes to) -> {content: {box, seen} | null, focus, zoomed}. In the film's own px: the layer's own box is the measure, so the camera's move does not count
function measureArt(el, cut, t, limit) {
  const S = el.getBoundingClientRect(), k = S.width / CUT_W || 1, known = new Map();
  // an element's opacity and the window it is seen through (client px), with all it is in up to the film's layer
  const within = n => {
    if (!n || n === el) return {op: 1, clip: null};
    let v = known.get(n);
    if (v) return v;
    const up = within(n.parentElement), cs = getComputedStyle(n);
    let clip = up.clip;
    if (cs.overflowX !== 'visible' || cs.overflowY !== 'visible') {
      const r = n.getBoundingClientRect();
      clip = clip ? {left: Math.max(clip.left, r.left), top: Math.max(clip.top, r.top), right: Math.min(clip.right, r.right), bottom: Math.min(clip.bottom, r.bottom)} : {left: r.left, top: r.top, right: r.right, bottom: r.bottom};
    }
    v = {op: (Number(cs.opacity) || 0) * up.op, clip};
    known.set(n, v);
    return v;
  };
  const boxOf = (n, win = null) => {
    const r = n.getBoundingClientRect();
    let left = r.left, top = r.top, right = r.right, bottom = r.bottom;
    if (win) { left = Math.max(left, win.left); top = Math.max(top, win.top); right = Math.min(right, win.right); bottom = Math.min(bottom, win.bottom); }
    return right - left < 2 || bottom - top < 2 ? null : {x0: (left - S.left) / k, y0: (top - S.top) / k, x1: (right - S.left) / k, y1: (bottom - S.top) / k};
  };
  const pieces = [];
  let zoomed = false;
  // A FILM LAID OUT FOR THE MOBILE PICTURE says what the camera looks at (`data-cut-frame`: the mobile stage, `MobileBox`): that box alone is framed, so the camera stays where it
  // is whatever comes and goes inside it (lib/remotion/mobileCore.mjs `MOBILE.frame`). Several of them (two layouts crossing): each as much as it is seen
  const boxes = [];
  for (const n of el.querySelectorAll('[data-cut-frame]')) {
    const raw = boxOf(n), b = raw && inPicture(raw, limit), w = clamp(((Number(getComputedStyle(n).opacity) || 0) * within(n.parentElement).op - 0.04) / 0.6);
    if (b && w > 0) boxes.push({...b, w});
  }
  if (boxes.length) return {content: contentOf(boxes), focus: null, zoomed: false};
  for (const n of el.querySelectorAll('[data-cut-part]')) {
    if (NOT_ART.has(n.dataset.cutPart) || n.querySelector('[data-cut-compact]')) continue; // (a window that holds the mobile film's smaller board: the board is the piece, not its window)
    const sel = n.dataset.cutBox || n.dataset.cutSeen, target = (sel && n.querySelector(sel)) || n, raw = boxOf(target);
    if (!raw) continue;
    if (Math.abs(raw.x0) < 3 && Math.abs(raw.y0) < 3 && Math.abs(raw.x1 - CUT_W) < 3 && Math.abs(raw.y1 - CUT_H) < 3) continue; // (a layer as big as the picture: it only holds pieces)
    const info = within(target.parentElement), cs = getComputedStyle(target);
    if (cs.visibility === 'hidden') continue;
    const w = clamp(((Number(cs.opacity) || 0) * info.op - 0.04) / 0.6), seen = boxOf(target, info.clip), b = seen && inPicture(seen, limit);
    if (!b || !(w > 0)) continue;
    if (raw.x0 < -4 && raw.x1 > CUT_W + 4) zoomed = true; // (bigger than the picture on both sides: the film itself has zoomed in on it)
    pieces.push({...b, w});
  }
  const about = [];
  for (const m of cut.marksAt ? cut.marksAt(t) : []) if (m.op > 0.05) about.push(...(m.targets ?? []));
  for (const m of cut.boardMarksAt ? cut.boardMarksAt(t) : []) if (m.op > 0.05) { if (m.targets) about.push(...m.targets); if (m.col != null) about.push(`th[data-iq-col="${m.col}"]`); }
  const hand = cut.cursorAt ? cut.cursorAt(t) : null;
  if (hand && hand.op > 0.05 && hand.to?.target) about.push(hand.to.target);
  let focus = null;
  for (const sel of about) {
    let n = null;
    try { n = el.querySelector(sel); } catch {} // (a selector the picture cannot read: not followed)
    const raw = n && boxOf(n), b = raw && inPicture(raw, limit);
    if (b) focus = union(focus, b);
  }
  return {content: contentOf(pieces), focus, zoomed};
}
// The mobile stage of a film that lays its scenes out for the vertical picture: put it in the film's art while the film is the mobile one (`isMobile(useVideoConfig())`). Nothing is
// drawn: it only says where the camera looks (`MOBILE.frame`), so the camera never moves
export const MobileBox = () => <i aria-hidden="true" data-cut-frame="" style={{position: 'absolute', left: MOBILE.frame.x, top: MOBILE.frame.y, width: MOBILE.frame.w, height: MOBILE.frame.h, pointerEvents: 'none'}}/>;
// The camera: placed each picture on the film's layer, after everything in it has been drawn and placed (it is the last thing in the picture). It keeps where it was the picture before
// (`mem`), so it follows softly while the film plays on; a picture that does not follow the last one (a seek, the first one, a new scene coming out of the dark) is framed at once
function MobileCamera({cut, t, T, stage, limit}) {
  const mem = useRef(null);
  useLayoutEffect(() => {
    const el = stage.current;
    if (!el) return;
    // (a board made for the mobile picture is taller than the film's own picture: while one is there the film's layer is not cut at its bottom edge but `MOBILE.tall` px down)
    const lim = el.querySelector('[data-cut-compact], [data-cut-frame]') ? MOBILE.tall : limit; // (and so is a film's mobile stage)
    el.style.clipPath = `inset(0 0 ${(CUT_H - lim).toFixed(2)}px 0)`;
    const m = measureArt(el, cut, t, lim), was = mem.current, dt = was ? T - was.T : null;
    const on = !!was && dt >= 0 && dt < MOBILE.seek && !was.blank; // (the picture before is this move's start)
    const dark = !m.content || m.content.seen < 0.2;              // (nothing to look at yet: the camera is put where the next thing will be, unseen)
    let cam;
    if (!m.content) cam = was ? {c: was.c, x: was.x, y: was.y, vx: 0, vy: 0, vc: 0} : {...REST, vx: 0, vy: 0, vc: 0};
    else {
      const to = viewOf({content: m.content.box, focus: m.focus, stay: on ? was : null, zoomed: m.zoomed, limit: lim});
      cam = on && !dark ? follow(was, to, dt) : {...to, vx: 0, vy: 0, vc: 0};
    }
    mem.current = {...cam, T, blank: dark};
    const p = placeOf(cam);
    el.style.transform = `translate(${p.x.toFixed(2)}px, ${p.y.toFixed(2)}px) scale(${p.k.toFixed(5)})`;
  });
  return null;
}
// The columns a film's dashboard is about: the ones it outlines or presses, over the whole film (its outlines asked for every fifth of a second, once): what the mobile film's smaller
// board keeps beside the names (components/remotion/CompactBoard.jsx). null: the film has no such board, or keeps the desktop's (`mobileBoard: false`)
const boardBy = new WeakMap();
function boardOf(cut) {
  if (!cut.boardMarksAt || cut.mobileBoard === false) return null;
  let v = boardBy.get(cut);
  if (!v) {
    // (`events`: when the film starts to outline each column, in order: the card shows three columns at a time and changes them just before, components/remotion/CompactBoard.jsx)
    // (a column is named by its title, `data-iq-col`; a timer the film outlines by itself is in a column too: `aged-timer` is a row's Open timer, MonitoringStage.jsx `openTarget`)
    const cols = new Set(), events = [], names = sel => [...[...String(sel ?? '').matchAll(/data-iq-col="([^"]+)"/g)].map(m => m[1]), ...(/aged-timer/.test(String(sel ?? '')) ? ['open'] : [])];
    const end = (cut.planAt ? cut.planAt(cut.seconds ?? 120) : cut.seconds ?? 120) + 1;
    let before = new Set(), first = null; // (`first`: the second the film first outlines something on its board)
    for (let s = 0; s <= end; s += 0.1) {
      const on = new Set();
      if (first == null && cut.boardMarksAt(s).length) first = s;
      for (const m of cut.boardMarksAt(s)) { if (m.col != null) on.add(String(m.col)); for (const sel of m.targets ?? []) names(sel).forEach(c => on.add(c)); }
      for (const m of cut.marksAt ? cut.marksAt(s) : []) for (const sel of m.targets ?? []) names(sel).forEach(c => on.add(c));
      for (const c of on) { cols.add(c); if (!before.has(c)) events.push({at: Math.round(s * 10) / 10, col: c}); }
      before = on;
    }
    for (const s of cut.cursorAt?.stops ?? []) names(s.target).forEach(c => cols.add(c));
    // WHEN THE BOARD IS INTRODUCED: the start of the sentence in which the film first outlines something on it. The mobile board is the desktop for a moment from there, then the
    // card for good (components/remotion/CompactBoard.jsx `age`): by the film's second, so a picture is the same however it is reached
    let intro = first ?? 0;
    for (const c of cut.captions ?? []) if (first != null && c.at <= first && (intro === first || c.at > intro)) intro = c.at;
    v = {keep: [...cols], events, intro};
    boardBy.set(cut, v);
  }
  return v;
}
// A title's or a sentence's words on the mobile film's shorter lines (kept by what they were made from)
const shortBy = new WeakMap();
const shortLines = (key, lines, max) => { let v = shortBy.get(key); if (!v || v.from !== lines || v.max !== max) { v = {from: lines, max, lines: wrapEven(lines.join(' '), max)}; shortBy.set(key, v); } return v.lines; };
// The words under the window: the label over a short line over the white words, centered; they come and go as the film's words do (sliding a shorter way)
function MobileBand({cut, c, t, hide}) {
  const g = cut.slide ? cut.slideOf(c, t) : {x: 0, op: prog(t, c.at, 0.4, OUT) * (1 - prog(t, c.until, WORDS.out, OUT))}, kKey = `${c.id}:kicker`;
  const label = c.kickerLines ?? ((c.kicker ?? '').length > MOBILE.label.max ? labelLines(c.kicker) : [c.kicker]);
  return <div className="rc-m-band" style={{top: MOBILE.band_y, opacity: g.op, transform: `translateX(${(g.x * MOBILE.slide).toFixed(2)}px)`}}>
    {c.kicker ? <>
      <span className="rc-kicker" data-rc-text={kKey} data-cut-part="Label" data-cut-pin="" style={{visibility: hide === kKey ? 'hidden' : undefined}}>{label.map((l, i) => <span key={i} className="rc-kicker-line">{l}</span>)}</span>
      <i className="rc-rule" aria-hidden="true" data-cut-part="Line" data-cut-pin=""/>
    </> : null}
    <Lines cut={cut} c={c} t={t} hide={hide} lines={shortLines(c, c.lines, MOBILE.words.max)} lineH={MOBILE.words.line}/>
  </div>;
}
// The key words under the window (a cut with `look.keywords`: `KeyWords` above), centered, on lines of at most `MOBILE_KEY.max` letters
function MobileKey({cut, c, t, hide}) {
  const lines = c.key ?? [], key = `${c.id}:key`;
  if (!lines.length) return null;
  const op = cut.slide ? cut.slideOf(c, t).op : prog(t, c.at, 0.4, OUT) * (1 - prog(t, c.until, WORDS.out, OUT));
  let n = 0;
  return <div className="rc-key is-mobile" data-rc-text={key} data-cut-part="Key words" data-cut-pin="" style={{top: MOBILE.band_y, opacity: op, visibility: hide === key ? 'hidden' : undefined}}>
    {shortLines(lines, lines, MOBILE_KEY.max).map((line, i) => <span key={i} className="rc-key-line">{line.split(' ').filter(Boolean).map((w, j) => <Fragment key={j}>{j ? ' ' : ''}{word('w', w, prog(t, c.at + KEYWORDS.lead + n++ * KEYWORDS.each, KEYWORDS.fade, GENTLE), KEYWORDS.rise)}</Fragment>)}</span>)}
  </div>;
}
const MOBILE_KEY = {max: 18}; // (a line of the mobile film's key words: its letters)
function MobileFrame({cut, t, hide, stage, over = null, captions = false, children}) {
  const {width, fps} = useVideoConfig(), frame = useCurrentFrame(), art = cut.artAt(t), shade = cut.shadeAt ? cut.shadeAt(t) : 1;
  const limit = CUT_H - (CUT_H - MOBILE.band) * clamp(shade), V = MOBILE.view; // (the film's picture ends at the band's edge while the band is there)
  const said = cut.captionsAt ? cut.captionsAt(t) : [cut.captionAt(t)].filter(Boolean);
  const kept = boardOf(cut), board = useMemo(() => (kept ? {...kept, t, age: cut.since ? cut.since(t, kept.intro) : t - kept.intro} : null), [kept, t, cut]); // (the film's dashboard in its smaller self, and the film's second: its columns change with the story)
  return <AbsoluteFill className="rc-root is-mobile">
    <CutVoice cut={cut}/>
    <div className="rc-m" style={{width: MOBILE.w, height: MOBILE.h, transform: `scale(${width / MOBILE.w})`}}>
      <div className="rc-m-bg"/>
      <div className="rc-m-view" style={{left: V.x, top: V.y, width: V.w, height: V.h}}>
        <div ref={stage} className="rc-stage">{/* (cut at its bottom edge by the camera, each picture: MobileCamera) */}
          <CompactBoardContext.Provider value={board}>
          <div className="rc-art" style={{opacity: art.op, transform: art.x || art.y ? `translate(${(art.x ?? 0).toFixed(2)}px, ${(art.y ?? 0).toFixed(2)}px)` : undefined}}>{children}</div>
          <Marks cut={cut} t={t} stage={stage} all/>
          {over}
          <Cursor cut={cut} t={t} stage={stage}/>
          </CompactBoardContext.Provider>
        </div>
      </div>
      <div className="rc-m-title" style={{top: MOBILE.title.y}}><Title cut={cut} t={t} hide={hide} lines={shortLines(cut.title, cut.title.lines, MOBILE.title.max)} run={MOBILE.title.run}/></div>
      {said.map(c => (c.closing
        ? <div key={c.id} className="rc-m-title" style={{top: MOBILE.title.y}}><ClosingTitle cut={cut} c={c} t={t} hide={hide} lines={shortLines(c, c.lines, MOBILE.title.max)} run={MOBILE.title.run}/></div>
        : cut.look?.keywords ? <MobileKey key={c.id} cut={cut} c={c} t={t} hide={hide}/> : <MobileBand key={c.id} cut={cut} c={c} t={t} hide={hide}/>))}
      {captions ? <CutCaptions cut={cut} mobile/> : null}
      <MobileCamera cut={cut} t={t} T={frame / fps} stage={stage} limit={limit}/>
    </div>
  </AbsoluteFill>;
}
