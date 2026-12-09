/** @type {import('next').NextConfig} */

// The keys (ElevenLabs, Gemini, OpenAI) are read from ~/.secrets/taskmaverick.env, outside the project (lib/secretEnv.mjs). On Vercel they are the project's
// Environment Variables and the file is not there.
import './lib/secretEnv.mjs';

// Baseline security headers applied to every response. These are safe for a
// static marketing site and do not change how any page looks or behaves:
//  - nosniff            → stop MIME-type sniffing
//  - X-Frame-Options    → block being iframed by other origins (clickjacking)
//  - Referrer-Policy    → don't leak full URLs to third parties
//  - Permissions-Policy → deny powerful features the site never uses
//  - HSTS               → force HTTPS (only takes effect once served over TLS)
//  - Content-Security-Policy (audit of 2026-12-08, L1): ENFORCED only for the directives
//    that cannot change how a page runs (no plugins, no <base> hijack, no framing by other
//    sites, forms post only to this site). The FULL policy (scripts, styles, media, fonts,
//    connections from this site only) is sent REPORT-ONLY in production: the browser logs
//    what it would block, nothing is blocked. Once a production build shows no report in
//    the console on every public page, rename CSP_REPORT_ONLY's header to
//    'Content-Security-Policy' (Next.js's inline bootstrap needs 'unsafe-inline' or nonces).
const PROD = process.env.NODE_ENV === 'production';
const CSP_ENFORCED = "base-uri 'self'; object-src 'none'; frame-ancestors 'self'; form-action 'self'";
const CSP_REPORT_ONLY = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "media-src 'self' data: blob:",
  "font-src 'self' data:",
  "connect-src 'self'",
  "worker-src 'self' blob:",
  "frame-src 'self'",
  "manifest-src 'self'",
  "base-uri 'self'",
  "object-src 'none'",
  "frame-ancestors 'self'",
  "form-action 'self'",
].join('; ');
const securityHeaders = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
  { key: 'Strict-Transport-Security', value: 'max-age=31536000; includeSubDomains' },
  { key: 'Content-Security-Policy', value: CSP_ENFORCED },
  ...(PROD ? [{ key: 'Content-Security-Policy-Report-Only', value: CSP_REPORT_ONLY }] : []),
];

const nextConfig = {
  reactStrictMode: true,
  // Don't advertise the framework/version in the X-Powered-By header.
  poweredByHeader: false,
  // The site never uses next/image, so the image optimizer (/_next/image) is switched off: the
  // endpoint behind several Next.js advisories (SSRF, SVG / AVIF code execution) then serves nothing (audit of 2026-12-08, C1).
  images: { unoptimized: true },
  // The storyboard's saved boards (content/storyboard/<board>.json: the variation each board plays, retyped words, comments) are read by /api/storyboard in production too, so they have to
  // be in that function (they are read by a path made at run time, which the tracing cannot follow); their backups are not needed there
  outputFileTracingIncludes: { '/api/storyboard': ['./content/storyboard/*.json'] },
  outputFileTracingExcludes: { '/api/storyboard': ['./content/storyboard/backups/**/*'] },
  async headers() {
    return [
      { source: '/:path*', headers: securityHeaders },
      // The AI demo call listens to the visitor, so it alone may ask for the
      // microphone. Later entries win for a key.
      { source: '/demo-ai', headers: [{ key: 'Permissions-Policy', value: 'camera=(), microphone=(self), geolocation=()' }] },
    ];
  },
};

export default nextConfig;
