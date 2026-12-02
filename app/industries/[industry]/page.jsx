import { notFound } from 'next/navigation';

import IndustryDeck from '@/components/IndustryDeck';
import IndustrySlides from '@/components/IndustrySlides';
import { INDUSTRY_ORDER, getIndustry } from '@/lib/industryDecks';
import { readDeck } from '@/lib/industryUploads.mjs';

export function generateStaticParams() {
  return INDUSTRY_ORDER.map((industry) => ({ industry }));
}

// Next 15+/16: route `params` is a Promise and must be awaited.
export async function generateMetadata({ params }) {
  const { industry } = await params;
  const ind = getIndustry(industry);
  if (!ind) return { title: 'Use cases · Taskmaverick' };
  return {
    title: `${ind.name} use cases · Taskmaverick`,
    description: `See how ${ind.name} teams run their everyday operations with Taskmaverick, slide by slide.`,
  };
}

export default async function IndustryPage({ params }) {
  const { industry } = await params;
  const ind = getIndustry(industry);
  if (!ind) notFound();

  // A PowerPoint uploaded in the admin dashboard (/admin/industries) replaces the generated slides:
  // it is shown as PowerPoint slides under the navbar (lib/industryUploads.mjs).
  const deck = readDeck(industry);
  if (deck) {
    return (
      <div className="page ppt-page">
        <IndustryDeck industry={{ id: ind.id, name: ind.name }} deck={deck} />
      </div>
    );
  }

  return (
    <div className="page isl-page">
      <IndustrySlides industry={ind} />
    </div>
  );
}
