'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { Search, ArrowRight } from 'lucide-react';
import { PRODUCTS, SPECIES, type TimberProduct } from '@/lib/timber-data';
import { MEDIA } from '@/lib/media';
import SafeImage from './SafeImage';

interface ProductsCatalogProps {
  initialCategory?: string;
}

const CATEGORIES: ('All Categories' | TimberProduct['category'])[] = [
  'All Categories',
  'Structural Lumber',
  'Architectural Clear Grades',
  'Heavy Timber & Beams',
  'Kiln-Dried Millwork',
  'Industrial & Crating',
];

export default function ProductsCatalog({ initialCategory = '' }: ProductsCatalogProps) {
  const validInitial = CATEGORIES.find(
    (c) => c.toLowerCase() === initialCategory.toLowerCase()
  );
  const [selectedCategory, setSelectedCategory] = useState<string>(
    validInitial || 'All Categories'
  );
  const [query, setQuery] = useState('');

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((product) => {
      const matchesCat =
        selectedCategory === 'All Categories' || product.category === selectedCategory;
      const q = query.trim().toLowerCase();
      const matchesQuery =
        !q ||
        product.name.toLowerCase().includes(q) ||
        product.shortDescription.toLowerCase().includes(q) ||
        product.hsCode.toLowerCase().includes(q) ||
        product.category.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [selectedCategory, query]);

  return (
    <div className="space-y-10">
      {/* Filter & Search Bar */}
      <div className="flex flex-col gap-4 pb-6 border-b border-ink/10">
        <div
          role="tablist"
          aria-label="Filter products by category"
          className="flex flex-wrap items-center gap-1.5 self-start bg-mist rounded-sm"
        >
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(category)}
                className={`px-3.5 py-2.5 text-sm font-medium rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-forest text-white'
                    : 'text-body hover:text-ink'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search grades, HS code..."
            aria-label="Search timber products"
            className="w-full pl-10 pr-4 py-2.5 text-sm bg-white border border-ink/15 rounded-sm text-ink placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-forest"
          />
        </div>
      </div>

      {/* Product List */}
      {filteredProducts.length === 0 ? (
        <div className="bg-white border border-ink/10 rounded-sm p-12 text-center">
          <p className="text-base font-medium text-ink">
            No timber categories match &ldquo;{query}&rdquo;.
          </p>
          <p className="mt-1 text-sm text-muted">
            Try clearing your search term or selecting All Categories.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('All Categories');
              setQuery('');
            }}
            className="mt-4 px-4 py-2 text-sm font-medium text-forest bg-mist rounded-sm hover:bg-line transition-colors cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="space-y-14 lg:space-y-20">
          {filteredProducts.map((product) => {
            const relatedSpecies = SPECIES.filter((sp) =>
              product.relatedSpeciesSlugs.includes(sp.slug)
            );
            return (
              <article
                key={product.id}
                className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-stretch"
              >
                <div className="lg:col-span-5 relative min-h-[260px] lg:min-h-[340px] rounded-sm overflow-hidden bg-mist">
                  <SafeImage
                    src={MEDIA[product.imageKey]}
                    alt={product.name}
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover"
                    fallbackLabel={product.name}
                  />
                </div>

                <div className="lg:col-span-7 flex flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-muted">
                      <span className="font-medium text-forest">{product.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">HS {product.hsCode}</span>
                      <span aria-hidden="true">·</span>
                      <span>MOQ {product.minOrderVolume}</span>
                    </div>

                    <h2 className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-ink tracking-tight text-balance">
                      {product.name}
                    </h2>

                    <p className="mt-3 text-sm text-body leading-relaxed">
                      {product.description}
                    </p>

                    {/* Specifications Table */}
                    <div className="mt-6 border-t border-ink/10 pt-4">
                      <h3 className="text-xs font-semibold text-ink mb-3">
                        Export Specifications
                      </h3>
                      <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 text-sm">
                        {product.specifications.map((spec) => (
                          <div
                            key={spec.label}
                            className="flex flex-col border-b border-ink/6 pb-2"
                          >
                            <dt className="text-xs text-muted">{spec.label}</dt>
                            <dd className="font-mono text-xs sm:text-sm text-ink tabular-nums mt-0.5">
                              {spec.value}
                            </dd>
                          </div>
                        ))}
                      </dl>
                    </div>
                  </div>

                  {/* Related Species & Quote CTA */}
                  <div className="mt-6 pt-5 border-t border-ink/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="text-xs text-muted">
                      <span>Available species: </span>
                      {relatedSpecies.map((sp, idx) => (
                        <React.Fragment key={sp.slug}>
                          <Link
                            href={`/species/${sp.slug}`}
                            className="font-medium text-ink underline decoration-forest/40 underline-offset-4 hover:text-forest"
                          >
                            {sp.name}
                          </Link>
                          {idx < relatedSpecies.length - 1 && <span>, </span>}
                        </React.Fragment>
                      ))}
                    </div>

                    <Link
                      href={`/quote?category=${encodeURIComponent(product.category)}`}
                      className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-forest rounded-sm hover:bg-forest-deep transition-colors whitespace-nowrap shrink-0"
                    >
                      <span>Inquire on Category</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
