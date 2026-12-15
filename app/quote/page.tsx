import type { Metadata } from 'next';
import QuoteRequestForm from '@/components/QuoteRequestForm';
import PageHeader from '@/components/PageHeader';
import { firstParam } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'Request an Export Quote – FOB Vancouver & CIF Pricing',
  description:
    'Request an international timber export quotation from Tidemark Timber. Specify wood species, product category, volume in cubic meters, and destination port.',
};

export default async function QuotePage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string | string[]; species?: string | string[] }>;
}) {
  const params = await searchParams;
  const initialCategory = firstParam(params.category);
  const initialSpecies = firstParam(params.species);

  return (
    <div>
      <PageHeader title="Request an Export Timber Quote">
        Complete your company details, product category, target species, and container volume.
        Our Vancouver export desk responds within one business day with current FOB or CIF
        pricing.
      </PageHeader>

      <section className="page-container pb-16 lg:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 items-start">
          <div className="lg:col-span-8">
            <QuoteRequestForm
              initialCategory={initialCategory}
              initialSpecies={initialSpecies}
            />
          </div>

          <aside className="lg:col-span-4 space-y-6">
            <div className="card p-6 space-y-5">
              <h2 className="text-heading font-semibold text-ink-black">
                Quotation Checklist
              </h2>
              <dl className="space-y-4 text-sm">
                <div className="border-t border-faint-border pt-3">
                  <dt className="font-medium text-ink-black">Standard Container Volume</dt>
                  <dd className="text-slate-ink mt-0.5 text-xs tabular-nums">
                    40ft HC: 44 – 50 m³ (approx. 19–21 MBF)
                  </dd>
                </div>
                <div className="border-t border-faint-border pt-3">
                  <dt className="font-medium text-ink-black">Included Export Documents</dt>
                  <dd className="text-slate-ink mt-0.5">
                    Commercial Invoice, Packing Tally, Bill of Lading, ISPM-15 HT Certificate,
                    Certificate of Origin, and FSC/PEFC Chain-of-Custody claim.
                  </dd>
                </div>
                <div className="border-t border-faint-border pt-3">
                  <dt className="font-medium text-ink-black">Payment Instruments</dt>
                  <dd className="text-slate-ink mt-0.5">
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
