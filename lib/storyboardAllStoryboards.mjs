// The board "All storyboards" (/storyboard?video=all-storyboards; the user, 2026-11-06: "make me a new one clean for all videos/storyboard, and put the increased efficiency video variation 4 in that
// storyboard by just putting what's in the video scene by scene, make sure it's editable just like in figma ... the new storyboard will not be connected to videos at all, so if I change something
// there it shouldn't change the video, but it should be connected to the video, meaning if I change a title position ... and I hit apply to all ... it should apply to the whole row of the same video").
// A board like the others (every Figma-like tool of components/Storyboard.jsx), with one ROW for each video, a frame for each of its scenes, made by scripts/capture-cuts.mjs from a board's Remotion
// cut (public/storyboard/all-storyboards.json); what is edited is its own (content/storyboard/all-storyboards.json) and never reaches a video. A piece has the same key in every scene of its row, but
// nothing is linked (the user, 2026-11-09): retyped, moved, resized, restyled or deleted in one frame, it changes there alone; only "Apply to all in this row" (its place, size and look, never
// its words) or "Delete in the whole row", pressed, put it on all of them (lib/storyboardEdits.mjs applyAlongRow, hideAlongRow; lib/storyboardLinks.mjs).
// For now the board menu shows only All videos and this board (the user, the same day: "hide all the other pages of storyboards ... keep just all videos and all storyboards"): ONLY_BOARDS.
import {BOARD_GROUPS} from './sections/index.mjs';
export const ALL_STORYBOARDS = 'all-storyboards', ALL_STORYBOARDS_NAME = 'All storyboards';
// How its frames are drawn: the storyboard's stage (.ad-stage) with the cuts' look (.rc-sb-stage: the cuts' font and background; their pieces' rules: components/remotion/CutParts.css, EfficiencyCut.css)
export const STORYBOARDS_STAGE = {className: 'ad-stage rc-sb-stage', style: '', shell: 'es-player demo-text-scope'};
// The boards the board menu shows, for now (null: all of them)
export const ONLY_BOARDS = ['all-videos', 'website-videos', ALL_STORYBOARDS]; // (Website videos: the website's new videos, 2026-11-25)

// ---- The rows by SECTION (the user, 2026-11-19: "the slides are quite slow, make an expand button to show a section by itself like operations/training ... and add categories training and
// operations all in different places so I know. and remove what variation the slide is"). A row belongs to the group of its film's board (BOARD_GROUPS: Operations, Training, Risk,
// Knowledge); the two plans the user reworked by hand (ie-v4, ie-v7) are a section of their own, "Earlier plans". The board shows ONE section at a time (far fewer slides are drawn, which is
// what made it slow) or all of them; each row says its category; a row's name has no "· Variation N" (the plans keep theirs: it is what tells the two apart). Pure. ----
export const ALL_SECTIONS = 'all';
const PLANS = {id: 'plans', name: 'Earlier plans', rows: ['ie-v4', 'ie-v7']}, PER = 5;
export const plainTitle = title => String(title ?? '').replace(/\s*·\s*Variation\s+\d+\s*$/i, '');
// The sections that have rows, in the menu's order: [{id, name, rows: [row ids]}]
export function sectionsOf(chapters = []) {
  const out = [], rest = chapters.filter(c => !PLANS.rows.includes(c.id));
  // (a group with many films is two sections, so each stays quick to draw: Operations is its first five videos, 'Operations 6-11' the others)
  for (const g of BOARD_GROUPS) {
    const rows = rest.filter(c => c.cut && g.boards.includes(c.cut.board)).map(c => c.id);
    if (rows.length) out.push({id: g.name.toLowerCase(), name: g.name, group: g.name, rows: rows.slice(0, PER)});
    if (rows.length > PER) out.push({id: g.name.toLowerCase() + '-more', name: g.name + ' ' + (PER + 1) + '-' + rows.length, group: g.name, rows: rows.slice(PER)});
  }
  const other = rest.filter(c => !out.some(s => s.rows.includes(c.id))).map(c => c.id);
  if (other.length) out.push({id: 'other', name: 'Other', rows: other});
  const plans = chapters.filter(c => PLANS.rows.includes(c.id)).map(c => c.id);
  if (plans.length) out.push({id: PLANS.id, name: PLANS.name, rows: plans});
  return out;
}
// The board with only the rows of `section` (ALL_SECTIONS: every section, one after the other): its rows (each with its `group`, its name without the variation) and their frames
export function sectionView(video, section) {
  const sections = sectionsOf(video.chapters), picked = section === ALL_SECTIONS ? sections : sections.filter(s => s.id === section), list = picked.length ? picked : sections.slice(0, 1);
  const of = new Map(list.flatMap(s => s.rows.map(id => [id, s]))), byId = new Map(video.chapters.map(c => [c.id, c]));
  const chapters = [...of].map(([id, s]) => ({...byId.get(id), group: s.group ?? s.name, title: s.id === PLANS.id ? byId.get(id).title : plainTitle(byId.get(id).title)}));
  return {...video, chapters, frames: video.frames.filter(f => of.has(f.chapter))};
}
