export type NavPage = 'home' | 'products' | 'company' | 'blog' | 'contact' | 'admin';

export type BlogCategory =
  | 'Harvest Sourcing'
  | 'Livestock Feed'
  | 'Company News'
  | 'Expansion';

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  category: BlogCategory;
  excerpt: string;
  content: string;
  coverImage: string;
  authorName: string;
  authorUid?: string;
  published: boolean;
  createdAtMs: number;
  updatedAtMs: number;
  isStarter?: boolean;
}

export interface NewsletterSubscriber {
  id: string;
  email: string;
  name?: string;
  source: 'footer' | 'blog';
  subscribedAtMs: number;
}

export const COMPANY_INFO = {
  name: 'Betara Muhammad Enterprises',
  shortName: 'BME',
  tagline: 'Turning Agricultural Waste into Wealth',
  subTagline: 'Supporting Sustainable Livestock Production Across North-East Nigeria',
  registrationNumber: 'BN9861689',
  yearEstablished: '2024',
  yearRegistered: '2026',
  headOffice: 'Biu, Borno South, Borno State, Nigeria',
  sector: 'Agribusiness — Animal Feed Sourcing, Supply and Distribution',
  ceo: 'Inuwa Betara Muhammad',
  phone: '09068794913',
  phoneHref: 'tel:+2349068794913',
  email: 'inuwa619@gmail.com',
  logoUrl: '/assets/aistudio/IMG-20261122-WA0036_bbb49529.jpg',
  vision:
    'To become the biggest and most trusted agricultural residue-based animal feed supplier in Borno State and expand our operations across Nigeria, eventually establishing a modern animal feed processing factory.',
  mission:
    "To create a reliable market for agricultural residues, provide accessible and affordable livestock feed, increase farmers' income and promote sustainable agriculture through effective sourcing, storage and distribution.",
} as const;

export interface MediaAsset {
  path: string;
  label: string;
  caption: string;
}

export const MEDIA_ASSETS: MediaAsset[] = [
  {
    path: '/assets/aistudio/IMG-20261122-WA0028_94742b26.jpg',
    label: 'Livestock Feeding on Natural Stalks',
    caption: 'Cattle nourished with dry-season sorghum stalks and legume fodder in Borno State.',
  },
  {
    path: '/assets/aistudio/IMG-20261122-WA0027_c8ed4e09.jpg',
    label: 'Sorghum Harvest in the Field',
    caption: 'Local farmers harvesting mature sorghum crops prior to stalk collection.',
  },
  {
    path: '/assets/aistudio/IMG-20261122-WA0031_fccd6c6d.jpg',
    label: 'Sun-Dried Groundnut Hay Vines',
    caption: 'Nutrient-rich groundnut hay cured and inspected before storage.',
  },
  {
    path: '/assets/aistudio/IMG-20261122-WA0025_44aa9090.jpg',
    label: 'Groundnut Hay Field Collection',
    caption: 'Purchasing agents gathering and stacking bulk groundnut hay at harvest.',
  },
  {
    path: '/assets/aistudio/IMG-20261122-WA0035_f2e6f7fa.jpg',
    label: 'Compressed Hay Bales Yard',
    caption: 'Neatly stacked fodder bales ready for North-East livestock distribution.',
  },
  {
    path: '/assets/aistudio/IMG-20261122-WA0034_e1202e48.jpg',
    label: 'Palletized Fodder Bales',
    caption: 'Dense compressed bales stored off the ground to preserve dry matter quality.',
  },
  {
    path: '/assets/aistudio/IMG-20261122-WA0029_f5456659.jpg',
    label: 'Clean Cowpea Husks Sorting',
    caption: 'Carefully sorted cowpea husks inspected for moisture and cleanliness.',
  },
  {
    path: '/assets/aistudio/IMG-20261122-WA0030_01cb2f1f.jpg',
    label: 'Bagged Cowpea Husks Inventory',
    caption: 'Packed woven sacks of pure cowpea husks prepared for market buyers.',
  },
  {
    path: '/assets/aistudio/IMG-20261122-WA0032_dde8354e.jpg',
    label: 'Biu Warehouse Storage Stack',
    caption: 'Bags of preserved animal feed stacked inside our Biu storage facility.',
  },
  {
    path: '/assets/aistudio/IMG-20261122-WA0026_2b9237f5.jpg',
    label: 'Farmer Cooperative Sourcing',
    caption: 'Field inspection and residue purchase directly with partner crop farmers.',
  },
  {
    path: '/assets/aistudio/IMG-20261122-WA0033_376de3ae.jpg',
    label: 'Rural Women Harvest Partners',
    caption: 'Supporting rural farming households in Biu, Hawul, and Kwaya-Kusar with post-harvest income.',
  },
  {
    path: '/src/assets/images/soya_beans_bags_1795774987634.jpg',
    label: 'Bagged Soya Beans Warehouse Stock',
    caption: 'Cleaned and sorted soya beans packed in 50kg and 100kg woven sacks for NGO and corporate partners.',
  },
  {
    path: '/src/assets/images/maize_bags_1795774988358.jpg',
    label: 'Bagged Maize Harvest Inventory',
    caption: 'Dry-season ready maize kernels aggregated and palletized in Biu for institutional off-takers.',
  },
  {
    path: '/src/assets/images/groundnut_bags_1795775005828.jpg',
    label: 'Bagged Groundnuts Storage',
    caption: 'Raw groundnuts aggregated from rural farming communities and stacked in protective sacks.',
  },
  {
    path: '/src/assets/images/millet_bags_1795774988930.jpg',
    label: 'Bagged Pearl Millet Supply',
    caption: 'Sorted pearl millet grain packed in woven bags through our cooperative farming network.',
  },
  {
    path: '/src/assets/images/rice_bags_1795774989061.jpg',
    label: 'Bagged Rice Aggregation Stock',
    caption: 'Locally farmed Nigerian rice bagged and stored for humanitarian programs and corporate buyers.',
  },
];

export interface ProductItem {
  id: 'sorghum-stalks' | 'groundnut-hay' | 'cowpea-husks';
  index: string;
  name: string;
  shortDesc: string;
  fullDesc: string;
  formNote: string;
  livestock: string[];
  sourcingSeason: string;
  benefits: string[];
  primaryImage: string;
  secondaryImage: string;
  imageAlt: string;
}

export const CORE_PRODUCTS: ProductItem[] = [
  {
    id: 'sorghum-stalks',
    index: '01',
    name: 'Sorghum Stalks',
    shortDesc:
      'Clean, sun-dried sorghum stalks purchased directly from farmers after grain harvest and supplied whole for dependable roughage.',
    fullDesc:
      'Sourced across Biu, Hawul, and Kwaya-Kusar immediately following grain harvest, our sorghum stalks provide vital structural roughage during the dry season when pasture grass dries out.',
    formNote: 'Sold separately in natural, unmixed form',
    livestock: ['Cattle', 'Goats', 'Sheep'],
    sourcingSeason: 'Post-harvest bulk intake & year-round warehouse release',
    benefits: [
      'Prevents post-harvest field burning while creating farmer income',
      'Consistent dry-season roughage supply for herds and kraals',
      'Stored in dry, protected Biu warehouse facilities',
    ],
    primaryImage: '/assets/aistudio/IMG-20261122-WA0027_c8ed4e09.jpg',
    secondaryImage: '/assets/aistudio/IMG-20261122-WA0028_94742b26.jpg',
    imageAlt: 'Farmers harvesting mature sorghum crops and stalks in Borno State',
  },
  {
    id: 'groundnut-hay',
    index: '02',
    name: 'Groundnut Hay',
    shortDesc:
      'Leaf-rich groundnut haulms cured carefully in agricultural communities, stored safely, and distributed to livestock producers.',
    fullDesc:
      'Highly prized by cattle, goat, and sheep producers across North-East Nigeria, our groundnut hay is collected at peak dryness to preserve leaf nutrition and palatability.',
    formNote: 'Sold separately in natural, unmixed form',
    livestock: ['Cattle', 'Goats', 'Sheep'],
    sourcingSeason: 'Harvest collection stored for dry-season scarcity',
    benefits: [
      'Preserved through dry warehouse storage to protect feed value',
      'Available in bulk mounds, bales, and bagged quantities',
      'Trusted weekly by Biu Market livestock owners and traders',
    ],
    primaryImage: '/assets/aistudio/IMG-20261122-WA0031_fccd6c6d.jpg',
    secondaryImage: '/assets/aistudio/IMG-20261122-WA0035_f2e6f7fa.jpg',
    imageAlt: 'Sun-dried groundnut hay vines ready for storage and livestock supply',
  },
  {
    id: 'cowpea-husks',
    index: '03',
    name: 'Cowpea Husks',
    shortDesc:
      'Sorted, pure cowpea husks sourced from local farms and rural markets, packed into durable sacks for convenient transport.',
    fullDesc:
      'Purchased directly from smallholder farmers and cooperatives, our cowpea husks are sorted clean and packed into tightly secured woven bags for livestock farmers and feed retailers.',
    formNote: 'Sold separately in natural, unmixed form',
    livestock: ['Cattle', 'Goats', 'Sheep'],
    sourcingSeason: 'Continuous cooperative sourcing & warehouse stock',
    benefits: [
      'High-demand legume residue for smallholder and commercial herds',
      'Packed in full woven sacks for easy transport across North-East Nigeria',
      'Zero adulteration or artificial mixing',
    ],
    primaryImage: '/assets/aistudio/IMG-20261122-WA0030_01cb2f1f.jpg',
    secondaryImage: '/assets/aistudio/IMG-20261122-WA0029_f5456659.jpg',
    imageAlt: 'Tall woven bags packed full of dried cowpea husks ready for delivery',
  },
];

export interface AggregationCrop {
  id: 'soya-beans' | 'maize' | 'groundnut' | 'millet' | 'rice';
  index: string;
  name: string;
  shortDesc: string;
  packaging: string;
  sourcingZones: string;
  partnerUseCases: string[];
  bagImage: string;
  imageAlt: string;
}

export const AGGREGATION_CROPS: AggregationCrop[] = [
  {
    id: 'soya-beans',
    index: '01',
    name: 'Soya Beans',
    shortDesc:
      'High-protein soya beans cultivated and aggregated through partner farmer groups for agro-processors, food programs, and feed millers.',
    packaging: '50kg & 100kg woven sacks',
    sourcingZones: 'Biu, Hawul & Kwaya-Kusar',
    partnerUseCases: [
      'NGO nutrition & food security programs',
      'Oil-milling & protein-meal processors',
      'Contract outgrower harvest aggregation',
    ],
    bagImage: '/src/assets/images/soya_beans_bags_1795774987634.jpg',
    imageAlt: 'Open and stacked woven bags of clean soya beans in the aggregation warehouse',
  },
  {
    id: 'maize',
    index: '02',
    name: 'Maize',
    shortDesc:
      'Dry, cleaned yellow and white maize aggregated directly from smallholder farms and palletized for bulk institutional delivery.',
    packaging: '50kg & 100kg woven sacks',
    sourcingZones: 'Biu, Hawul & Kwaya-Kusar',
    partnerUseCases: [
      'Humanitarian grain reserves & relief supply',
      'Commercial grain off-takers & millers',
      'Livestock & poultry feed manufacturers',
    ],
    bagImage: '/src/assets/images/maize_bags_1795774988358.jpg',
    imageAlt: 'Open woven sacks brimming with dried yellow maize kernels alongside palletized bags',
  },
  {
    id: 'groundnut',
    index: '03',
    name: 'Groundnut',
    shortDesc:
      'Quality Borno South groundnuts sourced via contract farming partnerships, cleaned, bagged, and stored moisture-safe for dispatch.',
    packaging: '50kg & 100kg jute/woven sacks',
    sourcingZones: 'Biu, Hawul & Kwaya-Kusar',
    partnerUseCases: [
      'Edible oil & confectionery processors',
      'NGO livelihood & seed-support schemes',
      'Regional wholesale commodity buyers',
    ],
    bagImage: '/src/assets/images/groundnut_bags_1795775005828.jpg',
    imageAlt: 'Open jute sack filled with raw shelled groundnut kernels next to stacked warehouse bags',
  },
  {
    id: 'millet',
    index: '04',
    name: 'Millet',
    shortDesc:
      'Resilient Borno pearl millet farmed with local cooperatives, winnowed clean, and packed in durable sacks for bulk partners.',
    packaging: '50kg & 100kg woven sacks',
    sourcingZones: 'Biu, Hawul & Kwaya-Kusar',
    partnerUseCases: [
      'Humanitarian food distribution baskets',
      'Beverage, flour & cereal manufacturers',
      'Seasonal grain buffer stock procurement',
    ],
    bagImage: '/src/assets/images/millet_bags_1795774988930.jpg',
    imageAlt: 'Open woven bags filled with golden-grey pearl millet grains inside an aggregation warehouse',
  },
  {
    id: 'rice',
    index: '05',
    name: 'Rice',
    shortDesc:
      'Locally cultivated Nigerian rice aggregated from partner rice farmers, packed cleanly in 50kg bags for institutional and corporate off-take.',
    packaging: '50kg woven sacks',
    sourcingZones: 'Biu & Borno South river basins',
    partnerUseCases: [
      'NGO & relief food procurement',
      'Corporate food supply & bulk distributors',
      'Guaranteed-offtake farmer aggregation',
    ],
    bagImage: '/src/assets/images/rice_bags_1795774989061.jpg',
    imageAlt: 'Open and stacked 50kg woven sacks filled with clean Nigerian parboiled rice',
  },
];

export const NGO_PARTNERSHIP_HIGHLIGHTS = [
  {
    title: 'Direct Outgrower Coordination',
    detail: 'Mobilize our 200+ partner crop farmers across Biu, Hawul, and Kwaya-Kusar to cultivate target crops for your organization.',
  },
  {
    title: '20+ Field Purchasing Agents',
    detail: 'Dedicated community agents oversee harvest collection, moisture checks, weighing, and rural aggregation.',
  },
  {
    title: 'Standardized Bagging & Storage',
    detail: 'Clean sorting into 50kg or 100kg woven sacks on raised wooden pallets inside our Biu warehouse facilities.',
  },
  {
    title: 'Circular Zero-Waste Advantage',
    detail: 'Partners benefit from lower farm-gate coordination costs because we also purchase the post-harvest stalks, hay, and husks.',
  },
];

export const TRACK_RECORD_METRICS = [
  {
    value: '2,000 Bags',
    label: 'Total Bags Sold (2024–2026)',
    detail: 'Cumulative 2024–2026 stock purchased and sold across Borno South',
  },
  {
    value: '₦12.0M',
    label: 'Total Sales Revenue (2024–2026)',
    detail: 'Grew from 600 bags (₦3.6M) in Season 1 to 2,000 bags total',
  },
  {
    value: '10 Youths',
    label: 'Employed & Mentored',
    detail: '10 young people employed plus hands-on training alongside 20+ agents',
  },
  {
    value: '200+',
    label: 'Partner Supplier Farmers',
    detail: 'Supplying residues & feeding ~50 weekly Biu Market buyers',
  },
];

export const COMMUNITY_SDG_IMPACT = [
  {
    kicker: 'SDG 2 · No Hunger',
    title: 'More Milk and Meat for Families',
    description:
      'Preserving clean sorghum stalks, groundnut hay, and cowpea husks keeps cattle, goats, and sheep healthy all year so local families have more milk and meat.',
  },
  {
    kicker: 'SDG 13 · Clean Air',
    title: 'Stopping Burning for Clean Air',
    description:
      'By buying leftover stalks and husks directly from farms after harvest, we stop open-field residue burning so communities breathe clean air.',
  },
  {
    kicker: 'Youth Employment & Training',
    title: '10 Young People Working & Learning',
    description:
      'Alongside 20+ seasonal purchasing agents, we give work to 10 young people and teach young people how to start and grow their own agricultural feed trade.',
  },
];

export const SUPPLY_CHAIN_STEPS = [
  {
    step: '01',
    title: 'Identify & Partner Locally',
    description:
      'Establish direct buying relationships with individual crop farmers, farmer cooperatives, and rural agricultural markets in Biu, Hawul, and Kwaya-Kusar.',
  },
  {
    step: '02',
    title: 'Post-Harvest Residue Purchase',
    description:
      'Purchase sorghum stalks, groundnut hay, and cowpea husks immediately after harvest when supply is abundant and farmers otherwise risk burning residues.',
  },
  {
    step: '03',
    title: 'Community Logistics & Transport',
    description:
      'Deploy our 20+ contract workers and purchasing agents to aggregate and transport materials efficiently from rural farms to Biu.',
  },
  {
    step: '04',
    title: 'Protected Warehouse Storage',
    description:
      'Store feed safely inside our Biu warehouse and supplemental storage facilities to preserve quality ahead of dry-season scarcity.',
  },
  {
    step: '05',
    title: 'Reliable Regional Distribution',
    description:
      'Supply natural, unmixed feed bags and bales to cattle, goat, and sheep farmers, traders, and retailers across North-East Nigeria.',
  },
];

export const INVESTMENT_ALLOCATION = [
  {
    purpose: 'Purchase of 2,100 additional bags',
    amount: 6300000,
    formatted: '₦6,300,000',
    share: 42,
    note: 'Adds 2,100 bags of seasonal sourcing capacity during the harvest window',
  },
  {
    purpose: 'Working capital',
    amount: 3700000,
    formatted: '₦3,700,000',
    share: 24.7,
    note: 'Sustains rapid farmer cash payouts, purchasing agents, and seasonal operations',
  },
  {
    purpose: 'Warehouse expansion',
    amount: 3000000,
    formatted: '₦3,000,000',
    share: 20,
    note: 'Expands owned Biu storage capacity to eliminate reliance on costly short-term rentals',
  },
  {
    purpose: 'Transportation and logistics',
    amount: 1000000,
    formatted: '₦1,000,000',
    share: 6.7,
    note: 'Dedicated haulage from Hawul, Kwaya-Kusar, and rural cooperatives into Biu',
  },
  {
    purpose: 'Pallets and improved storage',
    amount: 1000000,
    formatted: '₦1,000,000',
    share: 6.6,
    note: 'Elevated pallet stacking and moisture protection to cut spoilage losses',
  },
];

export const STARTER_BLOG_POSTS: Omit<BlogPost, 'id'>[] = [
  {
    title: 'Turning Post-Harvest Crop Residues into Reliable Dry-Season Feed in Biu',
    slug: 'turning-post-harvest-residues-into-dry-season-feed-biu',
    category: 'Harvest Sourcing',
    excerpt:
      'How Betara Muhammad Enterprises stops field burning for clean air (SDG 13) and gives families more milk and meat (SDG 2) across Biu, Hawul, and Kwaya-Kusar.',
    content: `Every harvest season across Biu, Hawul, and Kwaya-Kusar, farming communities produce vast quantities of sorghum stalks, groundnut hay, and cowpea husks. Without reliable buyers, many farmers burn these residues to clear land—filling the air with smoke while destroying valuable livestock nutrition.

At Betara Muhammad Enterprises, our field team works directly alongside 200+ local farmers and cooperatives immediately after harvest. Instead of letting crop residues burn, we buy them at fair value so burning stops and the air becomes clean—supporting SDG 13 (Clean Air).

Those preserved materials keep cattle, goats, and sheep nourished through the dry season, helping herds produce more milk and meat for families across our communities—supporting SDG 2 (No Hunger). Between 2024 and 2026, we grew from 600 bags (₦3.6 million) in our first season to 2,000 bags sold for ₦12 million in total, serving roughly 50 weekly livestock farmers at Biu Market.`,
    coverImage: '/assets/aistudio/IMG-20261122-WA0026_2b9237f5.jpg',
    authorName: 'Inuwa Betara Muhammad',
    published: true,
    createdAtMs: new Date('2026-10-18T09:00:00Z').getTime(),
    updatedAtMs: new Date('2026-10-18T09:00:00Z').getTime(),
    isStarter: true,
  },
  {
    title: 'Why We Supply Sorghum Stalks, Groundnut Hay, and Cowpea Husks Separately',
    slug: 'why-we-supply-feed-products-separately',
    category: 'Livestock Feed',
    excerpt:
      'Keeping every agricultural by-product pure and unmixed helps cattle, goat, and sheep farmers produce more milk and meat for families.',
    content: `Livestock nutrition needs vary widely between dairy cows, fattening bulls, breeding goats, and sheep. Rather than pre-mixing residues where buyers cannot inspect individual ingredients, Betara Muhammad Enterprises sells Sorghum Stalks, Groundnut Hay, and Cowpea Husks separately in their natural form.

When cattle, goat, and sheep farmers inspect our woven sacks of cowpea husks or compressed groundnut hay bales, they see clean, unadulterated material dried properly before storage. Healthy, well-fed animals mean stronger milk yields and better meat supply for households—advancing SDG 2 (No Hunger).

Whether you need single sacks at Biu Market or bulk loads across North-East Nigeria, our quality standard stays consistent from farm gate to delivery.`,
    coverImage: '/assets/aistudio/IMG-20261122-WA0030_01cb2f1f.jpg',
    authorName: 'Inuwa Betara Muhammad',
    published: true,
    createdAtMs: new Date('2026-11-02T10:30:00Z').getTime(),
    updatedAtMs: new Date('2026-11-02T10:30:00Z').getTime(),
    isStarter: true,
  },
  {
    title: 'From 600 Bags in Season One to 2,000 Bags: Inside Our ₦15 Million Expansion Roadmap',
    slug: 'scaling-to-2100-bags-expansion-roadmap',
    category: 'Expansion',
    excerpt:
      'After growing from 600 bags (₦3.6M) in our first season to 2,000 bags (₦12M total) from 2024 to 2026, we are expanding warehouse capacity across Borno South.',
    content: `In our first season, Betara Muhammad Enterprises sold 600 bags for ₦3.6 million. After that, strong demand from Biu Market and across North-East Nigeria helped us grow to 2,000 bags sold for ₦12 million in total from 2024 to 2026—outgrowing our owned warehouse and requiring supplemental rented storage.

Building on our 2,000-bag 2024–2026 track record (₦12,000,000 in cumulative sales revenue), our next milestone is adding 2,100 bags of dedicated seasonal purchasing capacity through a structured ₦15,000,000 investment plan:
• ₦6,300,000 allocated directly to purchasing 2,100 bags of feed
• ₦3,000,000 dedicated to expanding owned warehouse capacity in Biu
• ₦1,000,000 for rural transportation and logistics
• ₦1,000,000 for pallets and improved moisture-safe storage
• ₦3,700,000 in working capital

Once executed, this expansion is projected to serve approximately 500 livestock farmers, expand youth jobs and training alongside our 10 employed youths and 20+ seasonal agents, and generate projected seasonal revenue of ₦16.8 million (with projected profit of ₦10.5 million, subject to market conditions).`,
    coverImage: '/assets/aistudio/IMG-20261122-WA0032_dde8354e.jpg',
    authorName: 'Inuwa Betara Muhammad',
    published: true,
    createdAtMs: new Date('2026-11-12T08:15:00Z').getTime(),
    updatedAtMs: new Date('2026-11-12T08:15:00Z').getTime(),
    isStarter: true,
  },
  {
    title: 'Youth Employment, Registration BN9861689 & Our SDG Impact Across Borno South',
    slug: 'corporate-registration-milestone-2026-outlook',
    category: 'Company News',
    excerpt:
      'From 2024 to 2026, we sold 2,000 bags, created work for 10 young people, trained aspiring youth agripreneurs, and delivered SDG 2 and SDG 13 impact.',
    content: `Established in 2024 and officially registered in 2026 under Business Registration Number BN9861689, Betara Muhammad Enterprises has grown from 600 bags (₦3.6 million) in its first season to 2,000 bags sold for ₦12 million in total across 2024–2026.

Today we give work to 10 young people directly and teach young people how to start this agricultural residue business—working alongside more than 20 seasonal contract workers and purchasing agents across Borno South.

Our impact aligns directly with two Sustainable Development Goals: SDG 2 (No Hunger), by supplying preserved livestock feed that gives families more milk and meat; and SDG 13 (Clean Air), by stopping crop-residue burning so rural and urban air remains clean.

Formal registration also strengthens our partnerships with NGOs, corporate crop aggregation clients, agricultural cooperatives, financial institutions, and private investors committed to sustainable rural trade.`,
    coverImage: '/assets/aistudio/IMG-20261122-WA0033_376de3ae.jpg',
    authorName: 'Inuwa Betara Muhammad',
    published: true,
    createdAtMs: new Date('2026-11-20T11:00:00Z').getTime(),
    updatedAtMs: new Date('2026-11-20T11:00:00Z').getTime(),
    isStarter: true,
  },
];

export interface FarmerTestimonial {
  id: string;
  name: string;
  role: string;
  location: string;
  productPurchased: string;
  quote: string;
  outcome: string;
}

export const FARMER_TESTIMONIALS: FarmerTestimonial[] = [
  {
    id: 'alhaji-musa-balami',
    name: 'Alhaji Musa Balami',
    role: 'Cattle Producer',
    location: 'Biu Market Weekly Buyer',
    productPurchased: 'Sorghum Stalks & Groundnut Hay',
    quote:
      'Before buying from Betara Muhammad Enterprises, dry-season shortages forced us to travel far outside Biu and still pay inflated market rates. Now I pick up clean, dry sorghum stalks and unmixed groundnut hay every week at Biu Market without worrying about spoilage.',
    outcome: 'Maintained steady weight across 38 cattle through the peak dry season.',
  },
  {
    id: 'hajara-abubakar-wakil',
    name: 'Hajara Abubakar Wakil',
    role: 'Goat & Sheep Farmer',
    location: 'Dugja Ward, Biu',
    productPurchased: 'Cowpea Husks',
    quote:
      'We used to struggle with dusty, mixed residues that made our goats reject their feed. Because Betara Muhammad Enterprises packs cowpea husks separately in clean woven sacks, every bag I buy is pure legume residue with zero waste at the trough.',
    outcome: 'Reduced daily feed wastage and raised healthier kids across 24 goats and sheep.',
  },
  {
    id: 'haruna-isa-kwaya',
    name: 'Haruna Isa Kwaya',
    role: 'Livestock Trader',
    location: 'Kwaya-Kusar Livestock Market',
    productPurchased: 'Groundnut Hay & Cowpea Husks',
    quote:
      'When holding market cattle and rams between sales days, reliable roughage used to be our biggest bottleneck. Having consistent weekly supply reserved in Biu means our animals stay well-fed before transport and command stronger market prices.',
    outcome: 'Eliminated emergency feed price spikes across weekly market holding pens.',
  },
  {
    id: 'ibrahim-aliyu-hawul',
    name: 'Ibrahim Aliyu Hawul',
    role: 'Mixed Livestock & Crop Farmer',
    location: 'Hawul Local Government Area',
    productPurchased: 'Sorghum Stalks',
    quote:
      'In our community, farmers previously burned leftover sorghum stalks just to clear farmland, and months later herders faced desperate shortages. Selling residues to Betara Muhammad Enterprises after harvest and buying back preserved feed has helped both sides.',
    outcome: 'Added post-harvest farm income while securing reliable dry-season herd roughage.',
  },
  {
    id: 'maryam-suleiman-garba',
    name: 'Maryam Suleiman Garba',
    role: 'Animal Feed Retailer',
    location: 'Biu Central Market',
    productPurchased: 'All Three Core Products',
    quote:
      'My smallholder customers ask specifically for clean, unmixed groundnut hay and cowpea husks. Betara Muhammad Enterprises delivers consistent bag weights straight from their Biu warehouse so I never run out of stock during peak demand.',
    outcome: 'Supplied over 30 neighborhood smallholder herders weekly without stockouts.',
  },
];

