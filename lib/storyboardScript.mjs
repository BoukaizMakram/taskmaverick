// The narrator's SCRIPT under a slide of the board All storyboards, and the slide's own white words (the user, 2026-11-19: "the titles in storyboard slides should have exactly the same narator
// script just with lines shown in that scene in video", "exactly what's on narator block if I edit it it should edit the slide, (if I click ctrl+enter save the narator block for that slide
// only, so other slides doesn't get affected even if they are the same)"). Shared by the board (components/Storyboard.jsx) and the command line (scripts/storyboard.mjs `script`). Pure.
//   - a frame's script is its `said` (lib/storyboardEdits.mjs), else the line the capture gave it (`frame.narration`: what the narrator says during its scene);
//   - a slide shows the lines of its script the film shows at that moment: its Sentence text box holds some of the script's lines of at most 26 letters (lib/remotion/cutCore.mjs
//     `linesOfWords`, as the film cuts them). When the script changes, the slide shows the SAME lines of the new script (the last ones when it is shorter); a slide whose words are not lines
//     of its script (retyped by hand) keeps them;
//   - a script kept goes to every slide of the row that had the same script, to every slide of the scene (`scope: 'scene'`), or to that slide alone (`scope: 'alone'`).
// SINCE 2026-11-18 (the user: "make each slide it's own thing without connection, each slide should speak for itself"): a slide shows its WHOLE script (not some of its lines), and a
// script kept on the board is that slide's alone, always (components/Storyboard.jsx `onSaid`; the command line: `script`, alone unless --same or --scene).
import {linesOfWords} from './remotion/cutCore.mjs';
import {saidOf, setSaid, setText} from './storyboardEdits.mjs';
import {textsOf} from './storyboardHtml.mjs';

export const flat = s => String(s ?? '').replace(/\s+/g, ' ').trim();
export const sameWords = (a, b) => !!flat(a) && flat(a) === flat(b);
export const scriptOf = (edits, frame) => saidOf(edits, frame.id) ?? frame.narration ?? '';

// A text of a frame as the board shows it: retyped (`texts`), else as it was captured (textsOf of the piece's asset, kept by asset)
const CAPTURED = new Map();
export function wordsIn(video, edits, frame, key) {
  const own = edits.frames[frame.id]?.texts?.[key];
  if (own != null) return own;
  const layerKey = key.split(/[/#]/)[0], layer = frame.layers?.find(l => l.key === layerKey), html = layer && video?.assets?.[layer.asset];
  if (!html) return null;
  const id = `${layer.asset}|${layerKey}`;
  if (!CAPTURED.has(id)) CAPTURED.set(id, textsOf(html, layerKey));
  return CAPTURED.get(id).find(t => t.key === key)?.text ?? null;
}

// The script of the frame `f` becomes `after` (emptied: the film's line again), and its slide's words follow. `e`: the edits before the change, `cur`: the edits being made
export function scriptTo(cur, e, video, f, after) {
  const film = f.narration ?? '', next = flat(after) ? after : film;
  cur = setSaid(cur, f.id, flat(next) === flat(film) ? '' : next);
  const layer = (f.layers ?? []).find(l => l.key === 'sentence'), shown = layer ? wordsIn(video, e, f, layer.key) : null;
  if (shown == null) return cur;
  // EVERY SLIDE SPEAKS FOR ITSELF (the user, 2026-11-18: "make each slide it's own thing without connection, each slide should speak for itself", then "Whole narrator line"): a slide
  // shows its WHOLE script, not the two lines the film shows at that second. A slide that showed its script, whole or some of its lines (as slides captured before did), shows the
  // whole new one; a slide whose words are not its script's (retyped by hand) keeps them.
  const whole = wholeScript(scriptOf(e, f), film, shown);
  return whole && flat(next) !== flat(shown) ? setText(cur, f.id, layer.key, flat(next)) : cur;
}
// Are the words `shown` the script `said` (or the film's line `film`), whole or some lines of it in a row (lines of at most 26 letters, as the film cuts them)?
export function wholeScript(said, film, shown) {
  for (const source of [said, film]) {
    if (!flat(source)) continue;
    if (flat(source) === flat(shown)) return true;
    const old = linesOfWords(source);
    for (let count = 1; count <= old.length; count++) for (let from = 0; from + count <= old.length; from++) if (flat(old.slice(from, from + count).join(' ')) === flat(shown)) return true;
  }
  return false;
}

// The script `text` kept on the frame `from`: `scope` 'same' (every frame of its row that had the same script), 'scene' (every frame of its scene in that row), 'alone' (that frame)
export function scriptAlong(e, video, frames, from, text, scope = 'same') {
  const before = scriptOf(e, from);
  const targets = scope === 'alone' ? [from] : frames.filter(f => f.chapter === from.chapter && (f.id === from.id
    || (scope === 'scene' ? !!from.scene?.id && f.scene?.id === from.scene.id : sameWords(scriptOf(e, f), before))));
  return targets.reduce((cur, f) => scriptTo(cur, e, video, f, text), e);
}
