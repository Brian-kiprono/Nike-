export type Department = 'New Releases' | 'Men' | 'Women' | 'Kids';
export type ProductCategory = 'Footwear' | 'Apparel' | 'Accessories';
export type SneakerSilhouette =
  | 'jordan1'
  | 'airmax1'
  | 'af1'
  | 'dunk'
  | 'pegasus'
  | 'alphafly'
  | 'metcon'
  | 'mercurial';

export type MaterialFinish = 'leather' | 'mesh' | 'flyknit' | 'suede' | 'carbon';
export type StudioEnvironment = 'studio' | 'basketball' | 'running' | 'football' | 'lab';

export interface SneakerPalette {
  name: string;
  upper: string;
  overlay: string;
  swoosh: string;
  midsole: string;
  outsole: string;
  laces: string;
  airPod: string;
  material: MaterialFinish;
}

export interface ProductItem {
  id: string;
  name: string;
  family: string;
  category: ProductCategory;
  departments: Department[];
  sport: 'Running' | 'Basketball' | 'Football' | 'Training' | 'Lifestyle';
  tagline: string;
  description: string;
  details: string[];
  officialUrl: string;
  image?: string;
  silhouette?: SneakerSilhouette;
  isNew?: boolean;
  colorways: SneakerPalette[];
}

export const HERO_PRESETS: Record<
  SneakerSilhouette,
  { label: string; subtitle: string; palette: SneakerPalette }
> = {
  jordan1: {
    label: 'Air Jordan 1 High',
    subtitle: '1985 Court Architecture · Full-Grain Tumbled Leather',
    palette: {
      name: 'Chicago Obsidian',
      upper: '#f5f5f4',
      overlay: '#dc2626',
      swoosh: '#111113',
      midsole: '#fafaf9',
      outsole: '#b91c1c',
      laces: '#111113',
      airPod: '#dc2626',
      material: 'leather',
    },
  },
  airmax1: {
    label: 'Air Max 1',
    subtitle: '1987 Visible Air · Tinker Hatfield Chassis',
    palette: {
      name: 'University Red',
      upper: '#f4f4f5',
      overlay: '#dc2626',
      swoosh: '#dc2626',
      midsole: '#fafafa',
      outsole: '#18181b',
      laces: '#ffffff',
      airPod: '#ef4444',
      material: 'suede',
    },
  },
  alphafly: {
    label: 'Alphafly 3',
    subtitle: 'ZoomX Propulsion · Carbon Flyplate & Dual Air Pods',
    palette: {
      name: 'Prototype Volt',
      upper: '#f8fafc',
      overlay: '#18181b',
      swoosh: '#e11d48',
      midsole: '#f1f5f9',
      outsole: '#09090b',
      laces: '#e11d48',
      airPod: '#84cc16',
      material: 'flyknit',
    },
  },
  pegasus: {
    label: 'Pegasus 41',
    subtitle: 'ReactX Foam · Dual Air Zoom Units',
    palette: {
      name: 'Blueprint Crimson',
      upper: '#18181b',
      overlay: '#27272a',
      swoosh: '#f4f4f5',
      midsole: '#e4e4e7',
      outsole: '#e11d48',
      laces: '#f4f4f5',
      airPod: '#38bdf8',
      material: 'mesh',
    },
  },
  af1: {
    label: "Air Force 1 '07",
    subtitle: '1982 Encapsulated Air · Pivot-Point Cupsole',
    palette: {
      name: 'Triple White',
      upper: '#fafafa',
      overlay: '#f4f4f5',
      swoosh: '#e4e4e7',
      midsole: '#ffffff',
      outsole: '#f4f4f5',
      laces: '#ffffff',
      airPod: '#d4d4d8',
      material: 'leather',
    },
  },
  dunk: {
    label: 'Dunk Low',
    subtitle: '1985 Hardwood Classic · Two-Tone Blocked Upper',
    palette: {
      name: 'Panda Contrast',
      upper: '#fafafa',
      overlay: '#18181b',
      swoosh: '#18181b',
      midsole: '#ffffff',
      outsole: '#18181b',
      laces: '#18181b',
      airPod: '#71717a',
      material: 'leather',
    },
  },
  metcon: {
    label: 'Metcon 9',
    subtitle: 'Hyperlift Heel Plate · Rope-Wrap Reinforcement',
    palette: {
      name: 'Obsidian Slate',
      upper: '#18181b',
      overlay: '#3f3f46',
      swoosh: '#d4d4d8',
      midsole: '#27272a',
      outsole: '#09090b',
      laces: '#e11d48',
      airPod: '#a1a1aa',
      material: 'mesh',
    },
  },
  mercurial: {
    label: 'Mercurial Vapor 16',
    subtitle: 'Gripknit Touch · Air Zoom Pitch Traction',
    palette: {
      name: 'Metallic Pitch',
      upper: '#111114',
      overlay: '#27272a',
      swoosh: '#eab308',
      midsole: '#18181b',
      outsole: '#eab308',
      laces: '#111114',
      airPod: '#eab308',
      material: 'carbon',
    },
  },
};

export const PRODUCTS: ProductItem[] = [
  {
    id: 'air-jordan-1-high',
    name: 'Air Jordan 1 Retro High OG',
    family: 'Air Jordan',
    category: 'Footwear',
    departments: ['New Releases', 'Men', 'Women', 'Kids'],
    sport: 'Basketball',
    tagline: 'The silhouette that started a movement.',
    description:
      'High-cut full-grain leather upper with encapsulated Air-Sole heel cushioning and concentric pivot-circle rubber cupsole.',
    details: [
      'Full-grain tumbled leather overlays',
      'Encapsulated Air-Sole unit in heel',
      'Perforated vamp for forefoot breathability',
      'Stitched rubber cupsole construction',
    ],
    officialUrl: 'https://www.nike.com/w/jordan-1-shoes-4fokyzok6',
    image: '/src/assets/images/nike_air_jordan_1_heritage_1795711799939.jpg',
    silhouette: 'jordan1',
    isNew: true,
    colorways: [
      HERO_PRESETS.jordan1.palette,
      {
        name: 'Royal Stealth',
        upper: '#18181b',
        overlay: '#2563eb',
        swoosh: '#2563eb',
        midsole: '#fafaf9',
        outsole: '#1d4ed8',
        laces: '#18181b',
        airPod: '#3b82f6',
        material: 'leather',
      },
      {
        name: 'Shadow Silver',
        upper: '#18181b',
        overlay: '#71717a',
        swoosh: '#a1a1aa',
        midsole: '#f4f4f5',
        outsole: '#27272a',
        laces: '#18181b',
        airPod: '#a1a1aa',
        material: 'leather',
      },
    ],
  },
  {
    id: 'air-max-1',
    name: 'Nike Air Max 1',
    family: 'Air Max',
    category: 'Footwear',
    departments: ['Men', 'Women', 'Kids'],
    sport: 'Lifestyle',
    tagline: 'Visible Air. Unmistakable proportions.',
    description:
      'Tinker Hatfield’s 1987 architectural breakthrough exposing pressurized Air cushioning inside a sculpted polyurethane midsole.',
    details: [
      'Visible Max Air heel window',
      'Breathable mesh vamp with suede mudguard',
      'Waffle-inspired rubber traction outsole',
      'Low-cut padded collar profile',
    ],
    officialUrl: 'https://www.nike.com/w/air-max-1-shoes-8p436zok6',
    image: '/src/assets/images/nike_air_max_1_heritage_1795711799090.jpg',
    silhouette: 'airmax1',
    colorways: [
      HERO_PRESETS.airmax1.palette,
      {
        name: 'Obsidian Neutral',
        upper: '#f4f4f5',
        overlay: '#1e293b',
        swoosh: '#1e293b',
        midsole: '#fafafa',
        outsole: '#0f172a',
        laces: '#f4f4f5',
        airPod: '#64748b',
        material: 'suede',
      },
      {
        name: 'Pure Platinum',
        upper: '#fafafa',
        overlay: '#a1a1aa',
        swoosh: '#52525b',
        midsole: '#ffffff',
        outsole: '#27272a',
        laces: '#ffffff',
        airPod: '#d4d4d8',
        material: 'suede',
      },
    ],
  },
  {
    id: 'alphafly-3',
    name: 'Nike Alphafly 3',
    family: 'Alphafly',
    category: 'Footwear',
    departments: ['New Releases', 'Men', 'Women'],
    sport: 'Running',
    tagline: 'Engineered for marathon velocity.',
    description:
      'Full-length carbon-fiber Flyplate sandwiched between sculpted ZoomX foam and dual forefoot Air Zoom units.',
    details: [
      'Two forefoot Air Zoom units',
      'Full-length carbon-fiber Flyplate',
      'Continuous ZoomX foam midsole',
      'Atomknit 3.0 multidirectional containment upper',
    ],
    officialUrl: 'https://www.nike.com/w/alphafly-running-shoes-37v7jza2n6p',
    image: '/src/assets/images/nike_running_track_editorial_1795711796379.jpg',
    silhouette: 'alphafly',
    isNew: true,
    colorways: [
      HERO_PRESETS.alphafly.palette,
      {
        name: 'Volt Electric',
        upper: '#ecfccb',
        overlay: '#18181b',
        swoosh: '#09090b',
        midsole: '#fef08a',
        outsole: '#18181b',
        laces: '#09090b',
        airPod: '#f97316',
        material: 'flyknit',
      },
      {
        name: 'Carbon Crimson',
        upper: '#18181b',
        overlay: '#09090b',
        swoosh: '#e11d48',
        midsole: '#f4f4f5',
        outsole: '#e11d48',
        laces: '#e11d48',
        airPod: '#e11d48',
        material: 'flyknit',
      },
    ],
  },
  {
    id: 'air-force-1-07',
    name: "Nike Air Force 1 '07",
    family: 'Air Force 1',
    category: 'Footwear',
    departments: ['Men', 'Women', 'Kids'],
    sport: 'Lifestyle',
    tagline: 'Clean court geometry since 1982.',
    description:
      'Crisp stitched leather overlays, elevated cupsole stance, and heritage basketball Air cushioning.',
    details: [
      'Stitched leather overlays for durability',
      'Nike Air cushioning designed for hoops',
      'Low-cut silhouette with padded collar',
      'Non-marking rubber pivot-point outsole',
    ],
    officialUrl: 'https://www.nike.com/w/air-force-1-shoes-5sj3yznik1',
    silhouette: 'af1',
    colorways: [
      HERO_PRESETS.af1.palette,
      {
        name: 'Triple Black',
        upper: '#18181b',
        overlay: '#09090b',
        swoosh: '#27272a',
        midsole: '#18181b',
        outsole: '#09090b',
        laces: '#18181b',
        airPod: '#3f3f46',
        material: 'leather',
      },
    ],
  },
  {
    id: 'pegasus-41',
    name: 'Nike Pegasus 41',
    family: 'Pegasus',
    category: 'Footwear',
    departments: ['New Releases', 'Men', 'Women', 'Kids'],
    sport: 'Running',
    tagline: 'Responsive everyday mileage.',
    description:
      'Upgraded engineered mesh paired with ReactX foam and dual Air Zoom units in the forefoot and heel.',
    details: [
      'Breathable engineered mesh upper',
      'ReactX foam midsole energy return',
      'Forefoot and heel Air Zoom cushioning',
      'Waffle-inspired rubber road outsole',
    ],
    officialUrl: 'https://www.nike.com/w/pegasus-running-shoes-37v7jza2n6r',
    silhouette: 'pegasus',
    isNew: true,
    colorways: [
      HERO_PRESETS.pegasus.palette,
      {
        name: 'Summit Volt',
        upper: '#f4f4f5',
        overlay: '#d4d4d8',
        swoosh: '#84cc16',
        midsole: '#ffffff',
        outsole: '#18181b',
        laces: '#f4f4f5',
        airPod: '#84cc16',
        material: 'mesh',
      },
    ],
  },
  {
    id: 'dunk-low',
    name: 'Nike Dunk Low',
    family: 'Dunk',
    category: 'Footwear',
    departments: ['Men', 'Women', 'Kids'],
    sport: 'Lifestyle',
    tagline: 'Born on the hardwood. Adopted by culture.',
    description:
      '1985 collegiate basketball tooling refined with crisp leather color-blocking and cushioned collar.',
    details: [
      'Crisp leather upper softens with wear',
      'Lightweight foam midsole responsiveness',
      'Classic hoops pivot-circle rubber outsole',
      'Low-profile padded collar',
    ],
    officialUrl: 'https://www.nike.com/w/dunk-shoes-90aohznik1',
    silhouette: 'dunk',
    colorways: [
      HERO_PRESETS.dunk.palette,
      {
        name: 'Varsity Grey',
        upper: '#f4f4f5',
        overlay: '#71717a',
        swoosh: '#3f3f46',
        midsole: '#fafafa',
        outsole: '#52525b',
        laces: '#f4f4f5',
        airPod: '#a1a1aa',
        material: 'leather',
      },
    ],
  },
  {
    id: 'vomero-17',
    name: 'Nike Vomero 17',
    family: 'Vomero',
    category: 'Footwear',
    departments: ['Men', 'Women'],
    sport: 'Running',
    tagline: 'High-stack plush road cushioning.',
    description:
      'Dual-density ZoomX and Cushlon 3.0 midsole designed for long-distance comfort with soft engineered mesh.',
    details: [
      'ZoomX foam core over Cushlon carrier',
      'Plush collar and articulated tongue',
      'High-abrasion waffle outsole pods',
    ],
    officialUrl: 'https://www.nike.com/w/vomero-running-shoes-37v7jz745c',
    silhouette: 'pegasus',
    colorways: [
      {
        name: 'Alabaster Silver',
        upper: '#e4e4e7',
        overlay: '#a1a1aa',
        swoosh: '#18181b',
        midsole: '#fafafa',
        outsole: '#27272a',
        laces: '#ffffff',
        airPod: '#e4e4e7',
        material: 'mesh',
      },
    ],
  },
  {
    id: 'vaporfly-3',
    name: 'Nike Vaporfly 3',
    family: 'Vaporfly',
    category: 'Footwear',
    departments: ['Men', 'Women'],
    sport: 'Running',
    tagline: 'Lighter, faster carbon race-day geometry.',
    description:
      'Full-length carbon-fiber Flyplate and sculpted ZoomX foam with Flyknit yarn containment for 10K to marathon.',
    details: [
      'Full-length carbon-fiber Flyplate',
      'Resilient ZoomX midsole geometry',
      'Offset heel seam reduces friction',
      'Thin waffle outsole rubber saves weight',
    ],
    officialUrl: 'https://www.nike.com/w/vaporfly-running-shoes-37v7jz3936',
    silhouette: 'alphafly',
    colorways: [
      {
        name: 'Crimson Streak',
        upper: '#fafafa',
        overlay: '#e11d48',
        swoosh: '#09090b',
        midsole: '#f4f4f5',
        outsole: '#e11d48',
        laces: '#09090b',
        airPod: '#e11d48',
        material: 'flyknit',
      },
    ],
  },
  {
    id: 'metcon-9',
    name: 'Nike Metcon 9',
    family: 'Metcon',
    category: 'Footwear',
    departments: ['New Releases', 'Men', 'Women'],
    sport: 'Training',
    tagline: 'Anchored stability for heavy lifts and sprints.',
    description:
      'Expanded Hyperlift heel plate, extended rubber rope wrap, and dual-density cushioning built for high-intensity training.',
    details: [
      'Hyperlift heel plate stabilizes heavy squats',
      'Extended side rubber wrap for rope climbs',
      'Breathable mesh with textured print durability',
    ],
    officialUrl: 'https://www.nike.com/w/metcon-training-shoes-58jtoz9fq0',
    image: '/src/assets/images/nike_training_gym_editorial_1795711799007.jpg',
    silhouette: 'metcon',
    isNew: true,
    colorways: [HERO_PRESETS.metcon.palette],
  },
  {
    id: 'mercurial-vapor-16',
    name: 'Nike Mercurial Vapor 16 Elite',
    family: 'Football',
    category: 'Footwear',
    departments: ['New Releases', 'Men', 'Women', 'Kids'],
    sport: 'Football',
    tagline: 'Instant pitch acceleration with Air Zoom.',
    description:
      'Three-quarter Air Zoom unit integrated into a wave-like traction plate with sticky Gripknit ball-control upper.',
    details: [
      'Pitch-specific Air Zoom propulsion unit',
      'Nike Gripknit micro-textured upper',
      'Chevron and blade stud traction wave',
    ],
    officialUrl: 'https://www.nike.com/w/mercurial-soccer-shoes-1gdj0z4f1b',
    image: '/src/assets/images/nike_football_pitch_editorial_1795711797744.jpg',
    silhouette: 'mercurial',
    isNew: true,
    colorways: [HERO_PRESETS.mercurial.palette],
  },
  {
    id: 'windrunner-jacket',
    name: 'Nike Repel Windrunner Jacket',
    family: 'Apparel',
    category: 'Apparel',
    departments: ['New Releases', 'Men', 'Women'],
    sport: 'Running',
    tagline: '26-degree chevron heritage in water-repellent ripstop.',
    description:
      'Lightweight packable woven shell engineered for wind and light rain protection with back vent airflow.',
    details: [
      'Water-repellent woven nylon shell',
      'Iconic 26-degree chest chevron seam',
      'Packable into internal chest pocket',
    ],
    officialUrl: 'https://www.nike.com/w/windrunner-jackets-vests-50r7yza37q',
    image: '/src/assets/images/nike_apparel_accessories_studio_1795711799880.jpg',
    isNew: true,
    colorways: [
      {
        name: 'Obsidian Matte',
        upper: '#111113',
        overlay: '#27272a',
        swoosh: '#fafafa',
        midsole: '#111113',
        outsole: '#111113',
        laces: '#fafafa',
        airPod: '#71717a',
        material: 'mesh',
      },
    ],
  },
  {
    id: 'tech-fleece-hoodie',
    name: 'Nike Sportswear Tech Fleece Hoodie',
    family: 'Apparel',
    category: 'Apparel',
    departments: ['Men', 'Women', 'Kids'],
    sport: 'Lifestyle',
    tagline: 'Structured warmth without bulk.',
    description:
      'Smooth double-sided spacer fleece engineered for lightweight thermal retention and clean articulated sleeves.',
    details: [
      'Smooth-both-sides Tech Fleece fabric',
      'Bonded zippered sleeve utility pocket',
      'Articulated shoulder and elbow paneling',
    ],
    officialUrl: 'https://www.nike.com/w/tech-fleece-hoodies-pullovers-6rivez8m21',
    image: '/src/assets/images/nike_lifestyle_urban_editorial_1795711797768.jpg',
    colorways: [
      {
        name: 'Heather Slate',
        upper: '#71717a',
        overlay: '#18181b',
        swoosh: '#18181b',
        midsole: '#71717a',
        outsole: '#18181b',
        laces: '#18181b',
        airPod: '#a1a1aa',
        material: 'suede',
      },
    ],
  },
  {
    id: 'drifit-training-kit',
    name: 'Nike Dri-FIT ADV Running & Training Kit',
    family: 'Apparel',
    category: 'Apparel',
    departments: ['Men', 'Women'],
    sport: 'Training',
    tagline: 'Body-mapped ventilation for peak output.',
    description:
      'Open-hole knit zones mapped to high-heat areas across lightweight tops, shorts, sports bras, and sculpted leggings.',
    details: [
      'Moisture-wicking Dri-FIT ADV knit',
      'Zero-chafe bonded hems and flatlock seams',
      '4-way stretch recovery support',
    ],
    officialUrl: 'https://www.nike.com/w/dri-fit-clothing-6ymx6z7d41',
    image: '/src/assets/images/nike_running_track_editorial_1795711796379.jpg',
    colorways: [
      {
        name: 'Carbon Charcoal',
        upper: '#27272a',
        overlay: '#09090b',
        swoosh: '#fafafa',
        midsole: '#18181b',
        outsole: '#09090b',
        laces: '#fafafa',
        airPod: '#e11d48',
        material: 'flyknit',
      },
    ],
  },
  {
    id: 'brasilia-duffel',
    name: 'Nike Brasilia 9.5 Ripstop Duffel & Studio Kit',
    family: 'Accessories',
    category: 'Accessories',
    departments: ['Men', 'Women', 'Kids'],
    sport: 'Training',
    tagline: 'Coated bottom durability, ventilated gear separation.',
    description:
      'Complete training carry system combining coated ripstop duffel, Everyday Plus cushioned crew socks, and unstructured Club cap.',
    details: [
      'Ventilated side footwear compartment',
      'Water-resistant coated ripstop base',
      'Paired with Everyday Plus Dri-FIT crew socks & Club Cap',
    ],
    officialUrl: 'https://www.nike.com/w/bags-backpacks-9xy71',
    image: '/src/assets/images/nike_apparel_accessories_studio_1795711799880.jpg',
    colorways: [
      {
        name: 'Graphite Black',
        upper: '#18181b',
        overlay: '#3f3f46',
        swoosh: '#fafafa',
        midsole: '#18181b',
        outsole: '#09090b',
        laces: '#fafafa',
        airPod: '#71717a',
        material: 'carbon',
      },
    ],
  },
];

export interface IconicStory {
  id: string;
  year: string;
  title: string;
  designer: string;
  silhouette: SneakerSilhouette;
  image: string;
  summary: string;
  innovation: string;
  legacy: string;
}

export const ICONIC_STORIES: IconicStory[] = [
  {
    id: 'story-af1',
    year: '1982',
    title: 'Air Force 1',
    designer: 'Bruce Kilgore',
    silhouette: 'af1',
    image: '/src/assets/images/nike_basketball_court_editorial_1795711796827.jpg',
    summary:
      'The first basketball shoe to house Nike Air cushioning, engineered around hiking-boot ankle support and a concentric pivot-circle outsole.',
    innovation: 'Encapsulated Air-Sole unit inside a stitched rubber cupsole.',
    legacy: 'Bridged hardwood performance and global street fashion across four decades.',
  },
  {
    id: 'story-pegasus',
    year: '1983',
    title: 'Air Pegasus',
    designer: 'Mark Parker & Bruce Kilgore',
    silhouette: 'pegasus',
    image: '/src/assets/images/nike_running_track_editorial_1795711796379.jpg',
    summary:
      'Built as an accessible, reliable daily trainer for every runner—named for the winged horse of speed.',
    innovation: 'Air-wedge heel cushioning evolved into dual Air Zoom + ReactX foam.',
    legacy: 'Forty-one consecutive generations of everyday road miles.',
  },
  {
    id: 'story-aj1',
    year: '1985',
    title: 'Air Jordan 1',
    designer: 'Peter Moore',
    silhouette: 'jordan1',
    image: '/src/assets/images/nike_air_jordan_1_heritage_1795711799939.jpg',
    summary:
      'Designed for rookie Michael Jordan in bold black and varsity red, shattering the NBA’s uniform color rules.',
    innovation: 'Supple full-grain leather panels paired with low-profile court feel.',
    legacy: 'Catalyzed modern sneaker culture and athlete-signature design.',
  },
  {
    id: 'story-dunk',
    year: '1985',
    title: 'Nike Dunk',
    designer: 'Peter Moore',
    silhouette: 'dunk',
    image: '/src/assets/images/nike_lifestyle_urban_editorial_1795711797768.jpg',
    summary:
      'Launched with the Be True To Your School collegiate pack, bringing university team color-blocking to the court.',
    innovation: 'Low-to-ground cupsole board feel later adopted by Nike SB skaters.',
    legacy: 'One of the most versatile canvases in footwear design history.',
  },
  {
    id: 'story-am1',
    year: '1987',
    title: 'Air Max 1',
    designer: 'Tinker Hatfield',
    silhouette: 'airmax1',
    image: '/src/assets/images/nike_air_max_1_heritage_1795711799090.jpg',
    summary:
      'Inspired by the inside-out glass-and-steel architecture of Centre Pompidou in Paris, Hatfield cut away the midsole foam to reveal Air.',
    innovation: 'First visible pressurized Air cushioning window.',
    legacy: 'Defined Nike’s philosophy of making invisible engineering visible.',
  },
  {
    id: 'story-alphafly',
    year: '2020',
    title: 'Alphafly',
    designer: 'Nike Sport Research Lab',
    silhouette: 'alphafly',
    image: '/src/assets/images/nike_running_track_editorial_1795711796379.jpg',
    summary:
      'Born from the Breaking2 marathon project, combining high-stack ZoomX foam with a full-length carbon plate and twin Air Zoom pods.',
    innovation: 'Tuned carbon Flyplate + dual forefoot Air Zoom energy return.',
    legacy: 'Reshaped modern distance racing standards worldwide.',
  },
];

export interface TechModule {
  id: string;
  name: string;
  layer: string;
  year: string;
  explodeTarget: number;
  highlightPart: 'upper' | 'swooshLaces' | 'cushioning' | 'midsole' | 'outsole';
  summary: string;
  mechanism: string;
}

export const TECH_MODULES: TechModule[] = [
  {
    id: 'air',
    name: 'Nike Air & Max Air',
    layer: 'Layer 03 · Cushioning Core',
    year: '1979 / 1987',
    explodeTarget: 0.72,
    highlightPart: 'cushioning',
    summary:
      'Pressurized inert gas sealed inside a tough, flexible polyurethane pouch that compresses on impact and immediately springs back.',
    mechanism:
      'Internal tensile fibers hold structural shape under load while reducing midsole weight compared to solid foam alone.',
  },
  {
    id: 'zoom-air',
    name: 'Zoom Air',
    layer: 'Layer 03 · Responsive Pods',
    year: '1995',
    explodeTarget: 0.75,
    highlightPart: 'cushioning',
    summary:
      'Tightly stretched tensile fibers knitted inside a pressurized Air unit snap back rapidly for quick court cuts and toe-off.',
    mechanism:
      'Low-profile pod geometry keeps the foot close to the ground for crisp proprioception and rapid energy transition.',
  },
  {
    id: 'zoomx',
    name: 'ZoomX Foam',
    layer: 'Layer 04 · Propulsion Midsole',
    year: '2017',
    explodeTarget: 0.68,
    highlightPart: 'midsole',
    summary:
      'Ultra-lightweight Pebax-based foam derived from aerospace insulation, engineered for high energy return.',
    mechanism:
      'Delivers Nike’s lightest and softest foam density in high-stack marathon silhouettes like Vaporfly and Alphafly.',
  },
  {
    id: 'carbon-plate',
    name: 'Carbon-Fiber Flyplate',
    layer: 'Layer 03 · Stiffness Plate',
    year: '2017',
    explodeTarget: 0.85,
    highlightPart: 'cushioning',
    summary:
      'Full-length curved carbon-fiber composite plate embedded inside the midsole to stabilize foam and deliver propulsive toe-off stiffness.',
    mechanism:
      'Works in tandem with ZoomX rocker geometry to limit energy loss at the metatarsophalangeal joint.',
  },
  {
    id: 'flyknit',
    name: 'Nike Flyknit',
    layer: 'Layer 01 · Engineered Upper',
    year: '2012',
    explodeTarget: 0.65,
    highlightPart: 'upper',
    summary:
      'Precision-knitted single-layer upper crafted from high-strength yarns to map support, stretch, and ventilation zone by zone.',
    mechanism:
      'Micro-engineered knit structure reduces multi-piece cut-and-sew material waste while wrapping the foot like a second skin.',
  },
  {
    id: 'reactx',
    name: 'ReactX Foam',
    layer: 'Layer 04 · Daily Trainer Midsole',
    year: '2023',
    explodeTarget: 0.62,
    highlightPart: 'midsole',
    summary:
      'Injection-molded TPE foam engineered to boost energy return over earlier React formulations while lowering manufacturing carbon footprint.',
    mechanism:
      'Balanced resilience and durability built for high-mileage training in silhouettes such as Pegasus 41.',
  },
];

export interface TimelineMilestone {
  year: string;
  title: string;
  location: string;
  description: string;
  image: string;
}

export const BRAND_TIMELINE: TimelineMilestone[] = [
  {
    year: '1964',
    title: 'Blue Ribbon Sports',
    location: 'Eugene, Oregon',
    description:
      'Coach Bill Bowerman and runner Phil Knight launch Blue Ribbon Sports to distribute technical running shoes engineered for distance athletes.',
    image: '/src/assets/images/nike_running_track_editorial_1795711796379.jpg',
  },
  {
    year: '1971',
    title: 'Nike & The Swoosh',
    location: 'Portland, Oregon',
    description:
      'Graphic design student Carolyn Davidson creates the Swoosh emblem; the company adopts the name Nike, inspired by the Greek winged goddess of victory.',
    image: '/src/assets/images/nike_air_max_1_heritage_1795711799090.jpg',
  },
  {
    year: '1972',
    title: 'The Waffle Outsole',
    location: 'Hayward Field',
    description:
      'Bill Bowerman pours urethane into a waffle iron, creating raised square traction lugs that grip track surfaces without metal spikes.',
    image: '/src/assets/images/nike_training_gym_editorial_1795711799007.jpg',
  },
  {
    year: '1979',
    title: 'Encapsulated Air Cushioning',
    location: 'Nike Tailwind',
    description:
      'Aerospace engineer Frank Rudy’s pressurized gas bladder technology debuts inside the Nike Tailwind running shoe.',
    image: '/src/assets/images/nike_running_track_editorial_1795711796379.jpg',
  },
  {
    year: '1985',
    title: 'Air Jordan 1 & Dunk',
    location: 'Chicago & Collegiate Courts',
    description:
      'Bold leather color-blocking and signature athlete storytelling transform basketball footwear into a global cultural language.',
    image: '/src/assets/images/nike_air_jordan_1_heritage_1795711799939.jpg',
  },
  {
    year: '1987',
    title: 'Visible Air Revolution',
    location: 'Air Max 1',
    description:
      'Architect-turned-designer Tinker Hatfield exposes the Air unit in the heel window, turning cushioning engineering into visual sculpture.',
    image: '/src/assets/images/nike_air_max_1_heritage_1795711799090.jpg',
  },
  {
    year: '2012',
    title: 'Flyknit Precision',
    location: 'London Games',
    description:
      'Four years of computational knitting research yield a featherweight woven upper that minimizes waste while locking down the foot.',
    image: '/src/assets/images/nike_lifestyle_urban_editorial_1795711797768.jpg',
  },
  {
    year: '2017–2024',
    title: 'ZoomX & Carbon Propulsion',
    location: 'Breaking2 & Modern Track',
    description:
      'Carbon-fiber Flyplates paired with ZoomX foam and dual forefoot Air Zoom units redefine marathon and track performance benchmarks.',
    image: '/src/assets/images/nike_football_pitch_editorial_1795711797744.jpg',
  },
];

export interface AthleteSpotlight {
  id: string;
  name: string;
  sport: string;
  highlights: string;
  legacy: string;
  footwear: string;
  silhouette: SneakerSilhouette;
  image: string;
}

export const ATHLETES: AthleteSpotlight[] = [
  {
    id: 'jordan',
    name: 'Michael Jordan',
    sport: 'Basketball',
    highlights: '6× NBA Champion · 6× Finals MVP · 5× League MVP',
    legacy:
      'Partnered with Nike in 1984 to launch the Air Jordan line, establishing the blueprint for modern athlete signature footwear.',
    footwear: 'Air Jordan 1',
    silhouette: 'jordan1',
    image: '/src/assets/images/nike_basketball_court_editorial_1795711796827.jpg',
  },
  {
    id: 'kipchoge',
    name: 'Eliud Kipchoge',
    sport: 'Marathon Running',
    highlights: '2× Olympic Marathon Gold · Breaking2 1:59:40 Pioneer',
    legacy:
      'Collaborated with the Nike Sport Research Lab across Vaporfly and Alphafly prototypes to push human marathon endurance.',
    footwear: 'Alphafly 3',
    silhouette: 'alphafly',
    image: '/src/assets/images/nike_running_track_editorial_1795711796379.jpg',
  },
  {
    id: 'serena',
    name: 'Serena Williams',
    sport: 'Tennis',
    highlights: '23× Grand Slam Singles Champion · 4× Olympic Gold',
    legacy:
      'Redefined power, longevity, and high-fashion athletic silhouettes across two decades on championship courts with Nike.',
    footwear: 'Court & Training Heritage',
    silhouette: 'af1',
    image: '/src/assets/images/nike_lifestyle_urban_editorial_1795711797768.jpg',
  },
  {
    id: 'mbappe',
    name: 'Kylian Mbappé',
    sport: 'Football',
    highlights: 'FIFA World Cup Champion & Golden Boot Winner',
    legacy:
      'Signature Mercurial speed athlete showcasing pitch-tuned Air Zoom traction and Gripknit ball control under stadium lights.',
    footwear: 'Mercurial Vapor 16',
    silhouette: 'mercurial',
    image: '/src/assets/images/nike_football_pitch_editorial_1795711797744.jpg',
  },
  {
    id: 'lebron',
    name: 'LeBron James',
    sport: 'Basketball',
    highlights: '4× NBA Champion · NBA All-Time Scoring Leader',
    legacy:
      'Lifetime Nike partner whose twenty-plus signature silhouettes pioneered high-volume Zoom Air and Battleknit containment.',
    footwear: 'Performance Basketball',
    silhouette: 'jordan1',
    image: '/src/assets/images/nike_basketball_court_editorial_1795711796827.jpg',
  },
  {
    id: 'richardson',
    name: "Sha'Carri Richardson",
    sport: 'Track & Sprinting',
    highlights: 'World 100m Champion · Olympic 4×100m Gold & 100m Silver',
    legacy:
      'Embodies explosive track acceleration and fearless personal expression in Nike track and training campaigns.',
    footwear: 'Pegasus 41 / Sprint Tech',
    silhouette: 'pegasus',
    image: '/src/assets/images/nike_training_gym_editorial_1795711799007.jpg',
  },
];
