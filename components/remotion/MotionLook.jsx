'use client';
// THE MOTION LOOK's pieces (lib/remotion/motionCore.mjs says what it is and where it comes from; the user, 2026-12-01: "closely match the motion, the morphing the beauty of
// [a product explainer] while keeping our elements"): the two flat backdrops and the circle one grows out of, the giant outlines drifting behind, the opening title lit word by
// word as the narrator says it, the titles in the middle typed with a spring, a sentence's key words coming one by one with the part that matters bold. Drawn by
// components/remotion/CutParts.jsx `MotionFrame` for a cut that says `look.motion`. Classes: .rc-mo-* (MotionLook.css). Everything is placed by the clock.
// The texts keep the films' own names (`data-rc-text`: 'title', a closing title's id, '<id>:key'), so they are retyped on the page as in every film.
// (it imports nothing from CutParts.jsx, which imports it)
import {Fragment, useMemo} from 'react';
import {Img} from 'remotion';
import {CUT_W, GENTLE, WORDS, clamp, mix, prog, wordsOf} from '@/lib/remotion/cutCore.mjs';
import {DECO, MOTION, emBy, emLines, fitLines, irisOf, octagon, spring} from '@/lib/remotion/motionCore.mjs';
import './MotionLook.css';

// ---- a backdrop: its flat color and its two giant outlines, which drift (a slow sway, the octagon turning a little) ----
function Tone({name, seed, t, clip = null}) {
  const d = DECO[((seed % DECO.length) + DECO.length) % DECO.length], sx = Math.sin(t * 0.13 + seed * 1.7) * 30, sy = Math.cos(t * 0.1 + seed * 2.3) * 22;
  return <div className={`rc-mo-tone is-${name}`} style={clip ? {clipPath: clip} : undefined}>
    <svg className="rc-mo-deco" viewBox="0 0 1600 900" aria-hidden="true">
      <polygon points={octagon(d.o.x + sx, d.o.y + sy, d.o.r, d.o.turn + t * 0.7)}/>
      <rect x={d.b.x - d.b.w / 2 - sx * 0.7} y={d.b.y - d.b.h / 2 - sy * 0.7} width={d.b.w} height={d.b.h} rx={d.b.h / 2} transform={`rotate(${(d.b.turn - t * 0.35).toFixed(3)} ${d.b.x} ${d.b.y})`}/>
    </svg>
  </div>;
}
// ---- the backdrop at `t`: the color the picture is in and, while it flips, the next one growing over it as a circle out of its point ----
export function MotionBackdrop({cut, t, part = true}) {
  const k = irisOf(cut.look.motion.tones, t);
  return <div className="rc-mo-bg" data-cut-part={part ? 'Background' : undefined} data-cut-fixed={part ? '' : undefined}>
    {k.p < 1 ? <Tone name={k.prev.tone} seed={k.i - 1} t={t}/> : null}
    {/* (the circle's middle in the tone's own box, which starts 400 px before the stage: MotionLook.css) */}
    <Tone name={k.cur.tone} seed={k.i} t={t} clip={k.p < 1 ? `circle(${k.r.toFixed(1)}px at ${k.x + 400}px ${k.y + 400}px)` : null}/>
  </div>;
}

// a title's words with the second each is said (a narrator's film: over the whole of his line, each when its share of the letters has been said, `seconds`; else the pen's pace)
function timed(lines, em, from, seconds) {
  const own = wordsOf(lines), marks = emBy(lines, em), total = Math.max(1, lines.join('').replace(/\s+/g, '').length);
  return own.map((line, i) => line.map(({w, s}, j) => ({w, em: marks[i]?.[j]?.em ?? false, s: seconds == null ? from + s : from + ((s * WORDS.lps) / total) * seconds})));
}

// ---- THE OPENING TITLE: typed in the middle of the empty picture as the reference's sentences are, each word rising into its place with a spring as the narrator says it;
// the words that matter bold in the brand's color. It goes as every title goes (`titleAt`), a little smaller ----
export function MotionTitle({cut, t, hide}) {
  const said = cut.titleSaid ?? null, src = cut.title.lines, em = cut.look.motion.em?.title;
  const lines = useMemo(() => timed(src, em, said?.from ?? 0.2, said?.seconds ?? null), [src, em, said?.from, said?.seconds]);
  const a = cut.titleAt(t);
  if (a.op <= 0.001) return null;
  const T = MOTION.typed;
  return <div className="rc-title rc-mo-title" data-rc-text="title" data-cut-part="Title" style={{opacity: a.op, transform: `translateY(calc(-50% + ${(a.y ?? 0).toFixed(2)}px)) scale(${mix(0.96, 1, a.op).toFixed(4)})`, visibility: hide === 'title' ? 'hidden' : undefined}}>
    {lines.map((line, i) => <div key={i} className="rc-title-line">{line.map(({w, em: on, s}, j) => {
      const since = t - s + 0.08, up = spring(since / T.spring);
      return <Fragment key={j}>{j ? ' ' : ''}<span className={`rc-word rc-mo-w${on ? ' is-em' : ''}`} style={{opacity: clamp(since / T.fade), transform: `translateY(${((1 - up) * T.rise).toFixed(4)}em)`}}>{w}</span></Fragment>;
    })}</div>)}
  </div>;
}

// ---- A TITLE IN THE MIDDLE (a sentence marked `closing`: the film's last words, a line that introduces what follows): typed word by word, each rising into its place with
// a spring when the narrator gets to it; its words that matter bold. The film's last one has the logo over it, which pops first (`look.motion.logo`: that sentence's id) ----
export function MotionClosing({cut, c, t, hide}) {
  const said = cut.saidOf ? cut.saidOf(c) : null, seconds = said?.seconds ?? null, at = c.white ?? c.at, em = cut.look.motion.em?.[c.id];
  const lines = useMemo(() => timed(c.lines, em, 0, seconds), [c.lines, em, seconds]);
  const out = c.stays ? 0 : prog(t, c.until, WORDS.out, GENTLE), T = MOTION.typed, logo = cut.look.motion.logo === c.id ? spring((t - at + 0.25) / 0.7) : null;
  return <div className="rc-title rc-mo-title" data-rc-text={c.id} data-cut-part="Title" style={{opacity: 1 - out, transform: `translateY(calc(-50% - ${(16 * out).toFixed(2)}px)) scale(${(1 - 0.04 * out).toFixed(4)})`, visibility: hide === c.id ? 'hidden' : undefined}}>
    {logo != null ? <div className="rc-mo-logo" data-cut-part="Logo" style={{opacity: clamp(logo * 2.5), transform: `scale(${mix(0.7, 1, logo).toFixed(4)})`}}><Img src="/logo.svg" alt=""/></div> : null}
    {lines.map((line, i) => <div key={i} className="rc-title-line">{line.map(({w, em: on, s}, j) => {
      const x = (t - at - s) / T.spring, up = spring(x);
      return <Fragment key={j}>{j ? ' ' : ''}<span className={`rc-word rc-mo-w${on ? ' is-em' : ''}`} style={{opacity: clamp((t - at - s) / T.fade), transform: `translateY(${((1 - up) * T.rise).toFixed(4)}em)`}}>{w}</span></Fragment>;
    })}</div>)}
  </div>;
}

// ---- A SENTENCE'S KEY WORDS (`c.key`, '<id>:key'), where the key-words telling has them (beside the art: their left edge at `c.beside.x`, their middle at its `y`, or their
// bottom where the cut says, `besideAt`; under an edge-to-edge page: one centered line in the band's room). Each word rises into its place with a spring, one after the other;
// what is between two `*` is bold, in the brand's color on the pale backdrop. They go with their sentence (its fade), up a little ----
const KEY = {band: 822, up: 30, clear: 62}; // (components/remotion/CutParts.jsx `KEYWORDS`: their middle in the band's room; how far up they stand with the captions on)
// A sentence's words can CHANGE as it goes (`look.motion.steps[id]`: [{at, key}], the reference's "→ Colors", "→ Fonts", "→ Layout" beside the card that shows each): each
// step's words come in the place of the ones before, bigger, which go up as they fade. Under a page the camera has gone into, the words are on a white plate (`--mo-plate`)
function MotionKey({cut, c, t, hide, captions}) {
  const key = `${c.id}:key`, b = c.beside, steps = cut.look.motion.steps?.[c.id] ?? null;
  const parts = useMemo(() => [{at: null, lines: fitLines(emLines(c.key), b ? MOTION.beside : MOTION.wide), callout: false}, ...(steps ?? []).map(s => ({at: s.at, lines: emLines(s.key), callout: true}))], [c.key, b, steps]);
  if (!parts[0].lines.length) return null;
  const g = b ? cut.besideOf(c, t) : cut.slideOf(c, t), at = b && cut.besideAt ? cut.besideAt(c, t) : null, W = MOTION.word, gone = t > c.at + 1 ? 1 - g.op : 0;
  const place = !b ? {left: 0, width: CUT_W, top: KEY.band - (captions ? KEY.up : 0), transform: `translateY(calc(-50% - ${(14 * gone).toFixed(2)}px))`}
    : at?.bottom != null ? {left: b.x, top: at.bottom - (captions ? KEY.clear : 0), transform: `translateY(calc(-100% - ${(14 * gone).toFixed(2)}px))`}
      : {left: b.x, top: at?.y ?? b.y, transform: `translateY(calc(-50% - ${(14 * gone).toFixed(2)}px))`};
  return <div className={`rc-key rc-mo-key ${b ? 'is-beside' : 'is-band'}`} data-rc-text={key} data-cut-part="Key words" data-cut-pin="" style={{...place, display: 'grid', opacity: t > c.at + 1 ? g.op : 1, visibility: hide === key ? 'hidden' : undefined}}>
    {parts.map((p, i) => {
      const from = p.at ?? c.at + W.lead, next = parts[i + 1]?.at ?? Infinity;
      if (t < from - 0.05 || t > next + 0.3) return null;
      const out = clamp((t - next) / 0.22);
      let n = 0;
      return <div key={i} className={`rc-mo-part${p.callout ? ' is-callout' : ''}`} style={{gridArea: '1 / 1', alignSelf: 'center', justifySelf: b ? 'start' : 'center', opacity: 1 - out, transform: out ? `translateY(${(-22 * out).toFixed(2)}px)` : undefined}}>
        <span className={b ? undefined : 'rc-mo-plate'}>{p.lines.map((line, k) => <span key={k} className="rc-key-line">{line.map(({w, em}, j) => {
          const since = t - (from + n++ * W.each), up = spring(since / W.spring);
          return <Fragment key={j}>{j ? ' ' : ''}<span className={`rc-word rc-mo-w${em ? ' is-em' : ''}`} style={{opacity: clamp(since / W.fade), transform: `translateY(${((1 - up) * W.rise).toFixed(4)}em)`}}>{w}</span></Fragment>;
        })}</span>)}</span>
      </div>;
    })}
  </div>;
}
export function MotionWords({cut, t, hide, captions}) {
  return cut.captionsAt(t).map(c => (c.closing ? <MotionClosing key={c.id} cut={cut} c={c} t={t} hide={hide}/> : <MotionKey key={c.id} cut={cut} c={c} t={t} hide={hide} captions={captions}/>));
}
