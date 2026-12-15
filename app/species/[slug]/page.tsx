import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { SPECIES, PRODUCTS } from '@/lib/timber-data';
import SpeciesImage from '@/components/SpeciesImage';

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
      <section>
        <div className="page-container pt-6 pb-12 lg:pt-10 lg:pb-16">
          <Link
            href="/species"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-ink hover:underline mb-6"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Species Directory</span>
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-center">
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-ink">
                <span className="font-medium text-ink-black">{species.classification}</span>
                <span aria-hidden="true">·</span>
                <span>{species.originRegion}</span>
              </div>

              <h1 className="mt-2 text-heading font-semibold text-ink-black">
                {species.name}
              </h1>
              <p className="mt-1 text-heading italic text-slate-ink">
                {species.scientificName}
              </p>

              <p className="mt-5 text-base text-slate-ink max-w-2xl">
                {species.description}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href={`/quote?species=${encodeURIComponent(species.slug)}`}
                  className="pill max-w-full whitespace-normal text-center"
                >
                  <span>Request Quote for {species.name}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 card p-2">
              <SpeciesImage species={species} sizes="(max-width: 1024px) 100vw, 460px" />
              <p className="px-2 pt-3 pb-2 text-sm text-muted-gray">{species.grainNote}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Mechanical Metrics & Characteristics */}
      <section className="page-container pb-16 lg:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-3">
          <div className="lg:col-span-6 card p-6 sm:p-8">
            <h2 className="text-heading font-semibold text-ink-black mb-3">
              Technical &amp; Mechanical Properties
            </h2>
            <div>
              <dl className="divide-y divide-faint-border text-sm">
                <div className="py-4 flex items-center justify-between gap-4">
                  <dt className="text-muted-gray">Janka Side Hardness</dt>
                  <dd className="font-medium text-ink-black tabular-nums">
                    {species.metrics.jankaHardness}
                  </dd>
                </div>
                <div className="py-4 flex items-center justify-between gap-4">
                  <dt className="text-muted-gray">Kiln-Dried Density (12% MC)</dt>
                  <dd className="font-medium text-ink-black tabular-nums">
                    {species.metrics.kilnDensity}
                  </dd>
                </div>
                <div className="py-4 flex items-center justify-between gap-4">
                  <dt className="text-muted-gray">Basic Specific Gravity</dt>
                  <dd className="font-medium text-ink-black tabular-nums">
                    {species.metrics.specificGravity}
                  </dd>
                </div>
                <div className="py-4 flex items-center justify-between gap-4">
                  <dt className="text-muted-gray">Export Moisture Target</dt>
                  <dd className="font-medium text-ink-black tabular-nums">
                    {species.metrics.moistureTarget}
                  </dd>
                </div>
                <div className="py-4 flex items-center justify-between gap-4">
                  <dt className="text-muted-gray">Tangential Shrinkage</dt>
                  <dd className="font-medium text-ink-black tabular-nums">
                    {species.metrics.tangentialShrinkage}
                  </dd>
                </div>
                <div className="py-4 flex items-center justify-between gap-4">
                  <dt className="text-muted-gray">Natural Durability Rating</dt>
                  <dd className="font-medium text-ink-black text-right">
                    {species.metrics.durabilityClass}
                  </dd>
                </div>
              </dl>
            </div>
          </div>

          <div className="lg:col-span-6 card p-6 sm:p-8 space-y-6">
            <div>
              <h2 className="text-heading font-semibold text-ink-black mb-3">
                Wood Characteristics
              </h2>
              <div className="space-y-4 text-sm text-slate-ink">
                <div>
                  <h3 className="text-sm font-semibold text-ink-black">Appearance &amp; Grain</h3>
                  <p className="mt-1">{species.appearance}</p>
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-ink-black">Machining &amp; Finishing</h3>
                  <p className="mt-1">{species.workability}</p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-faint-border">
              <div>
                <h3 className="text-sm font-semibold text-ink-black mb-3">
                  Common Applications
                </h3>
                <ul className="list-disc pl-5 space-y-2 text-sm text-slate-ink">
                  {species.applications.map((app) => (
                    <li key={app}>{app}</li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-ink-black mb-3">
                  Available Export Grades &amp; Sizes
                </h3>
                <ul className="list-disc pl-5 space-y-2 text-sm text-slate-ink">
                  {species.exportGrades.map((grade) => (
                    <li key={grade}>{grade}</li>
                  ))}
                </ul>
                <p className="mt-4 text-xs text-muted-gray tabular-nums">
                  Standard sizes: {species.standardDimensions.join(' · ')}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mt-16">
            <h2 className="text-heading font-semibold text-ink-black mb-6">
              Export Products Available in {species.name}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {relatedProducts.map((prod) => (
                <div
                  key={prod.id}
                  className="card p-6 flex flex-col justify-between"
                >
                  <div>
                    <span className="text-xs font-medium text-ink-black">{prod.category}</span>
                    <h3 className="mt-1.5 text-heading font-semibold text-ink-black">
                      {prod.name}
                    </h3>
                    <p className="mt-2 text-sm text-slate-ink">{prod.shortDescription}</p>
                  </div>
                  <div className="mt-5 pt-4 border-t border-faint-border flex items-center justify-between">
                    <Link
                      href={`/products?category=${encodeURIComponent(prod.category)}`}
                      className="text-sm font-medium text-ink-black hover:underline"
                    >
                      View Specifications
                    </Link>
                    <Link
                      href={`/quote?category=${encodeURIComponent(prod.category)}&species=${encodeURIComponent(species.slug)}`}
                      className="text-sm font-medium text-ink-black hover:underline"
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
