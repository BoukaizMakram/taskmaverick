// THE ILLUSTRATIONS OF THE VIDEOS, EACH AS A CLIP OF ITS OWN ON THE PAGE (the user, 2026-12-01, on the Website videos page: "alll illustrations in videos put them to the right
// side of the videos in .../storyboard?video=website-videos so I can comment on them and then maybe get used for multiple videos"; written, NOT tested).
// An illustration is a scene of a film that is DRAWN, not the product at work: the pile of work round the Training pill, the logo with its micro-lessons, a year of lessons, what
// the records are for ... The page (components/StoryboardAllVideos.jsx, lib/storyboardAllVideos.mjs `layoutAll`) puts each one at the right of its group's videos as a video of
// its own: the film itself (the same composition, the same words and voice), played in a Remotion Player from the illustration's first second to its last, round and round
// (components/StoryboardRemotionCut.jsx `clip`), under its name, with its own bar and ITS OWN COMMENTS (the Comment tool, pins, the inspector's list).
//   - WHICH: `ILLUSTRATIONS[<board>]`, below: {id, name, layout}. `layout`: the telling of the film it is drawn in (a film's variations can draw a sentence differently: the
//     motion look's pile is the narrator's week calendar). Its seconds are the film's own: the film's plan says them, `plan.illustrations` [{id, from, to}] in the plan's
//     seconds (lib/remotion/microTrainingCut.mjs), so an illustration follows the voice as the film does.
//   - ITS COMMENTS are kept in its film's board, under the title `<film> · Illustration · <name>` (`illustrationPart`), and are THE SAME WHATEVER VARIATION PLAYS
//     (lib/storyboardComments.mjs: a title with `ILLUSTRATION_MARK` is never a variation's own): an illustration is one thing, to be used again, not a moment of one telling.
//     `node scripts/storyboard.mjs vcomments --video <board>` lists them with the film's.
//   - TO ADD ONE: give the scene a row in the film's `plan.illustrations` and a row here. To use an illustration in another film, that film's component draws the same
//     piece (components/remotion/MicroTrainingMotion.jsx exports them) and lists it here under its own board.
// Pure.
export const ILLUSTRATION_MARK = ' · Illustration · ';
export const ILLUSTRATIONS = {
  // Training Innovation (the website's video): what its motion look draws, then what its other tellings draw for the same sentences
  'website-micro-training': [
    {id: 'pile', name: 'Work piling up round training', layout: 'narrator-motion'},
    {id: 'orbit', name: 'The logo and its micro-lessons', layout: 'narrator-motion'},
    {id: 'pair', name: 'Two lessons and their time', layout: 'narrator-motion'},
    {id: 'year', name: 'A year of lessons', layout: 'narrator-motion'},
    {id: 'repetition', name: 'A lesson repeated, month by month', layout: 'narrator-motion'},
    {id: 'critical', name: 'A critical lesson, repeated more often', layout: 'narrator-motion'},
    {id: 'useful', name: 'What the records are for', layout: 'narrator-motion'},
    {id: 'week', name: 'The week calendar', layout: 'narrator'},
    {id: 'wall', name: 'The wall of lessons', layout: 'narrator'},
  ],
};
export const illustrationsOf = board => ILLUSTRATIONS[board] ?? [];
// the part an illustration is on the page (as a film's cut is one part, `cutPartOf`): its id, and the title its comments are kept under
export const illustrationPart = (film, clip) => ({id: `ill-${clip.id}`, title: `${film}${ILLUSTRATION_MARK}${clip.name}`, frames: []});
export const isIllustrationPart = id => String(id ?? '').startsWith('ill-');
export const isIllustrationTitle = title => String(title ?? '').includes(ILLUSTRATION_MARK);
// what a cell of the page is known by: a film's is its board, an illustration's its board and its id
export const cellIdOf = entry => (entry.clip ? `${entry.board}#${entry.clip.id}` : entry.board);
