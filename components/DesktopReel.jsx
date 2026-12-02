'use client';

// ---------------------------------------------------------------------------
// DesktopReel — the desktop hero as a snap-scroll chapter reel (same idea as
// MobileReel, but keeping the desktop layout: a heading, the centered video
// (as big as the page allows: no badges under it since 2026-11-25) and "Use
// Cases by Industry"). The first page is the HOME page, the industries (the
// user, 2026-11-27: "put in home industries instead of the introduction video"),
// then one page per film, section after section
// (lib/chapters.js; `films`: what the server read for each, lib/landingFilmData.mjs).
// A film that ends goes on to the next one (`nextOf`, components/LandingFilm.jsx).
// Scrolling snaps chapter to chapter; past the last chapter it flows into the
// Use Cases section (no snap). The outline sidebar drives it (selecting scrolls
// the reel), and the reel keeps it in sync as you scroll. Shown only > 900px.
// ---------------------------------------------------------------------------

import { useEffect, useMemo, useRef } from 'react';

import { smoothScrollTo } from '@/lib/smoothScroll';
import CornerPlay from '@/components/CornerPlay';
import ReelMedia, { HomeIndustries, ReelHead, groupPlaces, nextOf } from '@/components/ReelMedia';
import IndustryGrid from '@/components/IndustryGrid';
import { useT } from '@/lib/i18n/LanguageProvider';
import { EditVideoButton } from '@/components/InlineEdit';

// `useCases`: the Use Cases section's words ({kicker, sub}), the home page's heading.
export default function DesktopReel({ chapters = [], useCases, films, activeId, onSelect, onIndustries, src, poster }) {
  const t = useT();
  const places = useMemo(() => groupPlaces(chapters), [chapters]);
  const nexts = useMemo(() => nextOf(chapters), [chapters]); // (the video after each one: a film that ends goes on to it)
  const wrapRef = useRef(null);
  const pages = useRef({});
  const visibleId = useRef(activeId);

  // Keep the navbar dropdown in sync with whichever page is snapped. The reel
  // now scrolls with the window (one scrollbar for the whole page), so observe
  // against the viewport rather than an inner scroll container.
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        let best = null;
        for (const e of entries) {
          if (e.isIntersecting && (!best || e.intersectionRatio > best.intersectionRatio)) best = e;
        }
        if (best && best.intersectionRatio >= 0.5) {
          const raw = best.target.dataset.id;
          const id = raw === 'philosophy' ? 'philosophy' : Number(raw);
          if (id) {
            visibleId.current = id;
            onSelect?.(id);
          }
          // Mark the most-visible page so any reveal animates in;
          // clearing it on the others lets them re-animate when scrolled back to.
          Object.values(pages.current).forEach((el) => {
            if (el) el.classList.toggle('is-in-view', el === best.target);
          });
        }
      },
      { threshold: [0.5, 0.75, 1] }
    );
    Object.values(pages.current).forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, [chapters, onSelect]);

  // Navbar-driven selection: scroll the window to the chosen chapter. (Skip when
  // the change came from the observer above — the page is already in view.)
  // scroll-padding-top on <html> keeps the landing below the sticky nav.
  useEffect(() => {
    if (window.matchMedia('(max-width: 900px)').matches) return;
    if (activeId === visibleId.current) return;
    const el = pages.current[activeId];
    // Jump straight to the chosen page — no animated scroll racing past every
    // chapter in between (the reel snaps hard between pages anyway).
    if (el) smoothScrollTo(el, { instant: true });
  }, [activeId]);

  // Desktop: the reel hard-flips chapter-to-chapter (mandatory scroll-snap), but
  // once the Use Cases section reaches the nav line the whole page below it
  // (industries, CTA, footer) must scroll FREELY — no snap trap, and no awkward
  // half-snap on the reel→Use Cases boundary. Toggle a class on <html> that
  // turns scroll-snap off while Use Cases (or anything after it) is at the top.
  useEffect(() => {
    if (window.matchMedia('(max-width: 900px)').matches) return;
    const root = document.documentElement;
    const navH = parseInt(getComputedStyle(root).getPropertyValue('--nav-h'), 10) || 64;
    const update = () => {
      // While the page is restoring back into Use Cases (nav-back from an
      // industry), Landing owns is-free-scroll — don't fight it as the section
      // top drifts during layout settle, or snap re-engages and half-covers it.
      if (root.classList.contains('lp-restoring')) return;
      const uc = document.getElementById('use-cases');
      if (!uc) return;
      // Free-scroll once the Use Cases top has scrolled up to (or past) the nav.
      const free = uc.getBoundingClientRect().top <= navH + 2;
      root.classList.toggle('is-free-scroll', free);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
      root.classList.remove('is-free-scroll');
    };
  }, []);

  return (
    <div className="dreel-wrap" ref={wrapRef}>
      <div className="dreel">
        {/* Home page: the industries (the cases by industry), before the sections. */}
        <section
          className="dreel-page dreel-page--home"
          id="dchapter-philosophy"
          data-id="philosophy"
          ref={(el) => {
            pages.current.philosophy = el;
          }}
        >
          <div className="stage-inner">
            <HomeIndustries kicker={t(useCases?.kicker || 'Use Cases By Industry')} sub={t(useCases?.sub || '')}>
              <IndustryGrid />
            </HomeIndustries>
          </div>
        </section>
        {chapters.map((c) => (
          <section
            className="dreel-page"
            key={c.id}
            id={`dchapter-${c.id}`}
            data-id={c.id}
            ref={(el) => {
              pages.current[c.id] = el;
            }}
          >
            <div className="stage-inner">
              <ReelHead chapter={c} {...places[c.id]} />
              <div className="video-frame-wrap">
                <div className="video-frame">
                  <ReelMedia
                    chapter={c}
                    film={films?.[c.film]}
                    next={nexts[c.id]}
                    src={src}
                    poster={poster}
                    editPath={['chapters', c.baseIndex, 'heroTitle']}
                    bgPath={['chapters', c.baseIndex, 'bg']}
                  />
                </div>
                <CornerPlay />
                <EditVideoButton path={['chapters', c.baseIndex, 'src']} />
              </div>

              <a
                className="stage-uc"
                href="#use-cases"
                onClick={(e) => {
                  e.preventDefault();
                  onIndustries?.();
                }}
              >
                <span>{t('Cases')} <span className="uc-by">{t('by')}</span> {t('Industry')}</span>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M12 5v14M5 12l7 7 7-7" />
                </svg>
              </a>
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
