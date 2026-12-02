// Server-only: the PowerPoint decks uploaded for the industries (the admin dashboard at
// /admin/industries, `node scripts/industry-deck.mjs`). An uploaded deck REPLACES the industry's
// generated content (lib/industryDecks.js) everywhere: /industries/<id> shows it as PowerPoint
// slides (components/IndustryDeck.jsx), and the /industries index and the Cases page list its
// slides. Removing it brings the generated content back.
//
//   content/industry-decks/<id>.json                      the deck's manifest (committed: the deployed site reads it)
//   public/industries/decks/<id>/<stamp>/slide-001.webp   the slides as PowerPoint draws them, their thumbnails, videos
//   content/industry-decks/sources/<id>.pptx              the file that was uploaded (git-ignored; kept to convert again)
//
// Manifest: {version, industry, file, uploadedAt, stamp, slideWidth, slideHeight (points), width, height (px),
//   sections: [{name, start, count, auto?}], slides: [{n, image, thumb, title, texts, notes, videos: [{src, x, y, w, h}]}]}
// (a video's x y w h are fractions of the slide). Read on every request in dev, at build time in production.

import fs from 'node:fs';
import path from 'node:path';

import { INDUSTRY_DECKS, INDUSTRY_ORDER } from './industryDecks.js';

export const DECKS_DIR = path.join(process.cwd(), 'content', 'industry-decks');
export const DECKS_PUBLIC = path.join(process.cwd(), 'public', 'industries', 'decks');
export const SOURCES_DIR = path.join(DECKS_DIR, 'sources');

export const isIndustry = (id) => typeof id === 'string' && Object.prototype.hasOwnProperty.call(INDUSTRY_DECKS, id);

export function deckFile(id) {
  return path.join(DECKS_DIR, `${id}.json`);
}

// The uploaded deck of an industry, or null when it has none (or its manifest is unreadable).
export function readDeck(id) {
  if (!isIndustry(id)) return null;
  try {
    const deck = JSON.parse(fs.readFileSync(deckFile(id), 'utf8'));
    if (!deck || !Array.isArray(deck.slides) || !deck.slides.length) return null;
    if (!Array.isArray(deck.sections) || !deck.sections.length) {
      deck.sections = [{ name: INDUSTRY_DECKS[id].name, start: 0, count: deck.slides.length, auto: true }];
    }
    return deck;
  } catch {
    return null;
  }
}

// What the admin lists for a deck (no per-slide texts).
export function deckSummary(deck) {
  if (!deck) return null;
  return {
    file: deck.file,
    uploadedAt: deck.uploadedAt,
    slides: deck.slides.length,
    width: deck.width,
    height: deck.height,
    sections: deck.sections.map((s) => ({ name: s.name, start: s.start, count: s.count, auto: !!s.auto })),
    thumbs: deck.slides.map((s) => ({ n: s.n, thumb: s.thumb, title: s.title, videos: (s.videos || []).length })),
  };
}

// An uploaded deck in the shape of lib/industryDecks.js's INDUSTRY_DECKS[id] (sections of slides with
// a title, a text and a picture), so the /industries index and the Cases page show its slides.
export function deckContent(id) {
  const deck = readDeck(id);
  if (!deck) return null;
  const base = INDUSTRY_DECKS[id];
  return {
    id,
    name: base.name,
    image: base.image,
    fromDeck: true,
    sections: deck.sections.map((sec, i) => {
      const slides = deck.slides.slice(sec.start, sec.start + sec.count);
      return {
        id: `${id}-deck-${i + 1}`,
        name: sec.name,
        thumb: slides[0]?.thumb || null,
        slides: slides.map((s) => ({
          title: s.title,
          text: (s.texts || []).filter((t) => t && t !== s.title).join('\n'),
          media: { type: 'image', src: s.image },
        })),
      };
    }),
  };
}

// {[industry id]: deckContent} for every industry that has an uploaded deck.
export function deckOverrides() {
  const out = {};
  for (const id of INDUSTRY_ORDER) {
    const c = deckContent(id);
    if (c) out[id] = c;
  }
  return out;
}
