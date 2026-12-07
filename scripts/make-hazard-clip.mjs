// THE HAZARD'S RECORDING (Auditing Effectively, 2026-12-05): three ChatGPT photographs of one hazard (the corridor, the damaged outlet, its exposed wires), each pushed in
// slowly and cross-faded into the next, as mt-fire-drill.mp4 was made. Frames by sharp (the pictures enlarged first, so a crop of whole px never shimmers), the file by ffmpeg.
//   node scripts/make-hazard-clip.mjs [ffmpeg]     reads public/storyboard-art/ae-hazard-wide.jpg, -medium.jpg, -close.jpg, writes ae-hazard.mp4 there (copy it to the render
//   project's public/storyboard-art/ too). ffmpeg: FFMPEG_PATH, the argument, or `ffmpeg` on the PATH (the Python package imageio-ffmpeg has one).
import {mkdir, rm} from 'node:fs/promises';
import {spawnSync} from 'node:child_process';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import sharp from 'sharp';
const DIR = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'public', 'storyboard-art'), OUT = path.join(DIR, 'ae-hazard.mp4'), FFMPEG = process.argv[2] ?? process.env.FFMPEG_PATH ?? 'ffmpeg';
const W = 1280, H = 720, FPS = 30, FADE = 0.4;
// (the corridor is short: the film's recipient watches about two seconds of it, and what he must see by then is the outlet)
// (`box`: the part of the picture used, in its own px, 16:9; `at`: what the push goes to, 0 to 1 of that part; `z`: how far it is pushed in)
const SEGS = [
  {file: 'ae-hazard-wide.jpg', from: 0, to: 1.4, z: 1.12, at: [0.585, 0.7], box: [0, 0, 1672, 941]},
  {file: 'ae-hazard-medium.jpg', from: 1.0, to: 3.4, z: 1.14, at: [0.5, 0.58], box: [0, 0, 1672, 941]},
  {file: 'ae-hazard-close.jpg', from: 3.0, to: 6.2, z: 1.12, at: [0.52, 0.48], box: [690, 20, 982, 552]}, // (its wires and its burn, without the cover's face)
];
const TOTAL = 6.2, K = 2;
for (const s of SEGS) {
  const [x, y, w, h] = s.box;
  s.w = Math.round(w * K * (s.file === 'ae-hazard-close.jpg' ? 1.5 : 1)); s.h = Math.round(s.w * 9 / 16);
  s.buf = await sharp(path.join(DIR, s.file)).extract({left: x, top: y, width: w, height: Math.min(h, Math.round(w * 9 / 16))}).resize(s.w, s.h, {kernel: 'lanczos3'}).png().toBuffer();
}
const ease = p => p * p * (3 - 2 * p);
const frameOf = async (s, t) => {
  const p = Math.min(1, Math.max(0, (t - s.from) / (s.to - s.from))), z = 1 + (s.z - 1) * p; // (the push is steady: it never stops inside a shot)
  const w = Math.round(s.w / z), h = Math.round(w * 9 / 16), left = Math.round(Math.min(s.w - w, Math.max(0, s.at[0] * s.w - w / 2 - (s.at[0] - 0.5) * w * 0.0))), top = Math.round(Math.min(s.h - h, Math.max(0, s.at[1] * s.h - h / 2)));
  return sharp(s.buf).extract({left: Math.min(left, s.w - w), top: Math.min(top, s.h - h), width: w, height: h}).resize(W, H, {kernel: 'lanczos3'}).removeAlpha().raw().toBuffer();
};
const tmp = path.join(DIR, '..', '..', 'exports', 'hazard-clip-frames'); await rm(tmp, {recursive: true, force: true}); await mkdir(tmp, {recursive: true});
const n = Math.round(TOTAL * FPS);
for (let f = 0; f < n; f++) {
  const t = f / FPS, on = SEGS.filter(s => t >= s.from && t < s.to + 1e-6);
  let px = await frameOf(on[0], t);
  if (on[1]) { const b = await frameOf(on[1], t), p = ease(Math.min(1, (t - on[1].from) / FADE)), out = Buffer.alloc(px.length); for (let i = 0; i < px.length; i++) out[i] = px[i] + (b[i] - px[i]) * p; px = out; }
  await sharp(px, {raw: {width: W, height: H, channels: 3}}).jpeg({quality: 95}).toFile(path.join(tmp, `f${String(f).padStart(4, '0')}.jpg`));
}
const r = spawnSync(FFMPEG, ['-y', '-loglevel', 'error', '-framerate', String(FPS), '-i', path.join(tmp, 'f%04d.jpg'), '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '24', '-preset', 'slow', '-movflags', '+faststart', '-an', OUT], {encoding: 'utf8'});
if (r.status !== 0) { console.error(r.stderr); process.exit(1); }
await rm(tmp, {recursive: true, force: true});
console.log(`${n} frames -> ${OUT}`);
