#!/usr/bin/env node
// An industry's PowerPoint from the command line (the same work as the admin dashboard's
// "Upload PowerPoint" at /admin/industries; lib/industryDeckImport.mjs). Windows + PowerPoint.
//
//   node scripts/industry-deck.mjs <industry> <deck.pptx>   convert the deck and make it the industry's slides
//   node scripts/industry-deck.mjs <industry> --again       convert the last uploaded file again
//   node scripts/industry-deck.mjs <industry> --remove      remove the deck (the generated slides show again)
//   node scripts/industry-deck.mjs --list                   which industries have a deck

import fs from 'node:fs';
import path from 'node:path';

import { INDUSTRY_ORDER } from '../lib/industryDecks.js';
import { SOURCES_DIR, readDeck } from '../lib/industryUploads.mjs';
import { importDeck, keepSource, removeDeck } from '../lib/industryDeckImport.mjs';

const [industry, arg] = process.argv.slice(2);

function usage(code = 1) {
  console.log('Usage: node scripts/industry-deck.mjs <industry> <deck.pptx> | --again | --remove');
  console.log('       node scripts/industry-deck.mjs --list');
  console.log(`Industries: ${INDUSTRY_ORDER.join(', ')}`);
  process.exit(code);
}

if (!industry || industry === '--help' || industry === '-h') usage(industry ? 0 : 1);

if (industry === '--list') {
  for (const id of INDUSTRY_ORDER) {
    const d = readDeck(id);
    console.log(`${id.padEnd(16)} ${d ? `${d.file} · ${d.slides.length} slides · ${d.uploadedAt}` : '(website content)'}`);
  }
  process.exit(0);
}

if (!INDUSTRY_ORDER.includes(industry)) {
  console.error(`Unknown industry "${industry}".`);
  usage();
}

if (arg === '--remove') {
  await removeDeck(industry);
  console.log(`Removed the deck of ${industry}.`);
  process.exit(0);
}

let source;
let name;
if (arg === '--again') {
  const kept = fs.existsSync(SOURCES_DIR) && fs.readdirSync(SOURCES_DIR).find((f) => path.parse(f).name === industry);
  if (!kept) {
    console.error(`No uploaded file is kept for ${industry}.`);
    process.exit(1);
  }
  source = path.join(SOURCES_DIR, kept);
  name = readDeck(industry)?.file || kept;
} else if (arg) {
  if (!fs.existsSync(arg)) {
    console.error(`No such file: ${arg}`);
    process.exit(1);
  }
  name = path.basename(arg);
  source = await keepSource(industry, fs.readFileSync(arg), name);
} else {
  usage();
}

let last = '';
const deck = await importDeck({
  industry,
  source,
  originalName: name,
  onProgress: ({ phase, done, total }) => {
    const line = `${phase === 'export' ? 'PowerPoint' : 'Pictures'} ${done}/${total}`;
    if (line !== last) process.stdout.write(`\r${(last = line).padEnd(30)}`);
  },
});
console.log(`\n${industry}: ${deck.slides.length} slides in ${deck.sections.length} section(s) from ${deck.file}.`);
