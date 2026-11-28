import type { MediaKey } from './media';

export interface TimberProduct {
  id: string;
  slug: string;
  name: string;
  category:
    | 'Structural Lumber'
    | 'Architectural Clear Grades'
    | 'Kiln-Dried Millwork'
    | 'Heavy Timber & Beams'
    | 'Industrial & Crating';
  shortDescription: string;
  description: string;
  imageKey: MediaKey;
  hsCode: string;
  specifications: {
    label: string;
    value: string;
  }[];
  relatedSpeciesSlugs: string[];
  minOrderVolume: string;
}

export interface WoodSpecies {
  slug: string;
  name: string;
  scientificName: string;
  classification: 'Softwood' | 'Hardwood';
  originRegion: string;
  summary: string;
  description: string;
  appearance: string;
  workability: string;
  imageKey?: MediaKey;
  swatchHex: string;
  grainNote: string;
  metrics: {
    jankaHardness: string;
    specificGravity: string;
    kilnDensity: string;
    moistureTarget: string;
    tangentialShrinkage: string;
    durabilityClass: string;
  };
  applications: string[];
  exportGrades: string[];
  standardDimensions: string[];
}

export interface NewsArticle {
  slug: string;
  title: string;
  category: 'Market Updates' | 'Sustainability' | 'Export Logistics' | 'Mill Operations';
  publishedAt: string;
  publishedIso: string;
  readTime: string;
  author: string;
  authorRole: string;
  excerpt: string;
  imageKey?: MediaKey;
  body: string[];
  keyTakeaways: string[];
}

export const EXPORT_METRICS = [
  {
    value: '42+',
    label: 'Destination Ports',
    detail: 'Direct container and breakbulk service across Asia, Europe, and the Middle East.',
  },
  {
    value: '185,000 m³',
    label: 'Annual Export Volume',
    detail: 'Kiln-dried softwood and hardwood shipped yearly from British Columbia terminals.',
  },
  {
    value: '100%',
    label: 'FSC & PEFC Chain',
    detail: 'Independently audited Canadian forest stewardship from cutblock to bill of lading.',
  },
  {
    value: 'ISPM-15',
    label: 'Phytosanitary Certified',
    detail: 'Heat-treated to 56°C core temperature for 30 minutes with full export stamp documentation.',
  },
];

export const WHY_CHOOSE_US = [
  {
    index: '01.',
    title: 'Precision Kiln-Drying & Moisture Calibration',
    description:
      'Every export parcel undergoes automated steam-kiln conditioning calibrated to 12%–15% moisture content (or custom 8%–10% joinery targets), preventing transit checking, warp, and fungal staining during long ocean crossings.',
  },
  {
    index: '02.',
    title: 'Port of Vancouver Direct Consolidation',
    description:
      'Strategically staged within 28 km of Deltaport and Centerm container terminals, enabling rapid 40ft High Cube stuffing, weight-optimized stowage, and reliable weekly vessel departures.',
  },
  {
    index: '03.',
    title: 'NLGA & Export-Standard Grading Rigor',
    description:
      'Licensed Canadian lumber graders inspect each run to NLGA, WCLIB, and Japanese JAS structural standards, issuing mill certificates and tally sheets ahead of customs clearance.',
  },
  {
    index: '04.',
    title: 'Full Export Documentation Desk',
    description:
      'Our Vancouver trade desk prepares Phytosanitary Certificates, Certificates of Origin, Fumigation/HT logs, Commercial Invoices, and Letter of Credit compliance sets in-house.',
  },
];

export const PRODUCTS: TimberProduct[] = [
  {
    id: 'prod-structural-spf',
    slug: 'kiln-dried-spf-structural-lumber',
    name: 'Kiln-Dried SPF & Douglas Fir Structural Lumber',
    category: 'Structural Lumber',
    shortDescription:
      'Precision-planed S4S structural framing dimension lumber graded to NLGA No. 2 & Better and JAS standards for multi-story construction.',
    description:
      'Milled from cold-climate British Columbia Spruce-Pine-Fir and Coastal Douglas Fir, our structural dimension lumber delivers tight annual growth rings and high strength-to-weight ratios. Supplied plastic-wrapped in weather-resistant export packs ready for immediate job-site framing or truss fabrication.',
    imageKey: 'productStructuralLumber',
    hsCode: '4407.11.00',
    minOrderVolume: '1 × 40ft HC Container (~48 m³)',
    specifications: [
      { label: 'Nominal Sizes', value: '38 × 89 mm to 38 × 286 mm (2×4 to 2×12)' },
      { label: 'Standard Lengths', value: '2.44 m – 6.10 m (8 ft – 20 ft)' },
      { label: 'Surface Finish', value: 'S4S Eased Edge / Rough Sawn' },
      { label: 'Moisture Content', value: 'KD-HT ≤ 19% (15% JAS Target)' },
      { label: 'Grading Rules', value: 'NLGA No. 1 / No. 2 & Btr, Select Structural' },
      { label: 'HS Tariff Code', value: '4407.11.00' },
    ],
    relatedSpeciesSlugs: ['coastal-douglas-fir', 'western-hemlock', 'sitka-spruce'],
  },
  {
    id: 'prod-cedar-architectural',
    slug: 'western-red-cedar-architectural-clears',
    name: 'Western Red Cedar Architectural Clears & Cladding',
    category: 'Architectural Clear Grades',
    shortDescription:
      'Quarter-sawn and vertical-grain clear Western Red Cedar boards, bevel siding, and tongue-and-groove soffit profiles.',
    description:
      'Harvested from coastal British Columbia forests, our clear-grade Western Red Cedar offers natural thujaplicin decay resistance, dimensional stability, and refined straight grain. Ideal for architectural facades, luxury hospitality interiors, acoustic slats, and exterior louvers.',
    imageKey: 'productCedarCladding',
    hsCode: '4407.19.10',
    minOrderVolume: '25 m³ (Mixed Container Eligible)',
    specifications: [
      { label: 'Thicknesses', value: '19 mm, 25 mm, 38 mm, 50 mm' },
      { label: 'Widths', value: '100 mm, 140 mm, 190 mm, 240 mm' },
      { label: 'Profiles', value: 'S4S Clear, T&G V-Joint, Channel Siding, Bevel' },
      { label: 'Moisture Content', value: 'Kiln-Dried 10% – 12%' },
      { label: 'Grades', value: 'A & Better Clear, Vertical Grain (VG), Tight Knot' },
      { label: 'HS Tariff Code', value: '4407.19.10' },
    ],
    relatedSpeciesSlugs: ['western-red-cedar', 'sitka-spruce'],
  },
  {
    id: 'prod-heavy-timber',
    slug: 'douglas-fir-hemlock-heavy-timbers',
    name: 'Heavy Timbers, Squares & Post-and-Beam Stock',
    category: 'Heavy Timber & Beams',
    shortDescription:
      'Large-section structural timbers, free-of-heart-center (FOHC) posts, and glulam lamstock for architectural span engineering.',
    description:
      'Cut to custom export cross-sections for European timber-frame builders, Japanese traditional post-and-beam (Zairai) construction, and commercial mass-timber laminators. Each timber is end-sealed with wax emulsion to eliminate end checking during ocean transit.',
    imageKey: 'heroTimberExport',
    hsCode: '4407.12.00',
    minOrderVolume: '1 × 40ft HC Container (~45 m³)',
    specifications: [
      { label: 'Cross Sections', value: '105 × 105 mm up to 300 × 300 mm' },
      { label: 'Lengths', value: '3.0 m – 8.0 m (Custom Cut-to-Length)' },
      { label: 'Heartwood Spec', value: 'FOHC (Free of Heart Center) or Boxed Heart' },
      { label: 'Moisture Content', value: 'Green Anti-Stain Treated or Radio-Frequency KD ≤ 18%' },
      { label: 'Grades', value: 'Select Structural, No. 1 Structural, JAS E110' },
      { label: 'HS Tariff Code', value: '4407.12.00' },
    ],
    relatedSpeciesSlugs: ['coastal-douglas-fir', 'western-hemlock'],
  },
  {
    id: 'prod-hardwood-millwork',
    slug: 'canadian-hardwood-kiln-dried-millwork',
    name: 'Canadian Hardwood Kiln-Dried Millwork & Joinery',
    category: 'Kiln-Dried Millwork',
    shortDescription:
      'NHLA FAS and No. 1 Common Sugar Maple and Yellow Birch boards kiln-dried to 7%–9% for cabinetry, flooring, and fine furniture.',
    description:
      'Sourced from certified Eastern Canadian hardwood stands and steamed or air-dried prior to precision dehumidification kiln cycles. Exported rough-sawn or hit-or-miss planed in tallies sorted by width and uniform colour consistency.',
    imageKey: 'aboutSawmillOperations',
    hsCode: '4407.99.00',
    minOrderVolume: '32 m³ (1 × 40ft Container)',
    specifications: [
      { label: 'Thicknesses', value: '4/4 (25.4 mm), 5/4 (31.8 mm), 6/4 (38.1 mm), 8/4 (50.8 mm)' },
      { label: 'Random Widths', value: '100 mm – 280 mm (4 in – 11 in)' },
      { label: 'Moisture Content', value: 'Kiln-Dried 7% – 9% (Furniture Grade)' },
      { label: 'Grading Rules', value: 'NHLA FAS, Select & Better, No. 1 Common' },
      { label: 'End Treatment', value: 'Anchorseal Wax End-Coated' },
      { label: 'HS Tariff Code', value: '4407.99.00' },
    ],
    relatedSpeciesSlugs: ['canadian-sugar-maple', 'yellow-birch'],
  },
  {
    id: 'prod-industrial-crating',
    slug: 'ispm15-industrial-pallet-packaging-stock',
    name: 'ISPM-15 Industrial Pallet, Dunnage & Crating Stock',
    category: 'Industrial & Crating',
    shortDescription:
      'Heat-treated utility and economy-grade softwood boards cut to metric export pallet, cable reel, and heavy machinery crating specs.',
    description:
      'Reliable high-volume supply for global logistics hubs, automotive export crating, and pallet manufacturers. All material is heat-treated to ISPM-15 international phytosanitary standards with traceable kiln charts.',
    imageKey: 'newsPortLogistics',
    hsCode: '4407.11.90',
    minOrderVolume: '2 × 40ft HC Containers (~98 m³)',
    specifications: [
      { label: 'Board Sizes', value: '16 × 75 mm, 19 × 100 mm, 22 × 98 mm, 38 × 89 mm' },
      { label: 'Stringers / Blocks', value: '38 × 89 mm to 90 × 90 mm' },
      { label: 'Phytosanitary', value: 'ISPM-15 HT 56°C / 30 min Certified' },
      { label: 'Grades', value: 'NLGA Economy, Utility, Industrial Pallet Grade' },
      { label: 'Packaging', value: 'Banded Export Bundles with Forklift Skids' },
      { label: 'HS Tariff Code', value: '4407.11.90' },
    ],
    relatedSpeciesSlugs: ['western-hemlock', 'coastal-douglas-fir'],
  },
];

export const SPECIES: WoodSpecies[] = [
  {
    slug: 'western-red-cedar',
    name: 'Western Red Cedar',
    scientificName: 'Thuja plicata',
    classification: 'Softwood',
    originRegion: 'Coastal British Columbia, Canada',
    summary:
      'Aromatic, naturally rot-resistant coastal softwood prized worldwide for architectural cladding, outdoor structures, and acoustic joinery.',
    description:
      'Western Red Cedar thrives in the damp temperate rainforests of coastal British Columbia. Rich in natural thujaplicin extractives, its heartwood resists decay, moisture absorption, and insect attack without chemical preservatives. Its low density and straight grain deliver exceptional dimensional stability across humid and arid climates alike.',
    appearance:
      'Heartwood varies from warm amber-honey to deep reddish cinnamon; narrow sapwood is pale cream. Straight, uniform grain with a fine, even texture.',
    workability:
      'Machines cleanly with sharp cutters, accepts stains, penetrating oils, and weather-resistant architectural coatings evenly, and holds fasteners cleanly with stainless steel hardware.',
    imageKey: 'productCedarCladding',
    swatchHex: '#9C6B4B',
    grainNote: 'Straight vertical grain · Fine texture',
    metrics: {
      jankaHardness: '1,560 N (350 lbf)',
      specificGravity: '0.32',
      kilnDensity: '370 kg/m³',
      moistureTarget: '10% – 12% KD',
      tangentialShrinkage: '5.0%',
      durabilityClass: 'Class 2 (Durable Heartwood)',
    },
    applications: [
      'Exterior architectural siding & rainscreen cladding',
      'Soffits, acoustic ceiling baffles & louver systems',
      'Sauna interiors & spa architectural millwork',
      'Shingles, shakes & landscape pergolas',
    ],
    exportGrades: ['A & Better Clear', 'Vertical Grain (VG) Clear', 'Select Tight Knot (STK)', 'Architect Knotty'],
    standardDimensions: ['19 × 140 mm', '25 × 150 mm', '38 × 140 mm', '50 × 200 mm'],
  },
  {
    slug: 'coastal-douglas-fir',
    name: 'Coastal Douglas Fir',
    scientificName: 'Pseudotsuga menziesii',
    classification: 'Softwood',
    originRegion: 'Vancouver Island & Lower Mainland, BC',
    summary:
      'Canada’s premier structural softwood combining high modulus of elasticity, distinct reddish-rose heartwood, and superior fastener holding.',
    description:
      'Coastal Douglas Fir is globally recognized as a benchmark structural engineering species. Its dense latewood bands provide outstanding bending strength, shear resistance, and stiffness, making it indispensable for long-span roof trusses, glulam laminations, bridge timbers, and traditional Japanese housing.',
    appearance:
      'Light rosy-tan heartwood with pronounced contrast between pale earlywood and darker reddish-brown latewood growth rings.',
    workability:
      'Planes smoothly to a lustrous finish, glues reliably with structural polyurethane and resorcinol adhesives, and pre-drills cleanly for heavy structural bolts.',
    imageKey: 'productStructuralLumber',
    swatchHex: '#B67B52',
    grainNote: 'Pronounced latewood · High structural stiffness',
    metrics: {
      jankaHardness: '2,940 N (660 lbf)',
      specificGravity: '0.48',
      kilnDensity: '530 kg/m³',
      moistureTarget: '12% – 15% KD',
      tangentialShrinkage: '7.6%',
      durabilityClass: 'Class 3 (Moderately Durable)',
    },
    applications: [
      'Heavy timber post-and-beam construction',
      'Glulam & Cross-Laminated Timber (CLT) lamstock',
      'High-load structural framing & roof trusses',
      'Architectural window & door frames',
    ],
    exportGrades: ['Select Structural', 'No. 1 & Better Structural', 'Clear Vertical Grain', 'JAS E110 Graded'],
    standardDimensions: ['38 × 140 mm', '38 × 235 mm', '105 × 105 mm', '150 × 300 mm'],
  },
  {
    slug: 'sitka-spruce',
    name: 'Sitka Spruce',
    scientificName: 'Picea sitchensis',
    classification: 'Softwood',
    originRegion: 'Haida Gwaii & North Coast, BC',
    summary:
      'Exceptionally high strength-to-weight ratio softwood valued for acoustic soundboards, marine spars, and specialty industrial joinery.',
    description:
      'Grown along the misty North Pacific coast of British Columbia, Sitka Spruce exhibits long, unbroken wood fibres and remarkable resonance. It offers the highest strength-to-weight ratio of any North American commercial softwood, making it a sought-after export to European instrument makers and specialized marine builders.',
    appearance:
      'Creamy pale pinkish-white heartwood blending smoothly into near-white sapwood, featuring silky luster and tight, straight grain.',
    workability:
      'Exceptional machining and planing behaviour; bends, glues, and finishes easily without splintering when dried under controlled kiln schedules.',
    imageKey: 'speciesForestHarvest',
    swatchHex: '#D7BC99',
    grainNote: 'Silky straight grain · High resonance',
    metrics: {
      jankaHardness: '2,270 N (510 lbf)',
      specificGravity: '0.40',
      kilnDensity: '440 kg/m³',
      moistureTarget: '8% – 12% KD',
      tangentialShrinkage: '7.5%',
      durabilityClass: 'Class 4 (Non-durable untreated)',
    },
    applications: [
      'Acoustic piano soundboards & guitar tops',
      'Marine masts, spars & light boatbuilding',
      'Specialty ladder rails & aircraft restoration',
      'High-grade clear interior millwork',
    ],
    exportGrades: ['Piano / Tonewood Grade', 'Aircraft / Spar Grade', 'No. 2 Clear & Better', 'Shop Grade'],
    standardDimensions: ['25 × 150 mm', '38 × 200 mm', '50 × 250 mm', 'Custom Flitches'],
  },
  {
    slug: 'western-hemlock',
    name: 'Western Hemlock',
    scientificName: 'Tsuga heterophylla',
    classification: 'Softwood',
    originRegion: 'Coastal & Interior Wet Belt, BC',
    summary:
      'Uniform, resin-free softwood with clean light tones and consistent machining performance for European joinery, moulding, and structural use.',
    description:
      'Western Hemlock (frequently exported as Hem-Fir) is prized by European and Asian remanufacturers for its lack of pitch pockets, uniform density, and bright, clean appearance. It takes paints, stains, and laminated veneers cleanly, serving both structural framing and high-volume door and moulding plants.',
    appearance:
      'Pale cream to light greyish-tan throughout, with minimal colour contrast between sapwood and heartwood and subtle growth ring definition.',
    workability:
      'Non-resinous and uniform; shapes cleanly on high-speed moulders, accepts adhesives strongly, and holds nails without splitting.',
    swatchHex: '#CBB195',
    grainNote: 'Even density · Non-resinous profile',
    metrics: {
      jankaHardness: '2,400 N (540 lbf)',
      specificGravity: '0.45',
      kilnDensity: '490 kg/m³',
      moistureTarget: '12% – 15% KD',
      tangentialShrinkage: '7.8%',
      durabilityClass: 'Class 4 (Interior / Protected)',
    },
    applications: [
      'Interior architectural moulding & door stiles',
      'Engineered finger-jointed & laminated window stock',
      'Residential & commercial structural framing',
      'Food-safe crates & industrial pallets',
    ],
    exportGrades: ['Export Clear / Shop', 'No. 1 & 2 Structural', 'Baby Squares (105 × 105 mm)', 'Industrial Utility'],
    standardDimensions: ['38 × 89 mm', '45 × 95 mm', '105 × 105 mm', '50 × 150 mm'],
  },
  {
    slug: 'canadian-sugar-maple',
    name: 'Canadian Sugar Maple',
    scientificName: 'Acer saccharum',
    classification: 'Hardwood',
    originRegion: 'Ontario & Quebec Hardwoods, Canada',
    summary:
      'Dense, hard, creamy-white northern hardwood engineered for commercial flooring, solid furniture, butcher blocks, and architectural stairs.',
    description:
      'Slow-grown in Canada’s northern hardwood belt, Sugar Maple (Hard Maple) features tight pores and extraordinary abrasion resistance. Our export parcels are colour-sorted for #1/#2 White Sapwood upon request and kiln-dried under controlled humidity to protect brightness and prevent sticker shadow.',
    appearance:
      'Sapwood is creamy white with subtle warm ivory undertones; heartwood shifts from light tan to warm reddish-brown.',
    workability:
      'Turns and sands to a glass-smooth surface; requires sharp carbide tooling due to high density and pre-boring for screws.',
    swatchHex: '#E0C7A4',
    grainNote: 'Closed fine pore · High abrasion resistance',
    metrics: {
      jankaHardness: '6,450 N (1,450 lbf)',
      specificGravity: '0.63',
      kilnDensity: '705 kg/m³',
      moistureTarget: '7% – 9% KD',
      tangentialShrinkage: '9.9%',
      durabilityClass: 'Class 4 (Interior Hardwood)',
    },
    applications: [
      'Sports court & commercial hardwood flooring',
      'Solid-wood cabinetry, dining tables & chairs',
      'Culinary butcher blocks & workbenches',
      'Architectural stair treads & handrails',
    ],
    exportGrades: ['NHLA FAS (Firsts & Seconds)', 'FAS 1-Face (#1 White)', 'Select & Better', 'No. 1 Common'],
    standardDimensions: ['4/4 (25.4 mm)', '5/4 (31.8 mm)', '6/4 (38.1 mm)', '8/4 (50.8 mm)'],
  },
  {
    slug: 'yellow-birch',
    name: 'Yellow Birch',
    scientificName: 'Betula alleghaniensis',
    classification: 'Hardwood',
    originRegion: 'Quebec & Maritime Provinces, Canada',
    summary:
      'Heavy, tight-grained Canadian hardwood offering warm golden heartwood, superior bending strength, and satin-smooth finishing.',
    description:
      'Yellow Birch is the premier commercial birch species of Eastern Canada. Combining hardness close to Sugar Maple with slightly greater shock resistance, it is exported to cabinetmakers, veneer slicers, and architectural millwork producers across Europe and North America.',
    appearance:
      'Light golden-brown to reddish-brown heartwood paired with pale yellow-cream sapwood; occasional subtle curl or figure.',
    workability:
      'Planes, turns, and glues cleanly; takes dark walnut or cherry stains remarkably well for uniform architectural finishes.',
    swatchHex: '#C29568',
    grainNote: 'Tight straight grain · Satin sheen',
    metrics: {
      jankaHardness: '5,610 N (1,260 lbf)',
      specificGravity: '0.62',
      kilnDensity: '690 kg/m³',
      moistureTarget: '7% – 9% KD',
      tangentialShrinkage: '9.5%',
      durabilityClass: 'Class 4 (Interior Hardwood)',
    },
    applications: [
      'Fine cabinetry & architectural wall panelling',
      'High-wear interior doors & trim',
      'Bentwood furniture components',
      'Hardwood flooring & turnery',
    ],
    exportGrades: ['NHLA FAS', 'Red Heart Selected', 'Sapwood Selected', 'No. 1 Common'],
    standardDimensions: ['4/4 (25.4 mm)', '6/4 (38.1 mm)', '8/4 (50.8 mm)', '10/4 (63.5 mm)'],
  },
];

export const NEWS_ARTICLES: NewsArticle[] = [
  {
    slug: 'port-of-vancouver-q4-container-allocation-update',
    title: 'Port of Vancouver Q4 Container Allocation & Asian Freight Stabilization',
    category: 'Export Logistics',
    publishedAt: 'November 14, 2026',
    publishedIso: '2026-11-14',
    readTime: '4 min read',
    author: 'Martin Vance',
    authorRole: 'Director of Maritime Logistics',
    imageKey: 'newsPortLogistics',
    excerpt:
      'Weekly vessel schedules through Deltaport and Centerm show improved 40ft High Cube equipment availability for trans-Pacific timber shipments heading into early 2027.',
    keyTakeaways: [
      'Container dwell times at Vancouver timber reload yards dropped to 3.2 days in October 2026.',
      'Direct weekly sailings to Yokohama, Busan, Kaohsiung, and Ningbo maintain consistent 14–19 day transit.',
      'Buyers booking Q1 2027 structural SPF parcels are locking in fixed CIF ocean rates ahead of winter mill runs.',
    ],
    body: [
      'Export timber shippers operating out of British Columbia’s Lower Mainland are entering the late-autumn shipping window with noticeably steadier container turnaround times than recorded earlier in the year. Improved rail car cycle velocity from Prince George and Kamloops reload facilities has reduced terminal staging backlogs by nearly 22%.',
      'At Boreal Ridge Timber, our dedicated Vancouver consolidation yard maintains pre-cleared buffer inventory for high-demand 40ft High Cube bookings. This allows international importers in Japan, South Korea, and the Middle East to secure predictable vessel cutoffs even during peak winter weather advisories.',
      'For European and Mediterranean destinations routed via East Coast rail-to-port or Panama Canal container loops, advance 21-day booking notices remain recommended. Our logistics desk coordinates complete ISPM-15 heat-treatment logs alongside digital bills of lading so customs brokers can initiate pre-arrival clearance before vessel berthing.',
    ],
  },
  {
    slug: 'pefc-fsc-chain-of-custody-eudr-compliance-2026',
    title: 'Meeting EU Deforestation Regulation (EUDR) Geolocation Traceability Standards',
    category: 'Sustainability',
    publishedAt: 'October 28, 2026',
    publishedIso: '2026-10-28',
    readTime: '6 min read',
    author: 'Claire Beaulieu',
    authorRole: 'VP of Forestry & Compliance',
    imageKey: 'speciesForestHarvest',
    excerpt:
      'How Boreal Ridge Timber provides polygon GPS harvest coordinates and verified PEFC/FSC Due Diligence Statements for every European Union shipment.',
    keyTakeaways: [
      'Every export parcel destined for EU ports ships with verifiable cutblock polygon geolocation files.',
      'British Columbia’s provincial forest tenure laws mandate full reforestation within 24 months of harvest.',
      'Third-party Chain-of-Custody audits verify zero mixing with uncertified fibre streams.',
    ],
    body: [
      'International timber buyers in Germany, the Netherlands, France, and Belgium now face strict digital traceability requirements under the European Union Deforestation Regulation (EUDR). Importers must demonstrate that wood products originate from land free of deforestation after December 31, 2020, backed by exact geographic coordinates.',
      'Because Canadian forestry operates under comprehensive public land governance and audited Chain-of-Custody certification, British Columbia softwoods and Eastern Canadian hardwoods are uniquely positioned to meet EUDR documentation effortlessly. Boreal Ridge Timber embeds cutblock tenure IDs, harvest date ranges, and GeoJSON polygon coordinates directly inside each export documentation packet.',
      'Beyond compliance paperwork, sustainable regeneration remains core to our supply chain. Across our partner tenures, an average of three seedlings—native Douglas Fir, Spruce, and Cedar—are planted for every mature tree harvested, preserving watershed biodiversity and long-term carbon sequestration.',
    ],
  },
  {
    slug: 'kiln-drying-calibration-for-coastal-climates',
    title: 'Calibrating Moisture Content for High-Humidity Destination Ports',
    category: 'Mill Operations',
    publishedAt: 'October 09, 2026',
    publishedIso: '2026-10-09',
    readTime: '5 min read',
    author: 'Harpreet Gill',
    authorRole: 'Chief Mill & Quality Grader',
    imageKey: 'aboutSawmillOperations',
    excerpt:
      'Why target moisture gradients and wax end-sealing matter when shipping Western Red Cedar and Douglas Fir across equatorial ocean routes.',
    keyTakeaways: [
      'Equilibrium moisture content (EMC) varies sharply between dry Gulf ports and tropical Southeast Asian terminals.',
      'Differential kiln schedules minimize case-hardening and surface checking in thick clear-grade stock.',
      'Breathable five-sided protective poly-wraps prevent condensation drips inside steel shipping containers.',
    ],
    body: [
      'Lumber that performs flawlessly in British Columbia can experience dimensional movement or transit staining if kiln schedules ignore the environmental extremes of ocean freight. Inside a sealed steel container crossing the Pacific or Indian Ocean, daytime hull temperatures can exceed 48°C before cooling rapidly at night.',
      'To protect parcel integrity, Boreal Ridge Timber separates structural framing runs from architectural clear millwork during kiln conditioning. Structural SPF and Hemlock are dried to a uniform ≤ 19% (or 15% JAS), while architectural Western Red Cedar and hardwood joinery stocks undergo multi-stage equalization down to 10%–12% and 7%–9%, respectively.',
      'Before loading, every container floor receives desiccant strips calibrated to cargo weight, and heavy timber cross-sections receive double-coat wax end sealing. The result is bright, flat, stain-free lumber ready for immediate planing or installation upon arrival.',
    ],
  },
  {
    slug: 'global-mass-timber-demand-douglas-fir-lamstock',
    title: 'Rising European & Japanese Demand for Certified Douglas Fir Lamstock',
    category: 'Market Updates',
    publishedAt: 'September 21, 2026',
    publishedIso: '2026-09-21',
    readTime: '4 min read',
    author: 'Martin Vance',
    authorRole: 'Director of Maritime Logistics',
    imageKey: 'productStructuralLumber',
    excerpt:
      'Architectural adoption of hybrid mass-timber commercial buildings is driving multi-quarter contracts for precision-graded Coastal Douglas Fir.',
    keyTakeaways: [
      'Mid-rise commercial timber projects in Japan and Central Europe favour high-stiffness North American Douglas Fir.',
      'Machine Stress Rated (MSR) and JAS E110 grading ensure predictable modulus of elasticity for CLT presses.',
      'Consistent 38 mm and 45 mm lamstock profiles reduce finger-joint waste at destination laminating plants.',
    ],
    body: [
      'Global building codes increasingly incentivize low-embodied-carbon structural materials for schools, offices, and multi-family housing. As Cross-Laminated Timber (CLT) and glulam fabricators expand capacity in Japan, Austria, and the United Kingdom, demand for consistent, high-stiffness Coastal Douglas Fir lamstock continues to strengthen.',
      'Boreal Ridge Timber supplies dedicated lamstock tallies milled to tight dimensional tolerances (±0.5 mm thickness variance) and pre-tested for moisture uniformity. By partnering directly with coastal BC sawmills, we guarantee uninterrupted quarterly volume commitments rather than spot-market volatility.',
    ],
  },
];
