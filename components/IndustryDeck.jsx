'use client';

// An industry's uploaded PowerPoint, shown as PowerPoint shows a deck, under the site's navbar
// (/industries/<id> when the admin dashboard has a deck for it: lib/industryUploads.mjs).
//
//   Normal view   the Slides pane at the left (numbered thumbnails, PowerPoint's sections folding),
//                 the slide on the gray canvas, the speaker notes under it (Notes), the status bar
//                 ("Slide 3 of 24", the section, Notes, the views, the zoom slider, Fit)
//   Slide Sorter  every slide in a grid by section; a double-click opens it
//   Slide Show    full screen, black, a click or → / Space / PageDown goes on, ← / PageUp back,
//                 Esc ends; "End of slide show, click to exit." after the last one
//
// The slides are the pictures PowerPoint itself drew (scripts/pptx-export.ps1), so they look exactly
// as in PowerPoint; a slide's videos are played over it where PowerPoint placed them. The wheel goes
// slide to slide while the slide fits (Ctrl + wheel zooms), a swipe does on a phone; ?slide=<n> keeps
// the place on a reload. Styles: `.ppt-*` in app/globals.css.

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

import Navbar from '@/components/Navbar';
import { useT } from '@/lib/i18n/LanguageProvider';

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const ZOOM_MIN = 10;
const ZOOM_MAX = 400;
const NEXT_KEYS = ['ArrowRight', 'ArrowDown', 'PageDown'];
const PREV_KEYS = ['ArrowLeft', 'ArrowUp', 'PageUp'];

function Videos({ videos }) {
  if (!videos?.length) return null;
  return videos.map((v, i) => (
    <video
      key={`${v.src}-${i}`}
      className="ppt-video"
      src={v.src}
      controls
      playsInline
      preload="metadata"
      style={{ left: `${v.x * 100}%`, top: `${v.y * 100}%`, width: `${v.w * 100}%`, height: `${v.h * 100}%` }}
      onClick={(e) => e.stopPropagation()}
      onPointerDown={(e) => e.stopPropagation()}
      onPointerUp={(e) => e.stopPropagation()}
    />
  ));
}

function Slide({ slide, className = '', style, eager = false }) {
  return (
    <div className={`ppt-slide ${className}`} style={style}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={slide.image} alt={slide.title} draggable={false} decoding="async" fetchPriority={eager ? 'high' : 'auto'} />
      <Videos videos={slide.videos} />
    </div>
  );
}

// A horizontal swipe (touch / pen) calls next or prev.
function useSwipe(onNext, onPrev, enabled = true) {
  const start = useRef(null);
  return {
    onPointerDown: (e) => {
      if (!enabled || e.pointerType === 'mouse') return;
      start.current = { x: e.clientX, y: e.clientY, t: Date.now() };
    },
    onPointerUp: (e) => {
      const s = start.current;
      start.current = null;
      if (!s) return;
      const dx = e.clientX - s.x;
      const dy = e.clientY - s.y;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5 && Date.now() - s.t < 900) {
        if (dx < 0) onNext();
        else onPrev();
      }
    },
    onPointerCancel: () => {
      start.current = null;
    },
  };
}

const Icon = {
  prev: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M15 18l-6-6 6-6" />
    </svg>
  ),
  next: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M9 18l6-6-6-6" />
    </svg>
  ),
  chev: (
    <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M7 9h10l-5 7z" />
    </svg>
  ),
  notes: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <rect x="3.5" y="4.5" width="17" height="15" rx="1.5" />
      <path d="M7 9h10M7 12.5h10M7 16h6" />
    </svg>
  ),
  normal: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <rect x="3" y="4.5" width="18" height="15" rx="1.5" />
      <path d="M8.5 4.5v15M4.8 8h2M4.8 11h2M4.8 14h2" />
    </svg>
  ),
  sorter: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <rect x="3.5" y="5" width="7.5" height="6" rx="1" />
      <rect x="13" y="5" width="7.5" height="6" rx="1" />
      <rect x="3.5" y="13" width="7.5" height="6" rx="1" />
      <rect x="13" y="13" width="7.5" height="6" rx="1" />
    </svg>
  ),
  show: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="4" width="18" height="12.5" rx="1.5" />
      <path d="M12 16.5V20M8.5 20h7" />
      <path d="M10.5 7.8v5l4-2.5z" fill="currentColor" stroke="none" />
    </svg>
  ),
  fit: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="6.5" y="8" width="11" height="8" rx="1" />
      <path d="M3 7V3.5h3.5M21 7V3.5h-3.5M3 17v3.5h3.5M21 17v3.5h-3.5" />
    </svg>
  ),
  minus: (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden="true">
      <path d="M5 12h14" />
    </svg>
  ),
  plus: (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden="true">
      <path d="M12 5v14M5 12h14" />
    </svg>
  ),
  close: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  ),
  video: (
    <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M8 5v14l11-7z" />
    </svg>
  ),
};

// Slide Show: full screen, one slide at a time, as PowerPoint presents.
function SlideShow({ slides, start, ratio, onClose }) {
  const t = useT();
  const total = slides.length;
  const root = useRef(null);
  const [i, setI] = useState(start);
  const [chrome, setChrome] = useState(true);
  const iRef = useRef(start);
  const onCloseRef = useRef(onClose);
  const closed = useRef(false);
  const hide = useRef(null);

  useEffect(() => {
    iRef.current = i;
  }, [i]);
  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  const finish = useCallback(() => {
    if (closed.current) return;
    closed.current = true;
    onCloseRef.current(clamp(iRef.current, 0, total - 1));
  }, [total]);

  const exit = useCallback(() => {
    if (document.fullscreenElement) {
      // fullscreenchange (below) then closes the show
      document.exitFullscreen().catch(finish);
    } else finish();
  }, [finish]);

  const next = useCallback(() => setI((x) => Math.min(total, x + 1)), [total]);
  const prev = useCallback(() => setI((x) => Math.max(0, x - 1)), []);

  // Full screen while it is shown; leaving full screen (Esc) ends the show.
  useEffect(() => {
    const el = root.current;
    let wasFull = false;
    const onFs = () => {
      if (document.fullscreenElement === el) wasFull = true;
      else if (wasFull) finish();
    };
    document.addEventListener('fullscreenchange', onFs);
    el?.focus({ preventScroll: true });
    const p = el?.requestFullscreen?.();
    if (p && p.catch) p.catch(() => {});
    return () => {
      document.removeEventListener('fullscreenchange', onFs);
      if (document.fullscreenElement === el) document.exitFullscreen().catch(() => {});
    };
  }, [finish]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.target.closest?.('video')) return;
      const k = e.key;
      if ([...NEXT_KEYS, ' ', 'Enter', 'n', 'N'].includes(k)) {
        e.preventDefault();
        next();
      } else if ([...PREV_KEYS, 'Backspace', 'p', 'P'].includes(k)) {
        e.preventDefault();
        prev();
      } else if (k === 'Home') {
        e.preventDefault();
        setI(0);
      } else if (k === 'End') {
        e.preventDefault();
        setI(total - 1);
      } else if (k === 'Escape') {
        e.preventDefault();
        exit();
      } else return;
      e.stopPropagation();
    };
    window.addEventListener('keydown', onKey, true);
    return () => window.removeEventListener('keydown', onKey, true);
  }, [next, prev, exit, total]);

  // The next slide's picture is fetched ahead.
  useEffect(() => {
    const s = slides[i + 1];
    if (s) {
      const im = new Image();
      im.src = s.image;
    }
  }, [i, slides]);

  // The show's controls (bottom left) and the pointer show while it moves.
  const wake = () => {
    setChrome(true);
    clearTimeout(hide.current);
    hide.current = setTimeout(() => setChrome(false), 2500);
  };
  useEffect(() => {
    hide.current = setTimeout(() => setChrome(false), 2500);
    return () => clearTimeout(hide.current);
  }, []);

  const swipe = useSwipe(next, prev);
  const atEnd = i >= total;

  return (
    <div
      className={`ppt-show${chrome ? ' has-chrome' : ''}`}
      ref={root}
      tabIndex={-1}
      role="dialog"
      aria-modal="true"
      aria-label={t('Slide Show')}
      style={{ '--ppt-ratio': ratio }}
      onPointerMove={wake}
      onClick={() => (atEnd ? exit() : next())}
      {...swipe}
    >
      {atEnd ? (
        <p className="ppt-show-end">{t('End of slide show, click to exit.')}</p>
      ) : (
        <Slide slide={slides[i]} className="ppt-show-slide" eager key={i} />
      )}
      <div className="ppt-show-bar" onClick={(e) => e.stopPropagation()} onPointerUp={(e) => e.stopPropagation()}>
        <button type="button" onClick={prev} disabled={i === 0} aria-label={t('Previous slide')}>
          {Icon.prev}
        </button>
        <span className="ppt-show-count">
          {Math.min(i + 1, total)} / {total}
        </span>
        <button type="button" onClick={next} disabled={atEnd} aria-label={t('Next slide')}>
          {Icon.next}
        </button>
        <button type="button" onClick={exit} aria-label={t('End Show')}>
          {Icon.close}
        </button>
      </div>
    </div>
  );
}

function Thumb({ slide, index, active, onPick, onOpen }) {
  return (
    <li className="ppt-thumb-li">
      <button
        type="button"
        data-n={index}
        className={`ppt-thumb${active ? ' is-active' : ''}`}
        aria-current={active ? 'true' : undefined}
        aria-label={`${index + 1}. ${slide.title}`}
        onClick={() => onPick(index)}
        onDoubleClick={() => onOpen?.(index)}
      >
        <span className="ppt-thumb-num">{index + 1}</span>
        <span className="ppt-thumb-pic">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={slide.thumb || slide.image} alt="" loading="lazy" decoding="async" draggable={false} />
          {slide.videos?.length > 0 && <i className="ppt-thumb-video">{Icon.video}</i>}
        </span>
      </button>
    </li>
  );
}

export default function IndustryDeck({ industry, deck }) {
  const t = useT();
  const slides = deck.slides;
  const total = slides.length;
  const sections = deck.sections;
  const showSections = !(sections.length === 1 && sections[0].auto);
  const ratio = deck.width && deck.height ? deck.width / deck.height : deck.slideWidth && deck.slideHeight ? deck.slideWidth / deck.slideHeight : 16 / 9;
  // PowerPoint's 100 %: the slide's size in points at 96 dpi.
  const base100 = ((deck.slideWidth || 960) * 96) / 72;

  const [cur, setCur] = useState(0);
  const [ready, setReady] = useState(false);
  const [view, setView] = useState('normal');
  const [show, setShow] = useState(null);
  const [notesOpen, setNotesOpen] = useState(false);
  const [zoom, setZoom] = useState(null); // null: fit the slide to the window
  const [collapsed, setCollapsed] = useState(() => new Set());
  const [size, setSize] = useState({ w: 0, h: 0 });
  const stageRef = useRef(null);
  const paneRef = useRef(null);
  const sorterRef = useRef(null);

  const secOf = useMemo(() => {
    const a = new Array(total).fill(0);
    sections.forEach((s, i) => {
      for (let k = s.start; k < s.start + s.count && k < total; k++) a[k] = i;
    });
    return a;
  }, [sections, total]);

  const go = useCallback((n) => setCur(clamp(n, 0, total - 1)), [total]);
  const step = useCallback((d) => setCur((c) => clamp(c + d, 0, total - 1)), [total]);

  // ?slide=<n> (1-based) opens that slide, and follows the slide shown.
  useEffect(() => {
    const raw = Number(new URLSearchParams(window.location.search).get('slide'));
    if (Number.isInteger(raw) && raw >= 1 && raw <= total) setCur(raw - 1);
    setReady(true);
  }, [total]);
  useEffect(() => {
    if (!ready) return;
    const url = new URL(window.location.href);
    url.searchParams.set('slide', String(cur + 1));
    window.history.replaceState(window.history.state, '', url);
  }, [cur, ready]);

  // A slide in a folded section unfolds it (as PowerPoint does).
  useEffect(() => {
    const s = secOf[cur];
    setCollapsed((c) => {
      if (!c.has(s)) return c;
      const n = new Set(c);
      n.delete(s);
      return n;
    });
  }, [cur, secOf]);

  // The slides on either side are fetched ahead.
  useEffect(() => {
    [cur + 1, cur - 1].forEach((i) => {
      if (slides[i]) {
        const im = new Image();
        im.src = slides[i].image;
      }
    });
  }, [cur, slides]);

  // The thumbnail of the slide shown stays in view.
  useEffect(() => {
    const box = view === 'normal' ? paneRef.current : sorterRef.current;
    const el = box?.querySelector(`[data-n="${cur}"]`);
    if (!el) return;
    const b = box.getBoundingClientRect();
    const r = el.getBoundingClientRect();
    if (r.top < b.top || r.bottom > b.bottom || r.left < b.left || r.right > b.right) {
      el.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    }
  }, [cur, view, collapsed]);

  // The canvas' size: what the slide can fit in.
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return undefined;
    const ro = new ResizeObserver(([e]) => {
      const r = e.contentRect;
      setSize((s) => (Math.abs(s.w - r.width) < 0.5 && Math.abs(s.h - r.height) < 0.5 ? s : { w: r.width, h: r.height }));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [view]);

  const pad = size.w < 600 ? 12 : 36;
  const fitW = Math.max(80, Math.min(size.w - 2 * pad, (size.h - 2 * pad) * ratio));
  const fitPct = Math.max(1, Math.round((fitW / base100) * 100));
  const dispW = zoom == null ? fitW : (base100 * zoom) / 100;
  const dispH = dispW / ratio;
  const pct = zoom == null ? fitPct : zoom;

  const zoomRef = useRef(zoom);
  const fitRef = useRef(fitPct);
  useEffect(() => {
    zoomRef.current = zoom;
    fitRef.current = fitPct;
  }, [zoom, fitPct]);

  // The wheel: Ctrl + wheel zooms; while the slide fits, the wheel goes slide to slide.
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return undefined;
    let acc = 0;
    let lock = 0;
    const onWheel = (e) => {
      if (e.ctrlKey || e.metaKey) {
        e.preventDefault();
        const from = zoomRef.current ?? fitRef.current;
        setZoom(clamp(Math.round(from * (e.deltaY < 0 ? 1.1 : 1 / 1.1)), ZOOM_MIN, ZOOM_MAX));
        return;
      }
      if (zoomRef.current != null) return; // zoomed in: the wheel scrolls the slide
      e.preventDefault();
      const now = Date.now();
      if (now < lock) return;
      acc += e.deltaY;
      if (Math.abs(acc) >= 60) {
        step(acc > 0 ? 1 : -1);
        acc = 0;
        lock = now + 380;
      }
    };
    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
  }, [view, step]);

  // The keyboard, as in PowerPoint's Normal view and Slide Sorter.
  useEffect(() => {
    if (show !== null) return undefined;
    const onKey = (e) => {
      if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.target.closest?.('input, textarea, select, video, [contenteditable="true"]')) return;
      const k = e.key;
      if (NEXT_KEYS.includes(k)) step(1);
      else if (PREV_KEYS.includes(k)) step(-1);
      else if (k === 'Home') go(0);
      else if (k === 'End') go(total - 1);
      else if (k === 'Enter' && view === 'sorter') setView('normal');
      else return;
      e.preventDefault();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [show, total, view, go, step]);

  const endShow = useCallback((idx) => {
    setShow(null);
    setCur(idx);
  }, []);

  const toggleSec = (i) =>
    setCollapsed((c) => {
      const n = new Set(c);
      if (n.has(i)) n.delete(i);
      else n.add(i);
      return n;
    });

  // The navbar's dropdown: the sections, each with its slides.
  const chapters = useMemo(
    () =>
      sections.map((sec, i) => ({
        id: i,
        title: sec.name,
        items: slides.slice(sec.start, sec.start + sec.count).map((s, k) => ({ id: sec.start + k, title: `${sec.start + k + 1}. ${s.title}` })),
      })),
    [sections, slides]
  );

  const swipe = useSwipe(() => step(1), () => step(-1), zoom == null);
  const slide = slides[cur];
  const sec = sections[secOf[cur]];

  const thumbsOf = (s, si, onOpen) => (
    <ol className={`ppt-thumbs${collapsed.has(si) ? ' is-collapsed' : ''}`}>
      {slides.slice(s.start, s.start + s.count).map((sl, k) => (
        <Thumb key={s.start + k} slide={sl} index={s.start + k} active={s.start + k === cur} onPick={go} onOpen={onOpen} />
      ))}
    </ol>
  );

  const secHead = (s, si) => (
    <button type="button" className="ppt-sec-head" aria-expanded={!collapsed.has(si)} onClick={() => toggleSec(si)}>
      <span className={`ppt-sec-chev${collapsed.has(si) ? ' is-collapsed' : ''}`}>{Icon.chev}</span>
      <span className="ppt-sec-name">{t(s.name)}</span>
      {collapsed.has(si) && <span className="ppt-sec-count">({s.count})</span>}
    </button>
  );

  return (
    <>
      <Navbar
        chapters={chapters}
        activeId={secOf[cur]}
        onSelect={(i) => go(sections[i]?.start ?? 0)}
        onSelectItem={(id) => {
          setView('normal');
          go(id);
        }}
        activeItemId={cur}
        backTo={{ href: '/#use-cases', label: industry.name }}
      />

      <div className={`ppt is-${view}`} style={{ '--ppt-ratio': ratio }}>
        <div className="ppt-body">
          {view === 'normal' ? (
            <>
              <aside className="ppt-pane" ref={paneRef} aria-label={t('Slides')}>
                {sections.map((s, si) => (
                  <div className="ppt-sec" key={si}>
                    {showSections && secHead(s, si)}
                    {thumbsOf(s, si)}
                  </div>
                ))}
              </aside>

              <div className="ppt-main">
                <main className={`ppt-stage${zoom == null ? '' : ' is-zoomed'}`} ref={stageRef} aria-label={t('Slide')} {...swipe}>
                  <div
                    className="ppt-canvas"
                    style={{ width: Math.max(size.w, dispW + 2 * pad), height: Math.max(size.h, dispH + 2 * pad) }}
                  >
                    {size.w > 0 && <Slide slide={slide} key={cur} eager style={{ width: dispW, height: dispH }} />}
                  </div>
                </main>
                {notesOpen && (
                  <section className="ppt-notes" aria-label={t('Notes')}>
                    {slide.notes ? <p>{slide.notes}</p> : <p className="is-empty">{t('No notes on this slide.')}</p>}
                  </section>
                )}
              </div>
            </>
          ) : (
            <main className="ppt-sorter" ref={sorterRef} aria-label={t('Slide Sorter')}>
              {sections.map((s, si) => (
                <div className="ppt-sec" key={si}>
                  {showSections && secHead(s, si)}
                  {thumbsOf(s, si, (n) => {
                    go(n);
                    setView('normal');
                  })}
                </div>
              ))}
            </main>
          )}
        </div>

        <footer className="ppt-status">
          <button type="button" className="ppt-st-btn ppt-st-nav" onClick={() => step(-1)} disabled={cur === 0} aria-label={t('Previous slide')}>
            {Icon.prev}
          </button>
          <span className="ppt-st-text">
            {t('Slide')} {cur + 1} {t('of')} {total}
          </span>
          <button type="button" className="ppt-st-btn ppt-st-nav" onClick={() => step(1)} disabled={cur === total - 1} aria-label={t('Next slide')}>
            {Icon.next}
          </button>
          {showSections && sec && <span className="ppt-st-text ppt-st-sec">{t(sec.name)}</span>}
          <span className="ppt-st-gap" />
          {view === 'normal' && (
            <button
              type="button"
              className={`ppt-st-btn ppt-st-label${notesOpen ? ' is-on' : ''}`}
              aria-pressed={notesOpen}
              onClick={() => setNotesOpen((o) => !o)}
            >
              {Icon.notes} {t('Notes')}
            </button>
          )}
          <span className="ppt-st-views">
            <button type="button" className={`ppt-st-btn${view === 'normal' ? ' is-on' : ''}`} aria-pressed={view === 'normal'} title={t('Normal')} aria-label={t('Normal')} onClick={() => setView('normal')}>
              {Icon.normal}
            </button>
            <button type="button" className={`ppt-st-btn${view === 'sorter' ? ' is-on' : ''}`} aria-pressed={view === 'sorter'} title={t('Slide Sorter')} aria-label={t('Slide Sorter')} onClick={() => setView('sorter')}>
              {Icon.sorter}
            </button>
            <button type="button" className="ppt-st-btn ppt-st-play" title={t('Slide Show')} aria-label={t('Slide Show')} onClick={() => setShow(cur)}>
              {Icon.show}
            </button>
          </span>
          {view === 'normal' && (
            <span className="ppt-st-zoom">
              <button type="button" className="ppt-st-btn" aria-label={t('Zoom out')} onClick={() => setZoom(clamp(pct - 10, ZOOM_MIN, ZOOM_MAX))}>
                {Icon.minus}
              </button>
              <input
                type="range"
                className="ppt-st-range"
                min={ZOOM_MIN}
                max={ZOOM_MAX}
                value={pct}
                aria-label={t('Zoom')}
                onChange={(e) => setZoom(Number(e.target.value))}
              />
              <button type="button" className="ppt-st-btn" aria-label={t('Zoom in')} onClick={() => setZoom(clamp(pct + 10, ZOOM_MIN, ZOOM_MAX))}>
                {Icon.plus}
              </button>
              <span className="ppt-st-pct">{pct}%</span>
              <button
                type="button"
                className={`ppt-st-btn${zoom == null ? ' is-on' : ''}`}
                title={t('Fit slide to current window')}
                aria-label={t('Fit slide to current window')}
                onClick={() => setZoom(null)}
              >
                {Icon.fit}
              </button>
            </span>
          )}
        </footer>
      </div>

      {show !== null && <SlideShow slides={slides} start={show} ratio={ratio} onClose={endShow} />}
    </>
  );
}
