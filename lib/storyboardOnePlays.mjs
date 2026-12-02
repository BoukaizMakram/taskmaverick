// One video plays at a time on the All videos page (the user, 2026-11-23: "if I play a video in /storyboard?video=all-videos it should stop other videos"): the video that starts takes
// the floor and the one that had it is stopped, held where it was. A video gives its own `stop` (the same function every time: it is how the video is known).
// Both kinds of video use it: a stitched one (components/StoryboardAllVideos.jsx `Stitched`) and a board's Remotion film (components/StoryboardRemotionCut.jsx).
let holder = null;

export const takeFloor = stop => {
  const was = holder;
  holder = stop;
  if (was && was !== stop) { try { was(); } catch {} }
};

// (a video that goes away: it no longer has the floor)
export const leaveFloor = stop => { if (holder === stop) holder = null; };
