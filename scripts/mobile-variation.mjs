// Play the MOBILE variation (the look `remotion-mobile`: the narrator's film as a vertical video, lib/remotion/mobileCore.mjs) on every board that has one, or go back to the horizontal film.
// (the user, 2026-11-23: "make a mobile variation (vertical videos instead of horizontal) for all the videos ... operations and training")
//   node scripts/mobile-variation.mjs            what each board plays, and its mobile variation
//   node scripts/mobile-variation.mjs on         every board plays its mobile variation
//   node scripts/mobile-variation.mjs off        every board plays its narrator's film again (Automated Coaching: the narrator's film it played, `remotion-narrator-zoom`)
//   ... --video <board>                          one board only
// It changes nothing by itself: each board is changed by `node scripts/storyboard.mjs variation-use <id> --video <board>`, as by hand (an open page shows it within seconds).
import {readFile} from 'node:fs/promises';
import {spawnSync} from 'node:child_process';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {LOOKS} from '../lib/storyboardVariations.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2), what = args.find(a => a === 'on' || a === 'off') ?? null, at = args.indexOf('--video'), only = at >= 0 ? args[at + 1] : null;
const BACK = {'automated-coaching-v2': 'remotion-narrator-zoom'}; // (the horizontal film a board played before the mobile one, where it is not the plain narrator's)

for (const board of LOOKS['remotion-mobile'].boards) {
  if (only && board !== only) continue;
  let edits = null;
  try { edits = JSON.parse(await readFile(path.join(ROOT, 'content', 'storyboard', `${board}.json`), 'utf8')); } catch {}
  const list = edits?.variations?.list ?? [], on = edits?.variations?.active ?? 'v1';
  const mobile = list.find(v => v.look === 'remotion-mobile'), wide = list.find(v => v.look === (BACK[board] ?? 'remotion-narrator')) ?? list.find(v => v.look === 'remotion-narrator');
  const playing = list.find(v => v.id === on);
  if (!what) { console.log(`${board.padEnd(30)} plays ${on.padEnd(4)} ${(playing?.name ?? 'Variation 1').padEnd(34)} mobile: ${mobile ? mobile.id : 'none (variation-add remotion-mobile)'}`); continue; }
  const to = what === 'on' ? mobile : wide;
  if (!to) { console.log(`${board}: no ${what === 'on' ? 'mobile' : "narrator's"} variation, left as it is`); continue; }
  if (to.id === on) { console.log(`${board}: ${to.name} plays already`); continue; }
  const r = spawnSync(process.execPath, [path.join(ROOT, 'scripts', 'storyboard.mjs'), 'variation-use', to.id, '--video', board], {cwd: ROOT, encoding: 'utf8'});
  console.log((r.stdout || r.stderr || '').trim());
}
