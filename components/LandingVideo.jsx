'use client';

// ---------------------------------------------------------------------------
// LandingVideo: one video of the landing reel as a PLAIN VIDEO FILE (the user, 2026-12-08: "is there a way to hide remotion since we work with consultant that doesn't
// really trust AI", then "Yes, set it up"; written, NOT tested). The section's film rendered once into an MP4 with its captions beside it (lib/landingVideos.mjs,
// scripts/landing-videos.mjs), played by the browser's own <video>: nothing of Remotion is loaded for it. It does what the film player does (components/LandingFilm.jsx):
//   - until Play is pressed the frame is the POSTER, the video's thumbnail (16:9, on a phone too, in the middle of its page: app/globals.css, "The film on a phone");
//   - the outline's play buttons and the reel's own going on reach it through the page's playback (lib/landingPlayback.js): it says it is there, plays and holds when asked,
//     and says when it plays (the outline's button is a red pause then);
//   - one video plays at a time (lib/storyboardOnePlays.mjs), and it stops when its page is scrolled away;
//   - when it ends, the "Up next" card, then the next video;
//   - the CC button turns its captions (a WebVTT track: what the narrator says) on and off, the page's one captions setting.
//
//   chapter  the page's chapter (lib/chapters.js)
//   film     what the server read for it (lib/landingFilmData.mjs): {title, seconds, video: {src, captions}}
//   next     the video after this one on the reel ({id, title}; none after the last one)
// ---------------------------------------------------------------------------

import { useCallback, useEffect, useRef, useState } from 'react';

import { leaveFloor, takeFloor } from '@/lib/storyboardOnePlays.mjs';
import { register, requestPlay, setPlaying } from '@/lib/landingPlayback';
import { CcButton, NEXT_MS, PosterButton, UpNextCard, posterClassOf, useCaptionsSetting } from '@/components/LandingFilmParts';

export default function LandingVideo({ chapter, film, next = null }) {
  const root = useRef(null);
  const video = useRef(null);
  const [started, setStarted] = useState(false); // false: the poster; true: the <video> is there (it plays at once)
  const [upNext, setUpNext] = useState(false);
  const [cc, flipCc] = useCaptionsSetting();
  const src = film?.video?.src;
  const captions = film?.video?.captions;

  // Play, on the poster (or the reel's corner button): the <video> comes and plays
  const start = useCallback(() => setStarted(true), []);
  const stop = useCallback(() => {
    const v = video.current;
    if (v && !v.paused) v.pause();
  }, []);

  // The outline's play buttons and the reel's going on (lib/landingPlayback.js); `shown`: the desktop reel and the mobile reel both have this chapter, one is not displayed
  useEffect(() => {
    if (chapter.id == null) return undefined;
    return register(chapter.id, {
      play: () => {
        const v = video.current;
        if (v) v.play().catch(() => {});
        else setStarted(true);
      },
      pause: () => {
        const v = video.current;
        if (v && !v.paused) v.pause();
      },
      shown: () => !!root.current && root.current.offsetParent !== null,
    });
  }, [chapter.id]);

  // The <video> is there: it plays, and says what it does
  useEffect(() => {
    const v = video.current;
    if (!started || !v) return undefined;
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
    v.addEventListener('play', onPlay);
    v.addEventListener('pause', onPause);
    v.addEventListener('ended', onEnded);
    setPlaying(chapter.id, true); // (the outline's button is a pause from the press, while the file comes)
    v.play().catch(() => setPlaying(chapter.id, false)); // (refused by the browser: its own play button is there)
    return () => {
      v.removeEventListener('play', onPlay);
      v.removeEventListener('pause', onPause);
      v.removeEventListener('ended', onEnded);
      setPlaying(chapter.id, false);
      leaveFloor(stop);
    };
  }, [started, stop, chapter.id, next?.id]); // eslint-disable-line react-hooks/exhaustive-deps

  // The captions follow the page's setting (the track is there as soon as the <video> is; its cues come with the file)
  useEffect(() => {
    const v = video.current;
    if (!started || !v) return undefined;
    const show = () => {
      for (const track of Array.from(v.textTracks || [])) track.mode = cc ? 'showing' : 'hidden';
    };
    show();
    v.addEventListener('loadedmetadata', show);
    return () => v.removeEventListener('loadedmetadata', show);
  }, [started, cc]);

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

  // It stops when most of its page has been scrolled away
  useEffect(() => {
    const el = root.current;
    if (!started || !el) return undefined;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio < 0.25) stop();
      },
      { threshold: [0, 0.25] }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [started, stop]);

  if (started && src) {
    return (
      <div ref={root} className="lf-film is-video is-started">
        <video ref={video} className="lf-video" src={src} controls controlsList="nodownload" playsInline preload="auto">
          {captions ? <track kind="captions" src={captions} srcLang="en" label="English" default={cc} /> : null}
        </video>
        {captions ? <CcButton on={cc} onClick={flipCc} /> : null}
        {upNext && next ? <UpNextCard next={next} onGo={goNext} onStay={() => setUpNext(false)} /> : null}
      </div>
    );
  }

  return (
    <div ref={root} className={`lf-film is-video${posterClassOf(chapter)}`} onClick={start}>
      <PosterButton chapter={chapter} film={film} />
    </div>
  );
}
