import type { Metadata } from 'next';
import NewsDirectory from '@/components/NewsDirectory';

export const metadata: Metadata = {
  title: 'News & Industry Updates – Export Logistics & Sustainability',
  description:
    'Read market dispatches, Port of Vancouver freight updates, EUDR geolocation compliance briefs, and kiln-drying insights from Boreal Ridge Timber.',
};

export default function NewsPage() {
  return (
    <div>
      <section className="bg-white border-b border-[#111916]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
          <p className="text-xs font-medium text-[#1b4d3e] mb-3">
            Industry Intelligence &amp; Updates
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#111916] tracking-tight text-balance max-w-3xl">
            Timber Export News &amp; Sustainability Dispatches
          </h1>
          <p className="mt-4 text-base text-[#4a5651] leading-relaxed max-w-2xl">
            Briefings on Pacific maritime freight allocations, European EUDR traceability, kiln
            moisture engineering, and Canadian forestry supply trends.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <NewsDirectory />
      </section>
    </div>
  );
}
