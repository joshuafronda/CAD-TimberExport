import heroTimberExport from '@/src/assets/images/hero_timber_export_1795852039648.jpg';
import aboutSawmillOperations from '@/src/assets/images/about_sawmill_operations_1795852040403.jpg';
import productStructuralLumber from '@/src/assets/images/product_structural_lumber_1795852040420.jpg';
import productCedarCladding from '@/src/assets/images/product_cedar_cladding_1795852040291.jpg';
import speciesForestHarvest from '@/src/assets/images/species_forest_harvest_1795852040598.jpg';
import newsPortLogistics from '@/src/assets/images/news_port_logistics_1795852041600.jpg';

export const MEDIA = {
  heroTimberExport,
  aboutSawmillOperations,
  productStructuralLumber,
  productCedarCladding,
  speciesForestHarvest,
  newsPortLogistics,
} as const;

export type MediaKey = keyof typeof MEDIA;
