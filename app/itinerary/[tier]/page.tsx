import { notFound } from 'next/navigation';
import Link from 'next/link';
import ItineraryFlow from '@/components/ItineraryFlow';
import { TIERS } from '@/lib/itinerary-data';

export const metadata = {
  title: 'Plan Your Itinerary — The Clearing',
};

export function generateStaticParams() {
  return Object.keys(TIERS).map((tier) => ({ tier }));
}

interface Props {
  params: Promise<{ tier: string }>;
}

export default async function ItineraryPage({ params }: Props) {
  const { tier } = await params;
  const tierKey = parseInt(tier, 10);
  if (!TIERS[tierKey]) notFound();

  return (
    <>
      <nav className="threshold-nav">
        <div className="nav-left">
          <Link href="/">
            <div className="dot" />
            <span>The Clearing</span>
          </Link>
        </div>
        <Link href="/" className="nav-back">
          ← Back
        </Link>
      </nav>

      <div className="content">
        <ItineraryFlow tierKey={tierKey} />
      </div>

      <footer className="threshold-footer">
        <span>&copy; The Clearing Community, Year 7</span>
        <span>This page is our only window &nbsp;●</span>
      </footer>
    </>
  );
}
