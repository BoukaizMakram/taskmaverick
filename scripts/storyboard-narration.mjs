#!/usr/bin/env node
// Puts the narrator's line on every frame of the board All storyboards (the user, 2026-11-19: "make notes narator for that slide, and put notes above the slide"): each frame of a row
// made from a Remotion film gets `narration`, what the narrator says during its scene (lib/remotion/cutNarration.mjs), in public/storyboard/all-storyboards.json. The board shows it in the
// frame's notes box, over the slide, until a note is typed there. A capture writes it too (scripts/capture-cuts.mjs): run THIS after changing what a narrator says (the Titles tab or the
// script box of the All videos page, or a plan's `NARRATION`), with no need for the site or a capture:
//   node scripts/storyboard-narration.mjs            # every row but the two plans reworked by hand (ie-v4, ie-v7)
//   node scripts/storyboard-narration.mjs rm-v2 ...  # these rows only
// It changes nothing else: no frame, no piece, no note.
import {readFile, writeFile} from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {narrationOf} from '../lib/remotion/cutNarration.mjs';
import {ALL_STORYBOARDS} from '../lib/storyboardAllStoryboards.mjs';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'), FILE = path.join(ROOT, 'public', 'storyboard', `${ALL_STORYBOARDS}.json`);
const KEPT = ['ie-v4', 'ie-v7']; // (the rows the user reworked by hand: their films are older variations, never touched)
const only = process.argv.slice(2).filter(a => !a.startsWith('--'));
const board = JSON.parse(await readFile(FILE, 'utf8'));
let changed = 0;
for (const row of board.chapters) {
  if (!row.cut || (only.length ? !only.includes(row.id) : KEPT.includes(row.id))) continue;
  let edits = {};
  try { edits = JSON.parse(await readFile(path.join(ROOT, 'content', 'storyboard', `${row.cut.board}.json`), 'utf8')); } catch { /* nothing saved for that board: the film's own lines */ }
  const lines = narrationOf(row.cut.board, edits);
  if (!lines) { console.log(`${row.id}: its film has no narrator`); continue; }
  let n = 0, none = 0;
  for (const frame of board.frames) {
    if (frame.chapter !== row.id) continue;
    const said = lines[frame.scene?.id] ?? null;
    if (said) n++; else none++;
    if ((frame.narration ?? null) !== said) { if (said) frame.narration = said; else delete frame.narration; changed++; }
  }
  console.log(`${row.id.padEnd(7)} ${String(n).padStart(3)} frames with the narrator's line${none ? `, ${none} without` : ''}`);
}
if (changed) { await writeFile(FILE, JSON.stringify(board)); console.log(`${changed} frame${changed > 1 ? 's' : ''} changed -> public/storyboard/${ALL_STORYBOARDS}.json`); } else console.log('Nothing to change.');
