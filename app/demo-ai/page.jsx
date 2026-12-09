import { notFound } from 'next/navigation';
import DemoAI from '@/components/demo-ai/DemoAI';

export const metadata = {
  title: 'Live AI Demo · Taskmaverick',
  description: 'Talk to Mav, Taskmaverick’s AI product specialist, who shares its screen and walks you through the app on web, phone and tablet.',
  robots: { index: false, follow: false },
};

// A live video-call style demo with an AI presenter. Needs GEMINI_API_KEY (and
// ELEVENLABS_API_KEY for the voice) on the server — see app/api/demo-ai/*. The
// microphone is allowed for this route in next.config.mjs.
// OFF THE LIVE SITE (the user, 2026-12-08: "remove the demo-ai too"; security audit
// H1/H2): local development only, like the other tool pages. proxy.js and
// .vercelignore keep it out of production too.
export default function DemoAIPage() {
  if (process.env.NODE_ENV === 'production') notFound();
  return <DemoAI />;
}
