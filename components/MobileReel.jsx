'use client';

// ---------------------------------------------------------------------------
// MobileReel — the mobile landing hero as a TikTok-style vertical pager.
// The home page first (the industries: the user, 2026-11-27), then one full-screen
// page per film, section after section (a heading and the video, as big as the
// page allows; lib/chapters.js),
// vertical scroll-snap so each swipe moves one page. A persistent chapter
// selector stays pinned at the top: it updates as you swipe (Intersection
// Observer) and jumps to a page (or to the Use Cases section) when changed.
// Shown only <=900px; desktop keeps the two-column hero.
// ---------------------------------------------------------------------------

import { useEffect, useMemo, useRef, useState } from 'react';

import CornerPlay from '@/components/CornerPlay';
import ReelMedia, { HomeIndustries, ReelHead, groupPlaces, nextOf } from '@/components/ReelMedia';
import IndustryGrid from '@/components/IndustryGrid';
import { useT } from '@/lib/i18n/LanguageProvider';

export default function MobileReel({
  chapters = [],
  useCases, // the Use Cases section's words ({kicker, sub}): the home page's heading
  films,
  activeId,
  onSelect,
  atUseCases = false,
  onIndustries,
  onExitUseCases,
  src,
  poster,
}) {
  const t = useT();
  const places = useMemo(() => groupPlaces(chapters), [chapters]);
  const nexts = useMemo(() => nextOf(chapters), [chapters]); // (the video after each one: a film that ends goes on to it)
  const reelRef = useRef(null);
  const pages = useRef({});
  const [menuOpen, setMenuOpen] = useState(false);
  const pad = (n) => String(n).padStart(2, '0');

  // Alt+2 vertically centers the active reel page's content (mobile); Alt+1
  // reverts to the default top alignment. Toggles a class on <html>.
  useEffect(() => {
    const onKey = (e) => {
      if (!e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
      if (e.key === '2' || e.code === 'Digit2') {
        e.preventDefault();
        document.documentElement.classList.add('reel-vcenter');
      } else if (e.key === '1' || e.code === 'Digit1') {
        e.preventDefault();
        document.documentElement.classList.remove('reel-vcenter');
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  // F4 toggles the full-video reel (the user, 2026-11-25): on every reel page the
  // film fills the whole page on its own dark color, with no heading and no
  // "Cases by Industry" link (`reel-full` on <html>; the styles are mobile-only,
  // app/globals.css). Remembered across reloads; F4 again goes back.
  // (It was F2 until 2026-11-27, when the user gave F2 and F3 to the section
  // titles' two other ways: components/LandingToc.jsx `useTitleModes`.)
  useEffect(() => {
    const root = document.documentElement;
    const KEY = 'tm:reel-full';
    try {
      if (window.localStorage.getItem(KEY) === '1') root.classList.add('reel-full');
    } catch {}
    const onKey = (e) => {
      if (e.key !== 'F4' || e.ctrlKey || e.altKey || e.metaKey || e.shiftKey) return;
      if (e.target.closest?.('input, textarea, select, [contenteditable="true"]')) return;
      e.preventDefault();
      const on = root.classList.toggle('reel-full');
      try {
        window.localStorage.setItem(KEY, on ? '1' : '0');
      } catch {}
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      root.classList.remove('reel-full');
    };
  }, []);

  // Back-up button: clear the industries state and scroll back to the chapter
  // we left. Everything lives in the one window scroll now, so a plain
  // scrollIntoView (honouring scroll-padding-top) lands it below nav + selector.
  const goBackToChapter = () => {
    onExitUseCases?.();
    pages.current[activeId]?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  // Keep the selector in sync with whichever page is in view. The reel now
  // scrolls with the window (one scrollable area), so observe the viewport.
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
          if (id) onSelect?.(id);
          // Mark the most-visible page so it animates in; clearing the
          // others lets them re-animate when swiped back to.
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

  const onPick = (v) => {
    if (v === 'use-cases') {
      document.getElementById('use-cases')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }
    onSelect?.(Number(v));
    pages.current[v]?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const idx = chapters.findIndex((c) => c.id === activeId);
  const activeTitle = t(chapters[idx]?.title || chapters[0]?.title || '');

  const pick = (v) => {
    setMenuOpen(false);
    onPick(v);
  };

  return (
    <div className="reel-wrap">
      {/* persistent chapter selector */}
      <div className="reel-bar">
        <div className={`stage-chapters${atUseCases ? ' is-back' : ''}`}>
          <button
            type="button"
            className="stage-chapters-select"
            aria-haspopup={atUseCases ? undefined : 'listbox'}
            aria-expanded={atUseCases ? undefined : menuOpen}
            aria-label={atUseCases ? `Back to ${activeTitle}` : undefined}
            onClick={() => {
              if (atUseCases) {
                goBackToChapter();
                return;
              }
              setMenuOpen((o) => !o);
            }}
          >
            {activeTitle}
          </button>
          <span className={`stage-chapters-chev${menuOpen || atUseCases ? ' is-open' : ''}`} aria-hidden="true">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 9l6 6 6-6" />
            </svg>
          </span>
        </div>
      </div>

      {/* full-page dropdown menu */}
      {menuOpen && !atUseCases && (
        <div className="ch-menu" role="listbox" aria-label="Jump to a section">
            {chapters.map((c, i) => (
              <button
                key={c.id}
                type="button"
                role="option"
                aria-selected={c.id === activeId}
                className={`ch-menu-item${c.id === activeId ? ' is-active' : ''}`}
                onClick={() => pick(String(c.id))}
              >
                <span className="ch-menu-title">{t(c.title)}</span>
                <span className="ch-menu-num">{pad(i + 1)}</span>
              </button>
            ))}
            <button
              type="button"
              className="ch-menu-item ch-menu-item--featured"
              onClick={() => {
                setMenuOpen(false);
                onIndustries?.();
              }}
            >
              <span className="ch-menu-title">{t('Cases')} <span className="uc-by">{t('by')}</span> {t('Industry')}</span>
              <svg className="ch-menu-arrow" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M12 5v14M5 12l7 7 7-7" />
              </svg>
            </button>
        </div>
      )}

      {/* one snap page per chapter */}
      <div className="reel" ref={reelRef}>
        {/* Home page: the industries (the cases by industry), before the sections. */}
        <section className="reel-page reel-page--home" data-id="philosophy" ref={(el) => (pages.current.philosophy = el)}>
          <HomeIndustries kicker={t(useCases?.kicker || 'Use Cases By Industry')} sub={t(useCases?.sub || '')}>
            <IndustryGrid />
          </HomeIndustries>
        </section>
        {chapters.map((c) => (
          <section
            className="reel-page"
            key={c.id}
            data-id={c.id}
            ref={(el) => {
              pages.current[c.id] = el;
            }}
          >
            {/* Every page reads like the hero: its heading, the centered video
                with the corner Play button (no badges under it: the frame takes the room). */}
            <ReelHead chapter={c} {...places[c.id]} />
            <div className="reel-media video-frame-wrap">
              <div className="video-frame">
                <ReelMedia chapter={c} film={films?.[c.film]} next={nexts[c.id]} src={src} poster={poster} />
              </div>
              <CornerPlay />
            </div>

            <a
              className="stage-uc reel-uc"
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
          </section>
        ))}
      </div>
    </div>
  );
}
