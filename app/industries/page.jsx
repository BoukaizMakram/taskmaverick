import Navbar from '@/components/Navbar';
import IndustriesIndex from '@/components/IndustriesIndex';
import { deckOverrides } from '@/lib/industryUploads.mjs';

export const metadata = {
  title: 'Use Cases By Industry · Taskmaverick',
  description:
    'A full index of how teams in every industry run their everyday operations with Taskmaverick — jump to any industry and section.',
};

export default function IndustriesPage() {
  return (
    <div className="page">
      <Navbar />
      {/* An industry with an uploaded PowerPoint lists the deck's slides (lib/industryUploads.mjs). */}
      <IndustriesIndex overrides={deckOverrides()} />
    </div>
  );
}
