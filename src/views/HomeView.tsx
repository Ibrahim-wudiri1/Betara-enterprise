import { ArrowRight, Check, MapPin, Phone, Sprout } from 'lucide-react';
import {
  AGGREGATION_CROPS,
  BlogPost,
  COMMUNITY_SDG_IMPACT,
  COMPANY_INFO,
  CORE_PRODUCTS,
  MEDIA_ASSETS,
  NavPage,
  SUPPLY_CHAIN_STEPS,
  TRACK_RECORD_METRICS,
} from '../data/companyData';
import { SafeImage } from '../components/SafeImage';
import { TestimonialSlider } from '../components/TestimonialSlider';

interface HomeViewProps {
  posts: BlogPost[];
  onNavigate: (page: NavPage, productPreset?: string) => void;
  onOpenPost: (post: BlogPost) => void;
}

export function HomeView({ posts, onNavigate, onOpenPost }: HomeViewProps) {
  const featuredGallery = [
    MEDIA_ASSETS[9], // Farmer cooperative sourcing
    MEDIA_ASSETS[3], // Groundnut hay collection
    MEDIA_ASSETS[4], // Compressed hay bales yard
    MEDIA_ASSETS[8], // Biu warehouse stack
    MEDIA_ASSETS[5], // Palletized fodder bales
    MEDIA_ASSETS[10], // Women harvest partners
  ];

  const recentPosts = posts.slice(0, 3);

  return (
    <div className="space-y-20 pb-20">
      {/* 1. Buyer-Focused Hero Section */}
      <section className="pt-8 sm:pt-12 lg:pt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            {/* Hero Copy Column */}
            <div className="lg:col-span-6 flex flex-col justify-between bg-white border border-[#E4E0D5] rounded-2xl p-6 sm:p-10 lg:p-12">
              <div className="space-y-6">
                <p className="text-xs sm:text-sm font-medium text-[#0D5C2E] tracking-wide">
                  Biu, Borno South · Reg. {COMPANY_INFO.registrationNumber} · North-East Nigeria
                </p>

                <h1 className="font-display font-bold text-[#1E2923] tracking-tight leading-[1.08] text-[clamp(2.15rem,4vw,3.5rem)]">
                  Natural Sorghum Stalks, Groundnut Hay &amp; Cowpea Husks for Your Herd
                </h1>

                <p className="text-base sm:text-lg text-[#526058] leading-relaxed max-w-xl">
                  Betara Muhammad Enterprises purchases clean post-harvest crop residues from local farmers, preserves them in dry storage in Biu, and supplies pure, unmixed animal feed to cattle, goat, and sheep producers all year round.
                </p>

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <button
                    type="button"
                    onClick={() => onNavigate('contact', 'Bulk Feed Order')}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#0D5C2E] text-white text-sm sm:text-base font-semibold rounded-lg hover:bg-[#094220] transition-colors cursor-pointer min-h-[48px]"
                  >
                    <span>Order Bulk Feed</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={() => onNavigate('products')}
                    className="inline-flex items-center justify-center px-5 py-3.5 text-sm sm:text-base font-semibold text-[#1E2923] bg-[#F3F1EA] rounded-lg hover:bg-[#E4E0D5] transition-colors cursor-pointer min-h-[48px]"
                  >
                    Explore Feed Products
                  </button>
                </div>
              </div>

              <div className="mt-10 pt-6 border-t border-[#E4E0D5] flex flex-wrap items-center justify-between gap-4 text-sm text-[#526058]">
                <span className="inline-flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#0D5C2E]" aria-hidden="true" />
                  Biu Market &amp; North-East Delivery
                </span>
                <a
                  href={COMPANY_INFO.phoneHref}
                  className="inline-flex items-center gap-2 font-mono font-medium text-[#1E2923] hover:text-[#0D5C2E] tabular-nums"
                >
                  <Phone className="w-4 h-4 text-[#0D5C2E]" aria-hidden="true" />
                  {COMPANY_INFO.phone}
                </a>
              </div>
            </div>

            {/* Hero Visual Column (stretches cleanly to match text height) */}
            <div className="lg:col-span-6 relative min-h-[320px] sm:min-h-[420px] lg:min-h-full rounded-2xl overflow-hidden border border-[#E4E0D5]">
              <SafeImage
                src={MEDIA_ASSETS[0].path}
                alt="Livestock cattle feeding on natural sorghum stalks and fodder in Borno State"
                className="w-full h-full object-cover"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent flex flex-col justify-end p-6 sm:p-8"
              >
                <p className="text-xs font-mono text-[#E5A00D] uppercase tracking-wider mb-1">
                  100% Natural · Sold Unmixed
                </p>
                <p className="text-white font-display font-semibold text-lg sm:text-xl max-w-md">
                  Dependable dry-season nutrition for cattle, goats, and sheep across North-East Nigeria.
                </p>
              </div>
            </div>
          </div>

          {/* Full-Width Proof Strip Below Hero */}
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {TRACK_RECORD_METRICS.map((item) => (
              <div
                key={item.label}
                className="bg-white border border-[#E4E0D5] rounded-xl p-5 flex flex-col justify-between"
              >
                <p className="font-mono font-semibold text-2xl text-[#0D5C2E] tabular-nums">
                  {item.value}
                </p>
                <p className="text-sm font-semibold text-[#1E2923] mt-1">{item.label}</p>
                <p className="text-xs text-[#526058] mt-1">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Core Products Showcase */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#E4E0D5] pb-6">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-medium text-[#0D5C2E] uppercase tracking-wider">
              Our Core Feed Offerings
            </p>
            <h2 className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl text-[#1E2923] tracking-tight">
              Three Agricultural Residues, Preserved Pure and Unmixed
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('products')}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#0D5C2E] hover:text-[#094220] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Compare all product specifications</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {CORE_PRODUCTS.map((product) => (
            <article
              key={product.id}
              className="bg-white border border-[#E4E0D5] rounded-2xl overflow-hidden flex flex-col justify-between"
            >
              <div>
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#F3F1EA]">
                  <SafeImage
                    src={product.primaryImage}
                    alt={product.imageAlt}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 space-y-4">
                  <div className="text-xs text-[#526058] font-medium">
                    <span>{product.index}. Pure Residue Feed</span>
                    <span aria-hidden="true"> · </span>
                    <span>{product.livestock.join(', ')}</span>
                  </div>
                  <h3 className="font-display font-bold text-xl text-[#1E2923]">
                    {product.name}
                  </h3>
                  <p className="text-sm text-[#526058] leading-relaxed">
                    {product.shortDesc}
                  </p>
                  <ul className="space-y-2 pt-1">
                    {product.benefits.slice(0, 2).map((b) => (
                      <li key={b} className="flex items-start gap-2 text-xs text-[#1E2923]">
                        <Check className="w-4 h-4 text-[#0D5C2E] shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="px-6 pb-6 pt-2 flex items-center justify-between gap-3 border-t border-[#E4E0D5]/70 mt-2">
                <span className="text-xs font-medium text-[#526058]">
                  Sold separately
                </span>
                <button
                  type="button"
                  onClick={() => onNavigate('contact', product.name)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#0D5C2E] rounded-lg hover:bg-[#094220] transition-colors cursor-pointer"
                >
                  <span>Request Quote</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 2.5 NGO & Corporate Crop Aggregation Partnerships */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#E4E0D5] pb-6">
          <div className="space-y-2 max-w-3xl">
            <p className="text-xs font-medium text-[#0D5C2E] uppercase tracking-wider">
              NGO &amp; Corporate Crop Aggregation Partnerships
            </p>
            <h2 className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl text-[#1E2923] tracking-tight">
              Your Local Aggregator to Farm &amp; Supply Staple Crops
            </h2>
            <p className="text-sm sm:text-base text-[#526058] leading-relaxed">
              We partner with NGOs, humanitarian agencies, and private companies as their dedicated aggregator in Borno South—coordinating our 200+ partner farmers to cultivate, clean, bag, and store soya beans, maize, groundnut, millet, and rice.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('products')}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#0D5C2E] hover:text-[#094220] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Explore aggregation catalog</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {AGGREGATION_CROPS.map((crop) => (
            <article
              key={crop.id}
              className="bg-white border border-[#E4E0D5] rounded-2xl overflow-hidden flex flex-col justify-between"
            >
              <div>
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#F3F1EA]">
                  <SafeImage
                    src={crop.bagImage}
                    alt={crop.imageAlt}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 space-y-3">
                  <div className="text-xs text-[#526058] font-medium">
                    <span className="font-mono text-[#0D5C2E]">{crop.index}</span>
                    <span aria-hidden="true"> · </span>
                    <span>{crop.packaging}</span>
                  </div>
                  <h3 className="font-display font-bold text-xl text-[#1E2923]">
                    {crop.name}
                  </h3>
                  <p className="text-sm text-[#526058] leading-relaxed">
                    {crop.shortDesc}
                  </p>
                </div>
              </div>

              <div className="px-6 pb-6 pt-3 flex items-center justify-between gap-3 border-t border-[#E4E0D5]/70">
                <span className="text-xs text-[#526058] truncate">{crop.sourcingZones}</span>
                <button
                  type="button"
                  onClick={() => onNavigate('contact', crop.name)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#0D5C2E] rounded-lg hover:bg-[#094220] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Partner on Crop</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}

          <article className="bg-[#111C16] text-white rounded-2xl p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <p className="text-xs font-mono text-[#E5A00D] uppercase tracking-wider">
                Outgrower &amp; Bulk Off-Take
              </p>
              <h3 className="font-display font-bold text-2xl text-white leading-snug">
                Need Custom Multi-Crop Farming or Aggregation?
              </h3>
              <p className="text-sm text-white/80 leading-relaxed">
                Engage Betara Muhammad Enterprises as your Biu, Hawul, and Kwaya-Kusar aggregator. We manage farmer mobilization, harvest weighing, woven bagging, and warehouse storage for institutional orders.
              </p>
              <ul className="space-y-2 text-xs text-white/85 pt-1">
                <li className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-[#E5A00D] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>200+ vetted partner farmers &amp; 20+ field purchasing agents</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-[#E5A00D] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>Standardized 50kg &amp; 100kg bagged grain delivery</span>
                </li>
              </ul>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('contact', 'NGO & Corporate Aggregation')}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#E5A00D] text-[#111C16] text-sm font-semibold rounded-lg hover:bg-[#f0b12b] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Start NGO / Company Partnership</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </article>
        </div>
      </section>

      {/* 3. Problem Solved + 5-Step Supply Chain */}
      <section className="bg-[#F3F1EA] border-y border-[#E4E0D5] py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-5 space-y-4">
              <p className="text-xs font-medium text-[#0D5C2E] uppercase tracking-wider">
                The Challenge &amp; Our Model
              </p>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#1E2923] tracking-tight">
                Stopping Residue Burning While Solving Dry-Season Feed Scarcity
              </h2>
              <p className="text-sm sm:text-base text-[#526058] leading-relaxed">
                Across Biu, Hawul, and Kwaya-Kusar, farmers harvest vast quantities of crop residues without a reliable market—leading many to burn stalks and husks, causing smoke pollution. Months later, livestock farmers face dry-season feed shortages that limit meat and milk supply.
              </p>
              <p className="text-sm sm:text-base text-[#526058] leading-relaxed">
                In our first season, Betara Muhammad Enterprises sold <strong className="text-[#1E2923]">600 bags for ₦3.6 million</strong>. After that, we grew—reaching <strong className="text-[#1E2923]">2,000 bags sold for ₦12 million in total from 2024 to 2026</strong>, giving work to <strong className="text-[#1E2923]">10 young people</strong> and teaching young people how to start this work alongside our 20+ seasonal purchasing agents.
              </p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('company')}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#0D5C2E] hover:text-[#094220] cursor-pointer"
                >
                  <span>Read our full Corporate Profile &amp; Vision</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {SUPPLY_CHAIN_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="bg-white border border-[#E4E0D5] rounded-xl p-5 space-y-2"
                >
                  <p className="font-mono text-xs font-semibold text-[#0D5C2E]">
                    Step {item.step}
                  </p>
                  <h3 className="font-display font-semibold text-base text-[#1E2923]">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#526058] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* SDG 2, SDG 13 & Youth Empowerment Impact Cards */}
          <div className="space-y-5">
            <div className="space-y-1 max-w-2xl">
              <p className="text-xs font-medium text-[#0D5C2E] uppercase tracking-wider">
                Community Impact &amp; Sustainable Development Goals
              </p>
              <h3 className="font-display font-bold text-xl sm:text-2xl text-[#1E2923]">
                More Milk &amp; Meat, Clean Air, and Youth Opportunity
              </h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {COMMUNITY_SDG_IMPACT.map((item) => (
                <div
                  key={item.kicker}
                  className="bg-white border border-[#E4E0D5] rounded-xl p-6 space-y-2.5"
                >
                  <p className="font-mono text-xs font-semibold text-[#0D5C2E] uppercase tracking-wider">
                    {item.kicker}
                  </p>
                  <h4 className="font-display font-bold text-lg text-[#1E2923]">
                    {item.title}
                  </h4>
                  <p className="text-sm text-[#526058] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Authentic Field & Warehouse Operations Gallery */}
          <div className="space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
              <div>
                <h3 className="font-display font-bold text-xl sm:text-2xl text-[#1E2923]">
                  From Borno South Farms to Our Biu Warehouse
                </h3>
                <p className="text-sm text-[#526058]">
                  Real field sourcing, community harvesting, baling, and warehouse inventory.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {featuredGallery.map((media) => (
                <figure
                  key={media.path}
                  className="bg-white border border-[#E4E0D5] rounded-xl overflow-hidden"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden">
                    <SafeImage
                      src={media.path}
                      alt={media.label}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <figcaption className="p-4 space-y-1">
                    <p className="text-sm font-semibold text-[#1E2923]">{media.label}</p>
                    <p className="text-xs text-[#526058] leading-relaxed">{media.caption}</p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3.5 Farmer Testimonials Slider */}
      <TestimonialSlider />

      {/* 4. Growth & Investment Highlight Band */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#111C16] text-white rounded-2xl p-8 sm:p-12 lg:p-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <div className="inline-flex items-center gap-2 text-xs font-medium text-[#E5A00D] uppercase tracking-wider">
              <Sprout className="w-4 h-4" aria-hidden="true" />
              <span>Expansion &amp; Investment Opportunity</span>
            </div>
            <h2 className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl text-white tracking-tight">
              Expanding Seasonal Capacity With 2,100 Additional Bags
            </h2>
            <p className="text-sm sm:text-base text-white/80 leading-relaxed max-w-2xl">
              Building on 2,000 bags sold for ₦12.0M in total from 2024 to 2026 (growing from 600 bags and ₦3.6M in our first season), Betara Muhammad Enterprises is seeking ₦15 million in strategic investment to expand storage, logistics, and rural procurement—projected to serve 500 livestock farmers.
            </p>
            <div className="pt-2 flex flex-wrap gap-4">
              <button
                type="button"
                onClick={() => onNavigate('company')}
                className="px-6 py-3 bg-[#E5A00D] text-[#111C16] text-sm font-semibold rounded-lg hover:bg-[#f0b12b] transition-colors cursor-pointer"
              >
                View ₦15M Allocation Plan
              </button>
              <button
                type="button"
                onClick={() => onNavigate('contact', 'Investment & Partnership')}
                className="px-6 py-3 bg-white/10 text-white text-sm font-semibold rounded-lg border border-white/20 hover:bg-white/15 transition-colors cursor-pointer"
              >
                Partner With Us
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 grid grid-cols-2 gap-4">
            <div className="bg-white/5 border border-white/10 rounded-xl p-5">
              <p className="font-mono text-2xl font-bold text-[#E5A00D] tabular-nums">₦15.0M</p>
              <p className="text-xs text-white/75 mt-1">Expansion Capital Target</p>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-xl p-5">
              <p className="font-mono text-2xl font-bold text-white tabular-nums">+2,100</p>
              <p className="text-xs text-white/75 mt-1">Additional Seasonal Bags</p>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-xl p-5">
              <p className="font-mono text-2xl font-bold text-white tabular-nums">₦16.8M</p>
              <p className="text-xs text-white/75 mt-1">Projected Seasonal Revenue*</p>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-xl p-5">
              <p className="font-mono text-2xl font-bold text-[#E5A00D] tabular-nums">500</p>
              <p className="text-xs text-white/75 mt-1">Livestock Farmers Served</p>
            </div>
            <p className="col-span-2 text-[11px] text-white/55">
              *Projections are based on our expansion plan and expected market performance and are not guaranteed returns.
            </p>
          </div>
        </div>
      </section>

      {/* 5. Recent Blog & Field Updates Preview */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#E4E0D5] pb-5">
          <div className="space-y-1">
            <p className="text-xs font-medium text-[#0D5C2E] uppercase tracking-wider">
              Recent Updates
            </p>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#1E2923]">
              Latest From Our Field &amp; Warehouse Journal
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('blog')}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#0D5C2E] hover:text-[#094220] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>All articles &amp; updates</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {recentPosts.map((post) => (
            <article
              key={post.id}
              className="bg-white border border-[#E4E0D5] rounded-2xl overflow-hidden flex flex-col justify-between"
            >
              <div>
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#F3F1EA]">
                  <SafeImage
                    src={post.coverImage}
                    alt={post.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 space-y-3">
                  <div className="text-xs text-[#526058]">
                    <span>{post.category}</span>
                    <span aria-hidden="true"> · </span>
                    <span>
                      {new Date(post.createdAtMs).toLocaleDateString('en-NG', {
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric',
                      })}
                    </span>
                  </div>
                  <h3 className="font-display font-bold text-lg text-[#1E2923] leading-snug">
                    {post.title}
                  </h3>
                  <p className="text-sm text-[#526058] leading-relaxed line-clamp-3">
                    {post.excerpt}
                  </p>
                </div>
              </div>
              <div className="px-6 pb-6">
                <button
                  type="button"
                  onClick={() => onOpenPost(post)}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0D5C2E] hover:text-[#094220] cursor-pointer"
                >
                  <span>Read update</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
