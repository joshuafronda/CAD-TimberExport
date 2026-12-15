import terminalPanorama from '@/src/assets/images/terminal_panorama.jpg';
import portCranes from '@/src/assets/images/port_cranes.jpg';
import kilnLine from '@/src/assets/images/kiln_line.jpg';
import sawmillFloor from '@/src/assets/images/sawmill_floor.jpg';
import aboutSawmillOperations from '@/src/assets/images/about_sawmill_operations_1795852040403.jpg';
import productStructuralLumber from '@/src/assets/images/product_structural_lumber_1795852040420.jpg';
import productCedarCladding from '@/src/assets/images/product_cedar_cladding_1795852040291.jpg';
import speciesForestHarvest from '@/src/assets/images/species_forest_harvest_1795852040598.jpg';

// terminalPanorama and portCranes are cropped to keep other companies' logos out of frame.
export const MEDIA = {
  terminalPanorama,
  portCranes,
  kilnLine,
  sawmillFloor,
  aboutSawmillOperations,
  productStructuralLumber,
  productCedarCladding,
  speciesForestHarvest,
} as const;

export type MediaKey = keyof typeof MEDIA;
