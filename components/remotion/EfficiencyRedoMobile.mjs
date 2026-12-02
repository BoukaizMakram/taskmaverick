// Increased Efficiency's Remotion cut (components/remotion/EfficiencyRedo.jsx, lib/remotion/efficiencyRedo.mjs) LAID OUT FOR THE VERTICAL PICTURE: where everything stands in the
// MOBILE STAGE (lib/remotion/mobileCore.mjs `MOBILE.frame`: x 370 to 1230, y 6 to 1106 of the film's own px), so the mobile film's camera never moves. The user, 2026-11-23, of the
// vertical films: "when you go to a different scene, it's like you zoom in on something, then you zoom out, then you move left ... I don't want that ... a view that doesn't zoom in and
// zoom out whatsoever ... use the vertical space instead of just using the horizontal one, so that if a mission ... is on the right in the desktop version ... move it down", "I want
// you to check out everything. I want you to make sure everything looks good." Written, places checked as numbers in node, NOT looked at or played.
// THE PLAN IS NOT TOUCHED: the same seconds, words, beats and data (the horizontal film is its own, not one pixel of it changes). Only where things are, here:
//   the missions alone   scenes 2 to 5: ONE column of four in the middle of the stage, `FLOATS.s` times a board's card (601 x 232 px, the column 1026 px tall), the SAME size for the
//                        four scenes (the horizontal film goes closer for the points: not here, they are as big as the stage lets them be)
//   the tablet           scenes 6 to 9: as wide as the stage (its frame 860 x 617, y 308 to 924: with the team's row over it the two are in the middle of the stage's height),
//                        where it STAYS (the horizontal film's camera goes closer twice: not here). `REST`
//   Claimed and Closed   scenes 6, 7 (the names, the execution timers; the horizontal film goes closer on these two columns): their five missions come OUT of the tablet, `LIFT.s`
//                        times a board's card (409 x 158), under their two blue column tabs, as wide as the stage, while the tablet and its Open column fade behind them; they go
//                        back into it as the horizontal film's camera pulls back (`lift`: the plan's own `dimAt`)
//   the team at the wall scene 8: the picture is CUT TO A VERTICAL ONE (`CROPS.wall`: its px 480 to 1470 across, its whole height: the two in front of the wall tablet, 860 x 890),
//                        and the tablet goes onto its wall tablet as in the horizontal film, seen through a LENS that goes from the tablet's to the picture's by the plan's own way
//                        there (`lensAt`)
//   the team             scene 9: a ROW OVER the tablet (the horizontal film has them in a column at its left: no room there), each going from the row to the mission, then as planned
//   the phones           scenes 10, 11: the picture cut to a vertical one (`CROPS.phones`: its px 240 to 1290, 860 x 839), the stars on its phones
//   the board alone      scene 12 (three columns side by side in the horizontal film, which would be 234 px a mission here): OPEN AT THE LEFT, CLAIMED AT ITS RIGHT AND CLOSED UNDER
//                        CLAIMED ("if a mission is on the right in the desktop version, move it down"), a mission 348 x 135, the team in a row over them: 860 x 1008. A mission
//                        claimed still goes straight to the right, on its row; a mission closed goes straight DOWN. `LANE`
// No scene slides to a side: each comes in and goes where it stands (the plan's own fades), all of them around the stage's middle.
// Everything is where the plan puts it, seen through one of these lenses, or handed to the plan as its own "where is the tablet / the camera" (`ctx`). Pure: no React, no Remotion.
import {MOBILE} from '../../lib/remotion/mobileCore.mjs';
import {ANCHOR} from '../../lib/remotion/cutCore.mjs';
import {FULL, slotRect} from '../../lib/remotion/efficiencyCut.mjs';
import {ALL_CARDS, BOARD, CARD, CARD_S, CREW, FLOAT, LANES, PHONES_IMG, PHOTO, SHARE_IMG, clamp, laneX, mix} from '../../lib/remotion/efficiencyRedo.mjs';

const F = MOBILE.frame, MID = {x: F.x + F.w / 2, y: F.y + F.h / 2}; // the mobile stage and its middle (800, 556)
const BOX = {x: PHOTO.x + PHOTO.w / 2, y: PHOTO.y + PHOTO.h / 2};   // the middle of the tablet's frame (and of the pictures' box) in the horizontal film's own space
// A LENS: the horizontal film's space seen `K` times as big, its point (ax, BOX.y) in the middle of the stage across and at `my` down it (its middle unless said). A point (x, y) of
// that space is at (K * x + lens.x, K * y + lens.y)
const lens = (K, ax, my = MID.y) => ({K, ax, my, x: MID.x - K * ax, y: my - K * BOX.y});
// THE PICTURES CUT TO VERTICAL ONES: the part of each seen across the stage (the picture's own px, of 1536; its whole height is seen). THE TWO NUMBERS TO CHANGE to see more or less of
// one: [54, 1482] is the whole picture as the horizontal film shows it (it is then 860 x 617, as the tablet). Looked at as crops of the files (not in the film):
//   wall    480 to 1470: the two in front of the wall tablet, the tablet, the safety sign; the third person (at the far left of the picture, px 70 to 410) is NOT in it
//   phones  240 to 1290: the three phones in their hands, the one at the top whole; of the two at the bottom about half of each head is out of the picture
export const CROPS = {wall: [480, 1470], phones: [240, 1290]};
const crop = (img, [x0, x1]) => lens(F.w / (x1 - x0) / img.cover, PHOTO.x + img.x + ((x0 + x1) / 2) * img.cover);
// The team's row over the tablet, and over the board without its tablet: a face `size` px, `gap` between two, `room` px over what it stands over
const TEAM = {size: 96, gap: 30, room: 24};
const seatOf = (n, of, y) => ({x: MID.x - (of * TEAM.size + (of - 1) * TEAM.gap) / 2 + n * (TEAM.size + TEAM.gap), y, size: TEAM.size});
// (the tablet is half the team's row lower than the stage's middle: the row and the tablet, together, are in the middle of the stage's height. It is where it is longest, with the team)
const TAB = lens(F.w / PHOTO.w, BOX.x, MID.y + (TEAM.size + TEAM.room) / 2), WALL = crop(SHARE_IMG, CROPS.wall), PHONES = crop(PHONES_IMG, CROPS.phones);
const CAM = {fx: ANCHOR.x, fy: ANCHOR.y, z: 1};                     // no camera: the plan's `view(cam, p)` gives `p` back
const REST = {x: TAB.K * FULL.x + TAB.x, y: TAB.K * FULL.y + TAB.y, w: TAB.K * FULL.w, op: 1}; // the tablet where it stays (as the plan's `tabletAt` says it: its drawing's corner and width)
const TOP = TAB.my - (TAB.K * PHOTO.h) / 2;                         // its frame's top (307.6; its bottom 924.4)
const ROW = BOARD.slot(1) - BOARD.slot(0), HEAD = BOARD.slot(0) - BOARD.tabTop; // (board units) from a mission to the one under it (147); from a column tab's top to its first mission (58)
const PAD = 10;                                                     // the room kept at the stage's sides by what is drawn on the dark (their shadows)
// A face on a mission, as the plan has it (lib/remotion/efficiencyRedo.mjs `edgeOf`, `spotOf`), in board units from the card's corner: at its right edge while it pulls it (going
// past the card's right side), small where the name is once it sits
const AT_EDGE = {x: (1 - 0.0835) * CARD.w, y: 0.0747 * CARD.w, size: 0.2725 * CARD.w}, AT_NAME = {x: 12, y: 84, size: 38};
const OVER = AT_EDGE.x + AT_EDGE.size - CARD.w;                     // how far a face at a mission's edge goes past the card (63 board units)
// The missions alone: a column of four, a card `s` times the board's (the deep shadow under the last one ends over the picture's bottom edge)
const FLOATS = (s => ({s, x: MID.x - (CARD.w * s) / 2, y: MID.y - ((3 * ROW + CARD.h) * s) / 2}))(1.8);
// Claimed and Closed out of the tablet: two columns of the board `s` times as big, their tabs over them (`tabs`: the tabs' top, `y`: the first missions' top), in the middle of the stage
const LIFT = (s => { const tabs = MID.y - ((HEAD + 2 * ROW + CARD.h) * s) / 2; return {s, x: F.x + PAD, tabs, y: tabs + HEAD * s}; })((F.w - 2 * PAD) / (BOARD.pitch + CARD.w));
// THE BOARD WITHOUT ITS TABLET, FOR THE VERTICAL PICTURE: two columns, not three. Open at the left (four rows), Claimed at its right (three rows: no more are ever claimed at once)
// and Closed UNDER Claimed (two rows), each under its blue tab; the team's row over them; the whole in the middle of the stage. A card `s` px a board unit, `gapX` units between the two
// columns, `gapY` units between Claimed's last row and Closed's tab, and at each side the room for the face that pulls a mission by its right edge (`OVER`; the left one keeps the
// two columns in the middle). `xl`, `xr`: the columns; `y`: the first row; `tabs`: the tabs' top; `drop`: from a row of Claimed down to the same row of Closed; `faces`: the row's top.
// The plan's three columns are 400 px apart in its own space (`LANES.pitch`), a card `LANES.s` px a unit: `k` takes its px to these
const LANE = (() => {
  const gapX = 30, gapY = 36, s = F.w / (2 * CARD.w + gapX + 2 * OVER), right = HEAD + 2 * ROW + CARD.h + gapY + HEAD + ROW + CARD.h;
  const faces = MID.y - (TEAM.size + TEAM.room + right * s) / 2, tabs = faces + TEAM.size + TEAM.room;
  return {s, k: s / LANES.s, faces, tabs, y: tabs + HEAD * s, xl: F.x + OVER * s, xr: F.x + (OVER + CARD.w + gapX) * s, drop: (2 * ROW + CARD.h + gapY + HEAD) * s,
    edge: laneX(0) + AT_EDGE.x * LANES.s}; // (`edge`, the plan's own space: where a face is across when it has reached a mission of Open)
})();
// A mission's place there, from its place in the plan's own space (x, y: its corner): across from Open to Claimed it goes to the right as the plan has it; across from Claimed to
// Closed it goes DOWN as far along (the same curve); down its column it is on its row
const laneAt = (x, y) => { const u = (x - laneX(0)) / LANES.pitch; return {x: mix(LANE.xl, LANE.xr, clamp(u)), y: LANE.y + (y - LANES.y) * LANE.k + clamp(u - 1) * LANE.drop}; };
// The three tabs there (`c`: 0 Open, 1 Claimed, 2 Closed) -> {x, y, s (the tab is drawn a card's width, in board units)}
export const laneTab = c => ({x: c ? LANE.xr : LANE.xl, y: LANE.tabs + (c === 2 ? LANE.drop : 0), s: LANE.s});
const OPEN = slotRect(REST, CAM, 'open', 0);                        // the tablet's first mission of Open, where it stays
export const MB = {frame: F, mid: MID, tab: TAB, wall: WALL, phones: PHONES, cam: CAM, rest: REST, top: TOP, team: {...TEAM, y: TOP - TEAM.room - TEAM.size, edge: OPEN.x + AT_EDGE.x * OPEN.s},
  floats: FLOATS, lift: LIFT, lane: LANE, row: ROW, head: HEAD};

// The lens while the tablet goes onto the wall of the picture and comes out of it: `e` is the plan's own way there (1: the tablet whole, where it stays; 0: on the wall), so the picture
// grows from the tablet's frame to its vertical cut as the tablet goes to its place on the wall, and back
export const lensAt = e => (e > 0.9999 ? TAB : e < 0.0001 ? WALL : lens(Math.exp(mix(Math.log(WALL.K), Math.log(TAB.K), e)), mix(WALL.ax, TAB.ax, e), mix(WALL.my, TAB.my, e)));

// What does not change with the time, found once for a cut by asking the plan (so it holds for any of its layouts):
//   fcam   the plan's camera on the missions alone that puts their column at `FLOATS` (the plan adds a shift of its own to them in some layouts: measured here, on the top one)
//   seats  where the plan has each person of the team before they leave ({x, y, size, n: their place in the row from the left, of: how many}): by the tablet (`tab`, the mobile
//          stage's px) and by the board without it (`lane`, the plan's own space; `row`: the row of Open whose mission they go to, their own when the plan has each in front
//          of a row, the first when it has them in a column of their own). The one on top is the first in the row
export function mobileOf(cut) {
  const B = cut.B, probe = {tab: REST, cam: CAM, fcam: {fx: FLOAT.x, fy: FLOAT.y, z: 1}};
  let first = null;
  for (const id of ALL_CARDS) { const c = cut.cardAt(id, B.toBoard - 0.01, probe); if (c && !c.board && (!first || c.y < first.y)) first = c; }
  const off = first ? {x: first.x - ANCHOR.x, y: first.y - ANCHOR.y} : {x: 0, y: 0}, z = FLOATS.s / CARD_S;
  const fcam = {fx: FLOAT.x - (FLOATS.x - ANCHOR.x - off.x) / z, fy: FLOAT.y - (FLOATS.y - ANCHOR.y - off.y) / z, z};
  const ctx = {tab: REST, cam: CAM, fcam};
  const seated = at => CREW.map(who => ({who, r: cut.faceAt(who, at, ctx)})).filter(s => s.r).sort((a, b) => a.r.y - b.r.y || a.r.x - b.r.x).map((s, n, all) => ({who: s.who, x: s.r.x, y: s.r.y, size: s.r.size, n, of: all.length}));
  // (everyone has popped in by then and nobody has left: the first leaves 0.4 s after the last has come, lib/remotion/efficiencyRedo.mjs `turnsOf`)
  const tab = seated(B.facesIn + 0.38), lane = seated(B.lanesFaces + 0.38);
  const rows = lane.length > 1 && Math.abs(lane[1].y - lane[0].y - ROW * LANES.s) < 1; // (each in front of a row of Open: a row apart)
  for (const s of lane) s.row = rows ? s.n : 0;
  const byName = list => Object.fromEntries(list.map(s => [s.who, s]));
  return {fcam, seats: {tab: byName(tab), lane: byName(lane)}};
}

// The mobile film at `t`: the lens (`W`), what the plan is asked with (`ctx`: the tablet seen through the lens, no camera, the missions alone's own), how far Claimed and Closed are
// out of the tablet (`lift`, 0 to 1), whether the board without its tablet is on (`lane`)
export function mobileAt(cut, t, fixed) {
  const W = lensAt(1 - cut.wallToneAt(t)), tab = cut.tabletAt(t);
  return {W, lift: cut.dimAt(t), lane: t >= cut.B.s12, seats: fixed.seats, ctx: {tab: {...tab, x: W.K * tab.x + W.x, y: W.K * tab.y + W.y, w: W.K * tab.w}, cam: CAM, fcam: fixed.fcam}};
}

// A mission as the plan places it (`c`, asked with `mob.ctx`) -> where the mobile film draws it, or null (not seen). `rise`: how far it is out of the tablet (its shadow on the dark)
export function cardIn(mob, c) {
  if (!c.board) return mob.lane ? {...c, ...laneAt(c.x, c.y), s: LANE.k * c.s} : c;                              // (the board without its tablet: its two columns)
  if (c.col === 'open') { const op = c.op * (1 - mob.lift); return op > 0.001 ? {...c, op} : null; }           // (Open fades with the tablet while Claimed and Closed are out of it)
  if (!(mob.lift > 0.001)) return c;
  // Claimed and Closed: the same place in its column (board units from Claimed's first mission), `LIFT.s` times as big, as far as `lift` says
  const o = slotRect(mob.ctx.tab, CAM, 'claimed', 0), L = mob.lift;
  return {...c, x: mix(c.x, LIFT.x + ((c.x - o.x) / c.s) * LIFT.s, L), y: mix(c.y, LIFT.y + ((c.y - o.y) / c.s) * LIFT.s, L), s: mix(c.s, LIFT.s, L), up: true, air: 0, rise: L};
}

// A face as the plan places it (`f`, asked with `mob.ctx`) -> where the mobile film draws it. The plan has the team in a column at the left of the tablet (of the board): here it is a
// row over it. A face still in its place is in the row; on its way to its first mission it goes from the row to the mission's edge (as far along as the plan has it: told by how far
// across it is, from its place to the edge of Open's missions); from there on it is on a mission, where the plan has it.
// By the board without its tablet a mission is not where the plan has it (`laneAt`), so the face is put ON ITS MISSION again: how far it is from the mission's edge to the name's
// place is told by its size (the plan takes it from the one to the other in a straight line, its size with it), which gives the mission's corner, which is put through `laneAt`
export function faceIn(mob, who, f) {
  if (mob.lane) {
    const S = mob.seats.lane[who], A = LANES.s, far = S ? clamp((f.x - S.x) / (LANE.edge - S.x)) : 1;
    if (far < 1) { // (waiting in the row, or on its way to the mission of Open on its row)
      const from = seatOf(S.n, S.of, LANE.faces), c = laneAt(laneX(0), LANES.y + S.row * ROW * A);
      return {...f, x: mix(from.x, c.x + AT_EDGE.x * LANE.s, far), y: mix(from.y, c.y + AT_EDGE.y * LANE.s, far), size: mix(from.size, AT_EDGE.size * LANE.s, far)};
    }
    const q = clamp((AT_EDGE.size * A - f.size) / ((AT_EDGE.size - AT_NAME.size) * A)), ox = mix(AT_EDGE.x, AT_NAME.x, q), oy = mix(AT_EDGE.y, AT_NAME.y, q), c = laneAt(f.x - ox * A, f.y - oy * A);
    return {...f, x: c.x + ox * LANE.s, y: c.y + oy * LANE.s, size: f.size * LANE.k};
  }
  const S = mob.seats.tab[who];
  if (!S) return f;
  const back = 1 - clamp((f.x - S.x) / (MB.team.edge - S.x)), to = seatOf(S.n, S.of, MB.team.y);
  return {...f, x: f.x + back * (to.x - S.x), y: f.y + back * (to.y - S.y), size: f.size + back * (to.size - S.size)};
}
