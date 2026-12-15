'use client';

import React, { useRef } from 'react';
import Link from 'next/link';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { SPECIES } from '@/lib/timber-data';
import SpeciesImage from './SpeciesImage';

const ARROW =
  'absolute top-1/2 -translate-y-1/2 z-10 hidden sm:grid place-items-center size-8 rounded-full bg-pure-white shadow-arrow cursor-pointer';

export default function SpeciesRail() {
  const railRef = useRef<HTMLUListElement>(null);

  const scrollRail = (direction: 1 | -1) => {
    const rail = railRef.current;
    rail?.scrollBy({ left: direction * rail.clientWidth * 0.8 });
  };

  return (
    <div className="relative">
      <button
        type="button"
        aria-label="Previous species"
        onClick={() => scrollRail(-1)}
        className={`${ARROW} -left-3`}
      >
        <ChevronLeft className="size-4" />
      </button>
      <ul
        ref={railRef}
        className="flex gap-3 overflow-x-auto scroll-smooth motion-reduce:scroll-auto p-1.5 pb-4 -m-1.5 [scrollbar-width:none]"
      >
        {SPECIES.map((species) => (
          <li key={species.slug} className="shrink-0 w-52 sm:w-64">
            <Link href={`/species/${species.slug}`} className="card block h-full p-2">
              <SpeciesImage species={species} sizes="256px" />
              <span className="block px-2 pt-3 text-sm font-semibold">{species.name}</span>
              <span className="block px-2 pt-0.5 pb-2 text-xs text-muted-gray">
                {species.classification}, {species.metrics.kilnDensity}
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <button
        type="button"
        aria-label="More species"
        onClick={() => scrollRail(1)}
        className={`${ARROW} -right-3`}
      >
        <ChevronRight className="size-4" />
      </button>
    </div>
  );
}
