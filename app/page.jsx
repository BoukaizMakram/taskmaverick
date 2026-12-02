import Landing from '@/components/Landing';
import { readLandingFilms } from '@/lib/landingFilmData.mjs';

// The landing page: the industries on its home page, then the eight sections of
// the narration's "Landing Summary" with the films shuffled into them
// (lib/chapters.js; 2026-11-27). The films' words are read here,
// on the server, from the storyboard's saved boards, so the page shows each film's
// title before anything of the film is loaded (lib/landingFilmData.mjs).
export default async function Home() {
  return <Landing films={await readLandingFilms()} />;
}
