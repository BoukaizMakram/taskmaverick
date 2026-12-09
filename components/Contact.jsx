'use client';
// THE CONTACT PAGE (/contact; the user, 2026-12-08: "add a contact form that looks like the website with a very good design just like the videos we have with good
// illustrations and doesn't look childish nor messy, beautiful and clean"). In the landing videos' MOTION LOOK, as their thumbnails are: the pale backdrop with the look's
// two giant outlines, the section's label with its hairline, a title whose words that matter are bold in the brand's blue, an original illustration (ContactArt.jsx), and
// the form as a white card set on the backdrop with a long soft shadow. On a phone (900 px and under) the form comes right under the title on a plain white band, with no
// illustration (the user, 2026-12-09). Styles: app/globals.css `.cf-*`.
// Sending: POST /api/contact (app/api/contact/route.js). While no way of sending is set up on the server (it answers 501), the message is opened in the visitor's email
// app instead, ready to send to contact@taskmaverick.com.
import {useEffect, useState} from 'react';

import {useT} from '@/lib/i18n/LanguageProvider';
import ContactArt from './ContactArt';

const MAIL = 'contact@taskmaverick.com';
export const TOPICS = [
  {id: 'demo', label: 'A Demo'},
  {id: 'pricing', label: 'Pricing'},
  {id: 'support', label: 'Support'},
  {id: 'partnership', label: 'Partnership'},
  {id: 'other', label: 'Something Else'},
];
export const SIZES = ['1 – 10', '11 – 50', '51 – 200', '201 – 1,000', '1,000+'];
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const EMPTY = {topic: 'demo', name: '', email: '', company: '', size: '', message: '', website: ''};

function check(form) {
  const errors = {};
  if (!form.name.trim()) errors.name = 'Please tell us your name.';
  if (!form.email.trim()) errors.email = 'We need your email to write back.';
  else if (!EMAIL.test(form.email.trim())) errors.email = 'This email doesn’t look right.';
  if (!form.message.trim()) errors.message = 'Tell us a little about what you need.';
  return errors;
}

function mailtoOf(form, topicLabel) {
  const subject = `${topicLabel} · ${form.name.trim()}${form.company.trim() ? ` (${form.company.trim()})` : ''}`;
  const body = [
    `Name: ${form.name.trim()}`,
    `Email: ${form.email.trim()}`,
    form.company.trim() ? `Company: ${form.company.trim()}` : null,
    form.size ? `Team size: ${form.size}` : null,
    '',
    form.message.trim(),
  ].filter(x => x != null).join('\n');
  return `mailto:${MAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

// the look's two giant outlines behind everything (lib/remotion/motionCore.mjs `DECO`, placed for the page; its `octagon`, copied so the page does not load the films' code)
const octagon = (x, y, r, turn = 0) => Array.from({length: 8}, (_, i) => { const a = ((turn + 22.5 + i * 45) * Math.PI) / 180; return `${(x + r * Math.cos(a)).toFixed(1)},${(y + r * Math.sin(a)).toFixed(1)}`; }).join(' ');
function Deco() {
  return <svg className="cf-deco" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <polygon points={octagon(1380, 170, 430, 8)}/>
    <rect x={-320} y={640} width={760} height={300} rx={150} transform="rotate(-18 60 790)"/>
  </svg>;
}

const Arrow = () => <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h13m-5-5.5L18.5 12 13 17.5"/></svg>;
const Mail = () => <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5.5" width="18" height="13" rx="2.5"/><path d="m3.8 7 8.2 6.2L20.2 7"/></svg>;

function Field({id, label, optional, error, children, t}) {
  return <div className={`cf-field${error ? ' has-error' : ''}`}>
    <label htmlFor={id}>{t(label)}{optional ? <span className="cf-optional"> · {t('optional')}</span> : null}</label>
    {children}
    {error ? <p className="cf-error" id={`${id}-error`} role="alert">{t(error)}</p> : null}
  </div>;
}

export default function Contact() {
  const t = useT();
  const [form, setForm] = useState(EMPTY);
  // a topic named in the address is the one picked (/contact?topic=pricing: the Start Now popup's "Get Started", components/StartNowDialog.jsx)
  useEffect(() => {
    const asked = new URLSearchParams(window.location.search).get('topic');
    if (TOPICS.some(x => x.id === asked)) setForm(f => ({...f, topic: asked}));
  }, []);
  const [errors, setErrors] = useState({});
  const [tried, setTried] = useState(false);
  // 'idle' | 'sending' | 'sent' (the server sent it) | 'mail' (opened in the email app) | 'failed'
  const [state, setState] = useState('idle');
  const [sentAt, setSentAt] = useState(null);
  const topic = TOPICS.find(x => x.id === form.topic) ?? TOPICS[0];

  const set = key => event => {
    const value = event.target.value;
    setForm(f => {
      const next = {...f, [key]: value};
      if (tried) setErrors(check(next));
      return next;
    });
    if (state === 'failed') setState('idle');
  };
  const pick = id => () => setForm(f => ({...f, topic: id}));

  async function onSubmit(event) {
    event.preventDefault();
    if (state === 'sending') return;
    const found = check(form);
    setTried(true);
    setErrors(found);
    if (Object.keys(found).length) {
      document.getElementById(`c-${Object.keys(found)[0]}`)?.focus();
      return;
    }
    setState('sending');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({...form, topic: topic.label, page: window.location.href}),
      });
      if (res.ok) {
        setSentAt(Date.now());
        setState('sent');
        return;
      }
      if (res.status === 501) {
        window.location.href = mailtoOf(form, topic.label);
        setState('mail');
        return;
      }
      setState('failed');
    } catch {
      setState('failed');
    }
  }

  function again() {
    setForm(f => ({...EMPTY, name: f.name, email: f.email, company: f.company, size: f.size}));
    setErrors({});
    setTried(false);
    setSentAt(null);
    setState('idle');
  }

  const first = form.name.trim().split(/\s+/)[0];

  return <main className="cf-page">
    <Deco/>
    <div className="cf-layout">
      <section className="cf-intro" aria-labelledby="cf-title">
        <p className="cf-label"><i/>{t('Contact Us')}</p>
        <h1 id="cf-title" className="cf-title">
          <span>{t('Talk To')}</span> <em>{t('Our Team')}</em>
        </h1>
        <p className="cf-lede">{t('Questions, pricing, or a demo for your team. Send us a message and we’ll get back to you.')}</p>
        <div className="cf-art-fit">
          <ContactArt name={form.name} topic={t(topic.label)} sentAt={sentAt} t={t}/>
        </div>
      </section>

      <section className="cf-card" aria-labelledby="cf-form-title">
        <div className="cf-card-head">
          <img src="/mission-logo.png" alt="" width="24" height="24"/>
          <span className="cf-caps">{t('New Message')}</span>
          <span className={`cf-state is-${state === 'sent' ? 'done' : state === 'mail' ? 'ready' : 'draft'}`}><i/>{state === 'sent' ? t('Sent') : state === 'mail' ? t('Ready') : t('Draft')}</span>
        </div>

        {state === 'sent' ? <div className="cf-done" role="status">
          <span className="cf-check"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 12.6l3.6 3.6 7.4-8"/></svg></span>
          <h2>{first ? `${t('Thank you')}, ${first}.` : `${t('Thank you')}.`}</h2>
          <p>{t('Your message is on our board. We’ll write back to')} <b>{form.email.trim()}</b>.</p>
          <button type="button" className="cf-link" onClick={again}>{t('Send another message')}<Arrow/></button>
        </div> : state === 'mail' ? <div className="cf-done" role="status">
          <span className="cf-check is-mail"><Mail/></span>
          <h2>{t('One last step')}</h2>
          <p>{t('Your email app opened with your message ready. Press Send there and it reaches us.')}</p>
          <p className="cf-small">{t('Nothing opened? Write to us at')} <a href={`mailto:${MAIL}`}>{MAIL}</a>.</p>
          <div className="cf-done-row">
            <a className="cf-link" href={mailtoOf(form, topic.label)}>{t('Open it again')}<Arrow/></a>
            <button type="button" className="cf-link is-quiet" onClick={again}>{t('Edit the message')}</button>
          </div>
        </div> : <form className="cf-form" onSubmit={onSubmit} noValidate>
          <h2 id="cf-form-title" className="cf-form-title">{t('What can we help you with?')}</h2>

          <fieldset className="cf-topics">
            <legend className="cf-sr">{t('Topic')}</legend>
            {TOPICS.map(x => <label key={x.id} className={`cf-topic${form.topic === x.id ? ' is-on' : ''}`}>
              <input type="radio" name="topic" value={x.id} checked={form.topic === x.id} onChange={pick(x.id)}/>
              {t(x.label)}
            </label>)}
          </fieldset>

          <div className="cf-row">
            <Field id="c-name" label="Name" error={errors.name} t={t}>
              <input id="c-name" name="name" autoComplete="name" placeholder={t('Your full name')} value={form.name} onChange={set('name')}
                aria-invalid={errors.name ? true : undefined} aria-describedby={errors.name ? 'c-name-error' : undefined}/>
            </Field>
            <Field id="c-email" label="Work email" error={errors.email} t={t}>
              <input id="c-email" name="email" type="email" inputMode="email" autoComplete="email" placeholder="you@company.com" value={form.email} onChange={set('email')}
                aria-invalid={errors.email ? true : undefined} aria-describedby={errors.email ? 'c-email-error' : undefined}/>
            </Field>
          </div>
          <div className="cf-row">
            <Field id="c-company" label="Company" optional t={t}>
              <input id="c-company" name="company" autoComplete="organization" placeholder={t('Where you work')} value={form.company} onChange={set('company')}/>
            </Field>
            <Field id="c-size" label="Team size" optional t={t}>
              <span className="cf-select">
                <select id="c-size" name="size" value={form.size} onChange={set('size')} className={form.size ? '' : 'is-empty'}>
                  <option value="">{t('Choose')}</option>
                  {SIZES.map(s => <option key={s} value={s}>{s} {t('people')}</option>)}
                </select>
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m7 10 5 5 5-5"/></svg>
              </span>
            </Field>
          </div>
          <Field id="c-message" label="Message" error={errors.message} t={t}>
            <textarea id="c-message" name="message" rows={5} placeholder={t('A few words about your team, your locations, and what you would like Taskmaverick to do for you.')}
              value={form.message} onChange={set('message')} aria-invalid={errors.message ? true : undefined} aria-describedby={errors.message ? 'c-message-error' : undefined}/>
          </Field>
          {/* (a field people never see: a form that fills it is a robot's) */}
          <div className="cf-trap" aria-hidden="true">
            <label htmlFor="c-website">Website</label>
            <input id="c-website" name="website" tabIndex={-1} autoComplete="off" value={form.website} onChange={set('website')}/>
          </div>

          <button type="submit" className={`cf-submit${state === 'sending' ? ' is-busy' : ''}`} disabled={state === 'sending'}>
            {state === 'sending' ? <><span className="cf-spin" aria-hidden="true"/>{t('Sending')}</> : <>{t('Send Message')}<Arrow/></>}
          </button>
          <p className="cf-small">{t('We use what you send only to answer you. See our')} <a href="/privacy-policy">{t('Privacy Policy')}</a>.</p>
          {state === 'failed' ? <p className="cf-failed" role="alert">{t('Your message could not be sent. Try again, or write to us at')} <a href={`mailto:${MAIL}`}>{MAIL}</a>.</p> : null}
        </form>}

        <div className="cf-card-foot">
          <span>{t('Prefer email?')}</span>
          <a href={`mailto:${MAIL}`}><Mail/>{MAIL}</a>
        </div>
      </section>
    </div>
  </main>;
}
