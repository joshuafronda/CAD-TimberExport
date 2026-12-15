import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { SPECIES, PRODUCTS } from '@/lib/timber-data';
import { MEDIA } from '@/lib/media';
import { textOnSwatch } from '@/lib/utils';
import WoodGrain from '@/components/WoodGrain';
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
      name: 'Tidemark Timber',
    },
  };

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />

      {/* Breadcrumb & Hero */}
      <section className="bg-white border-b border-ink/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <Link
            href="/species"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-body hover:text-ink mb-6"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Species Directory</span>
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-center">
              <div className="flex flex-wrap items-center gap-2 text-xs text-muted">
                <span className="font-medium text-forest">{species.classification}</span>
                <span aria-hidden="true">·</span>
                <span>{species.originRegion}</span>
              </div>

              <h1 className="mt-2 font-display text-4xl sm:text-5xl lg:text-6xl font-semibold text-ink tracking-tight">
                {species.name}
              </h1>
              <p className="mt-1 font-display text-xl italic text-body">
                {species.scientificName}
              </p>

              <p className="mt-5 text-base text-body leading-relaxed max-w-2xl">
                {species.description}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href={`/quote?species=${encodeURIComponent(species.slug)}`}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium text-white bg-forest rounded-sm hover:bg-forest-deep transition-colors"
                >
                  <span>Request Quote for {species.name}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 relative min-h-[320px] rounded-sm overflow-hidden bg-mist">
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
                  className={`relative h-full min-h-[320px] p-8 flex items-end ${textOnSwatch(species.swatchHex)}`}
                  style={{ backgroundColor: species.swatchHex }}
                >
                  <WoodGrain />
                  <p
                    className="relative px-3 py-2 -ml-3 -mb-2 text-base font-medium"
                    style={{ backgroundColor: species.swatchHex }}
                  >
                    {species.grainNote}
                  </p>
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
            <h2 className="font-display text-2xl font-semibold text-ink mb-5">
              Technical &amp; Mechanical Properties
            </h2>
            <div className="bg-white border border-ink/10 rounded-sm overflow-hidden">
              <dl className="divide-y divide-ink/10 text-sm">
                <div className="px-6 py-4 flex items-center justify-between gap-4">
                  <dt className="text-muted">Janka Side Hardness</dt>
                  <dd className="font-mono font-medium text-ink tabular-nums">
                    {species.metrics.jankaHardness}
                  </dd>
                </div>
                <div className="px-6 py-4 flex items-center justify-between gap-4">
                  <dt className="text-muted">Kiln-Dried Density (12% MC)</dt>
                  <dd className="font-mono font-medium text-ink tabular-nums">
                    {species.metrics.kilnDensity}
                  </dd>
                </div>
                <div className="px-6 py-4 flex items-center justify-between gap-4">
                  <dt className="text-muted">Basic Specific Gravity</dt>
                  <dd className="font-mono font-medium text-ink tabular-nums">
                    {species.metrics.specificGravity}
                  </dd>
                </div>
                <div className="px-6 py-4 flex items-center justify-between gap-4">
                  <dt className="text-muted">Export Moisture Target</dt>
                  <dd className="font-mono font-medium text-ink tabular-nums">
                    {species.metrics.moistureTarget}
                  </dd>
                </div>
                <div className="px-6 py-4 flex items-center justify-between gap-4">
                  <dt className="text-muted">Tangential Shrinkage</dt>
                  <dd className="font-mono font-medium text-ink tabular-nums">
                    {species.metrics.tangentialShrinkage}
                  </dd>
                </div>
                <div className="px-6 py-4 flex items-center justify-between gap-4">
                  <dt className="text-muted">Natural Durability Rating</dt>
                  <dd className="font-medium text-ink text-right">
                    {species.metrics.durabilityClass}
                  </dd>
                </div>
              </dl>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-8">
            <div>
              <h2 className="font-display text-2xl font-semibold text-ink mb-3">
                Wood Characteristics
              </h2>
              <div className="space-y-4 text-sm sm:text-base text-body leading-relaxed">
                <div>
                  <h3 className="text-sm font-semibold text-ink">Appearance &amp; Grain</h3>
                  <p className="mt-1">{species.appearance}</p>
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-ink">Machining &amp; Finishing</h3>
                  <p className="mt-1">{species.workability}</p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-ink/10">
              <div>
                <h3 className="text-sm font-semibold text-ink mb-3">
                  Common Applications
                </h3>
                <ul className="list-disc pl-5 space-y-2 text-sm text-body">
                  {species.applications.map((app) => (
                    <li key={app} className="leading-relaxed">{app}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-ink mb-3">
                  Available Export Grades &amp; Sizes
                </h3>
                <ul className="list-disc pl-5 space-y-2 text-sm text-body">
                  {species.exportGrades.map((grade) => (
                    <li key={grade}>{grade}</li>
                  ))}
                </ul>
                <p className="mt-4 text-xs text-muted font-mono tabular-nums">
                  Standard sizes: {species.standardDimensions.join(' · ')}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mt-16 pt-12 border-t border-ink/10">
            <h2 className="font-display text-2xl font-semibold text-ink mb-6">
              Export Products Available in {species.name}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {relatedProducts.map((prod) => (
                <div
                  key={prod.id}
                  className="bg-white border border-ink/10 rounded-sm p-6 flex flex-col justify-between"
                >
                  <div>
                    <span className="text-xs font-medium text-forest">{prod.category}</span>
                    <h3 className="mt-1.5 font-display text-xl font-semibold text-ink">
                      {prod.name}
                    </h3>
                    <p className="mt-2 text-sm text-body">{prod.shortDescription}</p>
                  </div>
                  <div className="mt-5 pt-4 border-t border-ink/8 flex items-center justify-between">
                    <Link
                      href={`/products?category=${encodeURIComponent(prod.category)}`}
                      className="text-sm font-medium text-ink hover:text-forest"
                    >
                      View Specifications
                    </Link>
                    <Link
                      href={`/quote?category=${encodeURIComponent(prod.category)}&species=${encodeURIComponent(species.slug)}`}
                      className="text-sm font-medium text-forest hover:underline"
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
