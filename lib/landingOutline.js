// Outline shown in the landing page navigation (see LandingToc): one section per
// section of the narration's "Landing Summary" (lib/chapters.js `GROUPS`), each
// listing its films. Made from the chapters themselves, so an item always maps,
// in order, to a reel chapter and the two never drift apart.
// A section's `name` is its first word ('Training'), `rest` its second
// ('Innovation'): the page shows the first, and both in the title modes of F2 and
// F3 (components/LandingToc.jsx).

import { CHAPTERS, GROUPS } from './chapters';

export const LANDING_OUTLINE = GROUPS.map((g) => ({
  id: g.id,
  name: g.name,
  rest: g.rest || '',
  items: CHAPTERS.filter((c) => c.group === g.id).map((c) => c.title),
}));
