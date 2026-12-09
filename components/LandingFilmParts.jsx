'use client';

// What the two players of a landing page's video share (components/LandingFilm.jsx: a Remotion film drawn in the page; components/LandingVideo.jsx: the same film as a plain
// MP4 file, lib/landingVideos.mjs): the POSTER (the video's thumbnail, or its title in words, with the play pill that says how long it is), the "UP NEXT" card a video shows
// when it ends, the CC button and the page's one captions setting. Nothing of Remotion here: LandingVideo imports it and must not bring Remotion with it.

import { useEffect, useState } from 'react';

import { useT } from '@/lib/i18n/LanguageProvider';
import { groupName, thumbOf } from '@/lib/chapters';

// WHEN A VIDEO ENDS THE REEL GOES ON BY ITSELF (the user, 2026-11-27: "when video ends scroll to next automatically, maybe a small 1 second countdown to play next or user
// clicks on it"): the "Up next" card's ring fills for `NEXT_MS`, then the page goes to the next video and plays it.
export const NEXT_MS = 1000;
export const clock = (s) => `${Math.floor(s / 60)}:${String(Math.round(s % 60)).padStart(2, '0')}`;

// The poster's root classes: its thumbnail's tone (lib/chapters.js `thumbOf`)
export function posterClassOf(chapter) {
  const thumb = thumbOf(chapter);
  return thumb ? ` has-thumb is-${thumb.tone}` : '';
}

// The poster: the video's thumbnail (16:9, on a phone too: the user, 2026-12-09, "for mobile version just use the widescreen version centered"), or the section's name and
// the film's title in words, and the play pill
//   state  'poster' | 'loading' | 'failed'
export function PosterButton({ chapter, film, state = 'poster' }) {
  const t = useT();
  // The poster's words: the section's name as the films' blue label (its second word in the title modes of F2 and F3, `.lp-sec-rest`), the film's own title under it.
  // (A chapter that is not its whole section, should sections get several videos again: the section and the video's name.)
  const section = groupName(chapter.group);
  const label =
    !section || chapter.title === section ? (
      <>
        {t(chapter.title)}
        {chapter.rest ? <span className="lp-sec-rest"> {t(chapter.rest)}</span> : null}
      </>
    ) : (
      [section, chapter.title].filter(Boolean).map((s) => t(s)).join(' · ')
    );
  const source = film?.title?.length ? film.title.join('\n') : chapter.heroTitle || chapter.title || '';
  const lines = t(source).split('\n');
  const thumb = thumbOf(chapter);
  return (
    <button type="button" className="lf-poster" aria-label={`${t('Play')}: ${t(chapter.title)}`} aria-busy={state === 'loading'}>
      {thumb ? (
        <picture className="lf-thumb">
          <img src={thumb.wide} alt={source.replace(/\n/g, ' ')} decoding="async" draggable={false} />
        </picture>
      ) : null}
      {/* (with a thumbnail the words are in the picture: the label, the title and the yellow line are not shown, app/globals.css `.has-thumb`) */}
      <span className="lf-label">{label}</span>
      <span className="lf-title">
        {lines.map((line, i) => (
          <span className="lf-title-line" key={i}>
            {line}
          </span>
        ))}
      </span>
      <span className="lf-rule" aria-hidden="true" />
      {/* under the title: how long the video is (the reel's corner button is the Play button); while it loads, a spinner */}
      <span className="lf-play">
        {state === 'loading' ? (
          <span className="lf-spinner" aria-hidden="true" />
        ) : (
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M8 5.14v13.72c0 .9 1 1.45 1.75.95l10.29-6.86a1.14 1.14 0 000-1.9L9.75 4.19A1.14 1.14 0 008 5.14z" />
          </svg>
        )}
        {state === 'loading' ? t('Loading the video') : state === 'failed' ? t('Could not load the video. Press to try again.') : film?.seconds ? clock(film.seconds) : t('Play')}
      </span>
    </button>
  );
}

// THE CAPTIONS' SETTING (the user, 2026-11-27: "add caption control to training in website"): on by default, one setting for the whole page, kept across reloads
export function useCaptionsSetting() {
  const [cc, setCc] = useState(true);
  useEffect(() => {
    try {
      const kept = window.localStorage.getItem('tm:captions');
      if (kept != null) setCc(kept !== '0');
    } catch {}
  }, []);
  const flip = () =>
    setCc((on) => {
      try {
        window.localStorage.setItem('tm:captions', on ? '0' : '1');
      } catch {}
      return !on;
    });
  return [cc, flip];
}

// The CC button over the picture's top right corner
export function CcButton({ on, onClick }) {
  const t = useT();
  return (
    <button type="button" className={`lf-cc${on ? ' is-on' : ''}`} onClick={onClick} aria-pressed={on} aria-label={on ? t('Turn the captions off') : t('Turn the captions on')} title={on ? t('Captions: on') : t('Captions: off')}>
      CC
    </button>
  );
}

// "Up next": the next video's name, its ring filling for NEXT_MS (the caller goes on when it is full); a click goes at once, the cross keeps the reader here
export function UpNextCard({ next, onGo, onStay }) {
  const t = useT();
  return (
    <div className="lf-next" role="status">
      <button type="button" className="lf-next-go" onClick={onGo} aria-label={`${t('Play next')}: ${t(next.title)}`}>
        <span className="lf-next-ring" aria-hidden="true">
          <svg viewBox="0 0 36 36">
            <circle className="lf-next-track" cx="18" cy="18" r="15" />
            <circle className="lf-next-fill" cx="18" cy="18" r="15" pathLength="1" style={{ animationDuration: `${NEXT_MS}ms` }} />
          </svg>
          <svg className="lf-next-play" viewBox="0 0 24 24" fill="currentColor">
            <path d="M8 5.14v13.72c0 .9 1 1.45 1.75.95l10.29-6.86a1.14 1.14 0 000-1.9L9.75 4.19A1.14 1.14 0 008 5.14z" />
          </svg>
        </span>
        <span className="lf-next-text">
          <small>{t('Up next')}</small>
          <b>{t(next.title)}</b>
        </span>
      </button>
      <button type="button" className="lf-next-stay" onClick={onStay} aria-label={t('Stay on this video')}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
          <path d="M6 6l12 12M18 6 6 18" />
        </svg>
      </button>
    </div>
  );
}
