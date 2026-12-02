'use client';

// Full index of every industry / section / slide, shown on the /industries hub.
// Split into a client component so it can translate the (generated) deck content
// via the language hook; the route file stays a server component for metadata.
import Link from 'next/link';

import IndustryToc from '@/components/IndustryToc';
import { INDUSTRY_ORDER, INDUSTRY_DECKS } from '@/lib/industryDecks';
import { useT } from '@/lib/i18n/LanguageProvider';

const stripHtml = (s = '') =>
  s
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/\s+/g, ' ')
    .trim();

const ArrowIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

// `overrides`: {[id]: deck content} for the industries whose slides are an uploaded PowerPoint
// (lib/industryUploads.mjs deckOverrides, read by the server page): they list the deck's slides.
export default function IndustriesIndex({ overrides = {} }) {
  const t = useT();
  const deckOf = (id) => overrides[id] || INDUSTRY_DECKS[id];
  const groups = INDUSTRY_ORDER.map((id) => {
    const d = deckOf(id);
    return { id, name: d.name, sections: d.sections.map((s) => ({ id: s.id, name: s.name })) };
  });

  return (
    <div className="itoc">
      <header className="itoc-hero">
        <h1 className="itoc-kicker-title">{t('Use Cases By Industry')}</h1>
      </header>

      <div className="itoc-layout">
        <IndustryToc groups={groups} />

        <div className="itoc-content">
          {INDUSTRY_ORDER.map((id) => {
            const d = deckOf(id);
            const slideCount = d.sections.reduce((n, s) => n + s.slides.length, 0);
            return (
              <section key={id} id={id} className="itoc-industry">
                <div className="itoc-ind-head">
                  {d.image ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img className="itoc-ind-thumb" src={d.image} alt="" loading="lazy" />
                  ) : null}
                  <div className="itoc-ind-heading">
                    <h2>{t(d.name)}</h2>
                    <p className="itoc-ind-meta">
                      {d.sections.length} {t('sections')} · {slideCount} {t('slides')}
                    </p>
                  </div>
                  <Link href={`/industries/${id}`} className="itoc-open">
                    {t('Open walkthrough')} <ArrowIcon />
                  </Link>
                </div>

                <div className="itoc-sections">
                  {d.sections.map((sec) => (
                    <div key={sec.id} id={sec.id} className="itoc-section">
                      <h3 className="itoc-sec-name">{t(sec.name)}</h3>
                      <ol className="itoc-slides">
                        {sec.slides.map((sl, i) => {
                          const text = stripHtml(t(sl.text));
                          return (
                            <li key={i} className="itoc-slide">
                              <span className="itoc-slide-main">
                                <span className="itoc-slide-title">{t(sl.title)}</span>
                                {text ? <span className="itoc-slide-text">{text}</span> : null}
                              </span>
                            </li>
                          );
                        })}
                      </ol>
                    </div>
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      </div>
    </div>
  );
}
