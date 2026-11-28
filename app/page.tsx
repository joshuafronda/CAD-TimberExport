import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import {
  EXPORT_METRICS,
  WHY_CHOOSE_US,
  PRODUCTS,
  SPECIES,
  NEWS_ARTICLES,
} from '@/lib/timber-data';
import { MEDIA } from '@/lib/media';
import SafeImage from '@/components/SafeImage';

export default function HomePage() {
  const featuredProducts = PRODUCTS.slice(0, 3);
  const featuredSpecies = SPECIES.slice(0, 4);
  const latestNews = NEWS_ARTICLES.slice(0, 3);

  return (
    <div>
      {/* 01. Hero Banner — 2-column balanced split with items-stretch */}
      <section className="bg-white border-b border-[#111916]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-xs font-medium tracking-wide text-[#1b4d3e] mb-4">
                British Columbia, Canada · Port of Vancouver Export Desk
              </p>

              <h1
                className="font-display font-semibold tracking-tight text-[#111916] leading-[1.08] text-balance"
                style={{ fontSize: 'clamp(2.25rem, 4vw, 3.75rem)' }}
              >
                Canadian Timber Graded &amp; Dried for Global Supply.
              </h1>

              <p className="mt-6 text-base sm:text-lg text-[#4a5651] leading-relaxed max-w-xl">
                Boreal Ridge Timber exports kiln-dried softwood framing lumber, clear Western Red
                Cedar, and Canadian hardwood millwork directly from certified British Columbia
                mills to buyers across Asia, Europe, and the Middle East.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-5">
                <Link
                  href="/quote"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-medium text-white bg-[#1b4d3e] rounded-md hover:bg-[#13382c] transition-colors whitespace-nowrap shrink-0 min-h-[44px]"
                >
                  <span>Request Export Quote</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <Link
                  href="/products"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#111916] hover:text-[#1b4d3e] underline decoration-[#111916]/25 underline-offset-4 transition-colors py-2 whitespace-nowrap shrink-0"
                >
                  <span>Explore Timber Catalog</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 relative min-h-[300px] sm:min-h-[380px] lg:min-h-[460px] rounded-xl overflow-hidden bg-[#eef1ef] border border-[#111916]/10">
              <SafeImage
                src={MEDIA.heroTimberExport}
                alt="Kiln-dried Canadian lumber packs staged for ocean export at British Columbia coastal terminal"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
                fallbackLabel="Canadian Export Terminal"
              />
            </div>
          </div>

          {/* 4-Column Full-Width KPI Strip below Hero Split */}
          <div className="mt-12 lg:mt-16 pt-10 border-t border-[#111916]/10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {EXPORT_METRICS.map((metric) => (
              <div key={metric.label}>
                <p className="font-mono text-2xl sm:text-3xl font-semibold text-[#111916] tabular-nums">
                  {metric.value}
                </p>
                <p className="mt-1 text-sm font-semibold text-[#1b4d3e]">{metric.label}</p>
                <p className="mt-1.5 text-xs text-[#5d6b64] leading-relaxed">{metric.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 02. Company Overview & Why Choose Us */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5">
            <p className="text-xs font-medium text-[#1b4d3e] mb-3">Why Boreal Ridge Timber</p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#111916] tracking-tight leading-tight text-balance">
              Direct mill relationships, verifiable chain of custody.
            </h2>
            <p className="mt-4 text-base text-[#4a5651] leading-relaxed">
              International importers rely on predictable grade yield, calibrated kiln moisture, and
              clean customs paperwork. We control each stage from BC forest tenure sourcing to
              container stuffing in Vancouver.
            </p>

            <div className="mt-8 relative h-64 sm:h-72 rounded-xl overflow-hidden border border-[#111916]/10 bg-[#eef1ef]">
              <SafeImage
                src={MEDIA.aboutSawmillOperations}
                alt="Inside Canadian precision sawmill and steam kiln facility"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
                fallbackLabel="Canadian Sawmill Operations"
              />
            </div>

            <Link
              href="/about"
              className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-[#1b4d3e] hover:text-[#13382c] transition-colors"
            >
              <span>Read About Our Export Capabilities</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="lg:col-span-7 divide-y divide-[#111916]/10 border-t border-b border-[#111916]/10">
            {WHY_CHOOSE_US.map((item) => (
              <div key={item.index} className="py-7 first:pt-2 lg:first:pt-0 lg:pt-7">
                <h3 className="font-display text-xl font-semibold text-[#111916]">
                  <span className="font-mono text-sm text-[#1b4d3e] mr-2.5 tabular-nums">
                    {item.index}
                  </span>
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm text-[#4a5651] leading-relaxed max-w-2xl">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 03. Featured Timber Products */}
      <section className="bg-white border-t border-b border-[#111916]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <p className="text-xs font-medium text-[#1b4d3e] mb-2">Export Product Lines</p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#111916] tracking-tight text-balance">
                Featured Timber Products
              </h2>
            </div>
            <Link
              href="/products"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1b4d3e] hover:text-[#13382c] whitespace-nowrap shrink-0"
            >
              <span>View All Product Categories</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {featuredProducts.map((product) => (
              <article
                key={product.id}
                className="bg-[#f7f8f7] border border-[#111916]/10 rounded-xl overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-56 bg-[#eef1ef]">
                    <SafeImage
                      src={MEDIA[product.imageKey]}
                      alt={product.name}
                      fill
                      sizes="(max-width: 1024px) 100vw, 33vw"
                      className="object-cover"
                      fallbackLabel={product.name}
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-2 text-xs text-[#5d6b64]">
                      <span className="font-medium text-[#1b4d3e]">{product.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">HS {product.hsCode}</span>
                    </div>
                    <h3 className="mt-2 font-display text-xl font-semibold text-[#111916] leading-snug">
                      {product.name}
                    </h3>
                    <p className="mt-2.5 text-sm text-[#4a5651] leading-relaxed">
                      {product.shortDescription}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-3 border-t border-[#111916]/8 flex items-center justify-between">
                  <Link
                    href={`/products?category=${encodeURIComponent(product.category)}`}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[#111916] hover:text-[#1b4d3e] transition-colors"
                  >
                    <span>View Specifications</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    href={`/quote?category=${encodeURIComponent(product.category)}`}
                    className="text-xs font-medium text-[#1b4d3e] hover:underline"
                  >
                    Quote
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 04. Featured Wood Species */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <p className="text-xs font-medium text-[#1b4d3e] mb-2">Botanical &amp; Grade Directory</p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#111916] tracking-tight text-balance">
              Featured Canadian Wood Species
            </h2>
          </div>
          <Link
            href="/species"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1b4d3e] hover:text-[#13382c] whitespace-nowrap shrink-0"
          >
            <span>Explore Full Species Directory</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredSpecies.map((sp) => (
            <Link
              key={sp.slug}
              href={`/species/${sp.slug}`}
              className="group bg-white border border-[#111916]/10 rounded-xl p-6 flex flex-col justify-between hover:border-[#1b4d3e]/50 transition-colors"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span
                    className="w-7 h-7 rounded border border-[#111916]/15"
                    style={{ backgroundColor: sp.swatchHex }}
                    aria-hidden="true"
                  />
                  <span className="text-xs text-[#5d6b64]">{sp.classification}</span>
                </div>
                <h3 className="font-display text-xl font-semibold text-[#111916] group-hover:text-[#1b4d3e] transition-colors">
                  {sp.name}
                </h3>
                <p className="text-xs italic text-[#5d6b64] mt-0.5">{sp.scientificName}</p>
                <p className="mt-3 text-sm text-[#4a5651] leading-relaxed line-clamp-3">
                  {sp.summary}
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-[#111916]/8 flex items-center justify-between text-xs">
                <span className="font-mono text-[#111916] tabular-nums">
                  {sp.metrics.kilnDensity}
                </span>
                <span className="font-medium text-[#1b4d3e] inline-flex items-center gap-1">
                  Details <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 05. Latest Industry News */}
      <section className="bg-white border-t border-[#111916]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <p className="text-xs font-medium text-[#1b4d3e] mb-2">Market &amp; Freight Dispatch</p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#111916] tracking-tight text-balance">
                Latest Industry &amp; Sustainability News
              </h2>
            </div>
            <Link
              href="/news"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1b4d3e] hover:text-[#13382c] whitespace-nowrap shrink-0"
            >
              <span>All Industry Updates</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {latestNews.map((article) => (
              <article
                key={article.slug}
                className="flex flex-col justify-between border-t border-[#111916]/12 pt-5"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#5d6b64]">
                    <span className="font-medium text-[#1b4d3e]">{article.category}</span>
                    <span aria-hidden="true">·</span>
                    <time dateTime={article.publishedIso}>{article.publishedAt}</time>
                  </div>
                  <h3 className="mt-2.5 font-display text-xl font-semibold text-[#111916] leading-snug">
                    <Link
                      href={`/news/${article.slug}`}
                      className="hover:text-[#1b4d3e] transition-colors"
                    >
                      {article.title}
                    </Link>
                  </h3>
                  <p className="mt-2.5 text-sm text-[#4a5651] leading-relaxed">
                    {article.excerpt}
                  </p>
                </div>
                <Link
                  href={`/news/${article.slug}`}
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-[#1b4d3e] hover:text-[#13382c]"
                >
                  <span>Read Briefing</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 06. Final Request a Quote Conversion Section */}
      <section className="bg-[#0f1714] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#9cc6b4] mb-2">
              FOB Port of Vancouver &amp; CIF Global Destinations
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-balance">
              Ready to book your next container or breakbulk timber parcel?
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#b4c0ba] leading-relaxed">
              Submit your species, target moisture content, dimensions, and destination port. Our
              export desk returns formal FOB or CIF pricing within one business day.
            </p>
          </div>

          <div className="shrink-0">
            <Link
              href="/quote"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-medium text-[#0f1714] bg-white rounded-md hover:bg-[#e8ede9] transition-colors whitespace-nowrap shrink-0 min-h-[44px]"
            >
              <span>Request a Quote</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
