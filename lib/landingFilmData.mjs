// The films of the landing page as the storyboard has them, read ON THE SERVER (app/page.jsx; it reads files: never import it in a client component). For each film
// (lib/chapters.js `LANDING_FILM_IDS`: a storyboard board that has a Remotion cut, lib/remotion/cuts.mjs, or the introduction):
//   layout   how the film is laid out: THE NARRATOR'S, horizontal. A board's own narrator variation when that is the one it plays on the All videos page (Automated Coaching's
//            'narrator-zoom'), else 'narrator': whatever is being tried there (the vertical film, an older telling) does not change the landing page
//   words    its words as retyped on the All videos page (content/storyboard/<board>.json, `cuts[<cut id>].words`: titles, labels, the narrator's lines)
//   title    its opening title's lines, made from those words: what the page's poster shows before the film itself is loaded
//   seconds  how long it is
//   video    when the film has been RENDERED AS A FILE (public/videos/landing/, listed in its index.json: lib/landingVideos.mjs, `npm run gen:landing-videos`): {src,
//            captions}; the page then plays that file (components/LandingVideo.jsx) and is given only {title, seconds, video}: no telling, no words, nothing of the film's
//            making in the page (the user, 2026-12-08: "is there a way to hide remotion ...", "Yes, set it up"). A file made from other words than the saved ones is still
//            played, and the build says so: render it again.
// So the page is light (a poster is text, the film and Remotion's Player are loaded when Play is pressed: components/LandingFilm.jsx) and still shows the films as they are
// now. The home page is prerendered: the deployed site has the words that were COMMITTED in content/storyboard/, as its All videos page does. Pure but for the reading.
import fs from 'node:fs/promises';
import path from 'node:path';
import {LANDING_FILM_IDS} from './chapters.js';
import {cutFor} from './remotion/cuts.mjs';
import {cutWordsOf} from './remotion/cutWords.mjs';
import {NARRATOR, narratorLike} from './remotion/cutCore.mjs';
import {cutLookOf} from './storyboardVariations.mjs';
import {LANDING_VIDEO_DIR, LANDING_VIDEO_INDEX, landingVideoOf, wordsStampOf} from './landingVideos.mjs';

// The films rendered as files: {[board]: entry} (lib/landingVideos.mjs), only those whose file is there
async function readLandingVideos() {
  const dir = path.join(process.cwd(), 'public', ...LANDING_VIDEO_DIR.split('/'));
  let index = {};
  try { index = JSON.parse(await fs.readFile(path.join(dir, LANDING_VIDEO_INDEX), 'utf8')) ?? {}; } catch { return {}; }
  const out = {};
  for (const [board, entry] of Object.entries(index)) {
    try { await fs.access(path.join(dir, entry.file)); out[board] = entry; } catch { /* listed but not there: the film plays */ }
  }
  return out;
}

export async function readLandingFilms(ids = LANDING_FILM_IDS) {
  const films = {}, videos = await readLandingVideos();
  for (const id of ids) {
    let edits = null;
    try { edits = JSON.parse(await fs.readFile(path.join(process.cwd(), 'content', 'storyboard', `${id}.json`), 'utf8')); } catch { /* nothing saved (the introduction is not a storyboard board): the film's own words */ }
    const played = edits ? cutLookOf(edits)?.layout ?? null : null, layout = narratorLike(played) ? played : NARRATOR, cut = cutFor(id, layout);
    if (!cut) continue; // (no such film: the page shows the chapter's poster only)
    const words = cutWordsOf(edits, cut.id);
    let title = null, seconds = null, exact = null;
    try { const plan = cut.make(words, {layout}); title = plan.title.lines; seconds = Math.round(plan.seconds); exact = plan.seconds; } catch { /* the poster shows the chapter's own title (lib/chapters.js `heroTitle`) */ }
    const file = videos[id];
    if (file) {
      if (file.words && file.words !== wordsStampOf(layout, words, exact)) console.warn(`[landing] The video of ${file.section} (${id}) was made from older words: run npm run gen:landing-videos -- --only ${file.section}`);
      films[id] = {title, seconds: file.seconds ? Math.round(file.seconds) : seconds, video: landingVideoOf(file)};
      continue;
    }
    films[id] = {layout, words, title, seconds};
  }
  return films;
}
