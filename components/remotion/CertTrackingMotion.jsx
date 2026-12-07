'use client';
// CERTIFICATION TRACKING IN THE MOTION LOOK: its one scene that is not the product (the user, 2026-12-02: "make the second video same style as first video variation of
// motion": Training Innovation's Variation 7, lib/remotion/motionCore.mjs; of that look's first version, the film on new backdrops, the user had said "I want this variation
// to be different totally like the video I sent", so the scene is its own here too, in the pile's language: components/remotion/MicroTrainingMotion.jsx).
// In every other telling "There is no need for managers to manually track them" is the drawn clipboard. Here:
//   THE CERTIFICATES TRACKED BY HAND: a blue seal with the product's certificate icon pops in the middle; round it, everyone's certificates pop one after the other, a pill
//   each at its own angle with the date it expires and a box to tick (the clipboard's own rows: the plan's `SHEET`); "managers ... manually": the boxes are ticked by hand, one
//   after the other; "track": the one whose date has passed turns red, "Expired"; "them": all of them gray, are struck through and fall out of the picture. The seal is left
//   alone, a green check popping on it and two rings round it: it is tracked for them. Then THE CAMERA GOES INTO THE SEAL until it is the whole picture: its blue is the next
//   scene's backdrop, on which the Certifications page rises as a window (the plan's camera; here the seal's icon and check fade as it goes in).
// Placed by the clock from the plan's beats (`look.motion.scenes.notes`: lib/remotion/certTrackingCut.mjs `motionLook`). Classes: .rc-ctm-* (CertTrackingMotion.css).
import {clamp, mix} from '@/lib/remotion/cutCore.mjs';
import {spring} from '@/lib/remotion/motionCore.mjs';
import {SEAL, SHEET} from '@/lib/remotion/certTrackingCut.mjs';
import './CertTrackingMotion.css';

// where each certificate's pill stands (stage px: its middle, its turn in degrees, its tone), in the order of the clipboard's rows; clear of the seal in the middle and of
// the words under
export const NOTES_AT = [[345, 212, -7, 'navy'], [1226, 188, 6, 'white'], [1232, 430, -6, 'white'], [1168, 646, -4, 'navy'], [426, 650, 6, 'white'], [300, 438, 5, 'soft']]; // (the third is wider once it says "Expired", and the camera is in 7 %: it stood past the picture's right edge, seen on the frames)
// (the product's certificate icon, the user's picture of 2026-11-18: a card with two lines and a ribbon at its bottom right; components/sections/CertificationStage.jsx `ROW_ICON`)
const CERT_ICON = <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12.4 17.5H5.2A2.2 2.2 0 0 1 3 15.3V7.2A2.2 2.2 0 0 1 5.2 5h13.6A2.2 2.2 0 0 1 21 7.2v2.6"/><path d="M6.6 9.2h6M6.6 12.6h3.6"/><circle cx="17" cy="13.6" r="3.1"/><path d="M15.1 16.2v4.6l1.9-1.3 1.9 1.3v-4.6"/></svg>;
const CHECK = <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 12.5l4 4 8-9" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round"/></svg>;
const RINGS = [152, 214];

// `sc`: {from, seal, pops: [a second a pill], ticks: [the same], late, gone, push, out} (the plan's seconds)
export function MotionNotes({sc, t}) {
  if (t < sc.from || t > sc.out) return null;
  const into = clamp((t - sc.push) / 0.3);                 // (the camera goes into the seal: what is drawn on it goes)
  const seal = spring((t - sc.seal) / 0.7), ok = spring((t - sc.gone - 0.25) / 0.5);
  return <div className="rc-ctm-notes" data-cut-part="Certificates tracked by hand">
    {RINGS.map((r, i) => { const p = clamp((t - sc.gone - 0.3 - i * 0.1) / 0.45); return p > 0 ? <i key={r} className="rc-ctm-ring" style={{left: SEAL.x - r, top: SEAL.y - r, width: 2 * r, height: 2 * r, opacity: p * (1 - into), transform: `scale(${mix(0.7, 1, spring(p)).toFixed(4)})`}}/> : null; })}
    {SHEET.rows.map(([, name, date], i) => {
      const [x, y, turn, tone] = NOTES_AT[i % NOTES_AT.length], since = t - (sc.pops[i] ?? sc.pops.at(-1));
      if (since <= 0) return null;
      // it pops turning into its place; its box is ticked; the late one turns red with a small shake; then gray, struck, falling (one after the other)
      const p = spring(since / 0.6), tick = clamp((t - (sc.ticks[i] ?? sc.ticks.at(-1))) / 0.22), late = i === SHEET.late ? clamp((t - sc.late) / 0.3) : 0;
      const gray = clamp((t - sc.gone - i * 0.03) / 0.22), strike = clamp((t - sc.gone - 0.04 - i * 0.03) / 0.22), fall = clamp((t - sc.gone - 0.3 - i * 0.04) / 0.45), drop = fall * fall;
      if (fall >= 1) return null;
      const shake = late > 0 && late < 1 ? Math.sin(late * Math.PI * 4) * 6 * (1 - late) : 0;
      return <div key={name} className="rc-ctm-note" data-cut-part={`Certificate ${name}`} style={{left: x + shake, top: y + drop * 230, opacity: clamp(since / 0.12) * (1 - clamp((fall - 0.35) / 0.6)),
        transform: `translate(-50%, -50%) rotate(${(turn + (1 - p) * 14 + drop * (i % 2 ? -20 : 20)).toFixed(2)}deg) scale(${mix(0.4, 1, p).toFixed(4)})`}}>
        <div className={`rc-ctm-pill is-${tone}`} style={{'--ctm-gray': gray.toFixed(3), '--ctm-late': late.toFixed(3)}}>
          <em>{CERT_ICON}</em><span>{name}</span><u>{late > 0.5 ? 'Expired' : date.slice(0, 5)}</u>
          <b><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5" pathLength="1" strokeDasharray="1" strokeDashoffset={(1 - tick).toFixed(4)}/></svg></b>
        </div>
        {strike > 0.001 ? <i className="rc-ctm-strike" style={{transform: `scaleX(${strike.toFixed(3)})`}}/> : null}
      </div>;
    })}
    {/* the seal: the brand's blue, flat, with the product's certificate icon; the camera goes into it and its blue is the next backdrop */}
    <div className="rc-ctm-seal" data-cut-part="Seal" style={{left: SEAL.x - SEAL.r, top: SEAL.y - SEAL.r, width: 2 * SEAL.r, height: 2 * SEAL.r, opacity: clamp((t - sc.seal) / 0.12), transform: `scale(${mix(0.3, 1, seal).toFixed(4)})`}}>
      <span style={{opacity: 1 - into}}>{CERT_ICON}</span>
      {t > sc.gone + 0.25 ? <b style={{opacity: 1 - into, transform: `scale(${ok.toFixed(4)})`}}>{CHECK}</b> : null}
    </div>
  </div>;
}
