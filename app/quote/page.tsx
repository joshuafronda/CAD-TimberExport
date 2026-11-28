import type { Metadata } from 'next';
import QuoteRequestForm from '@/components/QuoteRequestForm';

export const metadata: Metadata = {
  title: 'Request an Export Quote – FOB Vancouver & CIF Pricing',
  description:
    'Request an international timber export quotation from Boreal Ridge Timber. Specify wood species, product category, volume in cubic meters, and destination port.',
};

export default async function QuotePage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; species?: string }>;
}) {
  const params = await searchParams;
  const initialCategory = params.category || '';
  const initialSpecies = params.species || '';

  return (
    <div>
      <section className="bg-white border-b border-[#111916]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
          <p className="text-xs font-medium text-[#1b4d3e] mb-3">
            International Quotation Desk
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#111916] tracking-tight text-balance max-w-3xl">
            Request an Export Timber Quote
          </h1>
          <p className="mt-4 text-base text-[#4a5651] leading-relaxed max-w-2xl">
            Complete your company details, product category, target species, and container volume.
            Our Vancouver export desk responds within one business day with current FOB or CIF
            pricing.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-8">
            <QuoteRequestForm
              initialCategory={initialCategory}
              initialSpecies={initialSpecies}
            />
          </div>

          <aside className="lg:col-span-4 space-y-6">
            <div className="bg-white border border-[#111916]/10 rounded-xl p-6 space-y-5">
              <h2 className="font-display text-xl font-semibold text-[#111916]">
                Quotation Checklist
              </h2>
              <dl className="space-y-4 text-sm">
                <div className="border-t border-[#111916]/8 pt-3">
                  <dt className="font-medium text-[#111916]">Standard Container Volume</dt>
                  <dd className="text-[#4a5651] mt-0.5 font-mono text-xs tabular-nums">
                    40ft HC: 44 – 50 m³ (approx. 19–21 MBF)
                  </dd>
                </div>
                <div className="border-t border-[#111916]/8 pt-3">
                  <dt className="font-medium text-[#111916]">Included Export Documents</dt>
                  <dd className="text-[#4a5651] mt-0.5 leading-relaxed">
                    Commercial Invoice, Packing Tally, Bill of Lading, ISPM-15 HT Certificate,
                    Certificate of Origin, and FSC/PEFC Chain-of-Custody claim.
                  </dd>
                </div>
                <div className="border-t border-[#111916]/8 pt-3">
                  <dt className="font-medium text-[#111916]">Payment Instruments</dt>
                  <dd className="text-[#4a5651] mt-0.5 leading-relaxed">
                    Irrevocable Letter of Credit (L/C at sight) or Telegraphic Transfer (TT)
                    against shipping documents.
                  </dd>
                </div>
              </dl>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
