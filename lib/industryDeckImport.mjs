// Server-only, local-only: turns an uploaded PowerPoint into an industry's deck (see lib/industryUploads.mjs
// for where it lives and what the manifest holds). PowerPoint itself draws the slides (scripts/pptx-export.ps1,
// COM automation: Windows with Microsoft PowerPoint installed), then sharp makes WebP pictures and thumbnails
// (PNG when sharp is missing). Used by /api/industry-decks (the admin dashboard) and scripts/industry-deck.mjs.

import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { spawn } from 'node:child_process';

import { INDUSTRY_DECKS } from './industryDecks.js';
import { DECKS_DIR, DECKS_PUBLIC, SOURCES_DIR, deckFile, isIndustry } from './industryUploads.mjs';

export const SLIDE_WIDTH = 2560; // px of a slide's picture: crisp on a big screen, and up to ~200% zoom
export const THUMB_WIDTH = 480; // px of a thumbnail (the slides pane, the sorter, the admin)
export const PPT_EXTS = ['.pptx', '.pptm', '.ppsx', '.ppsm', '.potx', '.ppt', '.pps'];
const EXPORT_TIMEOUT = 20 * 60 * 1000;
const SCRIPT = path.join(process.cwd(), 'scripts', 'pptx-export.ps1');

const pad3 = (n) => String(n).padStart(3, '0');
const num = (v) => (Number.isFinite(Number(v)) ? Number(v) : 0);
// PowerShell 5.1's ConvertTo-Json may give a lone item, or {value: [...]}, for an array.
const arr = (x) => (Array.isArray(x) ? x : x && Array.isArray(x.value) ? x.value : x == null ? [] : [x]);
const stampOf = (d) => d.toISOString().replace(/[-:T]/g, '').replace(/\..*$/, '');

function runExport(input, out, onProgress) {
  return new Promise((resolve, reject) => {
    if (process.platform !== 'win32') {
      reject(new Error('Converting a PowerPoint needs Windows with Microsoft PowerPoint installed.'));
      return;
    }
    const child = spawn(
      'powershell.exe',
      ['-NoProfile', '-NonInteractive', '-ExecutionPolicy', 'Bypass', '-File', SCRIPT, '-In', input, '-Out', out, '-Width', String(SLIDE_WIDTH)],
      { windowsHide: true }
    );
    let buf = '';
    let err = '';
    let failure = null;
    const handle = (line) => {
      let m;
      if ((m = /^TOTAL (\d+)/.exec(line))) onProgress?.({ phase: 'export', done: 0, total: Number(m[1]) });
      else if ((m = /^SLIDE (\d+) (\d+)/.exec(line))) onProgress?.({ phase: 'export', done: Number(m[1]), total: Number(m[2]) });
      else if (line.startsWith('ERROR ')) failure = line.slice(6);
    };
    const timer = setTimeout(() => {
      failure = 'PowerPoint took more than 20 minutes, so it was stopped.';
      child.kill();
    }, EXPORT_TIMEOUT);
    child.stdout.setEncoding('utf8');
    child.stdout.on('data', (chunk) => {
      buf += chunk;
      let i;
      while ((i = buf.indexOf('\n')) >= 0) {
        const line = buf.slice(0, i).trim();
        buf = buf.slice(i + 1);
        if (line) handle(line);
      }
    });
    child.stderr.setEncoding('utf8');
    child.stderr.on('data', (c) => {
      err += c;
    });
    child.on('error', (e) => {
      clearTimeout(timer);
      reject(e);
    });
    child.on('close', (code) => {
      clearTimeout(timer);
      if (buf.trim()) handle(buf.trim());
      if (code === 0 && !failure) resolve();
      else {
        const tail = err.trim().split(/\r?\n/).filter(Boolean).slice(-3).join(' ');
        reject(new Error(failure || tail || `The PowerPoint export stopped (exit ${code}).`));
      }
    });
  });
}

async function loadSharp() {
  try {
    const m = await import('sharp');
    return m.default || m;
  } catch {
    return null;
  }
}

// A slide's name: its title placeholder, else the first line of its first text, else "Slide <n>".
function titleOf(title, texts, n) {
  const t = String(title || '').trim() || String(texts[0] || '').split('\n')[0].trim();
  if (!t) return `Slide ${n}`;
  return t.length > 90 ? `${t.slice(0, 87).trimEnd()}…` : t;
}

// PowerPoint's sections over the VISIBLE slides, in order ({name, start, count}); none in the deck:
// one section named after the industry, marked `auto` (the viewer then shows no section headers).
function sectionsOf(raw, slides, fallbackName) {
  const names = arr(raw.sections).map((s) => String(s?.name || '').trim());
  if (!names.length) return [{ name: fallbackName, start: 0, count: slides.length, auto: true }];
  const out = [];
  slides.forEach((s, i) => {
    const idx = Math.max(1, s.section || 1);
    const last = out[out.length - 1];
    if (last && last.idx === idx) last.count++;
    else out.push({ idx, name: names[idx - 1] || `Section ${idx}`, start: i, count: 1 });
  });
  return out.map(({ idx, ...s }) => s);
}

/**
 * Converts `source` (a PowerPoint file on disk) into the deck of `industry` and returns its manifest.
 * onProgress({phase: 'export' | 'images', done, total}) follows the work.
 */
export async function importDeck({ industry, source, originalName, onProgress } = {}) {
  if (!isIndustry(industry)) throw new Error(`Unknown industry "${industry}".`);
  const tmp = await fs.mkdtemp(path.join(os.tmpdir(), `tm-deck-${industry}-`));
  const stamp = stampOf(new Date());
  const dir = path.join(DECKS_PUBLIC, industry, stamp);
  let made = false;
  try {
    await runExport(path.resolve(source), tmp, onProgress);
    const raw = JSON.parse((await fs.readFile(path.join(tmp, 'export.json'), 'utf8')).replace(/^﻿/, ''));
    const list = arr(raw.slides);
    if (!list.length) throw new Error('This PowerPoint has no visible slide.');

    await fs.mkdir(dir, { recursive: true });
    made = true;
    const url = (f) => `/industries/decks/${industry}/${stamp}/${f}`;
    const sharp = await loadSharp();
    const slides = [];
    for (let i = 0; i < list.length; i++) {
      const s = list[i];
      const n = i + 1;
      const png = path.join(tmp, String(s.image));
      let image;
      let thumb;
      if (sharp) {
        await sharp(png).webp({ quality: 90 }).toFile(path.join(dir, `slide-${pad3(n)}.webp`));
        await sharp(png).resize({ width: THUMB_WIDTH }).webp({ quality: 82 }).toFile(path.join(dir, `thumb-${pad3(n)}.webp`));
        image = url(`slide-${pad3(n)}.webp`);
        thumb = url(`thumb-${pad3(n)}.webp`);
      } else {
        await fs.copyFile(png, path.join(dir, `slide-${pad3(n)}.png`));
        image = thumb = url(`slide-${pad3(n)}.png`);
      }
      const videos = [];
      for (const v of arr(s.videos)) {
        if (!v || !v.file) continue;
        const file = String(v.file);
        await fs.copyFile(path.join(tmp, file), path.join(dir, file));
        videos.push({ src: url(file), x: num(v.x), y: num(v.y), w: num(v.w), h: num(v.h) });
      }
      const texts = arr(s.texts).map((t) => String(t || '').trim()).filter(Boolean);
      slides.push({
        n,
        image,
        thumb,
        title: titleOf(s.title, texts, n),
        texts,
        notes: String(s.notes || '').trim(),
        section: num(s.section),
        videos,
      });
      onProgress?.({ phase: 'images', done: n, total: list.length });
    }

    const manifest = {
      version: 1,
      industry,
      file: originalName || path.basename(source),
      uploadedAt: new Date().toISOString(),
      stamp,
      slideWidth: num(raw.slideWidth),
      slideHeight: num(raw.slideHeight),
      width: num(raw.width),
      height: num(raw.height),
      sections: sectionsOf(raw, slides, INDUSTRY_DECKS[industry].name),
      slides: slides.map(({ section, ...s }) => s),
    };

    await fs.mkdir(DECKS_DIR, { recursive: true });
    const file = deckFile(industry);
    await fs.writeFile(`${file}.tmp`, `${JSON.stringify(manifest, null, 2)}\n`, 'utf8');
    await fs.rename(`${file}.tmp`, file);

    // The deck's older pictures go once the new manifest points at the new ones.
    const root = path.join(DECKS_PUBLIC, industry);
    for (const name of await fs.readdir(root)) {
      if (name !== stamp) await fs.rm(path.join(root, name), { recursive: true, force: true });
    }
    return manifest;
  } catch (e) {
    if (made) await fs.rm(dir, { recursive: true, force: true }).catch(() => {});
    throw e;
  } finally {
    await fs.rm(tmp, { recursive: true, force: true }).catch(() => {});
  }
}

// Keeps the uploaded file (git-ignored) so the deck can be converted again; returns its path.
export async function keepSource(industry, buffer, originalName) {
  const ext = path.extname(String(originalName || '')).toLowerCase();
  if (!PPT_EXTS.includes(ext)) throw new Error('Unsupported file type.');
  await fs.mkdir(SOURCES_DIR, { recursive: true });
  for (const name of await fs.readdir(SOURCES_DIR)) {
    if (path.parse(name).name === industry) await fs.rm(path.join(SOURCES_DIR, name), { force: true });
  }
  const file = path.join(SOURCES_DIR, `${industry}${ext}`);
  await fs.writeFile(file, buffer);
  return file;
}

// Removes an industry's deck (manifest, pictures, uploaded file): its generated content shows again.
export async function removeDeck(industry) {
  if (!isIndustry(industry)) throw new Error(`Unknown industry "${industry}".`);
  await fs.rm(deckFile(industry), { force: true });
  await fs.rm(path.join(DECKS_PUBLIC, industry), { recursive: true, force: true });
  try {
    for (const name of await fs.readdir(SOURCES_DIR)) {
      if (path.parse(name).name === industry) await fs.rm(path.join(SOURCES_DIR, name), { force: true });
    }
  } catch {}
}
