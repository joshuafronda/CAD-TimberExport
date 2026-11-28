'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { Search, ArrowRight } from 'lucide-react';
import { SPECIES } from '@/lib/timber-data';
import { MEDIA } from '@/lib/media';
import SafeImage from './SafeImage';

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
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#111916]/10">
        <div
          role="tablist"
          aria-label="Filter wood species by classification"
          className="inline-flex items-center gap-1 p-1 bg-[#eef1ef] rounded-lg self-start"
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
                className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-white text-[#111916] shadow-sm'
                    : 'text-[#4a5651] hover:text-[#111916]'
                }`}
              >
                {item}
              </button>
            );
          })}
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-[#5d6b64] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search species or botanical name..."
            aria-label="Search wood species"
            className="w-full pl-10 pr-4 py-2.5 text-sm bg-white border border-[#111916]/15 rounded-md text-[#111916] placeholder:text-[#7e8a84] focus:outline-none focus:ring-2 focus:ring-[#1b4d3e]"
          />
        </div>
      </div>

      {/* Directory Grid */}
      {filteredSpecies.length === 0 ? (
        <div className="bg-white border border-[#111916]/10 rounded-xl p-12 text-center">
          <p className="text-base font-medium text-[#111916]">
            No wood species matched &ldquo;{query}&rdquo;.
          </p>
          <button
            type="button"
            onClick={() => {
              setClassification('All Species');
              setQuery('');
            }}
            className="mt-4 px-4 py-2 text-sm font-medium text-[#1b4d3e] bg-[#e8f2ed] rounded-md hover:bg-[#dcebe3] transition-colors cursor-pointer"
          >
            Show All Species
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredSpecies.map((sp) => (
            <article
              key={sp.slug}
              className="bg-white border border-[#111916]/10 rounded-xl overflow-hidden flex flex-col justify-between transition-colors hover:border-[#1b4d3e]/40"
            >
              <div>
                {/* Visual Specimen Header */}
                {sp.imageKey ? (
                  <div className="relative h-52 bg-[#eef1ef]">
                    <SafeImage
                      src={MEDIA[sp.imageKey]}
                      alt={`${sp.name} (${sp.scientificName}) timber`}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover"
                      fallbackLabel={sp.name}
                    />
                  </div>
                ) : (
                  <div
                    className="h-52 p-6 flex flex-col justify-between border-b border-[#111916]/10 relative overflow-hidden"
                    style={{
                      background: `linear-gradient(135deg, ${sp.swatchHex}24 0%, #f3f5f3 100%)`,
                    }}
                  >
                    <div className="flex items-center justify-between">
                      <span
                        className="w-8 h-8 rounded-md border border-[#111916]/15 shadow-xs"
                        style={{ backgroundColor: sp.swatchHex }}
                        aria-hidden="true"
                      />
                      <span className="font-mono text-xs text-[#4a5651] tabular-nums">
                        {sp.metrics.kilnDensity}
                      </span>
                    </div>
                    <div>
                      <p className="text-xs font-medium text-[#4a5651]">{sp.grainNote}</p>
                      <p className="mt-1 font-display text-xl italic text-[#111916]">
                        {sp.scientificName}
                      </p>
                    </div>
                  </div>
                )}

                <div className="p-6">
                  <div className="flex items-center gap-2 text-xs text-[#5d6b64]">
                    <span className="font-medium text-[#1b4d3e]">{sp.classification}</span>
                    <span aria-hidden="true">·</span>
                    <span>{sp.originRegion}</span>
                  </div>

                  <h2 className="mt-2 font-display text-2xl font-semibold text-[#111916]">
                    {sp.name}
                  </h2>
                  <p className="text-xs italic text-[#5d6b64] mt-0.5">
                    {sp.scientificName}
                  </p>

                  <p className="mt-3 text-sm text-[#4a5651] leading-relaxed">
                    {sp.summary}
                  </p>

                  <dl className="mt-5 pt-4 border-t border-[#111916]/8 grid grid-cols-2 gap-3 text-xs">
                    <div>
                      <dt className="text-[#5d6b64]">Janka Hardness</dt>
                      <dd className="font-mono text-[#111916] font-medium tabular-nums mt-0.5">
                        {sp.metrics.jankaHardness}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[#5d6b64]">Moisture Target</dt>
                      <dd className="font-mono text-[#111916] font-medium tabular-nums mt-0.5">
                        {sp.metrics.moistureTarget}
                      </dd>
                    </div>
                  </dl>
                </div>
              </div>

              <div className="px-6 pb-6 pt-2 flex items-center justify-between border-t border-[#111916]/6">
                <Link
                  href={`/species/${sp.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1b4d3e] hover:text-[#13382c] transition-colors py-2"
                >
                  <span>Full Species Sheet</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href={`/quote?species=${encodeURIComponent(sp.slug)}`}
                  className="text-xs font-medium text-[#4a5651] hover:text-[#111916] py-2"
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
