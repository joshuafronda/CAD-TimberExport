import React from 'react';
import Link from 'next/link';
import {
  EXPORT_METRICS,
  WHY_CHOOSE_US,
  PRODUCTS,
  NEWS_ARTICLES,
  type TimberProduct,
} from '@/lib/timber-data';
import { MEDIA } from '@/lib/media';
import NewsCard from '@/components/NewsCard';
import SafeImage from '@/components/SafeImage';
import SearchPill from '@/components/SearchPill';
import SectionHeader from '@/components/SectionHeader';
import SpeciesRail from '@/components/SpeciesRail';
import Wordmark from '@/components/Wordmark';

const FEATURED_PRODUCT_ID = 'prod-structural-spf';

// Staggers the hero cards so they float instead of lining up. The outer two hide on
// phones, where they would be cut off; the category pills below link to the same places.
const HERO_OFFSETS = [
  'translate-y-10 hidden md:block',
  'translate-y-2 z-10',
  'translate-y-12 z-20',
  'translate-y-0 z-10',
  'translate-y-9 hidden md:block',
];

function categoryHref(product: TimberProduct) {
  return `/products?category=${encodeURIComponent(product.category)}`;
}

export default function HomePage() {
  const featuredProduct = PRODUCTS.find((product) => product.id === FEATURED_PRODUCT_ID);
  const otherProducts = PRODUCTS.filter((product) => product.id !== FEATURED_PRODUCT_ID);

  return (
    <div className="space-y-16 lg:space-y-20 pb-16 lg:pb-20">
      <section className="overflow-hidden">
        <ul className="flex justify-center pt-4 pb-20">
          {PRODUCTS.map((product, index) => (
            <li
              key={product.id}
              className={`relative shrink-0 w-32 sm:w-44 md:w-36 lg:w-48 xl:w-52 -mx-1.5 ${
                HERO_OFFSETS[index % HERO_OFFSETS.length]
              }`}
            >
              <Link href={categoryHref(product)} className="card block p-2">
                <span className="relative block aspect-square overflow-hidden rounded-pills bg-canvas-mist">
                  <SafeImage
                    src={MEDIA[product.imageKey]}
                    alt=""
                    fill
                    priority
                    sizes="208px"
                    className="object-cover"
                    fallbackLabel={product.category}
                  />
                </span>
                <span className="block px-1.5 pt-2.5 pb-1.5 text-xs sm:text-sm font-semibold truncate">
                  {product.category}
                </span>
              </Link>
            </li>
          ))}
        </ul>

        <div className="page-container text-center">
          <Wordmark large />
          <h1 className="mt-5 text-heading font-semibold text-balance">
            Canadian timber, graded and dried for global supply
          </h1>
          <p className="mt-2 mx-auto max-w-xl text-slate-ink text-balance">
            Kiln-dried softwood framing, clear Western Red Cedar and hardwood millwork, shipped
            from certified British Columbia mills to buyers across Asia, Europe and the Middle
            East.
          </p>
          <form action="/products" role="search" className="mt-8 mx-auto max-w-xl">
            <SearchPill
              name="q"
              placeholder="What timber are you looking for?"
              aria-label="Search timber products"
            />
          </form>
          <ul className="mt-8 flex flex-wrap justify-center gap-2">
            {PRODUCTS.map((product) => (
              <li key={product.id}>
                <Link href={categoryHref(product)} className="pill">
                  <span className="relative size-4 overflow-hidden rounded-full">
                    <SafeImage
                      src={MEDIA[product.imageKey]}
                      alt=""
                      fill
                      sizes="16px"
                      className="object-cover"
                    />
                  </span>
                  {product.category}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="page-container">
        <SectionHeader title="Milled for structure, cladding and joinery" href="/products" />
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-3">
          {featuredProduct && (
            <Link
              href={categoryHref(featuredProduct)}
              className="lg:col-span-3 relative min-h-96 lg:min-h-[34rem] overflow-hidden rounded-cards bg-ink-black text-pure-white"
            >
              <SafeImage
                src={MEDIA.aboutSawmillOperations}
                alt=""
                fill
                sizes="(max-width: 1024px) 100vw, 700px"
                className="object-cover opacity-45"
                fallbackLabel={featuredProduct.category}
              />
              <span className="relative block max-w-md p-6 sm:p-8">
                <span className="block text-[clamp(2rem,4vw,2.75rem)] font-semibold leading-[1.1] tracking-[-0.05em]">
                  {featuredProduct.category}
                </span>
                <span className="block mt-3 text-sm">{featuredProduct.shortDescription}</span>
              </span>
            </Link>
          )}
          <ul className="lg:col-span-2 grid grid-cols-2 gap-0.5 overflow-hidden rounded-cards">
            {otherProducts.map((product) => (
              <li key={product.id}>
                <Link
                  href={categoryHref(product)}
                  className="group relative block h-full min-h-56"
                >
                  <SafeImage
                    src={MEDIA[product.imageKey]}
                    alt=""
                    fill
                    sizes="(max-width: 1024px) 50vw, 240px"
                    className="object-cover"
                    fallbackLabel={product.category}
                  />
                  <span className="absolute left-2 right-2 bottom-2 w-fit p-3 rounded-labels bg-pure-white/90 text-sm font-semibold outline-ink-black -outline-offset-4 group-focus-visible:outline-2">
                    {product.category}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="page-container">
        <SectionHeader title="Six Canadian species, ready for export" href="/species" />
        <SpeciesRail />
      </section>

      <section className="page-container">
        <SectionHeader title="From the mill to the port" href="/about" />
        <p className="-mt-4 mb-6 max-w-2xl text-slate-ink">
          Importers rely on predictable grade yield, calibrated kiln moisture and clean customs
          paperwork. We control each stage, from BC forest tenure to container stuffing in
          Vancouver.
        </p>
        <div className="relative h-56 sm:h-80 lg:h-[21rem] overflow-hidden rounded-cards bg-canvas-mist">
          <SafeImage
            src={MEDIA.terminalPanorama}
            alt="Cargo ship loading at a coastal terminal below forested mountains"
            fill
            sizes="(max-width: 1200px) 100vw, 1152px"
            className="object-cover object-[75%_100%]"
            fallbackLabel="Coastal export terminal"
          />
        </div>
        <dl className="card mt-3 p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {EXPORT_METRICS.map((metric) => (
            <div key={metric.label} className="flex flex-col">
              <dt className="order-2 mt-1 text-sm font-semibold">{metric.label}</dt>
              <dd className="order-1 text-heading font-semibold">{metric.value}</dd>
              <dd className="order-3 mt-1 text-sm text-muted-gray">{metric.detail}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {WHY_CHOOSE_US.map((item) => (
            <div key={item.title} className="card p-6">
              <h3 className="text-base font-semibold">{item.title}</h3>
              <p className="mt-2 text-sm text-slate-ink">{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="page-container">
        <SectionHeader title="From the export desk" href="/news" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {NEWS_ARTICLES.slice(0, 4).map((article) => (
            <NewsCard key={article.slug} article={article} headingLevel="h3" />
          ))}
        </div>
      </section>

      <section className="page-container">
        <div className="card p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <h2 className="text-heading font-semibold">
              Tell us the species, size and port. We&apos;ll price it.
            </h2>
            <p className="mt-2 text-slate-ink">
              Our export desk returns formal FOB Vancouver or CIF pricing within one business day.
            </p>
          </div>
          <Link href="/quote" className="pill self-start sm:self-auto">
            Request a quote
          </Link>
        </div>
      </section>
    </div>
  );
}
