// EVERY TEXT AND PICTURE OF A FILM CAN BE REPLACED (the user, 2026-12-07, on Website videos: "when I double click the video it opens up an editable version of the video
// above, where it doesn't have the motion but every assets used in video", "I should be able to edit everything, replace images, and change text", "do it just for
// training innovation"; written, NOT tested).
//
// What is replaced is kept WITH THE FILM'S RETYPED WORDS (lib/remotion/cutWords.mjs: `edits.cuts[<cut id>].words`), so it goes wherever those words go with nothing
// more to carry: the Website videos and All videos pages, the landing page, the renders (D:\Documents\Saas\videos reads the same file). Two kinds of keys there:
//   'text:<hash>'   a text of the film's art (a mission's name, a person's, a button, a line of a lesson: any text node)
//   'image:<hash>'  a picture (an <img>, or a picture drawn as an inline background-image)
// and the value is TWO LINES: what the film says / shows (the text itself; the picture's path in public/), then what takes its place. The key is a hash of the first
// line, only so that it is a legal key (`KEY`, cutWords.mjs): the first line is what is matched.
//
// A replaced text is replaced EVERYWHERE the film writes exactly that text (a mission renamed is renamed on its card and in its opened header, in every scene), and a
// replaced picture everywhere the film shows that file. A text that is part of a longer one (a name inside the narrator's line) is not touched. The film's own words
// (title, key words, labels, sentences, the narrator's lines) are NOT here: they keep their own keys, which also retime the film.
//
// A VIDEO of the film is replaced as a picture is (the user, 2026-12-08, of the lesson's video: "some things can't be edited, like this picture here"): its key is
// 'image:<hash of the video's path>', and what takes its place is a picture (shown where the video played) or another video. The picture a video shows before it plays
// (its poster: <name>.jpg or <name>-poster.jpg beside <name>.mp4) follows a video replaced by a PICTURE, unless it was replaced itself.
//
// A TIMER AND A NUMBER ARE CHANGED WHERE THEY ARE ('place:<hash>'; the same message: "the timers, the date in dashboard"). A text that is only digits ("2", "85%",
// "00:00:39") is written in many places of a film and a timer never says the same thing twice, so neither can be matched by what it says. They are matched by WHERE
// they are: `placeOf` (below), the name of what they belong to (a mission's title, a row's name) and their place under it. The value is THREE LINES: the place, what
// the film says there, what is typed.
//   - a NUMBER (a count, a day, a percentage): shown instead of the film's number at that place, while the film says exactly that number there;
//   - a TIMER (mm:ss, hh:mm:ss): it is SHIFTED by the difference, so it goes on counting from what was typed (and a timer that counts down, down from it). When
//     several timers share a place (the same lesson listed four times in a report), only the ones that say exactly the film's value are changed.
// A date (09/01/2026, 09/01/2026 – 09/30/2026) is a text like any other: replaced everywhere the film writes exactly that date.
//
// The film draws them in components/remotion/CutParts.jsx (`useReplaced`, called by `CutFrame` for a film that passes its `words`); they are edited in the editable
// still of components/StoryboardCutStill.jsx. Pure data.

// the films that have the editable still (the user: "do it just for training innovation"). A film listed here must pass `words` to its `CutFrame`.
export const EDITABLE_FILMS = ['website-micro-training'];

const norm = s => String(s ?? '').replace(/\s+/g, ' ').trim();
const hash = s => { let h = 5381; for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) >>> 0; return h.toString(36); };
export const textKey = original => `text:${hash(norm(original))}`;
export const imageKey = path => `image:${hash(norm(path))}`;
export const placeKey = (place, original) => `place:${hash(`${norm(place)}\n${norm(original)}`)}`;
export const replacedValue = (original, to) => `${norm(original)}\n${norm(to)}`;
export const placeValue = (place, original, to) => `${norm(place)}\n${norm(original)}\n${norm(to)}`;
export const isReplacedKey = key => /^(text|image|place):/.test(String(key));

// ---- what a text is: 'time' (a timer), 'number' (digits only: a count, a day, a percentage), 'text' (anything with letters, and a date) ----
const TIME = /^\d{1,3}:\d{2}(:\d{2})?$/, DATE = /\d{1,4}[/.\-]\d{1,2}[/.\-]\d{1,4}/, DIGITS = /^[\d\s:.,%+\-–/×()#]*$/;
export const kindOfText = text => { const s = norm(text); return !s ? null : TIME.test(s) ? 'time' : !DIGITS.test(s) || DATE.test(s) ? 'text' : 'number'; };
export const secondsOf = text => { const s = norm(text); if (!TIME.test(s)) return null; const p = s.split(':').map(Number); return p.length === 3 ? p[0] * 3600 + p[1] * 60 + p[2] : p[0] * 60 + p[1]; };
// seconds written as `like` is (00:39 -> mm:ss, 00:00:39 -> hh:mm:ss, its first part as wide)
export const timeLike = (seconds, like) => {
  const s = Math.max(0, Math.round(seconds)), parts = norm(like).split(':'), pad = (n, w) => String(n).padStart(w, '0');
  return parts.length === 3 ? `${pad(Math.floor(s / 3600), parts[0].length)}:${pad(Math.floor(s / 60) % 60, 2)}:${pad(s % 60, 2)}` : `${pad(Math.floor(s / 60), parts[0].length)}:${pad(s % 60, 2)}`;
};
export const isVideoPath = path => /\.(mp4|webm|mov|m4v)$/i.test(String(path ?? ''));
export const isPicturePath = path => /\.(png|jpe?g|webp|gif|avif)$/i.test(String(path ?? ''));

// ---- WHERE a text is in the film's picture (a DOM text node under `root`, the film's .rc-root): "<its parent>:<n> < <that one's parent>:<n> < ... @<anchor>=<name>".
// Going up from the text, the first element that holds a NAME beside it (a title, a name: a mission's card, a row, a lesson's screen) is the ANCHOR, and the place is
// the way down from it: each element by its first class (its other classes are states and colors, which change) and its rank among its sisters of that class. So a
// card that moves to another column, or a row that scrolls, keeps its place; two things of the same name share one (the film's value tells them apart). With no
// name within 14 elements the way is from there. What a name says is read as the FILM wrote it (`__rc`: a replaced text keeps the film's own). ----
const NAMED = '[class*="title"],[class*="Title"],[class*="name"],[class*="Name"],h1,h2,h3,h4';
export const baseOf = el => (el ? ((el.getAttribute?.('class') ?? '').trim().split(/\s+/)[0] || String(el.tagName ?? '').toLowerCase()) : '');
export const filmTextOf = node => (node.nodeType === 3 ? node.__rc?.orig ?? node.data : [...node.childNodes].map(filmTextOf).join(' '));
const rankOf = el => { const b = baseOf(el); let n = 0; for (let e = el.previousElementSibling; e; e = e.previousElementSibling) if (baseOf(e) === b) n++; return `${b}:${n}`; };
const nameIn = (el, node) => { for (const c of el.querySelectorAll(NAMED)) { if (c.contains(node)) continue; const t = norm(filmTextOf(c)); if (t.length >= 2 && /\p{L}/u.test(t)) return t.slice(0, 60); } return ''; };
export function placeOf(node, root) {
  const way = [];
  for (let el = node.parentElement, n = 0; el && el !== root && n < 14; el = el.parentElement, n++) {
    const name = nameIn(el, node);
    if (name) return norm(`${way.join('<')}@${baseOf(el)}=${name}`);
    way.push(rankOf(el));
  }
  return norm(`${way.join('<')}@`);
}

// {texts: Map(what the film says -> what is shown), images: Map(the film's path -> the new one), places: Map(a place -> [{key, from, to, delta}], `delta`: the
// seconds a timer is shifted by, null for a number), leafs: the first class of the parents of the placed texts (the film looks at no other), keys, n}
export function replacedOf(words) {
  const texts = new Map(), images = new Map(), places = new Map(), leafs = new Set(), keys = [];
  for (const [key, value] of Object.entries(words ?? {})) {
    if (!isReplacedKey(key) || typeof value !== 'string') continue;
    const lines = value.split('\n').map(norm);
    if (key.startsWith('place:')) {
      const [place, from, to] = lines;
      if (lines.length !== 3 || !place || !from || !to) continue;
      const a = secondsOf(from), b = secondsOf(to), at = place.indexOf('@'), way = at > 0 ? place.slice(0, at) : '', rest = place.slice(at + 1);
      (places.get(place) ?? places.set(place, []).get(place)).push({key, from, to, delta: a != null && b != null ? b - a : null});
      leafs.add(way ? way.split('<')[0].replace(/:\d+$/, '') : rest.slice(0, Math.max(0, rest.indexOf('='))));
    } else {
      const [from, to] = lines;
      if (lines.length !== 2 || !from || !to) continue;
      (key.startsWith('text:') ? texts : images).set(from, to);
    }
    keys.push(key);
  }
  return {texts, images, places, leafs, keys, n: keys.length};
}

// a picture's path in public/ from its src ('' for a data: or blob: picture, which is nobody's file)
export const pathOfSrc = (src, base) => {
  const s = String(src ?? '');
  if (!s || /^(data|blob):/i.test(s)) return '';
  try { return decodeURIComponent(new URL(s, base ?? 'http://film.local/').pathname); } catch { return ''; }
};
// the path a replaced picture is shown from: a render serves public/ under a prefix, which is kept
// (a picture that is the POSTER of a video, <name>.jpg or <name>-poster.jpg beside <name>.mp4, shows the picture its video was replaced by)
export const swapPath = (path, images) => {
  if (!path) return null;
  for (const [from, to] of images) if (path === from || path.endsWith(from)) return path.slice(0, path.length - from.length) + to;
  if (isPicturePath(path)) {
    const stem = path.replace(/(-poster)?\.[a-z0-9]+$/i, '');
    for (const [from, to] of images) if (isVideoPath(from) && isPicturePath(to) && stem.endsWith(from.replace(/\.[a-z0-9]+$/i, ''))) return stem.slice(0, stem.length - from.replace(/\.[a-z0-9]+$/i, '').length) + to;
  }
  return null;
};
// the film's own path of what is shown from `path` now (a replaced picture or video: the one it took the place of), or null
export const pathBefore = (path, images) => {
  if (!path) return null;
  for (const [from, to] of images) if (path === to || path.endsWith(to)) return path.slice(0, path.length - to.length) + from;
  return null;
};
// the url inside a CSS background-image
export const urlIn = css => { const m = /url\((["']?)(.*?)\1\)/.exec(String(css ?? '')); return m ? m[2] : null; };
