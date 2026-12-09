// THE LIVE SITE IS THE PUBLIC PAGES ONLY (the user, 2026-12-08: "make sure our next push doesn't include the admin dashboard, the storyboards etc..", and of the industries:
// "disable them (do not push their pages too)"). In production every page and API route that is not in PUBLIC answers "page not found": the admin dashboard, the
// storyboards and All videos, the video and assets libraries, the demos and the AI demo call, the dev stages, the industry pages. In development (`npm run dev`) nothing is
// blocked. Files with an extension (pictures, voices, scripts, the films' pieces) are not looked at here, but for the folders of public/ that only the internal pages use
// (the storyboard's captures, the voice samples, the video library, the industries' PowerPoint slides): those answer "not found" too, in case Vercel uploads them anyway.
// Their code stays in git (the landing's films read the storyboard's saved words when the site is built); .vercelignore also leaves the internal pages out of what is
// uploaded to Vercel. A new public page: add its path here.
import { NextResponse } from 'next/server';

const PUBLIC = new Set([
  '/',
  '/contact',
  '/terms',
  '/about',
  '/signin',
  '/api/contact',
  '/privacy-policy',
  '/privacy-policy-california',
  '/privacy-policy-gdpr',
]);

export function proxy(request) {
  if (process.env.NODE_ENV !== 'production') return NextResponse.next();
  const path = request.nextUrl.pathname.replace(/\/+$/, '') || '/';
  if (PUBLIC.has(path)) return NextResponse.next();
  // a path no route has: Next.js answers with its "not found" page and a 404
  return NextResponse.rewrite(new URL('/_not-public', request.url));
}

export const config = {
  // every path but Next's own files and files with an extension (the last part of the path has a dot), and every file of the internal folders of public/
  // (never /storyboard-art/, /tts/, /videos/, /demo-quality/: the landing's films use them)
  matcher: [
    '/((?!_next/|_vercel/|.*\\.[^/]*$).*)',
    '/storyboard/:path*',
    '/voice-samples/:path*',
    '/video-library/:path*',
    '/industries/decks/:path*',
  ],
};
