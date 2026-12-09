'use client';

import Link from 'next/link';

import { INDUSTRY_LIST } from '@/lib/industryDecks';
import { useT } from '@/lib/i18n/LanguageProvider';

/*
 * Grid of industry cards: the industry's picture with its name under it and a blue arrow.
 * Data comes from lib/industryDecks (generated from the Taskmaverick Supabase content). Used on
 * the reel's home page (ReelMedia `HomeIndustries`) and in the landing's Use Cases section.
 * Styles: app/globals.css `.ind-grid`, `.ind-card*` (on the reel's home page `.dreel .home-ind`:
 * a big name under a smaller picture).
 * The cards are NOT links for now (the user, 2026-12-08: the industry pages are not on the live
 * site, proxy.js and .vercelignore): `linked` makes each one a link to `/industries/<id>` again.
 * (The user, 2026-12-08: "revert to industry chips we had before", after a redesign that day.)
 */
// On the reel's desktop home page there is room for MORE industries (the user, 2026-12-08: "give me
// more space to add more industries"): a card is a quarter of the width, the rows as even as
// possible with at most four in a row (9 → 3 + 3 + 3, 10 → 4 + 4 + 2, 12 → 4 + 4 + 4), each row
// centred, and the page's height shared as if there were at least three rows: 12 fit at this size,
// past that the rows get shorter. `--ind-per` / `--ind-rows` are read by `.dreel .home-ind .ind-grid`.
const PER_ROW = 4;
const ROOM_ROWS = 3;
function layoutOf(n) {
  const rows = Math.max(1, Math.ceil(n / PER_ROW));
  return { '--ind-per': Math.ceil(n / rows), '--ind-rows': Math.max(ROOM_ROWS, rows) };
}

export default function IndustryGrid({ linked = false }) {
  const t = useT();
  return (
    <div className="ind-grid" style={layoutOf(INDUSTRY_LIST.length)}>
      {INDUSTRY_LIST.map((ind) => {
        const inner = (
          <>
            <span className="ind-card-media">
              {ind.image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={ind.image} alt="" loading="lazy" />
              ) : (
                <span className="ind-card-media-fallback" aria-hidden="true" />
              )}
            </span>
            <span className="ind-card-body">
              <span className="ind-card-name">{t(ind.name)}</span>
              <span className="ind-card-meta">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </span>
            </span>
          </>
        );
        return linked ? (
          <Link key={ind.id} href={`/industries/${ind.id}`} className="ind-card">{inner}</Link>
        ) : (
          <div key={ind.id} className="ind-card">{inner}</div>
        );
      })}
    </div>
  );
}
