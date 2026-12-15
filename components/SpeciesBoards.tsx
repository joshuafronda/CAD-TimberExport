import React from 'react';
import Link from 'next/link';
import { SPECIES } from '@/lib/timber-data';
import { textOnSwatch } from '@/lib/utils';
import WoodGrain from './WoodGrain';

/** Every species as a full-height board in its own wood colour. Stacks on small screens. */
export default function SpeciesBoards() {
  return (
    <ul className="flex flex-col lg:flex-row lg:h-[30rem]">
      {SPECIES.map((species, index) => (
        <li
          key={species.slug}
          className="lg:flex-1 lg:hover:flex-[1.4] lg:focus-within:flex-[1.4] transition-[flex-grow] duration-300 ease-out motion-reduce:transition-none"
        >
          <Link
            href={`/species/${species.slug}`}
            className={`relative overflow-hidden flex lg:flex-col justify-between items-center lg:items-start gap-4 h-full px-4 sm:px-6 py-6 lg:p-6 focus-visible:outline-3 focus-visible:-outline-offset-6 focus-visible:outline-current ${textOnSwatch(species.swatchHex)}`}
            style={{ backgroundColor: species.swatchHex }}
          >
            <WoodGrain offset={index} />
            <span className="relative order-2 lg:order-none px-1.5 -mx-1.5 text-sm font-medium tabular-nums whitespace-nowrap"
              style={{ backgroundColor: species.swatchHex }}
            >
              {species.metrics.kilnDensity}
            </span>
            <span className="relative lg:min-h-28">
              <span className="block font-display text-xl lg:text-2xl font-semibold leading-tight">
                {species.name}
              </span>
              <span
                className="block w-fit mt-1 px-1.5 -mx-1.5 text-sm"
                style={{ backgroundColor: species.swatchHex }}
              >
                {species.classification}
              </span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
