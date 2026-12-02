// ---------------------------------------------------------------------------
// Single source of truth for the landing reel (the user, 2026-11-27: "in main
// website please put in home industries instead of the introduction video, and
// on the right put the sections I sent in the world document (for now just
// shuffle the videos we have to what closely match, obviously training inovation
// is the only one that matches the title/script), also make sure to put just the
// first word like training instead of training inovation"; then, of a first
// version that listed our 27 films under the sections: "not like this, right now
// since we don't have subsection, we have only sections like training
// Certification workflow etc.. there is no automated coaching nothing").
//
// THE SECTIONS are the eight of the narration's "Landing Summary" (Website
// Narration, November 25, 2026): Training Innovation, Certification Tracking,
// Workflow Automation, Auditing Effectively, Risk Prevention, Break Automation,
// Monitoring Live, Knowledge Continuity. THERE ARE NO SUBSECTIONS: a section is
// ONE entry of the outline and ONE video, and the page never names another video.
// A section's `name` is its FIRST WORD, what the page shows; `rest` is its
// second word, shown only in the two other title modes (F2: the first word bold,
// the second regular; F3: both as a title; components/LandingToc.jsx).
//
// EACH SECTION'S VIDEO (`film`: a storyboard board that has a cut,
// lib/remotion/cuts.mjs): Training Innovation is the only film made for its
// section (its script is the section's own). The seven others play the film we
// have that matches them most closely, until each has its own: it STANDS IN, and
// its own name is nowhere on the page.
//
// A page of the reel is one Remotion film (components/LandingFilm.jsx). The
// chapter's `title` and `rest` are its section's two words; `heroTitle` is the
// film's own opening title (what the poster shows before the film is loaded: the
// server reads the title as it is retyped on the storyboard,
// lib/landingFilmData.mjs, and this is only the fallback; written by reading
// each film's plan, 2026-11-27).
//
// THE HOME PAGE of the reel is the industries (the cases by industry), not a
// film (it was the introduction film, lib/remotion/introCut.mjs, which is still
// in the code and on no page).
//
// A section's own film, when it is made: put it here as that section's `film`
// (its loader in components/landingFilmLoaders.js). If sections ever get several
// videos, the outline lists them under the section again by itself (a section
// with more than one item: components/LandingToc.jsx).
// ---------------------------------------------------------------------------

// The sections, in the order the page shows them: {id, name (the first word), rest (the second)}.
export const GROUPS = [
  { id: 'training', name: 'Training', rest: 'Innovation' },
  { id: 'certification', name: 'Certification', rest: 'Tracking' },
  { id: 'workflow', name: 'Workflow', rest: 'Automation' },
  { id: 'auditing', name: 'Auditing', rest: 'Effectively' },
  { id: 'risk', name: 'Risk', rest: 'Prevention' },
  { id: 'break', name: 'Break', rest: 'Automation' },
  { id: 'monitoring', name: 'Monitoring', rest: 'Live' },
  { id: 'knowledge', name: 'Knowledge', rest: 'Continuity' },
];

// The home page of the reel, BEFORE the sections: the industries. It keeps the id
// `philosophy` (the navbar's Home button, the saved content's key and the page
// anchors all use it). No film.
export const PHILOSOPHY = {
  id: 'philosophy',
  title: 'Industries',
  group: '',
};

// One video a section: its page of the reel.
export const CHAPTERS = [
  { id: 1, group: 'training', title: 'Training', rest: 'Innovation', film: 'website-micro-training', heroTitle: 'Constant Training Is Essential\nTo Business Success' }, // (its own film: Training Innovation)
  { id: 2, group: 'certification', title: 'Certification', rest: 'Tracking', film: 'website-certification', heroTitle: 'Certifications Can Be Automatically\nTracked And Updated In Taskmaverick' }, // (its own film: Certification Tracking, 2026-11-30; it was Automated Certification's)
  { id: 3, group: 'workflow', title: 'Workflow', rest: 'Automation', film: 'website-workflow', heroTitle: 'Success Is Optimized When Teams\nTake Initiatives On Their Own' }, // (its own film: Workflow Automation, 2026-11-30; it was Increased Efficiency's)
  { id: 4, group: 'auditing', title: 'Auditing', rest: 'Effectively', film: 'dynamic-auditing-v2', heroTitle: 'Audits Are Automatically Assigned\nExactly When Due' }, // (stand-in: Dynamic Auditing. Its own film, Auditing Effectively ('website-auditing', heroTitle 'Important Audits Should Never\nBe Forgotten Or Ignored'), is DISABLED for now: the user, 2026-11-30, "disable it for now")
  { id: 5, group: 'risk', title: 'Risk', rest: 'Prevention', film: 'risk-liability-v2', heroTitle: 'No Business Should Live In Fear\nOf Risk And Legal Liability' }, // (stand-in: Risk & Liability)
  { id: 6, group: 'break', title: 'Break', rest: 'Automation', film: 'meal-rest-breaks-v2', heroTitle: 'Breaks Should Never Be Missed\nTo Avoid Costs & Liability' }, // (stand-in: Meal & Rest Breaks)
  { id: 7, group: 'monitoring', title: 'Monitoring', rest: 'Live', film: 'live-oversight-v2', heroTitle: 'Remotely Monitor Operations\nFrom Anywhere' }, // (stand-in: Live Oversight)
  { id: 8, group: 'knowledge', title: 'Knowledge', rest: 'Continuity', film: 'standardizing-enterprise-v2', heroTitle: 'An Organization’s Knowledge Should Be\nPreserved And Transferred To Everyone' }, // (stand-in: Standardizing Enterprise)
];

// Every film the landing page plays, in order.
export const LANDING_FILM_IDS = CHAPTERS.map((c) => c.film);

// The name of a chapter's section as the page shows it: its first word ('Training').
export const groupName = (id) => GROUPS.find((g) => g.id === id)?.name || id || '';
// Its second word ('Innovation'): shown in the title modes of F2 and F3.
export const groupRest = (id) => GROUPS.find((g) => g.id === id)?.rest || '';

export function formatDuration(minutes) {
  return `${minutes} min`;
}
