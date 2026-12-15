import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import {
  EXPORT_METRICS,
  WHY_CHOOSE_US,
  PRODUCTS,
  NEWS_ARTICLES,
  type TimberProduct,
} from '@/lib/timber-data';
import { MEDIA } from '@/lib/media';
import SafeImage from '@/components/SafeImage';
import SpeciesBoards from '@/components/SpeciesBoards';

const LEAD_PRODUCT_ID = 'prod-cedar-architectural';
const OTHER_PRODUCT_IDS = ['prod-structural-spf', 'prod-hardwood-millwork'];

const CONTAINER = 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8';
const HEADING =
  'font-display text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight leading-[1.08] text-balance';

function SectionHeading({
  title,
  href,
  linkLabel,
}: {
  title: string;
  href: string;
  linkLabel: string;
}) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 lg:mb-14">
      <h2 className={`${HEADING} max-w-2xl`}>{title}</h2>
      <Link
        href={href}
        className="inline-flex items-center gap-2 py-2 text-base font-medium text-forest underline decoration-forest/30 underline-offset-4 hover:decoration-forest transition-colors shrink-0"
      >
        {linkLabel}
        <ArrowRight className="w-4 h-4" />
      </Link>
    </div>
  );
}

function ProductFeature({ product, large = false }: { product: TimberProduct; large?: boolean }) {
  return (
    <article className={large ? 'flex flex-col' : 'grid sm:grid-cols-2 gap-5 sm:gap-6'}>
      <div
        className={`relative overflow-hidden rounded-sm bg-mist ${
          large ? 'h-72 sm:h-96 lg:h-auto lg:flex-1 lg:min-h-[24rem]' : 'h-60 sm:h-72'
        }`}
      >
        <SafeImage
          src={MEDIA[product.imageKey]}
          alt={product.name}
          fill
          sizes={large ? '(max-width: 1024px) 100vw, 50vw' : '(max-width: 640px) 100vw, 25vw'}
          className="object-cover"
          fallbackLabel={product.name}
        />
      </div>
      <div className={large ? 'mt-6' : 'flex flex-col justify-center'}>
        <h3
          className={`font-display font-semibold leading-snug text-balance ${
            large ? 'text-2xl sm:text-3xl' : 'text-xl'
          }`}
        >
          {product.name}
        </h3>
        <p className="mt-3 text-base text-body leading-relaxed max-w-xl">
          {product.shortDescription}
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-1 text-base font-medium">
          <Link
            href={`/products?category=${encodeURIComponent(product.category)}`}
            className="py-2 text-forest hover:underline underline-offset-4"
          >
            View specifications
          </Link>
          <Link
            href={`/quote?category=${encodeURIComponent(product.category)}`}
            className="py-2 text-body hover:text-ink hover:underline underline-offset-4"
          >
            Get a quote
          </Link>
        </div>
      </div>
    </article>
  );
}

export default function HomePage() {
  const leadProduct = PRODUCTS.find((product) => product.id === LEAD_PRODUCT_ID);
  const otherProducts = PRODUCTS.filter((product) => OTHER_PRODUCT_IDS.includes(product.id));
  const latestNews = NEWS_ARTICLES.slice(0, 3);

  return (
    <div>
      <section className="bg-forest text-white grid grid-cols-1 lg:grid-cols-2">
        <div className="flex flex-col justify-center px-4 sm:px-6 lg:pl-[max(2rem,calc(100%-38rem))] lg:pr-14 py-16 sm:py-20 lg:py-28">
          <h1 className="font-display font-semibold tracking-tight leading-[1.02] text-balance text-5xl sm:text-6xl xl:text-7xl">
            Canadian timber, graded and dried for global supply.
          </h1>
          <p className="mt-7 text-lg text-forest-soft leading-relaxed max-w-lg">
            Kiln-dried softwood framing, clear Western Red Cedar and hardwood millwork, shipped
            from certified British Columbia mills to buyers across Asia, Europe and the Middle
            East.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
            <Link
              href="/quote"
              className="inline-flex items-center justify-center gap-2 px-7 py-4 text-base font-semibold text-forest-deep bg-white rounded-sm hover:bg-forest-soft transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              Request an export quote
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/products"
              className="py-2 text-base font-medium underline decoration-white/40 underline-offset-4 hover:decoration-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              Browse products
            </Link>
          </div>
        </div>
        <div className="relative min-h-[20rem] sm:min-h-[28rem] lg:min-h-[42rem] bg-forest-deep">
          <SafeImage
            src={MEDIA.productStructuralLumber}
            alt="Stacked Douglas Fir timbers with grade and lot stamps on their end grain"
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover object-[38%_50%]"
            fallbackLabel="Graded Douglas Fir timbers"
          />
        </div>
      </section>

      <section aria-label="Export figures" className={`${CONTAINER} py-14 lg:py-20`}>
        <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-10 gap-y-10">
          {EXPORT_METRICS.map((metric) => (
            <div key={metric.label} className="flex flex-col">
              <dt className="order-2 mt-2 text-base font-semibold">{metric.label}</dt>
              <dd className="order-1 font-display text-4xl xl:text-5xl font-semibold tracking-tight text-forest whitespace-nowrap">
                {metric.value}
              </dd>
              <dd className="order-3 mt-1.5 text-sm text-body leading-relaxed">{metric.detail}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="pt-10 lg:pt-14">
        <div className={CONTAINER}>
          <SectionHeading
            title="Six Canadian species, ready for export"
            href="/species"
            linkLabel="Compare all species"
          />
        </div>
        <SpeciesBoards />
      </section>

      <section className={`${CONTAINER} py-20 lg:py-28`}>
        <SectionHeading
          title="Milled for structure, cladding and joinery"
          href="/products"
          linkLabel="See the full catalog"
        />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-16">
          {leadProduct && <ProductFeature product={leadProduct} large />}
          <div className="flex flex-col justify-between gap-14">
            {otherProducts.map((product) => (
              <ProductFeature key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-mist">
        <div className="relative h-56 sm:h-80 lg:h-[26rem]">
          <SafeImage
            src={MEDIA.terminalPanorama}
            alt="Cargo ship loading at a coastal terminal below forested mountains"
            fill
            sizes="100vw"
            className="object-cover object-[75%_100%]"
            fallbackLabel="Coastal export terminal"
          />
        </div>
        <div
          className={`${CONTAINER} py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start`}
        >
          <div className="lg:col-span-5">
            <h2 className={HEADING}>Direct from the mill, documented to the port.</h2>
            <p className="mt-5 text-lg text-body leading-relaxed">
              Importers rely on predictable grade yield, calibrated kiln moisture and clean customs
              paperwork. We control each stage, from BC forest tenure to container stuffing in
              Vancouver.
            </p>
            <Link
              href="/about"
              className="mt-6 inline-flex items-center gap-2 py-2 text-base font-medium text-forest underline decoration-forest/30 underline-offset-4 hover:decoration-forest transition-colors"
            >
              How we work
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-10">
            {WHY_CHOOSE_US.map((item) => (
              <div key={item.title} className="border-t border-ink/25 pt-5">
                <h3 className="font-display text-xl font-semibold leading-snug">{item.title}</h3>
                <p className="mt-2.5 text-base text-body leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={`${CONTAINER} py-20 lg:py-28`}>
        <SectionHeading title="From the export desk" href="/news" linkLabel="All updates" />
        <ul className="border-b border-ink/15">
          {latestNews.map((article) => (
            <li
              key={article.slug}
              className="group relative border-t border-ink/15 grid grid-cols-1 lg:grid-cols-12 gap-2 lg:gap-10 py-7 lg:py-8"
            >
              <time
                dateTime={article.publishedIso}
                className="lg:col-span-2 text-sm text-muted lg:pt-1.5"
              >
                {article.publishedAt}
              </time>
              <h3 className="lg:col-span-6 font-display text-xl sm:text-2xl font-semibold leading-snug">
                <Link
                  href={`/news/${article.slug}`}
                  className="after:absolute after:inset-0 group-hover:text-forest group-hover:underline decoration-1 underline-offset-4"
                >
                  {article.title}
                </Link>
              </h3>
              <p className="lg:col-span-4 text-base text-body leading-relaxed">{article.excerpt}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-spruce text-ink">
        <div
          className={`${CONTAINER} py-16 lg:py-24 flex flex-col lg:flex-row lg:items-end justify-between gap-10`}
        >
          <div className="max-w-3xl">
            <h2 className={HEADING}>Tell us the species, size and port. We’ll price it.</h2>
            <p className="mt-5 text-lg leading-relaxed max-w-2xl">
              Our export desk returns formal FOB Vancouver or CIF pricing within one business day.
            </p>
          </div>
          <Link
            href="/quote"
            className="self-start lg:self-auto shrink-0 inline-flex items-center justify-center gap-2 px-7 py-4 text-base font-semibold text-white bg-forest-deep rounded-sm hover:bg-ink transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
          >
            Request a quote
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
