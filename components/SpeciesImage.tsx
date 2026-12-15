import React from 'react';
import type { WoodSpecies } from '@/lib/timber-data';
import { MEDIA } from '@/lib/media';
import SafeImage from './SafeImage';

interface SpeciesImageProps {
  species: WoodSpecies;
  sizes: string;
  /** Small unlabelled square, for use next to the species name. */
  thumbnail?: boolean;
}

/** Square photo of a species, or its flat wood colour when there is no photo yet. */
export default function SpeciesImage({ species, sizes, thumbnail = false }: SpeciesImageProps) {
  return (
    <div
      className={`relative aspect-square overflow-hidden ${
        thumbnail ? 'size-12 rounded-labels' : 'rounded-pills'
      }`}
      style={{ backgroundColor: species.swatchHex }}
    >
      {species.imageKey && (
        <SafeImage
          src={MEDIA[species.imageKey]}
          alt={thumbnail ? '' : `${species.name} (${species.scientificName})`}
          fill
          sizes={sizes}
          className="object-cover"
          fallbackLabel={thumbnail ? undefined : species.name}
        />
      )}
    </div>
  );
}
