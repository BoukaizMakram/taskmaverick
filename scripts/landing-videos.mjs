// The landing page's films as plain MP4 files (lib/landingVideos.mjs says why and where; the user, 2026-12-08: "is there a way to hide remotion since we work with consultant
// that doesn't really trust AI", then "Yes, set it up"). For each section of the landing page (lib/chapters.js), the film the page plays, in the telling the page plays
// (lib/landingFilmData.mjs: the narrator's, or the board's own narrator-like variation such as the motion look), with its words as saved (content/storyboard/<board>.json):
//   1. rendered by the render project (D:/Documents/Saas/videos, `npx remotion render <composition> <out>`: the same command as the All videos page's Export),
//   2. copied to public/videos/landing/<section>.mp4,
//   3. its captions written beside it, public/videos/landing/<section>.vtt (lib/remotion/cutCaptions.mjs, the film's CC),
//   4. listed in public/videos/landing/index.json (the page plays a section's file only when it is listed there).
// Then commit public/videos/landing/ and push: the deployed page plays the files.
//
//   npm run gen:landing-videos                         all eight sections (a few minutes each)
//   npm run gen:landing-videos -- --only training,risk  some of them (the sections' ids: training, certification, workflow, auditing, risk, break, monitoring, knowledge)
//   npm run gen:landing-videos -- --list               what would be rendered, and whether each video is up to date with its words
//   npm run gen:landing-videos -- --captions-only      only the captions files (and the index) of videos already made
//   npm run gen:landing-videos -- --crf 23             the picture's quality (lower: better and bigger; default 23)
//   npm run gen:landing-videos -- --remove auditing    take a section's video off: the page plays its Remotion film again
//
// Run it again after a film's words, narrator's lines or voice change: the page warns at build time when a video is older than its words.
import {spawnSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {copyFile, mkdir, readFile, rm, stat, writeFile} from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath, pathToFileURL} from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const site = (file) => import(pathToFileURL(path.join(ROOT, file)).href);
const {CHAPTERS} = await site('lib/chapters.js');
const {cutFor, cutLayoutOf} = await site('lib/remotion/cuts.mjs');
const {cutWordsOf} = await site('lib/remotion/cutWords.mjs');
const {captionCuesOf} = await site('lib/remotion/cutCaptions.mjs');
const {NARRATOR, narratorLike} = await site('lib/remotion/cutCore.mjs');
const {LANDING_VIDEO_DIR, LANDING_VIDEO_INDEX, vttOf, wordsStampOf} = await site('lib/landingVideos.mjs');

const args = process.argv.slice(2);
const flag = (name) => args.includes(`--${name}`);
const option = (name, fallback) => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 && args[i + 1] && !args[i + 1].startsWith('--') ? args[i + 1] : fallback;
};
const only = option('only', null)?.split(',').map((s) => s.trim()).filter(Boolean) ?? null;
const crf = Number(option('crf', 23));
const DIR = path.join(ROOT, 'public', ...LANDING_VIDEO_DIR.split('/'));
const INDEX = path.join(DIR, LANDING_VIDEO_INDEX);

const readJson = async (file, fallback) => JSON.parse(await readFile(file, 'utf8').catch(() => 'null')) ?? fallback;
const exists = (file) => stat(file).then(() => true, () => false);
const fileStamp = async (file) => createHash('sha1').update(await readFile(file)).digest('hex').slice(0, 10);

// What the page plays for a chapter: the same choice as lib/landingFilmData.mjs (the board's narrator-like variation, else the narrator's film)
async function filmOf(chapter) {
  const board = chapter.film, edits = await readJson(path.join(ROOT, 'content', 'storyboard', `${board}.json`), null);
  const played = edits ? cutLayoutOf(edits) : null, layout = narratorLike(played) ? played : NARRATOR, cut = cutFor(board, layout);
  if (!cut) return null;
  const words = cutWordsOf(edits, cut.id), plan = cut.make(words, {layout});
  const command = (layout && cut.renders?.[layout]) || cut.render || '';
  const m = / render (\S+) (\S+\.mp4)/.exec(command), dir = /cd "([^"]+)"/.exec(command)?.[1] ?? 'D:\\Documents\\Saas\\videos';
  return {board, section: chapter.group, layout, plan, words: wordsStampOf(layout, words, plan.seconds), composition: m?.[1], out: m?.[2], videos: dir};
}

const index = await readJson(INDEX, {});
const chapters = CHAPTERS.filter((c) => c.film && (!only || only.includes(c.group)));
if (only && !chapters.length) throw new Error(`No section called ${only.join(', ')}. The sections: ${CHAPTERS.map((c) => c.group).join(', ')}`);

// Taking a section's video off
if (flag('remove')) {
  const gone = option('remove', null)?.split(',') ?? [];
  for (const c of CHAPTERS.filter((x) => gone.includes(x.group))) {
    const entry = index[c.film];
    if (!entry) continue;
    await rm(path.join(DIR, entry.file), {force: true});
    if (entry.captions) await rm(path.join(DIR, entry.captions), {force: true});
    delete index[c.film];
    console.log(`${c.group}: video taken off; the page plays its Remotion film again`);
  }
  await mkdir(DIR, {recursive: true});
  await writeFile(INDEX, JSON.stringify(index, null, 2) + '\n');
  process.exit(0);
}

await mkdir(DIR, {recursive: true});
for (const chapter of chapters) {
  const film = await filmOf(chapter);
  if (!film?.composition) {
    console.log(`${chapter.group}: no render command for ${chapter.film}; skipped`);
    continue;
  }
  const entry = index[film.board], mp4 = `${film.section}.mp4`, vtt = `${film.section}.vtt`;
  if (flag('list')) {
    const state = !entry ? 'no video yet' : entry.words === film.words ? 'up to date' : 'OLDER than its words: render it again';
    console.log(`${film.section.padEnd(13)} ${film.composition.padEnd(26)} ${Math.round(film.plan.seconds)} s   ${state}`);
    continue;
  }
  // the captions (what the voice says, in the film's real seconds)
  const cues = captionCuesOf(film.plan);
  if (!flag('captions-only')) {
    console.log(`\n${film.section}: rendering ${film.composition} (${Math.round(film.plan.seconds)} s) in ${film.videos} ...`);
    // THE COLORS AS THE BROWSER DRAWS THEM (the user, 2026-12-09: "rendered videos are bright weirdly than remotion"): Remotion 4's default writes full-range BT.601
    // (yuvj420p, "pc"), which browsers misread, the blacks grayish and everything lighter. bt709 converts and tags the picture as browsers expect, and PNG frames (not the
    // project's JPEG) keep the colors exact on the way (Remotion's own advice: https://www.remotion.dev/docs/options/color-space).
    // ONE TAB (the user, 2026-12-09: "some titles blinks"): with the project's 75 % of the threads (about 15 Chrome tabs sharing the graphics card) a few frames are
    // captured before their tab has drawn them, so they show that tab's frame before, half a second earlier: key words, a board's missions, a title gone for one frame, or
    // a typed title ahead. Measured on Break (45 s, a frame-by-frame scan, scratch blinks.mjs): 13 such frames with 15 tabs, 4 with software drawing (--gl=swangle),
    // NONE with one tab. About three times slower (Break: 167 s).
    const run = spawnSync('npx', ['remotion', 'render', film.composition, film.out, `--crf=${crf}`, '--color-space=bt709', '--image-format=png', '--concurrency=1'], {cwd: film.videos, stdio: 'inherit', shell: true});
    if (run.status !== 0) {
      console.error(`${film.section}: the render failed (exit ${run.status}); its video is left as it was`);
      continue;
    }
    await copyFile(path.join(film.videos, film.out), path.join(DIR, mp4));
  } else if (!(await exists(path.join(DIR, mp4)))) {
    console.log(`${film.section}: no video yet, so no captions written`);
    continue;
  }
  if (cues.length) await writeFile(path.join(DIR, vtt), vttOf(cues));
  index[film.board] = {
    section: film.section,
    file: mp4,
    captions: cues.length ? vtt : null,
    seconds: Math.round(film.plan.seconds * 10) / 10,
    v: await fileStamp(path.join(DIR, mp4)),
    words: flag('captions-only') && entry ? entry.words : film.words,
    made: flag('captions-only') && entry?.made ? entry.made : new Date().toISOString(),
  };
  await writeFile(INDEX, JSON.stringify(index, null, 2) + '\n');
  const size = (await stat(path.join(DIR, mp4))).size;
  console.log(`${film.section}: public/${LANDING_VIDEO_DIR}/${mp4} (${(size / 1048576).toFixed(1)} MB)${cues.length ? `, ${cues.length} captions` : ''}`);
}
if (!flag('list')) console.log(`\nDone. Commit public/${LANDING_VIDEO_DIR}/ to put the videos on the site.`);
