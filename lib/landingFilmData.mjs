// The films of the landing page as the storyboard has them, read ON THE SERVER (app/page.jsx; it reads files: never import it in a client component). For each film
// (lib/chapters.js `LANDING_FILM_IDS`: a storyboard board that has a Remotion cut, lib/remotion/cuts.mjs, or the introduction):
//   layout   how the film is laid out: THE NARRATOR'S, horizontal. A board's own narrator variation when that is the one it plays on the All videos page (Automated Coaching's
//            'narrator-zoom'), else 'narrator': whatever is being tried there (the vertical film, an older telling) does not change the landing page
//   words    its words as retyped on the All videos page (content/storyboard/<board>.json, `cuts[<cut id>].words`: titles, labels, the narrator's lines)
//   title    its opening title's lines, made from those words: what the page's poster shows before the film itself is loaded
//   seconds  how long it is
// So the page is light (a poster is text, the film and Remotion's Player are loaded when Play is pressed: components/LandingFilm.jsx) and still shows the films as they are
// now. The home page is prerendered: the deployed site has the words that were COMMITTED in content/storyboard/, as its All videos page does. Pure but for the reading.
import fs from 'node:fs/promises';
import path from 'node:path';
import {LANDING_FILM_IDS} from './chapters.js';
import {cutFor} from './remotion/cuts.mjs';
import {cutWordsOf} from './remotion/cutWords.mjs';
import {NARRATOR, narratorLike} from './remotion/cutCore.mjs';
import {cutLookOf} from './storyboardVariations.mjs';

export async function readLandingFilms(ids = LANDING_FILM_IDS) {
  const films = {};
  for (const id of ids) {
    let edits = null;
    try { edits = JSON.parse(await fs.readFile(path.join(process.cwd(), 'content', 'storyboard', `${id}.json`), 'utf8')); } catch { /* nothing saved (the introduction is not a storyboard board): the film's own words */ }
    const played = edits ? cutLookOf(edits)?.layout ?? null : null, layout = narratorLike(played) ? played : NARRATOR, cut = cutFor(id, layout);
    if (!cut) continue; // (no such film: the page shows the chapter's poster only)
    const words = cutWordsOf(edits, cut.id);
    let title = null, seconds = null;
    try { const plan = cut.make(words, {layout}); title = plan.title.lines; seconds = Math.round(plan.seconds); } catch { /* the poster shows the chapter's own title (lib/chapters.js `heroTitle`) */ }
    films[id] = {layout, words, title, seconds};
  }
  return films;
}
