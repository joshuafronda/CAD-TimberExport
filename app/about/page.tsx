import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { MEDIA } from '@/lib/media';
import SafeImage from '@/components/SafeImage';
import PageHeader from '@/components/PageHeader';

export const metadata: Metadata = {
  title: 'About Us – Canadian Forestry Heritage & Export Capabilities',
  description:
    'Learn about Tidemark Timber’s British Columbia mill partnerships, NLGA quality grading, kiln-drying precision, and global ocean freight logistics.',
};

const CORE_VALUES = [
  {
    title: 'Audited Forest Stewardship',
    body: 'Every log harvested across our partner tenures in British Columbia, Ontario, and Quebec complies with FSC or PEFC Chain-of-Custody standards and provincial reforestation mandates.',
  },
  {
    title: 'Precision Grade Consistency',
    body: 'We do not blend grades across mill runs. Buyers receive uniform NLGA, WCLIB, JAS, or NHLA tallies inspected prior to wrapping and loading.',
  },
  {
    title: 'Transparent Freight Execution',
    body: 'From Prince George railheads to Port of Vancouver container berths, our export desk provides live vessel booking numbers, packing lists, and digital certificates.',
  },
  {
    title: 'Long-Term Supply Partnerships',
    body: 'Over 80% of our annual 185,000 m³ export volume moves under quarterly and annual supply agreements with repeat international importers.',
  },
];

const QUALITY_STANDARDS = [
  {
    standard: 'NLGA & WCLIB Grading',
    detail: 'Certified structural and appearance grading rules for North American softwoods.',
  },
  {
    standard: 'ISPM-15 Phytosanitary HT',
    detail: 'Core temperature 56°C for minimum 30 minutes with verifiable kiln charge records.',
  },
  {
    standard: 'FSC® & PEFC CoC',
    detail: 'Full Chain-of-Custody traceability and EUDR cutblock GeoJSON polygon documentation.',
  },
  {
    standard: 'JAS Structural Certification',
    detail: 'Japanese Agricultural Standard E110/E120 compliance for seismic housing systems.',
  },
];

export default function AboutPage() {
  return (
    <div>
      <PageHeader title="Connecting Canadian sustainable forests with global builders.">
        Headquartered in Vancouver, British Columbia, Tidemark Timber Export Ltd. bridges
        regional sawmills in BC’s Interior and Coast with international lumber importers,
        mass-timber engineers, and architectural joinery manufacturers.
      </PageHeader>

      {/* Company Background & Image */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          <div className="lg:col-span-6 relative min-h-[300px] lg:min-h-[400px] rounded-sm overflow-hidden border border-ink/10 bg-mist">
            <SafeImage
              src={MEDIA.aboutSawmillOperations}
              alt="Tidemark Timber sawmill grading and kiln-drying facility in British Columbia"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
              fallbackLabel="British Columbia Sawmill Operations"
            />
          </div>

          <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-ink">
                Company Background
              </h2>
              <p className="mt-3 text-sm sm:text-base text-body leading-relaxed">
                Founded to simplify international procurement of Canadian softwood and hardwood
                fibre, Tidemark consolidates production across family-owned coastal and interior
                sawmills alongside dedicated Vancouver port reload yards.
              </p>
              <p className="mt-3 text-sm sm:text-base text-body leading-relaxed">
                Instead of forcing overseas buyers to coordinate separate mills, kiln operators, and
                freight forwarders, our single trade desk oversees grading, heat treatment,
                containerization, and maritime documentation under one accountable contract.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-ink/10">
              <div>
                <h3 className="text-sm font-semibold text-forest">Our Mission</h3>
                <p className="mt-1.5 text-sm text-body leading-relaxed">
                  Deliver accurately graded, sustainably harvested Canadian timber to world ports
                  with zero compromise on moisture calibration or schedule reliability.
                </p>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-forest">Our Vision</h3>
                <p className="mt-1.5 text-sm text-body leading-relaxed">
                  Set the benchmark for traceable low-carbon Canadian timber supply supporting global
                  mass-timber construction and architectural craft.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="bg-mist">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <div className="max-w-2xl mb-12">
            <h2 className="font-display text-3xl font-semibold text-ink text-balance">
              What buyers can hold us to
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
            {CORE_VALUES.map((val) => (
              <div key={val.title} className="border-t border-ink/25 pt-5">
                <h3 className="font-display text-xl font-semibold text-ink">
                  {val.title}
                </h3>
                <p className="mt-2.5 text-sm text-body leading-relaxed">{val.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quality Assurance & Export Capabilities */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-6">
            <h2 className="font-display text-3xl font-semibold text-ink text-balance">
              Certified Grading &amp; Phytosanitary Control
            </h2>
            <p className="mt-3 text-sm sm:text-base text-body leading-relaxed">
              Every shipment undergoes calibrated moisture pin testing, end-seal inspection, and
              third-party audit verification before leaving our Lower Mainland reload yard.
            </p>

            <dl className="mt-8 divide-y divide-ink/10 border-t border-b border-ink/10">
              {QUALITY_STANDARDS.map((item) => (
                <div key={item.standard} className="py-4">
                  <dt className="text-sm font-semibold text-ink">{item.standard}</dt>
                  <dd className="mt-1 text-sm text-body">{item.detail}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="lg:col-span-6 bg-white border border-ink/10 rounded-sm p-6 sm:p-8">
            <h2 className="font-display text-2xl font-semibold text-ink">
              Containerized &amp; Breakbulk Logistics
            </h2>
            <p className="mt-3 text-sm text-body leading-relaxed">
              We operate weekly containerized loadings out of Port of Vancouver (Deltaport &amp;
              Centerm) and Port of Montreal for Eastern Canadian hardwoods, plus breakbulk vessel
              chartering for high-volume infrastructure buyers.
            </p>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 pt-5 border-t border-ink/10 text-sm">
              <div>
                <span className="block text-xs text-muted">40ft HC Container Capacity</span>
                <span className="font-mono font-semibold text-ink tabular-nums">
                  44 – 50 m³ (S4S / Rough)
                </span>
              </div>
              <div>
                <span className="block text-xs text-muted">Supported Incoterms</span>
                <span className="font-mono font-semibold text-ink">
                  FOB · CIF · CFR · FCA
                </span>
              </div>
              <div>
                <span className="block text-xs text-muted">Primary Export Regions</span>
                <span className="font-medium text-ink">
                  East Asia, EU, UK, MENA
                </span>
              </div>
              <div>
                <span className="block text-xs text-muted">Lead Time (Standard Spec)</span>
                <span className="font-mono font-semibold text-ink tabular-nums">
                  14 – 21 Days to ETD
                </span>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-ink/10 flex flex-wrap items-center gap-4">
              <Link
                href="/quote"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-forest rounded-sm hover:bg-forest-deep transition-colors"
              >
                <span>Request Export Quotation</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/products"
                className="text-sm font-medium text-ink hover:text-forest underline underline-offset-4"
              >
                Browse Products
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
