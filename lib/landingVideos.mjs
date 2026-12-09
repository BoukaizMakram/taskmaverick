// THE LANDING FILMS AS PLAIN VIDEO FILES (the user, 2026-12-08: "is there a way to hide remotion since we work with consultant that doesn't really trust AI", then "Yes, set
// it up"; written, NOT run or played). Each section's film is rendered ONCE into an MP4 (scripts/landing-videos.mjs, `npm run gen:landing-videos`) with its captions as a
// WebVTT file beside it, both in public/videos/landing/, listed in public/videos/landing/index.json. The landing page then plays that file in a plain <video>
// (components/LandingVideo.jsx): no Remotion code reaches the browser for it. A section with no video file still plays its Remotion film (components/LandingFilm.jsx).
// The index, keyed by the film's board (lib/chapters.js `film`):
//   {"website-auditing": {"section": "auditing", "file": "auditing.mp4", "captions": "auditing.vtt", "seconds": 145.3, "v": "<stamp of the file>", "words": "<stamp of the
//    words it was made from>", "made": "<ISO date>"}}
// `words` lets the server say when a video is older than its film's words (lib/landingFilmData.mjs warns: render it again). Pure: no files, no Node.
export const LANDING_VIDEO_DIR = 'videos/landing'; // (under public/: served as /videos/landing/...; proxy.js lets /videos/ through, .vercelignore keeps it)
export const LANDING_VIDEO_INDEX = 'index.json';

// a short stamp of a text (FNV-1a, 32 bits, in hex)
export function stampOf(text) {
  let h = 0x811c9dc5;
  for (const ch of String(text)) {
    h ^= ch.codePointAt(0);
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return h.toString(16).padStart(8, '0');
}
// what a film's video is made from: its telling, its words as saved and its length (a new narrator's line or voice changes the length): a video made from others is out of date
export const wordsStampOf = (layout, words, seconds) => stampOf(JSON.stringify({ layout: layout ?? null, words: words ?? null, seconds: Math.round((seconds ?? 0) * 10) / 10 }));

// The film's captions (lib/remotion/cutCaptions.mjs `captionCuesOf`: [{from, to, text}] in the film's real seconds) as a WebVTT file. A cue ends at the latest when the next
// one starts, so two captions are never on the picture at once.
const two = (n) => String(n).padStart(2, '0');
function timeOf(seconds) {
  const ms = Math.max(0, Math.round(seconds * 1000));
  return `${two(Math.floor(ms / 3600000))}:${two(Math.floor(ms / 60000) % 60)}:${two(Math.floor(ms / 1000) % 60)}.${String(ms % 1000).padStart(3, '0')}`;
}
export function vttOf(cues) {
  const list = [...(cues ?? [])].filter((c) => c && String(c.text ?? '').trim()).sort((a, b) => a.from - b.from);
  const out = ['WEBVTT', ''];
  list.forEach((c, i) => {
    const next = list[i + 1];
    const to = Math.max(c.from + 0.2, next ? Math.min(c.to, next.from) : c.to);
    out.push(String(i + 1), `${timeOf(c.from)} --> ${timeOf(to)}`, String(c.text).replace(/\s+/g, ' ').trim(), '');
  });
  return out.join('\n');
}

// The address of a section's video and captions, with the file's stamp so a browser never keeps an old one
export function landingVideoOf(entry) {
  if (!entry?.file) return null;
  const at = (name) => `/${LANDING_VIDEO_DIR}/${name}?v=${entry.v || '0'}`;
  return { src: at(entry.file), captions: entry.captions ? at(entry.captions) : null };
}
