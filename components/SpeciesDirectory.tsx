'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { Search, ArrowRight } from 'lucide-react';
import { SPECIES } from '@/lib/timber-data';
import { textOnSwatch } from '@/lib/utils';
import WoodGrain from './WoodGrain';

const CLASSIFICATIONS = ['All Species', 'Softwood', 'Hardwood'] as const;

export default function SpeciesDirectory() {
  const [classification, setClassification] =
    useState<(typeof CLASSIFICATIONS)[number]>('All Species');
  const [query, setQuery] = useState('');

  const filteredSpecies = useMemo(() => {
    return SPECIES.filter((sp) => {
      const matchesClass =
        classification === 'All Species' || sp.classification === classification;
      const q = query.trim().toLowerCase();
      const matchesQuery =
        !q ||
        sp.name.toLowerCase().includes(q) ||
        sp.scientificName.toLowerCase().includes(q) ||
        sp.originRegion.toLowerCase().includes(q) ||
        sp.applications.some((a) => a.toLowerCase().includes(q));
      return matchesClass && matchesQuery;
    });
  }, [classification, query]);

  return (
    <div className="space-y-10">
      {/* Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-ink/10">
        <div
          role="tablist"
          aria-label="Filter wood species by classification"
          className="inline-flex items-center gap-1 bg-mist rounded-sm self-start"
        >
          {CLASSIFICATIONS.map((item) => {
            const active = classification === item;
            return (
              <button
                key={item}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setClassification(item)}
                className={`px-3.5 py-2.5 text-sm font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-forest text-white'
                    : 'text-body hover:text-ink'
                }`}
              >
                {item}
              </button>
            );
          })}
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search species..."
            aria-label="Search wood species"
            className="w-full pl-10 pr-4 py-2.5 text-sm bg-white border border-ink/15 rounded-sm text-ink placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-forest"
          />
        </div>
      </div>

      {/* Directory Grid */}
      {filteredSpecies.length === 0 ? (
        <div className="bg-white border border-ink/10 rounded-sm p-12 text-center">
          <p className="text-base font-medium text-ink">
            No wood species matched &ldquo;{query}&rdquo;.
          </p>
          <button
            type="button"
            onClick={() => {
              setClassification('All Species');
              setQuery('');
            }}
            className="mt-4 px-4 py-2 text-sm font-medium text-forest bg-mist rounded-sm hover:bg-line transition-colors cursor-pointer"
          >
            Show All Species
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredSpecies.map((sp) => (
            <article
              key={sp.slug}
              className="bg-white border border-ink/10 rounded-sm overflow-hidden flex flex-col justify-between transition-colors hover:border-forest/40"
            >
              <div>
                <div
                  className={`relative h-44 overflow-hidden ${textOnSwatch(sp.swatchHex)}`}
                  style={{ backgroundColor: sp.swatchHex }}
                >
                  <WoodGrain offset={SPECIES.indexOf(sp)} />
                </div>

                <div className="p-6">
                  <div className="flex items-center gap-2 text-xs text-muted">
                    <span className="font-medium text-forest">{sp.classification}</span>
                    <span aria-hidden="true">·</span>
                    <span>{sp.originRegion}</span>
                  </div>

                  <h2 className="mt-2 font-display text-2xl font-semibold text-ink">
                    {sp.name}
                  </h2>
                  <p className="text-xs italic text-muted mt-0.5">
                    {sp.scientificName}
                  </p>

                  <p className="mt-3 text-sm text-body leading-relaxed">
                    {sp.summary}
                  </p>

                  <dl className="mt-5 pt-4 border-t border-ink/8 grid grid-cols-2 gap-3 text-xs">
                    <div>
                      <dt className="text-muted">Janka Hardness</dt>
                      <dd className="font-mono text-ink font-medium tabular-nums mt-0.5">
                        {sp.metrics.jankaHardness}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-muted">Moisture Target</dt>
                      <dd className="font-mono text-ink font-medium tabular-nums mt-0.5">
                        {sp.metrics.moistureTarget}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-muted">Kiln-Dried Density</dt>
                      <dd className="font-mono text-ink font-medium tabular-nums mt-0.5">
                        {sp.metrics.kilnDensity}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-muted">Grain</dt>
                      <dd className="text-ink font-medium mt-0.5">{sp.grainNote}</dd>
                    </div>
                  </dl>
                </div>
              </div>

              <div className="px-6 pb-6 pt-2 flex items-center justify-between border-t border-ink/6">
                <Link
                  href={`/species/${sp.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-forest hover:text-forest-deep transition-colors py-2"
                >
                  <span>Full Species Sheet</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href={`/quote?species=${encodeURIComponent(sp.slug)}`}
                  className="text-xs font-medium text-body hover:text-ink py-2"
                >
                  Request Quote
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
