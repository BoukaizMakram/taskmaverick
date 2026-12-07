// THE SCRIPT OF A FILM AS A WORD DOCUMENT (the user, 2026-12-02: "when I select a video, on the right side I can see a document, it's suppose to be a word document I can
// download and it will give me the whole script in video, and if I click on it should show a window that looks exactly like word ... and if I right click a line I can have a
// preview from video on that specific line"; the file checked as data, the window NOT run in a browser).
// One model, two readers: the .docx that is downloaded (`docxOf`) and the Word-like window of the All videos page (components/StoryboardScriptDoc.jsx) are both drawn from
// `paragraphsOf(doc)`, so they say the same thing in the same order.
//   scriptScenes(plan)            the film's scenes in the order it plays them: the opening title, then each sentence [{id, n, at, to, label, says, title, closing}]
//                                 (`at`, `to`: the film's REAL seconds, from the second the scene's label comes in to the next one's; `says`: what the voice says, a narrator's
//                                 line without its "[pause]" marks; a film told without the narrator: the words on the screen)
//   scriptDocOf({name, plan, variation})   the document: {name, file, variation, seconds, narrated, scenes, words}
//   paragraphsOf(doc)             its paragraphs: {kind: 'title' | 'meta' | 'head' (a scene's time and label) | 'line' (what is said), text, scene?, time?, label?}
//   docxOf(doc)                   the .docx file's bytes (a Uint8Array): written here with no library, a zip of stored (uncompressed) parts, the least WordprocessingML Word
//                                 opens: [Content_Types].xml, _rels/.rels, word/document.xml, word/styles.xml, word/_rels/document.xml.rels. A4, margins of 2.54 cm, Aptos 12
// The document is a copy of the script: nothing typed in Word, or looked at in the window, changes the film.
import {shownVoice} from './remotion/efficiencyVoice.mjs';

const flat = s => String(s ?? '').replace(/\s+/g, ' ').trim();
export const scriptClock = seconds => { const s = Math.max(0, Math.round(seconds)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };
const countWords = text => (flat(text).match(/\S+/g) ?? []).length;

export function scriptScenes(plan) {
  const real = s => (plan.realAt ? plan.realAt(s) : s), said = (voice, lines) => shownVoice(voice ?? '') || flat((lines ?? []).join(' '));
  const scenes = [{id: 'title', at: 0, label: 'Title', says: said(plan.voiceTitle, plan.title?.lines), title: true, closing: false},
    ...[...(plan.captions ?? [])].sort((a, b) => a.at - b.at).map(c => ({id: c.id, at: Math.max(0, real(c.at)), label: c.closing ? 'Closing Title' : flat((c.kickerLines ?? [c.kicker ?? '']).join(' ')), says: said(c.voice, c.lines), title: false, closing: !!c.closing}))];
  scenes.forEach((s, i) => { s.n = i + 1; s.to = i + 1 < scenes.length ? scenes[i + 1].at : plan.seconds; });
  return scenes.filter(s => s.says);
}

const safeName = name => flat(name).replace(/[\\/:*?"<>|]+/g, ' ').replace(/\s+/g, ' ').trim() || 'Video';
export function scriptDocOf({name, plan, variation = ''}) {
  const scenes = scriptScenes(plan), doc = {name: flat(name) || 'Video', file: `${safeName(name)} - Script.docx`, variation: flat(variation), seconds: plan.seconds ?? 0, narrated: !!plan.narrated, scenes};
  doc.words = paragraphsOf(doc).reduce((n, p) => n + countWords(p.text), 0);
  return doc;
}

export function paragraphsOf(doc) {
  const meta = ['Video script', doc.variation, `${doc.scenes.length} line${doc.scenes.length === 1 ? '' : 's'}`, scriptClock(doc.seconds)].filter(Boolean).join(' · ');
  return [{kind: 'title', text: doc.name}, {kind: 'meta', text: meta},
    ...doc.scenes.flatMap(s => [{kind: 'head', scene: s.id, time: scriptClock(s.at), label: s.label, text: `${scriptClock(s.at)} ${s.label}`.trim()}, {kind: 'line', scene: s.id, text: s.says}])];
}

// ---- the .docx ----
const CRC = (() => { const t = new Uint32Array(256); for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
export const crc32 = bytes => { let c = 0xFFFFFFFF; for (let i = 0; i < bytes.length; i++) c = CRC[(c ^ bytes[i]) & 0xFF] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; };
// A zip of files as they are (method 0, stored): [{name, data: a string (UTF-8) or a Uint8Array}] -> Uint8Array
export function zipStore(files, date = new Date()) {
  const enc = new TextEncoder(), parts = [], central = [];
  const time = ((date.getHours() << 11) | (date.getMinutes() << 5) | (date.getSeconds() >> 1)) & 0xFFFF, day = ((Math.max(0, date.getFullYear() - 1980) << 9) | ((date.getMonth() + 1) << 5) | date.getDate()) & 0xFFFF;
  let offset = 0;
  for (const f of files) {
    const name = enc.encode(f.name), data = typeof f.data === 'string' ? enc.encode(f.data) : f.data, crc = crc32(data);
    const local = new DataView(new ArrayBuffer(30));
    local.setUint32(0, 0x04034b50, true); local.setUint16(4, 20, true); local.setUint16(6, 0x0800, true); local.setUint16(8, 0, true); local.setUint16(10, time, true); local.setUint16(12, day, true);
    local.setUint32(14, crc, true); local.setUint32(18, data.length, true); local.setUint32(22, data.length, true); local.setUint16(26, name.length, true); local.setUint16(28, 0, true);
    parts.push(new Uint8Array(local.buffer), name, data);
    const cen = new DataView(new ArrayBuffer(46));
    cen.setUint32(0, 0x02014b50, true); cen.setUint16(4, 20, true); cen.setUint16(6, 20, true); cen.setUint16(8, 0x0800, true); cen.setUint16(10, 0, true); cen.setUint16(12, time, true); cen.setUint16(14, day, true);
    cen.setUint32(16, crc, true); cen.setUint32(20, data.length, true); cen.setUint32(24, data.length, true); cen.setUint16(28, name.length, true); cen.setUint32(42, offset, true);
    central.push(new Uint8Array(cen.buffer), name);
    offset += 30 + name.length + data.length;
  }
  const size = central.reduce((n, p) => n + p.length, 0), end = new DataView(new ArrayBuffer(22));
  end.setUint32(0, 0x06054b50, true); end.setUint16(8, files.length, true); end.setUint16(10, files.length, true); end.setUint32(12, size, true); end.setUint32(16, offset, true);
  const all = [...parts, ...central, new Uint8Array(end.buffer)], out = new Uint8Array(all.reduce((n, p) => n + p.length, 0));
  let at = 0;
  for (const p of all) { out.set(p, at); at += p.length; }
  return out;
}

const esc = s => String(s ?? '').replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const W = 'xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"', HEAD = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n';
export const DOC_LOOK = {font: 'Aptos', size: 12, blue: '1271B7', gray: '7F7F7F', page: {w: 11906, h: 16838, margin: 1440}}; // (the page: A4 in twentieths of a point; the window draws the same)
const run = (text, props = '') => `<w:r>${props ? `<w:rPr>${props}</w:rPr>` : ''}<w:t xml:space="preserve">${esc(text)}</w:t></w:r>`;
const para = (style, runs) => `<w:p><w:pPr><w:pStyle w:val="${style}"/></w:pPr>${runs}</w:p>`;
const STYLES = `${HEAD}<w:styles ${W}>`
  + `<w:docDefaults><w:rPrDefault><w:rPr><w:rFonts w:ascii="${DOC_LOOK.font}" w:hAnsi="${DOC_LOOK.font}" w:eastAsia="${DOC_LOOK.font}" w:cs="Arial"/><w:sz w:val="${DOC_LOOK.size * 2}"/><w:szCs w:val="${DOC_LOOK.size * 2}"/><w:lang w:val="en-US"/></w:rPr></w:rPrDefault>`
  + '<w:pPrDefault><w:pPr><w:spacing w:after="160" w:line="278" w:lineRule="auto"/></w:pPr></w:pPrDefault></w:docDefaults>'
  + '<w:style w:type="paragraph" w:default="1" w:styleId="Normal"><w:name w:val="Normal"/><w:qFormat/></w:style>'
  + '<w:style w:type="paragraph" w:styleId="Title"><w:name w:val="Title"/><w:basedOn w:val="Normal"/><w:next w:val="Normal"/><w:qFormat/><w:pPr><w:spacing w:after="80" w:line="240" w:lineRule="auto"/></w:pPr><w:rPr><w:b/><w:sz w:val="52"/><w:szCs w:val="52"/></w:rPr></w:style>'
  + `<w:style w:type="paragraph" w:styleId="ScriptMeta"><w:name w:val="Script Meta"/><w:basedOn w:val="Normal"/><w:next w:val="Normal"/><w:qFormat/><w:pPr><w:spacing w:after="360"/></w:pPr><w:rPr><w:color w:val="${DOC_LOOK.gray}"/><w:sz w:val="20"/><w:szCs w:val="20"/></w:rPr></w:style>`
  + `<w:style w:type="paragraph" w:styleId="ScriptLabel"><w:name w:val="Script Label"/><w:basedOn w:val="Normal"/><w:next w:val="Normal"/><w:qFormat/><w:pPr><w:keepNext/><w:spacing w:before="200" w:after="40" w:line="240" w:lineRule="auto"/></w:pPr><w:rPr><w:b/><w:caps/><w:color w:val="${DOC_LOOK.blue}"/><w:sz w:val="18"/><w:szCs w:val="18"/></w:rPr></w:style>`
  + '<w:style w:type="paragraph" w:styleId="ScriptLine"><w:name w:val="Script Line"/><w:basedOn w:val="Normal"/><w:qFormat/><w:pPr><w:keepLines/></w:pPr></w:style>'
  + '</w:styles>';
export function docxOf(doc) {
  const body = paragraphsOf(doc).map(p => (p.kind === 'title' ? para('Title', run(p.text))
    : p.kind === 'meta' ? para('ScriptMeta', run(p.text))
    : p.kind === 'head' ? para('ScriptLabel', run(p.time, `<w:b w:val="0"/><w:caps w:val="0"/><w:color w:val="${DOC_LOOK.gray}"/>`) + (p.label ? run(`   ${p.label}`) : ''))
    : para('ScriptLine', run(p.text)))).join('');
  const {w, h, margin} = DOC_LOOK.page;
  const document = `${HEAD}<w:document ${W}><w:body>${body}<w:sectPr><w:pgSz w:w="${w}" w:h="${h}"/><w:pgMar w:top="${margin}" w:right="${margin}" w:bottom="${margin}" w:left="${margin}" w:header="708" w:footer="708" w:gutter="0"/></w:sectPr></w:body></w:document>`;
  return zipStore([
    {name: '[Content_Types].xml', data: `${HEAD}<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/><Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/></Types>`},
    {name: '_rels/.rels', data: `${HEAD}<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>`},
    {name: 'word/document.xml', data: document},
    {name: 'word/styles.xml', data: STYLES},
    {name: 'word/_rels/document.xml.rels', data: `${HEAD}<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>`},
  ]);
}
export const DOCX_TYPE = 'application/vnd.openxmlformats-officedocument.wordprocessingml.document';
