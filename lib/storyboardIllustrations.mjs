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
// A FILM IN SHORTER VIDEOS, UNDER THE FILM (the user, 2026-12-09, of Training Innovation: "split training into 3 videos that are talking each about one specific idea, like
// integrated training etc.. so we can have less time per video, more engaging, and more fun to watch ... make the split in /storyboard but keep the main video same so I can
// compare it to the splits under it"). `SPLITS[<board>]`: {id, key, name, layout, split: true}; the page puts them in a line of their own UNDER the film (lib/storyboardAllVideos.mjs
// `layoutAll`), each a clip as an illustration is (its own bar, its own comments, kept under `<film> · Split · <name>`, the same whatever variation plays), but played by
// components/remotion/CutSplit.jsx: the film's own stretches in the order the film's plan lists them (`plan.splits[key]`, lib/remotion/cutSplit.mjs), in the telling
// `layout`. Its words and voice are the film's: retype them on the film. To change what a split shows: the plan's `splits` (lib/remotion/microTrainingCut.mjs)
export const SPLIT_MARK = ' · Split · ';
export const SPLITS = {
  'website-micro-training': [{key: 'micro', name: '1 of 3 · Micro-Training'}, {key: 'integrated', name: '2 of 3 · Integrated Training'}, {key: 'reactive', name: '3 of 3 · Reactive Training'}]
    .map(s => ({...s, id: `split-${s.key}`, layout: 'narrator-motion-split', split: true})),
  // Workflow Automation (the user, 2026-12-09: "do the same to workflow, split it to three"): lib/remotion/workflowCut.mjs `splits`, in the layout that adds the opening titles of 2 and 3
  // (`poster`: the second of the split its still picture is taken at, before Play; 3.2 with none)
  'website-workflow': [{key: 'guided', name: '1 of 3 · Self-Guided Teams', poster: 3.95}, {key: 'measured', name: '2 of 3 · Measured Performance', poster: 3.6}, {key: 'planned', name: '3 of 3 · Planning And Processes', poster: 3.4}]
    .map(s => ({...s, id: `split-${s.key}`, layout: 'narrator-motion-split', split: true})),
};
export const splitsOf = board => SPLITS[board] ?? [];
export const splitsRowName = (film, n) => `${film} · in ${['no', 'one', 'two', 'three', 'four', 'five', 'six'][n] ?? n} shorter videos`;
export const ILLUSTRATIONS = {
  // Training Innovation (the website's video): what its motion look draws, then what its other tellings draw for the same sentences
  'website-micro-training': [
    {id: 'pile', name: 'Work piling up round training', layout: 'narrator-motion'},
    {id: 'orbit', name: 'The logo and its micro-lessons', layout: 'narrator-motion'},
    {id: 'pair', name: 'Two lessons and their time', layout: 'narrator-motion'},
    {id: 'year', name: 'A year of lessons', layout: 'narrator-motion'},
    // (`off`: its scene is out of the film, the CEO's review of 2026-12-03, "Repetition can be essential ..." said once: the plan's `REPETITION`; take `off` away with it. A row
    // the plan does not list would play the whole film as its clip)
    {id: 'repetition', name: 'A lesson repeated, month by month', layout: 'narrator-motion', off: true},
    {id: 'critical', name: 'A critical lesson, repeated more often', layout: 'narrator-motion'},
    // (the drawings round the two titles in the middle: the user, 2026-12-03, "more illustrations to titles like these, like what you did in workflow")
    {id: 'events', name: 'Events raising lessons', layout: 'narrator-motion'},
    {id: 'both', name: 'Planned and reactive training', layout: 'narrator-motion'},
    {id: 'useful', name: 'What the records are for', layout: 'narrator-motion'},
    // (the drawing round the title the second of the three shorter videos opens on: `SPLITS`, the layout 'narrator-motion-split')
    {id: 'silos', name: 'Work and training, out of their silos', layout: 'narrator-motion-split'},
    // (the drawing of the third shorter video's opening, the user's new words: "So, we talked about how training can be planned. But what if ...")
    {id: 'ask', name: 'Planned, reactive, assigned by itself', layout: 'narrator-motion-split'},
    {id: 'week', name: 'The week calendar', layout: 'narrator'},
    {id: 'wall', name: 'The wall of lessons', layout: 'narrator'},
  ],
  // Certification Tracking (the website's video): "There is no need for managers to manually track them", as its motion look draws it, then as its other tellings do
  'website-certification': [
    {id: 'notes', name: 'Certificates tracked by hand', layout: 'narrator-motion'},
    {id: 'clipboard', name: "The manager's clipboard", layout: 'narrator'},
  ],
  // Workflow Automation (the website's video): its motion look's own scenes (lines 2 and 3 of the script, then the day of three people in that look), then the day as its
  // other tellings draw it (components/remotion/WorkflowMotion.jsx, WorkflowCut.jsx `ShiftArt`)
  'website-workflow': [
    {id: 'nudges', name: "The manager's reminders", layout: 'narrator-motion'},
    {id: 'dial', name: "Taskmaverick's dial", layout: 'narrator-motion'},
    {id: 'score', name: "The team's scoreboard", layout: 'narrator-motion'},
    {id: 'flow', name: 'A process that builds itself', layout: 'narrator-motion'},
    {id: 'rise', name: 'The team takes the lead', layout: 'narrator-motion'},
    {id: 'day', name: 'The day of three people', layout: 'narrator-motion'},
    // (the drawings round the titles the second and third of its three shorter videos open on: `SPLITS`, the layout 'narrator-motion-split')
    {id: 'initiative', name: 'The team takes its missions by itself', layout: 'narrator-motion-split'},
    {id: 'measure', name: 'Every contribution, measured and recognized', layout: 'narrator-motion-split'},
    {id: 'post', name: 'Work planned, then posted by itself', layout: 'narrator-motion-split'},
    {id: 'shifts', name: 'The day of three people (the other tellings)', layout: 'narrator'},
  ],
  // Auditing Effectively (the website's video): its motion look's own scenes (round the opening title, line 2 of the script, the geofence's two lines, the follow-up
  // audit's two lines: components/remotion/AuditingWebMotion.jsx)
  'website-auditing': [
    {id: 'missed', name: 'The audits that time leaves behind', layout: 'narrator-motion'},
    {id: 'ontime', name: 'The audits done on time', layout: 'narrator-motion'},
    {id: 'geofence', name: 'The geofence on a map', layout: 'narrator-motion'},
    {id: 'calendar', name: 'The follow-up on a calendar', layout: 'narrator-motion'},
  ],
  // Risk Prevention (the website's video, 2026-12-05): its motion look's own scenes (round the opening title, line 2 of the script, the records kept, the closing
  // lines' protection: components/remotion/RiskWebMotion.jsx)
  'website-risk': [
    {id: 'risks', name: 'The HR risks round the title', layout: 'narrator-motion'},
    {id: 'early', name: 'Risks detected early', layout: 'narrator-motion'},
    {id: 'records', name: 'The records kept', layout: 'narrator-motion'},
    {id: 'shield', name: 'The records as protection', layout: 'narrator-motion'},
  ],
  // Break Automation (the website's video, 2026-12-05): its motion look's own scenes, and the Work Schedule card every telling draws beside the team's board
  // (components/remotion/BreakWebMotion.jsx, BreakWebCut.jsx)
  'website-break': [
    {id: 'rhythm', name: 'Breaks taken in turn', layout: 'narrator-motion'},
    {id: 'penalties', name: 'Missed breaks and their penalties', layout: 'narrator-motion'},
    {id: 'schedule', name: 'The work schedule', layout: 'narrator-motion'},
    {id: 'level', name: 'The staffing level', layout: 'narrator-motion'},
  ],
  // Monitoring Live (the website's video, 2026-12-05): its motion look's own scenes, then the three every telling draws for the closing lines (what the detail is
  // valuable for, the old way, the dashboard that writes itself: components/remotion/MonitoringWebMotion.jsx)
  'website-monitoring': [
    {id: 'pulse', name: 'The pulse of the business', layout: 'narrator-motion'},
    {id: 'live', name: 'Live dashboards', layout: 'narrator-motion'},
    {id: 'value', name: 'What the detail is valuable for', layout: 'narrator-motion'},
    {id: 'oldway', name: 'The old way of reporting', layout: 'narrator-motion'},
    {id: 'feed', name: 'The dashboard that writes itself', layout: 'narrator-motion'},
  ],
  // Knowledge Continuity (the website's video, 2026-12-05): its motion look's own scenes, and the two every telling draws (knowledge stored and transferred, a public
  // marketplace and its revenue: components/remotion/KnowledgeWebMotion.jsx, KnowledgeWebCut.jsx)
  'website-knowledge': [
    {id: 'tribal', name: 'Tribal knowledge', layout: 'narrator-motion'},
    {id: 'store', name: 'Knowledge stored and transferred', layout: 'narrator-motion'},
    {id: 'revenue', name: 'A public marketplace and its revenue', layout: 'narrator-motion'},
    {id: 'shelf', name: 'Knowledge stored and spread', layout: 'narrator-motion'},
    {id: 'kept', name: 'Knowledge that is never lost', layout: 'narrator-motion'},
  ],
};
export const illustrationsOf = board => (ILLUSTRATIONS[board] ?? []).filter(c => !c.off); // (`off`: a scene that is out of its film for now; its comments are kept)
// the part an illustration is on the page (as a film's cut is one part, `cutPartOf`): its id, and the title its comments are kept under
// (a split, below: the same kind of part, its title with `SPLIT_MARK`)
export const illustrationPart = (film, clip) => ({id: `ill-${clip.id}`, title: `${film}${clip.split ? SPLIT_MARK : ILLUSTRATION_MARK}${clip.name}`, frames: []});
export const isIllustrationPart = id => String(id ?? '').startsWith('ill-');
export const isIllustrationTitle = title => String(title ?? '').includes(ILLUSTRATION_MARK) || String(title ?? '').includes(SPLIT_MARK);
// what a clip's title says after its film's name: the illustration's name, the split's
export const clipNameOf = title => { const t = String(title ?? ''), mark = t.includes(SPLIT_MARK) ? SPLIT_MARK : ILLUSTRATION_MARK; return t.split(mark)[1] ?? ''; };
// what a cell of the page is known by: a film's is its board, an illustration's its board and its id
export const cellIdOf = entry => (entry.clip ? `${entry.board}#${entry.clip.id}` : entry.board);
