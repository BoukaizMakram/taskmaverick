// Website videos (/storyboard?video=website-videos; the user, 2026-11-25: "create for me a new video page in /storyboard with new videos for the website, the first video's script
// is this: ... I want you to make it using remotion and same style as videos in /storyboard?video=all-videos with everything same"; written, NOT tested). A page like All videos
// (components/StoryboardAllVideos.jsx draws both, `page`): the same canvas, a green label for each group with its videos at its right, each video under its purple title with the
// narrator's script box over it, its bar, the comments, the variations and the titles in the inspector, the Comment tool, the references dropped on the canvas, Export. Its
// videos are FILMS ONLY: a board of this page has no slides (no public/storyboard/<board>.json); it is a Remotion cut (lib/remotion/cuts.mjs `CUTS[board]`) and what is kept of it
// (its variations, comments, retyped words) is the board's file, content/storyboard/<board>.json, as for any board. Its Variation 1 (the slides) has nothing to play: a board here
// plays one of its Remotion variations (the narrator's, `node scripts/storyboard.mjs variation-add remotion-narrator ... --video <board>`).
// To add the next video: its cut (a plan in lib/remotion/, its component, registered as Micro-Training's is), then an entry below. Pure.
import {STATUS} from './storyboardAllVideos.mjs';

export const WEBSITE_VIDEOS = 'website-videos', WEBSITE_VIDEOS_NAME = 'Website videos';
// the groups of the page, in order: [{name, boards: [{board, name}]}]
const GROUPS = [
  // (named after its section of the narration since 2026-11-26, when it was made to say all of it: "continue Training Innovation video"; the board's id is unchanged)
  // (Certification Tracking and Workflow Automation, the narration's next two sections: the user, 2026-11-30, "do now certification and workflow ... same style as training innovation")
  {name: 'Website', boards: [{board: 'website-micro-training', name: 'Training Innovation'}, {board: 'website-certification', name: 'Certification Tracking'}, {board: 'website-workflow', name: 'Workflow Automation'}, {board: 'website-auditing', name: 'Auditing Effectively'}, {board: 'website-risk', name: 'Risk Prevention'}, {board: 'website-break', name: 'Break Automation'}, {board: 'website-monitoring', name: 'Monitoring Live'}, {board: 'website-knowledge', name: 'Knowledge Continuity'}]}, // (Auditing Effectively is ON THE PAGE AGAIN since 2026-12-04, the user: "work on Auditing Effectively now on same style ... do motion design graphics"; it had been `off: true`, DISABLED, since 2026-11-30, "disable it for now": `off: true` on a board takes it off the page)
];
// every board of the page (the command line takes them: scripts/storyboard.mjs; they have no frames)
export const FILM_BOARDS = GROUPS.flatMap(g => g.boards.map(b => ({id: b.board, name: b.name})));
// the page's groups as the All videos page lays them out: [{name, entries: [{board, name, group, title, status, film}]}]
export const websiteGroups = () => GROUPS.map(g => ({name: g.name, entries: g.boards.filter(b => !b.off).map(b => ({board: b.board, name: b.name, group: g.name, title: b.name, status: STATUS.progress, film: true}))}));
// the page as components/StoryboardAllVideos.jsx takes it (`page`): its id (its own references, view and selection are kept under it), its name, its groups
export const WEBSITE_PAGE = {id: WEBSITE_VIDEOS, name: WEBSITE_VIDEOS_NAME, groups: websiteGroups};
