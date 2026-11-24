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

export const TRACK_RECORD_METRICS = [
  {
    value: '2,000 Bags',
    label: 'Stock Purchased & Sold (From 2026)',
    detail: '100% of reported 2026 inventory cleared to buyers',
  },
  {
    value: '₦12.0M',
    label: 'Calculated Sales Revenue',
    detail: '2,000 bags at ₦6,000/bag (~₦8,000,000 profit from 2026)',
  },
  {
    value: '~50 / wk',
    label: 'Regular Biu Market Buyers',
    detail: 'Active weekly demand from livestock producers',
  },
  {
    value: '200+',
    label: 'Partner Supplier Farmers',
    detail: 'Ready to supply post-harvest crop residues',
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
      'How Betara Muhammad Enterprises partners with 200+ farmers across Biu, Hawul, and Kwaya-Kusar to stop field burning and preserve feed for livestock.',
    content: `Every harvest season across Biu, Hawul, and Kwaya-Kusar, farming communities produce vast quantities of sorghum stalks, groundnut hay, and cowpea husks. Without reliable buyers, many farmers resort to burning these residues to clear land—creating smoke pollution while destroying valuable livestock nutrition.

At Betara Muhammad Enterprises, our field team works directly alongside individual farmers and local cooperatives immediately after harvest. Instead of letting crop residues go to waste, we purchase them at fair market value, generating immediate extra income for crop-producing households.

Those materials are transported to our storage facilities in Biu, carefully protected from moisture, and held ready for livestock farmers when dry-season pasture becomes scarce. From our 2026 operations, this circular agricultural model has cleared 2,000 bags (₦12.0 million in sales) and built weekly demand among roughly 50 livestock farmers at Biu Market.`,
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
      'Keeping every agricultural by-product in its pure, natural form gives cattle, goat, and sheep farmers full control over herd rations.',
    content: `Livestock nutrition needs vary widely between dairy cows, fattening bulls, breeding goats, and sheep. Rather than pre-mixing residues where buyers cannot inspect individual ingredients, Betara Muhammad Enterprises sells Sorghum Stalks, Groundnut Hay, and Cowpea Husks separately in their natural form.

When cattle, goat, and sheep farmers inspect our woven sacks of cowpea husks or compressed groundnut hay bales, they see clean, unadulterated material dried properly before storage. Buyers can combine roughage and legume residues in the exact proportions their herds require.

Whether you need single sacks at Biu Market or bulk loads across North-East Nigeria, our quality standard stays consistent from farm gate to delivery.`,
    coverImage: '/assets/aistudio/IMG-20261122-WA0030_01cb2f1f.jpg',
    authorName: 'Inuwa Betara Muhammad',
    published: true,
    createdAtMs: new Date('2026-11-02T10:30:00Z').getTime(),
    updatedAtMs: new Date('2026-11-02T10:30:00Z').getTime(),
    isStarter: true,
  },
  {
    title: 'Adding 2,100-Bag Seasonal Capacity: Inside Our ₦15 Million Expansion Roadmap',
    slug: 'scaling-to-2100-bags-expansion-roadmap',
    category: 'Expansion',
    excerpt:
      'Building on 2,000 bags sold from 2026 (₦12.0M in revenue), we are expanding warehouse capacity and purchasing volume across Borno South.',
    content: `Demand at Biu Market and across North-East Nigeria has consistently outpaced our current storage footprint. Alongside our owned Biu warehouse, Betara Muhammad Enterprises already rents supplemental storage space to keep pace with farmer orders.

Following 2,000 bags sold from 2026 (₦12,000,000 in sales revenue), our next milestone is adding 2,100 bags of dedicated seasonal purchasing capacity through a structured ₦15,000,000 investment plan:
• ₦6,300,000 allocated directly to purchasing 2,100 bags of feed
• ₦3,000,000 dedicated to expanding owned warehouse capacity in Biu
• ₦1,000,000 for rural transportation and logistics
• ₦1,000,000 for pallets and improved moisture-safe storage
• ₦3,700,000 in working capital

Once executed, this expansion is projected to serve approximately 500 livestock farmers, create 4 additional permanent roles, and generate projected seasonal revenue of ₦16.8 million (with projected profit of ₦10.5 million, subject to market conditions).`,
    coverImage: '/assets/aistudio/IMG-20261122-WA0032_dde8354e.jpg',
    authorName: 'Inuwa Betara Muhammad',
    published: true,
    createdAtMs: new Date('2026-11-12T08:15:00Z').getTime(),
    updatedAtMs: new Date('2026-11-12T08:15:00Z').getTime(),
    isStarter: true,
  },
  {
    title: 'Official Corporate Registration Milestone & 2026 Sourcing Outlook',
    slug: 'corporate-registration-milestone-2026-outlook',
    category: 'Company News',
    excerpt:
      'Registered under BN9861689 in 2026, Betara Muhammad Enterprises strengthens partnerships with cooperatives, NGOs, and regional buyers.',
    content: `Established in 2024 and officially registered in 2026 under Business Registration Number BN9861689, Betara Muhammad Enterprises has built an active workforce of 5 permanent staff and more than 20 contract workers and purchasing agents across Borno South.

Formal registration positions our enterprise to deepen partnerships with agricultural development organisations, financial institutions, livestock associations, and private investors committed to sustainable rural trade.

Our long-term vision remains clear: becoming Borno State's most trusted animal feed supplier, scaling nationwide distribution across Nigeria, and establishing a modern animal feed processing factory.`,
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

