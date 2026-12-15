'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { PRODUCTS, SPECIES, type TimberProduct } from '@/lib/timber-data';
import { MEDIA } from '@/lib/media';
import FilterPills from './FilterPills';
import SafeImage from './SafeImage';
import SearchPill from './SearchPill';

interface ProductsCatalogProps {
  initialCategory?: string;
  initialQuery?: string;
}

const CATEGORIES: ('All Categories' | TimberProduct['category'])[] = [
  'All Categories',
  'Structural Lumber',
  'Architectural Clear Grades',
  'Heavy Timber & Beams',
  'Kiln-Dried Millwork',
  'Industrial & Crating',
];

function speciesFor(product: TimberProduct) {
  return SPECIES.filter((sp) => product.relatedSpeciesSlugs.includes(sp.slug));
}

function matchesQuery(product: TimberProduct, query: string) {
  const searchable = [
    product.name,
    product.shortDescription,
    product.hsCode,
    product.category,
    ...product.specifications.map((spec) => spec.value),
    ...speciesFor(product).map((sp) => sp.name),
  ];
  return searchable.join(' ').toLowerCase().includes(query.trim().toLowerCase());
}

export default function ProductsCatalog({
  initialCategory = '',
  initialQuery = '',
}: ProductsCatalogProps) {
  const validInitial = CATEGORIES.find(
    (c) => c.toLowerCase() === initialCategory.toLowerCase()
  );
  const [selectedCategory, setSelectedCategory] = useState<string>(
    validInitial || 'All Categories'
  );
  const [query, setQuery] = useState(initialQuery);

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((product) => {
      const matchesCategory =
        selectedCategory === 'All Categories' || product.category === selectedCategory;
      return matchesCategory && matchesQuery(product, query);
    });
  }, [selectedCategory, query]);

  return (
    <div className="space-y-6">
      <form role="search" onSubmit={(e) => e.preventDefault()} className="max-w-xl">
        <SearchPill
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search species, grades or HS codes"
          aria-label="Search timber products"
        />
      </form>
      <FilterPills
        label="Filter products by category"
        options={CATEGORIES}
        selected={selectedCategory}
        onSelect={setSelectedCategory}
      />

      {filteredProducts.length === 0 ? (
        <div className="card p-10 text-center">
          <p>No timber products matched your search.</p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('All Categories');
              setQuery('');
            }}
            className="pill mt-4"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {filteredProducts.map((product) => (
            <article key={product.id} className="card p-2 grid grid-cols-1 lg:grid-cols-12 gap-2">
              <div className="lg:col-span-5 relative aspect-square lg:aspect-auto lg:min-h-[26rem] overflow-hidden rounded-pills bg-canvas-mist">
                <SafeImage
                  src={MEDIA[product.imageKey]}
                  alt={product.name}
                  fill
                  sizes="(max-width: 1024px) 100vw, 480px"
                  className="object-cover"
                  fallbackLabel={product.name}
                />
              </div>
              <div className="lg:col-span-7 p-3 sm:p-6 flex flex-col">
                <p className="text-sm text-muted-gray">
                  {product.category}. Minimum order {product.minOrderVolume}
                </p>
                <h2 className="mt-1 text-heading font-semibold text-balance">{product.name}</h2>
                <p className="mt-3 text-slate-ink">{product.description}</p>
                <dl className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4 text-sm">
                  {product.specifications.map((spec) => (
                    <div key={spec.label}>
                      <dt className="text-xs text-muted-gray">{spec.label}</dt>
                      <dd className="mt-0.5">{spec.value}</dd>
                    </div>
                  ))}
                </dl>
                <div className="mt-auto pt-6 flex flex-wrap gap-2">
                  <Link
                    href={`/quote?category=${encodeURIComponent(product.category)}`}
                    className="pill"
                  >
                    Get a quote
                  </Link>
                  {speciesFor(product).map((sp) => (
                    <Link key={sp.slug} href={`/species/${sp.slug}`} className="pill">
                      <span
                        aria-hidden="true"
                        className="size-4 rounded-full"
                        style={{ backgroundColor: sp.swatchHex }}
                      />
                      {sp.name}
                    </Link>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
