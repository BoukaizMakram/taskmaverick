import { promises as fs } from 'fs';
import path from 'path';
import { CUTS } from '@/lib/remotion/cuts.mjs';

// A PICTURE THAT REPLACES ONE OF A FILM'S (the user, 2026-12-07: "an editable version of the video ... replace images"; written, NOT tested). The editable still of a
// film (components/StoryboardCutStill.jsx) posts the file here:
//   POST multipart { file, board } -> { path, renders }
// It is written to public/storyboard-art/replaced/<board>/ (with the films' other pictures, so it is committed with them and the deployed site has it), and copied to
// the render project's public/ when that project is on this machine (`renders`: whether it was), so a render shows it too. What says which picture it replaces is
// kept with the film's words (lib/remotion/cutReplaced.mjs); nothing here changes a film. Local development only: it writes files in the source tree; production
// answers 404.
export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const EXT = new Set(['.png', '.jpg', '.jpeg', '.webp', '.gif', '.avif']);
const MAX_BYTES = 20 * 1024 * 1024;
const RENDERS = 'D:/Documents/Saas/videos/public'; // (the Remotion project that renders the films)

const safeName = original => {
  const ext = path.extname(String(original || '')).toLowerCase();
  const base = path.basename(String(original || 'picture'), path.extname(String(original || ''))).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 40) || 'picture';
  return { base, ext };
};

export async function POST(request) {
  if (process.env.NODE_ENV === 'production') return new Response(null, { status: 404 });
  if (request.headers.get('origin') !== new URL(request.url).origin) return Response.json({ error: 'This must come from this site.' }, { status: 403 });
  let form;
  try { form = await request.formData(); } catch { return Response.json({ error: 'A file was expected.' }, { status: 400 }); }
  const file = form.get('file'), board = String(form.get('board') ?? '');
  if (!CUTS[board] || !/^[a-z0-9-]{1,60}$/.test(board)) return Response.json({ error: 'Unknown video.' }, { status: 400 });
  if (!file || typeof file.arrayBuffer !== 'function') return Response.json({ error: 'No file.' }, { status: 400 });
  const { base, ext } = safeName(file.name);
  if (!EXT.has(ext)) return Response.json({ error: 'A picture is a PNG, JPG, WebP, GIF or AVIF file.' }, { status: 415 });
  const bytes = Buffer.from(await file.arrayBuffer());
  if (!bytes.length || bytes.length > MAX_BYTES) return Response.json({ error: 'The picture is empty or over 20 MB.' }, { status: 413 });
  const name = `${Date.now().toString(36)}-${base}${ext}`, folder = ['storyboard-art', 'replaced', board];
  try {
    const dir = path.join(process.cwd(), 'public', ...folder);
    await fs.mkdir(dir, { recursive: true });
    await fs.writeFile(path.join(dir, name), bytes);
    let renders = false;
    try { // (the render project, when it is here: its own copy, as the films' other pictures have)
      await fs.access(RENDERS);
      const there = path.join(RENDERS, ...folder);
      await fs.mkdir(there, { recursive: true });
      await fs.writeFile(path.join(there, name), bytes);
      renders = true;
    } catch { /* no render project on this machine: the site has the picture, a render would not */ }
    return Response.json({ path: `/${folder.join('/')}/${name}`, renders });
  } catch (error) { return Response.json({ error: error.message || 'The picture could not be kept.' }, { status: 500 }); }
}
