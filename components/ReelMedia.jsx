'use client';

// What a page of the landing reel shows in its 16:9 frame, and the heading over
// it. Shared by the desktop and the mobile reel (DesktopReel, MobileReel).
//
// ReelMedia, in order:
//   • the admin editor (an `editPath` is given): always the editable headline
//     poster, never a playing video, so the chapter's text is edited in place;
//   • a video file set on the chapter itself (`src`, the editor's video button):
//     it wins, so a rendered MP4 can stand in for a film;
//   • the section's film RENDERED AS A FILE (`film.video`, lib/landingVideos.mjs,
//     made by `npm run gen:landing-videos`): LandingVideo, a plain <video> with
//     the same poster, play buttons, "Up next" and captions;
//   • else the chapter's Remotion film (`film`, lib/chapters.js): LandingFilm.
//     It is loaded ON DEMAND (next/dynamic): when every section has its file, no
//     Remotion code is ever asked for by the page (the user, 2026-12-08: "is
//     there a way to hide remotion ...", "Yes, set it up");
//   • the reel's shared video, if the page was given one;
//   • else the headline poster.

import dynamic from 'next/dynamic';

import CoverPlayer from '@/components/CoverPlayer';
import CtaPoster from '@/components/CtaPoster';
import LandingVideo from '@/components/LandingVideo';
import { groupName, groupRest } from '@/lib/chapters';
import { useT } from '@/lib/i18n/LanguageProvider';
import { useEdit } from '@/components/InlineEdit';

const LandingFilm = dynamic(() => import('@/components/LandingFilm'));

// `next`: the video after this one on the reel ({id, title}): a film that ends goes on to it (LandingFilm, LandingVideo).
export default function ReelMedia({ chapter, film, next, src, poster, editPath, bgPath }) {
  const edit = useEdit();
  const headline = chapter.heroTitle || chapter.title;
  const cta = <CtaPoster title={headline} editPath={editPath} bg={chapter.bg} bgPath={bgPath} />;

  if (edit && editPath) return cta;
  if (chapter.src) return <CoverPlayer cover={chapter.cover} video={chapter.src} poster={poster} alt={headline} />;
  if (film?.video?.src) return <LandingVideo chapter={chapter} film={film} next={next} />;
  if (chapter.film) return <LandingFilm chapter={chapter} film={film} next={next} />;
  if (src) return <CoverPlayer cover={chapter.cover} video={src} poster={poster} alt={headline} />;
  return cta;
}

// The heading over a page's frame, laid out as the films lay out their words: the
// group as the blue label, a thin line, the film's name; at the far end, where the
// film stands in its group (`n` of `of`; none on the introduction).
// (the section's second word, `.lp-sec-rest`: there only in the title modes of F2 and F3, as in
// the outline: components/LandingToc.jsx)
// A SECTION THAT IS ONE VIDEO (every section, since the user's "we have only sections ... there is
// no automated coaching nothing", 2026-11-27): the heading is the section's name alone, bold
// ("Training"; its second word in the title modes), with no group label, no line and no count.
export function ReelHead({ chapter, n, of }) {
  const t = useT();
  const rest = groupRest(chapter.group);
  if (!of || of === 1) {
    const second = chapter.rest ?? rest;
    return (
      <div className="lf-head">
        <b className="lf-head-name">
          {t(chapter.title)}
          {second ? <span className="lp-sec-rest"> {t(second)}</span> : null}
        </b>
      </div>
    );
  }
  return (
    <div className="lf-head">
      <span className="lf-head-group">
        {t(groupName(chapter.group))}
        {rest ? <span className="lp-sec-rest"> {t(rest)}</span> : null}
      </span>
      <i className="lf-head-rule" aria-hidden="true" />
      <b className="lf-head-name">{t(chapter.title)}</b>
      {n ? (
        <span className="lf-head-count">
          {n} / {of}
        </span>
      ) : null}
    </div>
  );
}

// The video after each one on the reel: {[chapter id]: {id, title}} (none for the last).
export function nextOf(chapters = []) {
  const next = {};
  chapters.forEach((c, i) => {
    const after = chapters[i + 1];
    if (after) next[c.id] = { id: after.id, title: after.title };
  });
  return next;
}

// THE HOME PAGE OF THE REEL: THE INDUSTRIES (the user, 2026-11-27: "in main website please put in
// home industries instead of the introduction video"; written, NOT looked at): the cases by
// industry, each a card that opens its industry, in the room the film had: its heading (the Use
// Cases section's own words, so the editor's text is the same) over the grid, which takes the
// page's height (`.home-ind`, app/globals.css).
export function HomeIndustries({ kicker, sub, children }) {
  return (
    <div className="home-ind">
      <div className="home-ind-head">
        <h1 className="home-ind-title">{kicker}</h1>
        {sub ? <p className="home-ind-sub">{sub}</p> : null}
      </div>
      {children}
    </div>
  );
}

// Where each chapter stands in its group: {[chapter id]: {n, of}}.
export function groupPlaces(chapters = []) {
  const totals = {};
  for (const c of chapters) totals[c.group] = (totals[c.group] || 0) + 1;
  const seen = {};
  const places = {};
  for (const c of chapters) {
    seen[c.group] = (seen[c.group] || 0) + 1;
    places[c.id] = { n: seen[c.group], of: totals[c.group] };
  }
  return places;
}
