'use client';

// ---------------------------------------------------------------------------
// LandingFilm — one video of the landing reel: a Remotion film (the films of the
// storyboard's All videos page: lib/remotion/cuts.mjs), played in the page's
// 16:9 frame by Remotion's Player.
//
// Why the Player and not an MP4: only two of the eleven films have ever been
// rendered, the films are still being retyped on the storyboard, and the Player
// plays the film's own plan with the words as they are saved, so the page never
// shows an old cut. To keep the page light NOTHING of a film is loaded with the
// page: until Play is pressed the frame is a POSTER. Since 2026-12-07 it is the
// video's THUMBNAIL (the user: "generate a thumbnail for each video using same
// style of video and give somesort of conclusion/introduction with unique
// illustration"): a picture in the films' motion look, an illustration drawn for
// it alone (never a frame of the video: "u took a screen from the videos, I want
// you to recreate them ... unique not just in video") beside the section's name
// and the film's title (`thumbOf` in lib/chapters.js; made by
// scripts/landing-thumbs.mjs), with a play pill at its bottom that says how
// long the film is. A section with no thumbnail has the poster made of text
// (the films' dark background, the blue label, the title in white Montserrat
// with the yellow line under it). Play then loads the Player and that one film
// (components/landingFilmLoaders.js) and starts it.
//
//   chapter  the page's chapter (lib/chapters.js): {film, group, title, heroTitle}
//   film     what the server read for it (lib/landingFilmData.mjs): {layout,
//            words, title, seconds}; none: the film's own words, the chapter's title
//
// One film plays at a time (the one that starts stops the other), and a film
// stops when its page is scrolled away. The corner Play button of the reel
// (components/CornerPlay.jsx) clicks this element; once the film is there it has
// its own controls and the corner button is hidden (globals.css).
//
// On a phone held upright the film is its VERTICAL version, in a 9:16 frame
// (`PHONE`, `TALL` below; the frame's shape and the poster's sizes there:
// app/globals.css, "The vertical film on a phone").
// ---------------------------------------------------------------------------

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

import { useT } from '@/lib/i18n/LanguageProvider';
import { groupName, thumbOf } from '@/lib/chapters';
import { leaveFloor, takeFloor } from '@/lib/storyboardOnePlays.mjs';
import { register, requestPlay, setPlaying } from '@/lib/landingPlayback';
import { FILM_LOADERS, loadPlayer } from '@/components/landingFilmLoaders';
import { warmVoice } from '@/components/remotion/warmVoice';

// Every film is drawn 1600 x 900 at 30 pictures a second (lib/remotion/cutCore.mjs).
const FILM = { width: 1600, height: 900, fps: 30 };
// ON A PHONE HELD UPRIGHT THE FILM IS ITS VERTICAL VERSION (the user, 2026-11-24: "add mobile vertical video variation version to work on website on mobiles"; written, NOT
// tested): every film draws its mobile layout by itself when its picture is taller than wide (components/remotion/CutParts.jsx MobileFrame; the picture it is made for is
// 1080 x 1920: lib/remotion/mobileCore.mjs `MOBILE.video`, written here so that no film code is in the page's first load). `PHONE` is the same media query as the stylesheet's,
// which makes the frame a 9:16 box there (app/globals.css, `.lf-film`): change both together.
const TALL = { width: 1080, height: 1920 };
const PHONE = '(max-width: 640px) and (orientation: portrait)';
function usePhone() {
  const [phone, setPhone] = useState(false); // (false on the server and on the first picture: the stylesheet has the frame's shape, this only picks the film's)
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return undefined;
    const mq = window.matchMedia(PHONE);
    const on = () => setPhone(mq.matches);
    on();
    mq.addEventListener?.('change', on);
    return () => mq.removeEventListener?.('change', on);
  }, []);
  return phone;
}
const NARRATOR = 'narrator';
const clock = (s) => `${Math.floor(s / 60)}:${String(Math.round(s % 60)).padStart(2, '0')}`;
// WHEN A FILM ENDS THE REEL GOES ON BY ITSELF (the user, 2026-11-27: "when video ends scroll to next automatically, maybe a small 1 second countdown to play next or user
// clicks on it"; written, NOT tested): a small card comes over the film's corner, "Up next" and the next video's name, its ring filling for `NEXT_MS`; then the page goes to
// the next video and plays it. A click on the card goes at once; its cross keeps the reader here.
const NEXT_MS = 1000;

// `next`: the video after this one on the reel ({id, title}; none after the last one)
export default function LandingFilm({ chapter, film, next = null }) {
  const t = useT();
  const root = useRef(null);
  const player = useRef(null);
  const alive = useRef(true);
  // 'poster' → (Play) 'loading' → 'ready' (the Player is there); 'failed': back to the poster, Play tries again.
  const [state, setState] = useState('poster');
  const [loaded, setLoaded] = useState(null); // { Player, Film, make }
  const [upNext, setUpNext] = useState(false); // the film has ended: the "Up next" card is on

  const size = usePhone() ? TALL : FILM; // (the picture's size: the vertical film on a phone held upright)
  const layout = film?.layout || NARRATOR;
  const words = film?.words;
  const plan = useMemo(() => (loaded ? loaded.make(words, { layout }) : null), [loaded, words, layout]);
  // THE CAPTIONS' CONTROL (the user, 2026-11-27: "add caption control to training in website"; written, NOT tested): a film whose telling has captions (`plan.look.captions`:
  // the key-words telling, Training's; lib/remotion/cutCaptions.mjs) gets a CC button over its picture's top right corner. On (the default), the film draws what the voice
  // says at the bottom of the picture (`captions`, an input prop: components/remotion/CutParts.jsx `CutCaptions`). Remembered across reloads, one setting for the page.
  const hasCc = !!plan?.look?.captions;
  const [cc, setCc] = useState(true);
  useEffect(() => {
    try {
      const kept = window.localStorage.getItem('tm:captions');
      if (kept != null) setCc(kept !== '0');
    } catch {}
  }, []);
  const flipCc = () =>
    setCc((on) => {
      try {
        window.localStorage.setItem('tm:captions', on ? '0' : '1');
      } catch {}
      return !on;
    });
  const inputProps = useMemo(() => ({ words, layout, hide: null, captions: hasCc && cc }), [words, layout, hasCc, cc]);

  useEffect(() => {
    alive.current = true;
    return () => {
      alive.current = false;
    };
  }, []);

  // Play, on the poster (or the reel's corner button): load the Player and this film, then it starts by itself.
  const start = useCallback(() => {
    const load = FILM_LOADERS[chapter.film];
    if (!load || state === 'loading' || state === 'ready') return;
    setState('loading');
    setPlaying(chapter.id, true); // (the outline's button is a pause from the press, while the film loads)
    Promise.all([loadPlayer(), load()])
      .then(([Player, parts]) => {
        if (!alive.current) return;
        setLoaded({ Player, ...parts });
        setState('ready');
      })
      .catch(() => {
        setPlaying(chapter.id, false);
        if (alive.current) setState('failed');
      });
  }, [chapter.film, chapter.id, state]);

  // THE OUTLINE'S PLAY BUTTONS AND THE REEL'S OWN GOING ON reach this film through the page's playback (lib/landingPlayback.js): it says it is there, how to play it (load it
  // first, when it is still its poster) and hold it, and whether it is the one SHOWN (the desktop reel and the mobile reel both have this chapter: one of them is not displayed)
  const startRef = useRef(start);
  startRef.current = start;
  useEffect(() => {
    if (chapter.id == null) return undefined;
    return register(chapter.id, {
      play: () => {
        const p = player.current;
        if (p) p.play();
        else startRef.current();
      },
      pause: () => {
        if (player.current?.isPlaying()) player.current.pause();
      },
      shown: () => !!root.current && root.current.offsetParent !== null,
    });
  }, [chapter.id]);

  // THE FILM IS GOT READY BEFORE PLAY IS PRESSED (the user, 2026-11-24, of the introduction film: "still not played same moment as title"; written, NOT tested): the poster
  // already shows the film's title, and Play had to load the Player, the film and then each line of its voice, so the title was there long before its voice. As a film's frame
  // comes near the screen its chunks and its voice are fetched in the background (nothing is drawn, the page's first load is as light as before); Play then starts at once and
  // the voice comes with the title.
  useEffect(() => {
    const el = root.current;
    const load = FILM_LOADERS[chapter.film];
    if (!el || !load || state !== 'poster' || typeof IntersectionObserver === 'undefined') return undefined;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        Promise.all([loadPlayer(), load()])
          .then(([, parts]) => warmVoice(parts.make(words, { layout })))
          .catch(() => {});
      },
      { rootMargin: '400px 0px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [chapter.film, state, words, layout]);

  const stop = useCallback(() => {
    if (player.current?.isPlaying()) player.current.pause();
  }, []);

  // One film at a time: the one that starts takes the floor, the one that had it stops.
  useEffect(() => {
    const p = player.current;
    if (!loaded || !p) return undefined;
    // (it also tells the page's playback what it does: the outline's button of this video is a red pause while it plays; and when it ENDS, the "Up next" card)
    const onPlay = () => {
      takeFloor(stop);
      setPlaying(chapter.id, true);
      setUpNext(false);
    };
    const onPause = () => setPlaying(chapter.id, false);
    const onEnded = () => {
      setPlaying(chapter.id, false);
      if (next) setUpNext(true);
    };
    p.addEventListener('play', onPlay);
    p.addEventListener('pause', onPause);
    p.addEventListener('ended', onEnded);
    return () => {
      p.removeEventListener('play', onPlay);
      p.removeEventListener('pause', onPause);
      p.removeEventListener('ended', onEnded);
      setPlaying(chapter.id, false);
      leaveFloor(stop);
    };
  }, [loaded, stop, chapter.id, next?.id]); // eslint-disable-line react-hooks/exhaustive-deps

  // "Up next": once its ring is full the page goes to the next video and plays it
  const goNext = useCallback(() => {
    setUpNext(false);
    if (next) requestPlay(next.id);
  }, [next]);
  useEffect(() => {
    if (!upNext || !next) return undefined;
    const timer = window.setTimeout(goNext, NEXT_MS);
    return () => window.clearTimeout(timer);
  }, [upNext, next, goNext]);

  // A film stops when most of its page has been scrolled away.
  useEffect(() => {
    const el = root.current;
    if (!loaded || !el) return undefined;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio < 0.25) stop();
      },
      { threshold: [0, 0.25] }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [loaded, stop]);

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
  // the thumbnail: a picture with the section's name and the title in it (16:9; 9:16 on a phone held upright, the same media query as the frame's shape)
  const thumb = thumbOf(chapter);

  if (loaded && plan) {
    const { Player, Film } = loaded;
    return (
      <div ref={root} className="lf-film is-started">
        <Player
          ref={player}
          component={Film}
          inputProps={inputProps}
          durationInFrames={plan.frames}
          fps={plan.fps || FILM.fps}
          compositionWidth={size.width}
          compositionHeight={size.height}
          style={{ width: '100%', height: '100%' }}
          controls
          autoPlay
          clickToPlay
          doubleClickToFullscreen
          spaceKeyToPlayOrPause={false}
        />
        {hasCc ? (
          <button type="button" className={`lf-cc${cc ? ' is-on' : ''}`} onClick={flipCc} aria-pressed={cc} aria-label={cc ? t('Turn the captions off') : t('Turn the captions on')} title={cc ? t('Captions: on') : t('Captions: off')}>
            CC
          </button>
        ) : null}
        {upNext && next ? (
          <div className="lf-next" role="status">
            <button type="button" className="lf-next-go" onClick={goNext} aria-label={`${t('Play next')}: ${t(next.title)}`}>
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
            <button type="button" className="lf-next-stay" onClick={() => setUpNext(false)} aria-label={t('Stay on this video')}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
                <path d="M6 6l12 12M18 6 6 18" />
              </svg>
            </button>
          </div>
        ) : null}
      </div>
    );
  }

  return (
    <div ref={root} className={`lf-film${thumb ? ` has-thumb is-${thumb.tone}` : ''}${state === 'loading' ? ' is-loading' : ''}`} onClick={start}>
      <button type="button" className="lf-poster" aria-label={`${t('Play')}: ${t(chapter.title)}`} aria-busy={state === 'loading'}>
        {thumb ? (
          <picture className="lf-thumb">
            <source media={PHONE} srcSet={thumb.tall} />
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
        {/* under the title: how long the film is (the reel's corner button is the Play button); while it loads, a spinner */}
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
    </div>
  );
}
