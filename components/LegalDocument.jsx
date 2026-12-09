// A legal document drawn from data (lib/legal/privacyPolicies.mjs): the Terms page's look (.legal-*), with paragraphs, lists and links as the company's
// published policy has them. Server component: no state, no client code.
import Navbar from '@/components/Navbar';
import SiteFooter from '@/components/SiteFooter';

// One run of text: a string, or {t, href?, b?, i?}
function Run({ r }) {
  if (typeof r === 'string') return r;
  let node = r.t;
  if (r.i) node = <em>{node}</em>;
  if (r.b) node = <b>{node}</b>;
  if (r.href) {
    const external = /^https?:/i.test(r.href);
    node = <a href={r.href} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{node}</a>;
  }
  return node;
}
const Runs = ({ runs }) => runs.map((r, i) => <Run key={i} r={r} />);

// The blocks as elements: consecutive list items make one list
function Blocks({ blocks }) {
  const out = [];
  for (let i = 0; i < blocks.length; i++) {
    const b = blocks[i];
    if (b.h) out.push(<h2 key={i}><Runs runs={b.h} /></h2>);
    else if (b.p) out.push(<p key={i}><Runs runs={b.p} /></p>);
    else if (b.li) {
      const items = [];
      const ordered = !!b.ol;
      while (i < blocks.length && blocks[i].li && !!blocks[i].ol === ordered) items.push(blocks[i++]);
      i--;
      const List = ordered ? 'ol' : 'ul';
      out.push(<List key={i}>{items.map((it, k) => <li key={k}><Runs runs={it.li} /></li>)}</List>);
    }
  }
  return out;
}

// WHAT THIS WEBSITE COLLECTS (security and legal audit of 2026-12-08, H3), said apart from the company's policy, which covers the product. Keep it true to the
// code: the contact form (app/api/contact/route.js, components/Contact.jsx), what is kept
// on the visitor's device (lib/i18n/LanguageProvider.jsx, components/LandingFilm.jsx, LandingToc.jsx, MobileReel.jsx, Landing.jsx). Have it reviewed by counsel.
export const WEBSITE_NOTICE = {
  updated: 'December 8, 2026',
  items: [
    ['The contact form', 'When you send the contact form, we receive the name, email address, company, team size, topic and message you type, and the address of the page you sent it from. It is delivered to our team, by email through our email service provider or into our team’s own tools, and used only to answer you and follow up on your request. To stop abuse, your IP address is held in our server’s memory for at most ten minutes. If the form cannot be delivered, your own email app opens with the message, and nothing reaches us until you send it.'],
    ['No tracking', 'This website uses no analytics, no advertising cookies and no tracking pixels, and it does not sell or share your personal information. Its fonts, pictures and videos are served by our own site, never loaded from other companies’ servers.'],
    ['What is kept on your device', 'To remember your choices, your browser keeps: your language (tm-lang), whether the videos’ captions are on (tm:captions), how the page’s chapter titles are shown (tm:lp-title), whether the videos fill the screen on a phone (tm:reel-full), the chapter you were on during this visit (lpActiveId, cleared when you close the tab), and one cookie, lpTocW, with the width you gave the chapter list. None of them identifies you, and you can clear them in your browser’s settings at any time.'],
    ['Hosting', 'The website is hosted by Vercel, Inc., which processes your IP address and the technical details of each request (browser, page, time) to deliver the site and keep it secure.'],
    ['Your requests', 'To ask what we hold about you, or to have it corrected or deleted, write to contact@taskmaverick.com. The rest of this policy, below, explains your rights in detail; California and EU / EEA residents also have the supplements linked at the bottom of this page.'],
  ],
};

export default function LegalDocument({ policy, title, updated, notice = null, related = [] }) {
  // the policy's own opening headings (its title, its date) are the page's header here
  const first = policy.blocks.findIndex((b) => !b.h);
  const blocks = policy.blocks.slice(Math.max(0, first));
  return (
    <div className="page">
      <Navbar />
      <main className="legal legal-doc">
        <header className="legal-head">
          <p className="legal-kicker">Taskmaverick, Inc.</p>
          <h1>{title}</h1>
          <p className="legal-updated">{updated}</p>
        </header>

        {notice ? (
          <section className="legal-note" aria-labelledby="legal-note-title">
            <h2 id="legal-note-title">About this website</h2>
            <p className="legal-updated">Added {notice.updated}</p>
            {notice.items.map(([term, text]) => (
              <p key={term}><b>{term}.</b> {text}</p>
            ))}
          </section>
        ) : null}

        <section className="legal-section">
          <Blocks blocks={blocks} />
        </section>

        {related.length ? (
          <nav className="legal-related" aria-label="Related policies">
            {related.map(([href, label]) => <a key={href} href={href}>{label}</a>)}
          </nav>
        ) : null}
      </main>
      <SiteFooter />
    </div>
  );
}
