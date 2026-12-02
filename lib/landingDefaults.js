// Default (seed) content for the editable landing page. This is the schema the
// admin dashboard edits and the shape the landing renders. Saved edits live in
// content/landing.local.json (git-ignored) and override these defaults.

import { CHAPTERS, PHILOSOPHY } from './chapters';
import { LANDING_OUTLINE } from './landingOutline';

// Icon names understood by <BadgeIcon> (components/HeroVideo.jsx).
export const BADGE_ICONS = [
  'book',
  'camera',
  'chart',
  'check',
  'clock',
  'compass',
  'graduation',
  'shield',
  'star',
  'users',
];

// Fallback badges for chapters that ship without their own (kept in sync with
// BADGES in components/HeroVideo.jsx so every chapter has editable badges).
export const DEFAULT_BADGES = [
  { icon: 'users', title: 'Automated Guidance', sub: 'Teams Are Guided To Take Initiatives On Their Own' },
  { icon: 'check', title: 'Automated Training', sub: 'Critical Training Is Automatically Repeated For Emphasis' },
  { icon: 'shield', title: 'Automated Risk Detection', sub: 'HR Violations Are Automatically Detected & Resolved' },
  { icon: 'chart', title: 'Optimized Workload', sub: 'Work Distribution Is Automatically Optimized' },
];

// The shape's version. Saved content (content/landing.local.json) made for another
// version describes a page that no longer exists (version 1: the 27 chapters of
// Operations, Training, Risk and Knowledge), so it is ignored and the defaults are
// served instead (app/api/landing-content/route.js); the saved file is left as it is.
// (Version 4, 2026-11-27: the eight sections of the narration's "Landing Summary",
// ONE video each, no subsections, the industries on the home page: lib/chapters.js.
// Version 3, the same day, listed our 27 films under those sections; version 2 was
// the introduction film, then Training and Operations, five films each.)
export const LANDING_VERSION = 4;

export const DEFAULT_LANDING = {
  version: LANDING_VERSION,
  // Home / intro reel page (before the chapters). Editable like the chapters.
  philosophy: {
    heroTitle: PHILOSOPHY.heroTitle || '',
    badges: (PHILOSOPHY.badges || []).map((b) => ({ icon: b.icon, title: b.title, sub: b.sub })),
  },
  useCases: {
    kicker: 'Use Cases By Industry',
    sub: 'Taskmaverick works across every industry. Here are just a few examples.',
    h2: 'Endless applications, one for every industry.',
    lead: 'See how teams in every industry put Taskmaverick to work. Open an industry for a slide-by-slide walkthrough of the everyday missions it runs.',
  },
  cta: {
    h2: 'See it for yourself.',
    p: 'Anybody who has seen Taskmaverick says they have never seen anything like how it comes together. Watch the walkthrough above, or reach out for a personalized demo.',
    primary: 'Watch the walkthrough',
    secondary: 'Contact sales',
  },
  chapters: CHAPTERS.map((c) => ({
    id: c.id,
    group: c.group || '',
    title: c.title || '',
    rest: c.rest || '', // its section's second word ('Innovation'): shown in the title modes of F2 and F3
    heroTitle: c.heroTitle || '',
    film: c.film || '', // the Remotion film the page plays (lib/chapters.js)
    cover: c.cover || '',
    src: c.src || '', // a video file of the chapter's own: it plays instead of the film (components/ReelMedia.jsx)
    badges: (c.badges && c.badges.length ? c.badges : DEFAULT_BADGES).map((b) => ({
      icon: b.icon,
      title: b.title,
      sub: b.sub,
    })),
  })),
  // (`rest`: a section's second word, shown in the title modes of F2 and F3: components/LandingToc.jsx)
  outline: LANDING_OUTLINE.map((s) => ({ id: s.id, name: s.name, rest: s.rest || '', items: [...s.items] })),
};

// One reel page per outline item — real chapters first, then duplicates (cycled)
// to cover the remaining items. Ids are sequential so item N maps to id N+1.
export function buildLandingChapters(chapters = [], outline = []) {
  const base = chapters.length ? chapters : [{ id: 1 }];
  const count = outline.reduce((n, s) => n + (s.items?.length || 0), 0) || base.length;
  return Array.from({ length: count }, (_, i) => ({
    ...base[i % base.length],
    id: i + 1,
    baseIndex: i % base.length,
  }));
}
