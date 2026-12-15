'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { SPECIES } from '@/lib/timber-data';
import FilterPills from './FilterPills';
import SearchPill from './SearchPill';
import SpeciesImage from './SpeciesImage';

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
    <div className="space-y-6">
      <form role="search" onSubmit={(e) => e.preventDefault()} className="max-w-xl">
        <SearchPill
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search species or uses"
          aria-label="Search wood species"
        />
      </form>
      <FilterPills
        label="Filter wood species by classification"
        options={CLASSIFICATIONS}
        selected={classification}
        onSelect={setClassification}
      />

      {filteredSpecies.length === 0 ? (
        <div className="card p-10 text-center">
          <p>No wood species matched your search.</p>
          <button
            type="button"
            onClick={() => {
              setClassification('All Species');
              setQuery('');
            }}
            className="pill mt-4"
          >
            Show all species
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {filteredSpecies.map((sp) => (
            <article key={sp.slug} className="card p-2 flex flex-col">
              <SpeciesImage
                species={sp}
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 380px"
              />
              <div className="flex flex-col flex-1 px-3 pt-4 pb-3">
                <h2 className="text-heading font-semibold">{sp.name}</h2>
                <p className="mt-0.5 text-sm text-muted-gray">
                  <i>{sp.scientificName}</i>, {sp.originRegion}
                </p>
                <p className="mt-3 text-sm text-slate-ink">{sp.summary}</p>
                <dl className="mt-4 mb-5 grid grid-cols-2 gap-3 text-sm">
                  <div>
                    <dt className="text-xs text-muted-gray">Janka hardness</dt>
                    <dd>{sp.metrics.jankaHardness}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-muted-gray">Moisture target</dt>
                    <dd>{sp.metrics.moistureTarget}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-muted-gray">Kiln-dried density</dt>
                    <dd>{sp.metrics.kilnDensity}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-muted-gray">Grain</dt>
                    <dd>{sp.grainNote}</dd>
                  </div>
                </dl>
                <div className="mt-auto flex flex-wrap gap-2">
                  <Link href={`/species/${sp.slug}`} className="pill">
                    Species sheet
                  </Link>
                  <Link href={`/quote?species=${encodeURIComponent(sp.slug)}`} className="pill">
                    Get a quote
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
