import { useState } from 'react';
import { ArrowRight, Check, MapPin, ShieldCheck, Truck } from 'lucide-react';
import {
  AGGREGATION_CROPS,
  COMPANY_INFO,
  CORE_PRODUCTS,
  NavPage,
  NGO_PARTNERSHIP_HIGHLIGHTS,
  ProductItem,
} from '../data/companyData';
import { SafeImage } from '../components/SafeImage';

interface ProductsViewProps {
  onNavigate: (page: NavPage, productPreset?: string) => void;
}

const CUSTOMER_SEGMENTS = [
  'Cattle farmers',
  'Goat farmers',
  'Sheep farmers',
  'Livestock traders',
  'Smallholder livestock producers',
  'Animal feed retailers and distributors',
];

function ProductSpotlightCard({
  product,
  onOrder,
}: {
  product: ProductItem;
  onOrder: (productName: string) => void;
}) {
  const [activeTab, setActiveTab] = useState<'overview' | 'livestock' | 'sourcing'>('overview');
  const [selectedImage, setSelectedImage] = useState(product.primaryImage);

  return (
    <article className="bg-white border border-[#E4E0D5] rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12">
      {/* Left Media Column */}
      <div className="lg:col-span-5 bg-[#F3F1EA] p-4 sm:p-6 flex flex-col justify-between gap-4">
        <div className="aspect-[4/3] w-full rounded-xl overflow-hidden border border-[#E4E0D5] bg-white">
          <SafeImage
            src={selectedImage}
            alt={product.imageAlt}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          {[product.primaryImage, product.secondaryImage].map((imgPath, idx) => (
            <button
              key={imgPath}
              type="button"
              onClick={() => setSelectedImage(imgPath)}
              className={`aspect-[4/3] rounded-lg overflow-hidden border-2 transition-all cursor-pointer ${
                selectedImage === imgPath
                  ? 'border-[#0D5C2E]'
                  : 'border-transparent opacity-75 hover:opacity-100'
              }`}
              aria-label={`View ${product.name} photo ${idx + 1}`}
            >
              <SafeImage
                src={imgPath}
                alt={`${product.name} view ${idx + 1}`}
                className="w-full h-full object-cover"
              />
            </button>
          ))}
        </div>
      </div>

      {/* Right Details Column */}
      <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between space-y-6">
        <div className="space-y-4">
          <div className="text-xs font-medium text-[#526058]">
            <span className="font-mono text-[#0D5C2E]">{product.index}</span>
            <span aria-hidden="true"> · </span>
            <span>{product.formNote}</span>
          </div>

          <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#1E2923]">
            {product.name}
          </h2>

          {/* Interactive Detail Switcher */}
          <div className="inline-flex flex-wrap gap-1 p-1 bg-[#F3F1EA] rounded-lg">
            <button
              type="button"
              onClick={() => setActiveTab('overview')}
              className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                activeTab === 'overview'
                  ? 'bg-white text-[#1E2923] shadow-sm'
                  : 'text-[#526058] hover:text-[#1E2923]'
              }`}
            >
              Overview &amp; Form
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('livestock')}
              className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                activeTab === 'livestock'
                  ? 'bg-white text-[#1E2923] shadow-sm'
                  : 'text-[#526058] hover:text-[#1E2923]'
              }`}
            >
              Target Livestock
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('sourcing')}
              className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                activeTab === 'sourcing'
                  ? 'bg-white text-[#1E2923] shadow-sm'
                  : 'text-[#526058] hover:text-[#1E2923]'
              }`}
            >
              Sourcing &amp; Storage
            </button>
          </div>

          {activeTab === 'overview' && (
            <div className="space-y-4 pt-1">
              <p className="text-sm sm:text-base text-[#526058] leading-relaxed">
                {product.fullDesc}
              </p>
              <ul className="space-y-2.5">
                {product.benefits.map((b) => (
                  <li key={b} className="flex items-start gap-2.5 text-sm text-[#1E2923]">
                    <Check className="w-4 h-4 text-[#0D5C2E] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {activeTab === 'livestock' && (
            <div className="space-y-3 pt-1">
              <p className="text-sm text-[#526058] leading-relaxed">
                Supplied clean and unmixed so livestock owners and traders can feed directly or blend according to herd requirements.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {product.livestock.map((animal) => (
                  <div
                    key={animal}
                    className="bg-[#F3F1EA] border border-[#E4E0D5] rounded-lg p-3.5"
                  >
                    <p className="text-sm font-semibold text-[#1E2923]">{animal}</p>
                    <p className="text-xs text-[#526058] mt-0.5">
                      Suitable for smallholder &amp; commercial feeding
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'sourcing' && (
            <div className="space-y-3 pt-1">
              <div className="bg-[#F3F1EA] border border-[#E4E0D5] rounded-xl p-4 space-y-2">
                <p className="text-xs font-mono text-[#0D5C2E] uppercase tracking-wider">
                  Availability &amp; Preservation
                </p>
                <p className="text-sm font-medium text-[#1E2923]">{product.sourcingSeason}</p>
                <p className="text-sm text-[#526058]">
                  Purchased directly from partner farmers in Biu, Hawul, and Kwaya-Kusar, transported by our community agents, and stored in dry Biu warehouses for year-round supply.
                </p>
              </div>
            </div>
          )}
        </div>

        <div className="pt-5 border-t border-[#E4E0D5] flex flex-wrap items-center justify-between gap-4">
          <div className="text-xs text-[#526058]">
            Pickup at Biu Warehouse or North-East Delivery
          </div>
          <button
            type="button"
            onClick={() => onOrder(product.name)}
            className="inline-flex items-center gap-2 px-5 py-3 bg-[#0D5C2E] text-white text-sm font-semibold rounded-lg hover:bg-[#094220] transition-colors cursor-pointer"
          >
            <span>Inquire About {product.name}</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  );
}

export function ProductsView({ onNavigate }: ProductsViewProps) {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-16">
      {/* Header */}
      <header className="max-w-3xl space-y-4">
        <p className="text-xs font-medium text-[#0D5C2E] uppercase tracking-wider">
          Animal Feed Catalog · Natural &amp; Unmixed
        </p>
        <h1 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-[#1E2923] tracking-tight">
          Pure Agricultural Residue Feed for Cattle, Goats &amp; Sheep
        </h1>
        <p className="text-base sm:text-lg text-[#526058] leading-relaxed">
          We specialise in three high-demand agricultural by-products—Sorghum Stalks, Groundnut Hay, and Cowpea Husks—sold separately in natural form, alongside NGO and corporate contract aggregation for soya beans, maize, groundnut, millet, and rice.
        </p>
      </header>

      {/* Product Cards */}
      <section className="space-y-8" aria-label="Core animal feed products">
        {CORE_PRODUCTS.map((product) => (
          <ProductSpotlightCard
            key={product.id}
            product={product}
            onOrder={(productName) => onNavigate('contact', productName)}
          />
        ))}
      </section>

      {/* Farm Product Aggregation Catalog (NGO & Corporate Partnerships) */}
      <section className="space-y-8 pt-4 border-t border-[#E4E0D5]" aria-label="NGO and corporate crop aggregation catalog">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="space-y-2 max-w-3xl">
            <p className="text-xs font-medium text-[#0D5C2E] uppercase tracking-wider">
              NGO &amp; Corporate Partnerships · Farm Aggregation
            </p>
            <h2 className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl text-[#1E2923] tracking-tight">
              Bagged Farm Products Cultivated &amp; Aggregated on Contract
            </h2>
            <p className="text-sm sm:text-base text-[#526058] leading-relaxed">
              We welcome partnerships with NGOs, humanitarian organizations, and private agribusiness companies to act as their trusted Borno South aggregator—organizing local farmers to cultivate, clean, weigh, and bag soya beans, maize, groundnut, millet, and rice.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('contact', 'NGO & Corporate Aggregation')}
            className="inline-flex items-center gap-2 px-5 py-3 bg-[#0D5C2E] text-white text-sm font-semibold rounded-lg hover:bg-[#094220] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Discuss Aggregation Contract</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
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
                <div className="p-6 space-y-4">
                  <div className="text-xs text-[#526058] font-medium">
                    <span className="font-mono text-[#0D5C2E]">{crop.index}</span>
                    <span aria-hidden="true"> · </span>
                    <span>{crop.packaging}</span>
                  </div>
                  <div className="space-y-1.5">
                    <h3 className="font-display font-bold text-xl text-[#1E2923]">
                      {crop.name}
                    </h3>
                    <p className="text-sm text-[#526058] leading-relaxed">
                      {crop.shortDesc}
                    </p>
                  </div>
                  <ul className="space-y-2 pt-1">
                    {crop.partnerUseCases.map((useCase) => (
                      <li key={useCase} className="flex items-start gap-2 text-xs text-[#1E2923]">
                        <Check className="w-4 h-4 text-[#0D5C2E] shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{useCase}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="px-6 pb-6 pt-3 flex items-center justify-between gap-3 border-t border-[#E4E0D5]/70">
                <span className="text-xs text-[#526058] truncate">{crop.sourcingZones}</span>
                <button
                  type="button"
                  onClick={() => onNavigate('contact', crop.name)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#0D5C2E] rounded-lg hover:bg-[#094220] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Partner on {crop.name}</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}

          {/* Institutional Aggregation Capabilities Card */}
          <article className="bg-[#F3F1EA] border border-[#E4E0D5] rounded-2xl p-6 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <p className="text-xs font-mono font-semibold text-[#0D5C2E] uppercase tracking-wider">
                Why Partner With BME
              </p>
              <h3 className="font-display font-bold text-xl text-[#1E2923]">
                End-to-End Farm-to-Warehouse Aggregation
              </h3>
              <div className="divide-y divide-[#E4E0D5]">
                {NGO_PARTNERSHIP_HIGHLIGHTS.map((item) => (
                  <div key={item.title} className="py-3 first:pt-0 last:pb-0 space-y-1">
                    <p className="text-xs font-semibold text-[#1E2923]">{item.title}</p>
                    <p className="text-xs text-[#526058] leading-relaxed">{item.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('contact', 'NGO & Corporate Aggregation')}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#0D5C2E] text-white text-sm font-semibold rounded-lg hover:bg-[#094220] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Request Multi-Crop Program</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </article>
        </div>
      </section>

      {/* Market & Distribution Network */}
      <section className="bg-[#F3F1EA] border border-[#E4E0D5] rounded-2xl p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-6 space-y-4">
          <p className="text-xs font-medium text-[#0D5C2E] uppercase tracking-wider">
            Market &amp; Distribution Network
          </p>
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#1E2923]">
            Serving North-East Nigeria Today, Scaling Nationwide
          </h2>
          <p className="text-sm sm:text-base text-[#526058] leading-relaxed">
            From our operational headquarters in Biu, Borno State—and our weekly supply hub serving ~50 livestock farmers at Biu Market—we distribute across the North-East region with a long-term roadmap to supply livestock markets across all regions of Nigeria.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div className="bg-white border border-[#E4E0D5] rounded-xl p-4 space-y-1.5">
              <ShieldCheck className="w-5 h-5 text-[#0D5C2E]" aria-hidden="true" />
              <p className="text-sm font-semibold text-[#1E2923]">Unmixed Quality</p>
              <p className="text-xs text-[#526058]">
                Each crop residue is stored and sold independently in pure natural form.
              </p>
            </div>
            <div className="bg-white border border-[#E4E0D5] rounded-xl p-4 space-y-1.5">
              <Truck className="w-5 h-5 text-[#0D5C2E]" aria-hidden="true" />
              <p className="text-sm font-semibold text-[#1E2923]">Regional Logistics</p>
              <p className="text-xs text-[#526058]">
                Direct sourcing from Biu, Hawul, and Kwaya-Kusar to buyers across North-East Nigeria.
              </p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 bg-white border border-[#E4E0D5] rounded-xl p-6 space-y-4">
          <h3 className="font-display font-bold text-lg text-[#1E2923]">
            Who We Supply
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {CUSTOMER_SEGMENTS.map((segment) => (
              <div
                key={segment}
                className="flex items-center gap-2.5 p-3 rounded-lg bg-[#FAF9F6] border border-[#E4E0D5] text-sm font-medium text-[#1E2923]"
              >
                <Check className="w-4 h-4 text-[#0D5C2E] shrink-0" aria-hidden="true" />
                <span>{segment}</span>
              </div>
            ))}
          </div>
          <div className="pt-3 border-t border-[#E4E0D5] flex flex-wrap items-center justify-between gap-3">
            <span className="inline-flex items-center gap-1.5 text-xs text-[#526058]">
              <MapPin className="w-4 h-4 text-[#0D5C2E]" aria-hidden="true" />
              {COMPANY_INFO.headOffice}
            </span>
            <button
              type="button"
              onClick={() => onNavigate('contact', 'Bulk Feed Order')}
              className="text-sm font-semibold text-[#0D5C2E] hover:text-[#094220] cursor-pointer"
            >
              Schedule a bulk order →
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
