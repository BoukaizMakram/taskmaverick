'use client';

// The admin dashboard's Industries page (/admin/industries, local-only): every industry with its
// slides, and "Upload PowerPoint" to replace them. The file goes to /api/industry-decks, PowerPoint
// draws every slide (scripts/pptx-export.ps1) and /industries/<id> then shows the deck as PowerPoint
// slides under our navbar (components/IndustryDeck.jsx). "Remove PowerPoint" brings the website's own
// slides back. A file can also be dropped on an industry's card.

import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';

const ACCEPT = '.pptx,.pptm,.ppsx,.ppsm,.potx,.ppt,.pps';

function when(iso) {
  if (!iso) return '';
  try {
    return new Date(iso).toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' });
  } catch {
    return iso;
  }
}

function UploadIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 16V4M6 10l6-6 6 6M4 20h16" />
    </svg>
  );
}

function PptIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
      <rect x="2" y="3" width="20" height="18" rx="3" fill="#c43e1c" />
      <path d="M8.5 7.5h4a3 3 0 0 1 0 6h-2.2v3H8.5z" fill="#fff" />
      <path d="M10.3 9.2v2.6h2.1a1.3 1.3 0 0 0 0-2.6z" fill="#c43e1c" />
    </svg>
  );
}

// What the card says while its file uploads and PowerPoint converts it.
function progressText(job) {
  if (!job) return '';
  if (job.error) return job.error;
  if (job.phase === 'done') return `Done: ${job.file} is now this industry's slides.`;
  if (job.phase === 'upload') return `Uploading ${job.file}… ${Math.round(job.pct || 0)}%`;
  if (job.phase === 'export') {
    return job.total ? `PowerPoint is drawing slide ${Math.min(job.done + 1, job.total)} of ${job.total}…` : 'Opening the deck in PowerPoint…';
  }
  if (job.phase === 'images') return `Saving the slides… ${job.done} / ${job.total}`;
  return 'Working…';
}

function progressPct(job) {
  if (!job || job.error) return 0;
  if (job.phase === 'done') return 100;
  if (job.phase === 'upload') return (job.pct || 0) * 0.15;
  if (job.phase === 'export') return 15 + (job.total ? (job.done / job.total) * 65 : 0);
  if (job.phase === 'images') return 80 + (job.total ? (job.done / job.total) * 20 : 0);
  return 0;
}

function DeckSlides({ deck }) {
  return (
    <div className="adm-secs">
      {deck.sections.map((sec, i) => (
        <section className="adm-sec" key={i}>
          {!sec.auto && (
            <h3 className="adm-sec-name">
              {sec.name} <span>{sec.count}</span>
            </h3>
          )}
          <ol className="adm-slides">
            {deck.thumbs.slice(sec.start, sec.start + sec.count).map((s) => (
              <li className="adm-slide" key={s.n}>
                <span className="adm-slide-pic" style={{ aspectRatio: `${deck.width || 16} / ${deck.height || 9}` }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={s.thumb} alt="" loading="lazy" />
                  {s.videos > 0 && <i className="adm-slide-video">▶ video</i>}
                </span>
                <span className="adm-slide-title">
                  <b>{s.n}</b> {s.title}
                </span>
              </li>
            ))}
          </ol>
        </section>
      ))}
    </div>
  );
}

function OriginalSlides({ sections }) {
  let n = 0;
  return (
    <div className="adm-secs">
      {sections.map((sec) => (
        <section className="adm-sec" key={sec.id}>
          <h3 className="adm-sec-name">
            {sec.name} <span>{sec.slides.length}</span>
          </h3>
          <ol className="adm-slides">
            {sec.slides.map((s, i) => {
              n += 1;
              return (
                <li className="adm-slide" key={i}>
                  <span className="adm-slide-pic">
                    {s.picture ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={s.picture} alt="" loading="lazy" />
                    ) : null}
                    {s.video && <i className="adm-slide-video">▶ video</i>}
                  </span>
                  <span className="adm-slide-title">
                    <b>{n}</b> {s.title || 'Untitled'}
                  </span>
                </li>
              );
            })}
          </ol>
        </section>
      ))}
    </div>
  );
}

function IndustryCard({ ind, deck, job, busy, onUpload, onRemove }) {
  const input = useRef(null);
  const [over, setOver] = useState(false);
  const [open, setOpen] = useState(true);
  const mine = job && job.industry === ind.id;
  const working = mine && !job.error && job.phase !== 'done';
  const count = deck ? deck.slides : ind.original.reduce((a, s) => a + s.slides.length, 0);

  const pick = (files) => {
    const file = files?.[0];
    if (file && !busy) onUpload(ind.id, file);
  };

  return (
    <article
      className={`adm-card${over ? ' is-over' : ''}${working ? ' is-working' : ''}`}
      id={ind.id}
      onDragOver={(e) => {
        if (busy) return;
        e.preventDefault();
        setOver(true);
      }}
      onDragLeave={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOver(false);
      }}
      onDrop={(e) => {
        e.preventDefault();
        setOver(false);
        pick(e.dataTransfer.files);
      }}
    >
      <header className="adm-card-head">
        {ind.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img className="adm-card-img" src={ind.image} alt="" />
        ) : (
          <span className="adm-card-img" />
        )}
        <div className="adm-card-heading">
          <h2>{ind.name}</h2>
          {deck ? (
            <p className="adm-card-meta">
              <span className="adm-tag adm-tag--ppt">
                <PptIcon /> PowerPoint
              </span>
              <span>
                {deck.file} · {count} slides · uploaded {when(deck.uploadedAt)}
              </span>
            </p>
          ) : (
            <p className="adm-card-meta">
              <span className="adm-tag">Website content</span>
              <span>
                {ind.original.length} sections · {count} slides
              </span>
            </p>
          )}
        </div>
        <div className="adm-card-actions">
          <a className="adm-btn" href={`/industries/${ind.id}`} target="_blank" rel="noreferrer">
            Open page ↗
          </a>
          {deck && (
            <button type="button" className="adm-btn adm-btn--quiet" disabled={busy} onClick={() => onRemove(ind)}>
              Remove PowerPoint
            </button>
          )}
          <button type="button" className="adm-btn adm-btn--primary" disabled={busy} onClick={() => input.current?.click()}>
            <UploadIcon /> {deck ? 'Replace PowerPoint' : 'Upload PowerPoint'}
          </button>
          <input
            ref={input}
            type="file"
            accept={ACCEPT}
            hidden
            onChange={(e) => {
              pick(e.target.files);
              e.target.value = '';
            }}
          />
          <button
            type="button"
            className={`adm-toggle${open ? ' is-open' : ''}`}
            aria-expanded={open}
            aria-label={open ? 'Hide the slides' : 'Show the slides'}
            onClick={() => setOpen((o) => !o)}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M6 9l6 6 6-6" />
            </svg>
          </button>
        </div>
      </header>

      {mine && (
        <div className={`adm-progress${job.error ? ' is-error' : ''}`} role="status">
          <span className="adm-progress-text">{progressText(job)}</span>
          {!job.error && (
            <span className="adm-progress-bar">
              <i style={{ width: `${progressPct(job)}%` }} />
            </span>
          )}
        </div>
      )}

      {over && <div className="adm-drop">Drop the PowerPoint to replace {ind.name}&apos;s slides</div>}

      {open && (deck ? <DeckSlides deck={deck} /> : <OriginalSlides sections={ind.original} />)}
    </article>
  );
}

export default function AdminIndustries({ industries }) {
  const router = useRouter();
  const [decks, setDecks] = useState(() => Object.fromEntries(industries.map((i) => [i.id, i.deck])));
  const [job, setJob] = useState(null);
  const poll = useRef(null);
  const busy = !!job && !job.error && job.phase !== 'done';

  useEffect(() => () => clearTimeout(poll.current), []);
  // A server refresh (router.refresh) hands new props: take the decks it read.
  useEffect(() => {
    setDecks(Object.fromEntries(industries.map((i) => [i.id, i.deck])));
  }, [industries]);

  const follow = (id, industry, file) => {
    const tick = async () => {
      try {
        const res = await fetch(`/api/industry-decks?job=${encodeURIComponent(id)}`, { cache: 'no-store' });
        const j = await res.json();
        if (!res.ok) throw new Error(j.error || 'Lost the conversion');
        if (j.state === 'done') {
          setDecks((d) => ({ ...d, [industry]: j.deck }));
          setJob({ industry, file, phase: 'done' });
          router.refresh();
          return;
        }
        if (j.state === 'error') {
          setJob({ industry, file, error: j.error || 'The conversion failed.' });
          return;
        }
        setJob({ industry, file, phase: j.phase, done: j.done, total: j.total });
      } catch (e) {
        setJob({ industry, file, error: e.message });
        return;
      }
      poll.current = setTimeout(tick, 700);
    };
    tick();
  };

  const upload = (industry, file) => {
    setJob({ industry, file: file.name, phase: 'upload', pct: 0 });
    const form = new FormData();
    form.append('industry', industry);
    form.append('file', file);
    const xhr = new XMLHttpRequest();
    xhr.open('POST', '/api/industry-decks');
    xhr.upload.onprogress = (e) => {
      if (e.lengthComputable) setJob({ industry, file: file.name, phase: 'upload', pct: (e.loaded / e.total) * 100 });
    };
    xhr.onload = () => {
      let body = {};
      try {
        body = JSON.parse(xhr.responseText || '{}');
      } catch {}
      if (xhr.status >= 200 && xhr.status < 300 && body.job) {
        setJob({ industry, file: file.name, phase: 'export', done: 0, total: 0 });
        follow(body.job, industry, file.name);
      } else {
        setJob({ industry, file: file.name, error: body.error || `Upload failed (${xhr.status}).` });
      }
    };
    xhr.onerror = () => setJob({ industry, file: file.name, error: 'Upload failed: the dev server did not answer.' });
    xhr.send(form);
  };

  const remove = async (ind) => {
    const ok = window.confirm(
      `Remove the PowerPoint of ${ind.name}?\n\nIts page shows the website's own slides again. The uploaded file and its slide pictures are deleted from the project.`
    );
    if (!ok) return;
    const res = await fetch(`/api/industry-decks?industry=${encodeURIComponent(ind.id)}`, { method: 'DELETE' });
    if (!res.ok) {
      const j = await res.json().catch(() => ({}));
      window.alert(j.error || 'Could not remove it.');
      return;
    }
    setDecks((d) => ({ ...d, [ind.id]: null }));
    if (job?.industry === ind.id) setJob(null);
    router.refresh();
  };

  const uploaded = Object.values(decks).filter(Boolean).length;

  return (
    <div className="adm">
      <header className="adm-top">
        <a href="/" className="adm-brand" aria-label="Taskmaverick home">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo.svg" alt="Taskmaverick" width="180" height="25" />
        </a>
        <span className="adm-top-label">Admin</span>
        <nav className="adm-tabs" aria-label="Admin pages">
          <a href="/admin" className="adm-tab">
            Landing page
          </a>
          <a href="/admin/industries" className="adm-tab is-active" aria-current="page">
            Industries
          </a>
        </nav>
      </header>

      <main className="adm-main">
        <div className="adm-intro">
          <h1>Industries</h1>
          <p>
            Upload a PowerPoint to replace all of an industry&apos;s slides. Its page then shows the deck exactly as
            PowerPoint draws it, slide by slide, with the website&apos;s navbar. {uploaded} of {industries.length} industries
            use a PowerPoint.
          </p>
          <p className="adm-note">
            Converting needs this computer&apos;s Microsoft PowerPoint, and is only available while the site runs locally. Commit{' '}
            <code>content/industry-decks/</code> and <code>public/industries/decks/</code> to publish a deck.
          </p>
        </div>

        <nav className="adm-jump" aria-label="Industries">
          {industries.map((ind) => (
            <a key={ind.id} href={`#${ind.id}`} className={decks[ind.id] ? 'has-deck' : ''}>
              {ind.name}
            </a>
          ))}
        </nav>

        {industries.map((ind) => (
          <IndustryCard key={ind.id} ind={ind} deck={decks[ind.id]} job={job} busy={busy} onUpload={upload} onRemove={remove} />
        ))}
      </main>
    </div>
  );
}
