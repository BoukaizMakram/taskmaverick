// What the narrator says at each scene of a board's Remotion film (the user, 2026-11-19, of the board All storyboards: "make notes narator for that slide, and put notes above the slide").
// A row of that board is a film scene by scene (scripts/capture-cuts.mjs); each of its frames carries the narrator's line of its scene (`frame.narration`), which the board shows in the
// frame's notes box, over the slide, until the user types a note of their own there (components/Storyboard.jsx `Frame`). The line is the film's narrator variation's (the layout `NARRATOR`:
// each plan's `NARRATION`, or what was retyped on the All videos page, the key '<id>:voice' of the board's words), as its voice says it.
//   narrationOf(board, edits)  {title: '...', <sentence id>: '...', 'add:<k>': '...'}; null: the board's cut has no narrator
// Pure.
import {CUTS, cutFor} from './cuts.mjs';
import {NARRATOR} from './cutCore.mjs';
import {cutWordsOf} from './cutWords.mjs';
import {voiceLinesOf} from './efficiencyVoice.mjs';

export function narrationOf(board, edits = {}) {
  if (!CUTS[board]?.layouts?.[NARRATOR]) return null;
  const cut = cutFor(board, NARRATOR), plan = cut.make(cutWordsOf(edits, cut.id), {layout: NARRATOR});
  return Object.fromEntries(voiceLinesOf(plan).map(line => [line.id, line.text]));
}
