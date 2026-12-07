'use client';

// Landing-page outline navigation, mirroring the industry reel:
//   • Desktop (>900px): a right-hand sidebar (.ireel-toc) of sections.
//   • Mobile (<=900px): a pinned selector (.ireel-bar) opening a full-page menu.
// Every section shows a 2-item PREVIEW by default; the section the user clicks
// expands fully (the others fall back to their 2-item preview).
// Each item maps, in order, to a reel chapter — clicking one scrolls the reel
// to that chapter (Placeholder A → chapter 1, B → chapter 2, …).

import { useEffect, useMemo, useRef, useState } from 'react';

import { useT } from '@/lib/i18n/LanguageProvider';
import { useEdit, EditText } from '@/components/InlineEdit';
import { requestPause, requestPlay, usePlayingId } from '@/lib/landingPlayback';

// THE SECTION TITLES' THREE WAYS (the user, 2026-11-27: "make sure to put just the first word like
// training instead of training inovation, and give me two other variation where if I press F2 it
// shows first word bold title as we have it now, but second word regular. and F3 to show me both
// words as a normal title"; written, NOT tested). A section has two words (lib/chapters.js
// `GROUPS`: `name`, `rest`):
//   as it is    the first word alone, bold: "Training"
//   F2          the first word bold, the second regular: "Training Innovation"
//   F3          both words as the title: "Training Innovation", all bold
// The key again goes back to the first word alone. A class on <html> (`lp-title-2`, `lp-title-3`:
// app/globals.css, `.lp-sec-rest`), so the outline, the mobile selector and the heading over each
// video change together; remembered across reloads.
function useTitleModes() {
  useEffect(() => {
    const root = document.documentElement;
    const KEY = 'tm:lp-title';
    const modeNow = () => (root.classList.contains('lp-title-2') ? 2 : root.classList.contains('lp-title-3') ? 3 : 1);
    const set = (mode) => {
      root.classList.toggle('lp-title-2', mode === 2);
      root.classList.toggle('lp-title-3', mode === 3);
      try {
        window.localStorage.setItem(KEY, String(mode));
      } catch {}
    };
    try {
      const kept = Number(window.localStorage.getItem(KEY));
      if (kept === 2 || kept === 3) set(kept);
    } catch {}
    const onKey = (e) => {
      if ((e.key !== 'F2' && e.key !== 'F3') || e.ctrlKey || e.altKey || e.metaKey || e.shiftKey) return;
      if (e.target.closest?.('input, textarea, select, [contenteditable="true"]')) return;
      e.preventDefault(); // (F3 is the browser's "find next")
      const want = e.key === 'F2' ? 2 : 3;
      set(modeNow() === want ? 1 : want);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      root.classList.remove('lp-title-2', 'lp-title-3');
    };
  }, []);
}

// A section's name as the page writes it: its first word, and its second in a span that only the
// title modes of F2 and F3 show.
function SectionName({ sec, t }) {
  return (
    <>
      {t(sec.name)}
      {sec.rest ? <span className="lp-sec-rest"> {t(sec.rest)}</span> : null}
    </>
  );
}

// THE PLAY BUTTON AT THE BEGINNING OF A SUBSECTION (the user, 2026-11-27: "place a blue circle play
// button in the beginning of each subsection and turns red pause button on click and plays video
// automatically"; written, NOT tested): a blue circle with a white triangle; a press goes to that
// video and plays it (lib/landingPlayback.js: the page jumps there, the film loads and starts by
// itself); while that video plays the button is a red circle with the pause bars, and a press holds it.
function ItemPlay({ id, title, playing, onPlay, t }) {
  return (
    <button
      type="button"
      className={`lp-play${playing ? ' is-playing' : ''}`}
      disabled={id == null}
      aria-label={`${playing ? t('Pause') : t('Play')}: ${t(title)}`}
      aria-pressed={playing}
      onClick={(e) => {
        e.stopPropagation();
        if (playing) requestPause(id);
        else onPlay(id);
      }}
    >
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        {playing ? <path d="M7 5h3.6v14H7zM13.4 5H17v14h-3.6z" /> : <path d="M8.5 5.6v12.8c0 .8.9 1.3 1.6.8l9.3-6.4a1 1 0 0 0 0-1.6L10.1 4.8c-.7-.5-1.6 0-1.6.8z" />}
      </svg>
    </button>
  );
}

const TOC_W_COOKIE = 'lpTocW';
const TOC_W_MIN = 240;
const TOC_W_MAX = 560;

function readCookie(name) {
  const m = document.cookie.match(new RegExp('(?:^|; )' + name + '=([^;]*)'));
  return m ? decodeURIComponent(m[1]) : null;
}
function writeCookie(name, value) {
  const exp = new Date();
  exp.setTime(exp.getTime() + 365 * 24 * 60 * 60 * 1000);
  document.cookie = `${name}=${encodeURIComponent(value)};expires=${exp.toUTCString()};path=/;samesite=lax`;
}

// Drag the sidebar's left edge to resize it. Writes --lp-toc-w on the .lp-page
// element (inline, so it wins over the stylesheet default) — the sidebar width
// and the reel's reserved padding both read that variable — and persists the
// chosen width in a cookie so it's restored on the next visit.
function startTocResize(e) {
  e.preventDefault();
  const page = e.currentTarget.closest('.lp-page') || document.querySelector('.lp-page');
  if (!page) return;
  let w = null;
  const onMove = (ev) => {
    w = Math.min(TOC_W_MAX, Math.max(TOC_W_MIN, window.innerWidth - ev.clientX));
    page.style.setProperty('--lp-toc-w', `${w}px`);
  };
  const onUp = () => {
    window.removeEventListener('pointermove', onMove);
    window.removeEventListener('pointerup', onUp);
    document.body.style.userSelect = '';
    if (w != null) writeCookie(TOC_W_COOKIE, String(Math.round(w)));
  };
  document.body.style.userSelect = 'none';
  window.addEventListener('pointermove', onMove);
  window.addEventListener('pointerup', onUp);
}

// Restore the saved sidebar width from the cookie on mount.
function useRestoreTocWidth() {
  useEffect(() => {
    const saved = parseInt(readCookie(TOC_W_COOKIE), 10);
    if (!Number.isFinite(saved)) return;
    const w = Math.min(TOC_W_MAX, Math.max(TOC_W_MIN, saved));
    const page = document.querySelector('.lp-page');
    if (page) page.style.setProperty('--lp-toc-w', `${w}px`);
  }, []);
}

// Press "h" to hide / show the right-hand outline sidebar (a class on <html>
// hides it and reclaims its reserved space). Ignored while typing/editing.
function useHideTocShortcut() {
  useEffect(() => {
    const onKey = (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.target.closest?.('input, textarea, select, [contenteditable]')) return;
      if (e.key === 'h' || e.key === 'H') {
        document.documentElement.classList.toggle('hide-toc');
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);
}

export default function LandingToc({ outline = [], chapters = [], activeId, onNavigate, onIndustries }) {
  const t = useT();
  const edit = useEdit();
  useHideTocShortcut();
  useRestoreTocWidth();
  useTitleModes();
  const playingId = usePlayingId(); // the video that is playing now: its button is the red pause
  // Multiple sections can be open at once (a Set of ids). Scrolling the reel
  // opens the section in view without collapsing the others.
  const [openIds, setOpenIds] = useState(() => new Set()); // everything collapsed on load
  const [menuOpen, setMenuOpen] = useState(false);
  const listRef = useRef(null);
  const groupRefs = useRef({});
  const PREVIEW = 3; // "main" subsections always shown; the rest expand on open

  // Flatten the outline and map each item, in order, to a reel chapter. `_idx`
  // keeps the ORIGINAL outline index and `_k` the item's original index (both
  // needed for edit paths / keys after we float the active item up).
  const sections = useMemo(() => {
    let g = 0;
    return outline.map((sec, idx) => ({
      ...sec,
      _idx: idx,
      items: (sec.items || []).map((title, k) => {
        const chapter = chapters[g] || null;
        g += 1;
        return { title, chapterId: chapter ? chapter.id : null, _k: k };
      }),
    }));
  }, [outline, chapters]);

  const toggle = (id) =>
    setOpenIds((cur) => {
      const next = new Set(cur);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  // The mobile selector shows the active "Section - Subsection" (the section
  // that holds the active chapter, and that chapter's item).
  const activeSection =
    sections.find((s) => s.items.some((it) => it.chapterId === activeId)) || sections[0];
  const activeItem =
    activeSection?.items.find((it) => it.chapterId === activeId) || activeSection?.items[0];
  // Home mode: the active chapter isn't in any section (we're on the Home /
  // Philosophy page). The mobile selector then lists every section name instead
  // of a single "Section - Subsection".
  const isHome = !sections.some((s) => s.items.some((it) => it.chapterId === activeId));

  // The section that actually contains the active chapter — NO fallback, so it's
  // null on Home (activeId isn't in any section).
  const activeSectionReal = sections.find((s) =>
    s.items.some((it) => it.chapterId === activeId)
  );

  // Scrolling the reel into a section auto-opens it (without collapsing the
  // others). Safe on first load: we land on Home, so nothing is active and this
  // is a no-op until the reader scrolls down into a section.
  useEffect(() => {
    const id = activeSectionReal?.id;
    if (id == null) return;
    setOpenIds((cur) => (cur.has(id) ? cur : new Set(cur).add(id)));
  }, [activeSectionReal?.id]);

  // Clicking an item: open its section (leave others open), keep the selection
  // on it, and jump the reel to its chapter.
  const pickItem = (sectionId, chapterId) => {
    if (chapterId == null) return;
    setOpenIds((cur) => (cur.has(sectionId) ? cur : new Set(cur).add(sectionId)));
    setMenuOpen(false);
    onNavigate?.(chapterId);
  };
  // A subsection's play button: open its section, close the mobile menu, go to its video and play it.
  const playItem = (sectionId, chapterId) => {
    if (chapterId == null) return;
    setOpenIds((cur) => (cur.has(sectionId) ? cur : new Set(cur).add(sectionId)));
    setMenuOpen(false);
    requestPlay(chapterId);
  };

  // One sidebar item row (edit mode = double-click editable label). `k` is the
  // item's ORIGINAL index in the section (kept correct across preview/rest);
  // it also drives the A./B./C. letter marker.
  const renderItem = (it, k, i, sec) => (
    <li className={`ireel-toc-item-li${edit ? '' : ' lp-item-li'}`} key={k}>
      {edit ? null : <ItemPlay id={it.chapterId} title={it.title} playing={it.chapterId != null && playingId === it.chapterId} onPlay={(id) => playItem(sec.id, id)} t={t} />}
      {edit ? (
        <EditText
          as="span"
          className={`ireel-toc-item${it.chapterId === activeId ? ' is-active' : ''}`}
          path={['outline', i, 'items', k]}
          value={it.title}
          onActivate={() => pickItem(sec.id, it.chapterId)}
        />
      ) : (
        <button
          type="button"
          className={`ireel-toc-item${it.chapterId === activeId ? ' is-active' : ''}`}
          disabled={it.chapterId == null}
          onClick={() => pickItem(sec.id, it.chapterId)}
        >
          <span className="lp-mark">{k + 1}.</span>
          {t(it.title)}
        </button>
      )}
    </li>
  );

  return (
    <>
      {/* Desktop: right-hand sidebar */}
      <nav className="ireel-toc lp-toc lp-opt-2" aria-label={t('On this page')}>
        <div
          className="lp-toc-resizer"
          role="separator"
          aria-orientation="vertical"
          aria-label={t('Resize sidebar')}
          onPointerDown={startTocResize}
        />
        <div className="ireel-toc-list" ref={listRef}>
          {sections.map((sec) => {
            const i = sec._idx;
            // A SECTION THAT IS ONE VIDEO IS ONE ROW (the user, 2026-11-27, of a first version that
            // listed our films under the sections: "we don't have subsection, we have only sections
            // like training Certification workflow etc.. there is no automated coaching nothing"):
            // its play button, then its name, bold; a press on the name goes to its video. No
            // chevron, nothing under it. (A section with several videos is the tree below.)
            if (sec.items.length <= 1) {
              const id = sec.items[0]?.chapterId ?? null;
              const active = id != null && id === activeId;
              return (
                <div className={`ireel-toc-group lp-flat${active ? ' is-active' : ''}`} key={sec.id}>
                  <div className="lp-flat-row">
                    {edit ? null : <ItemPlay id={id} title={sec.name} playing={id != null && playingId === id} onPlay={(x) => playItem(sec.id, x)} t={t} />}
                    {edit ? (
                      <EditText as="span" className="ireel-toc-name" path={['outline', i, 'name']} value={sec.name} onActivate={() => pickItem(sec.id, id)} />
                    ) : (
                      <button type="button" className={`ireel-toc-sec lp-flat-name${active ? ' is-active' : ''}`} disabled={id == null} onClick={() => pickItem(sec.id, id)}>
                        <span className="ireel-toc-name"><SectionName sec={sec} t={t} /></span>
                      </button>
                    )}
                  </div>
                </div>
              );
            }
            const full = openIds.has(sec.id);
            // Collapsed: rotate so the selected item leads the 3-item preview and
            // the following items wrap after it (4 selected → 4,5,6). Expanded:
            // natural order (the full tree).
            let items = sec.items;
            if (!full) {
              const ai = items.findIndex((it) => it.chapterId === activeId);
              if (ai > 0) items = [...items.slice(ai), ...items.slice(0, ai)];
            }
            return (
              <div
                className={`ireel-toc-group${full ? ' is-open' : ''}`}
                key={sec.id}
                ref={(el) => {
                  groupRefs.current[sec.id] = el;
                }}
              >
                {/* In edit mode the header/items keep the SAME look and single-click
                    behaviour; double-click edits the label in place. The leading
                    ▶ toggle is only shown in option 2 (see .lp-opt-2 CSS). */}
                {edit ? (
                  <div className="ireel-toc-sec">
                    <span
                      className="lp-tree-toggle"
                      onClick={() => toggle(sec.id)}
                      aria-hidden="true"
                    >
                      <svg className={`lp-tree-chev${full ? ' is-open' : ''}`} width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M6 9l6 6 6-6" /></svg>
                    </span>
                    <EditText
                      as="span"
                      className="ireel-toc-name"
                      path={['outline', i, 'name']}
                      value={sec.name}
                      onActivate={() => toggle(sec.id)}
                    />
                  </div>
                ) : (
                  <button
                    type="button"
                    className="ireel-toc-sec"
                    aria-expanded={full}
                    onClick={() => toggle(sec.id)}
                  >
                    <span className="lp-tree-toggle" aria-hidden="true">
                      <svg className={`lp-tree-chev${full ? ' is-open' : ''}`} width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M6 9l6 6 6-6" /></svg>
                    </span>
                    <span className="ireel-toc-name"><SectionName sec={sec} t={t} /></span>
                  </button>
                )}
                {/* 3-item preview (rotated to lead with the selected item when
                    collapsed); the rest collapse/expand under it when open. */}
                {items.length > 0 && (
                  <div className={`lp-items${full ? ' is-open' : ''}`}>
                    <ul className="ireel-toc-items">
                      {items.slice(0, PREVIEW).map((it) => renderItem(it, it._k, i, sec))}
                    </ul>
                    {items.length > PREVIEW && (
                      <div className="lp-rest">
                        <ul className="ireel-toc-items">
                          {items.slice(PREVIEW).map((it) => renderItem(it, it._k, i, sec))}
                        </ul>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
          {/* CASES BY INDUSTRY, UNDER KNOWLEDGE (the user, 2026-12-07: "move cases by industry under knowledge";
              written, NOT looked at). The blue link that stood under every video is the outline's LAST ROW now,
              right under the last section: a blue round button with a down arrow where the sections have their
              play button, then the blue words. A press takes you down to the Use Cases section, as the link did. */}
          <div className="ireel-toc-group lp-flat lp-cases">
            <button type="button" className="lp-flat-row lp-cases-row" onClick={() => onIndustries?.()}>
              <span className="lp-play lp-cases-go" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 5v14M5 12l7 7 7-7" /></svg>
              </span>
              <span className="ireel-toc-sec lp-flat-name lp-cases-name">
                <span className="ireel-toc-name">{t('Cases')} <span className="uc-by">{t('by')}</span> {t('Industry')}</span>
              </span>
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile: pinned selector, mirroring the industry reel's selector. */}
      <div className="ireel-bar lp-bar">
        <div className={`stage-chapters${menuOpen ? ' is-open' : ''}`}>
          <button
            type="button"
            className="stage-chapters-select"
            aria-haspopup="listbox"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((o) => !o)}
          >
            {isHome ? (
              // Home: list every section name; these slide down into the menu
              // (and the bar empties) when it opens.
              <span className="sc-home-list">
                {sections.map((s, idx) => (
                  <span className="sc-home-sec" key={s.id}>
                    <SectionName sec={s} t={t} />
                    {idx < sections.length - 1 ? <span className="sc-sep"> - </span> : null}
                  </span>
                ))}
              </span>
            ) : (
              <>
                <span className="sc-sec">{activeSection ? <SectionName sec={activeSection} t={t} /> : null}</span>
                {/* (a section that is one video has no subsection to name) */}
                {activeItem && (activeSection?.items.length || 0) > 1 ? (
                  <>
                    <span className="sc-sep"> - </span>
                    <span className="sc-sub">{t(activeItem.title)}</span>
                  </>
                ) : null}
              </>
            )}
          </button>
          <span className={`stage-chapters-chev${menuOpen ? ' is-open' : ''}`} aria-hidden="true">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 9l6 6 6-6" />
            </svg>
          </span>
        </div>
      </div>
      {/* Kept mounted (toggling .is-open) so it animates both open AND closed. */}
      <div
        className={`ch-menu ireel-menu lp-menu${menuOpen ? ' is-open' : ''}`}
        role="listbox"
        aria-label={t('On this page')}
        aria-hidden={!menuOpen}
      >
        {sections.map((sec, i) => {
            // (a section that is one video: one row, its play button then its name; no subsections)
            if (sec.items.length <= 1) {
              const id = sec.items[0]?.chapterId ?? null;
              const active = id != null && id === activeId;
              return (
                <div className={`ch-menu-group lp-flat${active ? ' is-active' : ''}`} key={sec.id}>
                  <div className="lp-flat-row">
                    <ItemPlay id={id} title={sec.name} playing={id != null && playingId === id} onPlay={(x) => playItem(sec.id, x)} t={t} />
                    <button type="button" className={`ch-menu-item lp-flat-name${active ? ' is-active' : ''}`} disabled={id == null} onClick={() => pickItem(sec.id, id)}>
                      <span className="ch-menu-title"><SectionName sec={sec} t={t} /></span>
                    </button>
                  </div>
                </div>
              );
            }
            const full = openIds.has(sec.id);
            return (
              <div className={`ch-menu-group${full ? ' is-open' : ''}`} key={sec.id}>
                <button
                  type="button"
                  aria-expanded={full}
                  className="ch-menu-item"
                  onClick={() => toggle(sec.id)}
                >
                  <span className="lp-tree-toggle" aria-hidden="true">
                    <svg className={`lp-tree-chev${full ? ' is-open' : ''}`} width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M6 9l6 6 6-6" /></svg>
                  </span>
                  <span className="ch-menu-title"><SectionName sec={sec} t={t} /></span>
                </button>
                {sec.items.length > 0 && (
                  <div className={`lp-items${full ? ' is-open' : ''}`}>
                    <ul className="ch-menu-subs">
                      {sec.items.map((it, k) => (
                        <li className="ch-menu-sub-li lp-item-li" key={k}>
                          <ItemPlay id={it.chapterId} title={it.title} playing={it.chapterId != null && playingId === it.chapterId} onPlay={(id) => playItem(sec.id, id)} t={t} />
                          <button
                            type="button"
                            className={`ch-menu-sub${it.chapterId === activeId ? ' is-active' : ''}`}
                            disabled={it.chapterId == null}
                            onClick={() => pickItem(sec.id, it.chapterId)}
                          >
                            <span className="lp-mark">{k + 1}.</span>
                            <span className="ch-menu-sub-text">{t(it.title)}</span>
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            );
          })}
        {/* CASES BY INDUSTRY, UNDER KNOWLEDGE (the user, 2026-12-07): the menu's last row, always there (it was
            shown only in the full-video reel, F4, while the link stood under the films): the blue round button
            with the down arrow, then the blue words; it takes you down to the Use Cases section. */}
        <div className="ch-menu-group lp-flat lp-cases">
          <button
            type="button"
            className="lp-flat-row lp-cases-row"
            onClick={() => {
              setMenuOpen(false);
              onIndustries?.();
            }}
          >
            <span className="lp-play lp-cases-go" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 5v14M5 12l7 7 7-7" /></svg>
            </span>
            <span className="ch-menu-item lp-flat-name lp-cases-name">
              <span className="ch-menu-title">{t('Cases')} <span className="uc-by">{t('by')}</span> {t('Industry')}</span>
            </span>
          </button>
        </div>
      </div>
    </>
  );
}
