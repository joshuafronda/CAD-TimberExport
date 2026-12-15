import type { Metadata } from 'next';
import NewsDirectory from '@/components/NewsDirectory';
import PageHeader from '@/components/PageHeader';

export const metadata: Metadata = {
  title: 'News & Industry Updates – Export Logistics & Sustainability',
  description:
    'Read market dispatches, Port of Vancouver freight updates, EUDR geolocation compliance briefs, and kiln-drying insights from Tidemark Timber.',
};

export default function NewsPage() {
  return (
    <div>
      <PageHeader title="Timber Export News &amp; Sustainability Dispatches">
        Briefings on Pacific maritime freight allocations, European EUDR traceability, kiln
        moisture engineering, and Canadian forestry supply trends.
      </PageHeader>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <NewsDirectory />
      </section>
    </div>
  );
}
