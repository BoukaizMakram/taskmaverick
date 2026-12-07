#!/usr/bin/env node
// THE THUMBNAILS OF THE LANDING PAGE'S VIDEOS (the user, 2026-12-07: "generate a thumbnail for each video using same style of video and give somesort of conclusion/introduction
// with unique illustration to the video and following same style"; then, of a first set that took a drawn scene out of each film: "u took a screen from the videos, I want
// you to recreate them, look artistic and clean and perfect and not childish and unique not just in video"). One picture a section, in two shapes, made with Remotion:
//   public/landing/thumbs/<section>.webp        1920 x 1080 (the landing page's 16:9 frame)
//   public/landing/thumbs/<section>-tall.webp   1080 x 1920 (a phone held upright, where the frame is 9:16)
// A thumbnail is in the films' MOTION LOOK (components/remotion/LandingThumb.jsx): a flat tone, pale or blue; AN ORIGINAL ILLUSTRATION drawn for it, found in no film
// (components/remotion/LandingThumbArt.jsx); the section's name and the title of the film the section PLAYS (lib/chapters.js; the words as they are kept in
// content/storyboard/<board>.json, the words that matter bold as the film's title has them).
// The landing page shows them until Play is pressed (components/LandingFilm.jsx, `thumbOf` in lib/chapters.js). Run it again after a film's title or an illustration
// changes, look at the sheets, then raise `LANDING_THUMBS.v` in lib/chapters.js:
//   npm run gen:thumbs            (= node scripts/landing-thumbs.mjs; from anywhere, no site needs to run)
//   --only training,risk   --art   only the illustrations, with no words (exports/mt-frames/thumbs/art-<section>.png)   --no-sheet
// What is made is always put on two contact sheets to look at: exports/mt-frames/thumbs/sheet-wide.jpg, sheet-tall.jpg (and each picture as a .png beside them).
// The bundler and the renderer are the render project's (D:/Documents/Saas/videos), as exports/mt-frames/mshots.mjs uses them; nothing of a film is bundled.
import {createRequire} from 'node:module';
import {copyFile, mkdir, readFile, writeFile} from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import {pathToFileURL} from 'node:url';

const VIDEOS = 'D:/Documents/Saas/videos', ROOT = 'D:/Documents/Saas/Taskmaverick/Website 2';
const require = createRequire(path.join(VIDEOS, 'package.json'));
const {bundle} = require('@remotion/bundler'), {renderStill, selectComposition, openBrowser} = require('@remotion/renderer');
const sharp = createRequire(path.join(ROOT, 'package.json'))('sharp');
const {rspackAlias} = await import(pathToFileURL(path.join(VIDEOS, 'scripts', 'rspack-alias.mjs')).href);
const site = file => import(pathToFileURL(path.join(ROOT, file)).href);
const {cutFor} = await site('lib/remotion/cuts.mjs'), {cutWordsOf} = await site('lib/remotion/cutWords.mjs');
const {CHAPTERS, GROUPS, LANDING_THUMBS} = await site('lib/chapters.js');

// `em`: the title's words that matter, for a film whose title has none marked (one that has no motion look: Dynamic Auditing's, which the Auditing section still plays)
const EM = {auditing: ['Automatically', 'Exactly', 'When', 'Due']};
const MOTION = 'narrator-motion';
const args = process.argv.slice(2), flag = name => args.includes(`--${name}`), option = (name, fallback) => { const i = args.indexOf(`--${name}`); return i >= 0 ? args[i + 1] : fallback; };
const only = option('only', null)?.split(',') ?? null;
const list = Object.entries(LANDING_THUMBS.tones).filter(([id]) => !only || only.includes(id)).map(([id, tone]) => ({id, tone}));

const saved = async board => JSON.parse(await readFile(path.join(ROOT, 'content/storyboard', `${board}.json`), 'utf8').catch(() => '{}'));
const planOf = async (board, layout) => { const cut = cutFor(board, layout); return cut.make(cutWordsOf(await saved(board), cut.id), {layout}); };
const bare = w => w.toLowerCase().replace(/[^a-z0-9-]/g, '');
// each thumbnail's label (the section's two words) and its title (the film the section plays)
for (const x of list) {
  const group = GROUPS.find(g => g.id === x.id), chapter = CHAPTERS.find(c => c.group === x.id), board = chapter?.film;
  const plays = board ? await planOf(board, board.startsWith('website-') ? MOTION : 'narrator').catch(() => null) : null;
  const em = new Set((plays?.look?.motion?.em?.title ?? EM[x.id] ?? []).map(bare));
  x.label = [group?.name, group?.rest].filter(Boolean).join(' ');
  x.title = (plays?.title?.lines ?? String(chapter?.heroTitle ?? '').split('\n')).map(line => line.split(/\s+/).filter(Boolean).map(w => ({w, em: em.has(bare(w))})));
  x.plays = board;
}

process.chdir(VIDEOS);
const started = Date.now();
const entry = `import {registerRoot, Composition, delayRender, continueRender} from 'remotion';
import {useEffect, useState} from 'react';
import LandingThumb from '@/components/remotion/LandingThumb';
import {MONTSERRAT, POPPINS} from '${VIDEOS}/src/taskmaverick/fonts';
import '@/app/globals.css';
import '${VIDEOS}/src/site-reset.css';
const fonts = {montserrat: '"' + MONTSERRAT + '", sans-serif', poppins: '"' + POPPINS + '", sans-serif'};
// (the picture is taken once the fonts and the pictures are there: the product's mission chip has plain <img>s, its logo and who does it)
function Thumb(props) {
  const [handle] = useState(() => delayRender('fonts'));
  useEffect(() => { let on = true; (async () => { try { await document.fonts.ready; } catch {} await Promise.all([...document.images].map(i => (i.complete ? null : new Promise(r => { i.onload = i.onerror = r; })))); await new Promise(r => setTimeout(r, 150)); if (on) continueRender(handle); })(); return () => { on = false; }; }, [handle]);
  return <LandingThumb {...props} fonts={fonts}/>;
}
const Root = () => <>
  <Composition id="Thumb" component={Thumb} durationInFrames={1} fps={30} width={1920} height={1080}/>
  <Composition id="Thumb-Tall" component={Thumb} durationInFrames={1} fps={30} width={1080} height={1920}/>
</>;
registerRoot(Root);
`;
const TMP = path.join(os.tmpdir(), 'landing-thumbs'), entryFile = path.join(TMP, 'entry.jsx');
await mkdir(TMP, {recursive: true}); await writeFile(entryFile, entry);
console.log('bundling...');
const serveUrl = await bundle({entryPoint: entryFile, rspack: true, rspackOverride: rspackAlias});
console.log(`bundled in ${((Date.now() - started) / 1000).toFixed(0)} s`);

const LOOK = path.join(ROOT, 'exports/mt-frames/thumbs'), OUT = path.join(ROOT, 'public/landing/thumbs');
await mkdir(LOOK, {recursive: true}); await mkdir(OUT, {recursive: true});
const chromiumOptions = {gl: 'angle'}, browser = await openBrowser('chrome', {chromiumOptions});
const still = async (id, name, inputProps) => {
  const composition = await selectComposition({serveUrl, id, inputProps, puppeteerInstance: browser, chromiumOptions}), file = path.join(TMP, `${name}.png`);
  await renderStill({composition, serveUrl, inputProps, frame: 0, output: file, imageFormat: 'png', puppeteerInstance: browser, chromiumOptions, timeoutInMilliseconds: 180000, logLevel: 'error'});
  return file;
};
const made = {wide: [], tall: []};
try {
  for (const x of list) {
    const props = {art: x.id, tone: x.tone, title: x.title, label: x.label, bare: flag('art')};
    console.log(`${x.id}: ${x.tone}; "${x.title.map(l => l.map(w => (w.em ? `*${w.w}*` : w.w)).join(' ')).join(' / ')}" (${x.plays})`);
    for (const [shape, id, name] of [['wide', 'Thumb', x.id], ['tall', 'Thumb-Tall', `${x.id}-tall`]]) {
      const png = await still(id, `${flag('art') ? 'art-' : ''}${name}`, props);
      await copyFile(png, path.join(LOOK, path.basename(png)));
      if (!flag('art')) await sharp(png).webp({quality: 88, effort: 5}).toFile(path.join(OUT, `${name}.webp`));
      made[shape].push({id: x.id, png});
    }
  }
} finally { await browser.close({silent: true}).catch(() => {}); }

if (!flag('no-sheet')) {
  for (const [shape, cols, tw, th] of [['wide', 2, 800, 450], ['tall', 4, 400, 711]]) {
    const group = made[shape], tiles = await Promise.all(group.map(async (f, i) => ({input: await sharp(f.png).resize(tw, th).toBuffer(), left: (i % cols) * (tw + 8), top: Math.floor(i / cols) * (th + 8)})));
    if (group.length) await sharp({create: {width: cols * (tw + 8) - 8, height: Math.ceil(group.length / cols) * (th + 8) - 8, channels: 3, background: '#222'}}).composite(tiles).jpeg({quality: 88}).toFile(path.join(LOOK, `sheet-${shape}.jpg`));
  }
}
console.log(`${flag('art') ? 'drew' : 'made'} ${made.wide.length} thumbnail(s)${flag('art') ? '' : ' -> public/landing/thumbs'} in ${((Date.now() - started) / 1000).toFixed(0)} s`);
process.exit(0);
