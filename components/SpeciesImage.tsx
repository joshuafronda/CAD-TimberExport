import React from 'react';
import type { WoodSpecies } from '@/lib/timber-data';
import { MEDIA } from '@/lib/media';
import SafeImage from './SafeImage';

interface SpeciesImageProps {
  species: WoodSpecies;
  sizes: string;
}

/** Square photo of a species, or its flat wood colour when there is no photo yet. */
export default function SpeciesImage({ species, sizes }: SpeciesImageProps) {
  return (
    <div
      className="relative aspect-square overflow-hidden rounded-pills"
      style={{ backgroundColor: species.swatchHex }}
    >
      {species.imageKey && (
        <SafeImage
          src={MEDIA[species.imageKey]}
          alt={`${species.name} (${species.scientificName})`}
          fill
          sizes={sizes}
          className="object-cover"
          fallbackLabel={species.name}
        />
      )}
    </div>
  );
}
