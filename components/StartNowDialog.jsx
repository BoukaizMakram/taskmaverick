'use client';

// THE START NOW POPUP (the user, 2026-12-09: "when I hit start now show a pop up saying start now at a low price of 9$"; written, NOT looked at). Opened by every
// "Start Now" of the site (lib/startNow.js `openStartNow`), mounted once in app/layout.jsx. The browser's own modal <dialog>: it keeps the keyboard inside, Esc closes it,
// a click on the dimmed page round it closes it too. In the contact page's look (app/globals.css `.sn-*`, next to `.cf-*`): the pale card with the brand's hairline label,
// the title with its word that matters in bold blue, the price big; "Get Started" takes the visitor to the contact form with Pricing picked (/contact?topic=pricing).
import { useEffect, useRef } from 'react';

import { useT } from '@/lib/i18n/LanguageProvider';
import { START_NOW_EVENT, START_PRICE } from '@/lib/startNow';

export default function StartNowDialog() {
  const t = useT();
  const box = useRef(null);

  useEffect(() => {
    const open = () => {
      const d = box.current;
      if (d && !d.open) d.showModal();
    };
    window.addEventListener(START_NOW_EVENT, open);
    return () => window.removeEventListener(START_NOW_EVENT, open);
  }, []);

  const close = () => box.current?.close();
  // a press on the dimmed page (the <dialog> itself, outside its card) closes it
  const onPress = (e) => {
    if (e.target === box.current) close();
  };

  return (
    <dialog ref={box} className="sn-dialog" aria-labelledby="sn-title" onClick={onPress}>
      <div className="sn-card">
        <button type="button" className="sn-close" onClick={close} aria-label={t('Close')}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M6 6l12 12M18 6 6 18" />
          </svg>
        </button>
        <p className="sn-label">
          <i />
          {t('Start Now')}
        </p>
        <h2 id="sn-title" className="sn-title">
          {t('Start now at a low price of')}
        </h2>
        <p className="sn-price" aria-label={`${START_PRICE} ${t('per month')}`}>
          {START_PRICE}
          <span className="sn-per">{t('per month')}</span>
        </p>
        <a className="sn-go" href="/contact?topic=pricing">
          {t('Get Started')}
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </a>
      </div>
    </dialog>
  );
}
