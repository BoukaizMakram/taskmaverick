import { notFound } from 'next/navigation';

import AdminIndustries from '@/components/AdminIndustries';
import { INDUSTRY_DECKS, INDUSTRY_ORDER } from '@/lib/industryDecks';
import { deckSummary, readDeck } from '@/lib/industryUploads.mjs';

export const metadata = {
  title: 'Industries · Admin · Taskmaverick',
  robots: { index: false, follow: false },
};

export const dynamic = 'force-dynamic';

// Local-only admin: every industry with its slides, and an "Upload PowerPoint" that replaces them
// (see lib/industryUploads.mjs). Hidden (404) in production like /admin, since it has no auth.
export default function AdminIndustriesPage() {
  if (process.env.NODE_ENV === 'production') notFound();
  const industries = INDUSTRY_ORDER.map((id) => {
    const d = INDUSTRY_DECKS[id];
    return {
      id,
      name: d.name,
      image: d.image || null,
      // The generated content (what shows when no PowerPoint is uploaded).
      original: d.sections.map((sec) => ({
        id: sec.id,
        name: sec.name,
        slides: sec.slides.map((s) => ({
          title: s.title || '',
          picture: s.media?.type === 'image' ? s.media.src : sec.thumb || null,
          video: s.media?.type === 'video',
        })),
      })),
      deck: deckSummary(readDeck(id)),
    };
  });
  return <AdminIndustries industries={industries} />;
}
