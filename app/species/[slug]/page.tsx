import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { SPECIES, PRODUCTS } from '@/lib/timber-data';
import { MEDIA } from '@/lib/media';
import SafeImage from '@/components/SafeImage';

export async function generateStaticParams() {
  return SPECIES.map((sp) => ({ slug: sp.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const sp = SPECIES.find((item) => item.slug === slug);
  if (!sp) {
    return { title: 'Species Not Found' };
  }
  return {
    title: `${sp.name} (${sp.scientificName}) – Export Specifications`,
    description: `${sp.summary} Density: ${sp.metrics.kilnDensity}. Moisture target: ${sp.metrics.moistureTarget}.`,
  };
}

export default async function SpeciesDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const species = SPECIES.find((item) => item.slug === slug);

  if (!species) {
    notFound();
  }

  const relatedProducts = PRODUCTS.filter((prod) =>
    prod.relatedSpeciesSlugs.includes(species.slug)
  );

  const productJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: `${species.name} (${species.scientificName})`,
    description: species.description,
    category: `${species.classification} Export Timber`,
    brand: {
      '@type': 'Brand',
      name: 'Boreal Ridge Timber',
    },
  };

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />

      {/* Breadcrumb & Hero */}
      <section className="bg-white border-b border-[#111916]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <Link
            href="/species"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#4a5651] hover:text-[#111916] mb-6"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Species Directory</span>
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-center">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#5d6b64]">
                <span className="font-medium text-[#1b4d3e]">{species.classification}</span>
                <span aria-hidden="true">·</span>
                <span>{species.originRegion}</span>
              </div>

              <h1 className="mt-2 font-display text-4xl sm:text-5xl font-semibold text-[#111916] tracking-tight">
                {species.name}
              </h1>
              <p className="mt-1 font-display text-xl italic text-[#4a5651]">
                {species.scientificName}
              </p>

              <p className="mt-5 text-base text-[#4a5651] leading-relaxed max-w-2xl">
                {species.description}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href={`/quote?species=${encodeURIComponent(species.slug)}`}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium text-white bg-[#1b4d3e] rounded-md hover:bg-[#13382c] transition-colors"
                >
                  <span>Request Quote for {species.name}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 relative min-h-[260px] rounded-xl overflow-hidden border border-[#111916]/10 bg-[#eef1ef]">
              {species.imageKey ? (
                <SafeImage
                  src={MEDIA[species.imageKey]}
                  alt={`${species.name} (${species.scientificName})`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                  fallbackLabel={species.name}
                />
              ) : (
                <div
                  className="h-full min-h-[260px] p-8 flex flex-col justify-between"
                  style={{
                    background: `linear-gradient(135deg, ${species.swatchHex}28 0%, #eef1ef 100%)`,
                  }}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className="w-12 h-12 rounded-lg border border-[#111916]/15 shadow-xs"
                      style={{ backgroundColor: species.swatchHex }}
                      aria-hidden="true"
                    />
                    <span className="font-mono text-xs text-[#4a5651]">
                      Canadian Specimen
                    </span>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-[#4a5651]">{species.grainNote}</p>
                    <p className="mt-1 font-display text-3xl italic text-[#111916]">
                      {species.scientificName}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Mechanical Metrics & Characteristics */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-6">
            <h2 className="font-display text-2xl font-semibold text-[#111916] mb-5">
              Technical &amp; Mechanical Properties
            </h2>
            <div className="bg-white border border-[#111916]/10 rounded-xl overflow-hidden">
              <dl className="divide-y divide-[#111916]/10 text-sm">
                <div className="px-6 py-4 flex items-center justify-between gap-4">
                  <dt className="text-[#5d6b64]">Janka Side Hardness</dt>
                  <dd className="font-mono font-medium text-[#111916] tabular-nums">
                    {species.metrics.jankaHardness}
                  </dd>
                </div>
                <div className="px-6 py-4 flex items-center justify-between gap-4">
                  <dt className="text-[#5d6b64]">Kiln-Dried Density (12% MC)</dt>
                  <dd className="font-mono font-medium text-[#111916] tabular-nums">
                    {species.metrics.kilnDensity}
                  </dd>
                </div>
                <div className="px-6 py-4 flex items-center justify-between gap-4">
                  <dt className="text-[#5d6b64]">Basic Specific Gravity</dt>
                  <dd className="font-mono font-medium text-[#111916] tabular-nums">
                    {species.metrics.specificGravity}
                  </dd>
                </div>
                <div className="px-6 py-4 flex items-center justify-between gap-4">
                  <dt className="text-[#5d6b64]">Export Moisture Target</dt>
                  <dd className="font-mono font-medium text-[#111916] tabular-nums">
                    {species.metrics.moistureTarget}
                  </dd>
                </div>
                <div className="px-6 py-4 flex items-center justify-between gap-4">
                  <dt className="text-[#5d6b64]">Tangential Shrinkage</dt>
                  <dd className="font-mono font-medium text-[#111916] tabular-nums">
                    {species.metrics.tangentialShrinkage}
                  </dd>
                </div>
                <div className="px-6 py-4 flex items-center justify-between gap-4">
                  <dt className="text-[#5d6b64]">Natural Durability Rating</dt>
                  <dd className="font-medium text-[#111916] text-right">
                    {species.metrics.durabilityClass}
                  </dd>
                </div>
              </dl>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-8">
            <div>
              <h2 className="font-display text-2xl font-semibold text-[#111916] mb-3">
                Wood Characteristics
              </h2>
              <div className="space-y-4 text-sm sm:text-base text-[#4a5651] leading-relaxed">
                <div>
                  <h3 className="text-sm font-semibold text-[#111916]">Appearance &amp; Grain</h3>
                  <p className="mt-1">{species.appearance}</p>
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-[#111916]">Machining &amp; Finishing</h3>
                  <p className="mt-1">{species.workability}</p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-[#111916]/10">
              <div>
                <h3 className="text-sm font-semibold text-[#111916] mb-3">
                  Common Applications
                </h3>
                <ul className="space-y-2 text-sm text-[#4a5651]">
                  {species.applications.map((app) => (
                    <li key={app} className="leading-relaxed">
                      • {app}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-[#111916] mb-3">
                  Available Export Grades &amp; Sizes
                </h3>
                <ul className="space-y-2 text-sm text-[#4a5651]">
                  {species.exportGrades.map((grade) => (
                    <li key={grade}>• {grade}</li>
                  ))}
                </ul>
                <p className="mt-4 text-xs text-[#5d6b64] font-mono tabular-nums">
                  Standard sizes: {species.standardDimensions.join(' · ')}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mt-16 pt-12 border-t border-[#111916]/10">
            <h2 className="font-display text-2xl font-semibold text-[#111916] mb-6">
              Export Products Available in {species.name}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {relatedProducts.map((prod) => (
                <div
                  key={prod.id}
                  className="bg-white border border-[#111916]/10 rounded-xl p-6 flex flex-col justify-between"
                >
                  <div>
                    <span className="text-xs font-medium text-[#1b4d3e]">{prod.category}</span>
                    <h3 className="mt-1.5 font-display text-xl font-semibold text-[#111916]">
                      {prod.name}
                    </h3>
                    <p className="mt-2 text-sm text-[#4a5651]">{prod.shortDescription}</p>
                  </div>
                  <div className="mt-5 pt-4 border-t border-[#111916]/8 flex items-center justify-between">
                    <Link
                      href={`/products?category=${encodeURIComponent(prod.category)}`}
                      className="text-sm font-medium text-[#111916] hover:text-[#1b4d3e]"
                    >
                      View Specifications
                    </Link>
                    <Link
                      href={`/quote?category=${encodeURIComponent(prod.category)}&species=${encodeURIComponent(species.slug)}`}
                      className="text-sm font-medium text-[#1b4d3e] hover:underline"
                    >
                      Request Quote
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
