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
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-[#111916]/10">
        <div
          role="tablist"
          aria-label="Filter products by category"
          className="flex flex-wrap items-center gap-1.5 p-1 bg-[#eef1ef] rounded-lg"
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
                className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-white text-[#111916] shadow-sm'
                    : 'text-[#4a5651] hover:text-[#111916]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="relative w-full lg:w-72 shrink-0">
          <Search className="w-4 h-4 text-[#5d6b64] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search grades, HS code..."
            aria-label="Search timber products"
            className="w-full pl-10 pr-4 py-2.5 text-sm bg-white border border-[#111916]/15 rounded-md text-[#111916] placeholder:text-[#7e8a84] focus:outline-none focus:ring-2 focus:ring-[#1b4d3e]"
          />
        </div>
      </div>

      {/* Product List */}
      {filteredProducts.length === 0 ? (
        <div className="bg-white border border-[#111916]/10 rounded-xl p-12 text-center">
          <p className="text-base font-medium text-[#111916]">
            No timber categories match &ldquo;{query}&rdquo;.
          </p>
          <p className="mt-1 text-sm text-[#5d6b64]">
            Try clearing your search term or selecting All Categories.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('All Categories');
              setQuery('');
            }}
            className="mt-4 px-4 py-2 text-sm font-medium text-[#1b4d3e] bg-[#e8f2ed] rounded-md hover:bg-[#dcebe3] transition-colors cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="space-y-8">
          {filteredProducts.map((product) => {
            const relatedSpecies = SPECIES.filter((sp) =>
              product.relatedSpeciesSlugs.includes(sp.slug)
            );
            return (
              <article
                key={product.id}
                className="bg-white border border-[#111916]/10 rounded-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch"
              >
                <div className="lg:col-span-5 relative min-h-[260px] lg:min-h-[340px] bg-[#eef1ef]">
                  <SafeImage
                    src={MEDIA[product.imageKey]}
                    alt={product.name}
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover"
                    fallbackLabel={product.name}
                  />
                </div>

                <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#5d6b64]">
                      <span className="font-medium text-[#1b4d3e]">{product.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">HS {product.hsCode}</span>
                      <span aria-hidden="true">·</span>
                      <span>MOQ {product.minOrderVolume}</span>
                    </div>

                    <h2 className="mt-2 font-display text-2xl font-semibold text-[#111916] tracking-tight">
                      {product.name}
                    </h2>

                    <p className="mt-3 text-sm text-[#4a5651] leading-relaxed">
                      {product.description}
                    </p>

                    {/* Specifications Table */}
                    <div className="mt-6 border-t border-[#111916]/10 pt-4">
                      <h3 className="text-xs font-semibold text-[#111916] mb-3">
                        Export Specifications
                      </h3>
                      <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 text-sm">
                        {product.specifications.map((spec) => (
                          <div
                            key={spec.label}
                            className="flex flex-col border-b border-[#111916]/6 pb-2"
                          >
                            <dt className="text-xs text-[#5d6b64]">{spec.label}</dt>
                            <dd className="font-mono text-xs sm:text-sm text-[#111916] tabular-nums mt-0.5">
                              {spec.value}
                            </dd>
                          </div>
                        ))}
                      </dl>
                    </div>
                  </div>

                  {/* Related Species & Quote CTA */}
                  <div className="mt-6 pt-5 border-t border-[#111916]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="text-xs text-[#5d6b64]">
                      <span>Available species: </span>
                      {relatedSpecies.map((sp, idx) => (
                        <React.Fragment key={sp.slug}>
                          <Link
                            href={`/species/${sp.slug}`}
                            className="font-medium text-[#111916] underline decoration-[#1b4d3e]/40 underline-offset-4 hover:text-[#1b4d3e]"
                          >
                            {sp.name}
                          </Link>
                          {idx < relatedSpecies.length - 1 && <span>, </span>}
                        </React.Fragment>
                      ))}
                    </div>

                    <Link
                      href={`/quote?category=${encodeURIComponent(product.category)}`}
                      className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-[#1b4d3e] rounded-md hover:bg-[#13382c] transition-colors whitespace-nowrap shrink-0"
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
