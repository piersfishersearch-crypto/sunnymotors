import { IMAGES, type StudioImage } from './images';

export type ModelCategory = 'Sedans' | 'SUVs' | 'Coupes' | 'Electric' | 'Vans';

export interface VehicleModel {
  slug: string;
  name: string;
  category: ModelCategory;
  bodyStyle: string;
  tagline: string;
  summary: string;
  highlights: string[];
  heroImage: StudioImage;
  gallery: StudioImage[];
  featured: boolean;
}

export const MODELS: VehicleModel[] = [
  {
    slug: 'a-class',
    name: 'A-Class',
    category: 'Sedans',
    bodyStyle: 'Compact Saloon & Hatchback',
    tagline: 'Agile proportions tailored for Lagos city driving.',
    summary:
      'The A-Class introduces modern Mercedes-Benz cabin ergonomics and crisp exterior lines in an agile compact footprint suited to daily journeys across Lekki and Victoria Island.',
    highlights: [
      'Digital widescreen cockpit interface',
      'Refined compact saloon proportions',
      'Active driver assistance and parking support',
      'Balanced urban ride comfort',
    ],
    heroImage: IMAGES.aClassPrimary,
    gallery: [IMAGES.aClassPrimary, IMAGES.aClassDetail, IMAGES.showroomGalleryLeft],
    featured: true,
  },
  {
    slug: 'c-class',
    name: 'C-Class',
    category: 'Sedans',
    bodyStyle: 'Executive Saloon',
    tagline: 'Contemporary composure for business and private travel.',
    summary:
      'Defined by athletic surfaces and a driver-focused interior, the C-Class blends executive poise with intuitive digital controls and quiet cabin insulation.',
    highlights: [
      'Driver-angled portrait touchscreen cabin',
      'Tailored executive seating ergonomics',
      'Quiet cabin acoustic insulation',
      'Adaptive safety and lighting systems',
    ],
    heroImage: IMAGES.cClassPrimary,
    gallery: [IMAGES.cClassPrimary, IMAGES.cClassDetail, IMAGES.detailWheel],
    featured: true,
  },
  {
    slug: 'e-class',
    name: 'E-Class',
    category: 'Sedans',
    bodyStyle: 'Business Saloon',
    tagline: 'Enduring executive architecture and effortless poise.',
    summary:
      'Designed around calm long-distance refinement, the E-Class pairs classic three-box proportions with seamless digital connectivity and generous rear legroom.',
    highlights: [
      'Spacious executive rear seating',
      'Refined suspension tuning for city and highway',
      'Ambient interior lighting signature',
      'Comprehensive occupant protection suite',
    ],
    heroImage: IMAGES.eClassPrimary,
    gallery: [IMAGES.eClassPrimary, IMAGES.eClassDetail, IMAGES.detailRearTail],
    featured: true,
  },
  {
    slug: 's-class',
    name: 'S-Class',
    category: 'Sedans',
    bodyStyle: 'Flagship Luxury Saloon',
    tagline: 'The pinnacle of quiet craftsmanship and rear-cabin serenity.',
    summary:
      'The S-Class sets the benchmark for flagship travel, uniting handcrafted cabin materials, serene acoustic isolation, and intelligent chassis comfort.',
    highlights: [
      'First-class rear passenger lounge atmosphere',
      'Hand-finished interior trim and upholstery',
      'Quiet flagship ride composure',
      'Advanced lighting and driver assistance',
    ],
    heroImage: IMAGES.sClassPrimary,
    gallery: [IMAGES.sClassPrimary, IMAGES.sClassDetail, IMAGES.detailRearTail],
    featured: true,
  },
  {
    slug: 'cla',
    name: 'CLA',
    category: 'Coupes',
    bodyStyle: 'Four-Door Coupe',
    tagline: 'Frameless doors and a sweeping coupe roofline.',
    summary:
      'Expressive and low-slung, the CLA brings four-door practicality together with dramatic coupe proportions and sculpted bonnet lines.',
    highlights: [
      'Frameless side windows and coupe silhouette',
      'Sculpted sport-styled seating',
      'Responsive city-friendly handling',
      'Distinctive LED light signature',
    ],
    heroImage: IMAGES.claPrimary,
    gallery: [IMAGES.claPrimary, IMAGES.claDetail, IMAGES.detailSaloonFront],
    featured: true,
  },
  {
    slug: 'gla',
    name: 'GLA',
    category: 'SUVs',
    bodyStyle: 'Compact Luxury SUV',
    tagline: 'Elevated seating in a nimble urban footprint.',
    summary:
      'Combining confident ground clearance with compact manoeuvrability, the GLA adapts smoothly to Lekki avenues, weekend outings, and tight city parking.',
    highlights: [
      'Elevated driver visibility and upright stance',
      'Flexible rear cargo practicality',
      'Smooth urban suspension calibration',
      'Modern connected infotainment layout',
    ],
    heroImage: IMAGES.glaPrimary,
    gallery: [IMAGES.glaPrimary, IMAGES.glaDetail, IMAGES.detailGrille],
    featured: false,
  },
  {
    slug: 'glc',
    name: 'GLC',
    category: 'SUVs',
    bodyStyle: 'Mid-Size Luxury SUV',
    tagline: 'Versatile poise between urban avenues and coastal highways.',
    summary:
      'The GLC balances clean sculptural styling with generous cabin volume, offering everyday practicality and assured poise in varied road conditions.',
    highlights: [
      'Balanced mid-size cabin and boot space',
      'Confident all-weather road composure',
      'Refined interior craftsmanship',
      'Intuitive camera and parking assistance',
    ],
    heroImage: IMAGES.glcPrimary,
    gallery: [IMAGES.glcPrimary, IMAGES.glcDetail, IMAGES.detailSuvProfile],
    featured: true,
  },
  {
    slug: 'gle',
    name: 'GLE',
    category: 'SUVs',
    bodyStyle: 'Executive SUV',
    tagline: 'Commanding presence with versatile multi-passenger comfort.',
    summary:
      'Built for families and executives seeking commanding visibility and long-distance comfort, the GLE pairs muscular styling with serene interior space.',
    highlights: [
      'Generous cabin space and refined comfort',
      'Commanding driving position',
      'Advanced chassis damping and poise',
      'Comprehensive active safety assistance',
    ],
    heroImage: IMAGES.glePrimary,
    gallery: [IMAGES.glePrimary, IMAGES.gleDetail, IMAGES.detailSuvProfile],
    featured: true,
  },
  {
    slug: 'gls',
    name: 'GLS',
    category: 'SUVs',
    bodyStyle: 'Full-Size Flagship SUV',
    tagline: 'Three-row sanctuary with flagship presence.',
    summary:
      'As the flagship SUV, the GLS delivers expansive seating across three rows alongside elevated material finishes and composed ride quality.',
    highlights: [
      'Full-size multi-row passenger versatility',
      'Flagship material quality throughout the cabin',
      'Composed ride isolation on longer journeys',
      'Effortless cabin climate and comfort controls',
    ],
    heroImage: IMAGES.glsPrimary,
    gallery: [IMAGES.glsPrimary, IMAGES.glsDetail, IMAGES.detailGrille],
    featured: false,
  },
  {
    slug: 'g-class',
    name: 'G-Class',
    category: 'SUVs',
    bodyStyle: 'Iconic Off-Road Luxury SUV',
    tagline: 'Unmistakable silhouette engineered for enduring capability.',
    summary:
      'Recognisable from every angle, the G-Class pairs timeless upright geometry and robust engineering with a deeply luxurious contemporary interior.',
    highlights: [
      'Signature upright silhouette and build presence',
      'Engineered off-road capability and durability',
      'Bespoke interior leather and metal accents',
      'Modern digital instrumentation and safety suite',
    ],
    heroImage: IMAGES.gClassPrimary,
    gallery: [IMAGES.gClassPrimary, IMAGES.gClassDetail, IMAGES.detailGrille],
    featured: true,
  },
  {
    slug: 'eq-range',
    name: 'EQ Electric Range',
    category: 'Electric',
    bodyStyle: 'All-Electric Lineup',
    tagline: 'Silent progressive mobility with seamless aerodynamics.',
    summary:
      'The Mercedes-EQ electric lineup represents all-electric luxury mobility, characterised by fluid aerodynamic bodywork, whisper-quiet travel, and contemporary digital interiors.',
    highlights: [
      'Quiet all-electric driving character',
      'Aerodynamic seamless exterior silhouette',
      'Next-generation digital cockpit experience',
      'Contact the Lekki dealership to confirm regional availability',
    ],
    heroImage: IMAGES.eqPrimary,
    gallery: [IMAGES.eqPrimary, IMAGES.eqDetail, IMAGES.detailElectricPavilion],
    featured: true,
  },
  {
    slug: 'v-class',
    name: 'V-Class',
    category: 'Vans',
    bodyStyle: 'Executive Multi-Purpose Van',
    tagline: 'Lounge-grade passenger versatility for VIP and family travel.',
    summary:
      'The V-Class brings passenger-car refinement to a spacious multi-seat format, ideal for executive hospitality, corporate shuttles, and family journeys across Lagos.',
    highlights: [
      'Configurable executive lounge seating',
      'Wide sliding doors for effortless cabin access',
      'Refined passenger-car interior appointments',
      'Dedicated rear climate and comfort zones',
    ],
    heroImage: IMAGES.vClassPrimary,
    gallery: [IMAGES.vClassPrimary, IMAGES.vClassDetail, IMAGES.detailVanWheel],
    featured: true,
  },
  {
    slug: 'sprinter',
    name: 'Sprinter',
    category: 'Vans',
    bodyStyle: 'Commercial Van & Minibus',
    tagline: 'Dependable versatility for commercial fleets and passenger shuttles.',
    summary:
      'Built for businesses, shuttle operators, and specialised commercial transport, the Sprinter combines flexible interior configurations with backed after-sales and genuine parts support.',
    highlights: [
      'Adaptable passenger minibus and cargo formats',
      'Ergonomic driver cockpit for daily operations',
      'Supported by Weststar genuine spare parts supply',
      'After-sales maintenance via our Lekki service team',
    ],
    heroImage: IMAGES.sprinterPrimary,
    gallery: [IMAGES.sprinterPrimary, IMAGES.sprinterDetail, IMAGES.detailWorkshopLift],
    featured: false,
  },
];

export const MODEL_CATEGORIES: Array<'All' | ModelCategory> = [
  'All',
  'Sedans',
  'SUVs',
  'Coupes',
  'Electric',
  'Vans',
];

export function filterModels(
  models: VehicleModel[],
  category: 'All' | ModelCategory,
  searchQuery: string
): VehicleModel[] {
  const normalizedQuery = searchQuery.trim().toLowerCase();
  return models.filter((model) => {
    const matchesCategory = category === 'All' || model.category === category;
    if (!matchesCategory) return false;
    if (!normalizedQuery) return true;
    return (
      model.name.toLowerCase().includes(normalizedQuery) ||
      model.bodyStyle.toLowerCase().includes(normalizedQuery) ||
      model.tagline.toLowerCase().includes(normalizedQuery)
    );
  });
}
