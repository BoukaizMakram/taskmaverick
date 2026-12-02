import Landing from '@/components/Landing';
import { readLandingFilms } from '@/lib/landingFilmData.mjs';

// The demo experience is now the landing page; keep /demo pointing to it too.
export default async function Demo() {
  return <Landing films={await readLandingFilms()} />;
}
